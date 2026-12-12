import SwiftUI

struct SessionsCard: View {
    /// The whole day, for iPad.
    var extended = false
    private let sessions: [(String, Color, LocalizedStringResource, String, String)] = [
        ("pencil.and.scribble", .pink, "Design review", DemoFormat.range((9, 0), (10, 30)), DemoFormat.duration(minutes: 90)),
        ("chevron.left.forwardslash.chevron.right", .blue, "Deep work", DemoFormat.range((11, 0), (13, 15)), DemoFormat.duration(minutes: 135)),
        ("book.fill", .orange, "Reading", DemoFormat.range((17, 40), (18, 20)), DemoFormat.duration(minutes: 40)),
    ]
    private let more: [(String, Color, LocalizedStringResource, String, String)] = [
        ("envelope.fill", .teal, "Inbox zero", DemoFormat.range((14, 0), (14, 45)), DemoFormat.duration(minutes: 45)),
        ("music.note", .purple, "Practice", DemoFormat.range((19, 30), (20, 15)), DemoFormat.duration(minutes: 45)),
    ]

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Text("Today").textCase(.uppercase).font(.footnote.weight(.semibold)).foregroundStyle(.secondary).padding(.bottom, 8)
            let rows = extended ? sessions + more : sessions
            ForEach(rows.indices, id: \.self) { index in
                let session = rows[index]
                SessionRow(symbol: session.0, tint: session.1, title: session.2, time: session.3, duration: session.4)
                if index < rows.count - 1 { Divider().padding(.leading, 52) }
            }
        }
        .padding(18)
        .background(.background, in: .rect(cornerRadius: 22))
    }
}
