import { createEnvironmentRating } from '../web/dist/index.js';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const read=path=>readFile(resolve(root,path),'utf8');
const check=process.argv.includes('--check');
const escape=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const languageOrder=['zh-Hans','zh-Hant','en','ja','de','ru'];
const titles=['开发参考','開發參考','Developer Guide','開発者ガイド','Entwicklerhandbuch','Руководство разработчика'];
const strings=JSON.parse(await read('site/reference.json'));
const labels={};
const locales={};
for(const [i,locale] of languageOrder.entries()){
  labels[locale]={};
  for(const [key,values] of Object.entries(strings)){
    if(values.length!==6 || !values[i]) throw Error('Missing reference text: '+key);
    labels[locale][key]=values[i];
  }
  locales[locale]={title:titles[i],lead:labels[locale].dev};
}
const repo='https://github.com/tapeterjiang-gif/environment_rating';
const design=JSON.parse(await read('site/dist/downloads/design-index.json'));
const version=JSON.parse(await read('web/package.json')).version;
function external(path,label){
  return `<a target="_blank" rel="noopener noreferrer" href="${repo}${path}">${label} ↗</a>`;
}
function section(id,title,body){
  return `<section class="section" id="${id}"><div class="container"><article class="developer-chapter"><h2>${title}</h2>${body}</article></div></section>`;
}
function platforms(locale){
  const t=labels[locale];
  const examples=[
    ['web','Web','ES Modules · WebAssembly · Node.js 18+','/tree/main/web',`import { createEnvironmentRating } from './web/dist/index.js';
import { getMetric, getRating } from './environment-copy.mjs';

const api = await createEnvironmentRating();
const quality = api.air.co2(1200);
const colors = api.colors.air('co2', quality);
const metric = getMetric('${locale}', 'co2');
const copy = getRating('${locale}', 'co2', quality);
console.log(metric.name, quality, colors, copy.label, copy.detail);`],
    ['swift','Swift','iOS 26+ · Swift Package Manager','/blob/main/Package.swift',`import Foundation
import EnvironmentRating

let quality = AirRating.co2(1200)
let colors = EnvironmentColors.air(.co2, quality: quality)
if quality == .moderate {
    let label = String(localized: "env_co2_rating_moderate_label",
                       table: "EnvironmentCopy")
    let advice = String(localized: "env_co2_rating_moderate_detail",
                        table: "EnvironmentCopy")
    print(label, advice)
}`],
    ['kotlin','Kotlin','Android 13+ · API 33 · AAR','/tree/main/android',`import com.qingping.environmentrating.*

fun example(context: android.content.Context) {
    val quality = AirRating.co2(1200.0)
    val colors = EnvironmentColors.air(EnvironmentParameter.CO2, quality)
    if (quality == AirQuality.MODERATE) {
        val label = context.getString(R.string.env_co2_rating_moderate_label)
        val advice = context.getString(R.string.env_co2_rating_moderate_detail)
        println(label + " · " + advice)
    }
}`],
    ['c','C / C++','C99 · ESP-IDF · Linux · LVGL','/tree/main/c',`#include "environment_color.h"
#include "environment_text.h"
#include <stdio.h>

int main(void) {
    air_quality_t q = air_rate_co2(1200);
    env_rgb_t rgb = env_color_air(ENV_PARAM_CO2, q, ENV_COLOR_PRIMARY);
    const char *label = env_text_get_rating("${locale}", "co2", q, "label");
    const char *advice = env_text_get_rating("${locale}", "co2", q, "detail");
    if (label && advice) printf("%s #%06lX %s\\n", label, (unsigned long)rgb, advice);
    return 0;
}`]
  ];
  return `<div class="platforms">${examples.map(([id,name],i)=>`<button type="button" data-platform="${id}" aria-controls="example-${id}" aria-pressed="${i===0}">${name}</button>`).join('')}</div>`+
    examples.map(([id,name,info,path,code],i)=>`<div class="sample" id="example-${id}" ${i?'hidden':''}><h3>${info}</h3><p>${t[id]}</p><div class="ref-links">${external(path,t.source)}<a href="#downloads">${t.downloads} ↓</a></div><pre><code>${escape(code)}</code></pre></div>`).join('');
}
const content={};
const downloads=JSON.parse(await read('site/dist/downloads/index.json'));
const downloadText={
  de: {"title": "Textressourcen herunterladen", "lead": "Die Pakete enthalten Texte auf Chinesisch (vereinfacht und traditionell), Englisch, Japanisch, Deutsch und Russisch. Wählen Sie das Gesamtpaket oder die Ressourcen für Ihre Plattform.", "labels": ["Gesamtpaket", "iOS", "Android", "Web", "LVGL-Firmware"], "descriptions": ["Sprachdateien, erzeugte Ressourcen und Anleitungen", "String-Katalog EnvironmentCopy.xcstrings", "Android-Textressourcen für sechs Sprachen", "JSON, JavaScript-Modul und TypeScript-Deklarationen", "C-Funktionen, Header und Zeichenlisten"], "action": "ZIP herunterladen"},
  ru: {"title": "Скачать текстовые ресурсы", "lead": "Пакеты содержат тексты на упрощённом и традиционном китайском, английском, японском, немецком и русском языках. Можно скачать полный комплект или ресурсы для одной платформы.", "labels": ["Полный комплект", "iOS", "Android", "Web", "Прошивка LVGL"], "descriptions": ["Исходные тексты, ресурсы для всех платформ и инструкции", "Каталог строк EnvironmentCopy.xcstrings", "Строковые ресурсы Android для шести языков", "JSON, модуль JavaScript и типы TypeScript", "Функции C, заголовки и наборы символов"], "action": "Скачать ZIP"},

  'zh-Hans':{title:'下载文案资源',lead:'每个包均包含简体中文、繁体中文、英文、日语、德语和俄语。完整包包含文案源、评级映射、各端资源与接入说明；也可以只下载所需平台。',labels:['完整资源包','iOS','Android','Web','LVGL 固件'],descriptions:['文案源、全部生成资源与说明文档','EnvironmentCopy.xcstrings 字符串目录','六语言 res 字符串资源','JSON、查询模块与 TypeScript 声明','C 查询接口、枚举头文件与字库字符集'],action:'下载 ZIP'},
  'zh-Hant':{title:'下載文字資源',lead:'每個包都包含簡體中文、繁體中文、英文、日語、德語與俄語。完整包包含文字來源、評級對應、各平台資源與接入說明；也可以只下載需要的平台。',labels:['完整資源包','iOS','Android','Web','LVGL 韌體'],descriptions:['文字來源、全部產生資源與說明文件','EnvironmentCopy.xcstrings 字串目錄','六語言 res 字串資源','JSON、查詢模組與 TypeScript 宣告','C 查詢介面、列舉標頭與字庫字元集'],action:'下載 ZIP'},
  en:{title:'Download copy resources',lead:'Every package includes Simplified Chinese, Traditional Chinese, English, Japanese, German, and Russian. The complete package contains source catalogs, rating mappings, platform resources, and integration guides. You can also download one platform.',labels:['Complete resource package','iOS','Android','Web','LVGL firmware'],descriptions:['Source catalogs, all generated resources, and guides','EnvironmentCopy.xcstrings string catalog','Localized res strings for six languages','JSON, lookup module, and TypeScript declarations','C lookup API, enum headers, and font character lists'],action:'Download ZIP'},
  ja:{title:'テキストリソースのダウンロード',lead:'各パッケージは簡体字中国語、繁体字中国語、英語、日本語、ドイツ語、ロシア語を含みます。完全版にはソース、評価対応表、各プラットフォームのリソースとガイドが含まれます。必要なプラットフォームだけのダウンロードも可能です。',labels:['全リソースパッケージ','iOS','Android','Web','LVGLファームウェア'],descriptions:['ソース、すべての生成リソースとガイド','EnvironmentCopy.xcstrings文字列カタログ','6言語のres文字列リソース','JSON、取得モジュール、TypeScript型宣言','C取得API、列挙型ヘッダーとフォント用文字一覧'],action:'ZIPをダウンロード'}
};
function downloadSection(locale){
  const t=downloadText[locale];
  return '<section class="section" id="downloads"><div class="container"><article class="developer-chapter"><h2>'+t.title+'</h2><p>'+t.lead+'</p><div class="download-grid">'+Object.entries(downloads).map(([id,item],i)=>`<a class="download-card ${id==='all'?'download-complete':''}" href="downloads/${item.file}" download><strong>${t.labels[i]}</strong><span>${t.descriptions[i]}</span><small>${t.action} ↓ · ${Math.ceil(item.bytes/1024)} KB</small></a>`).join('')+'</div></article></div></section>';
}
for(const [locale,meta] of Object.entries(locales)){
  const t=labels[locale];
  const copy=JSON.parse(await read('content/'+locale+'.json'));
  const label=copy.metrics.co2.ratings.moderate.label;
  const groups=t.groups.split(' / ');
  const modules=[
    ['thermal','−40…80 °C · 0…100 %RH','thermal_pmv · thermal_rate_humidity','PMV / PPD · UBA'],
    ['air','CO₂ ppm · PM μg/m³ · HCHO mg/m³','air_rate_co2 · air_rate_pm25 · air_rate_hcho','PM → EEA · HCHO → WHO'],
    ['sound-light','dB(A) · lx','noise_rate · illuminance_rate','WHO · RP-11-26'],
    ['outdoor','°C · %RH · PM2.5 / PM10 μg/m³ · O₃ · CO · SO₂ · NO₂ · UVI · AQI 0…500','outdoor_temperature_rate · outdoor_humidity_rate · air_rate_pm25 · air_rate_pm10 · air_rate_o3_eea · uv_index_rate · outdoor_index_rate','PM → EEA · AQI → HJ / EPA']
  ];
  const cards=modules.map(([id,units,api,standard],i)=>`<a href="indicators.html#${id}"><strong>${groups[i]} ↗</strong><span>${units}</span><code>${api}</code><small>${standard}</small></a>`).join('');
  const assetLabels = {'colors.json': t.colors+' JSON', 'colors.css': t.colors+' CSS', 'icons.zip': t.icons, 'design.zip': t.bundle};
  const files = Object.entries(assetLabels).map(([file, label]) =>
    `<a href="downloads/${file}" download>${label} ↓ · ${Math.ceil(design[file].bytes/1024)} KB</a>`
  ).join('');
  content[locale]=`<section class="interpret-hero"><div class="container interpret-hero-inner"><h1>${meta.title}</h1><p class="lead">${meta.lead}</p></div></section>`+
    section('quick-start',t.start,`<div class="result-flow"><b>CO₂ · 1200 ppm</b><span>Moderate</span><span class="sample-tone">#A59408</span><strong>${label}</strong></div><p>${t.setup}</p>${platforms(locale)}<p class="scope">${t.scope}</p>`)+
    section('inputs',t.inputs,`<p>${t.basis}</p><div class="api-grid">${cards}</div><p>${t.rank} · RH → UBA · PM → EEA · HCHO → WHO 2010</p>`)+
    section('periods',t.periods,`<p>${t.periodHelp}</p><div class="ref-links">${external('/blob/main/c/air_period_rating.h','C / C++ ↗')}${external('/blob/main/web/README.md#时段评级','Web ↗')}${external('/blob/main/apple/Sources/EnvironmentRating/AirPeriodRating.swift','Swift ↗')}${external('/blob/main/android/README.md#时段评级','Android ↗')}</div>`)+
    section('mapping',t.mapping,`<p>${t.keys}</p><pre><code>co2 → name · description · advice
co2.ratings.moderate → label · summary · detail
env_color_parameter → primary · background
env_color_air → status · background · graphic · text</code></pre><p>${t.iconTip}</p><div class="ref-links"><a href="design.html">${t.spec} ↗</a>${files}</div>`)+
    downloadSection(locale)+
    section('versions',t.version,`<div class="ref-links">${external('/tags','Web v'+version+' · Git tags')}${external('/commits/main/','GitHub · main')}${external('/issues','GitHub Issues')}${external('/archive/refs/heads/main.zip','main.zip')}</div><h3>${t.usage}</h3><p>${t.rights}</p><div class="ref-links"><a href="LICENSE.txt">Apache License 2.0</a><a href="https://github.com/tapeterjiang-gif/environment_rating/blob/main/LICENSE-SCOPE.md" target="_blank" rel="noopener noreferrer">LICENSE-SCOPE.md ↗</a>${external('/blob/main/content/README.md','content/README.md')}<a href="downloads/index.json">SHA-256 · JSON</a></div>`);
}
const base=await read('site/dist/index.html');
let head=base.match(/<head>([\s\S]*?)<\/head>/)[1];
head=head.replace(/<title>.*?<\/title>/,'<title>开发参考｜青萍环境评级指南</title>').replace(/(<meta name="description" content=")[^"]*/,'$1'+locales['zh-Hans'].lead).replace(/(<meta name="apple-mobile-web-app-title" content=")[^"]*/,'$1青萍环境评级指南');
head=head.replaceAll('environment_rating/?','environment_rating/developer.html?').replaceAll('environment_rating/"','environment_rating/developer.html"');
head=head.replace(/\?v=[a-f0-9]{12}(?=")/g,'');
// The developer guide supplies its own localized content.
head=head.replace('  <script src="guide-copy.js" defer></script>\n','');
head=head.replace('<script src="i18n.js"','<script src="developer-content.js" defer></script>\n  <script src="i18n.js"');
head=head.replace('<script src="site.js"', '<script src="reference-labels.js" defer></script><script src="reference.js" defer></script>\n  <script src="site.js"');
const header=base.match(/<header class="site-header">[\s\S]*?<\/header>/)[0].replace('<a href="index.html" aria-current="page">','<a href="index.html">').replace('<a href="developer.html">','<a href="developer.html" aria-current="page">');
const footer=base.match(/<footer class="page-footer">[\s\S]*?<\/footer>/)[0];
const page='<!doctype html>\n<html lang="zh-CN">\n<head>'+head+'</head>\n<body class="developer-page">\n<a class="skip-link" href="#main">跳到主要内容</a>\n'+header+'\n<main id="main" data-developer-content translate="no">'+content['zh-Hans']+'</main>\n'+footer+'\n</body>\n</html>\n';
const meta=Object.fromEntries(Object.entries(locales).map(([locale,{title,lead}])=>[locale,{title,description:lead}]));
const palette=JSON.parse(await read('site/dist/downloads/colors.json'));
// Synthetic history ending at 01:00. Changing a live preview must never
// change the completed hour or the previous day's value. The page is static.
const {period} = await createEnvironmentRating();
function pmPreview(id, yesterday, hour) {
  const history = [...Array(1440).fill(yesterday), ...Array(60).fill(hour)];
  return {
    lastHour: period[id](history, {period: 'hour', endMinute: 60}),
    dayReference: period[id](history, {period: 'day', endMinute: 60})
  };
}
const periodPreviews = {
  pm25: pmPreview('pm25', 8, 18),
  pm10: pmPreview('pm10', 24, 60),
  outdoor_pm25: pmPreview('pm25', 12, 28),
  outdoor_pm10: pmPreview('pm10', 32, 75),
  hcho: {halfHour: period.formaldehyde(Array(30).fill(0.04))}
};
const outputs={'site/dist/reference-labels.js':'// Generated from site/reference.json\nwindow.ENV_REFERENCE = '+JSON.stringify(labels)+';\nwindow.ENV_PALETTE = '+JSON.stringify(palette)+';\nwindow.ENV_PERIOD_PREVIEWS = '+JSON.stringify(periodPreviews)+';\n','site/dist/developer.html':page,'site/dist/developer-content.js':'// Generated by scripts/generate-developer-page.mjs.\nwindow.ENV_DEVELOPER_CONTENT = '+JSON.stringify(content)+';\nwindow.ENV_DEVELOPER_META = '+JSON.stringify(meta)+';\n'};
let changed=0;
for(const [path,data]of Object.entries(outputs)){
  let old;try{old=await read(path);}catch{}
  const unversioned=value=>value?.replace(/\?v=[a-f0-9]{12}(?=")/g,'');
  if(unversioned(old)===unversioned(data))continue;changed++;
  if(check){console.error(`Outdated developer page: ${path}`);continue;}
  await writeFile(resolve(root,path),data);
}
if(check&&changed)process.exitCode=1;
console.log(`${check?'Checked':'Generated'} developer guide in ${Object.keys(locales).length} languages; ${changed} outputs changed.`);
