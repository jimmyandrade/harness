// Draws one block of text, outlined and centred, on a transparent PNG the size of the frame.
// Lines break only where TEXT has a line break. The font shrinks until the widest line fits
// MAX_WIDTH. Prints the size used and the height of the text block, as "SIZE HEIGHT".
// Usage: draw_text OUT CENTER_Y TEXT FONT SIZE FILL STROKE STROKE_WIDTH MAX_WIDTH WIDTH HEIGHT CENTER_X [BOX]
// BOX, when given, is the #RRGGBB of a translucent rounded box behind the text, as closed captions have.
// MAX_WIDTH and the printed height count the box, not only the letters.
// CENTER_Y counts from the top and CENTER_X from the left. FILL and STROKE are #RRGGBB. STROKE_WIDTH is a percentage of SIZE.
// An empty FONT, or one that is not installed, uses the bold system font, which draws emoji in colour.
import AppKit

func fail(_ message: String) -> Never {
  FileHandle.standardError.write(Data((message + "\n").utf8))
  exit(1)
}

let args = CommandLine.arguments
guard args.count == 13 || args.count == 14, let centerY = Double(args[2]), let size = Double(args[5]),
  let strokeWidth = Double(args[8]), let maxWidth = Double(args[9]),
  let width = Int(args[10]), let height = Int(args[11]),
  let centerX = Double(args[12])
else {
  fail("usage: draw_text OUT CENTER_Y TEXT FONT SIZE FILL STROKE STROKE_WIDTH MAX_WIDTH WIDTH HEIGHT CENTER_X [BOX]")
}

func color(_ hex: String) -> NSColor {
  guard hex.count == 7, hex.hasPrefix("#"), let v = Int(hex.dropFirst(), radix: 16) else {
    fail("colour must be #RRGGBB: \(hex)")
  }
  return NSColor(
    deviceRed: CGFloat(v >> 16 & 255) / 255, green: CGFloat(v >> 8 & 255) / 255,
    blue: CGFloat(v & 255) / 255, alpha: 1)
}

if !args[4].isEmpty && NSFont(name: args[4], size: size) == nil {
  FileHandle.standardError.write(Data("font not found, using the system font: \(args[4])\n".utf8))
}
func fontOfSize(_ points: Double) -> NSFont {
  NSFont(name: args[4], size: points) ?? NSFont.boldSystemFont(ofSize: points)
}
let hasBox = args.count == 14
// Space between the letters and each side of the box.
func padding(_ points: Double) -> Double { hasBox ? points * 0.35 : 0 }
// The outline reaches half of its width beyond each side of a line.
func widestLine(_ points: Double) -> Double {
  let attributes: [NSAttributedString.Key: Any] = [.font: fontOfSize(points)]
  let widths = args[3].components(separatedBy: "\n").map {
    Double(($0 as NSString).size(withAttributes: attributes).width)
  }
  return widths.max()! + points * max(strokeWidth, 0) / 100
}
var used = size
while used > 1 && widestLine(used) + 2 * padding(used) > maxWidth { used -= 1 }
let font = fontOfSize(used)

let rep = NSBitmapImageRep(
  bitmapDataPlanes: nil, pixelsWide: width, pixelsHigh: height, bitsPerSample: 8,
  samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
  bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.saveGraphicsState()
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)

let paragraph = NSMutableParagraphStyle()
paragraph.alignment = .center
// Clipping instead of wrapping: a line is never split, not even at a hyphen.
paragraph.lineBreakMode = .byClipping
func styled(_ extra: [NSAttributedString.Key: Any]) -> NSAttributedString {
  var attributes: [NSAttributedString.Key: Any] = [.font: font, .paragraphStyle: paragraph]
  attributes.merge(extra) { _, new in new }
  return NSAttributedString(string: args[3], attributes: attributes)
}
// Two passes: the outline first, then the fill over it, so the outline does not eat the letters.
let outline = styled([.strokeColor: color(args[7]), .strokeWidth: strokeWidth])
let fill = styled([.foregroundColor: color(args[6])])
let textHeight = fill.boundingRect(
  with: NSSize(width: Double(width), height: Double(height)), options: .usesLineFragmentOrigin
).height
let box = NSRect(
  x: centerX - Double(width) / 2, y: Double(height) - centerY - textHeight / 2,
  width: Double(width), height: textHeight)
if hasBox {
  let pad = padding(used)
  let wide = widestLine(used) + 2 * pad
  color(args[13]).withAlphaComponent(0.65).setFill()
  NSBezierPath(
    roundedRect: NSRect(
      x: centerX - wide / 2, y: Double(box.minY) - pad / 2,
      width: wide, height: Double(box.height) + pad),
    xRadius: pad / 2, yRadius: pad / 2
  ).fill()
}
// Round joins: a mitred outline grows spikes on sharp letters such as M.
NSGraphicsContext.current?.cgContext.setLineJoin(.round)
if strokeWidth > 0 { outline.draw(with: box, options: .usesLineFragmentOrigin) }
fill.draw(with: box, options: .usesLineFragmentOrigin)
NSGraphicsContext.restoreGraphicsState()

do {
  try rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: args[1]))
} catch {
  fail("could not write \(args[1]): \(error)")
}
print("\(Int(used)) \(Int((textHeight + padding(used)).rounded(.up)))")
