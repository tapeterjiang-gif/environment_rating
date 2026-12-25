# environment_rating

青萍环境评级是一个采用 [Apache License 2.0](LICENSE) 的开源项目，公开评级依据、分档规则和算法源码，供环境科学从业者、研究人员、爱好者和产品团队查阅。欢迎通过 [GitHub Issues](https://github.com/tapeterjiang-gif/environment_rating/issues) 提交标准更新、边界案例或改进建议。

- **环境科学从业者、研究人员和爱好者**可对照[各指标分档表](docs/rating.md)与[算法源码](c/)，比较同一读数在不同标准下的评级，核对单位、平均时长与分档边界。

- **设备用户**可查看[评级方法](https://tapeterjiang-gif.github.io/environment_rating/)和[指标解读](https://tapeterjiang-gif.github.io/environment_rating/indicators.html)，了解读数的含义和对应建议。
- **产品经理与设计师**可在[设计参考](https://tapeterjiang-gif.github.io/environment_rating/design.html)预览不同等级的显示效果，查阅图标、配色和文案。
- **开发者**可从[开发参考](https://tapeterjiang-gif.github.io/environment_rating/developer.html)选择平台，查看接入示例并下载资源。

**使用与授权**　项目原创代码、文档、多语言文案及配色定义允许按 Apache 2.0 条款使用、修改和商业集成。再分发时请附上许可证，保留适用的声明，并在修改过的文件中注明变更。青萍品牌素材及自定义图标不在项目许可范围内。详见[授权范围](LICENSE-SCOPE.md)。

评级库支持 ESP32（RTOS）、RK3506（Linux）、iOS、Android 和 Web，核心采用可重入 C99 实现，兼容 C++、Swift、Kotlin/Java 和 TypeScript。基础环境、空气质量、声光与室外环境独立输出；颜色模块为已支持的指标提供界面配色。评级模块无需初始化、动态内存或历史状态。

版本：v0.58。空气质量评级标准核对日期：2026-09-12；传感器规格核对日期：2026-09-23。

- [1. 基础环境](#1-基础环境)：温度、相对湿度、气压趋势及热舒适度。
- [2. 空气质量](#2-空气质量)：室内 CO₂、PM、甲醛及整体评级，另含独立的 VOC 指数。
- [3. 声光](#3-声光)：噪声提示与照度活动参考。
- [4. 室外环境](#4-室外环境)：室外气温、相对湿度、PM2.5、PM10、O₃、CO、SO₂、NO₂、气压趋势、紫外线指数和外部 AQI。

| 模块 | 文件 |
| --- | --- |
| 热舒适度 | [thermal_comfort.h](c/thermal_comfort.h) / [thermal_comfort.c](c/thermal_comfort.c) |
| 空气质量 | [air_quality_rating.h](c/air_quality_rating.h) / [air_quality_rating.c](c/air_quality_rating.c) |
| PM、甲醛时段评级 | [air_period_rating.h](c/air_period_rating.h) / [air_period_rating.c](c/air_period_rating.c) |
| 室外气温 | [outdoor_temperature_rating.h](c/outdoor_temperature_rating.h) / [outdoor_temperature_rating.c](c/outdoor_temperature_rating.c) |
| 室外相对湿度 | [outdoor_humidity_rating.h](c/outdoor_humidity_rating.h) / [outdoor_humidity_rating.c](c/outdoor_humidity_rating.c) |
| 气压趋势 | [outdoor_pressure_rating.h](c/outdoor_pressure_rating.h) / [outdoor_pressure_rating.c](c/outdoor_pressure_rating.c) |
| 紫外线指数 | [uv_index_rating.h](c/uv_index_rating.h) / [uv_index_rating.c](c/uv_index_rating.c) |
| 外部 AQI | [outdoor_index_rating.h](c/outdoor_index_rating.h) / [outdoor_index_rating.c](c/outdoor_index_rating.c) |
| 多语言文案 | [environment_text.h](c/environment_text.h) / [environment_text.c](c/environment_text.c) |
| 声光 | [sound_light_rating.h](c/sound_light_rating.h) / [sound_light_rating.c](c/sound_light_rating.c) |
| 界面颜色 | [environment_color.h](c/environment_color.h) / [environment_color.c](c/environment_color.c) |

### 项目目录

| 位置 | 用途 |
|---|---|
| `c/`、根目录 `CMakeLists.txt` | 公共 C 算法、颜色与文案接口；根目录保留 CMake 构建入口 |
| `docs/` | 评级标准表和颜色说明；项目入口与接入说明在本 README |
| `assets/` | 图标与文档色样原文件，包含来源及许可证 |
| `content/` | 六语言文案源、评级映射和文案接入说明 |
| `content/generated/` | 从文案源生成的各平台资源，勿直接编辑 |
| `scripts/` | 文案生成、下载打包、网页生成、资源版本和网页检查 |
| `tests/` | 公共 C/C++ 与跨平台资源测试 |
| `apple/`、`android/` | 原生平台封装及各自测试 |
| `web/` | TypeScript/WebAssembly 接入库；`src/` 是源码，`dist/` 是发布产物 |
| `site/` | 网站说明；`dist/` 是 GitHub Pages 静态发布目录 |
| `.github/workflows/` | 构建、检查及网页部署 |

`site/dist/downloads/` 是网页下载包，`content/generated/` 是可直接集成的文案资源，两者用途不同。图标原文件在 `assets/icons/`。网站只保留设计参考使用的图标，Web 包随附 Material 图标和 AQI 自定义图标。

文案更新后依次运行：

```sh
node scripts/generate-copy.mjs
node scripts/package-copy.mjs
node scripts/generate-developer-page.mjs
node scripts/version-site-assets.mjs
```

网页检查运行 `node scripts/check-site.mjs`。Web 库通过 `npm run build --prefix web` 生成；构建依赖、临时目录均由 `.gitignore` 排除，发布产物仍需保留。

### 相关文档

| 文档 | 内容 |
| --- | --- |
| [环境评级指南网页](site/dist/index.html) | 面向普通用户说明评级方法和依据；发布地址见 [GitHub Pages](https://tapeterjiang-gif.github.io/environment_rating/) |
| [环境指标解读网页](site/dist/indicators.html) | 集中查看各参数分档、标准选项与解读；支持简体中文、繁體中文、English、日本語、Deutsch 和 Русский |
| [设计参考网页](site/dist/design.html) | 图标资源、颜色值和各等级的建议说明文案 |
| [开发参考网页](site/dist/developer.html) | 各平台接入示例、评级与文案映射和资源下载 |
| [跨平台文案资源](content/README.md) | 六语言 JSON 文案源、iOS / Android / Web / LVGL 资源与接入示例 |
| [环境评级标准](docs/rating.md) | 基础环境、空气质量、声光和室外环境的评级依据与分级表 |
| [环境指标颜色说明](docs/COLOR_STANDARD.md) | 参数识别色、等级状态色、实际色样和可访问性规则 |
| [Android 使用指南](android/README.md) | Android AAR、Kotlin/Java、JNI 与 NDK/CMake 接入方法 |
| [Web 使用指南](web/README.md) | 浏览器、Web Worker 和 Node.js 的 Wasm/TypeScript 接入方法 |

### 通用输入单位

上层负责读取传感器数据，并转换为下表规定的接口单位后传入评级函数。评级库不依赖具体传感器驱动。

| 参数 | 单位 | 规则 |
| --- | --- | --- |
| 空气温度（temperature） | °C | 参与 PMV 计算 |
| 相对湿度（humidity） | %RH | 参与 PMV 计算，并可独立输出干湿提示；50.0 表示 50%RH |
| CO₂（co2） | ppm | 三个市场统一分档 |
| PM2.5（pm25） | μg/m³ | 按指定 PM 标准分档 |
| PM10（pm10） | μg/m³ | 按指定 PM 标准分档 |
| 室外气温 | °C | 当前读数直接分 12 档，不参与室内 PMV |
| 室外相对湿度 | %RH | 当前读数直接分为干燥、适中、潮湿三档 |
| 室外 PM2.5、PM10 | μg/m³ | 分别按所选 PM 标准评级，使用各自的室外读数和历史 |
| 室外 O₃ | EEA/HJ：μg/m³；EPA：ppm | 按对应时段和标准单项评级，不参与整体评级 |
| 室外 CO | HJ：mg/m³；EPA：ppm | 按对应时段和标准单项评级，不参与整体评级 |
| 室外 SO₂ | EEA/HJ：μg/m³；EPA：ppb | 按对应时段和标准单项评级，不参与整体评级 |
| 气压 | hPa | 仅按同地点、同高度、同口径的 3 小时变化量分档 |
| 紫外线指数 | 无量纲 | 按 WHO 五档评价太阳紫外线暴露，不参与整体评级 |
| 甲醛（hcho） | mg/m³ | 按指定甲醛标准分档 |
| 噪声（noise） | dB(A) | 当前 A 计权 Fast 声级，按住宅或睡眠场景分档 |
| 照度（illuminance） | lx | 输出住宅活动参考提示 |

PMV 的其他输入（平均辐射温度、相对风速、代谢率、衣着热阻）及单位见第 1 章。温湿度、噪声和照度不参与空气质量整体评级。

### 环境参数图标

AQI 在各平台共用自定义 SVG。其余指标的原生接口在 Apple 平台使用 SF Symbols，在 Android、Web、Linux 和设备屏幕使用 Material Symbols Rounded。图标语义和参数顺序一致，PM2.5 与 PM10 在两套图标中均共用图形，通过名称和识别色区分。图标应与名称或数值同时出现，不能作为唯一信息来源。

| 类别 | 环境参数 | 图标预览 | Apple · SF Symbols | Android 与其他平台 · Material Symbols Rounded |
| --- | --- | --- | --- | --- |
| 基础环境 | 温度 | ![温度](assets/icons/material/device_thermostat.svg) | `thermometer.medium` | `device_thermostat` |
| 基础环境 | 相对湿度 | ![相对湿度](assets/icons/material/humidity_percentage.svg) | `humidity.fill` | `humidity_percentage` |
| 基础环境 | 气压 | ![气压](assets/icons/custom/pressure.svg) | 自定义 SVG | 自定义 SVG |
| 空气质量 | CO₂ | ![CO₂](assets/icons/material/air.svg) | `wind` | `air` |
| 空气质量 | PM2.5 | ![PM2.5](assets/icons/material/blur_on.svg) | `aqi.medium` | `blur_on` |
| 空气质量 | PM10 | ![PM10](assets/icons/material/blur_on.svg) | `aqi.medium` | `blur_on` |
| 空气质量 | 甲醛 HCHO | ![甲醛](assets/icons/material/science.svg) | `flask` | `science` |
| 空气质量 | VOC 指数 | ![VOC 指数](assets/icons/material/speed.svg) | `speedometer` | `speed` |
| 声光环境 | 噪声 | ![噪声](assets/icons/material/graphic_eq.svg) | `waveform` | `graphic_eq` |
| 声光环境 | 光照 / 照度 | ![照度](assets/icons/material/light_mode.svg) | `sun.max` | `light_mode` |
| 室外环境 | 空气质量指数 AQI | ![AQI](assets/icons/custom/aqi.svg) | 自定义 SVG | 自定义 SVG |
| 室外环境 | 臭氧 O₃ | ![臭氧](assets/icons/custom/o3.svg) | `sun.haze.fill` | `dehaze` |
| 室外环境 | 一氧化碳 CO | ![一氧化碳](assets/icons/custom/co.svg) | `smoke.fill` | `detector_smoke` |
| 室外环境 | 二氧化硫 SO₂ | ![二氧化硫](assets/icons/custom/so2.svg) | `cloud.fog.fill` | `foggy` |
| 室外环境 | 二氧化氮 NO₂ | ![二氧化氮](assets/icons/custom/no2.svg) | `car.side.fill` | `directions_car` |
| 室外环境 | 紫外线指数 | ![紫外线指数](assets/icons/custom/uv-index.svg) | `sun.max.fill` | `flare` |

C/C++ 使用 `env_icon_name()` 查询两套名称；Swift 使用 `EnvironmentParameter.sfSymbolName`；Android 使用 `EnvironmentParameter.materialSymbolName` 和 `iconResource`；Web 使用 `materialIcon()` 取得名称及随包发布的 SVG 地址。Material SVG 原文件位于 [`assets/icons/material`](assets/icons/material)，采用 Apache 2.0 许可。

气压使用圆形气压计图标 `assets/icons/custom/pressure.svg`，Web 可直接导入 `pressureIconUrl`。AQI 的两套标准共用 `assets/icons/custom/aqi.svg`，Web 可直接导入 `aqiIconUrl`。所有室外指标都有固定识别色和浅色背景。AQI 使用 `ENV_PARAM_AQI` 或 `EnvironmentParameter.aqi` 查询识别色，等级色按各自标准查询。室外参数的 Apple 与 Android 原生接口尚未接入。

### 构建与验证

通用 C 版本需要 CMake 3.16 或更新版本，以及 C99、C++11 编译器（C++ 用于链接测试）。在项目根目录执行：

```sh
cmake -S . -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build
ctest --test-dir build --output-on-failure
```

本机测试覆盖空气质量、热舒适度、声光和紫外线指数的分档边界、颜色映射、异常输入、PMV/PPD 参考值及 C++ 链接。ESP32、RK3506 的 SDK 交叉构建和实机验证待完成。

macOS 上还可验证 Swift Package：

```sh
swift test
xcodebuild -scheme EnvironmentRating \
  -destination 'generic/platform=iOS Simulator' \
  CODE_SIGNING_ALLOWED=NO build
```

Web 包的预编译文件位于 `web/dist`。维护者重新构建时需要 Emscripten 4.0.15（与 CI 保持一致）和 Node.js 18 或更新版本：

```sh
cd web
npm ci
npm run build
npm test
npm run test:browser
```

Android AAR 使用固定版本的 Gradle、NDK 和 CMake，可在 `android` 目录构建：

```sh
cd android
./gradlew :environment-rating:assembleRelease
./gradlew :environment-rating:testDebugUnitTest
```

### 平台集成

按需将上表中模块的 `.c` 文件加入工程，把 `c/` 加入头文件搜索路径，包含对应 `.h` 即可调用。接口和参数说明以头文件注释为准。

- **ESP-IDF**：将项目放入 `components/environment_rating`，在调用组件中添加 `REQUIRES environment_rating`，会编译全部评级模块和颜色模块。
- **Linux**：使用本项目 CMake，按需链接 `air_quality_rating`、`air_period_rating`、`thermal_comfort`、`sound_light_rating`、`outdoor_temperature_rating`、`outdoor_humidity_rating`、`outdoor_pressure_rating`、`uv_index_rating`、`environment_color`；也可直接编译所需源文件，使用数学函数的模块需链接 `-lm`。只构建库可设置 `-DBUILD_TESTING=OFF`，无需 C++ 编译器。
- **iOS / Swift**：支持 iOS 26 及以上。在 Xcode 的 Add Package Dependencies 中添加 `https://github.com/tapeterjiang-gif/environment_rating`，版本选择 0.58.0 或更新，产品选择 `EnvironmentRating`，然后在 Swift 文件中 `import EnvironmentRating`。
- **Android / Kotlin/Java**：支持 Android 13（API 33）及以上。使用 `android/environment-rating` 构建 AAR，提供 `arm64-v8a`、`armeabi-v7a` 和 `x86_64`，Kotlin/Java 通过 JNI 调用同一套 C 源码；完整示例见 [Android 使用指南](android/README.md)。
- **Web / TypeScript**：使用 `web/dist` 中的 ES Module 和 Wasm，先异步调用 `createEnvironmentRating()`，再复用返回的无状态 API。支持浏览器、Web Worker 和 Node.js 18 及以上，完整示例见 [Web 使用指南](web/README.md)。

源文件按 C99 编译，支持 C++ 调用。不要开启 `-ffast-math` 或 `-ffinite-math-only`，以保证 NaN 和无穷大检查有效。传感器读取、校准、有效性判断和通信由上层负责。

### iOS / Swift 使用示例

Swift 包装层使用可选参数表示缺失数据，并将 C 层的 Unknown 映射为 Swift 枚举、无效 PMV 映射为 `nil`。核心阈值和计算仍全部来自根目录 C 源码。

```swift
import EnvironmentRating

let overall = AirRating.overall(
    co2: 1_200,
    pm25: 18,
    pm10: nil,
    formaldehyde: 0.06
)

let comfort = ThermalComfort.evaluate(
    temperature: 25,
    humidity: 50,
    radiantTemperature: 25,
    airSpeed: 0.1
) // 默认 met=1.1、clo=0.7；无效输入返回 nil

let humidity = ThermalComfort.rateHumidity(55) // 默认 UBA
let noise = SoundLightRating.noise(38, scene: .home)
let light = SoundLightRating.illuminance(300)

let pmQuality = AirRating.pm25(18)
let pmColors = EnvironmentColors.air(.pm25, quality: pmQuality)
// primary、background、graphic、text；例如 graphic.hex 为 "#FACC15"
```

Swift API 位于 `apple/Sources/EnvironmentRating`。需要直接调用 C 接口的 Apple 平台工程也可以选择 `CEnvironmentRating` 产品并导入同名模块。Swift 包不依赖 Apple Matter Framework；Matter 配网、读取 Cluster 和订阅属性应由 App 层负责，设备已经上报 `AirQuality` 时应优先使用设备结果。

### Android / Kotlin 使用示例

Android AAR 的 Kotlin API 与 Swift 包装层保持一致。缺失的空气质量参数使用可空 `Double?`，无效 PMV 返回 `null`，不支持的颜色组合也返回 `null`。

```kotlin
import com.qingping.environmentrating.*

val overall = AirRating.overall(
    co2 = 1_200.0,
    pm25 = 18.0,
    pm10 = null,
    formaldehyde = 0.06
)

val comfort = ThermalComfort.evaluate(
    temperature = 25.0,
    humidity = 50.0,
    radiantTemperature = 25.0,
    airSpeed = 0.1
)

val pmQuality = AirRating.pm25(18.0)
val pmColors = EnvironmentColors.air(EnvironmentParameter.PM25, pmQuality)
val androidColor = pmColors?.graphic?.argb
```

Android 包不依赖 View、Jetpack Compose、Material 或 Matter SDK。传感器读取、协程调度、界面刷新和 Matter 通信由 App 层负责。

### Web / TypeScript 使用示例

```ts
import {
  PMStandard,
  createEnvironmentRating
} from "@tapeterjiang-gif/environment-rating";

const rating = await createEnvironmentRating();
const overall = rating.air.overall({
  pmStandard: PMStandard.eeaAQI2024,
  co2: 1200,
  pm25: 18,
  pm10: 30
});

const comfort = rating.thermal.evaluate({
  temperature: 25,
  humidity: 50,
  radiantTemperature: 25,
  airSpeed: 0.1
});

const pmQuality = rating.air.pm25(18);
const pmColors = rating.colors.air("pm25", pmQuality);
// { primary, background, graphic, text }，均为 CSS HEX 字符串
```

Web 包使用字符串枚举，缺失的空气质量参数可省略或传入 `null`。默认标准和 PMV 参数与 Swift API 一致；评级阈值仍全部来自根目录 C 源码。

### 颜色调用

颜色模块包含两类查询：`env_color_parameter()` 返回固定的参数识别色或浅色背景；其余函数根据已经得到的评级枚举返回状态色、标签背景、图示色或标签文字。颜色值采用 `0x00RRGGBB`，非法参数、非法角色或不支持的组合返回 `ENV_RGB_INVALID`。

```c
air_quality_t quality = air_rate_pm25(AIR_PM_EEA_AQI_2024, pm25);

env_rgb_t identity = env_color_parameter(ENV_PARAM_PM25,
                                         ENV_COLOR_PRIMARY);
env_rgb_t status = env_color_air(ENV_PARAM_PM25, quality,
                                 ENV_COLOR_PRIMARY);
env_rgb_t graphic = env_color_air(ENV_PARAM_PM25, quality,
                                  ENV_COLOR_GRAPHIC);
```

颜色函数只读取评级枚举，不再次接收评级标准或原始测量值，因此不会重复评级阈值。单项污染物评级使用 `env_color_air()`，VOC 指数使用 `env_color_voc()`。完整色值与使用方式见 [环境指标颜色说明](docs/COLOR_STANDARD.md)。

## 1. 基础环境

独立模块 `thermal_comfort.h/.c`，提供 PMV、PPD 与冷热提示。参考 ISO 7730:2025 的 Fanger PMV/PPD 模型，采用 ASHRAE 七点热感觉名称。首版限定外部机械功为零，不评估局部不适、适应性舒适度或完整标准符合性。独立湿度提示按所选依据评价，与冷热提示分别输出。

产品采用全年统一的室内目标：温度 20～26°C、相对湿度 40%～60%，不再按夏季和冬季切换。温度目标用于简单场景提示，实际冷热提示仍以 PMV 为准；统一目标属于产品规则，不表示 GB/T 18883—2022 符合性评价。

### 1.1 使用方式

接口见 [thermal_comfort.h](c/thermal_comfort.h)。先计算 PMV，再由 PMV 得到 PPD 和冷热提示；湿度可独立评级。以下示例假设辐射温度等于气温、相对风速 0.1 m/s、活动强度 1.1 met、衣着热阻 0.7 clo，作为不区分季节时的全年估计，结果应标为“估算”。

```c
/* 包含 thermal_comfort.h 后，在函数内调用。 */
double pmv = thermal_pmv(25.0, 50.0, 25.0, 0.1, 1.1, 0.7);
double ppd = thermal_ppd(pmv);
thermal_sensation_t sensation = thermal_rate(pmv);
/* 无效时 pmv、ppd 为 NAN，sensation 为 THERMAL_UNKNOWN。 */
```

### 1.2 输入与适用范围

| 输入 | 单位 | 接受范围（含边界） |
| --- | --- | --- |
| 空气温度 temperature | °C | −40～+80 |
| 相对湿度 humidity | %RH | 0～100 |
| 平均辐射温度 radiant_temperature | °C | −40～+80 |
| 人体相对风速 air_speed | m/s | 0～1 |
| 代谢率 met | met | 0.8～4 |
| 有效衣着热阻 clo | clo | 0～2 |

相对风速包含人体运动影响；有效衣着热阻应与实际条件相符，由调用方提供。函数不默认辐射温度等于气温，也不内置衣着或活动假设。没有实际信息时，产品建议使用 `met=1.1`、`clo=0.7` 作为全年默认估计；调用方掌握实际活动和衣着时应传入实际值。全部输入须有限；无效输入或计算不收敛返回 `NAN`。温度扩展范围用于覆盖产品环境监测场景；超出常规室内热舒适条件时，结果仅用于冷热提示，不表示符合 ISO 7730 或 ASHRAE 55 的适用条件。计算结果超出七点热感觉标尺时饱和为 −3 或 +3。瞬时计算不表示环境已满足模型的稳态假设，初始化、快速变化及数据可信度由上层处理。

### 1.3 PMV 与 PPD

PMV 为负表示偏冷，为正表示偏热。PPD 为预测不满意人数百分比：

`PPD = 100 − 95 × exp(−0.03353 × PMV⁴ − 0.2179 × PMV²)`。

PMV 为 0 时 PPD 仍为 5%；PMV 为 ±3 时 PPD 约为 99.1%。PPD 不是测量误差或置信度。`thermal_ppd()` 接受 −3～+3，越界返回 `NAN`；结果不取整，显示格式由界面处理。

### 1.4 冷热提示

标准标尺点为 −3 冷、−2 凉、−1 稍凉、0 中性、+1 稍暖、+2 暖、+3 热。以下连续区间属于产品规则，优先检查模型有效性：

| 有效 PMV 区间 | 提示 | 枚举 |
| --- | --- | --- |
| −3 ≤ PMV < −2.5 | 冷 | `THERMAL_COLD` |
| −2.5 ≤ PMV < −1.5 | 凉 | `THERMAL_COOL` |
| −1.5 ≤ PMV < −0.5 | 稍凉 | `THERMAL_SLIGHTLY_COOL` |
| −0.5 ≤ PMV ≤ +0.5 | 中性 | `THERMAL_NEUTRAL` |
| +0.5 < PMV ≤ +1.5 | 稍暖 | `THERMAL_SLIGHTLY_WARM` |
| +1.5 < PMV ≤ +2.5 | 暖 | `THERMAL_WARM` |
| +2.5 < PMV ≤ +3 | 热 | `THERMAL_HOT` |
| 无效或超出 −3～+3 | 未知 | `THERMAL_UNKNOWN` |

`thermal_pmv()` 会把超出标尺的有限计算结果饱和到 −3 或 +3；`thermal_rate()` 不接受调用方直接传入的越界值。中性不代表所有人满意或局部不适条件合格。

来源：[ISO 7730:2025](https://www.iso.org/standard/85803.html)、[ASHRAE 七点热感觉标尺（PDF 第 17 页）](https://www.ashrae.org/file%20library/technical%20resources/standards%20and%20guidelines/standards%20addenda/55_2017_d_20200731.pdf#page=17)、[CBE PMV/PPD 参考实现及适用范围](https://github.com/CenterForTheBuiltEnvironment/pythermalcomfort/blob/master/pythermalcomfort/models/pmv_ppd_iso.py)。

### 1.5 独立湿度提示

```c
thermal_humidity_t humidity = thermal_rate_humidity(
    THERMAL_HUMIDITY_UBA, 55.0); /* THERMAL_HUMIDITY_SUITABLE：适宜 */
```

`thermal_rate_humidity(standard, humidity)` 接受 `thermal_humidity_std_t` 和瞬时 %RH，返回 `thermal_humidity_t`。依据由调用方显式传入，不按地区或季节自动选择。默认建议使用 `THERMAL_HUMIDITY_UBA`，全年采用 40%～60% 的适宜范围。

| 依据（枚举前缀 `THERMAL_HUMIDITY_`） | 偏干 DRY | 适宜 SUITABLE | 略湿 SLIGHTLY_HUMID | 偏湿 HUMID |
| --- | --- | --- | --- | --- |
| EPA | RH < 30 | 30 ≤ RH ≤ 50 | 50 < RH < 60 | RH ≥ 60 |
| UBA（默认） | RH < 40 | 40 ≤ RH ≤ 60 | 不使用 | RH > 60 |

仅接受有限的 0～100%（含边界），不修约；非法依据或无效湿度返回 `THERMAL_HUMIDITY_UNKNOWN`。湿度提示不受 PMV 的温度、水蒸气分压力或输出范围限制，两个结果分别计算和展示。EPA 为枚举零值，但调用方仍须明确传入依据。

EPA、UBA 为官方指南，提示名称及分档为产品映射。“适宜”不代表所有人舒适；瞬时偏湿不直接判定霉菌或结露。默认采用 UBA 的 40%～60% 建议范围，不表示 GB/T 18883—2022 符合性评价。

来源：[EPA 湿度指南](https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home)、[UBA 住宅通风与湿度指南](https://www.umweltbundesamt.de/en/node/3086)、[GB/T 18883—2022 表 1](https://www.gxcdc.org.cn/uploadfile/20231220/1703032288507215.pdf)。

### 1.6 Matter 接入 Guide

**启用 Cluster**

Matter 1.6 的 Air Quality Sensor 设备类型允许在同一 Endpoint 上选配 Temperature Measurement（`0x0402`）和 Relative Humidity Measurement（`0x0405`）两个 Cluster。

**填写测量属性**

以下量程以 SHT40 芯片规格为参考，整机量程较窄时按验证结果调整；PMV 的适用范围不作为测量量程。

| Matter 字段 | 温度 / SHT40 | 相对湿度 / SHT40 |
| --- | --- | --- |
| `MeasuredValue` | `round(temperature × 100)` | `round(humidity × 100)` |
| `MinMeasuredValue` | `-4000`（−40°C） | `0`（0%RH） |
| `MaxMeasuredValue` | `12500`（125°C） | `10000`（100%RH） |
| `Tolerance` | `30` | `300` |

温度编码为有符号整数，湿度为无符号整数；取最近整数，半值远离零，例如 25.12°C → 2512、50.25%RH → 5025。无效实测值填 null。

`Tolerance` 的单位分别为 0.01°C 和 0.01%RH，30、300 表示 ±0.3°C、±3%RH，为本产品选定配置；整机在声明量程内的容差仍待验证。该属性固定、不可为 null，范围为 0～2048；未启用时不加入可选属性列表，不填 0 代替。两个 Cluster 均不提供 `MeasurementUnit`、`MeasurementMedium` 或 `Uncertainty`。

**精度与一致性**

将测量容差、重复性和设备间一致性分开定义；它们不改变评级阈值，也不作为 `thermal_pmv()` 的新增参数。以下 SHT40 数据来自数据手册 v7.3（2026-06），不代表整机已达到同等性能。

| 项目 | 温度 | 相对湿度 | 定义与用途 |
| --- | --- | --- | --- |
| 芯片典型精度 | ±0.2°C | ±1.8%RH | 参考数据手册指定条件与精度曲线，不是全量程最大误差保证 |
| 芯片高精度模式重复性 | 0.04°C | 0.08%RH | 恒定条件下连续读数的 3σ，表示短期噪声；湿度值条件为 25°C、50%RH |
| 整机容差设计目标 | ±0.3°C | ±3%RH | 建议先在 10～30°C、20～80%RH 的室内范围验证，包含外壳、自热、补偿和参考仪器误差预算；尚未实测确认 |
| 对应 Matter `Tolerance` 配置值 | 30 | 300 | 产品选定值，须验证其与整机声明量程一致 |

湿度误差用 %RH 的绝对差表示，例如 50%RH ±3%RH 为 47～53%RH，并非读数的 ±3%。最大允许误差应参考手册的最大误差曲线及整机验证结果，不能把典型精度或重复性直接填入 `Tolerance`。

设备间一致性建议定义为：多台整机处于同一稳定环境、使用相同采样模式和补偿配置时，各台在同一测试窗口内的平均读数最大值减最小值，记为温度差 `temperature_spread`（°C）与湿度差 `humidity_spread`（%RH）。测试应固定位置均匀性、稳定判据、采样间隔和窗口长度；窗口平均仅用于验收，不改变运行时的瞬时评级。

若各台对同一参考值均满足容差目标，任意两台读数差的保守上限为 0.6°C、6%RH；这是推导值，不是厂商一致性规格。一致性须经批量实测，不能替代准确度验证或直接填入 `Tolerance`。

跨平台对比须使用相同输入和湿度依据。SHT40 只提供温湿度，其他 PMV 输入由上层提供；其测量精度不能直接代表 PMV/PPD 的不确定度。

来源：[Sensirion SHT4x 数据手册 v7.3，第 4～7 页及加热说明](https://sensirion.com/media/documents/33FD6951/6A7C10A0/HT_DS_Datasheet_SHT4x_V7.3.pdf)。以上整机目标和一致性定义为产品建议，不是新增的传感器选型要求。

**处理无效数据**

温湿度分别检查有效性、数据新鲜度和整机量程，再转换整数。初始化尚无有效数据、通信失败或数据失效时，用 SDK 的 nullable 类型将对应 `MeasuredValue` 设为 null，不用 0 代替。SHT40 加热期间及尚未恢复环境温度时的读数不作为有效环境测量值。

**更新评级结果**

使用有效温湿度调用本模块接口，在本机界面或厂商扩展中展示 PMV、PPD、冷热和干湿提示。缺少 PMV 必需输入时显示未知；湿度有效时仍可独立计算干湿提示。温度低于 10°C 等情况可导致 PMV 无效，但不影响量程内有效温度的 Matter 上报。

温湿度 Cluster 没有 PMV、PPD、冷热和干湿提示的标准属性，也没有 `LevelValue`；这些结果不写入 `AirQuality`。

来源：[Matter 1.6 设备类型](https://github.com/project-chip/connectedhomeip/blob/master/data_model/1.6/device_types/AirQualitySensor.xml)、[温度 Cluster](https://github.com/project-chip/connectedhomeip/blob/master/data_model/1.6/clusters/TemperatureMeasurement.xml)、[湿度 Cluster](https://github.com/project-chip/connectedhomeip/blob/master/data_model/1.6/clusters/WaterContentMeasurement.xml)。

### 1.7 气压趋势

室内外共用同一套气压趋势规则。气压不参与 PMV、PPD 或空气质量计算。

显示当前气压，单位 hPa，保留一位小数。当地实测气压和海平面气压均可使用，绝对值不分档。调用方负责保存历史、校验时间戳，并确保两次读数来自同一地点、高度和气压类型。设备移动或切换数据源后，等到有可比的历史记录再判断趋势。

C 调用 `outdoor_pressure_rate(1013.2, 1015.6)`，Web 调用 `rating.outdoorPressure.rate(1013.2, 1015.6)`。第一个参数为当前气压，第二个为 3 小时前的气压。示例变化量为 −2.4 hPa，返回 `OUTDOOR_PRESSURE_FALLING` 或 `"falling"`。历史缺失时 C 传入 `NAN`，Web 可省略第二个参数。仍可展示有效的当前气压，趋势为未知。

[五档规则](docs/rating.md#13-气压趋势)参考英国气象局的航运预报用语。文案 ID 为 `outdoor_pressure`。该趋势仅反映两个时点的差异，不能单独预测天气。

## 2. 空气质量

### 2.1 目标与范围

面向中国、美国和欧洲，对室内 CO₂、PM2.5、PM10、甲醛分别评级，并支持 Matter 1.6。室内整体取有效参数中最差等级；室外参数见第 4 章，目前仅提供 C 和 Web 接口。

**实时数字的颜色跟随当前读数。** 界面按所选分档边界为当前有效读数取色，数字和颜色同步更新。若同时显示时段评级，须标明统计时段，并单独显示该时段的等级和颜色。示例见[环境指标颜色说明](docs/COLOR_STANDARD.md#6-组合展示示例)。

已有平均浓度时可直接使用单值接口。手头只有分钟数据时，使用下方的时段接口。两种方式共用分档边界。CO₂ 统一参考德国 UBA 通风提示。单项评级不等同于完整的官方 AQI 或达标判定。

#### 时段评级

设备或应用保存每个指标的分钟均值，每分钟一个位置，从旧到新排列。只传入已结束的分钟，漏测、无效或离线期间用 `NAN` 占位，保留有效零值。库不保存历史，也不读取系统时钟。单位沿用 PM 的 μg/m³ 和甲醛的 mg/m³。

| 详情页显示 | 传入方式 | 何时刷新 |
| --- | --- | --- |
| PM2.5、PM10 上一小时 | EEA、HJ 用 `AIR_PM_HOUR` | 每个整点 |
| PM2.5、PM10 当前 NowCast | EPA 用 `AIR_PM_NOWCAST`，按小时加权 | 每个整点 |
| PM2.5、PM10 昨日平均 | `AIR_PM_DAY`，HJ 和 EPA 用于日评级，EEA 仅供参考 | 跨过午夜后 |
| 甲醛最近 30 分钟或 1 小时 | WHO 取 30 分钟，GB/T 和 OEHHA 取 60 分钟 | 每分钟滚动 |

`end_minute` 表示历史结束时刻距当天零点的分钟数。以 10:15 为例，传入 615，最后一个样本对应 10:14 至 10:15，上一小时为 09:00 至 10:00。日评级取昨日零点至今日零点。接口按固定 24 小时的报告时钟计算，跨夏令时的 23 或 25 小时自然日需由上层按实际边界汇总后调用单值接口。建议分别保留最近 120 分钟、780 分钟、2880 分钟的数据用于小时、NowCast、昨日统计，甲醛最多只需 60 分钟。

```c
#include "air_period_rating.h"

/* 示例在 10:15 调用，pm25 和 pm10 的历史可分别传入各自接口。 */
air_period_rating_t hourly = air_rate_pm25_period(
    AIR_PM_EEA_AQI_2024, AIR_PM_HOUR, pm25, pm25_count, 615);
air_period_rating_t daily = air_rate_pm10_period(
    AIR_PM_HJ_633_2026, AIR_PM_DAY, pm10, pm10_count, 615);
air_period_rating_t rolling = air_rate_hcho_period(
    AIR_HCHO_WHO_2010, hcho, hcho_count);
```

`value` 为未修约的时段浓度，`quality` 为按标准处理后的分档。数据不足时返回 `NAN` 和 `AIR_UNKNOWN`，界面显示“数据积累中”，不以实时值补齐。无效选项应作为配置错误处理。详见[数据有效性和缺测规则](docs/rating.md#时段评级)。

Swift 使用 `AirPeriodRating.pm25(minutes, period: .hour, endMinute: 615)`、`.pm10` 或 `.formaldehyde`。缺测用 `Double.nan`。另见 [Web 示例](web/README.md#时段评级)和 [Android 示例](android/README.md#时段评级)。

### 2.2 输入有效性

PM 默认标准为 EEA European Air Quality Index；甲醛默认标准为 WHO 2010。两者分别对应标准枚举的零值，接口仍要求显式传入标准参数，不根据地区自动选择。

- 调用方负责单位、可信量程和新鲜度；缺失、异常或过期项清除有效位，并保留原因。
- 切换标准时须按新标准从历史数据重算时段值，不能沿用旧窗口的平均值。
- 未设置有效位的数值被忽略；有效零浓度须设置有效位，不能用零表示缺失。
- 负值、NaN 和无穷大不可评价；单项返回 Unknown，整体计算排除该项。
- 所有项均不可评价时，整体返回 Unknown；非法标准或未定义的有效位也使整体返回 Unknown。

### 2.3 Matter 等级

单项和整体均使用 Matter 1.6 Air Quality Cluster（0x005B，revision 1）的 AirQualityEnum：

| 值 | 等级 | 中文释义 |
| --- | --- | --- |
| 0 | Unknown | 未知 |
| 1 | Good | 好 |
| 2 | Fair | 尚可 |
| 3 | Moderate | 中等 |
| 4 | Poor | 差 |
| 5 | VeryPoor | 很差 |
| 6 | ExtremelyPoor | 极差 |

Unknown 不参与优劣比较。Unknown、Good、Poor 为基础枚举；完整六档上报需启用 FAIR、MOD、VPOOR、XPOOR 特性，并与 FeatureMap 一致。浓度阈值及下述映射属于产品规则，不是 Matter 官方阈值；不同污染物同档不表示健康风险等价。

来源：[Matter 1.6 规范 §2.9.5.1，正文第 207 页](https://csa-iot.org/wp-content/uploads/2026/06/23-27350-010_Matter-1.6-Application-Cluster-Specification.pdf#page=211)、[官方 Air Quality 数据模型](https://github.com/project-chip/connectedhomeip/blob/master/data_model/1.6/clusters/AirQuality.xml)。

### 2.4 PM 评级标准

两项 PM 分别查表，不要求同时处于同一档。以下浓度单位均为 μg/m³；超过最高分档的有效值归入 ExtremelyPoor。

#### 2.4.1 中国：HJ 633—2026

参考《环境空气质量指数（AQI）技术规定》，2026-03-01 实施，替代 HJ 633—2012。两项 PM 按 GB/T 8170 修约到整数，采用最接近整数、半值取偶；表中 C 为修约值。

| 中国类别 | PM2.5：C | PM10：C | Matter 等级 |
| --- | --- | --- | --- |
| 优 | 0–35 | 0–50 | 1 / Good |
| 良 | 36–60 | 51–120 | 2 / Fair |
| 轻度污染 | 61–115 | 121–250 | 3 / Moderate |
| 中度污染 | 116–150 | 251–350 | 4 / Poor |
| 重度污染 | 151–250 | 351–420 | 5 / VeryPoor |
| 严重污染 | ≥251 | ≥421 | 6 / ExtremelyPoor |

例如 PM2.5=35.5 修约为 36，属于 Fair；60.5 修约为 60，仍为 Fair。有效零浓度归入 Good。

原标准日报采用自然日均值，实时报采用小时均值。时段接口计算平均浓度和分档，不进行 IAQI 插值或指数取整。

来源：[生态环境部发布页](https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/202602/t20260225_1144441.shtml)、[正式全文 §4.2、表 1 和表 3](https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/202602/W020260225366493492011.pdf)。

#### 2.4.2 美国：EPA AQI

参考 EPA AQI 技术文档 May 2026、表 6，PM2.5 使用 2024 年更新后的分界。PM2.5 截断至一位小数，PM10 截断至整数；表中 C 为截断值。

| EPA 类别 | PM2.5：C | PM10：C | Matter 等级 |
| --- | --- | --- | --- |
| Good | 0.0–9.0 | 0–54 | 1 / Good |
| Moderate | 9.1–35.4 | 55–154 | 2 / Fair |
| Unhealthy for Sensitive Groups | 35.5–55.4 | 155–254 | 3 / Moderate |
| Unhealthy | 55.5–125.4 | 255–354 | 4 / Poor |
| Very Unhealthy | 125.5–225.4 | 355–424 | 5 / VeryPoor |
| Hazardous | ≥225.5 | ≥425 | 6 / ExtremelyPoor |

例如 PM2.5=9.09 截断为 9.0，属于 Good。按严重程度映射，**EPA Moderate 对应 Matter Fair**；展示 EPA 类别时须保留其原名。

原标准日 AQI 采用 24 小时均值，当前空气质量采用 PM NowCast。时段接口提供这两种统计值和分档，不计算数值 AQI。

来源：[EPA AQI 技术文档，第 IV 节、表 6](https://document.airnow.gov/technical-assistance-document-for-the-reporting-of-daily-air-quailty.pdf)、[2024 年 PM AQI 更新说明](https://www.epa.gov/system/files/documents/2024-02/pm-naaqs-air-quality-index-fact-sheet.pdf)。

#### 2.4.3 欧洲：EEA European Air Quality Index

采用核对日期所示的 EEA 更新版分档，方法背景为 ETC HE Report 2024/17；枚举 `AIR_PM_EEA_AQI_2024` 中的 2024 对应该报告编号。保留小数，C 为调用方按 EEA 时间口径计算的有效浓度。

| EEA 类别 | PM2.5 | PM10 | Matter 等级 |
| --- | --- | --- | --- |
| Good | 0 ≤ C ≤ 5 | 0 ≤ C ≤ 15 | 1 / Good |
| Fair | 5 < C ≤ 15 | 15 < C ≤ 45 | 2 / Fair |
| Moderate | 15 < C ≤ 50 | 45 < C ≤ 120 | 3 / Moderate |
| Poor | 50 < C ≤ 90 | 120 < C ≤ 195 | 4 / Poor |
| Very poor | 90 < C ≤ 140 | 195 < C ≤ 270 | 5 / VeryPoor |
| Extremely poor | C > 140 | C > 270 | 6 / ExtremelyPoor |

原方法使用小时浓度，可以使用时段接口计算上一小时的平均值。官方表给出整数区间，未明确测量小数的取整方法；上表采用已确认的产品连续区间规则：首档含零，其后下限不含、上限包含。例如 PM2.5=5 为 Good，5.1 为 Fair。此规则不标称为 EEA 官方取整规则。

来源：[EEA 官方指数及分档](https://airindex.eea.europa.eu/AQI/)、[EEA 分档修订方法报告](https://www.eionet.europa.eu/etcs/etc-he/products/etc-he-products/etc-he-reports/etc-he-report-2024-17-eeas-revision-of-the-european-air-quality-index-bands)。

### 2.5 CO₂ 评级标准

三个市场统一参考德国 UBA 室内 CO₂ 卫生指导值，作为通风提示，不随 PM 标准切换，不增加地区限值评价。C 为按产品规定测量窗口得到的有效浓度，单位 ppm。

| 浓度 | UBA 评价含义 | 评级 | 通风建议 | Matter 等级 |
| --- | --- | --- | --- | --- |
| 0 ≤ C < 1000 | 卫生上无明显问题 | 好 | 保持当前通风习惯 | 1 / Good |
| 1000 ≤ C ≤ 2000 | 需要关注 | 中等 | 建议适当增加通风 | 3 / Moderate |
| C > 2000 | 卫生上不可接受 | 差 | 建议尽快加强通风 | 4 / Poor |

1000 和 2000 ppm 均归入“中等”。评级标签（`label`）只描述当前 CO₂ 浓度所属档位。通风建议单独显示，小屏用 `summary`，详情页用 `detail`。

来源：[UBA《室内空气中二氧化碳的健康评价》，2008，§6.2、表 4](https://www.umweltbundesamt.de/system/files/medien/pdfs/kohlendioxid_2008.pdf)。

### 2.6 甲醛评级标准

甲醛默认并推荐采用 **WHO 2010《室内空气质量指南》**，其参考浓度为 0.10 mg/m³（30 分钟平均），适合作为中、美、欧产品的统一参考。需要遵循特定市场方案时，也可显式选择 GB/T 18883—2022 或加州 OEHHA 2008。

甲醛标准独立于 PM 标准。各标准提供一个参考浓度 L；Matter 六档采用统一产品倍数 0.25L、0.5L、L、2L、5L。标准本身没有规定六档，因此该倍数映射不得标称为标准官方分档。C 为按所选标准时间口径计算的有效平均浓度，单位 mg/m³。

PM 和甲醛的 `LevelValue` 产品映射均为：Good/Fair → Low、Moderate → Medium、Poor/VeryPoor → High、ExtremelyPoor → Critical。CO₂ 保持 Low/Medium/High 三档。

| 甲醛标准 | 参考浓度 L | 原标准时间口径 |
| --- | ---: | --- |
| `AIR_HCHO_WHO_2010` | 0.100 | 30 分钟平均 |
| `AIR_HCHO_GBT_18883_2022` | 0.080 | 1 小时平均 |
| `AIR_HCHO_OEHHA_2008` | 0.055 | 1 小时平均（Acute REL） |

| Matter 等级 | WHO 2010（默认） | GB/T 18883—2022 | OEHHA 2008 |
| --- | ---: | ---: | ---: |
| Good | 0 ≤ C ≤ 0.025 | 0 ≤ C ≤ 0.020 | 0 ≤ C ≤ 0.01375 |
| Fair | 0.025 < C ≤ 0.050 | 0.020 < C ≤ 0.040 | 0.01375 < C ≤ 0.0275 |
| Moderate | 0.050 < C ≤ 0.100 | 0.040 < C ≤ 0.080 | 0.0275 < C ≤ 0.055 |
| Poor | 0.100 < C ≤ 0.200 | 0.080 < C ≤ 0.160 | 0.055 < C ≤ 0.110 |
| VeryPoor | 0.200 < C ≤ 0.500 | 0.160 < C ≤ 0.400 | 0.110 < C ≤ 0.275 |
| ExtremelyPoor | C > 0.500 | C > 0.400 | C > 0.275 |

OEHHA 项是加州参考暴露水平，不是美国联邦标准。调用方须按表中时间口径提供平均浓度；评级结果仍不等同于完整的正式达标判定。

来源：[WHO 2010 甲醛章节](https://www.ncbi.nlm.nih.gov/books/NBK138711/)、[GB/T 18883—2022](https://www.ndcpa.gov.cn/doc/ucap/1625444428300685312/document/20230607/ZgwODgwF.pdf)、[加州 OEHHA 甲醛参考值](https://oehha.ca.gov/chemicals/formaldehyde)、[OEHHA 平均时间说明（脚注 1）](https://oehha.ca.gov/air/general-info/oehha-acute-8-hour-and-chronic-reference-exposure-level-rel-summary)。

### 2.7 VOC 指数

设备、App 和网页统一显示「VOC 指数」（英文 VOC Index），空间有限时可简写为 VOC。中文全称为「挥发性有机物指数」，不显示单位。开放 API 和资源文件统一使用 `voc_index`。TVOC 用于总挥发性有机物浓度，不能与此指数混用。

输入为 [Sensirion Gas Index Algorithm](https://github.com/Sensirion/gas-index-algorithm) 默认设置计算出的整数 VOC Index（无量纲）。调用方负责采样、温湿度补偿及基准学习。请勿传入传感器原始信号或 TVOC 浓度。0 表示初始化，超出 1～500 的输入统一显示未知。

`air_rate_voc(index)` 独立返回正常（1～150）、偏高（151～250）、高（251～400）、很高（401～500）。[四档依据及颜色](docs/rating.md#24-voc-指数)参考 Sensirion 技术资料，边界归属由青萍定义。100 表示近期典型水平，无法据此判断浓度达标。VOC 指数不参与 `air_rate_all()`，请勿作为 Matter TVOC 浓度上报。

C 和 Web 提供评级接口。多语言文案、图标和颜色数据的 ID 从 `tvoc` 更新为 `voc_index`。C 的 `ENV_PARAM_TVOC` 和 Web 的 `EnvironmentParameter.tvoc` 仍可查询原识别色。

### 2.8 Matter 接入 Guide

**启用 Cluster**

在空气检测仪的 Endpoint 上启用 Air Quality（`0x005B`），并按实际测量参数启用 CO₂（`0x040D`）、PM2.5（`0x042A`）、PM10（`0x042D`）、甲醛（`0x042B`）浓度测量 Cluster。浓度 Cluster 启用 NumericMeasurement，`MeasurementMedium` 设置为 Air。

**填写测量属性（SCD40、SEN62、SFA40）**

以下为首版建议配置（规格核对日期：2026-09-23）。`MeasuredValue` 填有效实测值，其余按表配置；量产前按整机验证结果确认量程。

| Matter 字段 | CO₂ / SCD40 | PM2.5 / SEN62 | PM10 / SEN62 | 甲醛 / SFA40 |
| --- | --- | --- | --- | --- |
| `MeasuredValue` | 实测 ppm | 实测 μg/m³ | 实测 μg/m³ | 实测 ppb |
| `MinMeasuredValue` | `400.0` | `0.0` | `0.0` | `0.0` |
| `MaxMeasuredValue` | `2000.0` | `1000.0` | `1000.0` | `2000.0` |
| `MeasurementUnit` | PPM（0） | UGM3（4） | UGM3（4） | PPB（1） |
| `MeasurementMedium` | Air（0） | Air（0） | Air（0） | Air（0） |

浓度和 Min / Max 使用单精度浮点数，不乘以 100；无效实测值填 null。量程不表示整个范围具有相同精度，量产前还需结合整机验证结果确认。

SCD40 建议按厂商标称测量范围配置为 400～2000 ppm；0～40000 ppm 只是输出范围，不能当作具备标称精度的量程。采用该配置时，范围外读数不写入 `MeasuredValue`，按下文处理为无效，也不钳制到边界。因此当前 CO₂ 的 >2000 ppm 高档无法通过这套有效性策略输出；若产品需要覆盖该档，应先验证扩展测量范围再修改 Max，或采用具有相应标称量程的传感器。评级库本身仍保留 >2000 ppm 的规则。

SFA40 的 0～2000 ppb 是输出范围，其典型精度仅覆盖 0～200 ppb；表中保留完整输出范围不代表全量程精度保证。精度范围外读数须经整机验证后判断是否可用，不外推误差公式。

**单位转换与有效性**

SCD40 的 ppm 可直接使用；SEN62 的质量浓度原始整数按手册除以 10 得到 μg/m³，`0xFFFF` 表示未知，须在换算前排除。若驱动已输出物理单位，不再重复缩放。

SFA40 建议在 Matter 保留原生 ppb，以免协议上报引入温压换算。`air_rate_hcho()`、`air_level_hcho()` 和 `air_rate_all()` 的甲醛参数仍为 mg/m³：按理想气体关系，`mg/m³ = ppb × 30.026 × P / (8.314462618 × T) × 10⁻⁶`，P 为 Pa，T 为 K。若采用固定 25°C、101325 Pa 的参考条件，1 ppb 约为 0.0012273 mg/m³；须明确这是参考条件换算，不是实测温压修正。Matter 与评级使用同一原始读数，不能将 ppb 直接传入评级函数。

若已有集成选择 MGM3，也可保持该单位，但 `MeasuredValue` 和量程必须一起换算。固定上述参考条件时，2000 ppb 约为 2.4546 mg/m³。

SFA40 启动达到规格的典型时间为 10 分钟，SEN62 PM 典型稳定时间为 30 秒，均不是整机保证时限。上层结合状态、校准和稳定性判断有效性；无效期间按下文上报 null / Unknown。

来源：[SCD40 官方规格（输出范围与精度范围）](https://sensirion.com/products/catalog/SCD40)、[SEN6x 数据手册，第 4～5、27 页](https://sensirion.com/resource/datasheet/SEN6x)、[SFA40 数据手册 v1.1（2026-04），第 3 页](https://sensirion.com/media/documents/5B06EDD9/69F84BD8/Sensirion_Datasheet_SFA40.pdf)。

**处理无效数据**

各参数分别检查有效性、数据新鲜度和整机量程，并检查转换后的浮点数仍可表示。初始化尚无有效数据、通信失败或数据失效时，用 SDK 的 nullable 类型将对应 `MeasuredValue` 设为 null；将该参数从 `valid_mask` 中排除，并将其 `LevelValue` 设为 Unknown。缺失参数不参与整体评价，全部无效时整体返回 Unknown，不用零浓度代替无效值。

**更新评级结果**

Air Quality Cluster 启用 FAIR、MOD、VPOOR、XPOOR 四个特性（`FeatureMap = 0x0F`），以支持完整六档。调用 `air_rate_all()`，将返回值更新到 `AirQuality`（`0x0000`）；`air_quality_t` 的 0～6 与 Matter `AirQualityEnum` 一一对应。

**额外更新单项 LevelValue**

| 参数 | 调用函数 | 浓度 Cluster 额外启用的特性 |
| --- | --- | --- |
| CO₂ | `air_level_co2(co2)` | LevelIndication、MediumLevel |
| PM2.5 | `air_level_pm25(pm_std, pm25)` | LevelIndication、MediumLevel、CriticalLevel |
| PM10 | `air_level_pm10(pm_std, pm10)` | LevelIndication、MediumLevel、CriticalLevel |
| 甲醛 | `air_level_hcho(hcho_std, hcho)` | LevelIndication、MediumLevel、CriticalLevel |

将函数返回值写入对应浓度 Cluster 的 `LevelValue`（`0x000A`）。单项与整体计算使用同一份有效数据和相同标准；`air_level_t` 与 `air_quality_t` 是不同枚举，不可混用。LevelValue 的分档映射与接口说明见 [air_quality_rating.h](c/air_quality_rating.h)。

来源：[Matter 1.6 Air Quality 数据模型](https://github.com/project-chip/connectedhomeip/blob/master/data_model/1.6/clusters/AirQuality.xml)、[浓度测量数据模型](https://github.com/project-chip/connectedhomeip/blob/master/data_model/1.6/clusters/ConcentrationMeasurement.xml)。

## 3. 声光

### 3.1 噪声

`c/sound_light_rating.h/.c` 包含噪声提示与照度活动参考，两者独立评价。噪声只参考 WHO《社区噪声指南》（1999），无需标准参数，不生成声光综合等级。

接口：`noise_level_t noise_rate(noise_scene_t scene, double noise)`。

```c
/* 包含 sound_light_rating.h 后，在函数内调用。 */
noise_level_t level = noise_rate(NOISE_SLEEP, 32.0); /* 偏吵 */
```

| 产品提示 | 住宅日间及晚间 NOISE_HOME | 睡眠 NOISE_SLEEP | 枚举 |
| --- | --- | --- | --- |
| 安静 | L ≤ 35 | L ≤ 30 | NOISE_QUIET |
| 偏吵 | 35 < L ≤ 45 | 30 < L ≤ 40 | NOISE_NOTICEABLE |
| 嘈杂 | 45 < L ≤ 55 | 40 < L ≤ 50 | NOISE_LOUD |
| 很吵 | L > 55 | L > 50 | NOISE_VERY_LOUD |

输入为经过校准的当前 A 计权 Fast 声级，单位 dB(A)。接受有限的 −200～200 dB(A)，包括负分贝；这是实现的数值工作范围，不是 WHO 限值或硬件量程。非法场景、NaN、无穷大及超出范围返回 NOISE_UNKNOWN。调用方检查实际量程、数据新鲜度和测量有效性；前端负责校准及计权。阈值不修约、不加容差。

WHO 的住宅日间及晚间参考值为 LAeq,16h 35 dB(A)，睡眠参考值为 LAeq,8h 30 dB(A)。本模块仅借用场景参考值制定实时提示，不计算 LAeq 或 LAmax，不进行时段评价；四档和 10 dB 间隔均为产品规则，不是 WHO 官方评级或符合性认证。

来源：[WHO 原指南](https://www.who.int/publications/i/item/a68672)、[WHO 场景参考表](https://iris.who.int/bitstream/handle/10665/326582/9789289013567-eng.pdf?isAllowed=y&sequence=4)。

### 3.2 照度

```c
/* 包含 sound_light_rating.h 后，在函数内调用。 */
illuminance_level_t level = illuminance_rate(125.0); /* 日常活动 */
```

`illuminance_level_t illuminance_rate(double illuminance)` 接收瞬时照度（lx），无需标准或场景参数。评级参考 ANSI/IES/ALA RP-11-26 的住宅任务照度层级，不与噪声合并。

RP-11-26 按房间、活动和任务面给出维持照度目标，并不提供连续评级。本项目选用 5、10、20、30、50 fc 作为活动层级分界，按 `1 fc = 10.763910416709722 lx` 转换；连续区间和提示名称均为产品映射。

| 瞬时照度 E（lx） | 场景提示 | 返回枚举 | 分界依据 |
| --- | --- | --- | --- |
| 0 ≤ E < 53.819552… | 低照环境 | ILLUMINANCE_LOW_LIGHT | 低于 5 fc |
| 53.819552… ≤ E < 107.639104… | 氛围照明 | ILLUMINANCE_AMBIENT | 5～<10 fc |
| 107.639104… ≤ E < 215.278208… | 日常活动 | ILLUMINANCE_DAILY_ACTIVITY | 10～<20 fc |
| 215.278208… ≤ E < 322.917313… | 阅读学习 | ILLUMINANCE_READING | 20～<30 fc |
| 322.917313… ≤ E < 538.195521… | 专注活动 | ILLUMINANCE_FOCUSED_ACTIVITY | 30～<50 fc |
| E ≥ 538.195521…（有限值） | 精细作业 | ILLUMINANCE_DETAIL_WORK | 50 fc 及以上 |
| 无效 | 未知 | ILLUMINANCE_UNKNOWN | 负值、NaN、无穷大 |

界面显示边界时可分别取整为 54、108、215、323、538 lx；算法使用精确换算值，不提前修约。边界归入较高档，零值有效。函数接受所有非负有限 `double`，不根据数值猜测传感器超量程；调用方检查校准、实际量程和数据新鲜度。

档位表达当前照度大致能够支持的住宅活动层级，不表示越亮越好，也不识别房间类型。界面建议使用“照度参考：日常活动”等格式，并说明：“根据住宅任务照度提供活动参考，实际需求因活动、人员和测量位置而异。”

IES 照度目标通常是指定任务面上的维持照度，并可能分别规定水平和垂直照度。墙面设备的单点瞬时读数只能作场景提示，不能证明整个区域符合 RP-11-26，也不评价眩光、均匀度、睡眠照明或昼夜节律影响。

来源：[ANSI/IES/ALA RP-11-26 官方说明](https://store.ies.org/product/recommended-practice-lighting-for-interior-and-exterior-residential-environments/?v=eb65bcceaa5f)、[IES Illuminance Selector 使用说明](https://ies.org/standards/lighting-library/illuminance-selector-faqs/)。

## 4. 室外环境

室外气温、相对湿度、PM2.5、PM10、O₃、CO、SO₂、NO₂、气压趋势和紫外线指数分别评级，不合并成室外整体等级。另可接收外部已发布的中国或美国 AQI，见 4.5。紫外线指数使用独立模块；室外污染物的 C 接口仍位于 `air_quality_rating.h/.c`。

### 4.1 室外 O₃ 单项评级

O₃ 独立于室内 `air_rate_all()`，可选 EEA 小时指数、中国 HJ 633—2026 实时报和美国 EPA AQI。调用方先计算相应平均值；库只分档，不保存采样历史，也不计算完整官方 AQI。中欧输入单位为 **μg/m³**，EPA 输入单位为 **ppm**，接口名称明确区分，不能直接混用。

| Matter `AirQuality` | `LevelValue` | EEA：1 小时 μg/m³ | HJ 实时报：1 小时 μg/m³，修约后 | EPA：8 小时 ppm，截断后 |
| --- | --- | --- | --- | --- |
| Good | Low | 0–60 | 0–160 | 0.000–0.054 |
| Fair | Low | >60–100 | 161–200 | 0.055–0.070 |
| Moderate | Medium | >100–120 | 201–300 | 0.071–0.085 |
| Poor | High | >120–160 | 301–400 | 0.086–0.105 |
| VeryPoor | High | >160–180 | 401–800 | 0.106–0.200 |
| ExtremelyPoor | Critical | >180 | ≥801 | 8 小时值不定义此档；由有效 1 小时值 ≥0.405 决定 |

EEA 小数边界采用与现有 PM 相同的产品连续区间规则。HJ 输入先按 GB/T 8170 修约到整数，半值取偶；本表只实现**实时报 1 小时**，不代表中国日报的日最大 8 小时评级。EPA 两个输入分别是 8 小时平均和可选的 1 小时平均；1 小时值低于 0.125 ppm 不产生分指数，0.125–0.164、0.165–0.204、0.205–0.404、≥0.405 ppm 分别对应 Moderate、Poor、VeryPoor、ExtremelyPoor。若两种时段均产生等级，取较严重者；8 小时值超过 0.200 ppm 且没有可用 1 小时等级时返回 Unknown。EPA 值截断至小数点后三位。无效必需值返回 Unknown；EPA 可选 1 小时值缺失时在 C 中传入 `NAN`，Web 中可省略。

分别调用 `air_rate_o3_eea()`、`air_rate_o3_hj()`、`air_rate_o3_epa()`；对应 `air_level_o3_*()` 生成 Matter `LevelValue`。Matter 1.6 的 Ozone Concentration Measurement Cluster 为 `0x0415`，启用 `NumericMeasurement` 可报告 `MeasuredValue`；若报告用于分档的平均浓度，可启用 `AverageMeasurement` 并用 `AverageMeasuredValue`、`AverageMeasuredValueWindow` 标明值及窗口。启用 `LevelIndication` 可报告 `LevelValue`，本映射使用 Medium 和 Critical，故还需启用对应的 `MediumLevel`、`CriticalLevel` 特性。Matter 定义字段和等级名称，不规定本表的浓度阈值。室外设备若声明为 Air Quality Sensor (`0x002C`)，还须单独处理该设备类型必需的 Air Quality Cluster；本项目不以 O₃ 生成室外整体评级。

来源：[EEA European Air Quality Index](https://airindex.eea.europa.eu/AQI/)、[HJ 633—2026 表 3](https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/202602/W020260225366493492011.pdf)、[EPA AQI 技术文件表 6](https://document.airnow.gov/technical-assistance-document-for-the-reporting-of-daily-air-quailty.pdf)、[Matter 1.6 浓度测量数据模型](https://github.com/project-chip/connectedhomeip/blob/master/data_model/1.6/clusters/ConcentrationMeasurement.xml)。

### 4.2 室外 CO 单项评级

CO 使用中国 HJ 633—2026 实时报 **1 小时平均 mg/m³**，或美国 EPA AQI **8 小时平均 ppm**。调用方先计算对应平均值；本库只分档，不计算完整 AQI，也不将 CO 加入室内整体评级。

| Matter `AirQuality` | `LevelValue` | HJ 实时报 1 小时（mg/m³，修约后） | EPA 8 小时（ppm，截断后） |
| --- | --- | --- | --- |
| Good | Low | 0–5.0 | 0.0–4.4 |
| Fair | Low | 5.1–10.0 | 4.4–9.4 |
| Moderate | Medium | 10.1–35.0 | 9.5–12.4 |
| Poor | High | 35.1–60.0 | 12.5–15.4 |
| VeryPoor | High | 60.1–90.0 | 15.5–30.4 |
| ExtremelyPoor | Critical | ≥90.1 | ≥30.5 |

HJ 输入先修约至 0.1 mg/m³，半值取偶；EPA 输入先截断至 0.1 ppm。接口为 `air_rate_co_hj()`、`air_rate_co_epa()` 和对应的 `air_level_co_*()`；负数、NaN、无穷大返回 Unknown。Matter 1.6 的 Carbon Monoxide Concentration Measurement Cluster 为 `0x040C`，等级映射采用与 O₃ 相同的 `LevelIndication`、`MediumLevel`、`CriticalLevel` 特性规则。平均测量值可使用 `AverageMeasurement` 属性及其时间窗口。

EEA 欧洲空气质量指数不包含 CO；欧盟指令给出日最大 8 小时平均 10 mg/m³ 限值，但未定义六档。因此本项目不提供“EEA CO”档位；如选 EPA 分档，应明确标注标准名称。CO 的急性风险告警须由独立逻辑处理，不能仅依赖平均浓度评级。

来源：[HJ 633—2026 表 3](https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/202602/W020260225366493492011.pdf)、[EPA AQI 技术文件表 6](https://document.airnow.gov/technical-assistance-document-for-the-reporting-of-daily-air-quailty.pdf)、[EEA 指数说明](https://www.eea.europa.eu/en/about/contact-us/faqs/how-clean-is-the-air-i-am-breathing)、[欧盟环境空气质量指令](https://publications.europa.eu/resource/cellar/3e442e84-a6e2-11ef-85f0-01aa75ed71a1.0006.01/DOC_1)、[Matter 1.6 浓度测量数据模型](https://github.com/project-chip/connectedhomeip/blob/master/data_model/1.6/clusters/ConcentrationMeasurement.xml)。

### 4.3 室外 SO₂ 单项评级

SO₂ 按所选标准的时间窗口单独评级，不参与室内整体评级，也不生成室外整体评级。EEA 与 HJ 输入单位为 **μg/m³**，EPA 为 **ppb**。调用方负责计算平均值；本库只进行分档，不计算完整官方 AQI。

| 本项目等级 | EEA：1 小时 | HJ 实时报：1 小时 | HJ 日报：24 小时 | EPA：1 小时 / 24 小时 |
| --- | --- | --- | --- | --- |
| Good | 0–20 | 0–150 | 0–50 | 1 小时 0–35 |
| Fair | >20–40 | 151–500 | 51–150 | 1 小时 36–75 |
| Moderate | >40–125 | 501–650 | 151–475 | 1 小时 76–185 |
| Poor | >125–190 | ≥651 | 476–800 | 1 小时 186–304；或 1 小时 ≥305 且 24 小时 <305 |
| VeryPoor | >190–275 | 不产生 | 801–1600 | 24 小时 305–604 |
| ExtremelyPoor | >275 | 不产生 | ≥1601 | 24 小时 ≥605 |

EEA 与 HJ 浓度单位为 μg/m³，EPA 为 ppb。EEA 小数边界采用连续、上限包含的产品规则。HJ 输入先按 GB/T 8170 修约到整数，半值取偶；HJ 实时报的一小时 SO₂ 超过 800 μg/m³ 时分指数固定为 200，因此最高只到 Poor。EPA 输入先截断至整数 ppb；24 小时平均值达到 305 ppb 时决定高两档，低于该值时依据一小时浓度。为避免缺少历史数据时低估高档，`air_rate_so2_epa()` **要求同时传入两种时段值**，任一无效即返回 Unknown。用于官方日报时，一小时参数应为当日最大一小时浓度。

C 接口为 `air_rate_so2_eea()`、`air_rate_so2_hj_hourly()`、`air_rate_so2_hj_daily()`、`air_rate_so2_epa()`；Web 接口使用对应名称。Matter 1.6 的标准浓度测量 Cluster 列表中没有 SO₂，因此本项目不提供 SO₂ `LevelValue` 映射，也不将单项等级写成室外整体 `AirQuality`。

来源：[EEA European Air Quality Index](https://airindex.eea.europa.eu/AQI/index.html)、[HJ 633—2026 表 3](https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/202602/W020260225366493492011.pdf)、[EPA AQI 技术文件表 6 及 SO₂ 说明](https://document.airnow.gov/technical-assistance-document-for-the-reporting-of-daily-air-quailty.pdf)、[Matter 1.6 浓度测量数据模型](https://github.com/project-chip/connectedhomeip/blob/master/data_model/1.6/clusters/ConcentrationMeasurement.xml)。

### 4.4 室外紫外线指数（UVI）

独立模块 `uv_index_rating.h/.c` 接收已测量或预报的**全球太阳紫外线指数**（无量纲），返回 WHO 的五档紫外线暴露等级。UVI 表示具有致红斑效应的太阳紫外线强度，不能从照度 lux 或未加权紫外辐照度直接换算。本库不计算光谱加权、平均值或日最大值。

| 报告的整数 UVI | 等级 | C 枚举 |
| --- | --- | --- |
| 0–2 | 低 | `UV_INDEX_LOW` |
| 3–5 | 中 | `UV_INDEX_MODERATE` |
| 6–7 | 高 | `UV_INDEX_HIGH` |
| 8–10 | 很高 | `UV_INDEX_VERY_HIGH` |
| ≥11 | 极高 | `UV_INDEX_EXTREME` |

WHO 建议报告时将 UVI 四舍五入为整数；本函数直接接收非负小数，在 2.5、5.5、7.5、10.5 处分档，恰好半整数时向上归档（产品约定）。例如 2.49 为低，2.50 为中；无效值返回 `UV_INDEX_UNKNOWN`。若输入已是整数，则按表直接评级。WHO 建议预报或报告至少给出**日最大 UVI**，日最大值应采用 30 分钟平均；连续观测显示短时变化可用 5–10 分钟平均。调用方负责标明输入是当前值、日最大观测值还是预报值，不能把当前值称为当日最大值。此等级不参与空气质量、照度或室外综合评级，也不映射 Matter 空气质量等级。

```c
uv_index_rating_t level = uv_index_rate(7.5); /* UV_INDEX_VERY_HIGH */
```

来源：[WHO《全球太阳紫外线指数：实用指南》，第 6 页](https://iris.who.int/bitstream/handle/10665/42459/9241590076.pdf#page=6)、[WHO 紫外线指数说明](https://www.who.int/news-room/questions-and-answers/item/radiation-the-ultraviolet-%28uv%29-index/)。

### 4.5 外部空气质量指数：AQI

`outdoor_index_rating.h/.c` 只接收外部按中国 HJ 633—2026 或美国 EPA AQI 发布的整数指数，不从设备污染物浓度重新计算综合指数。调用方负责确认来源、地点、更新时间和时段，并区分当前值、日报与预报。

| AQI 数值 | HJ 633—2026 | US EPA AQI（2026 指南） |
|---|---|---|
| 0–50 | 优 | Good |
| 51–100 | 良 | Moderate |
| 101–150 | 轻度污染 | Unhealthy for Sensitive Groups |
| 151–200 | 中度污染 | Unhealthy |
| 201–300 | 重度污染 | Very Unhealthy |
| 301–500 | 严重污染 | Hazardous |

接口不设默认体系。输入范围为整数 0–500，返回 `OUTDOOR_INDEX_UNKNOWN` 或 `OUTDOOR_INDEX_GRADE_1` 至 `GRADE_6`。小数、负数、NaN、无穷大、超范围和非法体系返回未知，不自动修约或封顶。“Beyond AQI”等非数值状态由上层单独展示。

```c
#include "outdoor_index_rating.h"
#include "environment_text.h"

outdoor_index_grade_t grade = outdoor_index_rate(OUTDOOR_INDEX_EPA_AQI_2026, 150);
const char *label = env_text_get_rating("zh-Hans", "aqi_epa", grade, "label");
```

中国和美国分别使用文案 ID `aqi_hj`、`aqi_epa`，同档序号不表示相同浓度。该模块不返回 Matter `AirQuality` 或 `LevelValue`，也不参与室内整体评级。两套标准共用 [AQI 图标](assets/icons/custom/aqi.svg)和清风青识别色 `#0F766E`。等级状态色使用 `env_color_index()` 按体系查询，见 [环境指标颜色说明](docs/COLOR_STANDARD.md)。

来源：[HJ 633—2026](https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/202602/t20260225_1144441.shtml)、[EPA AQI 技术指南](https://document.airnow.gov/technical-assistance-document-for-the-reporting-of-daily-air-quailty.pdf)。

### 4.6 室外 NO₂ 单项评级

`air_rate_no2_eea()`、`air_rate_no2_hj_hourly()`、`air_rate_no2_hj_daily()`、`air_rate_no2_epa()` 返回独立单项六档，不加入室内整体评级，不重新计算外部 AQI，也不提供 Matter LevelValue 映射。

| 单项等级 | EEA · 1 小时 μg/m³ | HJ 633—2026 · 1 小时 μg/m³ | HJ 633—2026 · 24 小时 μg/m³ | EPA · 1 小时 ppb |
|---|---|---|---|---|
| Good | 0–10 | 0–100 | 0–40 | 0–53 |
| Fair | >10–25 | 101–200 | 41–80 | 54–100 |
| Moderate | >25–60 | 201–700 | 81–180 | 101–360 |
| Poor | >60–100 | 701–1200 | 181–280 | 361–649 |
| VeryPoor | >100–150 | 1201–2340 | 281–565 | 650–1249 |
| ExtremelyPoor | >150 | ≥2341 | ≥566 | ≥1250 |

调用方负责平均时间。EEA 连续比较、上限包含；HJ 先修约为整数，恰好半整数按偶数修约，例如日平均 565.5 修约为 566，进入最后一档；EPA 截断为整数 ppb，日报使用当日最大一小时浓度。负值、NaN、无穷大返回 Unknown。不要将 μg/m³ 与 ppb 混用，库不进行单位换算。

Web 使用 `rating.air.no2Eea()`、`no2HjHourly()`、`no2HjDaily()`、`no2Epa()`，规则与 C 相同。六语言文案 ID 为 `no2`，评级映射沿用单项六档，状态色可复用污染物六档色表。

来源：[EEA 指数](https://airindex.eea.europa.eu/AQI/)、[HJ 633—2026 表 3](https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/202602/W020260225366493492011.pdf)、[EPA AQI 分界](https://aqs.epa.gov/aqsweb/documents/codetables/aqi_breakpoints.html)。

### 4.7 室外气温

将当前室外实测气温按摄氏度直接分为 12 档。各地、各季节使用相同的[气温分档表和参考来源](docs/rating.md#47-室外气温)。读数保留小数，恰好达到分界时进入较暖一档。例如 9.9°C 为偏冷，10°C 为凉爽。分档只描述空气温度，不计算体感或发布预警。

```c
#include "outdoor_temperature_rating.h"
outdoor_temperature_rating_t grade = outdoor_temperature_rate(22.5); /* OUTDOOR_TEMP_WARM */
```

Web 调用 `rating.outdoorTemperature.rate(22.5)`，返回 `"warm"`。调用方负责校验传感器量程和缺测标记，缺测可传 `NaN`。文案 ID 为 `outdoor_temperature`，图标和识别色与室内温度共用，分档色使用 `env_color_outdoor_temperature()` 或 `rating.colors.outdoorTemperature()`。

### 4.8 室外相对湿度

参考日本气象厅（JMA）[气象预报用语——气温、湿度](https://www.jma.go.jp/jma/kishou/know/yougo_hp/kion.html)对干燥和潮湿空气的描述，按当前相对湿度直接分档。低于 50% 为干燥，50% 至不足 80% 为适中，80% 至 100% 为潮湿。中间档由项目补充，仅描述干湿程度。

C 调用 `outdoor_humidity_rate(65.0)`，返回 `OUTDOOR_HUMIDITY_MODERATE`。Web 调用 `rating.outdoorHumidity.rate(65)`，返回 `"moderate"`。传入百分数，保留小数。文案 ID 为 `outdoor_humidity`，图标和识别色与室内相对湿度共用，分档色独立。详见[室外相对湿度分档表](docs/rating.md#48-室外相对湿度)。

### 4.9 室外 PM2.5、PM10

室内外共用[三套六档分级](docs/rating.md#21-pm25pm10)，默认 EEA。分别保存室内外读数和分钟历史。室外数据只用于单项评级，不传入 `air_rate_all()` 或 `rating.air.overall()`。当地 AQI 使用单独发布的指数。

| 输入 | C | Web |
| --- | --- | --- |
| 当前浓度或已算好的时段浓度 | `air_rate_pm25`、`air_rate_pm10` | `rating.air.pm25`、`rating.air.pm10` |
| 分钟历史 | `air_rate_pm25_period`、`air_rate_pm10_period` | `rating.period.pm25`、`rating.period.pm10` |

界面用 `outdoor_pm25`、`outdoor_pm10` 读取室外说明和分档建议。图标、识别色和等级色与对应的室内颗粒物共用，C 端使用 `ENV_PARAM_PM25` 和 `ENV_PARAM_PM10`。

### 4.10 气压趋势

室外气压与室内共用[气压趋势](#17-气压趋势)规则。

## 5. 代码引用的标准与指南

下表列出代码计算、分级和枚举映射所参考的标准、指南及气象资料。部分中英文标题为便于查阅所作的译名。

| 编号或机构 | 中文名称 | English name |
| --- | --- | --- |
| [Sensirion](https://sensirion.com/media/documents/ACD82D45/6294DFC0/Info_Note_Integration_VOC_NOx_Sensor.pdf) | 如何将 VOC 或 NOₓ 传感器集成到空气净化器中？ | *How can I integrate Sensirion’s VOC and/or NOₓ sensors into my air purifier?* |
| Matter 1.6 | Matter 1.6 应用集群规范 | *Matter Application Cluster Specification, Version 1.6* |
| HJ 633—2026 | 环境空气质量指数（AQI）技术规定 | *Technical specifications on ambient air quality index* |
| U.S. EPA | 每日空气质量报告技术援助文件——空气质量指数（AQI） | *Technical Assistance Document for the Reporting of Daily Air Quality – the Air Quality Index (AQI)* |
| EEA | 欧洲空气质量指数 | *European Air Quality Index* |
| WHO 等，2002 | 全球太阳紫外线指数：实用指南 | *Global Solar UV Index: A Practical Guide* |
| UBA 2008 | 室内空气中二氧化碳的健康评价 | *Health evaluation of carbon dioxide in indoor air* |
| WHO 2010 | WHO 室内空气质量指南：特定污染物 | *WHO guidelines for indoor air quality: selected pollutants* |
| GB/T 18883—2022 | 室内空气质量标准 | *Standards for indoor air quality* |
| California OEHHA | 急性、8 小时和慢性参考暴露水平汇总 | *Acute, 8-hour and Chronic Reference Exposure Level (REL) Summary* |
| ISO 7730:2025 | 热环境的人类工效学——使用 PMV、PPD 指数和局部热舒适准则对热舒适进行分析测定与解释 | *Ergonomics of the thermal environment — Analytical determination and interpretation of thermal comfort using calculation of the PMV and PPD indices and local thermal comfort criteria* |
| ANSI/ASHRAE 55-2017 Addendum d | 人员占用建筑空间的热环境条件——增补件 d | *Thermal Environmental Conditions for Human Occupancy — Addendum d* |
| U.S. EPA | 家庭霉菌与潮湿简明指南 | *A Brief Guide to Mold, Moisture and Your Home* |
| UBA | 住宅通风与湿度指南 | *Residential ventilation and humidity guidance* |
| WHO 1999 | 社区噪声指南 | *Guidelines for Community Noise* |
| ANSI/IES/ALA RP-11-26 | 室内和室外住宅环境照明推荐实践 | *Recommended Practice: Lighting for Interior and Exterior Residential Environments* |
| CMA | [寒冷程度等级表](https://news.weather.com.cn/2016/01/2446095.shtml) | *Cold severity scale* |
| CMA | [气象灾害预警信号发布与传播管理办法](https://www.cma.gov.cn/zfxxgk/gknr/flfgbz/gz/202005/P020220628619411458474.pdf#page=21) | *Rules for issuing and communicating weather hazard warnings* |
| JMA | [天气分布预报](https://www.jma.go.jp/jma/kishou/know/kurashi/bunpu.html) | *Weather distribution forecasts* |
| JMA | [气象预报用语——气温、湿度](https://www.jma.go.jp/jma/kishou/know/yougo_hp/kion.html) | *Forecast terms for temperature and humidity* |
| Met Office | [气象站报告中的气压变化趋势](https://www.metoffice.gov.uk/binaries/content/assets/metofficegovuk/pdf/research/library-and-archive/library/publications/factsheets/factsheet_8_shipping_forecast_2025.pdf#page=23) | *Pressure tendency in station reports* |
