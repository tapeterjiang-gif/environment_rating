#include "air_quality_rating.h"

#include <math.h>
#include <stddef.h>

/* These optimizations can remove the required NaN/infinity checks. */
#if defined(__FAST_MATH__) || (defined(__FINITE_MATH_ONLY__) && __FINITE_MATH_ONLY__ > 0)
#error "air_quality_rating requires finite-math-only and fast-math to be disabled"
#endif

static int valid_pm_standard(air_pm_std_t standard)
{
    return standard == AIR_PM_HJ_633_2026 || standard == AIR_PM_EPA_AQI_2026 ||
           standard == AIR_PM_EEA_AQI_2024;
}

static int valid_hcho_standard(air_hcho_std_t standard)
{
    return standard == AIR_HCHO_GBT_18883_2022 ||
           standard == AIR_HCHO_WHO_2010 ||
           standard == AIR_HCHO_OEHHA_2008;
}

static int valid_value(double value)
{
    return isfinite(value) && value >= 0.0;
}

/* AIR_UNKNOWN is zero. Missing readings never override a valid grade. */
static air_quality_t worse_quality(air_quality_t a, air_quality_t b)
{
    return a > b ? a : b;
}

/* Five boundaries separate the six ordered AirQuality grades. */
static air_quality_t rate_by_upper(double value, const double upper[5])
{
    size_t i;
    if (!valid_value(value)) return AIR_UNKNOWN;
    for (i = 0; i < 5; ++i) {
        if (value <= upper[i]) return (air_quality_t)(i + 1);
    }
    return AIR_EXTREMELY_POOR;
}

/* Comparing directly to the next grade avoids rounding across a decimal
 * breakpoint when truncating a scaled EPA measurement. */
static air_quality_t rate_by_next(double value, const double next[5])
{
    size_t i;
    if (!valid_value(value)) return AIR_UNKNOWN;
    for (i = 0; i < 5; ++i) {
        if (value < next[i]) return (air_quality_t)(i + 1);
    }
    return AIR_EXTREMELY_POOR;
}

/* HJ integer rounding uses ties to even. Hourly SO2 stops at Poor. */
static air_quality_t rate_hj_integer(double value, const unsigned upper[],
                                     air_quality_t last_grade)
{
    int grade;
    if (!valid_value(value)) return AIR_UNKNOWN;
    for (grade = AIR_GOOD; grade < (int)last_grade; ++grade) {
        unsigned limit = upper[grade - AIR_GOOD];
        double boundary = (double)limit + 0.5;
        if (value < boundary || (value == boundary && limit % 2u == 0u))
            return (air_quality_t)grade;
    }
    return last_grade;
}

/* Rows: PM2.5, PM10. China/Europe store upper bounds; USA stores the
 * first concentration in each next grade after truncation.
 * Sources and product mapping: README.md (section 2.4).
 */
static const unsigned china_upper[2][5] = {
    {35, 60, 115, 150, 250},
    {50, 120, 250, 350, 420}
};
static const double usa_next[2][5] = {
    {9.1, 35.5, 55.5, 125.5, 225.5},
    {55, 155, 255, 355, 425}
};
static const double europe_upper[2][5] = {
    {5, 15, 50, 90, 140},
    {15, 45, 120, 195, 270}
};

/* Upper-inclusive product bands derived from 0.25, 0.5, 1, 2 and 5 times
 * each standard's reference concentration. See README.md section 2.6.
 */
static const double hcho_upper[3][5] = {
    [AIR_HCHO_WHO_2010] = {0.025, 0.050, 0.100, 0.200, 0.500},
    [AIR_HCHO_GBT_18883_2022] = {0.020, 0.040, 0.080, 0.160, 0.400},
    [AIR_HCHO_OEHHA_2008] = {0.01375, 0.0275, 0.055, 0.110, 0.275}
};

static air_quality_t rate_pm(air_pm_std_t standard, double value,
                             size_t parameter)
{
    switch (standard) {
    case AIR_PM_HJ_633_2026:
        return rate_hj_integer(value, china_upper[parameter], AIR_EXTREMELY_POOR);
    case AIR_PM_EPA_AQI_2026:
        return rate_by_next(value, usa_next[parameter]);
    case AIR_PM_EEA_AQI_2024:
        return rate_by_upper(value, europe_upper[parameter]);
    default:
        return AIR_UNKNOWN;
    }
}

air_voc_rating_t air_rate_voc(int voc_index)
{
    if (voc_index < 1 || voc_index > 500) return AIR_VOC_UNKNOWN;
    if (voc_index <= 150) return AIR_VOC_NORMAL;
    if (voc_index <= 250) return AIR_VOC_ELEVATED;
    if (voc_index <= 400) return AIR_VOC_HIGH;
    return AIR_VOC_VERY_HIGH;
}

