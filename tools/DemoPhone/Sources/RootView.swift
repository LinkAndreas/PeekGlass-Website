import SwiftUI

struct RootView: View {
    let screen: DemoScreen

    var body: some View {
        switch screen {
        case .player: PlayerScreen().preferredColorScheme(.dark)
        case .activity: ActivityScreen().preferredColorScheme(.light)
        case .inbox: InboxScreen().preferredColorScheme(.light)
        }
    }
}
