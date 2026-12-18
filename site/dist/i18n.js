(() => {
  const EN = {
  "实时数字的颜色跟随当前读数。各时段按各自的平均浓度评级。数据不足时显示“数据积累中”。": "Live colors follow the current reading. Each period is rated on its own average. Until enough readings are available, you’ll see “Collecting data”.",
  "每到整点更新上一小时的评级。昨日均值仅供对照，EEA 指数按小时评价。": "The previous hour’s rating updates on the hour. Yesterday’s average is for reference only. The EEA index is hourly.",
  "每到整点显示上一小时的平均值和等级。午夜过后可查看昨天一整天的评级。": "On the hour, see the average and rating for the previous hour. After midnight, yesterday’s full-day rating is available.",
  "NowCast 每小时更新，综合最近 12 小时的数据。最近 3 小时至少有 2 个有效小时才显示。昨日评级按全天均值计算。": "NowCast updates hourly using up to 12 hours of data. At least two of the last three hours must be valid. Yesterday’s rating uses the daily average.",
  "连续测满 30 分钟后，每分钟更新最近 30 分钟的平均值和评级。": "After 30 continuous minutes of readings, the 30-minute average and rating update every minute.",
  "连续测满 1 小时后，每分钟更新最近 1 小时的平均值和评级。": "After one continuous hour of readings, the one-hour average and rating update every minute.",
  "设计资源": "Design resources",
  "环境指标": "Environmental metrics",
  "环境评级": "Environmental rating guide",
  "1 小时平均 · ppb": "1-hour average · ppb",
  "略湿": "Slightly humid",
  "照度": "Illuminance",
  "美国照明协会（ALA）": "American Lighting Association (ALA)",
  "美国照明工程学会（IES）": "Illuminating Engineering Society (IES)",
  "国家标准化管理委员会": "Standardization Administration of China",
  "国家市场监督管理总局": "State Administration for Market Regulation",
  "环境评级指南": "Environmental Rating Guide",
  "跳到主要内容": "Skip to main content",
  "主导航": "Main navigation",
  "语言": "Language",
  "选择语言": "Choose language",
  "热舒适度": "Thermal Comfort",
  "空气质量": "Air Quality",
  "声光环境": "Sound & Light",
  "评级依据": "Rating References",
  "国际标准化组织（ISO）": "International Organization for Standardization (ISO)",
  "美国采暖、制冷与空调工程师学会（ASHRAE）": "American Society of Heating, Refrigerating and Air-Conditioning Engineers (ASHRAE)",
  "美国环境保护署（EPA）": "U.S. Environmental Protection Agency (EPA)",
  "德国联邦环境署（UBA）": "German Environment Agency (UBA)",
  "欧洲环境署（EEA）": "European Environment Agency (EEA)",
  "中华人民共和国生态环境部": "Ministry of Ecology and Environment of the People's Republic of China",
  "世界卫生组织（WHO）": "World Health Organization (WHO)",
  "加利福尼亚州环境健康危害评估办公室（OEHHA）": "California Office of Environmental Health Hazard Assessment (OEHHA)",
  "看懂你身边的环境": "Understand Your Environment",
  "环境数据由多个指标共同组成的示意图": "Diagram showing that environmental conditions consist of multiple metrics",
  "冷热感 · 湿度": "Thermal sensation · Humidity",
  "颗粒物 · CO₂ · 甲醛": "Particles · CO₂ · Formaldehyde",
  "噪声 · 照度": "Noise · Illuminance",
  "如何工作": "How it works",
  "从测量值到一句有用的提示": "From a measurement to useful guidance",
  "每个指标先按自己的单位和标准独立判断。只有空气质量会生成一个整体结果，热舒适度和声光则保留各自提示。": "Each metric is assessed independently using its own unit and reference. Only air quality produces an overall result; thermal comfort, sound, and light keep their separate guidance.",
  "分别评价": "Assess separately",
  "PM2.5、CO₂、冷热感等指标各走各的规则，不把不同单位的数值直接相加。": "PM2.5, CO₂, thermal sensation, and other metrics each follow their own rules. Values with different units are never added together.",
  "关注最差一项": "Highlight the worst result",
  "整体空气质量取当前有效指标中最需要关注的一项，让问题不会被平均值掩盖。": "Overall air quality uses the valid metric that needs the most attention, so a problem is not hidden by an average.",
  "缺失就跳过": "Skip missing data",
  "传感器未就绪或数据不可信时，该指标显示未知，也不会拉高或拉低整体结果。": "When a sensor is not ready or its data is unreliable, that metric is shown as unknown and does not affect the overall result.",
  "读数口径：": "Reading basis:",
  "评级使用按所选标准测得的结果。标准规定平均时间时，设备先在对应时间窗口内采样并计算平均值，再将结果用于评级；未规定平均时间的指标按该标准的测量方法处理。": "Ratings use results measured according to the selected reference. When an averaging period is specified, the device samples and calculates the average over that time window before rating; metrics without a specified averaging period follow the reference's measurement method.",
  "指标识别色": "Metric identity color",
  "等级状态色": "Rating status color",
  "状态色": "Status color",
  "标签背景": "Label background",
  "标签文字": "Label text color",
  "浅色背景": "Light background",
  "第一类": "Category 1",
  "热舒适度不只看温度。PMV 会同时考虑空气温度、辐射温度、湿度、风速、活动量和衣着，给出从冷到热的七点感受；湿度另有独立提示。": "Thermal comfort depends on more than temperature. PMV considers air temperature, radiant temperature, humidity, air speed, activity, and clothing to produce a seven-point sensation from cold to hot. Humidity is shown separately.",
  "指标识别": "Metric identity",
  "温度": "Temperature",
  "相对湿度": "Relative Humidity",
  "PMV 七点冷热感": "PMV seven-point thermal sensation",
  "PMV 越接近 0，代表多数人在当前条件下越可能感觉中性。每个人的感受仍可能不同。": "The closer PMV is to 0, the more likely most people are to feel thermally neutral. Individual sensations can still differ.",
  "冷": "Cold",
  "凉": "Cool",
  "稍凉": "Slightly cool",
  "中性": "Neutral",
  "稍暖": "Slightly warm",
  "暖": "Warm",
  "热": "Hot",
  "相对湿度提示": "Relative humidity guidance",
  "相对湿度三档提示": "Three-level relative humidity guidance",
  "默认参考德国 UBA 的全年建议范围。40%–60%RH 为适宜；低于该范围提示加湿，高于该范围提示通风或除湿。": "The default uses the German UBA's year-round recommendation. 40%–60%RH is suitable; lower values suggest humidification, while higher values suggest ventilation or dehumidification.",
  "偏干": "Dry",
  "低于 40%RH": "Below 40%RH",
  "适宜": "Suitable",
  "偏湿": "Humid",
  "高于 60%RH": "Above 60%RH",
  "为什么不做综合分数": "Why there is no combined score",
  "冷热感与湿度传达的是不同体验。分别显示更容易判断是调整温度、风速，还是需要加湿或除湿。": "Thermal sensation and humidity describe different experiences. Showing them separately makes it easier to decide whether to adjust temperature or air speed, humidify, or dehumidify.",
  "第二类": "Category 2",
  "青萍以 150、250、400 为前三档上限。VOC 指数单独评级，不参与整体空气质量评级。": "Qingping uses 150, 250 and 400 as inclusive upper bounds. The VOC Index is rated separately and does not affect the overall air quality rating.",
  "PM2.5、PM10、CO₂ 和甲醛参与整体空气质量评级。VOC 指数单独分为四档，反映相对近期水平的变化。": "PM2.5, PM10, CO₂ and formaldehyde contribute to the overall rating. The VOC Index separately tracks changes from recent conditions on a four-level scale.",
  "甲醛 HCHO": "Formaldehyde (HCHO)",
  "CO₂ 评级与通风建议": "CO₂ ratings and ventilation advice",
  "好": "Good",
  "低于 1000 ppm": "Below 1000 ppm",
  "中等": "Moderate",
  "差": "Poor",
  "高于 2000 ppm": "Above 2000 ppm",
  "PM2.5 和 PM10：三个可选标准": "PM2.5 and PM10: three selectable standards",
  "欧洲 EEA · 默认": "Europe EEA · Default",
  "使用 European Air Quality Index 六档，保留读数小数。": "Uses the six European Air Quality Index bands and preserves decimal readings.",
  "中国 HJ 633—2026": "China HJ 633—2026",
  "对应优、良和四级污染类别，浓度先修约为整数。": "Maps to Excellent, Good, and four pollution categories; concentrations are rounded to integers first.",
  "美国 EPA AQI": "U.S. EPA AQI",
  "对应美国 AQI 类别，PM2.5 截断至一位小数，PM10 截断至整数。": "Maps to U.S. AQI categories. PM2.5 is truncated to one decimal place and PM10 to an integer.",
  "选择颗粒物评级标准": "Select a particle rating standard",
  "PM2.5 · EEA 默认分档（μg/m³）": "PM2.5 · Default EEA bands (μg/m³)",
  "PM2.5 EEA 六档图示": "PM2.5 EEA six-band scale",
  "PM2.5 · 中国 HJ 分档（μg/m³）": "PM2.5 · China HJ bands (μg/m³)",
  "PM2.5 中国 HJ 六档图示": "PM2.5 China HJ six-band scale",
  "PM2.5 · 美国 EPA 分档（μg/m³）": "PM2.5 · U.S. EPA bands (μg/m³)",
  "PM2.5 美国 EPA 六档图示": "PM2.5 U.S. EPA six-band scale",
  "尚可": "Fair",
  "很差": "Very poor",
  "极差": "Extremely poor",
  "PM10 · EEA 默认分档（μg/m³）": "PM10 · Default EEA bands (μg/m³)",
  "PM10 EEA 六档图示": "PM10 EEA six-band scale",
  "PM10 · 中国 HJ 分档（μg/m³）": "PM10 · China HJ bands (μg/m³)",
  "PM10 中国 HJ 六档图示": "PM10 China HJ six-band scale",
  "PM10 · 美国 EPA 分档（μg/m³）": "PM10 · U.S. EPA bands (μg/m³)",
  "PM10 美国 EPA 六档图示": "PM10 U.S. EPA six-band scale",
  "甲醛：三个可选参考标准": "Formaldehyde: three selectable references",
  "WHO 等标准主要给出一个健康参考浓度，并没有统一的六档名称。项目以参考浓度 L 为中心，用 0.25L、0.5L、L、2L、5L 划分六档。": "WHO and similar references mainly provide a health-based concentration, not a common six-level scale. The project centers its scale on reference concentration L and divides six bands at 0.25L, 0.5L, L, 2L, and 5L.",
  "选择甲醛评级标准": "Select a formaldehyde rating reference",
  "WHO 2010 · 默认": "WHO 2010 · Default",
  "参考浓度 0.100 mg/m³ · 30 分钟平均": "Reference 0.100 mg/m³ · 30-minute average",
  "参考浓度 0.080 mg/m³ · 1 小时平均": "Reference 0.080 mg/m³ · 1-hour average",
  "参考浓度 0.055 mg/m³ · 1 小时急性 REL": "Reference 0.055 mg/m³ · 1-hour acute REL",
  "甲醛 · WHO 2010 默认分档（mg/m³）": "Formaldehyde · Default WHO 2010 bands (mg/m³)",
  "甲醛 WHO 六档图示": "Formaldehyde WHO six-band scale",
  "甲醛 · GB/T 18883—2022 分档（mg/m³）": "Formaldehyde · GB/T 18883—2022 bands (mg/m³)",
  "甲醛 GB/T 六档图示": "Formaldehyde GB/T six-band scale",
  "甲醛 · 加州 OEHHA 2008 分档（mg/m³）": "Formaldehyde · California OEHHA 2008 bands (mg/m³)",
  "甲醛 OEHHA 六档图示": "Formaldehyde OEHHA six-band scale",
  "加州 OEHHA 2008": "California OEHHA 2008",
  "第三类": "Category 3",
  "声光": "Sound & Light",
  "噪声提示帮助判断当前环境是否安静；照度提示说明当前光线更接近哪类住宅活动需要。两者分别显示，不合成一个分数。": "Noise guidance helps show whether the environment is quiet. Illuminance guidance shows which residential activities the current light level best supports. They are displayed separately and are not combined into one score.",
  "噪声": "Noise",
  "光照 / 照度": "Light / Illuminance",
  "噪声 · dB(A)": "Noise · dB(A)",
  "住宅与睡眠场景使用相同的四档提示，睡眠场景的边界更严格。": "Home and sleep scenes use the same four guidance levels, with stricter boundaries for sleep.",
  "住宅": "Home",
  "安静": "Quiet",
  "偏吵": "Noticeable",
  "嘈杂": "Loud",
  "很吵": "Very loud",
  "睡眠": "Sleep",
  "住宅噪声四档图示": "Four-level home noise scale",
  "睡眠噪声四档图示": "Four-level sleep noise scale",
  "照度 · lx": "Illuminance · lx",
  "颜色从暗到亮表示适合的活动，并不表示好坏；当前算法没有“过亮”评级。": "Colors progress from dark to bright to show suitable activities, not good versus bad. The current algorithm has no overly bright rating.",
  "低照环境": "Low-light environment",
  "约 54 以下": "Approx. 54 or less",
  "氛围照明": "Ambient lighting",
  "约 54–108": "Approx. 54–108",
  "日常活动": "Daily activities",
  "约 108–215": "Approx. 108–215",
  "阅读学习": "Reading & study",
  "约 215–323": "Approx. 215–323",
  "专注活动": "Focused activities",
  "约 323–538": "Approx. 323–538",
  "精细作业": "Detailed tasks",
  "约 538 以上": "Approx. 538 or more",
  "照度六档活动提示": "Six-level illuminance activity guidance",
  "照度不是“越高越好”。": "More illuminance is not always better.",
  "分界参考 RP-11-26 的住宅任务照度层级，并换算为便于连续显示的活动提示。设备的单点瞬时读数不能代表整个房间达到照明标准。": "Boundaries are based on the residential task-illuminance levels in RP-11-26 and converted into continuous activity guidance. A single instantaneous device reading cannot show that an entire room meets a lighting standard.",
  "评级的依据来源是什么？": "What are the sources behind the ratings?",
  "本指南的评级依据来自国际组织、政府部门和专业机构发布的标准与指南。我们根据不同环境指标选取相应的计算方法、分级阈值或参考值，并转换为易于理解的提示。下方列出每项依据的发布机构、主要内容，以及它在本指南中的具体用途。": "The ratings in this guide draw on standards and guidance published by international organizations, government agencies, and professional bodies. For each environmental metric, we select the relevant calculation methods, rating thresholds, or reference values and turn them into guidance that is easy to understand. The cards below identify each source, what it covers, and how this guide uses it.",
  "用于分析和解释热环境，规定 PMV、PPD 等热舒适评价方法。": "Defines PMV, PPD, and other methods for analyzing and interpreting thermal environments.",
  "本项目使用 PMV/PPD 计算方法，结果用于冷热感提示。": "This project uses the PMV/PPD calculation method for thermal-sensation guidance.",
  "ASHRAE Standard 55 七点标尺": "ASHRAE Standard 55 seven-point scale",
  "用“冷、凉、稍凉、中性、稍暖、暖、热”描述从 −3 到 +3 的主观热感觉。": "Describes subjective thermal sensation from −3 to +3 as Cold, Cool, Slightly cool, Neutral, Slightly warm, Warm, and Hot.",
  "本项目采用这七个名称呈现 PMV，不据此单独宣称符合整项标准。": "This project uses these seven names to present PMV; this alone does not claim full compliance with the standard.",
  "美国 EPA 湿度指南": "U.S. EPA humidity guidance",
  "面向住宅防潮和霉菌控制，建议室内相对湿度约为 30%–50%，并保持在 60% 以下。": "For moisture and mold control in homes, it recommends indoor relative humidity around 30%–50% and below 60%.",
  "本项目将其作为可选湿度提示依据。": "This project provides it as an optional humidity reference.",
  "德国 UBA 湿度指南": "German UBA humidity guidance",
  "从住宅通风和防潮角度建议全年保持约 40%–60%RH。": "Recommends about 40%–60%RH year-round for residential ventilation and moisture control.",
  "本项目将 40%–60%RH 作为默认适宜范围。": "This project uses 40%–60%RH as the default suitable range.",
  "欧洲环境署以污染物浓度给出六档空气质量指数，便于公众理解短期空气状况。": "The European Environment Agency provides a six-band index based on pollutant concentrations to communicate short-term air conditions.",
  "本项目采用其 PM2.5、PM10 六档作为默认颗粒物评级。": "This project uses its PM2.5 and PM10 bands as the default particle rating.",
  "德国 UBA 2008 CO₂ 指导值": "German UBA 2008 CO₂ guidance",
  "WHO 2010 室内空气质量指南": "WHO 2010 Guidelines for Indoor Air Quality",
  "针对多种室内污染物给出健康参考，其中甲醛参考浓度为 0.10 mg/m³、30 分钟平均。": "Provides health-based references for several indoor pollutants, including 0.10 mg/m³ for formaldehyde as a 30-minute average.",
  "本项目将其作为甲醛默认依据，并围绕参考浓度映射六档。": "This project uses it as the default formaldehyde reference and maps six bands around its reference concentration.",
  "中国室内空气质量标准，规定室内污染物限值及检验方法，甲醛限值为 0.08 mg/m³、1 小时平均。": "China's indoor air-quality standard defines pollutant limits and test methods, including 0.08 mg/m³ for formaldehyde as a 1-hour average.",
  "本项目将其作为可选甲醛依据。": "This project provides it as an optional formaldehyde reference.",
  "加州健康风险评估机构发布的甲醛参考暴露水平，其中 1 小时急性参考值为 0.055 mg/m³。": "California's health-risk agency reference exposure level for formaldehyde, including a 1-hour acute value of 0.055 mg/m³.",
  "本项目将其作为可选甲醛依据；它不是美国联邦标准。": "This project provides it as an optional formaldehyde reference; it is not a U.S. federal standard.",
  "WHO《社区噪声指南》": "WHO Guidelines for Community Noise",
  "总结环境噪声对健康和生活的影响，并按住宅、睡眠等场景给出长期等效声级参考。": "Summarizes the effects of environmental noise on health and daily life and provides long-term equivalent-level references for homes, sleep, and other settings.",
  "设备按相应测量时间处理读数后生成住宅与睡眠提示；正式达标判定仍须满足完整测量条件。": "The device processes readings over the applicable measurement period before producing home and sleep guidance; formal compliance still requires the complete measurement conditions.",
  "面向住宅室内外照明，按空间、活动和任务面给出推荐照度及照明设计原则。": "Provides recommended illuminance and lighting-design principles for residential indoor and outdoor spaces, activities, and task planes.",
  "本项目选取任务照度层级，换算成六档住宅活动提示。": "This project converts selected task-illuminance levels into six residential activity bands.",
  "使用边界：": "Limitations:",
  "本指南用于解释产品评级，不替代专业检测、医疗建议或法规合规结论。完整出处和算法边界请参阅项目技术文档。": "This guide explains product ratings. It does not replace professional testing, medical advice, or regulatory compliance conclusions. See the project documentation for complete sources and algorithm limits.",
  "环境指标解读": "Environmental Metrics Explained",
  "指标解读": "Metric Guide",
  "评级指南": "Rating Guide",
  "评级方法": "Rating Method",
  "查看指标解读": "Explore metrics",
  "紫外线指数": "UV Index",
  "低": "Low",
  "中": "Moderate",
  "高": "High",
  "极高": "Very high",
  "一页看懂热舒适度、空气质量、声光与室外环境的评级标准。": "Understand the rating standards for thermal comfort, air quality, sound and light, and outdoor conditions.",
  "室外环境": "Outdoor Environment",
  "第四类": "Category 4",
  "AQI · 紫外线 · 污染物": "AQI · UV · Pollutants",
  "室外空气污染物": "Outdoor air pollutants",
  "O₃、CO、SO₂ 和 NO₂ 按各自的标准和平均时段单独评级。室外 PM2.5 和 PM10 可参考上方的颗粒物分档。室外读数不影响室内空气质量评级。": "O₃, CO, SO₂ and NO₂ each have their own standards and averaging periods. For outdoor PM2.5 and PM10, see the particle scales above. Outdoor readings don’t affect the indoor air quality rating.",
  "臭氧 O₃": "Ozone O₃",
  "一氧化碳 CO": "Carbon monoxide CO",
  "二氧化硫 SO₂": "Sulfur dioxide SO₂",
  "紫外线指数 UVI": "UV Index (UVI)",
  "WHO 紫外线指数五档图示": "WHO five-level UV Index chart",
  "参考 WHO《全球太阳紫外线指数：实用指南》。指数越高，太阳紫外线对皮肤和眼睛造成损伤的潜在风险越高。UVI 与照度 lux 不可互相换算。": "Based on WHO's Global Solar UV Index guide. Higher UVI means greater potential harm to skin and eyes. UVI cannot be converted from illuminance in lux.",
  "很高": "Very high",
  "绿色": "Green",
  "黄色": "Yellow",
  "橙色": "Orange",
  "红色": "Red",
  "紫色": "Purple",
  "WHO 全球太阳紫外线指数": "WHO Global Solar UV Index",
  "全球太阳紫外线指数实用指南给出五档暴露等级、报告口径和基本颜色。": "The Global Solar UV Index guide defines five exposure categories, reporting conventions, and basic colors.",
  "本项目按其五档对已获得的 UVI 评级，不从照度估算紫外线。": "This project rates a supplied UVI in five categories; it does not estimate UV from illuminance.",
  "臭氧按所选标准的平均时间评级；各标准使用的浓度单位不同。": "Ozone uses the averaging period and units required by the selected standard.",
  "CO 可选中国实时报或美国 AQI；欧洲 EEA 空气质量指数没有 CO 六档。": "CO uses China's real-time index or U.S. AQI; the EEA index has no six-level CO scale.",
  "SO₂ 的中国标准区分实时报与日报；美国 EPA 同时需要 1 小时和 24 小时值。": "China distinguishes real-time and daily SO₂ ratings; EPA requires both one- and 24-hour values.",
  "选择 O₃ 评级标准": "Select an O₃ standard",
  "选择 CO 评级标准": "Select a CO standard",
  "选择 SO₂ 评级标准": "Select an SO₂ standard",
  "欧洲 EEA": "European EEA",
  "中国 HJ 633—2026 · 实时报": "China HJ 633—2026 · real-time",
  "中国 HJ 633—2026 · 日报": "China HJ 633—2026 · daily",
  "1 小时平均 · μg/m³": "1-hour average · μg/m³",
  "实时报 1 小时平均 · μg/m³": "Real-time 1-hour average · μg/m³",
  "8 小时平均，可结合 1 小时平均 · ppm": "8-hour average, optional 1-hour average · ppm",
  "实时报 1 小时平均 · mg/m³": "Real-time 1-hour average · mg/m³",
  "8 小时平均 · ppm": "8-hour average · ppm",
  "24 小时平均 · μg/m³": "24-hour average · μg/m³",
  "1 小时及 24 小时平均 · ppb": "1- and 24-hour averages · ppb",
  "小数按连续区间比较；各档上限包含在本档。": "Decimals use continuous intervals; each upper bound is included in its band.",
  "评级前将浓度修约为整数；此处是实时报 1 小时口径，不是日报口径。": "Round to an integer before rating. This is the real-time one-hour basis, not the daily basis.",
  "浓度先截断至三位小数。图示前五档列出 8 小时值；有效的 1 小时值也可能提高等级。8 小时值 >0.200 且无可用 1 小时等级时，结果未知。": "Truncate to three decimals. The first five bands show 8-hour values; a valid 1-hour value may raise the grade. An 8-hour value >0.200 without a usable 1-hour grade returns Unknown.",
  "评级前将浓度修约至 0.1 mg/m³。急性风险告警应单独处理。": "Round to 0.1 mg/m³ before rating. Handle acute-risk alerts separately.",
  "评级前将浓度截断至 0.1 ppm。急性风险告警应单独处理。": "Truncate to 0.1 ppm before rating. Handle acute-risk alerts separately.",
  "评级前修约为整数。一小时值超过 800 μg/m³ 时仍归入“差”，不会产生后两档。": "Round to an integer. One-hour values above 800 μg/m³ remain Poor; the final two grades are unused.",
  "评级前修约为整数；此处使用 24 小时平均值。": "Round to an integer; this panel uses the 24-hour average.",
  "两个时段值都必需，并先截断至整数 ppb；任一无效时结果未知。用于官方日报时，1 小时值应为当日最大一小时浓度。": "Both periods are required and truncated to integer ppb; invalid input returns Unknown. Official daily reports use the day's maximum one-hour concentration.",
  "不产生": "Not used",
  "1 小时 ≥0.405": "1-hour ≥0.405",
  "1h 186–304；或 1h ≥305、24h <305": "1h 186–304; or 1h ≥305 and 24h <305",
  "臭氧 O₃ 欧洲 EEA 六档图示": "Ozone O₃ · EEA six-level chart",
  "臭氧 O₃ 中国 HJ 633—2026 六档图示": "Ozone O₃ · China HJ six-level chart",
  "臭氧 O₃ 美国 EPA AQI 六档图示": "Ozone O₃ · U.S. EPA six-level chart",
  "一氧化碳 CO 中国 HJ 633—2026 六档图示": "CO · China HJ six-level chart",
  "一氧化碳 CO 美国 EPA AQI 六档图示": "CO · U.S. EPA six-level chart",
  "二氧化硫 SO₂ 欧洲 EEA 六档图示": "SO₂ · EEA six-level chart",
  "二氧化硫 SO₂ 中国 HJ 633—2026 · 实时报 六档图示": "SO₂ · China HJ real-time chart",
  "二氧化硫 SO₂ 中国 HJ 633—2026 · 日报 六档图示": "SO₂ · China HJ daily chart",
  "二氧化硫 SO₂ 美国 EPA AQI 六档图示": "SO₂ · U.S. EPA six-level chart",
  "参考德国 UBA 2008 CO₂ 指导值。浓度升高时，提示留意并加强通风。": "Based on the German UBA 2008 CO₂ guidance. Higher concentrations prompt closer attention to ventilation.",
  "逐项了解环境指标的分档边界、可选标准与评级结果。": "Explore rating boundaries, standard options, and results for each environmental metric.",
  "找到你关注的指标，查看读数如何分档、可选标准有何不同，以及评级结果代表什么。图标和色值收录在设计参考中。": "Find your metric to understand its rating bands, standard options, and results. Icons and color values are available in Design Reference.",
  "紫外线五档的状态色和图示色采用 WHO 指定的 RGB 原值；标签背景、文字色及未知配色为产品设计值。当前未提供独立的紫外线状态色 API。": "The five UV status and chart colors use WHO’s specified RGB values. Label backgrounds, text colors, and the Unknown palette are product design choices. There is currently no dedicated UV status color API.",
  "五档 + 未知": "Five levels + Unknown",
  "WHO 配色规范 ↗": "WHO color specification ↗",
  "按 WHO 建议，UVI 对公众报告时取最近整数；预报或报告至少应标明当日最大值，当前值与当日最大值应分开标注。标签使用便于阅读的浅色背景和深色文字，具体配色见设计参考。": "WHO recommends rounding public UVI reports to the nearest integer and showing at least the daily maximum. Label current and daily maximum readings separately. Labels use pale backgrounds and dark text for readability; see Design Reference for color values.",
  "开发参考": "Developer Guide",
  "设计参考": "Design Reference",
  "二氧化氮 NO₂": "Nitrogen dioxide NO₂",
  "尾气赭红": "Exhaust terracotta",
  "空气质量指数": "Air quality index",
  "示例 · AQI 125": "Example · AQI 125",
  "选择 AQI 标准": "Choose an AQI scale",
  "AQI 来自当地发布的室外空气质量报告。请按报告采用的标准查看等级，并确认地点和更新时间。即使指数相同，中美两套标准对应的污染物浓度也可能不同。": "Use the scale shown in your local outdoor air quality report. Check the location and update time. The same AQI can represent different pollutant concentrations in China and the U.S.",
  "出门前，先看当地的 AQI，了解空气质量。想知道哪种污染物影响更大，或是否需要防晒，可以分别查看污染物浓度和紫外线指数。": "Check your local AQI before heading out. Look at individual pollutants to see what’s affecting the air, and use the UV index to plan sun protection.",
  "关联指标": "Related metrics",
  "冷热感（PMV）": "Thermal sensation (PMV)",
  "热不满意率（PPD）": "Predicted percentage dissatisfied (PPD)",
  "温度、相对湿度（计算输入）": "Temperature and RH (calculation inputs)",
  "甲醛（HCHO）": "Formaldehyde (HCHO)",
  "六档配色": "Six grade colors",
  "说明": "Description",
  "解读": "Interpretation",
  "建议": "Advice",
  "中国和美国 AQI 共用一个图标。展示读数时，图标可随等级变色。以下色值为产品设计用色。": "Both AQI scales share one icon. Beside a reading, the icon can use the grade color. These colors are chosen for the product."
};
  const JA = {
  "实时数字的颜色跟随当前读数。各时段按各自的平均浓度评级。数据不足时显示“数据积累中”。": "現在値の色はその時点の測定値で決まります。期間ごとの評価にはその期間の平均濃度を使い、データが足りない間は「データ収集中」と表示します。",
  "每到整点更新上一小时的评级。昨日均值仅供对照，EEA 指数按小时评价。": "毎正時に直前の1時間の評価を更新します。EEA 指数は1時間単位で、前日の平均値は参考値です。",
  "每到整点显示上一小时的平均值和等级。午夜过后可查看昨天一整天的评级。": "毎正時に直前の1時間の平均値と評価を表示します。日付が変わると前日分の評価を確認できます。",
  "NowCast 每小时更新，综合最近 12 小时的数据。最近 3 小时至少有 2 个有效小时才显示。昨日评级按全天均值计算。": "NowCast は直近最大12時間のデータで毎時更新します。直近3時間のうち2時間以上の有効なデータが必要です。前日の評価には日平均値を使います。",
  "连续测满 30 分钟后，每分钟更新最近 30 分钟的平均值和评级。": "連続して30分間測定すると、直近30分間の平均値と評価を毎分更新します。",
  "连续测满 1 小时后，每分钟更新最近 1 小时的平均值和评级。": "連続して1時間測定すると、直近1時間の平均値と評価を毎分更新します。",
  "设计资源": "デザインリソース",
  "环境指标": "環境指標",
  "环境评级": "環境評価",
  "AQI · 紫外线 · 污染物": "AQI・紫外線・汚染物質",
  "1 小时平均 · ppb": "1時間平均 · ppb",
  "略湿": "やや多湿",
  "照度": "照度",
  "美国照明协会（ALA）": "米国照明協会（ALA）",
  "美国照明工程学会（IES）": "米国照明学会（IES）",
  "国家标准化管理委员会": "国家標準化管理委員会",
  "国家市场监督管理总局": "国家市場監督管理総局",
  "环境评级指南": "環境評価ガイド",
  "跳到主要内容": "メインコンテンツへ移動",
  "主导航": "メインナビゲーション",
  "语言": "言語",
  "选择语言": "言語を選択",
  "热舒适度": "温熱快適性",
  "空气质量": "空気質",
  "声光环境": "音・光環境",
  "评级依据": "評価根拠",
  "国际标准化组织（ISO）": "国際標準化機構（ISO）",
  "美国采暖、制冷与空调工程师学会（ASHRAE）": "米国暖房冷凍空調学会（ASHRAE）",
  "美国环境保护署（EPA）": "米国環境保護庁（EPA）",
  "德国联邦环境署（UBA）": "ドイツ連邦環境庁（UBA）",
  "欧洲环境署（EEA）": "欧州環境機関（EEA）",
  "中华人民共和国生态环境部": "中華人民共和国生態環境部",
  "世界卫生组织（WHO）": "世界保健機関（WHO）",
  "加利福尼亚州环境健康危害评估办公室（OEHHA）": "カリフォルニア州環境健康有害性評価局（OEHHA）",
  "看懂你身边的环境": "身の回りの環境を理解する",
  "环境数据由多个指标共同组成的示意图": "複数の指標から環境状態が構成されることを示す図",
  "冷热感 · 湿度": "温冷感 · 湿度",
  "颗粒物 · CO₂ · 甲醛": "粒子状物質 · CO₂ · ホルムアルデヒド",
  "噪声 · 照度": "騒音 · 照度",
  "如何工作": "仕組み",
  "从测量值到一句有用的提示": "測定値を役立つ案内へ",
  "每个指标先按自己的单位和标准独立判断。只有空气质量会生成一个整体结果，热舒适度和声光则保留各自提示。": "各指標は、それぞれの単位と基準で個別に評価します。総合結果を出すのは空気質のみで、温熱快適性、音、光は個別の案内を維持します。",
  "分别评价": "個別に評価",
  "PM2.5、CO₂、冷热感等指标各走各的规则，不把不同单位的数值直接相加。": "PM2.5、CO₂、温冷感などは、それぞれ固有のルールで評価し、単位の異なる値を直接加算しません。",
  "关注最差一项": "最も悪い項目に注目",
  "整体空气质量取当前有效指标中最需要关注的一项，让问题不会被平均值掩盖。": "総合空気質には、有効な指標のうち最も注意が必要な結果を採用し、問題が平均値に隠れないようにします。",
  "缺失就跳过": "欠測値は除外",
  "传感器未就绪或数据不可信时，该指标显示未知，也不会拉高或拉低整体结果。": "センサーが準備中、またはデータの信頼性が低い場合、その指標は不明と表示され、総合結果には影響しません。",
  "读数口径：": "読み値の扱い：",
  "评级使用按所选标准测得的结果。标准规定平均时间时，设备先在对应时间窗口内采样并计算平均值，再将结果用于评级；未规定平均时间的指标按该标准的测量方法处理。": "評価には、選択した基準に従って測定した結果を使用します。平均時間が定められている場合、機器は該当する時間窓でサンプリングと平均計算を行ってから評価し、平均時間の指定がない指標はその基準の測定方法に従います。",
  "指标识别色": "指標識別色",
  "等级状态色": "評価状態色",
  "状态色": "状態色",
  "标签背景": "ラベル背景",
  "标签文字": "ラベル文字色",
  "浅色背景": "淡い背景色",
  "第一类": "カテゴリー1",
  "热舒适度不只看温度。PMV 会同时考虑空气温度、辐射温度、湿度、风速、活动量和衣着，给出从冷到热的七点感受；湿度另有独立提示。": "温熱快適性は温度だけでは決まりません。PMVは空気温度、放射温度、湿度、風速、活動量、着衣量を考慮し、寒いから暑いまでの7段階で示します。湿度は別に案内します。",
  "指标识别": "指標の識別",
  "温度": "温度",
  "相对湿度": "相対湿度",
  "PMV 七点冷热感": "PMV 7段階温冷感",
  "PMV 越接近 0，代表多数人在当前条件下越可能感觉中性。每个人的感受仍可能不同。": "PMVが0に近いほど、多くの人が現在の条件を中立と感じる可能性が高くなります。ただし、感じ方には個人差があります。",
  "冷": "寒い",
  "凉": "涼しい",
  "稍凉": "やや涼しい",
  "中性": "中立",
  "稍暖": "やや暖かい",
  "暖": "暖かい",
  "热": "暑い",
  "相对湿度提示": "相対湿度の案内",
  "相对湿度三档提示": "相対湿度3段階案内",
  "默认参考德国 UBA 的全年建议范围。40%–60%RH 为适宜；低于该范围提示加湿，高于该范围提示通风或除湿。": "既定値はドイツUBAの通年推奨範囲を参照します。40%–60%RHを適正とし、下回る場合は加湿、上回る場合は換気または除湿を案内します。",
  "偏干": "乾燥気味",
  "低于 40%RH": "40%RH未満",
  "适宜": "適正",
  "偏湿": "湿潤気味",
  "高于 60%RH": "60%RH超",
  "为什么不做综合分数": "総合スコアにしない理由",
  "冷热感与湿度传达的是不同体验。分别显示更容易判断是调整温度、风速，还是需要加湿或除湿。": "温冷感と湿度は異なる体験を表します。別々に表示することで、温度や風速を調整すべきか、加湿や除湿が必要かを判断しやすくなります。",
  "第二类": "カテゴリー2",
  "青萍以 150、250、400 为前三档上限。VOC 指数单独评级，不参与整体空气质量评级。": "青萍では150、250、400を最初の3段階の上限とします。VOC指数は個別に評価し、空気質の総合評価には含めません。",
  "PM2.5、PM10、CO₂ 和甲醛参与整体空气质量评级。VOC 指数单独分为四档，反映相对近期水平的变化。": "PM2.5、PM10、CO₂、ホルムアルデヒドから空気質を総合評価します。VOC指数は最近の水準からの変化を独立した4段階で示します。",
  "甲醛 HCHO": "ホルムアルデヒド HCHO",
  "CO₂ 评级与通风建议": "CO₂の評価と換気の目安",
  "好": "良好",
  "低于 1000 ppm": "1000 ppm未満",
  "中等": "中程度",
  "差": "悪い",
  "高于 2000 ppm": "2000 ppm超",
  "PM2.5 和 PM10：三个可选标准": "PM2.5とPM10：選択可能な3基準",
  "欧洲 EEA · 默认": "欧州 EEA · 既定",
  "使用 European Air Quality Index 六档，保留读数小数。": "European Air Quality Indexの6段階を使用し、小数の測定値を保持します。",
  "中国 HJ 633—2026": "中国 HJ 633—2026",
  "对应优、良和四级污染类别，浓度先修约为整数。": "優、良、および4段階の汚染区分に対応し、濃度を先に整数へ丸めます。",
  "美国 EPA AQI": "米国 EPA AQI",
  "对应美国 AQI 类别，PM2.5 截断至一位小数，PM10 截断至整数。": "米国AQI区分に対応し、PM2.5は小数第1位、PM10は整数に切り捨てます。",
  "选择颗粒物评级标准": "粒子状物質の評価基準を選択",
  "PM2.5 · EEA 默认分档（μg/m³）": "PM2.5 · EEA既定区分（μg/m³）",
  "PM2.5 EEA 六档图示": "PM2.5 EEA 6段階スケール",
  "PM2.5 · 中国 HJ 分档（μg/m³）": "PM2.5 · 中国HJ区分（μg/m³）",
  "PM2.5 中国 HJ 六档图示": "PM2.5 中国HJ 6段階スケール",
  "PM2.5 · 美国 EPA 分档（μg/m³）": "PM2.5 · 米国EPA区分（μg/m³）",
  "PM2.5 美国 EPA 六档图示": "PM2.5 米国EPA 6段階スケール",
  "尚可": "まずまず",
  "很差": "非常に悪い",
  "极差": "極めて悪い",
  "PM10 · EEA 默认分档（μg/m³）": "PM10 · EEA既定区分（μg/m³）",
  "PM10 EEA 六档图示": "PM10 EEA 6段階スケール",
  "PM10 · 中国 HJ 分档（μg/m³）": "PM10 · 中国HJ区分（μg/m³）",
  "PM10 中国 HJ 六档图示": "PM10 中国HJ 6段階スケール",
  "PM10 · 美国 EPA 分档（μg/m³）": "PM10 · 米国EPA区分（μg/m³）",
  "PM10 美国 EPA 六档图示": "PM10 米国EPA 6段階スケール",
  "甲醛：三个可选参考标准": "ホルムアルデヒド：選択可能な3つの参照基準",
  "WHO 等标准主要给出一个健康参考浓度，并没有统一的六档名称。项目以参考浓度 L 为中心，用 0.25L、0.5L、L、2L、5L 划分六档。": "WHOなどの基準は主に健康上の参照濃度を示し、共通の6段階名称は定めていません。本プロジェクトは参照濃度Lを中心に、0.25L、0.5L、L、2L、5Lで6段階に区分します。",
  "选择甲醛评级标准": "ホルムアルデヒドの評価基準を選択",
  "WHO 2010 · 默认": "WHO 2010 · 既定",
  "参考浓度 0.100 mg/m³ · 30 分钟平均": "参照濃度 0.100 mg/m³ · 30分平均",
  "参考浓度 0.080 mg/m³ · 1 小时平均": "参照濃度 0.080 mg/m³ · 1時間平均",
  "参考浓度 0.055 mg/m³ · 1 小时急性 REL": "参照濃度 0.055 mg/m³ · 1時間急性REL",
  "甲醛 · WHO 2010 默认分档（mg/m³）": "ホルムアルデヒド · WHO 2010既定区分（mg/m³）",
  "甲醛 WHO 六档图示": "ホルムアルデヒド WHO 6段階スケール",
  "甲醛 · GB/T 18883—2022 分档（mg/m³）": "ホルムアルデヒド · GB/T 18883—2022区分（mg/m³）",
  "甲醛 GB/T 六档图示": "ホルムアルデヒド GB/T 6段階スケール",
  "甲醛 · 加州 OEHHA 2008 分档（mg/m³）": "ホルムアルデヒド · カリフォルニアOEHHA 2008区分（mg/m³）",
  "甲醛 OEHHA 六档图示": "ホルムアルデヒド OEHHA 6段階スケール",
  "加州 OEHHA 2008": "カリフォルニア OEHHA 2008",
  "第三类": "カテゴリー3",
  "声光": "音・光",
  "噪声提示帮助判断当前环境是否安静；照度提示说明当前光线更接近哪类住宅活动需要。两者分别显示，不合成一个分数。": "騒音案内は現在の環境が静かかを判断する助けになります。照度案内は、現在の光がどの住宅活動に近いかを示します。両者は別々に表示し、一つのスコアには統合しません。",
  "噪声": "騒音",
  "光照 / 照度": "光 / 照度",
  "噪声 · dB(A)": "騒音 · dB(A)",
  "住宅与睡眠场景使用相同的四档提示，睡眠场景的边界更严格。": "住宅と睡眠では同じ4段階を使い、睡眠の境界をより厳しく設定します。",
  "住宅": "住宅",
  "安静": "静か",
  "偏吵": "ややうるさい",
  "嘈杂": "うるさい",
  "很吵": "非常にうるさい",
  "睡眠": "睡眠",
  "住宅噪声四档图示": "住宅騒音4段階スケール",
  "睡眠噪声四档图示": "睡眠騒音4段階スケール",
  "照度 · lx": "照度 · lx",
  "颜色从暗到亮表示适合的活动，并不表示好坏；当前算法没有“过亮”评级。": "暗い色から明るい色への変化は適した活動を示し、良し悪しではありません。現在のアルゴリズムには「明るすぎる」評価はありません。",
  "低照环境": "低照度環境",
  "约 54 以下": "約54以下",
  "氛围照明": "雰囲気照明",
  "约 54–108": "約54–108",
  "日常活动": "日常活動",
  "约 108–215": "約108–215",
  "阅读学习": "読書・学習",
  "约 215–323": "約215–323",
  "专注活动": "集中作業",
  "约 323–538": "約323–538",
  "精细作业": "精密作業",
  "约 538 以上": "約538以上",
  "照度六档活动提示": "照度6段階活動案内",
  "照度不是“越高越好”。": "照度は高いほど良いとは限りません。",
  "分界参考 RP-11-26 的住宅任务照度层级，并换算为便于连续显示的活动提示。设备的单点瞬时读数不能代表整个房间达到照明标准。": "境界はRP-11-26の住宅タスク照度レベルを参照し、連続表示しやすい活動案内に換算しています。機器の一点の瞬時値だけでは、部屋全体が照明基準を満たすとは判断できません。",
  "评级的依据来源是什么？": "評価の根拠はどこから来ているのか？",
  "本指南的评级依据来自国际组织、政府部门和专业机构发布的标准与指南。我们根据不同环境指标选取相应的计算方法、分级阈值或参考值，并转换为易于理解的提示。下方列出每项依据的发布机构、主要内容，以及它在本指南中的具体用途。": "本ガイドの評価は、国際機関、政府機関、専門団体が公表する規格や指針を根拠としています。環境指標ごとに、関連する計算方法、評価しきい値、または参照値を選び、分かりやすい案内に変換しています。以下では、各根拠の発行機関、主な内容、本ガイドでの使い方を示します。",
  "用于分析和解释热环境，规定 PMV、PPD 等热舒适评价方法。": "温熱環境の分析と解釈に用い、PMV、PPDなどの評価方法を規定します。",
  "本项目使用 PMV/PPD 计算方法，结果用于冷热感提示。": "本プロジェクトはPMV/PPD計算方法を温冷感案内に使用します。",
  "ASHRAE Standard 55 七点标尺": "ASHRAE Standard 55 7段階尺度",
  "用“冷、凉、稍凉、中性、稍暖、暖、热”描述从 −3 到 +3 的主观热感觉。": "−3から+3までの主観的温冷感を、寒い、涼しい、やや涼しい、中立、やや暖かい、暖かい、暑いで表します。",
  "本项目采用这七个名称呈现 PMV，不据此单独宣称符合整项标准。": "本プロジェクトはこの7名称でPMVを表示しますが、それだけで規格全体への適合を主張するものではありません。",
  "美国 EPA 湿度指南": "米国EPA湿度ガイド",
  "面向住宅防潮和霉菌控制，建议室内相对湿度约为 30%–50%，并保持在 60% 以下。": "住宅の防湿とカビ対策として、室内相対湿度を約30%–50%、かつ60%未満に保つことを推奨します。",
  "本项目将其作为可选湿度提示依据。": "本プロジェクトでは選択可能な湿度案内の根拠とします。",
  "德国 UBA 湿度指南": "ドイツUBA湿度ガイド",
  "从住宅通风和防潮角度建议全年保持约 40%–60%RH。": "住宅の換気と防湿の観点から、年間を通じて約40%–60%RHを推奨します。",
  "本项目将 40%–60%RH 作为默认适宜范围。": "本プロジェクトは40%–60%RHを既定の適正範囲とします。",
  "欧洲环境署以污染物浓度给出六档空气质量指数，便于公众理解短期空气状况。": "欧州環境機関が汚染物質濃度に基づく6段階指数を示し、短期的な空気状態を伝えます。",
  "本项目采用其 PM2.5、PM10 六档作为默认颗粒物评级。": "本プロジェクトはPM2.5とPM10の6段階を既定の粒子状物質評価に使用します。",
  "德国 UBA 2008 CO₂ 指导值": "ドイツUBA 2008 CO₂指針値",
  "WHO 2010 室内空气质量指南": "WHO 2010 室内空気質ガイドライン",
  "针对多种室内污染物给出健康参考，其中甲醛参考浓度为 0.10 mg/m³、30 分钟平均。": "複数の室内汚染物質について健康上の参照値を示し、ホルムアルデヒドは0.10 mg/m³の30分平均です。",
  "本项目将其作为甲醛默认依据，并围绕参考浓度映射六档。": "本プロジェクトはホルムアルデヒドの既定根拠とし、参照濃度を中心に6段階へ対応付けます。",
  "中国室内空气质量标准，规定室内污染物限值及检验方法，甲醛限值为 0.08 mg/m³、1 小时平均。": "中国の室内空気質基準で、汚染物質の限度値と試験方法を定め、ホルムアルデヒドは0.08 mg/m³の1時間平均です。",
  "本项目将其作为可选甲醛依据。": "本プロジェクトでは選択可能なホルムアルデヒドの根拠とします。",
  "加州健康风险评估机构发布的甲醛参考暴露水平，其中 1 小时急性参考值为 0.055 mg/m³。": "カリフォルニア州の健康リスク評価機関によるホルムアルデヒド参照曝露レベルで、1時間急性参照値は0.055 mg/m³です。",
  "本项目将其作为可选甲醛依据；它不是美国联邦标准。": "本プロジェクトでは選択可能な根拠としますが、米国連邦基準ではありません。",
  "WHO《社区噪声指南》": "WHO『地域騒音ガイドライン』",
  "总结环境噪声对健康和生活的影响，并按住宅、睡眠等场景给出长期等效声级参考。": "環境騒音が健康と生活に与える影響をまとめ、住宅、睡眠などの場面別に長期等価騒音レベルの参考値を示します。",
  "设备按相应测量时间处理读数后生成住宅与睡眠提示；正式达标判定仍须满足完整测量条件。": "機器は該当する測定時間で読み値を処理して住宅・睡眠の案内を生成します。正式な適合判定には、完全な測定条件を満たす必要があります。",
  "面向住宅室内外照明，按空间、活动和任务面给出推荐照度及照明设计原则。": "住宅の屋内外照明について、空間、活動、作業面別に推奨照度と照明設計原則を示します。",
  "本项目选取任务照度层级，换算成六档住宅活动提示。": "本プロジェクトは作業照度レベルを選び、住宅活動の6段階案内へ換算します。",
  "使用边界：": "利用上の制限：",
  "本指南用于解释产品评级，不替代专业检测、医疗建议或法规合规结论。完整出处和算法边界请参阅项目技术文档。": "本ガイドは製品評価を説明するもので、専門測定、医療助言、法令適合判定の代わりにはなりません。完全な出典とアルゴリズムの範囲はプロジェクト文書を参照してください。",
  "环境指标解读": "環境指標の読み解き",
  "指标解读": "指標の読み解き",
  "评级指南": "評価ガイド",
  "评级方法": "評価方法",
  "查看指标解读": "指標の読み解きを見る",
  "紫外线指数": "紫外線指数",
  "低": "低い",
  "中": "中程度",
  "高": "高い",
  "极高": "非常に高い",
  "一页看懂热舒适度、空气质量、声光与室外环境的评级标准。": "温熱快適性、空気質、音と光、屋外環境の評価基準を1ページで確認できます。",
  "室外环境": "屋外環境",
  "第四类": "第4分野",
  "室外空气污染物": "屋外の大気汚染物質",
  "O₃、CO、SO₂ 和 NO₂ 按各自的标准和平均时段单独评级。室外 PM2.5 和 PM10 可参考上方的颗粒物分档。室外读数不影响室内空气质量评级。": "O₃、CO、SO₂、NO₂はそれぞれの基準と平均時間で評価します。屋外のPM2.5とPM10は上の粒子状物質の区分をご覧ください。屋外の測定値は室内の空気質評価に影響しません。",
  "臭氧 O₃": "オゾン O₃",
  "一氧化碳 CO": "一酸化炭素 CO",
  "二氧化硫 SO₂": "二酸化硫黄 SO₂",
  "紫外线指数 UVI": "紫外線指数 UVI",
  "WHO 紫外线指数五档图示": "WHO紫外線指数の5段階図",
  "参考 WHO《全球太阳紫外线指数：实用指南》。指数越高，太阳紫外线对皮肤和眼睛造成损伤的潜在风险越高。UVI 与照度 lux 不可互相换算。": "WHO『世界太陽紫外線指数 実用ガイド』に基づきます。指数が高いほど皮膚と目への影響の可能性が高くなります。UVIと照度luxは換算できません。",
  "很高": "非常に高い",
  "绿色": "緑",
  "黄色": "黄",
  "橙色": "オレンジ",
  "红色": "赤",
  "紫色": "紫",
  "WHO 全球太阳紫外线指数": "WHO世界太陽紫外線指数",
  "全球太阳紫外线指数实用指南给出五档暴露等级、报告口径和基本颜色。": "世界太陽紫外線指数実用ガイドは5段階の曝露区分、報告方法、基本色を示します。",
  "本项目按其五档对已获得的 UVI 评级，不从照度估算紫外线。": "本プロジェクトは取得済みUVIを5段階で評価し、照度から紫外線を推定しません。",
  "臭氧按所选标准的平均时间评级；各标准使用的浓度单位不同。": "オゾンは選択した基準の平均時間と単位で評価します。",
  "CO 可选中国实时报或美国 AQI；欧洲 EEA 空气质量指数没有 CO 六档。": "COは中国の速報または米国AQIから選べます。EEA指数にCOの6段階はありません。",
  "SO₂ 的中国标准区分实时报与日报；美国 EPA 同时需要 1 小时和 24 小时值。": "中国のSO₂基準は速報と日報を区別し、EPAでは1時間値と24時間値の両方が必要です。",
  "选择 O₃ 评级标准": "O₃の基準を選択",
  "选择 CO 评级标准": "COの基準を選択",
  "选择 SO₂ 评级标准": "SO₂の基準を選択",
  "欧洲 EEA": "欧州 EEA",
  "中国 HJ 633—2026 · 实时报": "中国 HJ 633—2026・速報",
  "中国 HJ 633—2026 · 日报": "中国 HJ 633—2026・日報",
  "1 小时平均 · μg/m³": "1時間平均・μg/m³",
  "实时报 1 小时平均 · μg/m³": "速報1時間平均・μg/m³",
  "8 小时平均，可结合 1 小时平均 · ppm": "8時間平均、1時間平均も併用可・ppm",
  "实时报 1 小时平均 · mg/m³": "速報1時間平均・mg/m³",
  "8 小时平均 · ppm": "8時間平均・ppm",
  "24 小时平均 · μg/m³": "24時間平均・μg/m³",
  "1 小时及 24 小时平均 · ppb": "1時間・24時間平均・ppb",
  "小数按连续区间比较；各档上限包含在本档。": "小数値は連続区間で比較し、各区分の上限を含みます。",
  "评级前将浓度修约为整数；此处是实时报 1 小时口径，不是日报口径。": "評価前に整数に丸めます。速報の1時間値で、日報の基準ではありません。",
  "浓度先截断至三位小数。图示前五档列出 8 小时值；有效的 1 小时值也可能提高等级。8 小时值 >0.200 且无可用 1 小时等级时，结果未知。": "小数第3位で切り捨てます。最初の5区分は8時間値で、有効な1時間値により評価が上がる場合があります。8時間値が0.200を超え、1時間評価がない場合は不明です。",
  "评级前将浓度修约至 0.1 mg/m³。急性风险告警应单独处理。": "評価前に0.1 mg/m³に丸めます。急性リスク警報は別途扱います。",
  "评级前将浓度截断至 0.1 ppm。急性风险告警应单独处理。": "評価前に0.1 ppmで切り捨てます。急性リスク警報は別途扱います。",
  "评级前修约为整数。一小时值超过 800 μg/m³ 时仍归入“差”，不会产生后两档。": "整数に丸めます。1時間値が800 μg/m³を超えても「悪い」で、最後の2段階は使いません。",
  "评级前修约为整数；此处使用 24 小时平均值。": "整数に丸めます。このパネルは24時間平均値を使います。",
  "两个时段值都必需，并先截断至整数 ppb；任一无效时结果未知。用于官方日报时，1 小时值应为当日最大一小时浓度。": "両方の値が必要で、整数ppbに切り捨てます。無効な値は不明です。公式日報では当日の最大1時間濃度を使います。",
  "不产生": "該当なし",
  "1 小时 ≥0.405": "1時間 ≥0.405",
  "1h 186–304；或 1h ≥305、24h <305": "1時間 186–304、または1時間 ≥305 かつ24時間 <305",
  "臭氧 O₃ 欧洲 EEA 六档图示": "オゾン O₃・EEA 6段階",
  "臭氧 O₃ 中国 HJ 633—2026 六档图示": "オゾン O₃・中国 HJ 6段階",
  "臭氧 O₃ 美国 EPA AQI 六档图示": "オゾン O₃・米国 EPA 6段階",
  "一氧化碳 CO 中国 HJ 633—2026 六档图示": "CO・中国 HJ 6段階",
  "一氧化碳 CO 美国 EPA AQI 六档图示": "CO・米国 EPA 6段階",
  "二氧化硫 SO₂ 欧洲 EEA 六档图示": "SO₂・EEA 6段階",
  "二氧化硫 SO₂ 中国 HJ 633—2026 · 实时报 六档图示": "SO₂・中国 HJ 速報",
  "二氧化硫 SO₂ 中国 HJ 633—2026 · 日报 六档图示": "SO₂・中国 HJ 日報",
  "二氧化硫 SO₂ 美国 EPA AQI 六档图示": "SO₂・米国 EPA 6段階",
  "参考德国 UBA 2008 CO₂ 指导值。浓度升高时，提示留意并加强通风。": "ドイツUBAの2008年CO₂指針を参照し、濃度の上昇に応じて換気を案内します。",
  "逐项了解环境指标的分档边界、可选标准与评级结果。": "各環境指標の評価区分、選択できる基準と結果を確認できます。",
  "找到你关注的指标，查看读数如何分档、可选标准有何不同，以及评级结果代表什么。图标和色值收录在设计参考中。": "気になる指標の評価区分、基準の違い、結果の意味を確認できます。アイコンと色の値はデザイン資料にまとめています。",
  "紫外线五档的状态色和图示色采用 WHO 指定的 RGB 原值；标签背景、文字色及未知配色为产品设计值。当前未提供独立的紫外线状态色 API。": "紫外線の5段階の状態色とグラフ色はWHO指定のRGB値です。ラベル背景、文字色、不明の配色は製品のデザイン値です。現在、専用の紫外線状態色APIはありません。",
  "五档 + 未知": "5段階＋不明",
  "WHO 配色规范 ↗": "WHO配色仕様 ↗",
  "按 WHO 建议，UVI 对公众报告时取最近整数；预报或报告至少应标明当日最大值，当前值与当日最大值应分开标注。标签使用便于阅读的浅色背景和深色文字，具体配色见设计参考。": "WHOはUVIを最も近い整数で報告し、少なくとも日最大値を示すよう勧めています。現在値と日最大値は区別してください。ラベルには読みやすい淡い背景と濃い文字を使い、配色の詳細はデザイン資料にまとめています。",
  "开发参考": "開発者ガイド",
  "设计参考": "デザイン資料",
  "二氧化氮 NO₂": "二酸化窒素 NO₂",
  "尾气赭红": "排気テラコッタ",
  "空气质量指数": "大気質指数",
  "示例 · AQI 125": "例 · AQI 125",
  "选择 AQI 标准": "AQIの基準を選択",
  "AQI 来自当地发布的室外空气质量报告。请按报告采用的标准查看等级，并确认地点和更新时间。即使指数相同，中美两套标准对应的污染物浓度也可能不同。": "地域の大気情報に記載された基準を選び、観測場所と更新時刻を確認してください。同じAQIでも、中国と米国では汚染物質の濃度が異なる場合があります。",
  "出门前，先看当地的 AQI，了解空气质量。想知道哪种污染物影响更大，或是否需要防晒，可以分别查看污染物浓度和紫外线指数。": "外出前に地域のAQIで空気の状態を確認しましょう。何が空気を汚しているかは物質ごとの濃度で、日焼け対策が必要かどうかは紫外線指数で確認できます。",
  "关联指标": "関連指標",
  "冷热感（PMV）": "温冷感（PMV）",
  "热不满意率（PPD）": "予測不満足者率（PPD）",
  "温度、相对湿度（计算输入）": "温度・相対湿度（計算入力）",
  "甲醛（HCHO）": "ホルムアルデヒド（HCHO）",
  "六档配色": "6段階の配色",
  "说明": "説明",
  "解读": "解説",
  "建议": "アドバイス",
  "中国和美国 AQI 共用一个图标。展示读数时，图标可随等级变色。以下色值为产品设计用色。": "中国と米国のAQIは同じアイコンを使います。数値と並べるときは、段階に合わせて色を変えられます。以下は製品用の配色です。"
};
  Object.assign(EN, window.ENV_DESIGN_I18N?.en);
  Object.assign(JA, window.ENV_DESIGN_I18N?.ja);
  Object.assign(window.ENV_GUIDE_ZH_HANT, window.ENV_DESIGN_I18N?.["zh-Hant"]);
  const localeAliases = { "zh-cn": "zh-Hans", "zh-sg": "zh-Hans", "zh-tw": "zh-Hant", "zh-hk": "zh-Hant", "zh-hant": "zh-Hant", "zh-hans": "zh-Hans", en: "en", ja: "ja", "ja-jp": "ja" };
  const requested = new URLSearchParams(window.location.search).get("lang");
  const languageTag = (requested || "zh-Hans").toLowerCase();
  const language = localeAliases[languageTag] || ({de: "de", ru: "ru"})[languageTag.split("-")[0]] || "zh-Hans";
  const localizedCopy = window.ENV_GUIDE_EUROPEAN?.[language];
  const locale = localizedCopy ? "en" : language;
  const dictionaries = { "zh-Hant": window.ENV_GUIDE_ZH_HANT || {}, en: EN, ja: JA };
  const dictionary = dictionaries[locale] || {};

  const translate = (value) => {
    if (!value) return value;
    const match = value.match(/^(\s*)(.*?)(\s*)$/s);
    const prefix = match?.[1] || "";
    const core = match?.[2] || value;
    const suffix = match?.[3] || "";
    let translated = dictionary[core];
    const colorTitle = core.match(/^(浅色背景|状态色) (#[0-9a-f]{6})$/i);
    if (colorTitle) translated = (dictionary[colorTitle[1]] ?? colorTitle[1]) + " " + colorTitle[2];
    if (translated == null && locale === "en" && core.startsWith("状态色 ")) translated = core.replace("状态色 ", "Status color ");
    if (translated == null && locale === "ja" && core.startsWith("状态色 ")) translated = core.replace("状态色 ", "状態色 ");
    if (translated == null && locale === "en" && core.includes(" 至 ")) translated = core.replace(" 至 ", " to ");
    if (translated == null && locale === "ja" && core.includes(" 至 ")) translated = core.replace(" 至 ", "～");
    return `${prefix}${translated ?? core}${suffix}`;
  };

  if (locale !== "zh-Hans") {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.parentElement?.closest('script, style, option, [translate="no"], [data-copy-key]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => { node.nodeValue = translate(node.nodeValue); });
    document.querySelectorAll("[aria-label], [title], meta[name='description'], meta[name='apple-mobile-web-app-title']").forEach((element) => {
      ["aria-label", "title", "content"].forEach((attribute) => {
        if (element.hasAttribute(attribute)) element.setAttribute(attribute, translate(element.getAttribute(attribute)));
      });
    });
    document.title = translate(document.title);
  }

  const developerContent = document.querySelector('[data-developer-content]');
  if (developerContent && window.ENV_DEVELOPER_CONTENT?.[language]) {
    developerContent.innerHTML = window.ENV_DEVELOPER_CONTENT[language];
    const title = locale === 'en' ? 'Developer Guide' : locale === 'ja' ? '開発者ガイド' : locale === 'zh-Hant' ? '開發參考' : '开发参考';
    document.title = title;
    const metadata = window.ENV_DEVELOPER_META?.[language];
    if (metadata) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', metadata.description);
      document.querySelector('meta[name="apple-mobile-web-app-title"]')?.setAttribute('content', metadata.title);
    }
  }
  const siteNames = {
    "zh-Hans": "青萍环境评级指南",
    "zh-Hant": "青萍環境評級指南",
    en: "Qingping Environmental Rating Guide",
    ja: "Qingping 環境評価ガイド"
  };
  const pageNames = {
    "indicators.html": {"zh-Hans":"环境指标解读","zh-Hant":"環境指標解讀",en:"Environmental Metrics Explained",ja:"環境指標の読み解き"},
    "design.html": {"zh-Hans":"设计参考","zh-Hant":"設計參考",en:"Design Reference",ja:"デザイン資料"},
    "developer.html": {"zh-Hans":"开发参考","zh-Hant":"開發參考",en:"Developer Guide",ja:"開発者ガイド"}
  };
  const siteName = siteNames[locale];
  const pageName = pageNames[window.location.pathname.split('/').pop()]?.[locale];
  document.title = pageName ? `${pageName}${locale === 'en' ? ' | ' : '｜'}${siteName}` : siteName;
  document.querySelector('meta[name="apple-mobile-web-app-title"]')?.setAttribute('content', siteName);
  document.querySelectorAll('.brand > span').forEach(node => { node.textContent = siteName; });
  const homeLabel = locale === 'en' ? `${siteName} home` : locale === 'ja' ? `${siteName} ホーム` : `${siteName}首頁`;
  document.querySelector('.brand')?.setAttribute('aria-label', locale === 'zh-Hans' ? `${siteName}首页` : homeLabel);
  document.documentElement.lang = locale === "zh-Hans" ? "zh-CN" : locale === "zh-Hant" ? "zh-Hant" : locale;
  document.querySelectorAll("[data-copy-key]").forEach((element) => {
    const copy = window.ENV_METRIC_COPY?.[language]?.[element.dataset.copyKey];
    if (copy != null) element.textContent = copy;
  });
  // These website catalogs use the rendered English copy as their source.
  if (localizedCopy) {
    const localize = text => text.replace(/^(\s*)(.*?)(\s*)$/s, (_, start, core, end) =>
      start + (localizedCopy[core] ?? core.replace(/^(Light background|Status color)( #[0-9a-f]{6})$/i, (_, label, hex) => (localizedCopy[label] ?? label) + hex)) + end);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.parentElement.closest('script, style, pre, code, [data-language], [data-copy-key], [data-developer-content]')) {
        node.nodeValue = localize(node.nodeValue);
      }
    }
    document.title = localize(document.title);
    document.documentElement.lang = language;
    for (const node of document.querySelectorAll('[aria-label], [title], meta[name="description"], meta[name="apple-mobile-web-app-title"]')) {
      for (const attr of ['aria-label', 'title', 'content']) {
        if (node.hasAttribute(attr)) node.setAttribute(attr, localize(node.getAttribute(attr)));
      }
    }
  }
  document.querySelectorAll('a[href^="index.html"], a[href^="indicators.html"], a[href^="design.html"], a[href^="developer.html"]').forEach((link) => {
    const destination = new URL(link.getAttribute("href"), window.location.href);
    if (language === "zh-Hans") destination.searchParams.delete("lang");
    else destination.searchParams.set("lang", language);
    link.href = `${destination.pathname.split("/").pop()}${destination.search}${destination.hash}`;
  });
  // Keep the navigation labels and destinations while allowing different sentence structures.
  const introduction = document.querySelector('.method-page .hero-grid > div:first-child');
  if (introduction && language !== 'zh-Hans') {
    const [lead, before, after, end, source] = {
      'zh-Hant': ['青萍環境評級專案面向環境科學從業者、研究人員與愛好者，也幫助每一位關心周遭環境的人讀懂監測數據。', '使用者可在', '查看介面範例，在', '了解如何整合評級演算法。', '在 GitHub 上查看原始碼'],
      en: ['Qingping’s environmental rating project helps environmental science professionals, researchers, enthusiasts and anyone curious about their surroundings make sense of sensor readings.', 'Users can explore interface examples in the ', ' and learn how to integrate the algorithms in the ', '.', 'View source on GitHub'],
      ja: ['青萍の環境評価プロジェクトは、環境科学の実務者や研究者、愛好家をはじめ、身近な環境に関心のある方が測定値を読み解くためのものです。', 'ご利用の方は、画面例を「', '」、評価機能の組み込み方を「', '」でご覧ください。', 'GitHub でソースコードを見る'],
      de: ['Das Qingping-Projekt zur Umweltbewertung hilft Fachleuten aus Umweltpraxis und Forschung, Hobbyforschenden und allen Umweltinteressierten, Messwerte einzuordnen.', 'Nutzerinnen und Nutzer finden Beispiele für Benutzeroberflächen im ', ' und Hinweise zur Integration der Algorithmen im ', '.', 'Quellcode auf GitHub ansehen'],
      ru: ['Проект Qingping помогает специалистам в области экологии, исследователям, энтузиастам и всем, кто интересуется окружающей средой, разобраться в показаниях датчиков.', 'Пользователи найдут примеры интерфейсов в разделе «', '», а инструкции по интеграции алгоритмов — в разделе «', '».', 'Исходный код на GitHub']
    }[language];
    const audience = introduction.querySelector('.audience');
    const [design, developer] = audience.querySelectorAll('a');
    introduction.querySelector('.lead').textContent = lead;
    audience.replaceChildren(before, design, after, developer, end);
    introduction.querySelector('.project-source span').textContent = source;
  }
  const scrollKey = "environment-language-scroll";
  document.querySelectorAll("[data-language]").forEach((link) => {
    const targetLanguage = link.dataset.language;
    const destination = new URL(window.location.href);
    if (targetLanguage === "zh-Hans") destination.searchParams.delete("lang");
    else destination.searchParams.set("lang", targetLanguage);
    link.href = `${destination.pathname}${destination.search}${destination.hash}`;
    if (targetLanguage === language) link.setAttribute("aria-current", "true");
    link.addEventListener("click", (event) => {
      if (targetLanguage === language) { event.preventDefault(); return; }
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      try { sessionStorage.setItem(scrollKey, JSON.stringify({ path: destination.pathname, bottom: document.documentElement.scrollHeight - window.innerHeight - window.scrollY })); } catch {}
    });
  });
  try {
    const saved = JSON.parse(sessionStorage.getItem(scrollKey) || "null");
    sessionStorage.removeItem(scrollKey);
    if (saved?.path === window.location.pathname) {
      window.addEventListener("load", () => {
        window.scrollTo({ top: document.documentElement.scrollHeight - window.innerHeight - saved.bottom, behavior: "instant" });
      }, { once: true });
    }
  } catch {}
})();
