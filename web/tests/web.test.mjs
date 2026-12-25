import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";
import {
  AirQuality,
  VocRating,
  ConcentrationLevel,
  EnvironmentParameter,
  FormaldehydeStandard,
  HumidityRating,
  HumidityStandard,
  IlluminanceRating,
  NoiseRating,
  NoiseScene,
  OutdoorHumidityRating,
  OutdoorTemperatureRating,
  OutdoorIndexStandard,
  PMStandard,
  UVIndexRating,
  ThermalSensation,
  aqiIconUrl,
  pressureIconUrl,
  createEnvironmentRating,
  materialIcon
} from "../dist/index.js";

const rating = await createEnvironmentRating();

test("VOC Index is relative, with four inclusive bands and a warm-up state", () => {
  for (const [i,inputs] of [[0,-1,501,NaN,Infinity,1.5,2**32+1,"100",null],[1,150],[151,250],[251,400],[401,500]].entries()) {
    for (const index of inputs) {
      const grade = rating.air.voc(index);
      assert.equal(grade, Object.values(VocRating)[i]);
      assert.equal(rating.air.vocLevel(index), Object.values(ConcentrationLevel)[i]);
      assert.equal(rating.colors.voc(grade).primary, ["#64748B","#16A34A","#A59408","#EA580C","#DC2626"][i]);
    }
  }
  assert.equal(EnvironmentParameter.vocIndex, "voc_index");
  assert.equal(materialIcon(EnvironmentParameter.vocIndex).name, "speed");
  assert.deepEqual(rating.colors.parameter(EnvironmentParameter.vocIndex),
    rating.colors.parameter(EnvironmentParameter.tvoc));
  assert.equal(rating.colors.voc("invalid"), null);
  assert.equal(rating.air.overall({voc: 500}), AirQuality.unknown);
});

test("UV index follows WHO five exposure categories", () => {
  assert.equal(rating.uvIndex.rate(0), UVIndexRating.low);
  assert.equal(rating.uvIndex.rate(2.49), UVIndexRating.low);
  assert.equal(rating.uvIndex.rate(2.5), UVIndexRating.moderate);
  assert.equal(rating.uvIndex.rate(5.5), UVIndexRating.high);
  assert.equal(rating.uvIndex.rate(7.5), UVIndexRating.veryHigh);
  assert.equal(rating.uvIndex.rate(10.5), UVIndexRating.extreme);
  assert.equal(rating.uvIndex.rate(-1), UVIndexRating.unknown);
  assert.equal(rating.uvIndex.rate(Number.NaN), UVIndexRating.unknown);
});


test("packaged custom and Material icons and license match source files", async () => {
  const source = new URL("../../assets/icons/material/", import.meta.url);
  const packaged = new URL("../dist/icons/", import.meta.url);
  const files = (await readdir(source)).filter(name => name.endsWith(".svg") || name === "LICENSE");
  assert.deepEqual((await readdir(packaged)).sort(), [...files, "custom"].sort());
  assert.equal(materialIcon(EnvironmentParameter.outdoorPressure), null);
  assert.deepEqual(await readFile(new URL(pressureIconUrl)), await readFile(new URL("../custom/pressure.svg", source)));
  assert.equal(aqiIconUrl, new URL("custom/aqi.svg", packaged).href);
  assert.deepEqual(await readFile(new URL(aqiIconUrl)), await readFile(new URL("../custom/aqi.svg", source)));
  for (const file of files) {
    assert.deepEqual(await readFile(new URL(file, packaged)), await readFile(new URL(file, source)), file);
  }
});

