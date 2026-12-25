#include "environment_color.h"

typedef struct {
    env_rgb_t primary;
    env_rgb_t background;
    env_rgb_t graphic;
    env_rgb_t text;
} palette_t;

#define RGB(value) UINT32_C(0x##value)
#define PALETTE(primary, background, graphic, text) \
    { RGB(primary), RGB(background), RGB(graphic), RGB(text) }

static const palette_t air_palettes[] = {
    PALETTE(64748B, F1F5F9, 94A3B8, 334155), /* Unknown */
    PALETTE(16A34A, DCFCE7, 4ADE80, 14532D), /* Good */
    PALETTE(65A30D, ECFCCB, A3E635, 365314), /* Fair */
    PALETTE(A59408, F7FBC6, DAD621, 5B4713), /* Moderate: between Fair and former yellow */
    PALETTE(EA580C, FFEDD5, FB923C, 7C2D12), /* Poor */
    PALETTE(DC2626, FEE2E2, F87171, 7F1D1D), /* Very poor */
    PALETTE(7E22CE, F3E8FF, C084FC, 581C87)  /* Extremely poor */
};

static const palette_t outdoor_temperature_palettes[] = {
    [OUTDOOR_TEMP_UNKNOWN] = PALETTE(64748B, F1F5F9, 94A3B8, 334155),
    [OUTDOOR_TEMP_EXTREMELY_COLD] = PALETTE(4338CA, E0E7FF, 818CF8, 312E81),
    [OUTDOOR_TEMP_SEVERELY_COLD] = PALETTE(1D4ED8, DBEAFE, 60A5FA, 1E3A8A),
    [OUTDOOR_TEMP_VERY_COLD] = PALETTE(0369A1, D8EEFF, 45A5EE, 0C4A6E),
    [OUTDOOR_TEMP_COLD] = PALETTE(0284C7, E0F2FE, 38BDF8, 075985),
    [OUTDOOR_TEMP_CHILLY] = PALETTE(0891B2, CFFAFE, 22D3EE, 155E75),
    [OUTDOOR_TEMP_COOL] = PALETTE(0D9488, CCFBF1, 2DD4BF, 115E59),
    [OUTDOOR_TEMP_MILD] = PALETTE(16A34A, DCFCE7, 4ADE80, 14532D),
    [OUTDOOR_TEMP_WARM] = PALETTE(CA8A04, FEF9C3, FACC15, 713F12),
    [OUTDOOR_TEMP_QUITE_WARM] = PALETTE(D97706, FEF3C7, FBB746, 78350F),
    [OUTDOOR_TEMP_HOT] = PALETTE(EA580C, FFEDD5, FB923C, 7C2D12),
    [OUTDOOR_TEMP_VERY_HOT] = PALETTE(DC2626, FEE2E2, F87171, 7F1D1D),
    [OUTDOOR_TEMP_EXTREMELY_HOT] = PALETTE(BE123C, FFE4E6, FB7185, 881337)
};

static const palette_t thermal_palettes[] = {
    PALETTE(64748B, F1F5F9, 94A3B8, 334155), /* Unknown */
    PALETTE(1D4ED8, DBEAFE, 60A5FA, 1E3A8A), /* Cold */
    PALETTE(0284C7, E0F2FE, 38BDF8, 0C4A6E), /* Cool */
    PALETTE(0891B2, CFFAFE, 22D3EE, 155E75), /* Slightly cool */
    PALETTE(16A34A, DCFCE7, 4ADE80, 14532D), /* Neutral */
    PALETTE(CA8A04, FEF9C3, FACC15, 713F12), /* Slightly warm */
    PALETTE(EA580C, FFEDD5, FB923C, 7C2D12), /* Warm */
    PALETTE(DC2626, FEE2E2, F87171, 7F1D1D)  /* Hot */
};

