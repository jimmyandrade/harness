// Cuts the subject of a photo out of its background with the detector of macOS, on the computer.
// usage: cut_out_subject <image> <out.png>. Exit 2 is a wrong call, 3 is no subject; neither writes.
import CoreImage
import Foundation
import ImageIO
import Vision

func fail(_ message: String, _ code: Int32) -> Never {
  FileHandle.standardError.write(Data((message + "\n").utf8))
  exit(code)
}

let arguments = CommandLine.arguments
guard arguments.count == 3 else { fail("usage: cut_out_subject <image> <out.png>", 2) }
let input = URL(fileURLWithPath: arguments[1]).standardizedFileURL.resolvingSymlinksInPath()
let target = URL(fileURLWithPath: arguments[2]).standardizedFileURL.resolvingSymlinksInPath()
guard input != target else { fail("usage: the output cannot be the original", 2) }
guard let source = CGImageSourceCreateWithURL(input as CFURL, nil),
  let image = CGImageSourceCreateImageAtIndex(source, 0, nil)
else { fail("usage: cannot read the image", 2) }

// A photo from a camera keeps its rotation apart from the pixels.
let properties = CGImageSourceCopyPropertiesAtIndex(source, 0, nil) as? [CFString: Any]
let raw = properties?[kCGImagePropertyOrientation] as? UInt32 ?? 1
let orientation = CGImagePropertyOrientation(rawValue: raw) ?? .up

let request = VNGenerateForegroundInstanceMaskRequest()
let handler = VNImageRequestHandler(cgImage: image, orientation: orientation)
do {
  try handler.perform([request])
  guard let result = request.results?.first, !result.allInstances.isEmpty else {
    fail("no subject found", 3)
  }
  let buffer = try result.generateMaskedImage(
    ofInstances: result.allInstances, from: handler, croppedToInstancesExtent: false)
  try CIContext().writePNGRepresentation(
    of: CIImage(cvPixelBuffer: buffer), to: target, format: .RGBA8,
    colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
  print("{\"output\": \"\(target.lastPathComponent)\", \"subjects\": \(result.allInstances.count)}")
} catch {
  fail("cut out unavailable: \(error.localizedDescription)", 3)
}
