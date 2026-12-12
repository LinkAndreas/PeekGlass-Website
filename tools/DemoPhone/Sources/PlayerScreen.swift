import SwiftUI

/// A music app's Now Playing screen.
struct PlayerScreen: View {
    var body: some View {
        ZStack {
            CoverArt().blur(radius: 60).opacity(0.75).ignoresSafeArea()
            Color.black.opacity(0.25).ignoresSafeArea()
            VStack(spacing: 0) {
                Capsule().fill(.white.opacity(0.4)).frame(width: 38, height: 5).padding(.top, 8)
                CoverArt()
                    .aspectRatio(1, contentMode: .fit)
                    .clipShape(.rect(cornerRadius: 14))
                    .shadow(color: .black.opacity(0.35), radius: 30, y: 18)
                    .padding(.horizontal, 30)
                    .frame(maxWidth: 560)
                    .padding(.top, 44)
                PlayerTitleRow().padding(.top, 40)
                PlayerProgress().padding(.top, 26)
                PlayerControls().padding(.top, 34)
                PlayerVolume().padding(.top, 36)
                Spacer(minLength: 0)
                PlayerFooter()
            }
            .padding(.horizontal, 30)
            .frame(maxWidth: 680)
        }
    }
}
