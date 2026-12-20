# Texte für alle Plattformen

Im Verzeichnis `content/` liegen die Beschreibungen der Messgrößen und die Texte zu den Bewertungsstufen. Die sechs Sprachdateien (`zh-Hans`, `zh-Hant`, `en`, `ja`, `de`, `ru`) verwenden dieselben Schlüssel. Speichern Sie Texte als UTF-8 ohne HTML oder feste Zeilenumbrüche für das Layout.

- Zeigen Sie die Bedeutung direkt unter dem Namen der Messgröße in einem Absatz an. Verbinden Sie `description` und das nicht leere Feld `advice` im Deutschen, Englischen und Russischen mit einem Leerzeichen, im Chinesischen und Japanischen ohne Leerzeichen.
- Unter `ratings` steht für jede Stufe ein Name (`label`) sowie ein kurzer (`summary`) und ein ausführlicher Hinweis (`detail`). Formulieren Sie die Kurzfassung so, dass sie auf kleinen Displays für sich verständlich ist.
- `manifest.json` ordnet Messgrößen und Stufen den C-Enumerationen zu. `temperature` beschreibt die Lufttemperatur, `pmv` die sieben Stufen des Wärmeempfindens. `outdoor_temperature` beschreibt die aktuelle Außentemperatur in zwölf Stufen. `outdoor_humidity` beschreibt die relative Außenluftfeuchte in drei Stufen. `voc_index` hat vier relative Stufen.

Für Feinstaub im Freien verwenden Sie `outdoor_pm25` und `outdoor_pm10`. Innen- und Außenwerte haben dieselben Stufen, Symbole und Farben, aber eigene Beschreibungen und Empfehlungen.

## Texte aktualisieren

Bearbeiten Sie die sechs Sprachdateien. Bei neuen Messgrößen oder Stufen ergänzen Sie auch `manifest.json`. Führen Sie die folgenden Befehle mit Node.js ab Version 18 im Projektverzeichnis aus.

```sh
node scripts/generate-copy.mjs
node scripts/generate-copy.mjs --check
node --test tests/test_environment_copy.mjs
node scripts/package-copy.mjs
node scripts/package-copy.mjs --check
node scripts/generate-developer-page.mjs
node scripts/generate-developer-page.mjs --check
```

Mit `--check` prüfen Sie, ob die erzeugten Dateien aktuell sind. Der Generator prüft Schlüssel und Pflichtfelder. Die Website verwendet die generierten Texte in der Designreferenz.

## Bewertung und Text verknüpfen

Alle Plattformen verwenden dieselben Schlüssel. Für CO₂ sehen sie beispielsweise so aus:

```text
env_co2_name
env_co2_description
env_co2_advice
env_co2_rating_moderate_label
env_co2_rating_moderate_summary
env_co2_rating_moderate_detail
```

Verwenden Sie den Rückgabewert des Bewertungsalgorithmus. Bei CO₂ entspricht `AIR_MODERATE` (3) dem Eintrag `moderate`. Für `AIR_FAIR` (2) gibt es bei CO₂ keine Stufe, daher wird `unknown` verwendet. Die vollständige Zuordnung steht in `manifest.json`. Matter `LevelValue` verwendet eine andere Skala.

Die Web- und C-Funktionen liefern englische Texte, wenn die angeforderte Sprache fehlt. Bei einem unbekannten Textschlüssel bleibt das Ergebnis leer.

## Angaben zu den Standards

Unter `standards` enthält jede Sprachdatei Namen, Kurzbeschreibung und herausgebende Organisation (`name`, `description`, `organization`). Quellen und Websites der Organisationen stehen in `manifest.json`. Bei mehreren Herausgebern lassen sich `organization_1` und `organization_2` getrennt verlinken. Im Web liefert etwa `getStandard('en', 'who_uv_index')` die Texte zum UV-Index. In der Firmware verwenden Sie `env_text_get()`.

## iOS

Fügen Sie `content/generated/ios/EnvironmentCopy.xcstrings` dem App-Target hinzu und aktivieren Sie die unterstützten Sprachen. Der Tabellenname lautet `EnvironmentCopy`. Bei einem Swift-Paket deklarieren Sie den Katalog als Ressource und verwenden das zugehörige Bundle.

```swift
let label = String(localized: "env_co2_rating_moderate_label",
                   table: "EnvironmentCopy")
let detail = String(localized: "env_co2_rating_moderate_detail",
                    table: "EnvironmentCopy")
```

## Android

Übernehmen Sie die sechs Ordner aus `content/generated/android/res/` in `src/main/res/` oder ergänzen Sie den Ressourcenpfad in Gradle. `values/` enthält die englischen Texte.

```kotlin
val label = context.getString(R.string.env_co2_rating_moderate_label)
val detail = context.getString(R.string.env_co2_rating_moderate_detail)
```

## Qingping Web

Laden Sie bei Bedarf einzelne Sprachdateien aus `content/generated/web/`. Alternativ enthält das JavaScript-Modul alle sechs Sprachen und die zugehörigen TypeScript-Deklarationen.

```js
import { getMetric, getRating, getText } from './environment-copy.mjs';

const metric = getMetric('en', 'co2');
const copy = getRating('en', 'co2', 3); // or 'moderate'
// metric.description / metric.advice
// copy.label / copy.summary / copy.detail
const name = getText('en', 'env_co2_name');
```

Unbekannte Messgrößen oder Schlüssel ergeben `null`. Bei einer ungültigen Bewertungsstufe liefert das Modul den Text für „Unbekannt“ zur jeweiligen Messgröße.

## Firmware / LVGL

Kompilieren Sie `c/environment_text.c` mit Ihrem Projekt und nehmen Sie `c/` in den Suchpfad für Header auf. Unter CMake können Sie `environment_text` einbinden. Bei ESP-IDF ergänzen Sie die C-Datei unter `SRCS`.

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

Die Funktion liefert einen statischen UTF-8-Text. Für die Anzeige stellen Sie Schriftart, Breite und Zeilenumbruch in LVGL ein. Unter `content/generated/fonts/` finden Sie Zeichenlisten für den Schriftbau. Ergänzen Sie bei Bedarf Zeichen für Einheiten und andere Bedienelemente.

## Vor der Veröffentlichung

Liefern Sie Sprachdateien, Zuordnungstabelle und erzeugte Ressourcen gemeinsam aus. Prüfen Sie Schriftabdeckung und Zeilenumbrüche auf dem Zielgerät.

## Externe Luftqualitätsindizes

Verwenden Sie `aqi_hj` für China und `aqi_epa` für die USA. Ordnen Sie den Rückgabewert von `outdoor_index_rate()` dem gewählten Standard zu. Im Web entspricht `grade-3` dem Textschlüssel `grade_3`. Der Index stammt von einem externen Anbieter. Zeigen Sie Quelle, Ort, Zeitpunkt und die Art der Angabe (aktueller Wert, Tageswert oder Vorhersage) an.
