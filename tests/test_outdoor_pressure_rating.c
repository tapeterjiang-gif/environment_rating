#include "outdoor_pressure_rating.h"
#include <math.h>
#include <stdio.h>
#define CHECK(a,b,g) do { if (outdoor_pressure_rate(a,b) != OUTDOOR_PRESSURE_##g) { \
    fprintf(stderr, "Pressure test failed on line %d\n", __LINE__); return 1; } } while (0)
int main(void)
{
    CHECK(1013.2,1015.6,FALLING);
    CHECK(720,720,STEADY);
    CHECK(1000.049,1000,STEADY);
    CHECK(1000,1000.049,STEADY);
    CHECK(1000.05,1000,RISING);
    CHECK(1000,1000.05,FALLING);
    CHECK(1003.549,1000,RISING);
    CHECK(1000,1003.549,FALLING);
    CHECK(1003.55,1000,RISING_QUICKLY);
    CHECK(1000,1003.55,FALLING_QUICKLY);
    CHECK(1000,1008,FALLING_QUICKLY);
    CHECK(0,1000,UNKNOWN);
    CHECK(1000,-1,UNKNOWN);
    CHECK(NAN,1000,UNKNOWN);
    CHECK(1000,INFINITY,UNKNOWN);
    return 0;
}
