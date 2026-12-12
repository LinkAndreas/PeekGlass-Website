import Charts
import SwiftUI

struct FocusChartCard: View {
    var chartHeight: CGFloat = 170
    private let hours = [3.2, 4.6, 2.8, 5.1, 4.2, 1.6, 3.9]

    /// Monday first, as very short weekday names in the app's language.
    private var days: [String] {
        let symbols = Calendar.current.veryShortStandaloneWeekdaySymbols
        return Array(symbols[1...] + symbols[..<1])
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            Text("Focus this week").textCase(.uppercase).font(.footnote.weight(.semibold)).foregroundStyle(.secondary)
            HStack(alignment: .firstTextBaseline, spacing: 4) {
                Text(25.4.formatted(.number.precision(.fractionLength(1)))).font(.system(size: 40, weight: .bold, design: .rounded))
                Text("hours").font(.title3.weight(.semibold)).foregroundStyle(.secondary)
            }
            Text("↑ \(0.18.formatted(.percent)) from last week").font(.subheadline.weight(.medium)).foregroundStyle(.green)
            Chart(hours.indices, id: \.self) { index in
                BarMark(x: .value("Day", "\(index)"), y: .value("Hours", hours[index]), width: 22)
                    .foregroundStyle(index == 3 ? AnyShapeStyle(.indigo) : AnyShapeStyle(.indigo.opacity(0.35)))
                    .clipShape(.rect(cornerRadius: 6))
            }
            .chartXAxis {
                AxisMarks { value in
                    AxisValueLabel { Text(days[Int(value.as(String.self) ?? "0") ?? 0]) }
                }
            }
            .chartYAxis { AxisMarks(position: .trailing, values: [0, 2, 4, 6]) }
            .frame(height: chartHeight)
            .padding(.top, 12)
        }
        .padding(18)
        .background(.background, in: .rect(cornerRadius: 22))
    }
}
