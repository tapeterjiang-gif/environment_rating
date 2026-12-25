#include "outdoor_pressure_rating.h"
#include <float.h>
#include <math.h>

outdoor_pressure_rating_t outdoor_pressure_rate(double pressure,
                                               double pressure_3h_ago)
{
    if (!isfinite(pressure) || !isfinite(pressure_3h_ago) ||
        pressure <= 0 || pressure_3h_ago <= 0)
        return OUTDOOR_PRESSURE_UNKNOWN;

    const double delta = pressure - pressure_3h_ago;
    /* Guard decimal half-tenths against cancellation near 1000 hPa.
     * Only the two rounding boundaries matter for the five bands. */
    const double change = fabs(delta) + DBL_EPSILON * fmax(pressure, pressure_3h_ago);
    if (delta == 0 || change < 0.05)
        return OUTDOOR_PRESSURE_STEADY;
    if (change < 3.55)
        return delta > 0 ? OUTDOOR_PRESSURE_RISING : OUTDOOR_PRESSURE_FALLING;
    return delta > 0 ? OUTDOOR_PRESSURE_RISING_QUICKLY : OUTDOOR_PRESSURE_FALLING_QUICKLY;
}