static const palette_t outdoor_pressure_palettes[] = {
    [OUTDOOR_PRESSURE_UNKNOWN] = PALETTE(64748B, F1F5F9, 94A3B8, 334155),
    [OUTDOOR_PRESSURE_RISING_QUICKLY] = PALETTE(2563EB, DBEAFE, 60A5FA, 1E40AF),
    [OUTDOOR_PRESSURE_RISING] = PALETTE(0EA5E9, E0F2FE, 7DD3FC, 075985),
    [OUTDOOR_PRESSURE_STEADY] = PALETTE(64748B, F1F5F9, 94A3B8, 475569),
    [OUTDOOR_PRESSURE_FALLING] = PALETTE(8B5CF6, EDE9FE, C4B5FD, 5B21B6),
    [OUTDOOR_PRESSURE_FALLING_QUICKLY] = PALETTE(6D28D9, EDE9FE, A78BFA, 4C1D95),
};

static const palette_t outdoor_humidity_palettes[] = {
    [OUTDOOR_HUMIDITY_UNKNOWN]  = PALETTE(64748B, F1F5F9, 94A3B8, 334155),
    [OUTDOOR_HUMIDITY_DRY]      = PALETTE(EA580C, FFEDD5, FB923C, 7C2D12),
    [OUTDOOR_HUMIDITY_MODERATE] = PALETTE(16A34A, DCFCE7, 4ADE80, 14532D),
    [OUTDOOR_HUMIDITY_HUMID]    = PALETTE(1D4ED8, DBEAFE, 60A5FA, 1E3A8A)
};

static const palette_t humidity_palettes[] = {
    PALETTE(64748B, F1F5F9, 94A3B8, 334155), /* Unknown */
    PALETTE(D97706, FEF3C7, FBBF24, 78350F), /* Dry */
    PALETTE(16A34A, DCFCE7, 4ADE80, 14532D), /* Suitable */
    PALETTE(0284C7, E0F2FE, 38BDF8, 0C4A6E), /* Slightly humid */
    PALETTE(1D4ED8, DBEAFE, 60A5FA, 1E3A8A)  /* Humid */
};

static const palette_t noise_palettes[] = {
    PALETTE(64748B, F1F5F9, 94A3B8, 334155), /* Unknown */
    PALETTE(16A34A, DCFCE7, 4ADE80, 14532D), /* Quiet */
    PALETTE(CA8A04, FEF9C3, FACC15, 713F12), /* Noticeable */
    PALETTE(EA580C, FFEDD5, FB923C, 7C2D12), /* Loud */
    PALETTE(DC2626, FEE2E2, F87171, 7F1D1D)  /* Very loud */
};

static const palette_t illuminance_palettes[] = {
    PALETTE(64748B, F1F5F9, 94A3B8, 334155), /* Unknown */
    PALETTE(475569, E2E8F0, 94A3B8, 1E293B), /* Low light */
    PALETTE(6366F1, E0E7FF, 818CF8, 3730A3), /* Ambient */
    PALETTE(0284C7, E0F2FE, 38BDF8, 0C4A6E), /* Daily activity */
    PALETTE(0D9488, CCFBF1, 2DD4BF, 134E4A), /* Reading */
    PALETTE(D97706, FEF3C7, FBBF24, 78350F), /* Focused activity */
    PALETTE(CA8A04, FEF9C3, FACC15, 713F12)  /* Detail work */
};

static env_rgb_t palette_color(const palette_t *palette,
                               env_color_role_t role)
{
    if (palette == 0) return ENV_RGB_INVALID;
    switch (role) {
        case ENV_COLOR_PRIMARY: return palette->primary;
        case ENV_COLOR_BACKGROUND: return palette->background;
        case ENV_COLOR_GRAPHIC: return palette->graphic;
        case ENV_COLOR_TEXT: return palette->text;
        default: return ENV_RGB_INVALID;
    }
}

typedef struct {
    const char *sf_symbol;
    const char *material_symbol;
    env_rgb_t primary;
    env_rgb_t background;
} parameter_info_t;

