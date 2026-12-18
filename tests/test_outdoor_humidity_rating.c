#include "outdoor_humidity_rating.h"

#ifdef NDEBUG
#undef NDEBUG
#endif
#include <assert.h>
#include <math.h>

int main(void)
{
    assert(outdoor_humidity_rate(nextafter(0.0, -INFINITY)) == OUTDOOR_HUMIDITY_UNKNOWN);
    assert(outdoor_humidity_rate(0) == OUTDOOR_HUMIDITY_DRY);
    assert(outdoor_humidity_rate(nextafter(50.0, 0)) == OUTDOOR_HUMIDITY_DRY);
    assert(outdoor_humidity_rate(50) == OUTDOOR_HUMIDITY_MODERATE);
    assert(outdoor_humidity_rate(nextafter(80.0, 0)) == OUTDOOR_HUMIDITY_MODERATE);
    assert(outdoor_humidity_rate(80) == OUTDOOR_HUMIDITY_HUMID);
    assert(outdoor_humidity_rate(100) == OUTDOOR_HUMIDITY_HUMID);
    assert(outdoor_humidity_rate(nextafter(100.0, INFINITY)) == OUTDOOR_HUMIDITY_UNKNOWN);
    assert(outdoor_humidity_rate(NAN) == OUTDOOR_HUMIDITY_UNKNOWN);
    assert(outdoor_humidity_rate(INFINITY) == OUTDOOR_HUMIDITY_UNKNOWN);
    assert(outdoor_humidity_rate(-INFINITY) == OUTDOOR_HUMIDITY_UNKNOWN);
    return 0;
}
