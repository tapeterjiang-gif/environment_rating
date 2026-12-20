import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const check = process.argv.includes('--check');
const readJSON = async path => JSON.parse(await readFile(resolve(root, path), 'utf8'));
const manifest = await readJSON('content/manifest.json');
const catalogs = Object.fromEntries(await Promise.all(manifest.locales.map(async locale => [locale, await readJSON(`content/${locale}.json`)])));
const fields = ['label', 'summary', 'detail'];
const sameKeys = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
// Shared by the native generators and the standalone Web module.
// Each Web locale gets a lookup table only when getText first needs it.
function indexCopy(catalog, manifest) {
  const result = Object.create(null);
  for (const [id, metric] of Object.entries(catalog.metrics)) {
    for (const field of ['name', 'description', 'advice']) result['env_' + id + '_' + field] = metric[field];
    for (const {id: grade} of manifest.metrics[id].ratings) {
      for (const [field, value] of Object.entries(metric.ratings[grade])) {
        result['env_' + id + '_rating_' + grade + '_' + field] = value;
      }
    }
  }
  const separator = ['en', 'de', 'ru'].includes(catalog.locale) ? ' / ' : '、';
  for (const [id, standard] of Object.entries(catalog.standards)) {
    const prefix = 'env_standard_' + id + '_';
    for (const [field, value] of Object.entries(standard)) result[prefix + field] = value;
    const count = manifest.standards[id].organizations.length;
    const parts = count === 1 ? [standard.organization] : standard.organization.split(separator);
    if (parts.length !== count) throw Error('Organization mismatch: ' + catalog.locale + '/' + id);
    parts.forEach((part, index) => { result[prefix + 'organization_' + (index + 1)] = part; });
  }
  return result;
}