test("Material icons expose packaged SVG assets", async () => {
  const temperature = materialIcon(EnvironmentParameter.temperature);
  assert.equal(temperature?.name, "device_thermostat");
  assert.match(await readFile(new URL(temperature.svgUrl), "utf8"), /^<svg/);
  const co2 = materialIcon(EnvironmentParameter.co2);
  assert.equal(co2?.name, "air");
  assert.match(await readFile(new URL(co2.svgUrl), "utf8"), /^<svg/);
  assert.equal(materialIcon(EnvironmentParameter.pm25)?.name, "blur_on");
  assert.equal(materialIcon(EnvironmentParameter.pm10)?.svgUrl,
               materialIcon(EnvironmentParameter.pm25)?.svgUrl);
  for (const [parameter, name] of [
    [EnvironmentParameter.o3, "dehaze"],
    [EnvironmentParameter.co, "detector_smoke"],
    [EnvironmentParameter.so2, "foggy"],
    [EnvironmentParameter.uvIndex, "flare"]
  ]) {
    const icon = materialIcon(parameter);
    assert.equal(icon?.name, name);
    assert.match(await readFile(new URL(icon.svgUrl), "utf8"), /^<svg/);
  }
  assert.equal(materialIcon("invalid-parameter"), null);
});

test("air quality uses the C rules and defaults", () => {
  assert.equal(rating.air.co2(999), AirQuality.good);
  assert.equal(rating.air.co2(1000), AirQuality.moderate);
  assert.equal(rating.air.co2(2000), AirQuality.moderate);
  assert.equal(rating.air.co2(2000.0001), AirQuality.poor);
  assert.equal(rating.air.co2(Number.NaN), AirQuality.unknown);

  assert.equal(rating.air.pm25(5), AirQuality.good);
  assert.equal(rating.air.pm25(5.0001), AirQuality.fair);
  assert.equal(
    rating.air.pm25(9.09, PMStandard.epaAQI2026),
    AirQuality.good
  );
  assert.equal(
    rating.air.formaldehyde(0.1, FormaldehydeStandard.who2010),
    AirQuality.moderate
  );
  assert.equal(rating.air.pm25(0, "invalid-standard"), AirQuality.unknown);

  const grades = [
    AirQuality.good,
    AirQuality.fair,
    AirQuality.moderate,
    AirQuality.poor,
    AirQuality.veryPoor,
    AirQuality.extremelyPoor
  ];
  const levels = [
    ConcentrationLevel.low,
    ConcentrationLevel.low,
    ConcentrationLevel.medium,
    ConcentrationLevel.high,
    ConcentrationLevel.high,
    ConcentrationLevel.critical
  ];
  [0, 10, 20, 60, 100, 150].forEach((value, index) => {
    assert.equal(rating.air.pm25(value), grades[index]);
    assert.equal(rating.air.pm25Level(value), levels[index]);
  });
  assert.equal(rating.air.pm25(40, PMStandard.hj6332026), AirQuality.fair);
  assert.equal(rating.air.pm25(10, PMStandard.epaAQI2026), AirQuality.fair);
  assert.equal(
    rating.air.formaldehyde(0.09, FormaldehydeStandard.gbt188832022),
    AirQuality.poor
  );
  assert.equal(
    rating.air.formaldehyde(0.03, FormaldehydeStandard.oehha2008),
    AirQuality.moderate
  );
});

test("outdoor ozone follows each source's time basis", () => {
  assert.equal(rating.air.o3Eea(60), AirQuality.good);
  assert.equal(rating.air.o3Eea(61), AirQuality.fair);
  assert.equal(rating.air.o3Hj(160.5), AirQuality.good);
  assert.equal(rating.air.o3Hj(160.51), AirQuality.fair);
  assert.equal(rating.air.o3Epa(0.055), AirQuality.fair);
  assert.equal(rating.air.o3Epa(0.05, 0.405), AirQuality.extremelyPoor);
  assert.equal(rating.air.o3Epa(0.201), AirQuality.unknown);
  assert.equal(rating.air.o3EpaLevel(0.09), ConcentrationLevel.high);
});

