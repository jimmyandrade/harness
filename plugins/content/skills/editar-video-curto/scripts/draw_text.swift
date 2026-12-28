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

// Position of each argument in the command line, in the order of the usage. BOX is optional and last.
enum Argument: Int {
  case out = 1
  case centerY, text, font, size, fill, stroke, strokeWidth, maxWidth, width, height, centerX, box
}
let args = CommandLine.arguments
let countWithoutBox = Argument.box.rawValue
let countWithBox = countWithoutBox + 1
let hasBox = args.count == countWithBox
func value(_ argument: Argument) -> String { args[argument.rawValue] }

guard args.count == countWithoutBox || hasBox,
  let centerY = Double(value(.centerY)), let size = Double(value(.size)),
  let strokeWidth = Double(value(.strokeWidth)), let maxWidth = Double(value(.maxWidth)),
  let width = Int(value(.width)), let height = Int(value(.height)),
  let centerX = Double(value(.centerX))
else {
  fail("usage: draw_text OUT CENTER_Y TEXT FONT SIZE FILL STROKE STROKE_WIDTH MAX_WIDTH WIDTH HEIGHT CENTER_X [BOX]")
}

let smallestFontSize = 1.0
let fontSizeStep = 1.0
let percent = 100.0
// Space between the letters and each side of the box, as a share of the font size.
let boxPaddingShare = 0.35
let noPadding = 0.0
let boxOpacity = 0.65

// #RRGGBB: one byte for each channel, red in the highest one.
let colorLength = 7
let hexadecimal = 16
let bitsPerChannel = 8
let channelMaximum = 255
func color(_ hex: String) -> NSColor {
  guard hex.count == colorLength, hex.hasPrefix("#"),
    let packed = Int(hex.dropFirst(), radix: hexadecimal)
  else {
    fail("colour must be #RRGGBB: \(hex)")
  }
  func channel(_ bytesFromTheRight: Int) -> CGFloat {
    CGFloat(packed >> (bytesFromTheRight * bitsPerChannel) & channelMaximum) / CGFloat(channelMaximum)
  }
  return NSColor(deviceRed: channel(2), green: channel(1), blue: channel(0), alpha: 1)
}

if !value(.font).isEmpty && NSFont(name: value(.font), size: size) == nil {
  FileHandle.standardError.write(Data("font not found, using the system font: \(value(.font))\n".utf8))
}
func fontOfSize(_ points: Double) -> NSFont {
  NSFont(name: value(.font), size: points) ?? NSFont.boldSystemFont(ofSize: points)
}
func padding(_ points: Double) -> Double { hasBox ? points * boxPaddingShare : noPadding }
// The outline reaches half of its width beyond each side of a line.
func widestLine(_ points: Double) -> Double {
  let attributes: [NSAttributedString.Key: Any] = [.font: fontOfSize(points)]
  let widths = value(.text).components(separatedBy: "\n").map {
    Double(($0 as NSString).size(withAttributes: attributes).width)
  }
  return widths.max()! + points * max(strokeWidth, 0) / percent
}
// Width taken in the frame: the widest line plus the box on both sides of it.
func occupiedWidth(_ points: Double) -> Double { widestLine(points) + 2 * padding(points) }
func fits(_ points: Double) -> Bool { occupiedWidth(points) <= maxWidth }
// Where something of this length starts so that its middle falls on the centre.
func start(center: Double, length: Double) -> Double { center - length / 2 }

var used = size
while used > smallestFontSize && !fits(used) { used -= fontSizeStep }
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
  return NSAttributedString(string: value(.text), attributes: attributes)
}
// Two passes: the outline first, then the fill over it, so the outline does not eat the letters.
let outline = styled([.strokeColor: color(value(.stroke)), .strokeWidth: strokeWidth])
let fill = styled([.foregroundColor: color(value(.fill))])
let textHeight = fill.boundingRect(
  with: NSSize(width: Double(width), height: Double(height)), options: .usesLineFragmentOrigin
).height
let box = NSRect(
  x: start(center: centerX, length: Double(width)),
  // AppKit counts from the bottom, and CENTER_Y from the top.
  y: start(center: Double(height) - centerY, length: textHeight),
  width: Double(width), height: textHeight)
if hasBox {
  let pad = padding(used)
  let wide = occupiedWidth(used)
  color(value(.box)).withAlphaComponent(boxOpacity).setFill()
  NSBezierPath(
    roundedRect: NSRect(
      x: start(center: centerX, length: wide), y: Double(box.minY) - pad / 2,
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
  try rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: value(.out)))
} catch {
  fail("could not write \(value(.out)): \(error)")
}
print("\(Int(used)) \(Int((textHeight + padding(used)).rounded(.up)))")
