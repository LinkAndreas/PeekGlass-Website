import SwiftUI

struct PlayerTitleRow: View {
    var body: some View {
        HStack {
            VStack(alignment: .leading, spacing: 4) {
                Text("Golden Hour").font(.title2.bold())
                Text("Nova Lane — Coastlines").font(.title3).foregroundStyle(.white.opacity(0.65))
            }
            Spacer()
            Image(systemName: "star.fill").font(.title3).foregroundStyle(.white.opacity(0.9))
                .frame(width: 40, height: 40).glassEffect(in: .circle)
            Image(systemName: "ellipsis").font(.title3)
                .frame(width: 40, height: 40).glassEffect(in: .circle)
        }
        .foregroundStyle(.white)
    }
}