air_level_t air_level_voc(int voc_index)
{
    switch (air_rate_voc(voc_index)) {
        case AIR_VOC_NORMAL: return AIR_LEVEL_LOW;
        case AIR_VOC_ELEVATED: return AIR_LEVEL_MEDIUM;
        case AIR_VOC_HIGH: return AIR_LEVEL_HIGH;
        case AIR_VOC_VERY_HIGH: return AIR_LEVEL_CRITICAL;
        default: return AIR_LEVEL_UNKNOWN;
    }
}

air_quality_t air_rate_co2(double co2)
{
    if (!valid_value(co2)) {
        return AIR_UNKNOWN;
    }
    if (co2 < 1000.0) {
        return AIR_GOOD;
    }
    return co2 <= 2000.0 ? AIR_MODERATE : AIR_POOR;
}

air_quality_t air_rate_pm25(air_pm_std_t standard, double pm25)
{
    return rate_pm(standard, pm25, 0);
}

air_quality_t air_rate_pm10(air_pm_std_t standard, double pm10)
{
    return rate_pm(standard, pm10, 1);
}

air_quality_t air_rate_hcho(air_hcho_std_t standard, double hcho)
{
    if (!valid_hcho_standard(standard)) return AIR_UNKNOWN;
    return rate_by_upper(hcho, hcho_upper[standard]);
}

air_quality_t air_rate_o3_eea(double one_hour)
{
    static const double upper[] = {60, 100, 120, 160, 180};
    return rate_by_upper(one_hour, upper);
}

air_quality_t air_rate_o3_hj(double one_hour)
{
    static const unsigned upper[] = {160, 200, 300, 400, 800};
    return rate_hj_integer(one_hour, upper, AIR_EXTREMELY_POOR);
}

air_quality_t air_rate_o3_epa(double eight_hour, double one_hour)
{
    air_quality_t eight_grade = AIR_UNKNOWN;
    air_quality_t one_grade = AIR_UNKNOWN;

    if (!valid_value(eight_hour) ||
        (!isnan(one_hour) && !valid_value(one_hour))) return AIR_UNKNOWN;

    /* EPA truncates ppm to three decimal places. Comparing with the first
     * value of the next band gives the same grade without floating-point
     * multiplication. Eight-hour ozone has no AQI band above 0.200 ppm.
     */
    if (eight_hour < 0.055) eight_grade = AIR_GOOD;
    else if (eight_hour < 0.071) eight_grade = AIR_FAIR;
    else if (eight_hour < 0.086) eight_grade = AIR_MODERATE;
    else if (eight_hour < 0.106) eight_grade = AIR_POOR;
    else if (eight_hour < 0.201) eight_grade = AIR_VERY_POOR;

    /* A one-hour AQI is undefined below 0.125 ppm. EPA may report the
     * higher one-hour or eight-hour AQI; >=301 requires the one-hour value.
     */
    if (valid_value(one_hour)) {
        if (one_hour < 0.125) one_grade = AIR_UNKNOWN;
        else if (one_hour < 0.165) one_grade = AIR_MODERATE;
        else if (one_hour < 0.205) one_grade = AIR_POOR;
        else if (one_hour < 0.405) one_grade = AIR_VERY_POOR;
        else one_grade = AIR_EXTREMELY_POOR;
    }
    return worse_quality(eight_grade, one_grade);
}

air_quality_t air_rate_co_hj(double one_hour)
{
    static const double upper[] = {5.0, 10.0, 35.0, 60.0, 90.0};
    size_t i;
    if (!valid_value(one_hour)) return AIR_UNKNOWN;
    /* HJ 633-2026 rounds CO to 0.1 mg/m3, ties to even. All upper
     * breakpoints are whole numbers, so the exact half-tenth rounds down.
     */
    for (i = 0; i < 5; ++i) {
        if (one_hour <= upper[i] + 0.05)
            return (air_quality_t)(i + 1);
    }
    return AIR_EXTREMELY_POOR;
}

air_quality_t air_rate_co_epa(double eight_hour)
{
    static const double next[] = {4.5, 9.5, 12.5, 15.5, 30.5};
    return rate_by_next(eight_hour, next);
}

air_quality_t air_rate_so2_eea(double one_hour)
{
    static const double upper[] = {20, 40, 125, 190, 275};
    return rate_by_upper(one_hour, upper);
}

air_quality_t air_rate_so2_hj_hourly(double one_hour)
{
    static const unsigned upper[] = {150, 500, 650};
    return rate_hj_integer(one_hour, upper, AIR_POOR);
}

air_quality_t air_rate_so2_hj_daily(double twenty_four_hour)
{
    static const unsigned upper[] = {50, 150, 475, 800, 1600};
    return rate_hj_integer(twenty_four_hour, upper, AIR_EXTREMELY_POOR);
}

