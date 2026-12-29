// Reads video frames on the Mac, without the network.
// `ocr <locale,...> <image>...` prints one JSON line per image with the text Vision recognized.
// `describe <locale>` reads JSON lines with `time` and `text` from stdin and prints each one with a
// `description` written by the Foundation Models on-device model.
import Foundation
import Vision
import FoundationModels

struct OCRLine: Codable { let file: String; let text: [String] }
struct FrameIn: Codable { let time: String; let text: String }
struct FrameOut: Codable { let time: String; let description: String }

func recognize(_ path: String, languages: [String]) -> [String] {
  let request = VNRecognizeTextRequest()
  request.recognitionLevel = .accurate
  request.recognitionLanguages = languages
  request.usesLanguageCorrection = true
  let handler = VNImageRequestHandler(url: URL(fileURLWithPath: path))
  do { try handler.perform([request]) } catch { return [] }
  return (request.results ?? []).compactMap { $0.topCandidates(1).first?.string }
}

func emit<T: Encodable>(_ value: T) {
  let data = try! JSONEncoder().encode(value)
  print(String(data: data, encoding: .utf8)!)
}

@main
struct FrameReader {
  static func main() async {
    let args = Array(CommandLine.arguments.dropFirst())
    guard let mode = args.first else {
      FileHandle.standardError.write("usage: frame_reader ocr <locales> <image>... | describe <locale>\n".data(using: .utf8)!)
      exit(2)
    }
    switch mode {
    case "ocr":
      let languages = args.count > 1 ? args[1].split(separator: ",").map(String.init) : ["pt-BR", "en-US"]
      for path in args.dropFirst(2) { emit(OCRLine(file: path, text: recognize(path, languages: languages))) }
    case "describe":
      guard case .available = SystemLanguageModel.default.availability else {
        FileHandle.standardError.write("Foundation Models unavailable: \(SystemLanguageModel.default.availability)\n".data(using: .utf8)!)
        exit(3)
      }
      let locale = args.count > 1 ? args[1] : "pt-BR"
      let instructions = """
        You describe one frame of a screen recording from a work meeting, using only the text read from the screen.
        Answer in the language of the locale \(locale), in at most two sentences.
        Say what is on screen (a design file, a task, a document, code, a chat) and the main content.
        Do not invent anything the text does not show.
        """
      while let line = readLine() {
        guard let data = line.data(using: .utf8), let frame = try? JSONDecoder().decode(FrameIn.self, from: data) else { continue }
        let session = LanguageModelSession(instructions: instructions)
        let text = String(frame.text.prefix(2500))
        let answer = (try? await session.respond(to: "Text read from the screen:\n\(text)").content) ?? ""
        emit(FrameOut(time: frame.time, description: answer.trimmingCharacters(in: .whitespacesAndNewlines)))
      }
    default:
      FileHandle.standardError.write("unknown mode \(mode)\n".data(using: .utf8)!)
      exit(2)
    }
  }
}
