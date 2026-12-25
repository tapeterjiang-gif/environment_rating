import test from 'node:test';
import { designAssets } from '../scripts/design-assets.mjs';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
const read=path=>readFile(new URL('../'+path,import.meta.url));
const index=JSON.parse(await read('site/dist/downloads/index.json'));
// Inspect stored ZIP entries independently of the package generator.
function entries(zip){
  const files=new Map();let offset=0;
  while(zip.readUInt32LE(offset)===0x04034b50){
    assert.equal(zip.readUInt16LE(offset+8),0);
    const size=zip.readUInt32LE(offset+18),nameLength=zip.readUInt16LE(offset+26),extraLength=zip.readUInt16LE(offset+28);
    const name=zip.subarray(offset+30,offset+30+nameLength).toString('utf8');
    assert.ok(!name.startsWith('/')&&!name.split('/').includes('..'));
    assert.ok(!files.has(name));
    const start=offset+30+nameLength+extraLength;
    files.set(name,zip.subarray(start,start+size));offset=start+size;
  }
  assert.equal(zip.readUInt32LE(offset),0x02014b50);
  assert.equal(zip.readUInt32LE(zip.length-22),0x06054b50);
  assert.equal(zip.readUInt16LE(zip.length-12),files.size);
  return files;
}
const required={all:'content/zh-Hans.json',ios:'EnvironmentCopy.xcstrings',android:'res/values/environment_copy.xml',web:'environment-copy.mjs',lvgl:'c/environment_text.c'};
for(const [id,item] of Object.entries(index))test(`${id}: ZIP matches every current source file and its download metadata`,async()=>{
  const zip=await read('site/dist/downloads/'+item.file);
  assert.equal(zip.length,item.bytes);
  assert.equal(createHash('sha256').update(zip).digest('hex'),item.sha256);
  const files=entries(zip);
  assert.deepEqual([...files.keys()],item.files);
  assert.ok(files.has(required[id]));
  assert.ok(files.has('LICENSE') && files.has('LICENSE-SCOPE.md'));
  for(const locale of ['de','ru']){
    if(id==='all'){
      assert.ok(files.has(`content/${locale}.json`));
      assert.ok(files.has(`content/guides/${locale}.md`));
    }
    if(id==='android')assert.ok(files.has(`res/values-${locale}/environment_copy.xml`));
    if(id==='web')assert.ok(files.has(`${locale}.json`));
    if(id==='lvgl')assert.ok(files.has(`fonts/${locale}.txt`));
    if(id==='ios')assert.ok(JSON.parse(files.get(required.ios)).strings.env_humidity_name.localizations[locale]);
  }
  for(const [name,bytes]of files){
    let path=name;
    if(['ios','android','web'].includes(id) && !name.startsWith('LICENSE'))path=`content/generated/${id}/${name}`;
    if(id==='lvgl'&&name.startsWith('fonts/'))path=`content/generated/${name}`;
    assert.deepEqual(bytes,await read(path),`Stale bundled file: ${id}/${name}`);
  }
});