air_quality_t air_rate_so2_epa(double one_hour, double twenty_four_hour)
{
    if (!valid_value(one_hour) || !valid_value(twenty_four_hour))
        return AIR_UNKNOWN;
    /* EPA truncates ppb to an integer. The 24-hour series determines
     * AQI >= 201; when it stays below 305, an hourly value >=305 is
     * capped at AQI 200 instead of creating a higher category.
     */
    if (twenty_four_hour >= 605.0) return AIR_EXTREMELY_POOR;
    if (twenty_four_hour >= 305.0) return AIR_VERY_POOR;
    if (one_hour >= 186.0) return AIR_POOR;
    if (one_hour >= 76.0) return AIR_MODERATE;
    if (one_hour >= 36.0) return AIR_FAIR;
    return AIR_GOOD;
}

/* Outdoor NO2: native concentration bands, not an overall AQI. */
air_quality_t air_rate_no2_eea(double one_hour)
{
    static const double upper[] = {10, 25, 60, 100, 150};
    return rate_by_upper(one_hour, upper);
}

air_quality_t air_rate_no2_hj_hourly(double one_hour)
{
    static const unsigned upper[] = {100, 200, 700, 1200, 2340};
    return rate_hj_integer(one_hour, upper, AIR_EXTREMELY_POOR);
}

air_quality_t air_rate_no2_hj_daily(double twenty_four_hour)
{
    static const unsigned upper[] = {40, 80, 180, 280, 565};
    return rate_hj_integer(twenty_four_hour, upper, AIR_EXTREMELY_POOR);
}

air_quality_t air_rate_no2_epa(double one_hour)
{
    static const double next[] = {54, 101, 361, 650, 1250};
    return rate_by_next(one_hour, next);
}

/* Product mapping; Matter defines the enum, not these grade conversions. */
static air_level_t quality_to_level(air_quality_t quality)
{
    switch (quality) {
    case AIR_GOOD:
    case AIR_FAIR:
        return AIR_LEVEL_LOW;
    case AIR_MODERATE: return AIR_LEVEL_MEDIUM;
    case AIR_POOR:
    case AIR_VERY_POOR: return AIR_LEVEL_HIGH;
    case AIR_EXTREMELY_POOR: return AIR_LEVEL_CRITICAL;
    default: return AIR_LEVEL_UNKNOWN;
    }
}

air_level_t air_level_co2(double co2)
{
    return quality_to_level(air_rate_co2(co2));
}

air_level_t air_level_pm25(air_pm_std_t standard, double pm25)
{
    return quality_to_level(air_rate_pm25(standard, pm25));
}

air_level_t air_level_pm10(air_pm_std_t standard, double pm10)
{
    return quality_to_level(air_rate_pm10(standard, pm10));
}

air_level_t air_level_hcho(air_hcho_std_t standard, double hcho)
{
    return quality_to_level(air_rate_hcho(standard, hcho));
}

air_level_t air_level_o3_eea(double one_hour)
{
    return quality_to_level(air_rate_o3_eea(one_hour));
}

air_level_t air_level_o3_hj(double one_hour)
{
    return quality_to_level(air_rate_o3_hj(one_hour));
}

air_level_t air_level_o3_epa(double eight_hour, double one_hour)
{
    return quality_to_level(air_rate_o3_epa(eight_hour, one_hour));
}

air_level_t air_level_co_hj(double one_hour)
{
    return quality_to_level(air_rate_co_hj(one_hour));
}

air_level_t air_level_co_epa(double eight_hour)
{
    return quality_to_level(air_rate_co_epa(eight_hour));
}

air_quality_t air_rate_all(air_pm_std_t pm_std, air_hcho_std_t hcho_std,
                           double co2, double pm25, double pm10, double hcho,
                           air_param_mask_t valid_mask)
{
    air_quality_t overall = AIR_UNKNOWN;
    if (!valid_pm_standard(pm_std) || !valid_hcho_standard(hcho_std) ||
        (valid_mask & ~AIR_MASK_ALL) != 0u) {
        return AIR_UNKNOWN;
    }
    if ((valid_mask & AIR_MASK_CO2) != 0u) {
        overall = air_rate_co2(co2);
    }
    if ((valid_mask & AIR_MASK_PM25) != 0u) {
        overall = worse_quality(overall, air_rate_pm25(pm_std, pm25));
    }
    if ((valid_mask & AIR_MASK_PM10) != 0u) {
        overall = worse_quality(overall, air_rate_pm10(pm_std, pm10));
    }
    if ((valid_mask & AIR_MASK_HCHO) != 0u) {
        overall = worse_quality(overall, air_rate_hcho(hcho_std, hcho));
    }
    return overall;
}