/* Public parameter IDs are stable. Unassigned and retired slots stay empty. */
static const parameter_info_t parameters[] = {
    [ENV_PARAM_TEMPERATURE] = { "thermometer.medium",  "device_thermostat",    RGB(F97316), RGB(FFEDD5) },
    [ENV_PARAM_HUMIDITY]    = { "humidity.fill",       "humidity_percentage",  RGB(0891B2), RGB(CFFAFE) },
    [ENV_PARAM_CO2]         = { "wind",                "air",                  RGB(15803D), RGB(DCFCE7) },
    [ENV_PARAM_PM25]        = { "aqi.medium",          "blur_on",              RGB(667A83), RGB(E8EEF0) },
    [ENV_PARAM_PM10]        = { "aqi.medium",          "blur_on",              RGB(9A7958), RGB(F1EBE4) },
    [ENV_PARAM_HCHO]        = { "flask",               "science",              RGB(DB2777), RGB(FCE7F3) },
    [ENV_PARAM_VOC_INDEX]   = { "speedometer",         "speed",                RGB(89941A), RGB(F1F5D5) },
    [ENV_PARAM_NOISE]       = { "waveform",            "graphic_eq",           RGB(9333EA), RGB(F3E8FF) },
    [ENV_PARAM_ILLUMINANCE] = { "sun.max",             "light_mode",           RGB(F2C94C), RGB(FEF9C3) },
    [ENV_PARAM_O3]          = { "sun.haze.fill",       "dehaze",               RGB(3A6EAA), RGB(E8F1FB) },
    [ENV_PARAM_CO]          = { "smoke.fill",          "detector_smoke",       RGB(56616D), RGB(EDF0F3) },
    [ENV_PARAM_SO2]         = { "cloud.fog.fill",      "foggy",                RGB(9A6B0A), RGB(FAF1D8) },
    [ENV_PARAM_UV_INDEX]    = { "sun.max.fill",        "flare",                RGB(6853BE), RGB(EEEAFB) },
    [ENV_PARAM_NO2]         = { "car.side.fill",       "directions_car",       RGB(B4533C), RGB(F8EAE5) },
    [ENV_PARAM_OUTDOOR_PRESSURE] = { 0, 0, RGB(0284C7), RGB(E0F2FE) },
    [ENV_PARAM_AQI]         = { 0,                     0,                      RGB(0F766E), RGB(D5F5EF) },
};

static const parameter_info_t *parameter_info(env_parameter_t parameter)
{
    if ((unsigned)parameter >= sizeof(parameters) / sizeof(parameters[0]))
        return 0;
    /* Bundled custom SVGs have no system symbol name. */
    if (parameter == ENV_PARAM_AQI || parameter == ENV_PARAM_OUTDOOR_PRESSURE ||
        parameters[parameter].material_symbol)
        return &parameters[parameter];
    return 0;
}

const char *env_icon_name(env_parameter_t parameter,
                          env_icon_set_t icon_set)
{
    const parameter_info_t *info = parameter_info(parameter);
    if (!info) return 0;
    if (icon_set == ENV_ICON_SF_SYMBOLS) return info->sf_symbol;
    if (icon_set == ENV_ICON_MATERIAL_SYMBOLS_ROUNDED) return info->material_symbol;
    return 0;
}

env_rgb_t env_color_parameter(env_parameter_t parameter,
                              env_color_role_t role)
{
    const parameter_info_t *info = parameter_info(parameter);
    if (!info) return ENV_RGB_INVALID;
    if (role == ENV_COLOR_PRIMARY) return info->primary;
    if (role == ENV_COLOR_BACKGROUND) return info->background;
    return ENV_RGB_INVALID;
}

env_rgb_t env_color_voc(air_voc_rating_t rating, env_color_role_t role)
{
    static const air_quality_t colors[] = {
        AIR_UNKNOWN, AIR_GOOD, AIR_MODERATE, AIR_POOR, AIR_VERY_POOR
    };
    if ((unsigned)rating > AIR_VOC_VERY_HIGH) return ENV_RGB_INVALID;
    return palette_color(&air_palettes[colors[rating]], role);
}

env_rgb_t env_color_air(env_parameter_t parameter,
                        air_quality_t quality,
                        env_color_role_t role)
{
    if ((unsigned)quality > AIR_EXTREMELY_POOR) return ENV_RGB_INVALID;

    switch (parameter) {
        case ENV_PARAM_CO2:
            if (quality != AIR_UNKNOWN && quality != AIR_GOOD &&
                quality != AIR_MODERATE && quality != AIR_POOR)
                return ENV_RGB_INVALID;
            break;
        case ENV_PARAM_PM25:
        case ENV_PARAM_PM10:
        case ENV_PARAM_HCHO:
        case ENV_PARAM_O3:
        case ENV_PARAM_CO:
        case ENV_PARAM_SO2:
        case ENV_PARAM_NO2:
            break;
        default:
            return ENV_RGB_INVALID;
    }
    return palette_color(&air_palettes[quality], role);
}