test('design downloads match the SVG masters, six catalogs and published colors',async()=>{
  const base='site/dist/downloads/';
  const assets=JSON.parse(await read(base+'design-index.json'));
  for(const [name,item] of Object.entries(assets)){
    const bytes=await read(base+name);
    assert.equal(bytes.length,item.bytes);
    assert.equal(createHash('sha256').update(bytes).digest('hex'),item.sha256);
  }
  const design=entries(await read(base+'design.zip'));
  const icons=entries(await read(base+'icons.zip'));
  for(const archive of [icons,design]){
    for(const name of ['LICENSE','LICENSE-SCOPE.md'])assert.deepEqual(archive.get(name),await read(name));
  }
  const mapping=JSON.parse(icons.get('icons.json'));
  assert.equal(Object.keys(mapping).length,21);
  for(const file of [...Object.values(mapping),'icons/material/LICENSE']){
    assert.deepEqual(icons.get(file),await read('assets/'+file));
    assert.deepEqual(design.get(file),icons.get(file));
  }
  const manifest=JSON.parse(await read('content/manifest.json'));
  for(const locale of manifest.locales){
    assert.deepEqual(design.get('copy/'+locale+'.json'),await read('content/'+locale+'.json'));
  }
  for(const name of ['colors.css','colors.json'])assert.deepEqual(design.get(name),await read(base+name));
  const {identity,ratings}=JSON.parse(design.get('colors.json'));
  assert.deepEqual(Object.keys(mapping).sort(),Object.keys(manifest.metrics).filter(id=>id!=='pmv').sort());
  for (const id of ['pm25', 'pm10']) {
    assert.equal(mapping['outdoor_'+id], mapping[id]);
    assert.deepEqual(identity['outdoor_'+id], identity[id]);
    assert.deepEqual(ratings['outdoor_'+id], ratings[id]);
  }
  assert.equal(mapping.outdoor_humidity,mapping.humidity);
  assert.equal(mapping.outdoor_temperature,mapping.temperature);
  assert.deepEqual(Object.keys(identity).sort(), Object.keys(mapping).sort());
  assert.deepEqual(identity.outdoor_temperature,identity.temperature);
  assert.deepEqual(identity.outdoor_humidity,identity.humidity);
  assert.deepEqual(identity.aqi_hj,identity.aqi_epa);
  const css=design.get('colors.css').toString();
  for (const [id, colors] of Object.entries(identity)) {
    for (const role of ['primary','background']) {
      assert.ok(css.includes('--env-'+id.replaceAll('_','-')+'-'+role+': '+colors[role]+';'), id);
    }
  }
  assert.equal(mapping.outdoor_pressure,'icons/custom/pressure.svg');
  assert.equal(mapping.aqi_hj,'icons/custom/aqi.svg');
  assert.equal(mapping.aqi_epa,mapping.aqi_hj);
  for(const [id,metric] of Object.entries(manifest.metrics)){
    assert.deepEqual(Object.keys(ratings[id]??{}).sort(),metric.ratings.map(r=>r.id).sort());
  }
  assert.equal(identity.voc_index.primary, '#89941A');
  assert.equal(mapping.voc_index, 'icons/material/speed.svg');
  for (const [voc,air] of Object.entries({normal:'good', elevated:'moderate', high:'poor', very_high:'very_poor'})) {
    assert.deepEqual(ratings.voc_index[voc],ratings.pm25[air]);
  }
  assert.equal(ratings.co2.moderate.status,'#A59408');
  assert.ok(design.get('colors.css').toString().includes('--env-co2-moderate-status: #A59408'));
});

test('Web and guide distribute the project license',async()=>{
  const license=await read('LICENSE');
  for(const path of ['web/LICENSE','site/dist/LICENSE.txt'])assert.deepEqual(await read(path),license);
  assert.deepEqual(await read('web/dist/LICENSE-SCOPE.md'),await read('LICENSE-SCOPE.md'));
  assert.equal(JSON.parse(await read('web/package.json')).license,'Apache-2.0');
});

test('reordering icons, swatches, tables or grades does not change exported resources', async () => {
  const html = (await read('site/dist/design.html')).toString();
  const render = page => designAssets(
    async path => path.endsWith('design.html') ? page : (await read(path)).toString(),
    async files => new Map(files).get('icons.json')
  );
  const reverse = (page, pattern) => {
    const matches = page.match(pattern);
    assert.ok(matches.length > 1);
    return page.replace(pattern, () => matches.pop());
  };
  let page = reverse(html, /<article class="resource-card".*?<\/article>/gs);
  page = reverse(page, /<div class="color-resource".*?<\/div>.*?<\/div>/gs);
  page = reverse(page, /<table class="resource-table".*?<\/table>/gs);
  page = page.replace(/<tbody>.*?<\/tbody>/gs, body =>
    reverse(body, /<tr data-rating=".*?<\/tr>/gs));
  const assets = await render(page.replaceAll('未知', 'Unknown'));
  const icons = entries(await read('site/dist/downloads/icons.zip'));
  assert.deepEqual(assets.get('icons.zip'), icons.get('icons.json'));
  for (const file of ['colors.json', 'colors.css']) {
    assert.deepEqual(assets.get(file), await read('site/dist/downloads/' + file));
  }
  await assert.rejects(render(html.replace('data-metric="humidity"', 'data-metric="temperature"')), /duplicate icon/);
  await assert.rejects(render(html.replace('data-rating="cold"', 'data-rating="cool"')), /duplicate pmv rating/);
  await assert.rejects(render(html.replace(/<tr data-rating="cold".*?<\/tr>/s, '')), /pmv\/cold/);
});
