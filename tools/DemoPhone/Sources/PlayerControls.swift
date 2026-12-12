import SwiftUI

struct PlayerControls: View {
    var body: some View {
        HStack {
            Spacer()
            Image(systemName: "backward.fill").font(.system(size: 34))
            Spacer()
            Image(systemName: "pause.fill").font(.system(size: 50))
            Spacer()
            Image(systemName: "forward.fill").font(.system(size: 34))
            Spacer()
        }
        .foregroundStyle(.white)
    }
}
