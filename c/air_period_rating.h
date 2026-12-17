#ifndef AIR_PERIOD_RATING_H
#define AIR_PERIOD_RATING_H

#include <stddef.h>
#include "air_quality_rating.h"

#ifdef __cplusplus
extern "C" {
#endif

/* One concentration per completed minute, oldest first. Use NAN for missing
 * minutes, never remove their slots. The caller owns the history and clock.
 * No allocation or retained samples. Results are in the original units. */
typedef enum {
    AIR_PM_HOUR = 0, /* Previous complete clock hour. EPA: descriptive only. */
    AIR_PM_DAY,      /* Previous complete calendar day. EEA: product reference. */
    AIR_PM_NOWCAST   /* EPA only, through the last completed hour. */
} air_pm_period_t;

/* PM2.5 or PM10, ug/m3. end_minute is the exclusive end of the history
 * in minutes since midnight (0..1439, fixed 24-hour reporting clock).
 * For example, at 10:15 use 615, ending with the minute [10:14,10:15).
 * Retain at most 48 h for the previous day, 13 h for NowCast, 2 h for
 * hourly results. Short histories are treated as missing leading slots.
 * Returns NAN for unsupported combinations or insufficient valid coverage. */
double air_pm_period_value(air_pm_std_t standard, air_pm_period_t period,
                           const double *minutes, size_t count, int end_minute);

/* HCHO, mg/m3. Rolling window ending at the last completed minute.
 * WHO: 30 consecutive valid minutes. GB/T and OEHHA: 60. Otherwise NAN. */
double air_hcho_period_value(air_hcho_std_t standard,
                             const double *minutes, size_t count);

typedef struct {
    double value;           /* Unrounded concentration, NAN if unavailable. */
    air_quality_t quality;  /* AIR_UNKNOWN if unavailable. */
} air_period_rating_t;

air_period_rating_t air_rate_pm25_period(air_pm_std_t standard, air_pm_period_t period,
                                        const double *minutes, size_t count, int end_minute);
air_period_rating_t air_rate_pm10_period(air_pm_std_t standard, air_pm_period_t period,
                                        const double *minutes, size_t count, int end_minute);
air_period_rating_t air_rate_hcho_period(air_hcho_std_t standard,
                                        const double *minutes, size_t count);

#ifdef __cplusplus
}
#endif
#endif
