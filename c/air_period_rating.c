#include "air_period_rating.h"
#include <math.h>

#if defined(__FAST_MATH__) || (defined(__FINITE_MATH_ONLY__) && __FINITE_MATH_ONLY__ > 0)
#error "air_period_rating requires finite-math-only and fast-math to be disabled"
#endif

/* Compensated summation limits drift at decimal grade boundaries. Preserve
 * constant input exactly, including when the sum would overflow. */
static double mean(const double *data, size_t count, size_t required)
{
    double sum = 0.0, correction = 0.0, low = INFINITY, high = 0.0;
    size_t i, valid = 0;
    for (i = 0; i < count; ++i) {
        double value = data[i];
        if (!isfinite(value) || value < 0.0) continue;
        if (value < low) low = value;
        if (value > high) high = value;
        double term = value - correction;
        double next = sum + term;
        correction = (next - sum) - term;
        sum = next;
        ++valid;
    }
    if (valid < required) return NAN;
    if (low == high) return low;
    return isfinite(sum) ? sum / valid : NAN;
}

/* offset skips unfinished minutes and any newer complete hours. */
static double hour_at(const double *minutes, size_t count, size_t offset)
{
    if (offset >= count) return NAN;
    const size_t end = count - offset;
    const size_t length = end < 60 ? end : 60;
    return mean(minutes + (end - length), length, 45);
}

/* EPA AQI Technical Assistance Document, May 2026, pp. 16-17.
 * hours[0] is newest. A gap consumes its exponent but adds no weight. */
static double nowcast(const double hours[12])
{
    double low = INFINITY, high = 0.0;
    int recent = 0;
    for (int i = 0; i < 12; ++i) {
        if (!isfinite(hours[i])) continue;
        if (i < 3) ++recent;
        if (hours[i] < low) low = hours[i];
        if (hours[i] > high) high = hours[i];
    }
    if (recent < 2) return NAN;
    if (low == high) return low;
    const double factor = fmax(0.5, low / high);
    double sum = 0.0, weights = 0.0, weight = 1.0;
    for (int i = 0; i < 12; ++i, weight *= factor) {
        if (!isfinite(hours[i])) continue;
        sum += hours[i] * weight;
        weights += weight;
    }
    return isfinite(sum) ? sum / weights : NAN;
}

double air_pm_period_value(air_pm_std_t standard, air_pm_period_t period,
                           const double *minutes, size_t count, int end_minute)
{
    if (!minutes || end_minute < 0 || end_minute >= 1440 ||
        (standard != AIR_PM_EEA_AQI_2024 && standard != AIR_PM_HJ_633_2026 &&
         standard != AIR_PM_EPA_AQI_2026)) return NAN;

    const size_t elapsed = (size_t)end_minute;
    if (period == AIR_PM_HOUR) return hour_at(minutes, count, elapsed % 60);
    if (period != AIR_PM_DAY &&
        !(period == AIR_PM_NOWCAST && standard == AIR_PM_EPA_AQI_2026)) return NAN;

    const size_t offset = period == AIR_PM_DAY ? elapsed : elapsed % 60;
    const size_t length = period == AIR_PM_DAY ? 24 : 12;
    double hours[24];
    for (size_t i = 0; i < length; ++i)
        hours[i] = hour_at(minutes, count, offset + i * 60);

    if (period == AIR_PM_NOWCAST) return nowcast(hours);
    /* Each valid hour contributes once, regardless of its minute count. */
    return mean(hours, length, standard == AIR_PM_HJ_633_2026 ? 20 : 18);
}

double air_hcho_period_value(air_hcho_std_t standard,
                             const double *minutes, size_t count)
{
    size_t length;
    switch (standard) {
        case AIR_HCHO_WHO_2010: length = 30; break;
        case AIR_HCHO_GBT_18883_2022:
        case AIR_HCHO_OEHHA_2008: length = 60; break;
        default: return NAN;
    }
    if (!minutes || count < length) return NAN;
    return mean(minutes + (count - length), length, length);
}

air_period_rating_t air_rate_pm25_period(air_pm_std_t standard, air_pm_period_t period,
                                        const double *minutes, size_t count, int end_minute)
{
    double value = air_pm_period_value(standard, period, minutes, count, end_minute);
    return (air_period_rating_t){value, air_rate_pm25(standard, value)};
}

air_period_rating_t air_rate_pm10_period(air_pm_std_t standard, air_pm_period_t period,
                                        const double *minutes, size_t count, int end_minute)
{
    double value = air_pm_period_value(standard, period, minutes, count, end_minute);
    return (air_period_rating_t){value, air_rate_pm10(standard, value)};
}

air_period_rating_t air_rate_hcho_period(air_hcho_std_t standard,
                                        const double *minutes, size_t count)
{
    double value = air_hcho_period_value(standard, minutes, count);
    return (air_period_rating_t){value, air_rate_hcho(standard, value)};
}
