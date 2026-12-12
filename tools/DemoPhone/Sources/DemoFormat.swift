import Foundation

/// Fixed moments, formatted in the app's language, so every screenshot shows the same day.
enum DemoFormat {
    /// Today at 9:41, the time the status bar shows (iPad's also shows today's date).
    static let now = Calendar.current.date(bySettingHour: 9, minute: 41, second: 0, of: .now)!

    static func today(_ hour: Int, _ minute: Int) -> Date {
        Calendar.current.date(bySettingHour: hour, minute: minute, second: 0, of: now)!
    }

    static func time(_ hour: Int, _ minute: Int) -> String {
        today(hour, minute).formatted(date: .omitted, time: .shortened)
    }

    static func range(_ from: (Int, Int), _ to: (Int, Int)) -> String {
        (today(from.0, from.1)..<today(to.0, to.1)).formatted(.interval.hour().minute())
    }

    static func duration(minutes: Int) -> String {
        Duration.seconds(minutes * 60).formatted(.units(allowed: [.hours, .minutes], width: .narrow))
    }

    /// The weekday `daysAgo` before today, as its full name.
    static func weekday(daysAgo: Int) -> String {
        let date = Calendar.current.date(byAdding: .day, value: -daysAgo, to: now)!
        return date.formatted(.dateTime.weekday(.wide))
    }

    /// The initials on an avatar: two letters for Latin and Cyrillic names, one character otherwise.
    static func initials(_ name: String) -> String {
        let words = name.split(separator: " ")
        let isAlphabetic = name.unicodeScalars.allSatisfy { $0.value < 0x0500 || $0 == " " }
        guard isAlphabetic, words.count > 1 else { return String(name.prefix(1)) }
        return words.prefix(2).compactMap { $0.first.map(String.init) }.joined()
    }
}
