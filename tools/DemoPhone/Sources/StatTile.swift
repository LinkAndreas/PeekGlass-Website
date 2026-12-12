import SwiftUI

struct StatTile: View {
    let symbol: String
    let tint: Color
    let title: LocalizedStringResource
    let value: String
    var unit: LocalizedStringResource? = nil

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Label { Text(title) } icon: { Image(systemName: symbol) }
                .font(.subheadline.weight(.semibold)).foregroundStyle(tint)
            HStack(alignment: .firstTextBaseline, spacing: 3) {
                Text(value).font(.system(size: 30, weight: .bold, design: .rounded))
                if let unit { Text(unit).font(.headline).foregroundStyle(.secondary) }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(18)
        .background(.background, in: .rect(cornerRadius: 22))
    }
}
