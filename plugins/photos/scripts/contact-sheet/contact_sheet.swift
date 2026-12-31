import AppKit

// Usage: contact_sheet <output.jpg> <columns> <longest side> (<header> <photo>)...
// Each header is the identifier of its photo, drawn large above it.
// Draws every photo in a grid on white, each with its file name under it, wrapped so long names never
// overlap, and writes one JPEG whose longest side is <longest side>. A photo that does not open is drawn as an
// empty cell with its name. Exits 2 on bad arguments and 3 when the JPEG cannot be written.
@main
struct Main {
    static func main() {
        let arguments = CommandLine.arguments
        guard arguments.count >= 6, arguments.count % 2 == 0, let columns = Int(arguments[2]), let longest = Double(arguments[3]), columns > 0
        else { exit(2) }
        let output = arguments[1]
        let headers = stride(from: 4, to: arguments.count, by: 2).map { arguments[$0] }
        let photos = stride(from: 5, to: arguments.count, by: 2).map { arguments[$0] }
        let rows = (photos.count + columns - 1) / columns
        let cellWidth = 300.0, labelHeight = 90.0, gap = 10.0
        let headerHeight = 90.0
        let cellHeight = 460.0 + headerHeight
        let size = NSSize(width: Double(columns) * cellWidth, height: Double(rows) * cellHeight)
        // Drawn straight at the final size, so a sheet with few columns keeps the detail of each photo.
        let factor = longest / max(size.width, size.height)
        guard let bitmap = NSBitmapImageRep(
            bitmapDataPlanes: nil, pixelsWide: Int((size.width * factor).rounded()),
            pixelsHigh: Int((size.height * factor).rounded()),
            bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
            colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0),
            let context = NSGraphicsContext(bitmapImageRep: bitmap)
        else { exit(3) }
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = context
        context.imageInterpolation = .high
        context.cgContext.scaleBy(x: factor, y: factor)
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
                let room = NSSize(width: cellWidth - 2 * gap, height: cellHeight - headerHeight - labelHeight - 2 * gap)
                let scale = min(room.width / photo.size.width, room.height / photo.size.height)
                let width = photo.size.width * scale, height = photo.size.height * scale
                photo.draw(in: NSRect(
                    x: left + (cellWidth - width) / 2, y: bottom + labelHeight + gap, width: width, height: height))
            }
            let centred = NSMutableParagraphStyle()
            centred.alignment = .center
            (headers[index] as NSString).draw(
                in: NSRect(x: left, y: bottom + cellHeight - headerHeight, width: cellWidth, height: headerHeight - 4),
                withAttributes: [
                    .font: NSFont.boldSystemFont(ofSize: headers[index].count > 2 ? 40 : 64),
                    .foregroundColor: NSColor.black, .paragraphStyle: centred,
                ])
            let name = (path as NSString).lastPathComponent as NSString
            name.draw(in: NSRect(x: left + gap, y: bottom + 4, width: cellWidth - 2 * gap, height: labelHeight - 8),
                      withAttributes: label)
        }
        NSGraphicsContext.restoreGraphicsState()
        guard let jpeg = bitmap.representation(using: .jpeg, properties: [.compressionFactor: 0.75]),
              (try? jpeg.write(to: URL(fileURLWithPath: output))) != nil
        else { exit(3) }
    }
}
