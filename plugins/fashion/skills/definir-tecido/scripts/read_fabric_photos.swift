// Reads fabric photos on the machine: capture time, text on labels and how alike two photos are.
import Foundation
import ImageIO
import Vision

func load(_ url: URL) -> (CGImage, String)? {
    guard let source = CGImageSourceCreateWithURL(url as CFURL, nil) else { return nil }
    let options: [CFString: Any] = [
        kCGImageSourceCreateThumbnailFromImageAlways: true,
        kCGImageSourceCreateThumbnailWithTransform: true,
        kCGImageSourceThumbnailMaxPixelSize: 2600,
    ]
    guard let image = CGImageSourceCreateThumbnailAtIndex(source, 0, options as CFDictionary) else { return nil }
    let properties = CGImageSourceCopyPropertiesAtIndex(source, 0, nil) as? [CFString: Any]
    let exif = properties?[kCGImagePropertyExifDictionary] as? [CFString: Any]
    return (image, exif?[kCGImagePropertyExifDateTimeOriginal] as? String ?? "")
}

// The accurate reader fails on some Macs (e5rt compile error); the fast one still reads printed labels.
func read(_ image: CGImage, _ languages: [String]) -> ([String], String) {
    for (level, name) in [(VNRequestTextRecognitionLevel.accurate, "accurate"), (.fast, "fast")] {
        let request = VNRecognizeTextRequest()
        request.recognitionLevel = level
        request.recognitionLanguages = languages
        do {
            try VNImageRequestHandler(cgImage: image).perform([request])
            return ((request.results ?? []).compactMap { $0.topCandidates(1).first?.string }, name)
        } catch { continue }
    }
    return ([], "none")
}

func featurePrint(_ image: CGImage) -> VNFeaturePrintObservation? {
    let request = VNGenerateImageFeaturePrintRequest()
    try? VNImageRequestHandler(cgImage: image).perform([request])
    return request.results?.first
}

let paths = Array(CommandLine.arguments.dropFirst())
var photos: [[String: Any]] = []
var prints: [VNFeaturePrintObservation?] = []
for path in paths {
    autoreleasepool {
        guard let (image, taken) = load(URL(fileURLWithPath: path)) else {
            photos.append(["file": path, "taken": "", "text": [String](), "reader": "unreadable"])
            prints.append(nil)
            return
        }
        let (text, reader) = read(image, ["pt-BR", "en-US"])
        photos.append(["file": path, "taken": taken, "text": text, "reader": reader])
        prints.append(featurePrint(image))
    }
}
var distances: [[Float]] = []
for a in prints {
    distances.append(prints.map { b in
        var distance: Float = -1
        if let a, let b { try? a.computeDistance(&distance, to: b) }
        return distance
    })
}
FileHandle.standardOutput.write(try JSONSerialization.data(withJSONObject: ["photos": photos, "distances": distances]))
