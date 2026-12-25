#ifndef OUTDOOR_PRESSURE_RATING_H
#define OUTDOOR_PRESSURE_RATING_H
#ifdef __cplusplus
extern "C" {
#endif

typedef enum {
    OUTDOOR_PRESSURE_UNKNOWN = 0,
    OUTDOOR_PRESSURE_RISING_QUICKLY,
    OUTDOOR_PRESSURE_RISING,
    OUTDOOR_PRESSURE_STEADY,
    OUTDOOR_PRESSURE_FALLING,
    OUTDOOR_PRESSURE_FALLING_QUICKLY
} outdoor_pressure_rating_t;

/* Two positive hPa readings from the same location, elevation and pressure
 * basis (station or sea level), exactly three hours apart. Pass NAN for
 * missing data. The caller owns history and checks timestamps.
 * Project simplification of Met Office, Shipping Forecast factsheet, p. 23:
 * round the change to tenths (ties away from zero), zero = steady,
 * magnitude >= 3.6 hPa = quick. No absolute pressure rating. */
outdoor_pressure_rating_t outdoor_pressure_rate(double pressure,
                                               double pressure_3h_ago);
#ifdef __cplusplus
}
#endif
#endif
