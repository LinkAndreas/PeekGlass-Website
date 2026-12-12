import SwiftUI

struct SessionRow: View {
    let symbol: String
    let tint: Color
    let title: LocalizedStringResource
    let time: String
    let duration: String

    var body: some View {
        HStack(spacing: 14) {
            Image(systemName: symbol).font(.body.weight(.semibold)).foregroundStyle(.white)
                .frame(width: 38, height: 38).background(tint.gradient, in: .rect(cornerRadius: 10))
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(.body.weight(.semibold))
                Text(time).font(.subheadline).foregroundStyle(.secondary)
            }
            Spacer()
            Text(duration).font(.body.monospacedDigit()).foregroundStyle(.secondary)
        }
        .padding(.vertical, 9)
    }
}
