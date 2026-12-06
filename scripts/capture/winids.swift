import CoreGraphics
import Foundation
// Prints "id<TAB>width<TAB>height<TAB>title" for the on-screen windows of the named app.
let owner = CommandLine.arguments[1]
let list = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as! [[String: Any]]
for w in list where (w[kCGWindowOwnerName as String] as? String) == owner && (w[kCGWindowLayer as String] as? Int) == 0 {
    let b = w[kCGWindowBounds as String] as! [String: CGFloat]
    print("\(w[kCGWindowNumber as String]!)\t\(Int(b["Width"]!))\t\(Int(b["Height"]!))\t\(w[kCGWindowName as String] as? String ?? "")")
}