test("outdoor carbon monoxide uses hourly HJ and eight-hour EPA bands", () => {
  assert.equal(rating.air.coHj(5.05), AirQuality.good);
  assert.equal(rating.air.coHj(5.051), AirQuality.fair);
  assert.equal(rating.air.coHj(90.051), AirQuality.extremelyPoor);
  assert.equal(rating.air.coEpa(4.499), AirQuality.good);
  assert.equal(rating.air.coEpa(4.5), AirQuality.fair);
  assert.equal(rating.air.coEpa(30.5), AirQuality.extremelyPoor);
  assert.equal(rating.air.coHjLevel(35.1), ConcentrationLevel.high);
  assert.equal(rating.air.coEpaLevel(30.5), ConcentrationLevel.critical);
  assert.equal(rating.air.coHj(Number.NaN), AirQuality.unknown);
  assert.equal(rating.air.coEpa(-1), AirQuality.unknown);
});

test("outdoor sulfur dioxide preserves each standard's time basis", () => {
  assert.equal(rating.air.so2Eea(20), AirQuality.good);
  assert.equal(rating.air.so2Eea(20.1), AirQuality.fair);
  assert.equal(rating.air.so2Eea(276), AirQuality.extremelyPoor);
  assert.equal(rating.air.so2HjHourly(150.5), AirQuality.good);
  assert.equal(rating.air.so2HjHourly(150.51), AirQuality.fair);
  assert.equal(rating.air.so2HjHourly(10000), AirQuality.poor);
  assert.equal(rating.air.so2HjDaily(475.5), AirQuality.poor);
  assert.equal(rating.air.so2HjDaily(1600.51), AirQuality.extremelyPoor);
  assert.equal(rating.air.so2Epa(305, 304.9), AirQuality.poor);
  assert.equal(rating.air.so2Epa(35, 305), AirQuality.veryPoor);
  assert.equal(rating.air.so2Epa(35, 605), AirQuality.extremelyPoor);
  assert.equal(rating.air.so2Epa(35, Number.NaN), AirQuality.unknown);
  assert.equal(rating.air.so2Epa(35), AirQuality.unknown);
});

test("air quality handles missing values and LevelValue", () => {
  assert.equal(rating.air.overall(), AirQuality.unknown);
  assert.equal(
    rating.air.overall({ co2: 900, pm25: 60, formaldehyde: null }),
    AirQuality.poor
  );
  assert.equal(
    rating.air.overall({ co2: 1500, pm25: Number.NaN }),
    AirQuality.moderate
  );
  assert.equal(rating.air.co2Level(1000), ConcentrationLevel.medium);
  assert.equal(rating.air.pm25Level(10), ConcentrationLevel.low);
  assert.equal(rating.air.pm25Level(150), ConcentrationLevel.critical);
});

test("thermal comfort exposes PMV, PPD, sensation, and humidity", () => {
  const result = rating.thermal.evaluate({
    temperature: 25,
    humidity: 50,
    radiantTemperature: 25,
    airSpeed: 0.1,
    met: 1.1,
    clo: 0.5
  });
  assert.notEqual(result, null);
  assert.ok(Math.abs(result.pmv - (-0.13360297247942393)) < 1e-6);
  assert.equal(result.sensation, ThermalSensation.neutral);
  assert.ok(result.ppd >= 5);
  assert.equal(
    rating.thermal.rateHumidity(55, HumidityStandard.uba),
    HumidityRating.suitable
  );
  assert.equal(
    rating.thermal.rateHumidity(55, HumidityStandard.epa),
    HumidityRating.slightlyHumid
  );
  assert.equal(
    rating.thermal.rateHumidity(50, "invalid-standard"),
    HumidityRating.unknown
  );
  assert.equal(
    rating.thermal.evaluate({
      temperature: 100,
      humidity: 50,
      radiantTemperature: 25,
      airSpeed: 0.1
    }),
    null
  );
  assert.equal(
    rating.thermal.evaluate({
      temperature: -40,
      humidity: 50,
      radiantTemperature: -40,
      airSpeed: 0.1
    })?.sensation,
    ThermalSensation.cold
  );
  assert.equal(
    rating.thermal.evaluate({
      temperature: 80,
      humidity: 50,
      radiantTemperature: 80,
      airSpeed: 0.1
    })?.sensation,
    ThermalSensation.hot
  );
});

