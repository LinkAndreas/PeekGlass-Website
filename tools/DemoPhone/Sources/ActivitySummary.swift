import SwiftUI

/// The summary's cards: stacked on iPhone, side by side on iPad.
struct ActivitySummary: View {
    @Environment(\.horizontalSizeClass) private var sizeClass

    var body: some View {
        if sizeClass == .regular {
            VStack(spacing: 20) {
                HStack(alignment: .top, spacing: 20) {
                    FocusChartCard(chartHeight: 330)
                    VStack(spacing: 20) {
                        StatTile(symbol: "flame.fill", tint: .orange, title: "Streak", value: 12.formatted(), unit: "days")
                        StatTile(symbol: "target", tint: .indigo, title: "Goal", value: 0.86.formatted(.percent))
                        StatTile(symbol: "moon.stars.fill", tint: .teal, title: "Breaks", value: 7.formatted())
                        StatTile(symbol: "bell.slash.fill", tint: .pink, title: "Quiet hours", value: DemoFormat.duration(minutes: 230))
                    }
                    .frame(width: 260)
                }
                SessionsCard(extended: true)
            }
            .padding(.top, 8)
        } else {
            VStack(spacing: 16) {
                FocusChartCard()
                HStack(spacing: 16) {
                    StatTile(symbol: "flame.fill", tint: .orange, title: "Streak", value: 12.formatted(), unit: "days")
                    StatTile(symbol: "target", tint: .indigo, title: "Goal", value: 0.86.formatted(.percent))
                }
                SessionsCard()
            }
        }
    }
}
