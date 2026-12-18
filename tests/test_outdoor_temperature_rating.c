#include "outdoor_temperature_rating.h"

#ifdef NDEBUG
#undef NDEBUG
#endif
#include <assert.h>
#include <math.h>
#include <stddef.h>

int main(void)
{
    static const double edges[] = { -30, -20, -10, 0, 10, 15, 20, 25, 30, 35, 40 };
    static const outdoor_temperature_rating_t grades[] = {
        OUTDOOR_TEMP_EXTREMELY_COLD,
        OUTDOOR_TEMP_SEVERELY_COLD,
        OUTDOOR_TEMP_VERY_COLD,
        OUTDOOR_TEMP_COLD,
        OUTDOOR_TEMP_CHILLY,
        OUTDOOR_TEMP_COOL,
        OUTDOOR_TEMP_MILD,
        OUTDOOR_TEMP_WARM,
        OUTDOOR_TEMP_QUITE_WARM,
        OUTDOOR_TEMP_HOT,
        OUTDOOR_TEMP_VERY_HOT,
        OUTDOOR_TEMP_EXTREMELY_HOT,
    };
    for (size_t i = 0; i < sizeof(edges) / sizeof(edges[0]); ++i) {
        assert(outdoor_temperature_rate(nextafter(edges[i], -INFINITY)) == grades[i]);
        assert(outdoor_temperature_rate(edges[i]) == grades[i + 1]);
        assert(outdoor_temperature_rate(nextafter(edges[i], INFINITY)) == grades[i + 1]);
    }
    assert(outdoor_temperature_rate(-40) == OUTDOOR_TEMP_EXTREMELY_COLD);
    assert(outdoor_temperature_rate(50) == OUTDOOR_TEMP_EXTREMELY_HOT);
    assert(outdoor_temperature_rate(NAN) == OUTDOOR_TEMP_UNKNOWN);
    assert(outdoor_temperature_rate(INFINITY) == OUTDOOR_TEMP_UNKNOWN);
    assert(outdoor_temperature_rate(-INFINITY) == OUTDOOR_TEMP_UNKNOWN);
    return 0;
}
