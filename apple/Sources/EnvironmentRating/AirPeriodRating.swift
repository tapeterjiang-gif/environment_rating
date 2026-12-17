import CEnvironmentRating

public enum PMPeriod: Sendable {
    case hour, day, nowcast

    var cValue: air_pm_period_t {
        switch self {
        case .hour: return AIR_PM_HOUR
        case .day: return AIR_PM_DAY
        case .nowcast: return AIR_PM_NOWCAST
        }
    }
}

/// One concentration per completed minute, oldest first. Keep missing slots as .nan.
/// endMinute is the exclusive end on a 24-hour reporting clock (0...1439).
public struct AirPeriodRating: Equatable, Sendable {
    public let value: Double?
    public let quality: AirQuality

    private init(_ result: air_period_rating_t) {
        value = result.value.isFinite ? result.value : nil
        quality = AirQuality(result.quality)
    }

    public static func pm25(_ minutes: [Double], period: PMPeriod, endMinute: Int,
                            standard: PMStandard = .eeaAQI2024) -> Self {
        minutes.withUnsafeBufferPointer {
            Self(air_rate_pm25_period(standard.cValue, period.cValue, $0.baseAddress,
                                      $0.count, Int32(clamping: endMinute)))
        }
    }

    public static func pm10(_ minutes: [Double], period: PMPeriod, endMinute: Int,
                            standard: PMStandard = .eeaAQI2024) -> Self {
        minutes.withUnsafeBufferPointer {
            Self(air_rate_pm10_period(standard.cValue, period.cValue, $0.baseAddress,
                                      $0.count, Int32(clamping: endMinute)))
        }
    }

    /// Rolling average over the latest 30 minutes (WHO) or 60 minutes (GB/T, OEHHA).
    public static func formaldehyde(_ minutes: [Double],
                                    standard: FormaldehydeStandard = .who2010) -> Self {
        minutes.withUnsafeBufferPointer {
            Self(air_rate_hcho_period(standard.cValue, $0.baseAddress, $0.count))
        }
    }
}
