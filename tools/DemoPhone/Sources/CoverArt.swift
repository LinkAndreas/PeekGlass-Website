import SwiftUI

/// Generated album art: a sunset mesh with a soft sun, no picture needed.
struct CoverArt: View {
    var body: some View {
        MeshGradient(
            width: 3, height: 3,
            points: [[0, 0], [0.5, 0], [1, 0], [0, 0.5], [0.62, 0.45], [1, 0.5], [0, 1], [0.5, 1], [1, 1]],
            colors: [
                Color(red: 1.0, green: 0.76, blue: 0.48), Color(red: 0.99, green: 0.55, blue: 0.45), Color(red: 0.93, green: 0.36, blue: 0.5),
                Color(red: 0.98, green: 0.45, blue: 0.42), Color(red: 0.86, green: 0.27, blue: 0.5), Color(red: 0.55, green: 0.22, blue: 0.6),
                Color(red: 0.56, green: 0.2, blue: 0.52), Color(red: 0.32, green: 0.16, blue: 0.5), Color(red: 0.14, green: 0.1, blue: 0.32),
            ]
        )
        .overlay(alignment: .center) {
            Circle()
                .fill(.white.opacity(0.85))
                .frame(width: 92)
                .blur(radius: 18)
                .offset(x: 34, y: 10)
        }
    }
}
