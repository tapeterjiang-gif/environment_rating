#ifndef OUTDOOR_TEMPERATURE_RATING_H
#define OUTDOOR_TEMPERATURE_RATING_H

#ifdef __cplusplus
extern "C" {
#endif

typedef enum {
    OUTDOOR_TEMP_UNKNOWN = 0,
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
    OUTDOOR_TEMP_EXTREMELY_HOT
} outdoor_temperature_rating_t;

/* Current outdoor air temperature in degrees Celsius, no rounding.
 * Each boundary starts the warmer band: -30, -20, -10, 0, 10, 15,
 * 20, 25, 30, 35, 40. The caller supplies a valid observation.
 * Non-finite inputs return UNKNOWN. Independent of PMV, AQI and alerts.
 * Project bands adapted from CMA cold descriptions and warning thresholds,
 * and JMA forecast colors and daily maxima. See docs/rating.md section 4.7.
 */
outdoor_temperature_rating_t outdoor_temperature_rate(double celsius);

#ifdef __cplusplus
}
#endif
#endif /* OUTDOOR_TEMPERATURE_RATING_H */
