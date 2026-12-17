import XCTest
import EnvironmentRating

final class AirPeriodRatingTests: XCTestCase {
    func testClosedHourAndDay() {
        let data = Array(repeating: 18.0, count: 1440) + [120]
        let pm25 = AirPeriodRating.pm25(data, period: .hour, endMinute: 1)
        XCTAssertEqual(pm25.value, 18)
        XCTAssertEqual(pm25.quality, .moderate)
        XCTAssertEqual(AirPeriodRating.pm10(data, period: .day, endMinute: 1, standard: .hj6332026).quality, .good)
        XCTAssertNil(AirPeriodRating.pm10(data, period: .day, endMinute: Int.max).value)
        XCTAssertNil(AirPeriodRating.pm25([], period: .hour, endMinute: 0).value)
    }

    func testNowCastAndRollingAverage() {
        let history = Array(repeating: 8.0, count: 60) + Array(repeating: Double.nan, count: 60)
                    + Array(repeating: 18.0, count: 60)
        XCTAssertEqual(AirPeriodRating.pm25(history, period: .nowcast, endMinute: 0, standard: .epaAQI2026).value, 16)
        XCTAssertNil(AirPeriodRating.pm25(history, period: .nowcast, endMinute: 0).value)
        let minutes = Array(repeating: 0.1, count: 30)
        XCTAssertEqual(AirPeriodRating.formaldehyde(minutes).quality, .moderate)
        XCTAssertEqual(AirPeriodRating.formaldehyde(minutes, standard: .gbt188832022).quality, .unknown)
        XCTAssertNil(AirPeriodRating.formaldehyde(minutes + [.nan]).value)
    }
}
