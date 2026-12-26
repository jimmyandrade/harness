import CoreGraphics
import Foundation
import ImageIO

// Usage:
//   decode_image <image> <output.raw>
//     Writes the upright image as sRGB, 4 bytes a pixel (red, green, blue, unused), rows from the top,
//     over white where it is transparent, and prints "<width> <height>". The original is only read.
// Exits 2 for an unreadable image and 3 when the pixels cannot be written.
@main
struct Main {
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

    static func main() {
        let arguments = CommandLine.arguments
        guard arguments.count == 3, let image = upright(URL(fileURLWithPath: arguments[1])),
              let space = CGColorSpace(name: CGColorSpace.sRGB)
        else { exit(2) }
        let width = image.width, height = image.height
        var pixels = [UInt8](repeating: 255, count: width * height * 4)
        pixels.withUnsafeMutableBytes { buffer in
            guard let context = CGContext(
                data: buffer.baseAddress, width: width, height: height, bitsPerComponent: 8, bytesPerRow: width * 4,
                space: space, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue
            ) else { exit(3) }
            context.draw(image, in: CGRect(x: 0, y: 0, width: width, height: height))
        }
        do { try Data(pixels).write(to: URL(fileURLWithPath: arguments[2])) } catch { exit(3) }
        print(width, height)
    }
}
