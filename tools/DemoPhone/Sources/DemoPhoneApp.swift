import SwiftUI

/// Invented screens for PeekGlass's marketing images. `-screen player|activity|inbox` picks one.
@main
struct DemoPhoneApp: App {
    var body: some Scene {
        WindowGroup {
            RootView(screen: DemoScreen.requested)
        }
    }
}

enum DemoScreen: String {
    case player, activity, inbox

    static var requested: DemoScreen {
        let arguments = ProcessInfo.processInfo.arguments
        guard let index = arguments.firstIndex(of: "-screen"), index + 1 < arguments.count else { return .player }
        return DemoScreen(rawValue: arguments[index + 1]) ?? .player
    }
}
