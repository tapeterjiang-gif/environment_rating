export declare const VocRating: {
    readonly unknown: "unknown";
    readonly normal: "normal";
    readonly elevated: "elevated";
    readonly high: "high";
    readonly veryHigh: "very_high";
};
export type VocRating = typeof VocRating[keyof typeof VocRating];
export declare const AirQuality: {
    readonly unknown: "unknown";
    readonly good: "good";
    readonly fair: "fair";
    readonly moderate: "moderate";
    readonly poor: "poor";
    readonly veryPoor: "very-poor";
    readonly extremelyPoor: "extremely-poor";
};
export type AirQuality = typeof AirQuality[keyof typeof AirQuality];
export declare const ConcentrationLevel: {
    readonly unknown: "unknown";
    readonly low: "low";
    readonly medium: "medium";
    readonly high: "high";
    readonly critical: "critical";
};
export type ConcentrationLevel = typeof ConcentrationLevel[keyof typeof ConcentrationLevel];
export declare const OutdoorTemperatureRating: {
    readonly unknown: "unknown";
    readonly extremelyCold: "extremely-cold";
    readonly severelyCold: "severely-cold";
    readonly veryCold: "very-cold";
    readonly cold: "cold";
    readonly chilly: "chilly";
    readonly cool: "cool";
    readonly mild: "mild";
    readonly warm: "warm";
    readonly quiteWarm: "quite-warm";
    readonly hot: "hot";
    readonly veryHot: "very-hot";
    readonly extremelyHot: "extremely-hot";
};
export type OutdoorTemperatureRating = typeof OutdoorTemperatureRating[keyof typeof OutdoorTemperatureRating];
export declare const OutdoorHumidityRating: {
    readonly unknown: "unknown";
    readonly dry: "dry";
    readonly moderate: "moderate";
    readonly humid: "humid";
};
export type OutdoorHumidityRating = typeof OutdoorHumidityRating[keyof typeof OutdoorHumidityRating];
export declare const OutdoorPressureRating: {
    readonly unknown: "unknown";
    readonly risingQuickly: "rising-quickly";
    readonly rising: "rising";
    readonly steady: "steady";
    readonly falling: "falling";
    readonly fallingQuickly: "falling-quickly";
};
export type OutdoorPressureRating = typeof OutdoorPressureRating[keyof typeof OutdoorPressureRating];
export declare const UVIndexRating: {
    readonly unknown: "unknown";
    readonly low: "low";
    readonly moderate: "moderate";
    readonly high: "high";
    readonly veryHigh: "very-high";
    readonly extreme: "extreme";
};
export type UVIndexRating = typeof UVIndexRating[keyof typeof UVIndexRating];
/** Supported external numeric AQI schemes. */
export declare const OutdoorIndexStandard: {
    readonly hj6332026: "hj-633-2026";
    readonly epaAQI2026: "epa-aqi-2026";
};
export type OutdoorIndexStandard = typeof OutdoorIndexStandard[keyof typeof OutdoorIndexStandard];
/** Six native grade ordinals within the selected AQI scheme. */
export declare const OutdoorIndexGrade: {
    readonly unknown: "unknown";
    readonly grade1: "grade-1";
    readonly grade2: "grade-2";
    readonly grade3: "grade-3";
    readonly grade4: "grade-4";
    readonly grade5: "grade-5";
    readonly grade6: "grade-6";
};
export type OutdoorIndexGrade = typeof OutdoorIndexGrade[keyof typeof OutdoorIndexGrade];
export interface OutdoorIndexApi {
    /** External integer AQI 0..500. No concentration conversion or averaging.
     * Invalid input returns unknown. */
    rate(value: number, standard: OutdoorIndexStandard): OutdoorIndexGrade;
}
export declare const PMStandard: {
    readonly eeaAQI2024: "eea-aqi-2024";
    readonly hj6332026: "hj-633-2026";
    readonly epaAQI2026: "epa-aqi-2026";
};
export type PMStandard = typeof PMStandard[keyof typeof PMStandard];
export declare const FormaldehydeStandard: {
    readonly who2010: "who-2010";
    readonly gbt188832022: "gbt-18883-2022";
    readonly oehha2008: "oehha-2008";
};
export type FormaldehydeStandard = typeof FormaldehydeStandard[keyof typeof FormaldehydeStandard];
export declare const ThermalSensation: {
    readonly unknown: "unknown";
    readonly cold: "cold";
    readonly cool: "cool";
    readonly slightlyCool: "slightly-cool";
    readonly neutral: "neutral";
    readonly slightlyWarm: "slightly-warm";
    readonly warm: "warm";
    readonly hot: "hot";
};
export type ThermalSensation = typeof ThermalSensation[keyof typeof ThermalSensation];
export declare const HumidityStandard: {
    readonly epa: "epa";
    readonly uba: "uba";
};
export type HumidityStandard = typeof HumidityStandard[keyof typeof HumidityStandard];
export declare const HumidityRating: {
    readonly unknown: "unknown";
    readonly dry: "dry";
    readonly suitable: "suitable";
    readonly slightlyHumid: "slightly-humid";
    readonly humid: "humid";
};
export type HumidityRating = typeof HumidityRating[keyof typeof HumidityRating];
export declare const NoiseScene: {
    readonly home: "home";
    readonly sleep: "sleep";
};
export type NoiseScene = typeof NoiseScene[keyof typeof NoiseScene];
export declare const NoiseRating: {
    readonly unknown: "unknown";
    readonly quiet: "quiet";
    readonly noticeable: "noticeable";
    readonly loud: "loud";
    readonly veryLoud: "very-loud";
};
export type NoiseRating = typeof NoiseRating[keyof typeof NoiseRating];
export declare const IlluminanceRating: {
    readonly unknown: "unknown";
    readonly lowLight: "low-light";
    readonly ambient: "ambient";
    readonly dailyActivity: "daily-activity";
    readonly reading: "reading";
    readonly focusedActivity: "focused-activity";
    readonly detailWork: "detail-work";
};
export type IlluminanceRating = typeof IlluminanceRating[keyof typeof IlluminanceRating];
export declare const EnvironmentParameter: {
    readonly temperature: "temperature";
    readonly humidity: "humidity";
    readonly co2: "co2";
    readonly pm25: "pm25";
    readonly pm10: "pm10";
    readonly formaldehyde: "formaldehyde";
    readonly vocIndex: "voc_index";
    readonly tvoc: "tvoc";
    readonly noise: "noise";
    readonly illuminance: "illuminance";
    readonly o3: "o3";
    readonly co: "co";
    readonly so2: "so2";
    readonly no2: "no2";
    readonly outdoorPressure: "outdoor-pressure";
    readonly uvIndex: "uv-index";
    readonly aqi: "aqi";
};
export type EnvironmentParameter = typeof EnvironmentParameter[keyof typeof EnvironmentParameter];
/** Shared by the Chinese and U.S. outdoor Air Quality Index scales. */
export declare const aqiIconUrl: string;
/** Single-ring barometer with eight tick marks and a lower-right needle. */
export declare const pressureIconUrl: string;
export interface MaterialIcon {
    readonly name: string;
    readonly svgUrl: string;
}
/** Material Symbols Rounded icon used by Web and other non-Apple UIs. */
export declare function materialIcon(parameter: EnvironmentParameter): MaterialIcon | null;
export type AirColorParameter = typeof EnvironmentParameter.co2 | typeof EnvironmentParameter.pm25 | typeof EnvironmentParameter.pm10 | typeof EnvironmentParameter.formaldehyde | typeof EnvironmentParameter.o3 | typeof EnvironmentParameter.co | typeof EnvironmentParameter.so2 | typeof EnvironmentParameter.no2;
export interface CreateEnvironmentRatingOptions {
    /** Override the location of environment-rating-wasm.wasm, for example on a CDN. */
    wasmUrl?: string | URL;
    /** Supply preloaded Wasm bytes instead of fetching a URL. */
    wasmBinary?: ArrayBuffer | Uint8Array;
}
export interface AirOverallInput {
    pmStandard?: PMStandard;
    formaldehydeStandard?: FormaldehydeStandard;
    co2?: number | null;
    pm25?: number | null;
    pm10?: number | null;
    formaldehyde?: number | null;
}
export interface ThermalInput {
    temperature: number;
    humidity: number;
    radiantTemperature: number;
    airSpeed: number;
    met?: number;
    clo?: number;
}
export interface ThermalResult {
    pmv: number;
    ppd: number;
    sensation: ThermalSensation;
}
/** One completed minute per slot, oldest first. Retain missing slots as null or NaN. */
export type MinuteHistory = ArrayLike<number | null | undefined>;
export interface PMPeriodOptions {
    /** Exclusive end of history in minutes after midnight, 0..1439 on a 24-hour clock. */
    endMinute: number;
    /** Previous clock hour, previous calendar day, or EPA NowCast. */
    period: "hour" | "day" | "nowcast";
    standard?: PMStandard;
}
export interface AirPeriodRating {
    /** Unrounded concentration in the input unit. Insufficient history returns null and unknown. */
    readonly value: number | null;
    readonly quality: AirQuality;
}
export interface AirPeriodApi {
    pm25(minutes: MinuteHistory, options: PMPeriodOptions): AirPeriodRating;
    pm10(minutes: MinuteHistory, options: PMPeriodOptions): AirPeriodRating;
    /** Rolling 30 minutes for WHO, 60 for GB/T or OEHHA. */
    formaldehyde(minutes: MinuteHistory, standard?: FormaldehydeStandard): AirPeriodRating;
}
export interface AirRatingApi {
    voc(index: number): VocRating;
    vocLevel(index: number): ConcentrationLevel;
    co2(ppm: number): AirQuality;
    pm25(concentration: number, standard?: PMStandard): AirQuality;
    pm10(concentration: number, standard?: PMStandard): AirQuality;
    formaldehyde(concentration: number, standard?: FormaldehydeStandard): AirQuality;
    /** Outdoor O₃, hourly μg/m³. */
    o3Eea(oneHour: number): AirQuality;
    /** Outdoor O₃, HJ real-time hourly μg/m³. */
    o3Hj(oneHour: number): AirQuality;
    /** Outdoor O₃, EPA ppm; one-hour value is optional. */
    o3Epa(eightHour: number, oneHour?: number): AirQuality;
    /** Outdoor CO, HJ real-time hourly mg/m³. */
    coHj(oneHour: number): AirQuality;
    /** Outdoor CO, EPA eight-hour ppm. */
    coEpa(eightHour: number): AirQuality;
    /** Outdoor SO₂, EEA hourly μg/m³. */
    so2Eea(oneHour: number): AirQuality;
    /** Outdoor SO₂, HJ real-time hourly μg/m³; capped at Poor. */
    so2HjHourly(oneHour: number): AirQuality;
    /** Outdoor SO₂, HJ daily 24-hour μg/m³. */
    so2HjDaily(twentyFourHour: number): AirQuality;
    /** Outdoor SO₂, EPA ppb; both averaging windows are required. */
    so2Epa(oneHour: number, twentyFourHour: number): AirQuality;
    /** Outdoor NO2, hourly μg/m³. */
    no2Eea(oneHour: number): AirQuality;
    /** Outdoor NO2, HJ real-time hourly μg/m³. */
    no2HjHourly(oneHour: number): AirQuality;
    /** Outdoor NO2, HJ daily 24-hour μg/m³. */
    no2HjDaily(twentyFourHour: number): AirQuality;
    /** Outdoor NO2, EPA hourly ppb; daily reports use the daily maximum hour. */
    no2Epa(oneHour: number): AirQuality;
    overall(input?: AirOverallInput): AirQuality;
    co2Level(ppm: number): ConcentrationLevel;
    pm25Level(concentration: number, standard?: PMStandard): ConcentrationLevel;
    pm10Level(concentration: number, standard?: PMStandard): ConcentrationLevel;
    formaldehydeLevel(concentration: number, standard?: FormaldehydeStandard): ConcentrationLevel;
    o3EeaLevel(oneHour: number): ConcentrationLevel;
    o3HjLevel(oneHour: number): ConcentrationLevel;
    o3EpaLevel(eightHour: number, oneHour?: number): ConcentrationLevel;
    coHjLevel(oneHour: number): ConcentrationLevel;
    coEpaLevel(eightHour: number): ConcentrationLevel;
}
export interface ThermalComfortApi {
    evaluate(input: ThermalInput): ThermalResult | null;
    rateHumidity(humidity: number, standard?: HumidityStandard): HumidityRating;
}
export interface SoundLightRatingApi {
    noise(decibels: number, scene: NoiseScene): NoiseRating;
    illuminance(lux: number): IlluminanceRating;
}
export interface OutdoorTemperatureApi {
    /** Current outdoor air temperature in °C. No rounding or averaging. */
    rate(celsius: number): OutdoorTemperatureRating;
}
export interface OutdoorPressureApi {
    /** Same location and pressure basis, hPa, three hours apart. Missing history yields unknown. */
    rate(pressure: number, pressure3hAgo?: number): OutdoorPressureRating;
}
export interface OutdoorHumidityApi {
    /** Current outdoor relative humidity (0–100 %RH). No rounding. */
    rate(rh: number): OutdoorHumidityRating;
}
export interface UVIndexRatingApi {
    /** Global Solar UVI, rounded to the nearest integer for WHO categories. */
    rate(uvi: number): UVIndexRating;
}
export interface ParameterColors {
    readonly primary: string;
    readonly background: string;
}
export interface StateColors {
    readonly primary: string;
    readonly background: string;
    readonly graphic: string;
    readonly text: string;
}
export interface EnvironmentColorsApi {
    /** Fixed identity and background. Both AQI scales use EnvironmentParameter.aqi. */
    parameter(parameter: EnvironmentParameter): ParameterColors | null;
    voc(grade: VocRating): StateColors | null;
    air(parameter: AirColorParameter, quality: AirQuality): StateColors | null;
    /** Product palette for the selected external index scheme and native ordinal. */
    index(standard: OutdoorIndexStandard, grade: OutdoorIndexGrade): StateColors | null;
    outdoorTemperature(grade: OutdoorTemperatureRating): StateColors | null;
    outdoorPressure(grade: OutdoorPressureRating): StateColors | null;
    outdoorHumidity(grade: OutdoorHumidityRating): StateColors | null;
    thermal(sensation: ThermalSensation): StateColors | null;
    humidity(rating: HumidityRating): StateColors | null;
    noise(rating: NoiseRating): StateColors | null;
    illuminance(rating: IlluminanceRating): StateColors | null;
}
export interface EnvironmentRating {
    readonly air: AirRatingApi;
    readonly period: AirPeriodApi;
    readonly thermal: ThermalComfortApi;
    readonly soundLight: SoundLightRatingApi;
    readonly outdoorTemperature: OutdoorTemperatureApi;
    readonly outdoorPressure: OutdoorPressureApi;
    readonly outdoorHumidity: OutdoorHumidityApi;
    readonly uvIndex: UVIndexRatingApi;
    readonly outdoorIndex: OutdoorIndexApi;
    readonly colors: EnvironmentColorsApi;
}
/** Initialize the Wasm module once, then reuse the returned stateless API. */
export declare function createEnvironmentRating(options?: CreateEnvironmentRatingOptions): Promise<EnvironmentRating>;
//# sourceMappingURL=index.d.ts.map