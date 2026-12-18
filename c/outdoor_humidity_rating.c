#include "outdoor_humidity_rating.h"

#include <math.h>

#if defined(__FAST_MATH__) || (defined(__FINITE_MATH_ONLY__) && __FINITE_MATH_ONLY__ > 0)
#error "outdoor_humidity_rating requires finite-math-only and fast-math to be disabled"
#endif

outdoor_humidity_rating_t outdoor_humidity_rate(double rh)
{
    if (!isfinite(rh) || rh < 0.0 || rh > 100.0) return OUTDOOR_HUMIDITY_UNKNOWN;
    if (rh < 50.0) return OUTDOOR_HUMIDITY_DRY;
    if (rh < 80.0) return OUTDOOR_HUMIDITY_MODERATE;
    return OUTDOOR_HUMIDITY_HUMID;
}