test("sound and light ratings use the same boundaries as C", () => {
  assert.equal(rating.soundLight.noise(35, NoiseScene.home), NoiseRating.quiet);
  assert.equal(
    rating.soundLight.noise(35.0001, NoiseScene.home),
    NoiseRating.noticeable
  );
  assert.equal(
    rating.soundLight.noise(35, NoiseScene.sleep),
    NoiseRating.noticeable
  );
  assert.equal(rating.soundLight.illuminance(0), IlluminanceRating.lowLight);
  assert.equal(
    rating.soundLight.illuminance(540),
    IlluminanceRating.detailWork
  );
  assert.equal(
    rating.soundLight.illuminance(-1),
    IlluminanceRating.unknown
  );
  assert.equal(
    rating.soundLight.noise(35, "invalid-scene"),
    NoiseRating.unknown
  );

  [
    [35, NoiseRating.quiet],
    [40, NoiseRating.noticeable],
    [50, NoiseRating.loud],
    [60, NoiseRating.veryLoud]
  ].forEach(([value, expected]) => {
    assert.equal(rating.soundLight.noise(value, NoiseScene.home), expected);
  });
  [
    [0, IlluminanceRating.lowLight],
    [54, IlluminanceRating.ambient],
    [108, IlluminanceRating.dailyActivity],
    [216, IlluminanceRating.reading],
    [324, IlluminanceRating.focusedActivity],
    [540, IlluminanceRating.detailWork]
  ].forEach(([value, expected]) => {
    assert.equal(rating.soundLight.illuminance(value), expected);
  });

  const luxPerFootcandle = 10.763910416709722;
  [
    [5, IlluminanceRating.lowLight, IlluminanceRating.ambient],
    [10, IlluminanceRating.ambient, IlluminanceRating.dailyActivity],
    [20, IlluminanceRating.dailyActivity, IlluminanceRating.reading],
    [30, IlluminanceRating.reading, IlluminanceRating.focusedActivity],
    [50, IlluminanceRating.focusedActivity, IlluminanceRating.detailWork]
  ].forEach(([footcandles, below, at]) => {
    const boundary = footcandles * luxPerFootcandle;
    assert.equal(rating.soundLight.illuminance(boundary - 1e-9), below);
    assert.equal(rating.soundLight.illuminance(boundary), at);
  });
});

test("colors expose parameter and rating palettes from C", () => {
  assert.deepEqual(rating.colors.parameter(EnvironmentParameter.temperature), {
    primary: "#F97316",
    background: "#FFEDD5"
  });
  assert.deepEqual(
    rating.colors.air(EnvironmentParameter.pm25, AirQuality.fair),
    {
      primary: "#65A30D",
      background: "#ECFCCB",
      graphic: "#A3E635",
      text: "#365314"
    }
  );
  assert.deepEqual(
    rating.colors.air(EnvironmentParameter.co2, AirQuality.moderate),
    rating.colors.air(EnvironmentParameter.pm25, AirQuality.moderate)
  );
  assert.equal(
    rating.colors.air(EnvironmentParameter.co2, AirQuality.fair),
    null
  );
  assert.equal(rating.colors.parameter("invalid-parameter"), null);
  assert.equal(rating.colors.thermal(ThermalSensation.cold)?.primary, "#1D4ED8");
  assert.equal(rating.colors.humidity(HumidityRating.dry)?.text, "#78350F");
  assert.equal(rating.colors.noise(NoiseRating.loud)?.graphic, "#FB923C");
  assert.equal(
    rating.colors.illuminance(IlluminanceRating.reading)?.background,
    "#CCFBF1"
  );
});

test("multiple instances remain independent", async () => {
  const second = await createEnvironmentRating();
  assert.equal(second.air.co2(2500), AirQuality.poor);
  assert.equal(rating.air.co2(500), AirQuality.good);
});

