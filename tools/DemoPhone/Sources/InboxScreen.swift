import SwiftUI

/// A team chat app's inbox.
struct InboxScreen: View {
    @State private var search = ""
    /// Name, group symbol (nil for a person), tint, last message, time, unread.
    private let threads: [(LocalizedStringResource, String?, Color, LocalizedStringResource, String, Bool)] = [
        ("Maya Chen", nil, .pink, "Ship it! The new onboarding looks great on the iPhone 17 Pro 🎉", DemoFormat.time(9, 41), true),
        ("Design Team", "paintpalette.fill", .indigo, "Leo: Updated the store screenshots — have a look", DemoFormat.time(9, 12), true),
        ("Jonas Weber", nil, .orange, "Can you record a quick demo for the keynote?", DemoFormat.time(8, 55), false),
        ("Priya Patel", nil, .teal, "Build 42 is ready for testing.", String(localized: "Yesterday"), false),
        ("Launch Room", "megaphone.fill", .purple, "Ava: Press kit is ready — link inside", String(localized: "Yesterday"), false),
        ("Sam Okafor", nil, .green, "Thanks for the walkthrough, super helpful!", DemoFormat.weekday(daysAgo: 2), false),
        ("Elena Rossi", nil, .blue, "Let’s sync on the iPad layout tomorrow", DemoFormat.weekday(daysAgo: 3), false),
    ]

    var body: some View {
        TabView {
            Tab("Chats", systemImage: "bubble.left.and.bubble.right.fill") {
                NavigationStack {
                    List(threads.indices, id: \.self) { index in
                        let thread = threads[index]
                        let name = String(localized: thread.0)
                        ThreadRow(name: name, initials: DemoFormat.initials(name), symbol: thread.1, tint: thread.2,
                                  preview: thread.3, time: thread.4, unread: thread.5)
                    }
                    .listStyle(.plain)
                    .navigationTitle("Chats")
                    .searchable(text: $search)
                    .toolbar {
                        ToolbarItem(placement: .topBarTrailing) { Image(systemName: "square.and.pencil") }
                    }
                }
            }
            Tab("Calls", systemImage: "phone.fill") { Color.clear }
            Tab("People", systemImage: "person.2.fill") { Color.clear }
            Tab("Settings", systemImage: "gearshape.fill") { Color.clear }
        }
        .tint(.blue)
    }
}
