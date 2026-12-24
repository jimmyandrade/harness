// Draws one caption, outlined and centred, on a transparent 1080x1920 PNG.
// Usage: draw_text OUT CENTER_Y TEXT FONT SIZE FILL STROKE STROKE_WIDTH MAX_WIDTH
// CENTER_Y counts from the top. FILL and STROKE are #RRGGBB. STROKE_WIDTH is a percentage of SIZE.
// An empty FONT, or one that is not installed, uses the bold system font, which draws emoji in colour.
import AppKit

func fail(_ message: String) -> Never {
  FileHandle.standardError.write(Data((message + "\n").utf8))
  exit(1)
}

let args = CommandLine.arguments
guard args.count == 10, let centerY = Double(args[2]), let size = Double(args[5]),
  let strokeWidth = Double(args[8]), let maxWidth = Double(args[9])
else { fail("usage: draw_text OUT CENTER_Y TEXT FONT SIZE FILL STROKE STROKE_WIDTH MAX_WIDTH") }

func color(_ hex: String) -> NSColor {
  guard hex.count == 7, hex.hasPrefix("#"), let v = Int(hex.dropFirst(), radix: 16) else {
    fail("colour must be #RRGGBB: \(hex)")
  }
  return NSColor(
    deviceRed: CGFloat(v >> 16 & 255) / 255, green: CGFloat(v >> 8 & 255) / 255,
    blue: CGFloat(v & 255) / 255, alpha: 1)
}

let width = 1080
let height = 1920
var font = NSFont.boldSystemFont(ofSize: size)
if !args[4].isEmpty {
  if let named = NSFont(name: args[4], size: size) {
    font = named
  } else {
    FileHandle.standardError.write(Data("font not found, using the system font: \(args[4])\n".utf8))
  }
}

let rep = NSBitmapImageRep(
  bitmapDataPlanes: nil, pixelsWide: width, pixelsHigh: height, bitsPerSample: 8,
  samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
  bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)

let paragraph = NSMutableParagraphStyle()
paragraph.alignment = .center
func styled(_ extra: [NSAttributedString.Key: Any]) -> NSAttributedString {
  var attributes: [NSAttributedString.Key: Any] = [.font: font, .paragraphStyle: paragraph]
  attributes.merge(extra) { _, new in new }
  return NSAttributedString(string: args[3], attributes: attributes)
}
// Two passes: the outline first, then the fill over it, so the outline does not eat the letters.
let outline = styled([.strokeColor: color(args[7]), .strokeWidth: strokeWidth])
let fill = styled([.foregroundColor: color(args[6])])
let textHeight = fill.boundingRect(
  with: NSSize(width: maxWidth, height: Double(height)), options: .usesLineFragmentOrigin
).height
let box = NSRect(
  x: (Double(width) - maxWidth) / 2, y: Double(height) - centerY - textHeight / 2,
  width: maxWidth, height: textHeight)
if strokeWidth > 0 { outline.draw(with: box, options: .usesLineFragmentOrigin) }
fill.draw(with: box, options: .usesLineFragmentOrigin)
NSGraphicsContext.restoreGraphicsState()

do {
  try rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: args[1]))
} catch {
  fail("could not write \(args[1]): \(error)")
}
