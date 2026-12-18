#ifndef OUTDOOR_HUMIDITY_RATING_H
#define OUTDOOR_HUMIDITY_RATING_H

#ifdef __cplusplus
extern "C" {
#endif

typedef enum {
    OUTDOOR_HUMIDITY_UNKNOWN = 0,
    OUTDOOR_HUMIDITY_DRY,
    OUTDOOR_HUMIDITY_MODERATE,
    OUTDOOR_HUMIDITY_HUMID
} outdoor_humidity_rating_t;

/* Current outdoor relative humidity in percent, without rounding.
 * JMA forecast terms give approximate references for dry and humid air:
 * https://www.jma.go.jp/jma/kishou/know/yougo_hp/kion.html
 * Project bands: [0,50) dry, [50,80) moderate, [80,100] humid.
 * Outside [0,100] or non-finite returns UNKNOWN. Describes humidity only,
 * independently of indoor comfort, temperature and weather warnings. */
outdoor_humidity_rating_t outdoor_humidity_rate(double rh);

#ifdef __cplusplus
}
#endif
#endif /* OUTDOOR_HUMIDITY_RATING_H */
