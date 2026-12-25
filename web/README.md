# Environment Rating for Web

浏览器、Web Worker 和 Node.js 的 WebAssembly 封装。评级计算直接使用项目根目录的 C99 源码，与 ESP32、Linux 和 iOS 保持一致。

除 AQI 和气压外，Web 接口提供随包发布的 Material Symbols Rounded SVG。调用 `materialIcon(parameter)` 可取得图标名称和相对于 Web 包的 SVG 地址；PM2.5 与 PM10 共用 `blur_on` 图标，通过名称和识别色区分。AQI 和气压的自定义 SVG 分别由 `aqiIconUrl` 和 `pressureIconUrl` 提供。

当前仓库已包含可发布的 npm 包结构和预编译文件，但尚未发布到 npm registry。在仓库内可直接导入 `web/dist/index.js`，也可以执行 `npm pack --ignore-scripts` 生成本地安装包；发布后使用下面的包名导入。

## 使用

```ts
import {
  EnvironmentParameter,
  PMStandard,
  createEnvironmentRating
} from "@tapeterjiang-gif/environment-rating";

const rating = await createEnvironmentRating();

const overall = rating.air.overall({
  pmStandard: PMStandard.eeaAQI2024,
  co2: 1200,
  pm25: 18,
  pm10: 30,
  formaldehyde: null
});

const comfort = rating.thermal.evaluate({
  temperature: 25,
  humidity: 50,
  radiantTemperature: 25,
  airSpeed: 0.1
});

const noise = rating.soundLight.noise(38, "home");
const light = rating.soundLight.illuminance(300);

const pmQuality = rating.air.pm25(18);
const outdoorOzone = rating.air.o3Eea(75); // 1 小时平均，μg/m³
const usOzone = rating.air.o3Epa(0.080, 0.130); // 8 小时与可选 1 小时平均，ppm
const chinaCO = rating.air.coHj(5.1); // 1 小时平均，mg/m³
const usCO = rating.air.coEpa(4.4); // 8 小时平均，ppm
const euSO2 = rating.air.so2Eea(45); // 1 小时平均，μg/m³
const chinaSO2 = rating.air.so2HjHourly(500); // 1 小时平均，μg/m³
const usSO2 = rating.air.so2Epa(80, 100); // 1 小时与 24 小时，ppb
const pmColors = rating.colors.air(EnvironmentParameter.pm25, pmQuality);
// { primary: "#A59408", background: "#F7FBC6",
//   graphic: "#DAD621", text: "#5B4713" }
```

`createEnvironmentRating()` 异步加载 Wasm。应用启动时调用一次并复用返回对象即可；评级函数本身无状态。使用 CDN 或自定义静态资源目录时可传入 `wasmUrl`：

```ts
const rating = await createEnvironmentRating({
  wasmUrl: "/assets/environment-rating-wasm.wasm"
});
```

缺失的空气质量参数使用 `undefined`、`null` 或直接省略。默认 PM 标准为 EEA AQI 2024，默认甲醛标准为 WHO 2010，默认湿度参考为 UBA；PMV 默认 `met=1.1`、`clo=0.7`。输入单位与完整规则见项目根目录 [README](../README.md)。

## 时段评级

`rating.period` 接收按时间从早到晚排列的分钟均值。每个位置代表已结束的一分钟，缺测用 `null` 或 `NaN` 占位。PM 用 μg/m³，甲醛用 mg/m³。`endMinute` 是当天零点至历史结束时刻的分钟数，取值 0～1439。

```ts
import { PMStandard, FormaldehydeStandard } from "@tapeterjiang-gif/environment-rating";

// 01:15，昨天平均为 8，00:00 至 01:00 平均为 18，本小时的 15 分钟不计入已完成时段。
const minutes = [...Array(1440).fill(8), ...Array(60).fill(18), ...Array(15).fill(120)];
const hour = rating.period.pm25(minutes, {period: "hour", endMinute: 75});
const day = rating.period.pm25(minutes, {period: "day", endMinute: 75});
const nowcast = rating.period.pm25(minutes, {
  period: "nowcast", standard: PMStandard.epaAQI2026, endMinute: 75
});
const hcho = rating.period.formaldehyde(Array(30).fill(0.04), FormaldehydeStandard.who2010);
```