env_rgb_t env_color_index(outdoor_index_std_t standard,
                          outdoor_index_grade_t grade,
                          env_color_role_t role)
{
    static const palette_t aqi_yellow = PALETTE(CA8A04, FEF9C3, FACC15, 713F12);
    static const palette_t maroon = PALETTE(9F1239, FFE4E6, FB7185, 881337);
    const palette_t *palette;
    if (standard != OUTDOOR_INDEX_HJ_633_2026 &&
        standard != OUTDOOR_INDEX_EPA_AQI_2026)
        return ENV_RGB_INVALID;
    if ((int)grade < 0 || (int)grade > 6)
        return ENV_RGB_INVALID;
    if (grade == OUTDOOR_INDEX_UNKNOWN) palette = &air_palettes[AIR_UNKNOWN];
    else if (grade == OUTDOOR_INDEX_GRADE_1) palette = &air_palettes[AIR_GOOD];
    else if (grade == OUTDOOR_INDEX_GRADE_2) palette = &aqi_yellow;
    else if (grade == OUTDOOR_INDEX_GRADE_3) palette = &air_palettes[AIR_POOR];
    else if (grade == OUTDOOR_INDEX_GRADE_4) palette = &air_palettes[AIR_VERY_POOR];
    else if (grade == OUTDOOR_INDEX_GRADE_6)
        palette = &maroon;
    else palette = &air_palettes[AIR_EXTREMELY_POOR];
    return palette_color(palette, role);
}

env_rgb_t env_color_outdoor_temperature(outdoor_temperature_rating_t grade,
                                        env_color_role_t role)
{
    if ((unsigned)grade > OUTDOOR_TEMP_EXTREMELY_HOT)
        return ENV_RGB_INVALID;
    return palette_color(&outdoor_temperature_palettes[grade], role);
}

env_rgb_t env_color_outdoor_pressure(outdoor_pressure_rating_t grade, env_color_role_t role)
{
    if ((unsigned)grade > OUTDOOR_PRESSURE_FALLING_QUICKLY)
        return ENV_RGB_INVALID;
    return palette_color(&outdoor_pressure_palettes[grade], role);
}

env_rgb_t env_color_outdoor_humidity(outdoor_humidity_rating_t grade,
                                     env_color_role_t role)
{
    if ((unsigned)grade > OUTDOOR_HUMIDITY_HUMID)
        return ENV_RGB_INVALID;
    return palette_color(&outdoor_humidity_palettes[grade], role);
}

env_rgb_t env_color_thermal(thermal_sensation_t sensation,
                            env_color_role_t role)
{
    if ((int)sensation < (int)THERMAL_UNKNOWN ||
        (int)sensation > (int)THERMAL_HOT)
        return ENV_RGB_INVALID;
    return palette_color(&thermal_palettes[(int)sensation], role);
}

env_rgb_t env_color_humidity(thermal_humidity_t humidity,
                             env_color_role_t role)
{
    if ((int)humidity < (int)THERMAL_HUMIDITY_UNKNOWN ||
        (int)humidity > (int)THERMAL_HUMIDITY_HUMID)
        return ENV_RGB_INVALID;
    return palette_color(&humidity_palettes[(int)humidity], role);
}

env_rgb_t env_color_noise(noise_level_t level,
                          env_color_role_t role)
{
    if ((int)level < (int)NOISE_UNKNOWN ||
        (int)level > (int)NOISE_VERY_LOUD)
        return ENV_RGB_INVALID;
    return palette_color(&noise_palettes[(int)level], role);
}

env_rgb_t env_color_illuminance(illuminance_level_t level,
                                env_color_role_t role)
{
    if ((int)level < (int)ILLUMINANCE_UNKNOWN ||
        (int)level > (int)ILLUMINANCE_DETAIL_WORK)
        return ENV_RGB_INVALID;
    return palette_color(&illuminance_palettes[(int)level], role);
}

#undef PALETTE
#undef RGB