const flat = {};
const assert = (condition, message) => { if (!condition) throw new Error(message); };
for (const [locale, catalog] of Object.entries(catalogs)) {
  assert(catalog.locale === locale, `Wrong locale: ${locale}`);
  assert(sameKeys(Object.keys(catalog.metrics), Object.keys(manifest.metrics)), `Incomplete metrics: ${locale}`);
  for (const [id, metric] of Object.entries(catalog.metrics)) {
    assert(/^[a-z][a-z0-9_]*$/.test(id), `Invalid metric ID: ${id}`);
    assert(sameKeys(Object.keys(metric), ['name','description','advice','ratings']), `Unexpected metric fields: ${locale}/${id}`);
    const rules = manifest.metrics[id].ratings;
    assert(sameKeys(Object.keys(metric.ratings), rules.map(r => r.id)), `Incomplete ratings: ${locale}/${id}`);
    assert(new Set(rules.map(r=>r.value)).size === rules.length, `Duplicate enum values: ${id}`);
    for (const rule of rules) {
      assert(/^[a-z][a-z0-9_]*$/.test(rule.id), `Invalid rating ID: ${rule.id}`);
      const value = metric.ratings[rule.id];
      assert(sameKeys(Object.keys(value), fields), `Unexpected rating fields: ${id}/${rule.id}`);
    }
  }
  assert(sameKeys(Object.keys(catalog.standards || {}), Object.keys(manifest.standards || {})), `Incomplete standard copy: ${locale}`);
  for (const [id, standard] of Object.entries(catalog.standards)) {
    assert(sameKeys(Object.keys(standard), ['name','description','organization']), `Unexpected standard fields: ${locale}/${id}`);
    for (const field of ['name','description','organization']) {
      const value=standard[field];
      assert(typeof value==='string' && value.trim() && !/[<>\u0000-\u001f]/u.test(value), `Invalid standard copy: ${locale}/${id}/${field}`);
    }
  }
  flat[locale] = indexCopy(catalog, manifest);
  for (const [key, value] of Object.entries(flat[locale])) {
    assert(typeof value === 'string' && (key.endsWith('_advice') || value.trim()), 'Missing copy: ' + locale + '/' + key);
    assert(!/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/u.test(value) && !/<\/?[a-z][^>]*>/i.test(value), 'Copy must be plain text: ' + key);
  }
}
const keys = Object.keys(flat.en).sort();
for (const locale of manifest.locales) assert(sameKeys(keys,Object.keys(flat[locale])), `Key mismatch: ${locale}`);
const outputs = new Map();
const output = (path, value) => outputs.set(path, value);
const json = value => JSON.stringify(value, null, 2) + '\n';
const xml = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const androidText = value => xml(value.replaceAll('\\','\\\\').replaceAll("'","\\'").replaceAll('"','\\"').replaceAll('\n','\\n'));
const cString = value => JSON.stringify(value);
const androidDirs = {'zh-Hans':'values-b+zh+Hans','zh-Hant':'values-b+zh+Hant',en:'values',ja:'values-ja',de:'values-de',ru:'values-ru'};
assert(manifest.locales.slice(0,3).join(',')==='zh-Hans,zh-Hant,en' && manifest.defaultLocale==='en','Unexpected C locale indices');
for (const locale of manifest.locales) {
  assert(androidDirs[locale], 'Missing Android directory for '+locale);
  output(`content/generated/web/${locale}.json`, json(catalogs[locale]));
  output(`content/generated/android/res/${androidDirs[locale]}/environment_copy.xml`, '<?xml version="1.0" encoding="utf-8"?>\n<!-- Generated by scripts/generate-copy.mjs. -->\n<resources>\n' + keys.map(key=>`  <string name="${key}" formatted="false">${androidText(flat[locale][key])}</string>`).join('\n')+'\n</resources>\n');
  const chars = [...new Set(Object.values(flat[locale]).join('').replace(/[\r\n\t]/g,''))].sort((a,b)=>a.codePointAt(0)-b.codePointAt(0)).join('');
  output(`content/generated/fonts/${locale}.txt`, chars+'\n');
}
const union = [...new Set(manifest.locales.map(locale=>Object.values(flat[locale]).join('')).join('').replace(/[\r\n\t]/g,''))].sort((a,b)=>a.codePointAt(0)-b.codePointAt(0)).join('');
output('content/generated/fonts/all.txt', union+'\n');
const strings = Object.fromEntries(keys.map(key=>[key,{localizations:Object.fromEntries(manifest.locales.map(locale=>[locale,{stringUnit:{state:'translated',value:flat[locale][key]}}]))}]));
output('content/generated/ios/EnvironmentCopy.xcstrings', json({sourceLanguage:'en',strings,version:'1.0'}));
output('content/generated/web/manifest.json', json(manifest));
// All byte strings are immutable, UTF-8, and have static storage duration.
output('c/environment_text.h', `/* Generated by scripts/generate-copy.mjs; edit the JSON files in content/ instead. */
#ifndef ENVIRONMENT_TEXT_H
#define ENVIRONMENT_TEXT_H
#ifdef __cplusplus
extern "C" {
#endif
/* Unsupported/NULL locale falls back to English. Missing/NULL key returns NULL.
 * Supports ${manifest.locales.join(', ')} and common region/underscore aliases.
 * Returned UTF-8 pointers have static lifetime. No allocation or LVGL dependency. */
const char *env_text_get(const char *locale, const char *key);
/* Map an algorithm result to a stable rating ID (not a Matter LevelValue).
 * Invalid result maps to "unknown"; unsupported/unrated metric returns NULL. */
const char *env_text_rating_id(const char *metric, int rating);
/* field must be "label", "summary" or "detail". Invalid input returns NULL.
 * Non-applicable known enum results map to unknown for this metric. */
const char *env_text_get_rating(const char *locale, const char *metric,
                               int rating, const char *field);
#ifdef __cplusplus
}
#endif
#endif
`);
const cEnums = [...new Set(Object.values(manifest.metrics).flatMap(metric=>metric.ratings.map(r=>r.enum)))];
const includes = '#include "environment_text.h"\n#include "air_quality_rating.h"\n#include "thermal_comfort.h"\n#include "sound_light_rating.h"\n#include "outdoor_index_rating.h"\n#include "outdoor_humidity_rating.h"\n#include "outdoor_temperature_rating.h"\n#include "uv_index_rating.h"\n#include <stddef.h>\n#include <stdio.h>\n#include <string.h>\n';
// Compile time checks keep the manifest's numeric contract aligned with C headers.
const checks = cEnums.map((symbol,index)=>{const rule=Object.values(manifest.metrics).flatMap(m=>m.ratings).find(r=>r.enum===symbol);return `typedef char env_copy_enum_${index}[(${symbol} == ${rule.value}) ? 1 : -1];`;}).join('\n');
const rows = keys.map(key=>`    { ${cString(key)}, { ${manifest.locales.map(locale=>cString(flat[locale][key])).join(', ')} } }`).join(',\n');
const mappings = Object.entries(manifest.metrics).flatMap(([id,metric])=>metric.ratings.map(r=>`    { ${cString(id)}, ${r.enum}, ${cString(r.id)} }`)).join(',\n');
output('c/environment_text.c', `/* Generated by scripts/generate-copy.mjs. UTF-8; do not edit. */
${includes}
${checks}
static const struct { const char *key; const char *text[${manifest.locales.length}]; } texts[] = {
${rows}
};
static const struct { const char *metric; int value; const char *id; } ratings[] = {
${mappings}
};
static size_t locale_index(const char *locale) {
    char tag[32]; size_t i = 0;
    if (locale == NULL) return ${manifest.locales.indexOf(manifest.defaultLocale)};
    while (locale[i] && i < sizeof(tag)-1) {
        unsigned char c = (unsigned char)locale[i];
        tag[i] = c == '_' ? '-' : (c >= 'A' && c <= 'Z' ? (char)(c + ('a'-'A')) : (char)c); ++i;
    }
    tag[i] = '\\0';
    if (!strcmp(tag,"zh") || !strcmp(tag,"zh-cn") || !strcmp(tag,"zh-sg") || !strcmp(tag,"zh-hans") || !strncmp(tag,"zh-hans-",8)) return 0;
    if (!strcmp(tag,"zh-tw") || !strcmp(tag,"zh-hk") || !strcmp(tag,"zh-mo") || !strcmp(tag,"zh-hant") || !strncmp(tag,"zh-hant-",8)) return 1;
    ${manifest.locales.map((tag,i)=>tag.length===2 && tag!==manifest.defaultLocale ? `if (!strcmp(tag,"${tag}") || !strncmp(tag,"${tag}-",3)) return ${i};` : '').filter(Boolean).join('\n    ')}
    return 2;
}
const char *env_text_get(const char *locale, const char *key) {
    size_t low=0, high=sizeof(texts)/sizeof(texts[0]);
    if (key == NULL) return NULL;
    while (low < high) {
        size_t mid=low+(high-low)/2; int cmp=strcmp(key,texts[mid].key);
        if (cmp == 0) return texts[mid].text[locale_index(locale)];
        if (cmp < 0) high=mid; else low=mid+1;
    }
    return NULL;
}
const char *env_text_rating_id(const char *metric, int rating) {
    size_t i; const char *fallback=NULL;
    if (metric == NULL) return NULL;
    for (i=0; i<sizeof(ratings)/sizeof(ratings[0]); ++i) {
        if (strcmp(metric,ratings[i].metric)) continue;
        if (ratings[i].value == rating) return ratings[i].id;
        if (!strcmp(ratings[i].id,"unknown")) fallback=ratings[i].id;
    }
    return fallback;
}
const char *env_text_get_rating(const char *locale, const char *metric, int rating, const char *field) {
    char key[128]; int size; const char *id=env_text_rating_id(metric,rating);
    if (id == NULL || field == NULL) return NULL;
    if (strcmp(field,"label") && strcmp(field,"summary") && strcmp(field,"detail")) return NULL;
    size=snprintf(key,sizeof(key),"env_%s_rating_%s_%s",metric,id,field);
    if (size < 0 || (size_t)size >= sizeof(key)) return NULL;
    return env_text_get(locale,key);
}
`);
const data = JSON.stringify(catalogs);
output('content/generated/web/environment-copy.mjs', `// Generated from content/*.json. No runtime dependencies.
const catalogs = ${data};
const manifest = ${JSON.stringify(manifest)};
${indexCopy.toString()}
const textTable = new Map();
function freeze(value) { if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value); } return value; }
freeze(catalogs); freeze(manifest);
export function resolveLocale(locale) {
  const tag=String(locale || '').replaceAll('_','-').toLowerCase();
  if (['zh','zh-cn','zh-sg','zh-hans'].includes(tag)||tag.startsWith('zh-hans-')) return 'zh-Hans';
  if (['zh-tw','zh-hk','zh-mo','zh-hant'].includes(tag)||tag.startsWith('zh-hant-')) return 'zh-Hant';
  const base=tag.split('-')[0];
  return manifest.locales.includes(base) ? base : manifest.defaultLocale;
}
const own=(object,key)=>typeof key==='string' && Object.prototype.hasOwnProperty.call(object,key);
export function getMetric(locale, metric) { const metrics=catalogs[resolveLocale(locale)].metrics; return own(metrics,metric) ? metrics[metric] : null; }
export function getStandard(locale, standard) { const standards=catalogs[resolveLocale(locale)].standards; return own(standards,standard) ? standards[standard] : null; }
export function getRating(locale, metric, rating) {
  if (!own(manifest.metrics,metric)) return null;
  const info=manifest.metrics[metric];
  if (!info.ratings.length) return null;
  const found=typeof rating==='number' ? info.ratings.find(r=>r.value===rating) : info.ratings.find(r=>r.id===rating);
  return getMetric(locale,metric).ratings[found?.id ?? 'unknown'] ?? null;
}
export function getText(locale, key) {
  const language = resolveLocale(locale);
  if (!textTable.has(language)) textTable.set(language, indexCopy(catalogs[language], manifest));
  const table = textTable.get(language);
  return own(table,key) ? table[key] : null;
}
export { manifest };
`);
output('content/generated/web/environment-copy.d.ts', `// Generated by scripts/generate-copy.mjs.
export type CopyLocale = ${manifest.locales.map(tag=>JSON.stringify(tag)).join(' | ')};
export type MetricId = ${Object.keys(manifest.metrics).map(id=>JSON.stringify(id)).join(' | ')};
export type RatingId = ${[...new Set(Object.values(manifest.metrics).flatMap(m=>m.ratings.map(r=>r.id)))].map(id=>JSON.stringify(id)).join(' | ')};
export interface RatingCopy { readonly label: string; readonly summary: string; readonly detail: string; }
export interface MetricCopy { readonly name: string; readonly description: string; readonly advice: string; readonly ratings: Readonly<Partial<Record<RatingId, RatingCopy>>>; }
export type StandardId = ${Object.keys(manifest.standards).map(id=>JSON.stringify(id)).join(' | ')};
export interface StandardCopy { readonly name: string; readonly description: string; readonly organization: string; }
export function getStandard(locale: string | null, standard: StandardId): StandardCopy | null;
export function resolveLocale(locale?: string | null): CopyLocale;
export function getMetric(locale: string | null, metric: MetricId): MetricCopy | null;
export function getRating(locale: string | null, metric: MetricId, rating: RatingId | number): RatingCopy | null;
export function getText(locale: string | null, key: string): string | null;
export const manifest: Readonly<{locales: readonly CopyLocale[]; defaultLocale: CopyLocale; metrics: Readonly<Record<MetricId, {readonly group: string; readonly enumType: string | null; readonly ratings: readonly {readonly id: RatingId; readonly enum: string; readonly value: number}[]}>>; standards: Readonly<Record<StandardId, {readonly group: string; readonly url: string; readonly organizations: readonly {readonly name: string; readonly url: string}[]}>>}>;
`);
// The static guide is another generated consumer of the same catalog.
const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
// Combine the two source fields only for the design page and its preview.
const designCopy = Object.fromEntries(manifest.locales.map(locale => {
  const copy = {...flat[locale]};
  const separator = ['ja', 'zh-Hans', 'zh-Hant'].includes(locale) ? '' : ' ';
  for (const [id, metric] of Object.entries(catalogs[locale].metrics)) {
    copy[`env_${id}_meaning`] = [metric.description, metric.advice].filter(Boolean).join(separator);
    delete copy[`env_${id}_description`];
    delete copy[`env_${id}_advice`];
  }
  return [locale, copy];
}));
function text(key) {
  const source=designCopy['zh-Hans'][key] ?? flat['zh-Hans'][key];
  return `<span data-copy-key="${key}">${escape(source)}</span>`;
}
const displayGroups = {thermal:['temperature','humidity'],air:['co2','pm25','pm10','hcho','voc_index'],sound_light:['noise','illuminance'],outdoor:['aqi_hj','aqi_epa','outdoor_pm25','outdoor_pm10','o3','co','so2','no2','outdoor_temperature','outdoor_humidity','uv_index']};
const titles = {thermal:'热舒适度',air:'空气质量',sound_light:'声光环境',outdoor:'室外环境'};
const sourceLinks={
  aqi_hj:manifest.standards.hj_633_2026.url,
  aqi_epa:'https://www.airnow.gov/aqi/aqi-basics/',
  voc_index:'https://sensirion.com/media/documents/ACD82D45/6294DFC0/Info_Note_Integration_VOC_NOx_Sensor.pdf',humidity:'https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home',pm25:'https://www.epa.gov/pm-pollution/particulate-matter-pm-basics',pm10:'https://www.epa.gov/pm-pollution/particulate-matter-pm-basics',hcho:'https://www.epa.gov/indoor-air-quality-iaq/volatile-organic-compounds-impact-indoor-air-quality',o3:'https://www.epa.gov/ground-level-ozone-pollution/ground-level-ozone-basics',co:'https://www.cdc.gov/carbon-monoxide/about/index.html',so2:'https://www.epa.gov/so2-pollution/sulfur-dioxide-basics',uv_index:'https://www.who.int/publications-detail-redirect/9241590076'};
