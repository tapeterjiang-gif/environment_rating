#include "air_quality_rating.h"
#include "air_period_rating.h"
#include "thermal_comfort.h"
#include <cmath>
#include "sound_light_rating.h"
#include "environment_color.h"
#include "environment_text.h"
#include "uv_index_rating.h"
#include "outdoor_index_rating.h"
#include <cstring>

int main()
{
    if (outdoor_pressure_rate(1013.2, 1015.6) != OUTDOOR_PRESSURE_FALLING) return 1;
    if (outdoor_humidity_rate(50) != OUTDOOR_HUMIDITY_MODERATE) return 1;
    if (outdoor_temperature_rate(20) != OUTDOOR_TEMP_WARM) return 1;
    const double minutes[60] = {};
    if (air_rate_pm25_period(AIR_PM_EEA_AQI_2024, AIR_PM_HOUR, minutes, 60, 0).quality != AIR_GOOD) return 1;
    const char *name = env_text_get("en", "env_co2_name");
    if (!name || std::strcmp(name, "CO₂") != 0) return 1;
    if (air_rate_voc(100) != AIR_VOC_NORMAL) return 1;
    if (outdoor_index_rate(OUTDOOR_INDEX_EPA_AQI_2026, 150) != OUTDOOR_INDEX_GRADE_3) return 1;
    if (uv_index_rate(7.5) != UV_INDEX_VERY_HIGH) return 1;
    if (noise_rate(NOISE_SLEEP, 30) != NOISE_QUIET) return 1;
    if (illuminance_rate(125) != ILLUMINANCE_DAILY_ACTIVITY) return 1;
    if (env_color_parameter(ENV_PARAM_TEMPERATURE, ENV_COLOR_PRIMARY) !=
        UINT32_C(0xF97316)) return 1;
    if (env_color_air(ENV_PARAM_PM25, AIR_FAIR, ENV_COLOR_GRAPHIC) !=
        UINT32_C(0xA3E635)) return 1;
    if (std::strcmp(env_icon_name(ENV_PARAM_CO2, ENV_ICON_SF_SYMBOLS),
                    "wind") != 0) return 1;
    return thermal_rate_humidity(THERMAL_HUMIDITY_EPA, 55) ==
               THERMAL_HUMIDITY_SLIGHTLY_HUMID &&
           std::isfinite(thermal_pmv(25,50,25,0.1,1.1,0.7)) &&
           thermal_ppd(0) == 5 && thermal_rate(0) == THERMAL_NEUTRAL &&
           air_rate_co2(1500.0) == AIR_MODERATE &&
           air_level_co2(1500.0) == AIR_LEVEL_MEDIUM &&
           air_level_pm25(AIR_PM_EEA_AQI_2024, 150.0) == AIR_LEVEL_CRITICAL &&
           air_level_pm10(AIR_PM_EEA_AQI_2024, 150.0) == AIR_LEVEL_HIGH &&
           air_level_hcho(AIR_HCHO_WHO_2010, 0.08) == AIR_LEVEL_MEDIUM &&
           air_rate_pm25(AIR_PM_EEA_AQI_2024, 5.5) == AIR_FAIR &&
           air_rate_pm10(AIR_PM_EEA_AQI_2024, 20.0) == AIR_FAIR &&
           air_rate_hcho(AIR_HCHO_WHO_2010, 0.08) == AIR_MODERATE &&
           air_rate_all(AIR_PM_EEA_AQI_2024, AIR_HCHO_WHO_2010,
                        1500.0, 5.5, 20.0, 0.08,
                        AIR_MASK_ALL) == AIR_MODERATE ? 0 : 1;
}
