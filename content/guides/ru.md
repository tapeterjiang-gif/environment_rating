# Тексты для всех платформ

В каталоге `content/` хранятся описания показателей и рекомендации для каждой ступени шкалы. Во всех шести языковых файлах (`zh-Hans`, `zh-Hant`, `en`, `ja`, `de`, `ru`) используются одинаковые ключи. Сохраняйте текст в UTF-8 без HTML и принудительных переносов строк для вёрстки.

- Под названием показателя выведите его значение одним абзацем. Объедините `description` и непустое поле `advice` через пробел для русского, английского и немецкого языков и без пробела для китайского и японского.
- Для каждой ступени в `ratings` есть название (`label`), краткая рекомендация (`summary`) и подробная (`detail`). Краткая версия должна быть понятна сама по себе на небольшом экране.
- В `manifest.json` заданы соответствия между показателями, ступенями шкал и перечислениями C. Ключ `temperature` описывает температуру воздуха, а `pmv` — семь градаций теплового ощущения. Ключ `outdoor_temperature` описывает текущую температуру на улице по 12 градациям. `outdoor_humidity` описывает относительную влажность на улице по трём градациям. У `voc_index` четыре относительных уровня.

Для уличных показаний используйте `outdoor_pm25` и `outdoor_pm10`. Шкалы, значки и цвета для улицы и помещения совпадают, а описания и рекомендации различаются.

## Обновление текстов

Отредактируйте шесть языковых файлов. При добавлении показателя или градации обновите и `manifest.json`. Выполните команды в корне проекта с Node.js версии 18 или новее.

```sh
node scripts/generate-copy.mjs
node scripts/generate-copy.mjs --check
node --test tests/test_environment_copy.mjs
node scripts/package-copy.mjs
node scripts/package-copy.mjs --check
node scripts/generate-developer-page.mjs
node scripts/generate-developer-page.mjs --check
```

Параметр `--check` проверяет актуальность файлов. При генерации проверяются ключи и обязательные поля. На странице для дизайнеров используются тексты из этих же ресурсов.

## Как подобрать текст по результату оценки

На всех платформах действуют одни и те же ключи. Например, для CO₂:

```text
env_co2_name
env_co2_description
env_co2_advice
env_co2_rating_moderate_label
env_co2_rating_moderate_summary
env_co2_rating_moderate_detail
```

Используйте результат функции оценки. Для CO₂ значение `AIR_MODERATE` (3) соответствует ключу `moderate`. Ступени `AIR_FAIR` (2) у CO₂ нет, поэтому возвращается `unknown`. Полное соответствие приведено в `manifest.json`. Атрибут Matter `LevelValue` использует другую шкалу.

Если запрошенный язык недоступен, функции Web и C возвращают английский текст. При неизвестном текстовом ключе результат пуст.

## Описание стандартов

В разделе `standards` каждого языкового файла указаны название, описание и организация, выпустившая стандарт (`name`, `description`, `organization`). Источники и сайты организаций перечислены в `manifest.json`. Для нескольких организаций предусмотрены отдельные ссылки по ключам `organization_1` и `organization_2`. Для УФ-индекса в Web можно вызвать `getStandard('en', 'who_uv_index')`, а в прошивке — `env_text_get()`.

## iOS

Добавьте `content/generated/ios/EnvironmentCopy.xcstrings` в целевой модуль приложения и включите поддерживаемые языки. Имя таблицы — `EnvironmentCopy`. В пакете Swift объявите каталог ресурсом и укажите соответствующий bundle.

```swift
let label = String(localized: "env_co2_rating_moderate_label",
                   table: "EnvironmentCopy")
let detail = String(localized: "env_co2_rating_moderate_detail",
                    table: "EnvironmentCopy")
```

## Android

Скопируйте шесть каталогов из `content/generated/android/res/` в `src/main/res/` или добавьте путь к ресурсам в Gradle. В `values/` находятся английские строки.

```kotlin
val label = context.getString(R.string.env_co2_rating_moderate_label)
val detail = context.getString(R.string.env_co2_rating_moderate_detail)
```

## Qingping Web

Чтобы загружать только нужный язык, используйте отдельные файлы из `content/generated/web/`. Модуль JavaScript содержит все шесть языков и поставляется с объявлениями типов TypeScript.

```js
import { getMetric, getRating, getText } from './environment-copy.mjs';

const metric = getMetric('en', 'co2');
const copy = getRating('en', 'co2', 3); // or 'moderate'
// metric.description / metric.advice
// copy.label / copy.summary / copy.detail
const name = getText('en', 'env_co2_name');
```

Для неизвестного показателя или ключа модуль возвращает `null`. При недопустимой градации возвращается текст «Нет данных» для этого показателя.

## Прошивка / LVGL

Включите `c/environment_text.c` в сборку и добавьте `c/` в путь поиска заголовков. В CMake можно подключить `environment_text`, а в ESP-IDF — добавить C-файл в `SRCS`.

```c
#include "air_quality_rating.h"
#include "environment_text.h"

/* Obtain rating from the algorithm for the selected standard. */
air_quality_t rating = AIR_MODERATE;
const char *text = env_text_get_rating("en", "co2", rating, "summary");
if (text != NULL) {
    lv_label_set_text(label, text);
}
```

Функция возвращает строку UTF-8 со статическим временем жизни. Шрифт, ширину поля и перенос строк настройте в LVGL. В `content/generated/fonts/` находятся наборы символов для сборки шрифтов. При необходимости добавьте символы для единиц измерения и элементов интерфейса.

## Перед выпуском

Включите в поставку языковые файлы, таблицу соответствий и созданные ресурсы. Проверьте перенос строк и отображение символов на устройстве.

## Внешние индексы качества воздуха

Используйте `aqi_hj` для Китая и `aqi_epa` для США. Подбирайте текст по результату `outdoor_index_rate()` для выбранного стандарта. В Web значению `grade-3` соответствует ключ `grade_3`. Индекс поступает от внешнего поставщика. Указывайте источник, место, время обновления и тип данных — текущее значение, суточное значение или прогноз.
