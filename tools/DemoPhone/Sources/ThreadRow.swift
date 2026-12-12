import SwiftUI

struct ThreadRow: View {
    let name: String
    let initials: String
    /// Shown instead of the initials, for a group.
    let symbol: String?
    let tint: Color
    let preview: LocalizedStringResource
    let time: String
    let unread: Bool

    var body: some View {
        HStack(alignment: .top, spacing: 12) {
            Group { if let symbol { Image(systemName: symbol) } else { Text(initials) } }.font(.headline).foregroundStyle(.white)
                .frame(width: 50, height: 50).background(tint.gradient, in: .circle)
            VStack(alignment: .leading, spacing: 3) {
                HStack {
                    Text(name).font(.headline)
                    Spacer()
                    Text(time).font(.subheadline).foregroundStyle(unread ? .blue : .secondary)
                }
                HStack(alignment: .top) {
                    Text(preview).font(.subheadline).foregroundStyle(.secondary).lineLimit(2)
                    Spacer()
                    if unread { Circle().fill(.blue).frame(width: 10, height: 10).padding(.top, 4) }
                }
            }
        }
        .padding(.vertical, 4)
    }
}
