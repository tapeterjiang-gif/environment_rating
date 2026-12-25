// Export exactly the icons and palettes displayed on the design page.
import { createHash } from 'node:crypto';

// Indices in the page and translated labels are presentation details.
function byId(html, pattern, attribute, expected, label) {
  const result = new Map();
  const key = new RegExp(' data-' + attribute + '="([a-z0-9_]+)"');
  for (const [markup] of html.matchAll(pattern)) {
    const tag = markup.slice(0, markup.indexOf('>'));
    const id = tag.match(key)?.[1];
    if (!expected.includes(id) || result.has(id)) throw Error('Invalid or duplicate ' + label + ': ' + id);
    result.set(id, markup);
  }
  return result;
}

function tones(card, id) {
  const values = card?.match(/--tone:(#[a-f0-9]{6});--soft-tone:(#[a-f0-9]{6})/i);
  if (!values) throw Error('Missing identity colors: ' + id);
  return values.slice(1);
}

export async function designAssets(read, zip) {
  const page = await read('site/dist/design.html');
  const manifest = JSON.parse(await read('content/manifest.json'));
  const iconIds = ['temperature','humidity','co2','pm25','pm10','hcho','voc_index','noise','illuminance','o3','co','so2','no2','outdoor_pressure','uv_index','aqi'];
  const icons = byId(page, /<article class="resource-card"[^>]*>/g, 'metric', iconIds, 'icon');
  const swatches = byId(page, /<div class="color-resource"[^>]*>/g, 'metric', iconIds, 'swatch');
  const identity = {}, ratings = {}, iconMap = {};
  const css = [':root {'];
  const add = (key,values) => {
    for (const [role,value] of Object.entries(values)) css.push('  --env-'+(key+'-'+role).replaceAll('_','-')+': '+value+';');
    return values;
  };
  for (const id of iconIds) {
    const card = icons.get(id);
    const src = card?.match(/data-icon-src="(assets\/icons\/[\w-]+\/[\w-]+\.svg)"/)?.[1];
    if (!src) throw Error('Missing icon: ' + id);
    const [primary, background] = tones(swatches.get(id), id);
    if (tones(card, id).join() !== [primary, background].join()) throw Error('Icon color mismatch: ' + id);
    // Shared resources are shown once, then exported under each metric ID.
    const metrics = id === 'aqi' ? ['aqi_hj', 'aqi_epa'] :
      ['temperature', 'humidity', 'pm25', 'pm10'].includes(id) ? [id, 'outdoor_' + id] : [id];
    for (const metric of metrics) {
      if (!manifest.metrics[metric]) throw Error('Missing metric: ' + metric);
      iconMap[metric] = src.slice('assets/'.length);
      identity[metric] = add(metric, {primary, background});
    }
  }
  const groups = ['aqi_hj','pmv','humidity','co2','pm25','voc_index','noise','illuminance','uv_index','outdoor_temperature','outdoor_humidity','outdoor_pressure'];
  const tables = byId(page, /<table class="resource-table"[^>]*>.*?<\/table>/gs, 'metric', groups, 'palette');
  for (const id of groups) {
    const body = tables.get(id)?.match(/<tbody>(.*?)<\/tbody>/s)?.[1];
    if (!body) throw Error('Missing palette: ' + id);
    const grades = manifest.metrics[id].ratings.map(rule => rule.id);
    const rows = byId(body, /<tr\b[^>]*>.*?<\/tr>/gs, 'rating', grades, id + ' rating');
    ratings[id] = {};
    for (const grade of grades) {
      const row = rows.get(grade);
      // Some tables omit the shared neutral palette.
      if (grade === 'unknown' && !row && ['pmv', 'humidity', 'noise', 'illuminance'].includes(id)) continue;
      if (!row) throw Error('Missing rating: ' + id + '/' + grade);
      const codes = [...row.matchAll(/<code>(#[a-f0-9]{6})<\/code>/gi)].map(m => m[1]);
      const chips = [...row.matchAll(/background:(#[a-f0-9]{6})/gi)].map(m => m[1]);
      if (codes.length !== 4 || codes.join() !== chips.join()) throw Error('Missing or inconsistent colors: ' + id + '/' + grade);
      const [status, background, graphic, text] = codes;
      ratings[id][grade] = {status, background, graphic, text};
    }
  }
  for (const id of ['pm10', 'outdoor_pm25', 'outdoor_pm10', 'hcho', 'o3', 'co', 'so2', 'no2']) ratings[id] = ratings.pm25;
  ratings.aqi_epa = ratings.aqi_hj;
  for (const [id, levels] of Object.entries(ratings)) {
    levels.unknown ??= ratings.co2.unknown;
    for (const [grade, colors] of Object.entries(levels)) add(id + '-' + grade, colors);
  }

  const json = data => Buffer.from(JSON.stringify(data, null, 2) + '\n');
  const paths = new Set([...Object.values(iconMap), 'icons/material/LICENSE']);
  const iconFiles = [
    ...Array.from(paths, path => [path, 'assets/' + path]),
    ['icons.json', json(iconMap)],
    ['LICENSE', 'LICENSE'],
    ['LICENSE-SCOPE.md', 'LICENSE-SCOPE.md']
  ];
  const colors = [
    ['colors.json', json({identity, ratings})],
    ['colors.css', Buffer.from(css.join('\n') + '\n}\n')]
  ];
  const bundle = [
    ...iconFiles, ...colors,
    ['copy/manifest.json', 'content/manifest.json'],
    ...manifest.locales.map(locale => ['copy/' + locale + '.json', 'content/' + locale + '.json'])
  ];
  const outputs = new Map([...colors, ['icons.zip', await zip(iconFiles)], ['design.zip', await zip(bundle)]]);
  const index = {};
  for (const [name, data] of outputs) {
    index[name] = {bytes: data.length, sha256: createHash('sha256').update(data).digest('hex')};
  }
  outputs.set('design-index.json', json(index));
  return outputs;
}