`pm10` 与 `pm25` 的用法相同。结果为 `{value, quality}`，时段浓度保留原精度。数据不足时返回 `{value: null, quality: "unknown"}`。EEA 昨日均值仅作参考，EPA 当前评级选择 `nowcast`。甲醛默认 WHO 最近 30 分钟，GB/T 和 OEHHA 最近 60 分钟。详见[时段评级规则](../docs/rating.md#时段评级)。

## 室外单项评级

室外读数独立评级，均不参与 `rating.air.overall()`。请按[室外环境的输入要求](../README.md#4-室外环境)提供相应时间段的平均浓度。

| 指标 | `rating.air` 方法 | 注意事项 |
| --- | --- | --- |
| 室外 PM2.5、PM10 | `pm25`、`pm10` | 输入 μg/m³，默认 EEA。室外分钟历史分别传给 `rating.period.pm25`、`rating.period.pm10`。文案使用 `outdoor_pm25`、`outdoor_pm10`。 |
| O₃ | `o3Eea`、`o3Hj`、`o3Epa` | EPA 必须提供 8 小时均值，1 小时均值可选。各方法都有对应的 `*Level` 方法。 |
| CO | `coHj`、`coEpa` | 分别使用 1 小时、8 小时均值，也提供 `*Level` 方法。 |
| SO₂ | `so2Eea`、`so2HjHourly`、`so2HjDaily`、`so2Epa` | EPA 需要 1 小时和 24 小时均值，任一缺失或无效均返回 `unknown`。 |
| NO₂ | `no2Eea`、`no2HjHourly`、`no2HjDaily`、`no2Epa` | EEA 和 HJ 使用 μg/m³，美国 EPA 使用 ppb。详见 [NO₂ 分档](../README.md#46-室外-no₂-单项评级)。 |

室外颗粒物与室内共用 `EnvironmentParameter.pm25` 和 `EnvironmentParameter.pm10`。例如，用 `rating.colors.air(EnvironmentParameter.pm25, grade)` 获取室外 PM2.5 的等级色，用 `outdoor_pm25` 查询室外建议。

室外气温使用 `rating.outdoorTemperature.rate(celsius)`。直接传入当前摄氏度读数，保留小数。例如 22.5°C 返回 `OutdoorTemperatureRating.warm`，35°C 返回 `OutdoorTemperatureRating.veryHot`。缺测请传 `NaN`，得到 `unknown`。详见[12 档边界与参考资料](../docs/rating.md#47-室外气温)。气温不参与室内 PMV 或室外 AQI。

气压趋势使用 `rating.outdoorPressure.rate(1013.2, 1015.6)`，依次传入当前和 3 小时前的气压（hPa），返回 `"falling"`。缺少历史时省略第二个参数，返回 `"unknown"`。调用方须确认地点、高度和气压口径一致。参见[气压趋势分档表](../docs/rating.md#410-气压趋势)。

室外相对湿度使用 `rating.outdoorHumidity.rate(rh)`，传入 0–100 的当前百分数。49.9、50、80 分别对应 `OutdoorHumidityRating.dry`、`moderate`、`humid`。100 仍为潮湿，超出范围或非有限值返回 `unknown`。参见[室外相对湿度分档表](../docs/rating.md#48-室外相对湿度)。室内继续使用 `rating.thermal.rateHumidity()`。

紫外线指数使用 `rating.uvIndex.rate(uvi)`。输入为实测或预报的非负 UVI，按 WHO 五档评级，半整数向上取整。如 `rating.uvIndex.rate(7.5)` 返回 `UVIndexRating.veryHigh`。详见[紫外线指数](../README.md#44-室外紫外线指数uvi)。

## 界面颜色

`rating.colors.parameter()` 提供固定识别色和浅色背景。室内外共用温度、相对湿度和颗粒物的识别色。两套 AQI 使用 `rating.colors.parameter(EnvironmentParameter.aqi)`，返回清风青 `#0F766E` 和浅青背景 `#D5F5EF`。等级色按标准和档位单独查询。

`air()` 支持室内和室外单项污染物，`voc()`、`thermal()`、`outdoorTemperature()`、`outdoorHumidity()`、`outdoorPressure()`、`humidity()`、`noise()`、`illuminance()`、`index()` 分别接收对应评级，返回状态色、标签背景、图示色和标签文字色。颜色值为大写 HEX 字符串，组合不支持时返回 `null`。紫外线的分档颜色见[设计资源](../site/dist/downloads/colors.json)。完整配色见[环境指标颜色说明](../docs/COLOR_STANDARD.md)。

## 构建与测试

维护者需要 Emscripten 4.0.15（与 CI 保持一致）、Node.js 18 或更新版本：

```sh
cd web
npm ci
npm run build
npm test
```

构建生成 ES Module、TypeScript 类型声明和独立 `.wasm` 文件。部署服务器应允许加载 `.wasm`；主流静态服务器通常会使用 `application/wasm` MIME 类型。npm 包为纯 ES Module，不依赖浏览器 DOM 或前端框架。

## External AQI

```js
import { createEnvironmentRating, OutdoorIndexStandard } from '@tapeterjiang-gif/environment-rating';
const rating = await createEnvironmentRating();
import { aqiIconUrl } from "@tapeterjiang-gif/environment-rating";

const grade = rating.outdoorIndex.rate(150, OutdoorIndexStandard.epaAQI2026);
// "grade-3": EPA Unhealthy for Sensitive Groups.
```

`outdoorIndex.rate(value, standard)` requires `hj6332026` or `epaAQI2026`. Both accept integer AQI 0–500 and return `OutdoorIndexGrade.unknown` or `grade1`…`grade6` (strings `grade-1`…`grade-6`). Fractional, malformed, nonfinite, negative, out-of-range inputs and unsupported schemes return unknown. No rounding, clamping, concentration-to-index calculation, Matter mapping or indoor aggregation occurs. Preserve any provider “Beyond AQI” status separately.

Use matching copy metric IDs `aqi_hj` and `aqi_epa`. The Web value `grade-3` maps to copy ID `grade_3`; C uses ordinals 0–6. Retain source, location, update time and current/daily/forecast context. Existing EEA pollutant rating APIs are independent and remain available.

## Outdoor AQI icon and rating colors

Both standards share the SVG exported as `aqiIconUrl`. Use `rating.colors.parameter(EnvironmentParameter.aqi)` for the shared icon palette and `rating.colors.index(standard, grade)` for the rating label. The custom SVG is outside the code license. See [license scope](dist/LICENSE-SCOPE.md) before reuse.

```js
const grade = rating.outdoorIndex.rate(150, OutdoorIndexStandard.epaAQI2026);
const colors = rating.colors.index(OutdoorIndexStandard.epaAQI2026, grade);
// {primary, background, graphic, text}
```

HJ/EPA use green, yellow, orange, red, purple and maroon. Unknown is gray; invalid schemes or grades return null. These are product colors, not agency-specified RGB. Retain native names and the selected standard; do not pass AQI ordinals to `colors.air()`.

## VOC Index

传入 Sensirion 默认算法输出的整数指数（1～500）。0、非整数及越界值返回 unknown。此相对指数不计入整体空气质量。

```ts
const grade = rating.air.voc(200); // elevated
const level = rating.air.vocLevel(200); // medium
const colors = rating.colors.voc(grade);
const identity = rating.colors.parameter(EnvironmentParameter.vocIndex);
```

文案和设计资源使用 `voc_index`，分档键为 `unknown`、`normal`、`elevated`、`high`、`very_high`。
