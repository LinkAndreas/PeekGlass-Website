import SwiftUI

struct PlayerVolume: View {
    var body: some View {
        HStack(spacing: 14) {
            Image(systemName: "speaker.fill")
            GeometryReader { proxy in
                ZStack(alignment: .leading) {
                    Capsule().fill(.white.opacity(0.25))
                    Capsule().fill(.white.opacity(0.9)).frame(width: proxy.size.width * 0.64)
                }
            }
            .frame(height: 7)
            Image(systemName: "speaker.wave.3.fill")
        }
        .font(.footnote)
        .foregroundStyle(.white.opacity(0.65))
    }
}
