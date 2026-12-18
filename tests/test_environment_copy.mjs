import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getMetric, getStandard, getRating, getText, resolveLocale, manifest } from '../content/generated/web/environment-copy.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const load=async path=>JSON.parse(await readFile(resolve(root,path),'utf8'));

test('six source catalogs export identical copy in JSON, Web and Apple resources', async()=>{
  assert.deepEqual(manifest.locales,['zh-Hans','zh-Hant','en','ja','de','ru']);
  const apple=await load('content/generated/ios/EnvironmentCopy.xcstrings');
  const expected=[];
  for(const locale of manifest.locales){
    const source=await load(`content/${locale}.json`);
    assert.deepEqual(await load(`content/generated/web/${locale}.json`),source);
    for(const [id,metric] of Object.entries(source.metrics)){
      assert.deepEqual(getMetric(locale,id),metric);
      const pairs=['name','description','advice'].map(field=>[`env_${id}_${field}`,metric[field]]);
      for(const [rating,copy]of Object.entries(metric.ratings)){
        for(const field of ['label','summary','detail'])pairs.push([`env_${id}_rating_${rating}_${field}`,copy[field]]);
      }
      for(const [key,value] of pairs){
        assert.equal(getText(locale,key),value);
        assert.equal(apple.strings[key].localizations[locale].stringUnit.value,value);
        if(locale==='en')expected.push(key);
      }
    }
    for(const [id,standard] of Object.entries(source.standards)){
      assert.deepEqual(getStandard(locale,id),standard);
      const pairs=Object.entries(standard).map(([field,value])=>[`env_standard_${id}_${field}`,value]);
      (manifest.standards[id].organizations.length===1 ? [standard.organization] : standard.organization.split(['en','de','ru'].includes(locale)?' / ':'、')).forEach((part,index)=>pairs.push([`env_standard_${id}_organization_${index+1}`,part]));
      for(const [key,value] of pairs){
        assert.equal(getText(locale,key),value);
        assert.equal(apple.strings[key].localizations[locale].stringUnit.value,value);
        if(locale==='en')expected.push(key);
      }
    }
  }
  assert.equal(expected.length,Object.keys(apple.strings).length);
});
test('locale aliases, invalid input and algorithm enum mapping',()=>{
  assert.equal(resolveLocale('zh_HK'),'zh-Hant');
  assert.equal(resolveLocale('zh-Hans-CN'),'zh-Hans');
  assert.equal(resolveLocale('ja-JP'),'ja');
  assert.equal(resolveLocale('DE_at'),'de');
  assert.equal(resolveLocale('ru-RU'),'ru');
  assert.equal(resolveLocale('fr'),'en');
  assert.equal(getRating('en','co2',3).label,'Moderate');
  assert.equal(getRating('en','co2',2).label,'Unknown');
  assert.equal(getRating('en','pmv',5).label,'Slightly warm');
  assert.equal(getRating('en','voc_index',4).label,'Very high');
  assert.equal(getRating('en','temperature',0),null);
  assert.equal(getRating('en','pm25',NaN).label,'Unknown');
  assert.equal(getRating('en','pm25','bad_key').label,'Unknown');
  assert.equal(getText('en','bad_key'),null);
  assert.equal(getMetric('en','bad_key'),null);
  assert.equal(getMetric('en','__proto__'),null);
  assert.equal(getRating('en','constructor',0),null);
  assert.equal(getText('en','toString'),null);
  assert.equal(getStandard('en','__proto__'),null);
  assert.ok(getStandard('en','who_uv_index').organization.includes('WHO'));
  assert.throws(()=>{getMetric('en','co2').name='Changed';},TypeError);
});
test('CO₂ uses air quality labels and keeps ventilation advice separate',()=>{
  for(const locale of manifest.locales){
    for(const grade of ['good','moderate','poor']){
      const {label,summary,detail}=getRating(locale,'co2',grade);
      assert.equal(label,getRating(locale,'pm25',grade).label);
      assert.notEqual(label,summary);
      assert.ok(summary.length>0 && summary.length<detail.length);
    }
  }
});
test('font character sets cover every localized text',async()=>{
  for(const locale of manifest.locales){
    const source=await load(`content/${locale}.json`);
    const charset=await readFile(resolve(root,`content/generated/fonts/${locale}.txt`),'utf8');
    const chars=new Set(charset);
    const walk=value=>{
      if(typeof value==='string')for(const c of value)assert.ok(chars.has(c)||/\s/u.test(c),`Missing glyph ${locale}: ${c}`);
      else if(value&&typeof value==='object')Object.values(value).forEach(walk);
    };
    // Locale names are metadata and are not displayed.
    walk(source.metrics);
    walk(source.standards);
  }
});

test('both AQI scales offer distinct guidance for every grade in all locales', ()=>{
  for (const locale of manifest.locales) {
    for (const id of ['aqi_hj','aqi_epa']) {
      const {ratings} = getMetric(locale,id);
      const rows = Object.values(ratings);
      assert.equal(rows.length,7);
      assert.equal(new Set(rows.map(row=>row.detail)).size,7);
      for (const row of rows) assert.notEqual(row.summary,row.detail);
    }
  }
});

test('external AQI copy retains HJ and EPA only', ()=>{
  assert.equal(getRating('en','aqi_epa','grade_3').label,'Unhealthy for Sensitive Groups');
  assert.equal(getRating('zh-Hans','aqi_hj','grade_3').label,'轻度污染');
  assert.equal(getMetric('en','psi'),null);
  assert.equal(getMetric('en','eea_index'),null);
  assert.equal(getStandard('en','nea_psi'),null);
  assert.ok(getStandard('en','eea_aqi'));
});
test('outdoor PM uses the same scale with localized outdoor guidance', () => {
  for (const locale of manifest.locales) {
    for (const id of ['pm25', 'pm10']) {
      const outdoor = 'outdoor_' + id;
      assert.equal(manifest.metrics[outdoor].group, 'outdoor');
      assert.deepEqual(manifest.metrics[outdoor].ratings, manifest.metrics[id].ratings);
      for (const {value} of manifest.metrics[id].ratings) {
        const grade = getRating(locale, outdoor, value);
        assert.equal(grade.label, getRating(locale, id, value).label);
        if (value === 0) continue;
        assert.notEqual(grade.detail, getRating(locale, id, value).detail);
        assert.ok(grade.summary.length > 0 && grade.summary.length < grade.detail.length);
      }
    }
  }
});
