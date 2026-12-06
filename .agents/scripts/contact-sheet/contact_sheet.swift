import AppKit

// Usage: contact_sheet <output.jpg> <columns> <longest side> <photo>...
// Draws every photo in a grid on white, each with its file name under it, wrapped so long names never
// overlap, and writes one JPEG no longer than <longest side>. A photo that does not open is drawn as an
// empty cell with its name. Exits 2 on bad arguments and 3 when the JPEG cannot be written.
@main
struct Main {
    static func main() {
        let arguments = CommandLine.arguments
        guard arguments.count >= 5, let columns = Int(arguments[2]), let longest = Double(arguments[3]), columns > 0
        else { exit(2) }
        let output = arguments[1]
        let photos = Array(arguments[4...])
        let rows = (photos.count + columns - 1) / columns
        let cellWidth = 300.0, cellHeight = 460.0, labelHeight = 90.0, gap = 10.0
        let size = NSSize(width: Double(columns) * cellWidth, height: Double(rows) * cellHeight)
        let sheet = NSImage(size: size)
        sheet.lockFocus()
        NSColor.white.setFill()
        NSRect(origin: .zero, size: size).fill()
        let label: [NSAttributedString.Key: Any] = [
            .font: NSFont.boldSystemFont(ofSize: 15), .foregroundColor: NSColor.systemRed,
        ]
        for (index, path) in photos.enumerated() {
            let row = index / columns, column = index % columns
            let left = Double(column) * cellWidth
            let bottom = Double(rows - 1 - row) * cellHeight
            if let photo = NSImage(contentsOfFile: path), photo.size.width > 0, photo.size.height > 0 {
                let room = NSSize(width: cellWidth - 2 * gap, height: cellHeight - labelHeight - 2 * gap)
                let scale = min(room.width / photo.size.width, room.height / photo.size.height)
                let width = photo.size.width * scale, height = photo.size.height * scale
                photo.draw(in: NSRect(
                    x: left + (cellWidth - width) / 2, y: bottom + labelHeight + gap, width: width, height: height))
            }
            let name = (path as NSString).lastPathComponent as NSString
            name.draw(in: NSRect(x: left + gap, y: bottom + 4, width: cellWidth - 2 * gap, height: labelHeight - 8),
                      withAttributes: label)
        }
        sheet.unlockFocus()
        let factor = min(1.0, longest / max(size.width, size.height))
        let target = NSSize(width: (size.width * factor).rounded(), height: (size.height * factor).rounded())
        guard let bitmap = NSBitmapImageRep(
            bitmapDataPlanes: nil, pixelsWide: Int(target.width), pixelsHigh: Int(target.height),
            bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
            colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)
        else { exit(3) }
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: bitmap)
        sheet.draw(in: NSRect(origin: .zero, size: target))
        NSGraphicsContext.restoreGraphicsState()
        guard let jpeg = bitmap.representation(using: .jpeg, properties: [.compressionFactor: 0.75]),
              (try? jpeg.write(to: URL(fileURLWithPath: output))) != nil
        else { exit(3) }
    }
}