// Explicit malformed optional values must not be interpreted as missing samples.
test("ozone optional hourly input distinguishes missing from invalid runtime values", () => {
  for (const invalid of [null, "0.405", {}, false, -1, Infinity, -Infinity]) {
    assert.equal(rating.air.o3Epa(0.05, invalid), AirQuality.unknown);
    assert.equal(rating.air.o3EpaLevel(0.05, invalid), ConcentrationLevel.unknown);
  }
  for (const missing of [undefined, NaN]) {
    assert.equal(rating.air.o3Epa(0.05, missing), AirQuality.good);
  }
});

test("outdoor APIs reject invalid required measurements", () => {
  const methods = ["o3Eea", "o3Hj", "coHj", "coEpa", "so2Eea", "so2HjHourly", "so2HjDaily"];
  for (const invalid of [null, undefined, "10", {}, false, -1, NaN, Infinity, -Infinity]) {
    for (const method of methods) assert.equal(rating.air[method](invalid), AirQuality.unknown);
    assert.equal(rating.air.o3Epa(invalid), AirQuality.unknown);
    assert.equal(rating.air.so2Epa(invalid, 0), AirQuality.unknown);
    assert.equal(rating.air.so2Epa(0, invalid), AirQuality.unknown);
    assert.equal(rating.uvIndex.rate(invalid), UVIndexRating.unknown);
  }
  for (const invalid of [undefined, null, "invalid", -1, 99]) {
  }
});

test("outdoor gas boundary transitions preserve all six grades", () => {
  const grades = [AirQuality.good, AirQuality.fair, AirQuality.moderate, AirQuality.poor, AirQuality.veryPoor, AirQuality.extremelyPoor];
  for (const [method, boundaries, upperInclusive] of [
    ["o3Eea", [60,100,120,160,180], true],
    ["o3Hj", [160.5,200.5,300.5,400.5,800.5], true],
    ["coHj", [5.05,10.05,35.05,60.05,90.05], true],
    ["coEpa", [4.5,9.5,12.5,15.5,30.5], false],
    ["so2Eea", [20,40,125,190,275], true]
  ]) {
    boundaries.forEach((value, i) => {
      assert.equal(rating.air[method](value - 1e-8), grades[i]);
      assert.equal(rating.air[method](value), grades[upperInclusive ? i : i+1]);
      assert.equal(rating.air[method](value + 1e-8), grades[i+1]);
    });
  }
});

test("external indices support only HJ and EPA AQI", async () => {
  const {OutdoorIndexStandard:S,OutdoorIndexGrade:G}=await import('../dist/index.js');
  for (const standard of Object.values(S)) {
    for (const [value,grade] of [[0,G.grade1],[50,G.grade1],[51,G.grade2],[100,G.grade2],[101,G.grade3],[150,G.grade3],[151,G.grade4],[200,G.grade4],[201,G.grade5],[300,G.grade5],[301,G.grade6],[500,G.grade6],[501,G.unknown]]) {
      assert.equal(rating.outdoorIndex.rate(value,standard),grade);
    }
    for (const value of [undefined,null,'50',{},false,-1,NaN,Infinity,-Infinity,50.5]) {
      assert.equal(rating.outdoorIndex.rate(value,standard),G.unknown);
    }
  }
  for (const removed of ['eea-2024','nea-psi']) {
    assert.equal(rating.outdoorIndex.rate(50,removed),G.unknown);
    assert.equal(rating.colors.index(removed,G.grade1),null);
  }
  assert.deepEqual(Object.keys(S),['hj6332026','epaAQI2026']);
  assert.equal(rating.outdoorIndex.rate(50,'invalid'),G.unknown);
});

