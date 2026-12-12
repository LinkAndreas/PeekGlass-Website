import SwiftUI

/// A focus-time tracker's summary, with tabs.
struct ActivityScreen: View {
    var body: some View {
        TabView {
            Tab("Summary", systemImage: "chart.bar.fill") {
                NavigationStack {
                    ScrollView {
                        ActivitySummary()
                            .padding(.horizontal)
                    }
                    .background(Color(.systemGroupedBackground))
                    .navigationTitle("Summary")
                    .toolbar {
                        ToolbarItem(placement: .topBarTrailing) {
                            Image(systemName: "person.crop.circle").font(.title2)
                        }
                    }
                }
            }
            Tab("Focus", systemImage: "timer") { Color.clear }
            Tab("Library", systemImage: "square.stack.fill") { Color.clear }
        }
        .tint(.indigo)
    }
}
