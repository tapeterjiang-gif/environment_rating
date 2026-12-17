#include "air_period_rating.h"
#include <math.h>
#include <stdio.h>
#include <stdlib.h>

#define CHECK(expr) do { if (!(expr)) { \
    fprintf(stderr, "line %d: %s\n", __LINE__, #expr); exit(EXIT_FAILURE); \
} } while (0)

static const air_pm_std_t eea = AIR_PM_EEA_AQI_2024;
static const air_pm_std_t hj = AIR_PM_HJ_633_2026;
static const air_pm_std_t epa = AIR_PM_EPA_AQI_2026;

static void fill(double *data, size_t count, double value)
{
    for (size_t i = 0; i < count; ++i) data[i] = value;
}

static void test_hour(void)
{
    double data[120];
    fill(data, 60, 18);
    fill(data + 60, 60, 120);
    /* 10:59 still reports 09:00..10:00. At 11:00 the second hour closes. */
    air_period_rating_t a = air_rate_pm25_period(eea, AIR_PM_HOUR, data, 119, 659);
    air_period_rating_t b = air_rate_pm10_period(eea, AIR_PM_HOUR, data, 119, 659);
    CHECK(a.value == 18 && a.quality == AIR_MODERATE);
    CHECK(b.value == 18 && b.quality == AIR_FAIR);
    CHECK(air_rate_pm25_period(eea, AIR_PM_HOUR, data, 120, 660).value == 120);
    CHECK(isnan(air_pm_period_value(hj, AIR_PM_HOUR, data, 59, 659)));
    fill(data, 15, NAN);
    CHECK(air_pm_period_value(hj, AIR_PM_HOUR, data, 60, 60) == 18);
    data[15] = -1;
    CHECK(air_rate_pm10_period(hj, AIR_PM_HOUR, data, 60, 60).quality == AIR_UNKNOWN);
    fill(data, 30, 35);
    fill(data + 30, 30, 36);
    a = air_rate_pm25_period(hj, AIR_PM_HOUR, data, 60, 60);
    CHECK(a.value == 35.5 && a.quality == AIR_FAIR);
    CHECK(isnan(air_pm_period_value(eea, AIR_PM_HOUR, NULL, 60, 0)));
    CHECK(isnan(air_pm_period_value(eea, AIR_PM_HOUR, data, 60, -1)));
    CHECK(isnan(air_pm_period_value(eea, AIR_PM_HOUR, data, 60, 1440)));
    CHECK(isnan(air_pm_period_value((air_pm_std_t)99, AIR_PM_HOUR, data, 60, 0)));
    CHECK(isnan(air_pm_period_value(hj, (air_pm_period_t)-1, data, 60, 0)));
}

static void test_calendar_day(void)
{
    double data[2880];
    fill(data, 1440, 10);
    fill(data + 1440, 1440, 100);
    CHECK(isnan(air_pm_period_value(hj, AIR_PM_DAY, data, 1439, 1439)));
    CHECK(air_pm_period_value(hj, AIR_PM_DAY, data, 1440, 0) == 10);
    CHECK(air_pm_period_value(hj, AIR_PM_DAY, data, 2879, 1439) == 10);
    CHECK(air_pm_period_value(hj, AIR_PM_DAY, data, 2880, 0) == 100);
    fill(data, 4 * 60, NAN);
    fill(data + 4 * 60, 45, 30);
    fill(data + 4 * 60 + 45, 15, INFINITY);
    CHECK(air_pm_period_value(hj, AIR_PM_DAY, data, 1440, 0) == 11);
    data[4 * 60] = NAN;
    CHECK(isnan(air_pm_period_value(hj, AIR_PM_DAY, data, 1440, 0)));
    fill(data, 6 * 60, NAN);
    CHECK(air_rate_pm10_period(epa, AIR_PM_DAY, data, 1440, 0).quality == AIR_GOOD);
    CHECK(air_rate_pm25_period(eea, AIR_PM_DAY, data, 1440, 0).quality == AIR_FAIR);
    fill(data + 6 * 60, 16, -1);
    CHECK(isnan(air_pm_period_value(epa, AIR_PM_DAY, data, 1440, 0)));
}

static void test_nowcast(void)
{
    double data[13 * 60];
    fill(data, 13 * 60, 0);
    CHECK(isnan(air_pm_period_value(epa, AIR_PM_NOWCAST, data, 60, 0)));
    CHECK(air_pm_period_value(epa, AIR_PM_NOWCAST, data, 120, 0) == 0);
    CHECK(isnan(air_pm_period_value(eea, AIR_PM_NOWCAST, data, 120, 0)));
    fill(data, 60, 8);
    fill(data + 60, 60, 10);
    CHECK(fabs(air_pm_period_value(epa, AIR_PM_NOWCAST, data, 120, 0) - 16.4 / 1.8) < 1e-12);
    fill(data + 60, 60, NAN);
    fill(data + 120, 60, 18);
    /* Age 2 has weight 0.25, not 0.5. Current partial hour excluded. */
    CHECK(air_pm_period_value(epa, AIR_PM_NOWCAST, data, 195, 15) == 16);
    fill(data + 120, 60, NAN);
    CHECK(isnan(air_pm_period_value(epa, AIR_PM_NOWCAST, data, 240, 0)));
    fill(data + 60, 12 * 60, 42);
    CHECK(air_pm_period_value(epa, AIR_PM_NOWCAST, data, 13 * 60, 0) == 42);
    fill(data + 11 * 60, 120, NAN);
    CHECK(isnan(air_pm_period_value(epa, AIR_PM_NOWCAST, data, 13 * 60, 0)));
}

static void test_rolling_hcho(void)
{
    double data[61];
    fill(data, 30, 0.0);
    fill(data + 30, 31, 0.1);
    const air_hcho_std_t who = AIR_HCHO_WHO_2010, gb = AIR_HCHO_GBT_18883_2022;
    CHECK(isnan(air_hcho_period_value(who, data, 29)));
    CHECK(air_hcho_period_value(who, data, 30) == 0);
    CHECK(air_hcho_period_value(who, data, 31) == 0.1 / 30);
    CHECK(air_rate_hcho_period(who, data, 60).quality == AIR_MODERATE);
    CHECK(isnan(air_hcho_period_value(gb, data, 59)));
    CHECK(air_hcho_period_value(gb, data, 60) == 0.05);
    CHECK(air_hcho_period_value(AIR_HCHO_OEHHA_2008, data, 60) == 0.05);
    data[30] = NAN;
    CHECK(air_rate_hcho_period(who, data, 60).quality == AIR_UNKNOWN);
    CHECK(air_hcho_period_value(who, data, 61) == 0.1);
    CHECK(isnan(air_hcho_period_value(gb, data, 61)));
    CHECK(isnan(air_hcho_period_value((air_hcho_std_t)42, data, 61)));
    CHECK(isnan(air_hcho_period_value(who, NULL, 60)));
}

int main(void)
{
    test_hour();
    test_calendar_day();
    test_nowcast();
    test_rolling_hcho();
    return 0;
}