test("NO2 uses native hourly/daily units and invalid-input rules",()=>{
  const grades=[AirQuality.good,AirQuality.fair,AirQuality.moderate,AirQuality.poor,AirQuality.veryPoor,AirQuality.extremelyPoor];
  for (const [method,bounds] of [['no2Eea',[10,25,60,100,150]],['no2HjHourly',[100.5,200.5,700.5,1200.5,2340.5]],['no2HjDaily',[40.5,80.5,180.5,280.5,565.5]],['no2Epa',[54,101,361,650,1250]]]) {
    bounds.forEach((b,i)=>{
      assert.equal(rating.air[method](b-1e-8),grades[i]);
      assert.equal(rating.air[method](b+1e-8),grades[i+1]);
    });
    assert.equal(rating.air[method](0),AirQuality.good);
    for(const invalid of [null,undefined,'10',false,{},NaN,Infinity,-Infinity,-1]) assert.equal(rating.air[method](invalid),AirQuality.unknown);
  }
  assert.equal(rating.air.no2HjDaily(565.5),AirQuality.extremelyPoor);
  assert.equal(rating.air.no2HjHourly(100.5),AirQuality.good);
  assert.equal(rating.air.no2Epa(54),AirQuality.fair);
});

test("NO2 icons and all rating color roles are available", async()=>{
  const icon=materialIcon(EnvironmentParameter.no2);
  assert.equal(icon.name,'directions_car');
  assert.match(await readFile(new URL(icon.svgUrl),'utf8'),/^<svg/);
  for(const parameter of [EnvironmentParameter.no2,EnvironmentParameter.o3,EnvironmentParameter.co,EnvironmentParameter.so2]) {
    for(const quality of Object.values(AirQuality)) assert.deepEqual(rating.colors.air(parameter,quality),rating.colors.air(EnvironmentParameter.pm25,quality));
  }
  assert.equal(rating.colors.air(EnvironmentParameter.no2,'invalid'),null);
});

test("external index colors follow scheme meanings rather than ordinal equality",async()=>{
  const {OutdoorIndexStandard:S,OutdoorIndexGrade:G}=await import('../dist/index.js');
  const grades=[G.grade1,G.grade2,G.grade3,G.grade4,G.grade5,G.grade6];
  const native=[AirQuality.good,AirQuality.moderate,AirQuality.poor,AirQuality.veryPoor,AirQuality.extremelyPoor];
  grades.forEach((g,i)=>{
    assert.deepEqual(rating.colors.index(S.hj6332026,g),rating.colors.index(S.epaAQI2026,g));
    if(i<5 && i!==1)assert.deepEqual(rating.colors.index(S.epaAQI2026,g),rating.colors.air(EnvironmentParameter.pm25,native[i]));
  });
  assert.deepEqual(rating.colors.index(S.epaAQI2026,G.grade2),{primary:'#CA8A04',background:'#FEF9C3',graphic:'#FACC15',text:'#713F12'});
  const maroon={primary:'#9F1239',background:'#FFE4E6',graphic:'#FB7185',text:'#881337'};
  assert.deepEqual(rating.colors.index(S.epaAQI2026,G.grade6),maroon);
  for(const s of Object.values(S)) {
    assert.deepEqual(rating.colors.index(s,G.unknown),rating.colors.air(EnvironmentParameter.pm25,AirQuality.unknown));
    assert.equal(rating.colors.index(s,'invalid'),null);
  }
  assert.equal(rating.colors.index('invalid',G.unknown),null);
});

test("air Moderate uses a transition palette while native AQI retains yellow",()=>{
  const expected={primary:'#A59408',background:'#F7FBC6',graphic:'#DAD621',text:'#5B4713'};
  for(const parameter of [EnvironmentParameter.co2,EnvironmentParameter.pm25,EnvironmentParameter.pm10,EnvironmentParameter.formaldehyde,EnvironmentParameter.o3,EnvironmentParameter.co,EnvironmentParameter.so2,EnvironmentParameter.no2]) {
    assert.deepEqual(rating.colors.air(parameter,AirQuality.moderate),expected);
  }
});

