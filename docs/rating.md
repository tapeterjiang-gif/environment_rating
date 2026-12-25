# 环境评级标准

本文汇总当前项目已实现的基础环境、空气质量、声光和室外环境规则，与 [README.md](../README.md) 及代码一致。PM 和甲醛支持用分钟历史计算时段评级。其他指标由调用方按规定时段提供有效结果。评级不等同于正式达标判定。

实时读数的颜色按当前值分档。标准要求时段平均值时，另行计算并标明时段，详见[环境指标颜色说明](COLOR_STANDARD.md#6-组合展示示例)。

## 环境参数图标

Apple 平台使用 SF Symbols；Android、Web、Linux 和设备屏幕使用 Material Symbols Rounded。图标与参数名称、数值或单位同时显示，只表示参数类型，不表示当前评级。

| 类别 | 环境参数 | Material 图标预览 | Apple · SF Symbols | Android 与其他平台 · Material Symbols Rounded |
| --- | --- | --- | --- | --- |
| 基础环境 | 温度 | ![温度](../assets/icons/material/device_thermostat.svg) | `thermometer.medium` | `device_thermostat` |
| 基础环境 | 相对湿度 | ![相对湿度](../assets/icons/material/humidity_percentage.svg) | `humidity.fill` | `humidity_percentage` |
| 基础环境 | 气压 | ![气压](../assets/icons/custom/pressure.svg) | 自定义 SVG | 自定义 SVG |
| 空气质量 | CO₂ | ![CO₂](../assets/icons/material/air.svg) | `wind` | `air` |
| 空气质量 | PM2.5 | ![PM2.5](../assets/icons/material/blur_on.svg) | `aqi.medium` | `blur_on` |
| 空气质量 | PM10 | ![PM10](../assets/icons/material/blur_on.svg) | `aqi.medium` | `blur_on` |
| 空气质量 | 甲醛 HCHO | ![甲醛](../assets/icons/material/science.svg) | `flask` | `science` |
| 空气质量 | VOC 指数 | ![VOC 指数](../assets/icons/material/speed.svg) | `speedometer` | `speed` |
| 声光环境 | 噪声 | ![噪声](../assets/icons/material/graphic_eq.svg) | `waveform` | `graphic_eq` |
| 声光环境 | 光照 / 照度 | ![照度](../assets/icons/material/light_mode.svg) | `sun.max` | `light_mode` |
| 室外环境 | 臭氧 O₃ | ![臭氧](../assets/icons/custom/o3.svg) | `sun.haze.fill` | `dehaze` |
| 室外环境 | 一氧化碳 CO | ![一氧化碳](../assets/icons/custom/co.svg) | `smoke.fill` | `detector_smoke` |
| 室外环境 | 二氧化硫 SO₂ | ![二氧化硫](../assets/icons/custom/so2.svg) | `cloud.fog.fill` | `foggy` |
| 室外环境 | 二氧化氮 NO₂ | ![二氧化氮](../assets/icons/custom/no2.svg) | `car.side.fill` | `directions_car` |
| 室外环境 | 紫外线指数 | ![紫外线指数](../assets/icons/custom/uv-index.svg) | `sun.max.fill` | `flare` |

## 1. 基础环境

热舒适度模块分别输出 PMV、PPD、冷热提示和湿度提示，不生成综合等级，也不写入 Matter `AirQuality`。PMV/PPD 参考 ISO 7730:2025，冷热名称采用 ASHRAE 七点热感觉标尺；连续区间为产品规则。

### 1.1 PMV 冷热提示

接口为 `thermal_pmv()`、`thermal_ppd()` 和 `thermal_rate()`。PMV 为负表示偏冷，为正表示偏热；PPD 根据 PMV 连续计算，不单独分档。

| 有效 PMV 区间 | 冷热提示 | 返回枚举 |
| --- | --- | --- |
| −3 ≤ PMV < −2.5 | 冷 | `THERMAL_COLD` |
| −2.5 ≤ PMV < −1.5 | 凉 | `THERMAL_COOL` |
| −1.5 ≤ PMV < −0.5 | 稍凉 | `THERMAL_SLIGHTLY_COOL` |
| −0.5 ≤ PMV ≤ +0.5 | 中性 | `THERMAL_NEUTRAL` |
| +0.5 < PMV ≤ +1.5 | 稍暖 | `THERMAL_SLIGHTLY_WARM` |
| +1.5 < PMV ≤ +2.5 | 暖 | `THERMAL_WARM` |
| +2.5 < PMV ≤ +3 | 热 | `THERMAL_HOT` |
| 无效或超出 −3～+3 | 未知 | `THERMAL_UNKNOWN` |

PMV 为 0 时 PPD 为 5%；PMV 为 ±0.5、±1、±2、±3 时，PPD 分别约为 10.2%、26.1%、76.8%、99.1%。`thermal_pmv()` 将超出 ASHRAE 七点标尺的有限计算结果饱和到 −3 或 +3；直接传给 `thermal_ppd()` 或 `thermal_rate()` 的值须在 −3～+3。没有实际人员信息时，产品建议使用 `met=1.1`、`clo=0.7` 作全年估计；实际值已知时应由调用方传入。

### 1.2 湿度提示

接口为 `thermal_rate_humidity()`，输入单位为 **%RH**。EPA 和 UBA 是可选择的独立依据；默认建议使用 UBA 的全年 40%～60% 范围。

| 依据 | 偏干 `DRY` | 适宜 `SUITABLE` | 略湿 `SLIGHTLY_HUMID` | 偏湿 `HUMID` |
| --- | --- | --- | --- | --- |
| EPA | RH < 30 | 30 ≤ RH ≤ 50 | 50 < RH < 60 | RH ≥ 60 |
| UBA（默认） | RH < 40 | 40 ≤ RH ≤ 60 | 不使用 | RH > 60 |

仅接受有限的 0～100%RH；无效湿度或非法依据返回 `THERMAL_HUMIDITY_UNKNOWN`。产品全年室内目标为温度 20～26°C、相对湿度 40%～60%，但温度冷热提示仍由 PMV 决定，不按空气温度单独分档。

来源：[ISO 7730:2025](https://www.iso.org/standard/85803.html)、[ASHRAE 七点热感觉标尺](https://www.ashrae.org/file%20library/technical%20resources/standards%20and%20guidelines/standards%20addenda/55_2017_d_20200731.pdf#page=17)、[EPA 湿度指南](https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home)、[UBA 湿度指南](https://www.umweltbundesamt.de/en/node/3086)。

### 1.3 气压趋势

室内外共用同一套气压趋势规则。气压不参与 PMV、PPD 或空气质量计算。

ΔP = 当前气压 − 3 小时前的气压。同地点、同海拔、同口径比较，先求差，再四舍五入至 0.1 hPa，恰好居中时向远离零的方向取整。

| 变化量 ΔP（hPa） | 趋势 | C 枚举 |
| --- | --- | --- |
| ≥ +3.6 | 快速上升 | `OUTDOOR_PRESSURE_RISING_QUICKLY` |
| +0.1 至 +3.5 | 上升 | `OUTDOOR_PRESSURE_RISING` |
| 0.0 | 平稳 | `OUTDOOR_PRESSURE_STEADY` |
| −3.5 至 −0.1 | 下降 | `OUTDOOR_PRESSURE_FALLING` |
| ≤ −3.6 | 快速下降 | `OUTDOOR_PRESSURE_FALLING_QUICKLY` |
| 任一读数缺失、非有限或不大于零 | 未知 | `OUTDOOR_PRESSURE_UNKNOWN` |

[英国气象局航运预报资料，第 23 页](https://www.metoffice.gov.uk/binaries/content/assets/metofficegovuk/pdf/research/library-and-archive/library/publications/factsheets/factsheet_8_shipping_forecast_2025.pdf#page=23)将 0.1–1.5、1.6–3.5、3.6–6.0 hPa 分别描述为缓慢、一般、快速变化。项目合并前两档，将快速档延伸到 6.0 hPa 以上，并将舍入后零变化定义为平稳。不能从两个端点推断中间走势，也不按绝对气压评价好坏。

## 2. 空气质量

`AirQuality` 列为 `air_rate_*()` 返回的单项评级，参与整体最差等级计算；`LevelValue` 列为 `air_level_*()` 返回的单项浓度等级。两者的转换属于产品规则，不是 Matter 官方浓度阈值。

### 时段评级

实时数字和颜色只反映当前读数。详情页把过去的平均值、时段和对应等级放在一起。

| 指标 | 时段 | 显示规则 |
| --- | --- | --- |
| PM2.5、PM10 · EEA | 上一小时 | 整点更新。昨日平均仅作产品参考 |
| PM2.5、PM10 · HJ | 上一小时、昨日 | 整点更新小时值，午夜后显示上一自然日 |
| PM2.5、PM10 · EPA | NowCast、昨日 | 每小时更新 NowCast，午夜后显示上一自然日。单小时均值仅作参考 |
| 甲醛 · WHO | 最近 30 分钟 | 连续测满后每分钟更新 |
| 甲醛 · GB/T、OEHHA | 最近 60 分钟 | 连续测满后每分钟更新 |

**分钟数据的有效性**

- PM 每小时至少需要 45 个有效分钟。日均值对有效小时均值等权平均，HJ 至少需要 20 个有效小时，EPA 和 EEA 日均参考采用 18 个小时。先算平均，再按对应标准修约或截断。以上为设备采用的覆盖规则，参考 [GB 3095—2026 表 4](https://www.mee.gov.cn/xxgk2018/xxgk/xxgk01/202602/W020260224700452407278.pdf#page=9) 和 [EPA 颗粒物数据处理规则](https://www.epa.gov/system/files/documents/2024-04/2024-pm-naaqs-fr-published.pdf#page=180)，不替代监管数据审核。
- [EPA NowCast](https://document.airnow.gov/technical-assistance-document-for-the-reporting-of-daily-air-quailty.pdf) 取最近 12 个已结束的小时，最近 3 小时至少 2 个有效。权重因子为 `max(0.5, 最小值 / 最大值)`，全零时结果为零。最近的小时权重为 1，往前每小时乘一次因子。缺测小时不计入分子和分母，仍保留时间间隔。
- 甲醛按产品规则要求窗口内每分钟都有效，遇到缺测需等到该分钟移出窗口。各指标独立判断。数据不足时显示“数据积累中”，不沿用上一次等级，也不以当前读数填补。

### 2.1 PM2.5、PM10

浓度单位：**μg/m³**。PM2.5、PM10 分别评级，共用所选 PM 标准。

| 标准 | 接口枚举 | 原标准时间口径 | 本项目数值处理 |
| --- | --- | --- | --- |
| EEA European Air Quality Index（默认） | `AIR_PM_EEA_AQI_2024` | 小时浓度 | 保留小数，采用产品连续区间 |
| HJ 633—2026 | `AIR_PM_HJ_633_2026` | 日报为自然日均值，实时报告为当前 1 小时均值 | 两项均修约到整数，半值取偶 |
| EPA AQI（May 2026） | `AIR_PM_EPA_AQI_2026` | 日 AQI 为 24 小时均值，当前指数使用 PM NowCast | PM2.5 截断至一位小数，PM10 截断至整数 |

#### 三种标准分档对照

EEA 列的 C 为按 EEA 时间口径计算的有效浓度；HJ 列为相应平均浓度修约后的整数；EPA 列为相应统计结果截断后的浓度。所有浓度单位均为 μg/m³。

##### PM2.5

| AirQuality | LevelValue | EEA（默认） | HJ 633—2026 | EPA AQI |
| --- | --- | --- | --- | --- |
| Good（1） | Low（1） | 0 ≤ C ≤ 5 | 0–35 | 0.0–9.0 |
| Fair（2） | Low（1） | 5 < C ≤ 15 | 36–60 | 9.1–35.4 |
| Moderate（3） | Medium（2） | 15 < C ≤ 50 | 61–115 | 35.5–55.4 |
| Poor（4） | High（3） | 50 < C ≤ 90 | 116–150 | 55.5–125.4 |
| VeryPoor（5） | High（3） | 90 < C ≤ 140 | 151–250 | 125.5–225.4 |
| ExtremelyPoor（6） | Critical（4） | C > 140 | ≥251 | ≥225.5 |

##### PM10

| AirQuality | LevelValue | EEA（默认） | HJ 633—2026 | EPA AQI |
| --- | --- | --- | --- | --- |
| Good（1） | Low（1） | 0 ≤ C ≤ 15 | 0–50 | 0–54 |
| Fair（2） | Low（1） | 15 < C ≤ 45 | 51–120 | 55–154 |
| Moderate（3） | Medium（2） | 45 < C ≤ 120 | 121–250 | 155–254 |
| Poor（4） | High（3） | 120 < C ≤ 195 | 251–350 | 255–354 |
| VeryPoor（5） | High（3） | 195 < C ≤ 270 | 351–420 | 355–424 |
| ExtremelyPoor（6） | Critical（4） | C > 270 | ≥421 | ≥425 |

#### 标准说明

- **EEA**：枚举中的 2024 对应方法报告 ETC HE 2024/17；分档沿用项目于 2026-09-12 核对的版本。小数连续区间是产品规则。
- **HJ 633—2026**：半值取偶，例如 PM2.5 的 35.5 修约为 36，60.5 修约为 60。原类别依次为优、良、轻度污染、中度污染、重度污染、严重污染。
- **EPA AQI**：例如 PM2.5 的 9.09 截断为 9.0。原类别依次为 Good、Moderate、Unhealthy for Sensitive Groups、Unhealthy、Very Unhealthy、Hazardous；其中 EPA Moderate 对应表中的 AirQuality Fair。

来源：[EEA 指数](https://airindex.eea.europa.eu/AQI/)、[EEA 方法报告](https://www.eionet.europa.eu/etcs/etc-he/products/etc-he-products/etc-he-reports/etc-he-report-2024-17-eeas-revision-of-the-european-air-quality-index-bands)、[HJ 633—2026](https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/202602/W020260225366493492011.pdf)、[EPA AQI 技术文档](https://document.airnow.gov/technical-assistance-document-for-the-reporting-of-daily-air-quailty.pdf)。

### 2.2 CO₂

浓度单位：**ppm**。统一参考德国 UBA 2008 室内 CO₂ 卫生指导值，作为通风提示；无需选择标准参数。

| AirQuality | LevelValue | 有效浓度 C | 评级 | 通风建议 |
| --- | --- | --- | --- | --- |
| Good（1） | Low（1） | 0 ≤ C < 1000 | 好 | 保持当前通风习惯 |
| Moderate（3） | Medium（2） | 1000 ≤ C ≤ 2000 | 中等 | 建议适当增加通风 |
| Poor（4） | High（3） | C > 2000 | 差 | 建议尽快加强通风 |

CO₂ 只有三个有效档位，不输出 Critical；1000、2000 均归入 Medium。接口为 `air_rate_co2()` 和 `air_level_co2()`。

来源：[UBA 2008，§6.2、表 4](https://www.umweltbundesamt.de/system/files/medien/pdfs/kohlendioxid_2008.pdf)。

### 2.3 HCHO（甲醛）

评级输入单位：**mg/m³**。默认并推荐 WHO 2010；甲醛标准独立于 PM 标准。SFA40 的 Matter 上报可用 ppb，传入评级函数前须按 [README 的单位转换说明](../README.md#27-matter-接入-guide)换算。

| 标准 | 接口枚举 | 参考浓度 L（mg/m³） | 原标准时间口径 |
| --- | --- | --- | --- |
| WHO 2010（默认） | `AIR_HCHO_WHO_2010` | 0.100 | 30 分钟平均 |
| GB/T 18883—2022 | `AIR_HCHO_GBT_18883_2022` | 0.080 | 1 小时平均 |
| 加州 OEHHA 2008 | `AIR_HCHO_OEHHA_2008` | 0.055 | 1 小时平均（Acute REL） |

各标准提供参考浓度，未规定以下六档。项目采用 0.25L、0.5L、L、2L、5L 作为产品分界，再转换为四档 LevelValue。C 为按所选标准时间口径计算的有效平均浓度。

| AirQuality | LevelValue | WHO 2010（默认） | GB/T 18883—2022 | OEHHA 2008 |
| --- | --- | --- | --- | --- |
| Good（1） | Low（1） | 0 ≤ C ≤ 0.025 | 0 ≤ C ≤ 0.020 | 0 ≤ C ≤ 0.01375 |
| Fair（2） | Low（1） | 0.025 < C ≤ 0.050 | 0.020 < C ≤ 0.040 | 0.01375 < C ≤ 0.0275 |
| Moderate（3） | Medium（2） | 0.050 < C ≤ 0.100 | 0.040 < C ≤ 0.080 | 0.0275 < C ≤ 0.055 |
| Poor（4） | High（3） | 0.100 < C ≤ 0.200 | 0.080 < C ≤ 0.160 | 0.055 < C ≤ 0.110 |
| VeryPoor（5） | High（3） | 0.200 < C ≤ 0.500 | 0.160 < C ≤ 0.400 | 0.110 < C ≤ 0.275 |
| ExtremelyPoor（6） | Critical（4） | C > 0.500 | C > 0.400 | C > 0.275 |

接口为 `air_rate_hcho()` 和 `air_level_hcho()`。OEHHA 为加州参考暴露水平，并非美国联邦标准。

来源：[WHO 2010](https://www.ncbi.nlm.nih.gov/books/NBK138711/)、[GB/T 18883—2022](https://www.ndcpa.gov.cn/doc/ucap/1625444428300685312/document/20230607/ZgwODgwF.pdf)、[OEHHA 甲醛参考值](https://oehha.ca.gov/chemicals/formaldehyde)、[OEHHA 平均时间说明](https://oehha.ca.gov/air/general-info/oehha-acute-8-hour-and-chronic-reference-exposure-level-rel-summary)。

### 2.4 VOC 指数

青萍参考 [Sensirion 技术资料](https://sensirion.com/media/documents/ACD82D45/6294DFC0/Info_Note_Integration_VOC_NOx_Sensor.pdf)分档，重叠端点归入较低档。输入为默认算法输出的无量纲整数，100 代表近期典型水平。该相对指数独立展示，不参与整体评级，不用于判断浓度是否达标。

| VOC 指数 | `air_rate_voc()` | 显示 | `air_level_voc()` 产品映射 |
| --- | --- | --- | --- |
| 1–150 | AIR_VOC_NORMAL | 正常 | Low |
| 151–250 | AIR_VOC_ELEVATED | 偏高 | Medium |
| 251–400 | AIR_VOC_HIGH | 高 | High |
| 401–500 | AIR_VOC_VERY_HIGH | 很高 | Critical |
| 初始化或越界 | AIR_VOC_UNKNOWN | 未知 | Unknown |

### 2.5 浓度通用规则

| 情况 | 处理 |
| --- | --- |
| 负值、NaN、无穷大或非法标准 | 对应单项 AirQuality、LevelValue 均返回 Unknown（0） |
| 参数缺失、未就绪或不可信 | 上层清除对应有效位，不参与整体评级 |
| 整体评级 | `air_rate_all()` 取可评价项中最差的 AirQuality；全部不可用返回 Unknown |
| 整体接口标准非法或有效位图含未定义位 | 整体返回 Unknown，即使对应参数未参与评价 |

零浓度是有效值，不能代替缺失状态。Matter 等级枚举定义见 [AirQuality](https://github.com/project-chip/connectedhomeip/blob/master/data_model/1.6/clusters/AirQuality.xml) 和 [LevelValue](https://github.com/project-chip/connectedhomeip/blob/master/data_model/1.6/clusters/ConcentrationMeasurement.xml)。

## 3. 声光

噪声和照度分别评价，不生成声光综合等级，也不写入 Matter `AirQuality`。

### 3.1 噪声提示

接口为 `noise_rate()`，输入为经过校准的当前 A 计权 Fast 声级，单位为 **dB(A)**。表中阈值借用 WHO 1999 的长期 LAeq 场景参考值；本项目不计算 LAeq 或 LAmax，四档和 10 dB 间隔属于产品规则。

| 产品提示 | 住宅日间及晚间 `NOISE_HOME` | 睡眠 `NOISE_SLEEP` | 返回枚举 |
| --- | --- | --- | --- |
| 安静 | L ≤ 35 | L ≤ 30 | `NOISE_QUIET` |
| 偏吵 | 35 < L ≤ 45 | 30 < L ≤ 40 | `NOISE_NOTICEABLE` |
| 嘈杂 | 45 < L ≤ 55 | 40 < L ≤ 50 | `NOISE_LOUD` |
| 很吵 | L > 55 | L > 50 | `NOISE_VERY_LOUD` |
| 无效 | 非法场景、非有限值或超出 −200～200 | 同左 | `NOISE_UNKNOWN` |

### 3.2 照度提示

接口为 `illuminance_rate()`，输入单位为 **lx**。参考 ANSI/IES/ALA RP-11-26 的住宅任务照度层级；标准本身按具体房间、活动和任务面给出维持照度目标，不定义以下连续评级。项目以 5、10、20、30、50 fc 为分界，并按 `1 fc = 10.763910416709722 lx` 精确换算。

| 瞬时照度 E | 场景提示 | 返回枚举 | 分界依据 |
| --- | --- | --- | --- |
| 0 ≤ E < 53.819552… lx | 低照环境 | `ILLUMINANCE_LOW_LIGHT` | 低于 5 fc |
| 53.819552… ≤ E < 107.639104… lx | 氛围照明 | `ILLUMINANCE_AMBIENT` | 5～<10 fc |
| 107.639104… ≤ E < 215.278208… lx | 日常活动 | `ILLUMINANCE_DAILY_ACTIVITY` | 10～<20 fc |
| 215.278208… ≤ E < 322.917313… lx | 阅读学习 | `ILLUMINANCE_READING` | 20～<30 fc |
| 322.917313… ≤ E < 538.195521… lx | 专注活动 | `ILLUMINANCE_FOCUSED_ACTIVITY` | 30～<50 fc |
| E ≥ 538.195521… lx（有限值） | 精细作业 | `ILLUMINANCE_DETAIL_WORK` | 50 fc 及以上 |
| E < 0、NaN 或无穷大 | 未知 | `ILLUMINANCE_UNKNOWN` | 无效输入 |

界面可将边界显示为 54、108、215、323、538 lx；算法不提前修约。边界归入较高档，零值有效。结果表示当前照度大致能够支持的活动层级，不表示越亮越好。

RP-11-26 的目标值针对指定任务面和测量方向。设备的墙面单点瞬时读数只能作为场景提示，不能证明整个区域符合标准，也不评价眩光、均匀度或昼夜节律影响。

来源：[ANSI/IES/ALA RP-11-26 官方说明](https://store.ies.org/product/recommended-practice-lighting-for-interior-and-exterior-residential-environments/?v=eb65bcceaa5f)、[IES Illuminance Selector 使用说明](https://ies.org/standards/lighting-library/illuminance-selector-faqs/)。

## 4. 室外环境

室外气温、相对湿度、PM2.5、PM10、O₃、CO、SO₂、NO₂ 和紫外线指数分别评级，不合并成整体等级；外部中国或美国 AQI 单独接入，见 4.5。

### 4.1 室外 O₃ 单项评级

O₃ 不参与室内整体评级；室外也不生成整体评级。EEA 与 HJ 实时报使用 **1 小时平均 μg/m³**；EPA 使用 **8 小时平均 ppm**，可结合有效的 **1 小时平均 ppm**。对应接口为 `air_rate_o3_eea()`、`air_rate_o3_hj()`、`air_rate_o3_epa()` 和同名的 `air_level_o3_*()`。

| AirQuality | LevelValue | EEA 1 小时（μg/m³） | HJ 633—2026 实时报 1 小时（μg/m³，修约后） | EPA 8 小时（ppm，截断后） |
| --- | --- | --- | --- | --- |
| Good | Low | 0–60 | 0–160 | 0.000–0.054 |
| Fair | Low | >60–100 | 161–200 | 0.055–0.070 |
| Moderate | Medium | >100–120 | 201–300 | 0.071–0.085 |
| Poor | High | >120–160 | 301–400 | 0.086–0.105 |
| VeryPoor | High | >160–180 | 401–800 | 0.106–0.200 |
| ExtremelyPoor | Critical | >180 | ≥801 | 8 小时值不定义；1 小时 ≥0.405 ppm |

EPA 的 1 小时 0.125–0.164、0.165–0.204、0.205–0.404 ppm 分别对应 Moderate、Poor、VeryPoor；低于 0.125 ppm 不产生该时段的等级。缺失的可选 1 小时值传 `NAN`。EPA 8 小时值超过 0.200 ppm 且无有效 1 小时等级时返回 Unknown。EEA 小数连续区间是产品规则；HJ 修约到整数、半值取偶。中国日报使用另一套 8 小时口径，本版未实现。详见 [README](../README.md#41-室外-o₃-单项评级)。

来源：[EEA 指数](https://airindex.eea.europa.eu/AQI/)、[HJ 633—2026](https://www.mee.gov.cn/ywgz/fgbz/bz/bzwb/jcffbz/202602/W020260225366493492011.pdf)、[EPA AQI 表 6](https://document.airnow.gov/technical-assistance-document-for-the-reporting-of-daily-air-quailty.pdf)。

### 4.2 室外 CO 单项评级

CO 不参与室内整体评级，室外也不生成整体评级。中国 HJ 633—2026 实时报使用 **1 小时平均 mg/m³**；美国 EPA AQI 使用 **8 小时平均 ppm**。

| AirQuality | LevelValue | HJ 1 小时（mg/m³，修约后） | EPA 8 小时（ppm，截断后） |
| --- | --- | --- | --- |
| Good | Low | 0–5.0 | 0.0–4.4 |
| Fair | Low | 5.1–10.0 | 4.4–9.4 |
| Moderate | Medium | 10.1–35.0 | 9.5–12.4 |
| Poor | High | 35.1–60.0 | 12.5–15.4 |
| VeryPoor | High | 60.1–90.0 | 15.5–30.4 |
| ExtremelyPoor | Critical | ≥90.1 | ≥30.5 |

HJ 修约至 0.1 mg/m³、半值取偶；EPA 截断至 0.1 ppm。EEA 指数不含 CO，故不设 EEA CO 六档。接口、Matter 接入及来源见 [README](../README.md#42-室外-co-单项评级)。

### 4.3 室外 SO₂ 单项评级

SO₂ 仅作室外单项评级；EEA 与 HJ 使用 μg/m³，EPA 使用 ppb。

| 等级 | EEA 1 小时 | HJ 实时报 1 小时 | HJ 日报 24 小时 | EPA 1 小时 / 24 小时 |
| --- | --- | --- | --- | --- |
| Good | 0–20 | 0–150 | 0–50 | 1 小时 0–35 |
| Fair | >20–40 | 151–500 | 51–150 | 1 小时 36–75 |
| Moderate | >40–125 | 501–650 | 151–475 | 1 小时 76–185 |
| Poor | >125–190 | ≥651 | 476–800 | 1 小时 186–304；或 1 小时 ≥305 且 24 小时 <305 |
| VeryPoor | >190–275 | 不产生 | 801–1600 | 24 小时 305–604 |
| ExtremelyPoor | >275 | 不产生 | ≥1601 | 24 小时 ≥605 |

HJ 先修约到整数、半值取偶；EPA 先截断到整数。EPA 两个时段的值都必须有效。Matter 1.6 没有 SO₂ 浓度测量 Cluster，因此本项没有 `LevelValue`。接口与来源见 [README](../README.md#43-室外-so₂-单项评级)。

### 4.4 紫外线指数（UVI）

WHO 全球太阳紫外线指数五档；算法输入已测量或预报的全球太阳 UVI（无量纲），`uv_index_rate()` 不从 lux 或未加权辐照度推算 UVI。

| 报告整数 UVI | 等级 | 返回枚举 |
| --- | --- | --- |
| 0–2 | 低 | `UV_INDEX_LOW` |
| 3–5 | 中 | `UV_INDEX_MODERATE` |
| 6–7 | 高 | `UV_INDEX_HIGH` |
| 8–10 | 很高 | `UV_INDEX_VERY_HIGH` |
| ≥11 | 极高 | `UV_INDEX_EXTREME` |

函数对非负小数按报告整数的最近值分档：2.5、5.5、7.5、10.5 归入高一档，恰好半整数向上；负值、NaN、无穷大返回 `UV_INDEX_UNKNOWN`。日最大值与当前值须分别标注；不参与空气质量、照度或室外综合评级。详见 [README](../README.md#45-室外紫外线指数uvi)。来源：[WHO 实用指南](https://iris.who.int/bitstream/handle/10665/42459/9241590076.pdf#page=6)。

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

中国和美国分别使用文案 ID `aqi_hj`、`aqi_epa`，同档序号不表示相同浓度。该模块不返回 Matter `AirQuality` 或 `LevelValue`，也不参与室内整体评级。两套标准共用 [AQI 图标](../assets/icons/custom/aqi.svg)和清风青识别色 `#0F766E`。等级状态色使用 `env_color_index()` 按体系查询，见 [环境指标颜色说明](COLOR_STANDARD.md)。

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

使用当前室外空气温度 T（°C），不取整、不求时段平均。下表适用于所有地区和季节，独立于室内 PMV、体感温度、气象预警和空气质量。

| 气温（°C） | 等级 | C 返回值 | Web 返回值 |
| --- | --- | --- | --- |
| T < −30 | 酷寒 | `OUTDOOR_TEMP_EXTREMELY_COLD` | `extremely-cold` |
| −30 ≤ T < −20 | 严寒 | `OUTDOOR_TEMP_SEVERELY_COLD` | `severely-cold` |
| −20 ≤ T < −10 | 寒冷 | `OUTDOOR_TEMP_VERY_COLD` | `very-cold` |
| −10 ≤ T < 0 | 轻寒 | `OUTDOOR_TEMP_COLD` | `cold` |
| 0 ≤ T < 10 | 偏冷 | `OUTDOOR_TEMP_CHILLY` | `chilly` |
| 10 ≤ T < 15 | 凉爽 | `OUTDOOR_TEMP_COOL` | `cool` |
| 15 ≤ T < 20 | 温和 | `OUTDOOR_TEMP_MILD` | `mild` |
| 20 ≤ T < 25 | 温暖 | `OUTDOOR_TEMP_WARM` | `warm` |
| 25 ≤ T < 30 | 偏热 | `OUTDOOR_TEMP_QUITE_WARM` | `quite-warm` |
| 30 ≤ T < 35 | 炎热 | `OUTDOOR_TEMP_HOT` | `hot` |
| 35 ≤ T < 40 | 酷热 | `OUTDOOR_TEMP_VERY_HOT` | `very-hot` |
| T ≥ 40 | 极热 | `OUTDOOR_TEMP_EXTREMELY_HOT` | `extremely-hot` |

C 调用 `outdoor_temperature_rate(T)`，Web 调用 `rating.outdoorTemperature.rate(T)`。温度应为有效观测值，负温正常参与分档。NaN 和无穷值返回 `OUTDOOR_TEMP_UNKNOWN` 或 `"unknown"`。

#### 参考资料

12 档由以下资料综合整理，分界和名称适用于本项目的即时读数。气象部门的预报、预警和日最高气温均有各自的时间条件。

- 中国气象局（CMA）[寒冷程度等级表](https://news.weather.com.cn/2016/01/2446095.shtml)。《中国气象报》介绍了从凉到极寒的八个等级。这里保留 −30、−20、−10 和 0°C 等分界，合并部分相邻档位，便于比较冬季气温。
- 中国气象局（CMA）[气象灾害预警信号发布与传播管理办法](https://www.cma.gov.cn/zfxxgk/gknr/flfgbz/gz/202005/P020220628619411458474.pdf#page=21)。高温预警依据预报的最高气温和持续时间等条件发布。这里只参考 35°C 和 40°C 两个分界，当前气温达到这些值不代表当地已发布预警。
- 日本气象厅（JMA）[天气分布预报](https://www.jma.go.jp/jma/kishou/know/kurashi/bunpu.html)。日本气象厅在预报图上每隔 5°C 换一种颜色。这里借用这一间隔，从 10°C 起细分日常气温，方便看出从凉爽到炎热的变化。
- 日本气象厅（JMA）[气象预报用语——气温、湿度](https://www.jma.go.jp/jma/kishou/know/yougo_hp/kion.html)。日本气象厅以日最高气温达到 25、30、35、40°C 区分不同炎热程度的日子。这里沿用这四个数值描述当前室外气温，不对全天作判断。

### 4.8 室外相对湿度

日本气象厅（JMA）[气象预报用语——气温、湿度](https://www.jma.go.jp/jma/kishou/know/yougo_hp/kion.html)将相对湿度约低于 50% 和约 80% 及以上分别作为干燥、潮湿的参考。本项目采用 50% 和 80% 作为精确分界，补充“适中”一档。这里的“适中”只描述相对湿度，不评价体感舒适度。

| 当前相对湿度 | 等级 | C 返回值 | Web 返回值 |
| --- | --- | --- | --- |
| 0% ≤ RH < 50% | 干燥 | `OUTDOOR_HUMIDITY_DRY` | `dry` |
| 50% ≤ RH < 80% | 适中 | `OUTDOOR_HUMIDITY_MODERATE` | `moderate` |
| 80% ≤ RH ≤ 100% | 潮湿 | `OUTDOOR_HUMIDITY_HUMID` | `humid` |

C 使用 `outdoor_humidity_rate(rh)`，Web 使用 `rating.outdoorHumidity.rate(rh)`。直接比较百分数，不取整、不求时段平均。100% 为饱和，归入潮湿。超出 0–100%、NaN 或无穷值返回 `OUTDOOR_HUMIDITY_UNKNOWN` 或 `"unknown"`。室内湿度、PMV 和 AQI 均独立计算。

### 4.9 室外 PM2.5、PM10

两项浓度均用 μg/m³，分别按[第 2.1 节的六档边界](#21-pm25pm10)评级。当前读数可直接用于实时颜色和分档提示。显示时段评级时，使用每项室外指标自己的历史。

| 标准 | 当前时段 | 昨日 |
| --- | --- | --- |
| EEA（默认） | 上一完整小时均值 | 全天均值仅供参考 |
| HJ 633—2026 | 上一完整小时均值 | 自然日均值 |
| 美国 EPA AQI | PM NowCast | 自然日均值 |

时段数据不足时显示“数据积累中”，不以瞬时读数替代。室外颗粒物不参与室内整体评级。当地 AQI 单独展示，见第 4.5 节。

### 4.10 气压趋势

室外气压与室内共用[气压趋势](#13-气压趋势)规则。
