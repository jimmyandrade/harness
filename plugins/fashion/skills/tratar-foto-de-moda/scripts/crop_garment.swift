import CoreGraphics
import Foundation
import ImageIO
import UniformTypeIdentifiers
import Vision

// Usage:
//   crop_garment read <image>
//     Prints JSON with the upright size, the body joints of each person, the people boxes and the salient
//     box, in upright pixels with the origin at the top left.
//   crop_garment crop <image> <output.jpg> <x> <y> <width> <height>
//     Writes that upright area as a new JPEG. The original is only read.
// Exits 2 for an unreadable image and 3 when the crop cannot be written.
@main
struct Main {
    static let joints: [(VNHumanBodyPoseObservation.JointName, String)] = [
        (.neck, "neck"), (.leftShoulder, "left_shoulder"), (.rightShoulder, "right_shoulder"),
        (.root, "root"), (.leftHip, "left_hip"), (.rightHip, "right_hip"),
        (.leftKnee, "left_knee"), (.rightKnee, "right_knee"), (.leftAnkle, "left_ankle"), (.rightAnkle, "right_ankle"),
    ]

    static func upright(_ url: URL) -> CGImage? {
        guard let source = CGImageSourceCreateWithURL(url as CFURL, nil),
              let properties = CGImageSourceCopyPropertiesAtIndex(source, 0, nil) as? [CFString: Any]
        else { return nil }
        let width = properties[kCGImagePropertyPixelWidth] as? Int ?? 0
        let height = properties[kCGImagePropertyPixelHeight] as? Int ?? 0
        let options: [CFString: Any] = [
            kCGImageSourceCreateThumbnailFromImageAlways: true,
            kCGImageSourceCreateThumbnailWithTransform: true,
            kCGImageSourceThumbnailMaxPixelSize: max(width, height),
        ]
        return CGImageSourceCreateThumbnailAtIndex(source, 0, options as CFDictionary)
    }

    static func box(_ rect: CGRect, _ width: Double, _ height: Double) -> [String: Int] {
        // Vision boxes are normalized with the origin at the bottom left.
        [
            "x": Int(rect.minX * width), "y": Int((1 - rect.maxY) * height),
            "width": Int(rect.width * width), "height": Int(rect.height * height),
        ]
    }

    static func read(_ url: URL) {
        guard let image = upright(url) else { exit(2) }
        let width = Double(image.width), height = Double(image.height)
        let pose = VNDetectHumanBodyPoseRequest()
        let humans = VNDetectHumanRectanglesRequest()
        humans.upperBodyOnly = false
        let salient = VNGenerateObjectnessBasedSaliencyImageRequest()
        let handler = VNImageRequestHandler(cgImage: image)
        do { try handler.perform([pose, humans, salient]) } catch { exit(2) }

        let bodies: [[String: [String: Double]]] = (pose.results ?? []).map { body in
            var found: [String: [String: Double]] = [:]
            for (joint, name) in joints {
                guard let point = try? body.recognizedPoint(joint), point.confidence > 0 else { continue }
                found[name] = [
                    "x": point.location.x * width, "y": (1 - point.location.y) * height,
                    "confidence": Double(point.confidence),
                ]
            }
            return found
        }
        let objects = (salient.results?.first?.salientObjects ?? []).map(\.boundingBox)
        let salientBox = objects.dropFirst().reduce(objects.first) { union, next in union?.union(next) }
        let output: [String: Any] = [
            "size": ["width": image.width, "height": image.height],
            "bodies": bodies,
            "humans": (humans.results ?? []).map { box($0.boundingBox, width, height) },
            "salient": salientBox.map { box($0, width, height) } as Any,
        ]
        let data = try! JSONSerialization.data(withJSONObject: output, options: [.sortedKeys])
        print(String(decoding: data, as: UTF8.self))
    }

    static func crop(_ url: URL, _ output: URL, _ rect: CGRect) {
        guard let image = upright(url) else { exit(2) }
        guard let piece = image.cropping(to: rect),
              let destination = CGImageDestinationCreateWithURL(output as CFURL, UTType.jpeg.identifier as CFString, 1, nil)
        else { exit(3) }
        CGImageDestinationAddImage(destination, piece, [kCGImageDestinationLossyCompressionQuality: 0.92] as CFDictionary)
        guard CGImageDestinationFinalize(destination) else { exit(3) }
    }

    static func main() {
        let arguments = CommandLine.arguments
        if arguments.count == 3, arguments[1] == "read" {
            read(URL(fileURLWithPath: arguments[2]))
        } else if arguments.count == 8, arguments[1] == "crop",
                  let x = Double(arguments[4]), let y = Double(arguments[5]),
                  let width = Double(arguments[6]), let height = Double(arguments[7]) {
            crop(URL(fileURLWithPath: arguments[2]), URL(fileURLWithPath: arguments[3]),
                 CGRect(x: x, y: y, width: width, height: height))
        } else {
            exit(2)
        }
    }
}