test("outdoor parameters have fixed icon colors independent of grade", () => {
  for (const name of ["o3", "co", "so2", "no2", "uvIndex"]) {
    const parameter = EnvironmentParameter[name];
    assert.ok(materialIcon(parameter));
    assert.ok(rating.colors.parameter(parameter));
  }
  assert.equal(materialIcon(EnvironmentParameter.aqi), null);
  assert.deepEqual(rating.colors.parameter(EnvironmentParameter.aqi), {
    primary: "#0F766E", background: "#D5F5EF"
  });
});

test("WebAssembly colors agree with every published identity and supported grade", async () => {
  const {identity, ratings} = JSON.parse(await readFile(
    new URL("../../site/dist/downloads/colors.json", import.meta.url), "utf8"
  ));
  const {colors} = rating;
  const parameter = id => ({
    hcho: EnvironmentParameter.formaldehyde,
    uv_index: EnvironmentParameter.uvIndex,
    outdoor_temperature: EnvironmentParameter.temperature,
    outdoor_pressure: EnvironmentParameter.outdoorPressure,
    outdoor_humidity: EnvironmentParameter.humidity,
    outdoor_pm25: EnvironmentParameter.pm25,
    outdoor_pm10: EnvironmentParameter.pm10,
    aqi_hj: EnvironmentParameter.aqi,
    aqi_epa: EnvironmentParameter.aqi
  })[id] ?? id;
  for (const [id, expected] of Object.entries(identity)) {
    assert.deepEqual(colors.parameter(parameter(id)), expected, id);
  }

  const lookup = {
    outdoor_pressure: colors.outdoorPressure,
    outdoor_humidity: colors.outdoorHumidity,
    outdoor_temperature: colors.outdoorTemperature,
    pmv: colors.thermal,
    humidity: colors.humidity,
    noise: colors.noise,
    illuminance: colors.illuminance,
    voc_index: colors.voc,
    aqi_hj: grade => colors.index(OutdoorIndexStandard.hj6332026, grade),
    aqi_epa: grade => colors.index(OutdoorIndexStandard.epaAQI2026, grade)
  };
  for (const [id, levels] of Object.entries(ratings)) {
    if (id === "uv_index") continue; // UV colors are supplied by the design resource only.
    const get = lookup[id] ?? (grade => colors.air(parameter(id), grade));
    for (const [grade, {status, ...other}] of Object.entries(levels)) {
      const key = id === "voc_index" ? grade : grade.replaceAll("_", "-");
      assert.deepEqual(get(key), {primary: status, ...other}, id + "/" + grade);
    }
  }
});

test("period PM ratings use the previous clock hour and calendar day, independent of live color", () => {
  const history = [...Array(1440).fill(8), ...Array(60).fill(18), ...Array(15).fill(120)];
  const hour = {period: "hour", endMinute: 75};
  assert.deepEqual(rating.period.pm25(history, hour), {value: 18, quality: AirQuality.moderate});
  assert.deepEqual(rating.period.pm10(history, hour), {value: 18, quality: AirQuality.fair});
  assert.deepEqual(rating.period.pm25(history, {...hour, period: "day"}), {value: 8, quality: AirQuality.fair});
  assert.equal(rating.air.pm25(120), AirQuality.veryPoor);
  assert.equal(rating.period.pm25(history, {...hour, standard: PMStandard.hj6332026}).quality, AirQuality.good);
  assert.equal(rating.period.pm10(Array(60).fill(54.99), {period: "hour", endMinute: 0,
    standard: PMStandard.epaAQI2026}).quality, AirQuality.good);
  for (const endMinute of [-1, 1440, 0.1, 2**32, NaN, null]) {
    assert.equal(rating.period.pm25(history, {...hour, endMinute}).value, null);
  }
  assert.equal(rating.period.pm25(history, {...hour, period: "nowcast"}).quality, AirQuality.unknown);
  assert.equal(rating.period.pm10(history, {...hour, standard: "invalid"}).value, null);
  assert.deepEqual(rating.period.pm25([120], hour), {value: null, quality: AirQuality.unknown});
});

