// Reads every .jpg in a folder with Vision, on the device, and prints one JSON line per frame:
// the people in it (horizontal center, share of the frame height, and the feet from the top left), where the highest hand is
// against the shoulders and hips, and the scene labels. Frames are named by second, as 001.jpg.
import Foundation
import Vision

struct Person: Codable { let x: Double; let height: Double; let foot: [Double] }
struct Frame: Codable { let second: Int; let people: [Person]; let hands: String?; let scene: [String] }

func round2(_ v: CGFloat) -> Double { (Double(v) * 100).rounded() / 100 }

let dir = CommandLine.arguments[1]
let files = try FileManager.default.contentsOfDirectory(atPath: dir).filter { $0.hasSuffix(".jpg") }.sorted()
let encoder = JSONEncoder()

for name in files {
  let url = URL(fileURLWithPath: dir).appendingPathComponent(name)
  let people = VNDetectHumanRectanglesRequest()
  people.upperBodyOnly = false
  let pose = VNDetectHumanBodyPoseRequest()
  let scene = VNClassifyImageRequest()
  try? VNImageRequestHandler(url: url).perform([people, pose, scene])

  var hands: String? = nil
  for observation in pose.results ?? [] {
    guard let points = try? observation.recognizedPoints(.all) else { continue }
    func y(_ joint: VNHumanBodyPoseObservation.JointName) -> CGFloat? {
      guard let p = points[joint], p.confidence > 0.3 else { return nil }
      return p.location.y
    }
    guard let shoulder = [y(.leftShoulder), y(.rightShoulder)].compactMap({ $0 }).max(),
          let hip = [y(.leftHip), y(.rightHip)].compactMap({ $0 }).min(),
          let wrist = [y(.leftWrist), y(.rightWrist)].compactMap({ $0 }).max() else { continue }
    let level = wrist > shoulder ? "above_shoulder" : (wrist > hip ? "chest" : "below")
    if hands != "above_shoulder" { hands = level }
  }

  let frame = Frame(
    second: Int(name.prefix(while: { $0.isNumber })) ?? 0,
    people: (people.results ?? []).map { Person(x: round2($0.boundingBox.midX), height: round2($0.boundingBox.height), foot: [round2($0.boundingBox.midX), round2(1 - $0.boundingBox.minY)]) },
    hands: hands,
    scene: (scene.results ?? []).filter { $0.confidence > 0.25 }.prefix(4).map { $0.identifier }
  )
  print(String(data: try encoder.encode(frame), encoding: .utf8)!)
}
