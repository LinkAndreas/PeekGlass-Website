import SwiftUI

struct PlayerFooter: View {
    var body: some View {
        HStack {
            Spacer(); Image(systemName: "quote.bubble")
            Spacer(); Image(systemName: "airplay.audio")
            Spacer(); Image(systemName: "list.bullet")
            Spacer()
        }
        .font(.title3)
        .foregroundStyle(.white.opacity(0.7))
        .padding(.bottom, 20)
    }
}