test("EPA NowCast preserves missing hours and uses the last twelve slots only", () => {
  const pm = values => rating.period.pm25(values.flatMap(value => Array(60).fill(value)),
    {period: "nowcast", standard: PMStandard.epaAQI2026, endMinute: 0});
  assert.deepEqual(pm([8, null, 18]), {value: 16, quality: AirQuality.fair});
  assert.deepEqual(pm([8, null, NaN]), {value: null, quality: AirQuality.unknown});
  assert.equal(pm([0, 0]).value, 0);
  assert.equal(pm([8, 10]).value, (8 * 0.8 + 10) / 1.8);
  assert.equal(pm([500, ...Array(12).fill(7)]).value, 7);
});

test("rolling HCHO follows the selected window and recovers when gaps leave it", () => {
  const {formaldehyde} = rating.period;
  const a = new Float64Array(30).fill(0.1);
  assert.deepEqual(formaldehyde(a), {value: 0.1, quality: AirQuality.moderate});
  assert.equal(formaldehyde(a, FormaldehydeStandard.gbt188832022).value, null);
  assert.equal(formaldehyde([...a, ...a], FormaldehydeStandard.oehha2008).quality, AirQuality.poor);
  for (const sample of [null, undefined, NaN, -1, "0", Infinity]) {
    assert.equal(formaldehyde([...a, sample]).value, null);
    assert.equal(formaldehyde([sample, ...a]).value, 0.1);
  }
  assert.equal(formaldehyde(Array(30).fill(0)).quality, AirQuality.good);
});

test("outdoor air temperature uses exact Celsius boundaries independently of PMV", () => {
  const {rate} = rating.outdoorTemperature;
  const edges = [-30, -20, -10, 0, 10, 15, 20, 25, 30, 35, 40];
  const [unknown, ...levels] = Object.values(OutdoorTemperatureRating);
  assert.equal(levels.length, 12);
  edges.forEach((edge, i) => {
    assert.equal(rate(edge - 0.01), levels[i]);
    assert.equal(rate(edge), levels[i + 1]);
  });
  for (const x of [NaN, Infinity, -Infinity, null, undefined, "0"]) assert.equal(rate(x), unknown);
  assert.equal(rating.colors.outdoorTemperature("invalid"), null);
});

test("outdoor humidity uses the current percentage independently of indoor comfort", () => {
  const {rate} = rating.outdoorHumidity;
  const {unknown, dry, moderate, humid} = OutdoorHumidityRating;
  for (const rh of [0, 45, 49.99]) assert.equal(rate(rh), dry);
  for (const rh of [50, 70, 79.99]) assert.equal(rate(rh), moderate);
  for (const rh of [80, 99.9, 100]) assert.equal(rate(rh), humid);
  for (const rh of [-0.01, 100.01, NaN, Infinity, -Infinity, null, undefined, "50"]) {
    assert.equal(rate(rh), unknown);
  }
  assert.equal(rating.thermal.rateHumidity(45), HumidityRating.suitable);
  assert.equal(rating.colors.outdoorHumidity("invalid"), null);
});

test("pressure trend compares only two valid hPa readings three hours apart", () => {
  const {rate} = rating.outdoorPressure;
  assert.equal(rate(1013.2, 1015.6), "falling");
  assert.equal(rate(800, 800.04), "steady");
  assert.equal(rate(1000.05, 1000), "rising");
  assert.equal(rate(1003.55, 1000), "rising-quickly");
  assert.equal(rate(1000, 1003.55), "falling-quickly");
  assert.equal(rate(1000), "unknown");
  for (const invalid of [0, -1, NaN, Infinity, "1000", null]) {
    assert.equal(rate(invalid, 1000), "unknown");
    assert.equal(rate(1000, invalid), "unknown");
  }
  assert.equal(rating.colors.outdoorPressure("invalid"), null);
});
