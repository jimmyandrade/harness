import CoreGraphics
import Foundation
import ImageIO
import UniformTypeIdentifiers

// Usage: frame read <photo>
//        frame render <photo> <output> <canvas w> <canvas h> <box x> <box y> <box w> <box h> <x> <y> <w> <h> <background>
// `read` prints JSON with the upright size, the box of the garment, how it was found and the background colour.
// `render` draws the box of the photo on a new canvas. Coordinates start at the top left. <background> is
// "none" (transparent, PNG only) or RRGGBB. Exits 2 on an unreadable photo and 3 when it cannot be written.

let space = CGColorSpace(name: CGColorSpace.sRGB)!

func load(_ path: String) -> CGImage {
    guard let source = CGImageSourceCreateWithURL(URL(fileURLWithPath: path) as CFURL, nil),
          let properties = CGImageSourceCopyPropertiesAtIndex(source, 0, nil) as? [CFString: Any],
          let width = properties[kCGImagePropertyPixelWidth] as? Int,
          let height = properties[kCGImagePropertyPixelHeight] as? Int,
          let image = CGImageSourceCreateThumbnailAtIndex(source, 0, [
              kCGImageSourceCreateThumbnailFromImageAlways: true,
              kCGImageSourceCreateThumbnailWithTransform: true,
              kCGImageSourceThumbnailMaxPixelSize: max(width, height),
          ] as CFDictionary)
    else { exit(2) }
    return image
}

func context(_ width: Int, _ height: Int) -> CGContext {
    guard let context = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8, bytesPerRow: width * 4,
                                  space: space, bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)
    else { exit(3) }
    return context
}

func read(_ path: String) {
    let image = load(path)
    let width = image.width, height = image.height
    let canvas = context(width, height)
    canvas.draw(image, in: CGRect(x: 0, y: 0, width: width, height: height))
    let pixels = canvas.data!.bindMemory(to: UInt8.self, capacity: width * height * 4)
    func pixel(_ x: Int, _ y: Int) -> [Int] { (0..<4).map { Int(pixels[(y * width + x) * 4 + $0]) } }

    var seeThrough = 0
    for index in 0..<(width * height) where pixels[index * 4 + 3] < 250 { seeThrough += 1 }
    let corners = [pixel(0, 0), pixel(width - 1, 0), pixel(0, height - 1), pixel(width - 1, height - 1)]
    let uniform = corners.allSatisfy { corner in zip(corner, corners[0]).allSatisfy { abs($0 - $1) <= 6 } }
    let method = seeThrough > width * height / 100 ? "alpha" : (uniform ? "background" : "whole")

    var left = width, top = height, right = -1, bottom = -1
    if method == "whole" {
        (left, top, right, bottom) = (0, 0, width - 1, height - 1)
    } else {
        for y in 0..<height {
            for x in 0..<width {
                let here = pixel(x, y)
                let subject = method == "alpha" ? here[3] > 16 : (0..<3).contains { abs(here[$0] - corners[0][$0]) > 12 }
                if subject {
                    left = min(left, x); right = max(right, x); top = min(top, y); bottom = max(bottom, y)
                }
            }
        }
    }
    if right < 0 { exit(2) }
    let background = method == "background" ? String(format: "\"%02x%02x%02x\"", corners[0][0], corners[0][1], corners[0][2]) : "null"
    print("{\"size\":{\"width\":\(width),\"height\":\(height)},\"method\":\"\(method)\",\"background\":\(background),"
          + "\"box\":{\"x\":\(left),\"y\":\(top),\"width\":\(right - left + 1),\"height\":\(bottom - top + 1)}}")
}

func render(_ arguments: [String]) {
    let image = load(arguments[0])
    let output = URL(fileURLWithPath: arguments[1])
    let numbers = arguments[2..<12].compactMap { Int($0) }
    let background = arguments[12]
    let (canvasWidth, canvasHeight) = (numbers[0], numbers[1])
    guard let garment = image.cropping(to: CGRect(x: numbers[2], y: numbers[3], width: numbers[4], height: numbers[5]))
    else { exit(2) }
    let canvas = context(canvasWidth, canvasHeight)
    if background != "none", let value = Int(background, radix: 16) {
        canvas.setFillColor(CGColor(colorSpace: space, components: [
            CGFloat(value >> 16 & 255) / 255, CGFloat(value >> 8 & 255) / 255, CGFloat(value & 255) / 255, 1,
        ])!)
        canvas.fill(CGRect(x: 0, y: 0, width: canvasWidth, height: canvasHeight))
    }
    canvas.interpolationQuality = .high
    // CoreGraphics counts from the bottom.
    canvas.draw(garment, in: CGRect(x: numbers[6], y: canvasHeight - numbers[7] - numbers[9], width: numbers[8], height: numbers[9]))
    let type = ["jpg", "jpeg"].contains(output.pathExtension.lowercased()) ? UTType.jpeg : UTType.png
    guard let result = canvas.makeImage(),
          let destination = CGImageDestinationCreateWithURL(output as CFURL, type.identifier as CFString, 1, nil)
    else { exit(3) }
    CGImageDestinationAddImage(destination, result, [kCGImageDestinationLossyCompressionQuality: 0.92] as CFDictionary)
    if !CGImageDestinationFinalize(destination) { exit(3) }
}

@main
struct Main {
    static func main() {
        let arguments = Array(CommandLine.arguments.dropFirst())
        switch (arguments.first, arguments.count) {
        case ("read", 2): read(arguments[1])
        case ("render", 14): render(Array(arguments.dropFirst()))
        default: exit(2)
        }
    }
}