for (const id of ['pm25', 'pm10']) {
  const outdoor = 'outdoor_' + id;
  sourceLinks[outdoor] = sourceLinks[id];
  assert(JSON.stringify(manifest.metrics[outdoor].ratings) === JSON.stringify(manifest.metrics[id].ratings),
    'Outdoor PM must share the indoor rating scale: ' + id);
}
let html='<!-- BEGIN GENERATED METRIC COPY -->\n';
for(const [group,ids]of Object.entries(displayGroups)){
  html+=`<div class="copy-category"><h3>${titles[group]}</h3><div class="copy-groups">\n`;
  for(const metric of ids){
    const ratingMetric=metric==='temperature'?'pmv':metric;
    html+=`<article class="copy-group metric-explainer"><h4>${text(`env_${metric}_name`)}</h4><p class="metric-description">${text(`env_${metric}_meaning`)}</p>`;
    if(manifest.metrics[ratingMetric].ratings.length){
      html+='<details class="copy-levels"><summary>建议<span aria-hidden="true">＋</span></summary>';
      html+='<div class="copy-rows">';
      for(const rule of manifest.metrics[ratingMetric].ratings){
        const prefix=`env_${ratingMetric}_rating_${rule.id}`;
        html+=`<div class="copy-row"><strong>${text(prefix+'_label')}</strong><p>${text(prefix+'_detail')}</p></div>`;
      }
      html+='</div></details>';
    }
    if(sourceLinks[metric])html+=`<a class="copy-source" href="${sourceLinks[metric]}" target="_blank" rel="noreferrer">背景资料 ↗</a>`;
    html+='</article>\n';
  }
  html+='</div></div>\n';
}
html+='<!-- END GENERATED METRIC COPY -->\n';
let page=await readFile(resolve(root,'site/dist/design.html'),'utf8');
let standardHTML='<!-- BEGIN GENERATED STANDARD COPY -->\n<section class="section" id="standard-copy"><div class="container"><div class="design-chapter"><div class="section-heading"><span class="kicker">评级标准说明文案</span><h2>名称、简介与发布组织</h2><p>按所引用的标准与指南整理，供标准选择和介绍页面使用；标准名称链接至出处，组织名称链接至官网。</p></div>';
// Keep UV last in the outdoor section without changing the exported catalogs.
const standardCards = Object.entries(manifest.standards)
  .sort(([a], [b]) => Number(a === 'who_uv_index') - Number(b === 'who_uv_index'));
