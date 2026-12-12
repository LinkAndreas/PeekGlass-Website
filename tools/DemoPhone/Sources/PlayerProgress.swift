import SwiftUI

struct PlayerProgress: View {
    var body: some View {
        VStack(spacing: 8) {
            GeometryReader { proxy in
                ZStack(alignment: .leading) {
                    Capsule().fill(.white.opacity(0.25))
                    Capsule().fill(.white.opacity(0.9)).frame(width: proxy.size.width * 0.38)
                }
            }
            .frame(height: 7)
            HStack {
                Text("1:24"); Spacer(); Text("Lossless").font(.caption2.bold()).padding(.horizontal, 6).padding(.vertical, 2)
                    .background(.white.opacity(0.18), in: .rect(cornerRadius: 4)); Spacer(); Text("−2:11")
            }
            .font(.caption.monospacedDigit())
            .foregroundStyle(.white.opacity(0.6))
        }
    }
}
