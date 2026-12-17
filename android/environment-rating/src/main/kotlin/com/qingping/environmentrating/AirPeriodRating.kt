package com.qingping.environmentrating

enum class PMPeriod(internal val code: Int) {
    HOUR(0), DAY(1), NOWCAST(2)
}

/**
 * One concentration per completed minute, oldest first. Use Double.NaN for gaps.
 * endMinute is the exclusive end on a 24-hour reporting clock (0..1439).
 * Insufficient data yields a null value and UNKNOWN quality.
 */
data class AirPeriodRating private constructor(val value: Double?, val quality: AirQuality) {
    companion object {
        @JvmStatic
        @JvmOverloads
        fun pm25(minutes: DoubleArray, period: PMPeriod, endMinute: Int,
                 standard: PMStandard = PMStandard.EEA_AQI_2024): AirPeriodRating {
            val value = NativeBridge.pmPeriodValue(standard.code, period.code, minutes, endMinute)
            return AirPeriodRating(value.takeIf { it.isFinite() }, AirRating.pm25(value, standard))
        }

        @JvmStatic
        @JvmOverloads
        fun pm10(minutes: DoubleArray, period: PMPeriod, endMinute: Int,
                 standard: PMStandard = PMStandard.EEA_AQI_2024): AirPeriodRating {
            val value = NativeBridge.pmPeriodValue(standard.code, period.code, minutes, endMinute)
            return AirPeriodRating(value.takeIf { it.isFinite() }, AirRating.pm10(value, standard))
        }

        /** Rolling 30 minutes (WHO) or 60 minutes (GB/T or OEHHA). */
        @JvmStatic
        @JvmOverloads
        fun formaldehyde(minutes: DoubleArray,
                         standard: FormaldehydeStandard = FormaldehydeStandard.WHO_2010): AirPeriodRating {
            val value = NativeBridge.hchoPeriodValue(standard.code, minutes)
            return AirPeriodRating(value.takeIf { it.isFinite() }, AirRating.formaldehyde(value, standard))
        }
    }
}