for (const [group,title] of Object.entries(titles)) {
  standardHTML+=`<div class="copy-category"><h3>${title}</h3><div class="standard-copy-grid">`;
  for (const [id,standard] of standardCards) {
    if(standard.group!==group)continue;
    const prefix=`env_standard_${id}`;
    standardHTML+=`<article class="standard-copy-card"><h4><a href="${escape(standard.url)}" target="_blank" rel="noreferrer">${text(prefix+'_name')}</a></h4><p>${text(prefix+'_description')}</p><dl><dt>发布组织</dt><dd>`;
    standardHTML+=standard.organizations.map((org,index)=>`<a href="${escape(org.url)}" target="_blank" rel="noreferrer">${text(prefix+'_organization_'+(index+1))}</a>`).join('<span aria-hidden="true"> / </span>');
    standardHTML+='</dd></dl></article>';
  }
  standardHTML+='</div></div>';
}
standardHTML+='</div></div></section>\n<!-- END GENERATED STANDARD COPY -->\n';
if(page.includes('<!-- BEGIN GENERATED STANDARD COPY -->')) page=page.replace(/<!-- BEGIN GENERATED STANDARD COPY -->[\s\S]*?<!-- END GENERATED STANDARD COPY -->\n?/, standardHTML);
else page=page.replace('<section class="section" id="rating-copy">',standardHTML+'<section class="section" id="rating-copy">');
if(page.includes('<!-- BEGIN GENERATED METRIC COPY -->'))page=page.replace(/<!-- BEGIN GENERATED METRIC COPY -->[\s\S]*?<!-- END GENERATED METRIC COPY -->\n?/,html);
else {
  const start=page.indexOf('<div class="copy-category">',page.indexOf('id="rating-copy"'));
  const end=page.indexOf('<p class="resource-note">',start);
  assert(start>=0&&end>start,'Cannot locate design page copy section');
  page=page.slice(0,start)+html+page.slice(end);
}
// Asset versioning appends a content hash to both script URLs.
const copyScripts = page.match(/<script src="rating-copy\.js(?:\?[^"]*)?"/g) ?? [];
assert(copyScripts.length <= 1, 'Duplicate rating-copy.js on design page');
if (!copyScripts.length) {
  const anchor = /<script src="i18n\.js(?:\?[^"]*)?"/;
  assert(anchor.test(page), 'Cannot locate i18n.js on design page');
  page = page.replace(anchor, '<script src="rating-copy.js" defer></script>\n  $&');
}
output('site/dist/design.html',page);
// The guide only needs text referenced by its markup. The design preview
// also selects ratings at runtime. Full catalogs remain in platform exports.
// Both PM sections share one static scale, with independent accessible tabs.
const indicatorPath = 'site/dist/indicators.html';
const indicators = await readFile(resolve(root, indicatorPath), 'utf8');
const pmControls = indicators.match(/<!-- BEGIN SHARED PM -->([\s\S]*?)<!-- END SHARED PM -->/)?.[1].trim();
const outdoorSlot = /<!-- BEGIN GENERATED OUTDOOR PM -->[\s\S]*?<!-- END GENERATED OUTDOOR PM -->/;
assert(pmControls && outdoorSlot.test(indicators), 'Missing PM controls or outdoor section');
const outdoorMarkup = [
  '<!-- BEGIN GENERATED OUTDOOR PM -->',
  '<p>' + text('env_outdoor_pm25_description') + '</p>',
  '<p>' + text('env_outdoor_pm10_description') + '</p>',
  pmControls.replaceAll('"pm-', '"outdoor-pm-').replaceAll('="pm"', '="outdoor-pm"'),
  '<!-- END GENERATED OUTDOOR PM -->'
].join('\n            ');
const updatedIndicators = indicators.replace(outdoorSlot, outdoorMarkup);
output(indicatorPath, updatedIndicators);
const guideKeys = new Set();
for (const file of ['index.html', 'indicators.html']) {
  const markup = file === 'indicators.html' ? updatedIndicators : await readFile(resolve(root, 'site/dist', file), 'utf8');
  for (const [, key] of markup.matchAll(/data-copy-key="([^"]+)"/g)) {
    assert(key in flat['zh-Hans'], 'Unknown guide copy key: ' + key);
    guideKeys.add(key);
  }
}
function siteCopy(file, source, include) {
  const copy = Object.fromEntries(manifest.locales.map(locale => [
    locale, Object.fromEntries(Object.entries(source[locale]).filter(([key]) => include(key)))
  ]));
  output('site/dist/' + file, '// Generated by scripts/generate-copy.mjs.\nwindow.ENV_METRIC_COPY = ' + JSON.stringify(copy) + ';\n');
}
siteCopy('guide-copy.js', flat, key => guideKeys.has(key));
siteCopy('rating-copy.js', designCopy, key => !key.endsWith('_summary'));

let changed=0;
for(const [path,value]of outputs){
  let previous;try { previous=await readFile(resolve(root,path),'utf8'); } catch {}
  if(previous===value)continue;
  changed++;
  if(check){console.error(`Outdated generated resource: ${path}`);continue;}
  await mkdir(dirname(resolve(root,path)),{recursive:true});
  await writeFile(resolve(root,path),value);
}
if(check&&changed)process.exitCode=1;
console.log(`${check?'Checked':'Generated'} ${outputs.size} outputs; ${keys.length} keys per locale, ${Object.keys(manifest.metrics).length} metrics, ${changed} changed.`);
