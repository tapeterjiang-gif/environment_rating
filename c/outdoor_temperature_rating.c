#include "outdoor_temperature_rating.h"

#include <math.h>

#if defined(__FAST_MATH__) || (defined(__FINITE_MATH_ONLY__) && __FINITE_MATH_ONLY__ > 0)
#error "outdoor_temperature_rating requires finite-math-only and fast-math to be disabled"
#endif

outdoor_temperature_rating_t outdoor_temperature_rate(double celsius)
{
    if (!isfinite(celsius)) return OUTDOOR_TEMP_UNKNOWN;
    if (celsius < -30.0) return OUTDOOR_TEMP_EXTREMELY_COLD;
    if (celsius < -20.0) return OUTDOOR_TEMP_SEVERELY_COLD;
    if (celsius < -10.0) return OUTDOOR_TEMP_VERY_COLD;
    if (celsius < 0.0) return OUTDOOR_TEMP_COLD;
    if (celsius < 10.0) return OUTDOOR_TEMP_CHILLY;
    if (celsius < 15.0) return OUTDOOR_TEMP_COOL;
    if (celsius < 20.0) return OUTDOOR_TEMP_MILD;
    if (celsius < 25.0) return OUTDOOR_TEMP_WARM;
    if (celsius < 30.0) return OUTDOOR_TEMP_QUITE_WARM;
    if (celsius < 35.0) return OUTDOOR_TEMP_HOT;
    if (celsius < 40.0) return OUTDOOR_TEMP_VERY_HOT;
    return OUTDOOR_TEMP_EXTREMELY_HOT;
}
