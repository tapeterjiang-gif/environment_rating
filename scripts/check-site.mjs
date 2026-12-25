import { accessSync, createReadStream } from "node:fs";
import { readFile, readdir } from "node:fs/promises";
import { createServer } from "node:http";
import { dirname, extname, resolve } from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../site/dist");
const read = (file) => readFile(resolve(root, file), "utf8");
const [guide, detail, design, developer, oldColors] = await Promise.all([
  read("index.html"), read("indicators.html"), read("design.html"), read("developer.html"), read("colors.html")
]);

function includesAll(page, name, fragments) {
  for (const fragment of fragments) {
    if (!page.includes(fragment)) throw new Error(`${name} is missing: ${fragment}`);
  }
}

includesAll(guide, "index.html", [
  "环境评级指南", "id=\"how\"", "id=\"standards\"", "category-mosaic",
  "评级的依据来源是什么？", "ISO 7730:2025", "HJ 633—2026",
  "WHO《社区噪声指南》", "ANSI/IES/ALA RP-11-26",
  "href=\"indicators.html\"",
  ...["thermal", "air", "sound-light", "outdoor"].map((id) => `href="indicators.html#${id}"`)
]);
if (guide.includes("id=\"indicator-entry\"") || guide.includes("guide-entry-card")) {
  throw new Error("The extra interpretation card is still on the guide");
}
if (guide.includes('class="category-arrow"')) {
  throw new Error("A category arrow is still on the guide");
}
if (guide.includes('class="category-number"')) {
  throw new Error("A category number is still on the guide");
}
if (guide.includes('href="#standards">评级依据</a>')) {
  throw new Error("The guide navigation still links to standards");
}
const navigation = (page) => [...page.matchAll(/<div class="nav-links">([\s\S]*?)<\/div>/g)][0]?.[1].replace(/ aria-current="page"/g, "");
if ((guide.match(/class="standard-metrics"/g) ?? []).length !== 20) throw new Error("A standard lacks metric associations");
const footer = (page) => page.match(/<footer class="page-footer">[\s\S]*?<\/footer>/)?.[0];
const sharedNavigation = '<a href="index.html">评级方法</a><a href="indicators.html">指标解读</a><a href="design.html">设计参考</a><a href="developer.html">开发参考</a>';
for (const [name, page] of [["guide", guide], ["detail", detail], ["design", design], ["developer", developer]]) {
  if (!footer(page) || footer(page) !== footer(guide)) throw new Error(`${name} does not use shared footer`);
  if (navigation(page) !== sharedNavigation) throw new Error(`${name} does not use shared navigation`);
}
if (guide.includes("id=\"color-principles\"") || guide.includes("identity-grid") || guide.includes("metric-scale")) {
  throw new Error("The guide still contains metric interpretation content");
}
if ([...guide.matchAll(/<span class="standard-org">([\s\S]*?)<\/span>/g)].some(([, content]) => !content.includes("<a href="))) {
  throw new Error("A standards body is missing its official website link");
}

includesAll(detail, "indicators.html", [
  "环境指标解读", "id=\"thermal\"", "id=\"air\"", "id=\"sound-light\"", "id=\"outdoor\"",
  "PMV 七点冷热感", "相对湿度三档提示", "CO₂ 评级与通风建议", "id=\"voc-index\"", "1–150", "151–250", "251–400", "401–500", "照度六档活动提示",
  "WHO 紫外线指数五档图示",
  "id=\"outdoor-temperature\"", "id=\"outdoor-humidity\"", "id=\"uv-index\""
]);
if (detail.includes('identity-card') || detail.includes('scale-colors') || detail.includes('class="material-icon"')) throw new Error("Duplicate design resources remain in metric interpretation");
if (detail.includes('class="icon-source"') || detail.includes('id="icon-sources"')) {
  throw new Error("Icon source information still appears in metric interpretation");
}
includesAll(design, "design.html", ["id=\"icon-resources\"", "id=\"color-resources\"", "id=\"rating-copy\"", "design-i18n.js"]);
if (design.includes("<dt>Apple SF</dt>") || design.includes("developer.apple.com/sf-symbols")) {
  throw new Error("The design reference must use Material for non-custom icons on every platform");
}
if ((design.match(/data-icon-src="assets\/icons\/material\//g) ?? []).length !== 6) throw new Error("Material icon references are incomplete");
const customCards = [...design.matchAll(/<article class="resource-card" data-icon-resource="custom"[\s\S]*?<\/article>/g)];
if (customCards.length !== 10 || customCards.some(([card]) => /<dt>|PNG|Apple SF|<dt>Material<|device_thermostat|humidity_percentage|thermometer.medium|humidity.fill/.test(card))) {
  throw new Error("Custom metric icons must provide SVG previews and downloads only");
}
// Compare the actual download, inline preview and hero against the same master.
const svgBody = (markup) => markup.match(/<svg\b[^>]*>([\s\S]*?)<\/svg>/)?.[1].trim();
const cards = [...design.matchAll(/<article class="resource-card"[^>]*>[\s\S]*?<\/article>/g)];
if (cards.length !== 16) throw new Error("Design icon assets are incomplete");
const publishedIcons = new Set(await readdir(resolve(root, "assets/icons"), { recursive: true }));
const icons = new Map();
for (const [card] of cards) {
  const [, path, name] = card.match(/data-icon-src="(assets\/icons\/(?:custom|dany2|material)\/([\w-]+)\.svg)"/) ?? [];
  if (!path) throw new Error("Missing icon source");
  publishedIcons.delete(path.slice("assets/icons/".length));
  const canonical = await readFile(resolve(root, "../..", path), "utf8");
  if (canonical !== await read(path) || !/<(?:path|rect)\b/.test(canonical) || /<image|data:image|base64/.test(canonical)) {
    throw new Error(`Invalid or outdated icon download: ${path}`);
  }
  const body = svgBody(canonical);
  if (!body || svgBody(card) !== body) throw new Error(`Outdated design preview: ${name}`);
  icons.set(name, body);
}
if (svgBody(detail.match(/<svg class="aqi-symbol"[^>]*>[\s\S]*?<\/svg>/)?.[0] ?? "") !== icons.get("aqi")) {
  throw new Error("Missing or outdated AQI icon in the outdoor guide");
}
const heroNames = ["temperature", "humidity", "pressure", "air", "blur_on", "science", "noise", "light_mode", "aqi", "uv-index", "so2"];
for (const file of publishedIcons) {
  if (file.endsWith(".svg")) throw new Error("Unreferenced guide icon: " + file);
}
const heroIcons = [...guide.matchAll(/<svg class="material-icon"[^>]*>[\s\S]*?<\/svg>/g)];
if (heroIcons.length !== heroNames.length) throw new Error("Guide category icons are missing");
for (const [index, name] of heroNames.entries()) {
  if (['aqi','uv-index','so2'].includes(name)) {
    const card = cards.find(([html]) => html.includes('/'+name+'.svg"'))?.[0];
    const color = card?.match(/--tone:(#[A-F0-9]{6})/i)?.[1];
    if (!color || !heroIcons[index][0].includes('color:'+color)) throw Error('Outdoor icon color: '+name);
  }
  if (!icons.has(name) || svgBody(heroIcons[index][0]) !== icons.get(name)) {
    throw new Error(`Outdated guide icon: ${name}`);
  }
}
if ((design.match(/class="color-resource"/g) ?? []).length !== 16) throw new Error("Design identity colors are incomplete");
if ((design.match(/class="metric-description"/g) ?? []).length !== 21) throw new Error("Design rating copy is incomplete");
for (const [group, options] of Object.entries({
  "outdoor-index": ["hj", "epa"],
  "outdoor-pm": ["eea", "hj", "epa"],
  pm: ["eea", "hj", "epa"], hcho: ["who", "gbt", "oehha"],
  o3: ["eea", "hj", "epa"], co: ["hj", "epa"],
  no2: ["eea", "hj-hourly", "hj-daily", "epa"],
  so2: ["eea", "hj-hourly", "hj-daily", "epa"]
})) {
  includesAll(detail, `${group} switcher`, [`data-standard-switcher="${group}"`, ...options.flatMap((option) => [
    `aria-controls="${group === "outdoor-index" ? "index" : group}-${option}-panel"`, `id="${group === "outdoor-index" ? "index" : group}-${option}-panel"`,
    `data-standard-panel="${option}" data-standard-group="${group}"`
  ])]);
}
if (detail.includes('id="index-eea-tab"') || detail.includes('id="index-nea-tab"') || guide.includes('env_standard_nea_psi')) {
  throw new Error("Removed external index schemes remain in the guide");
}
includesAll(oldColors, "colors.html", ["design.html#color-resources", "favicon.svg"]);
if (oldColors.includes("index.html#color-principles")) throw new Error("Old color redirect points to the guide");

includesAll(developer, "developer.html", ["开发参考", "EnvironmentCopy.xcstrings", "env_text_get_rating", "String(localized:", "context.getString", "getMetric", "developer-content.js"]);
for (const page of [guide, detail, design, developer, oldColors]) {
  for (const match of page.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const target = match[1];
    if (target.startsWith("#") || target.includes("://")) continue;
    accessSync(resolve(root, target.split(/[?#]/)[0]));
  }
}
// Only the design preview needs the full set of ratings.
for (const [name, markup, expected] of [
  ["index", guide, "guide-copy.js"], ["indicators", detail, "guide-copy.js"],
  ["design", design, "rating-copy.js"], ["developer", developer, ""]
]) {
  const scripts = [...markup.matchAll(/<script src="((?:guide|rating)-copy\.js)/g)];
  if (scripts.map(match => match[1]).join(",") !== expected) {
    throw new Error("Unexpected copy scripts on " + name);
  }
}
const manifest = JSON.parse(await read("site.webmanifest"));
if (manifest.theme_color !== "#0564A0") throw new Error("Wrong Qingping theme color");
for (const icon of manifest.icons ?? []) accessSync(resolve(root, icon.src));

const candidates = [
  process.env.CHROME_BIN, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome", "/usr/bin/google-chrome-stable", "/usr/bin/chromium"
].filter(Boolean);
const chrome = candidates.find((candidate) => {
  try { accessSync(candidate); return true; } catch { return false; }
});
if (!chrome) throw new Error("Chrome or Chromium is required");

// Exercise the actual controls in the browser before checking rendered text.
function exerciseReferences(){
  const select = document.querySelector('#demo-metric');
  if (select) {
    const meanings = document.querySelectorAll('#rating-copy .metric-description [data-copy-key$="_meaning"]');
    if (meanings.length !== 21 || document.querySelector('.friendly-advice, .demo-interpretation')) return;
    if ([...meanings].some(node => !node.innerText.includes('\n'))) return;
    const {identity} = window.ENV_PALETTE;
    const groups = selector => [...document.querySelectorAll(selector)].map(group => [
      group.firstElementChild.textContent,
      ...[...group.querySelectorAll('[data-metric]')].map(item => item.dataset.metric)
    ]);
    const colors = groups('.color-gallery .color-resource-group');
    if (colors.length !== 4 || JSON.stringify(colors) !== JSON.stringify(groups('.icon-resource-group'))) return;
    if (colors[0].slice(1).join() !== 'temperature,humidity,outdoor_pressure') return;
    const statuses = groups('.status-gallery .color-resource-group');
    const expected = [
      ['pmv', 'humidity', 'outdoor_pressure'], ['co2', 'pm25', 'voc_index'], ['noise', 'illuminance'],
      ['aqi_hj', 'outdoor_temperature', 'outdoor_humidity', 'uv_index']
    ].map((ids, i) => [colors[i][0], ...ids]);
    if (JSON.stringify(statuses) !== JSON.stringify(expected)) return;
    for (const swatch of document.querySelectorAll('.color-resource')) {
      const palette = identity[swatch.dataset.metric === 'aqi' ? 'aqi_hj' : swatch.dataset.metric];
      if (!palette || swatch.querySelector('code')?.textContent !== palette.primary ||
          swatch.querySelector('.soft-chip')?.textContent !== palette.background) return;
    }
    for (const table of document.querySelectorAll('#color-resources .resource-table')) {
      const group = table.closest('details');
      const toggle = group?.querySelector('summary');
      if (!toggle || group.open) return;
      const caption = toggle.querySelector('span')?.textContent ?? '';
      const count = table.querySelectorAll('tr[data-rating]:not([data-rating="unknown"])').length;
      if (parseInt(caption, 10) !== count ||
          /[+＋]/.test(caption) !== !!table.querySelector('tr[data-rating="unknown"]')) return;
      toggle.click();
      if (!group.open) return;
      toggle.click();
      if (group.open) return;
    }
    if (document.querySelector('#demo-grade, .grade-picker')) return;
    const panel=document.querySelector('#metric-panel');
    const choices=panel.querySelectorAll('button');
    if (choices[choices.length - 1]?.value !== 'uv_index' ||
        !document.querySelector('#rating-copy .metric-explainer:last-child [data-copy-key="env_uv_index_name"]') ||
        !document.querySelector('#standard-copy .standard-copy-card:last-child [data-copy-key="env_standard_who_uv_index_name"]')) return;
    if (Array.from(choices).slice(0,3).map(b => b.value).join() !== 'pmv,humidity,outdoor_pressure') return;
    if(choices.length!==20 || panel.querySelectorAll('[role=group]').length!==4) return;
    select.click();
    if(panel.hidden || document.activeElement.value!=='co2') return;
    document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true}));
    if(document.activeElement.value!=='pm25') return;
    document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
    if(!panel.hidden || document.activeElement!==select) return;
    for (const metric of choices) {
      select.click();
      if(panel.hidden || panel.scrollWidth>panel.clientWidth+1) return;
      metric.click();
      if(!panel.hidden || metric.getAttribute('aria-pressed')!=='true') return;
      const catalog = window.ENV_METRIC_COPY[document.documentElement.lang.replace('zh-CN','zh-Hans')];
      const iconId = { pmv:'temperature', outdoor_temperature:'temperature', outdoor_humidity:'humidity', outdoor_pm25:'pm25', outdoor_pm10:'pm10', aqi_hj:'aqi', aqi_epa:'aqi' }[metric.value] ?? metric.value;
      const source = document.querySelector('.resource-card[data-metric="' + iconId + '"] svg');
      const current = select.querySelector('svg');
      if (!source?.isEqualNode(current) || !source.isEqualNode(metric.querySelector('svg')) ||
          !source.isEqualNode(document.querySelector('.demo-heading svg'))) return;
      const expectedColor = document.createElement('span');
      expectedColor.style.color = identity[metric.value === 'pmv' ? 'temperature' : metric.value].primary;
      if (current.parentElement.style.color !== expectedColor.style.color ||
          metric.querySelector('.demo-icon').style.color !== expectedColor.style.color) return;
      const options = window.ENV_PREVIEWS[metric.value];
      const scheme = document.querySelector('#demo-scheme');
      const menu = document.querySelector('#scheme-panel');
      const buttons = menu.querySelectorAll('button');
      scheme.click();
      const counts = {humidity:2,noise:2,pm25:3,pm10:3,outdoor_pm25:3,outdoor_pm10:3,hcho:3,o3:3,co:2,so2:4,no2:4,aqi_hj:2};
      if (buttons.length !== (counts[metric.value] ?? 1) || menu.hidden || document.activeElement !== buttons[0] ||
          !buttons[0].offsetWidth || !buttons[0].textContent.trim()) return;
      for (const [i, option] of (options ?? [null]).entries()) {
        const id = option?.id ?? metric.value;
        if (i) {
          scheme.click();
          const previous = document.querySelector('.demo-number').textContent;
          buttons[i].click();
          if (option.compare && options[i-1].basis === option.basis &&
              previous !== document.querySelector('.demo-number').textContent) return;
        }
        if (!i) buttons[0].click();
        if (!menu.hidden || buttons[i].getAttribute('aria-pressed') !== 'true' ||
            scheme.querySelector('b').textContent !== buttons[i].textContent) return;
        const base = 'env_'+id+'_';
        if (document.querySelector('.demo-description')?.textContent !== catalog[base+'meaning'] ||
            !document.querySelector('.demo-description').innerText.includes('\n')) return;
        const preview = document.querySelector('.demo-grid');
        const levels = option?.levels ?? Object.keys(window.ENV_PALETTE.ratings[metric.value]).filter(k=>k!=='unknown');
        const bands = [...preview.querySelectorAll('.demo-scale input[type=radio]')];
        if (bands.length !== levels.length || bands[0].getBoundingClientRect().top >= bands[1].getBoundingClientRect().top ||
            (i===0 && preview.querySelector(':checked')?.value !== levels[Math.floor(levels.length/2)]) ||
            document.querySelector('.metric-value b').textContent !== metric.querySelector('span:last-child').textContent ||
            document.querySelector('.demo-heading .demo-icon').style.color !== current.parentElement.style.color) return;
        const history = preview.querySelector('.demo-periods')?.textContent;
        const readings = new Set();
        for (const [index, band] of bands.entries()) {
          band.click();
          const key = levels[levels.length - 1 - index];
          const prefix = base+'rating_'+key+'_';
          if (!band.checked || band.value !== key || preview.querySelectorAll(':checked').length !== 1 ||
              preview.querySelectorAll('.demo-number').length !== 1 || preview.textContent.includes('undefined') ||
              preview.querySelector('.demo-periods')?.textContent !== history ||
              preview.querySelector('.demo-suggestion')?.textContent !== catalog[prefix+'detail'] ||
              preview.querySelector('.demo-label')?.textContent !== catalog[prefix+'label']) return;
          if (id === 'outdoor_pressure') {
            const change = preview.querySelector('.pressure-change')?.textContent;
            if (!change?.includes('ΔP · 3 h') || !change.endsWith('hPa')) return;
          }
          readings.add(preview.querySelector('.demo-number').textContent);
        }
        if (readings.size !== levels.length) return;
        const periods = preview.querySelectorAll('.demo-periods > div');
        const expectedPeriods = ['pm25','pm10','outdoor_pm25','outdoor_pm10'].includes(metric.value) ? 2 : metric.value === 'hcho' ? 1 : 0;
        if (periods.length !== expectedPeriods) return;
        for (const row of periods) if (!row.querySelector('b')) return;
      }
    }
    select.click();
    panel.querySelector('[value="co2"]').click();
  } else {
    const tabs = document.querySelectorAll('[data-platform]');
    if (tabs.length !== 4) return;
    for (const tab of tabs) {
      tab.click();
      if(document.querySelectorAll('.sample:not([hidden])').length !== 1 ||
         document.getElementById(tab.getAttribute('aria-controls')).hidden) return;
    }
    tabs[0].click();
  }
  document.body.dataset.controls = 'passed';
}
function exerciseOutdoorPM() {
  if (!document.getElementById('outdoor-pm')) return;
  const indoor = document.getElementById('pm-eea-panel');
  const outdoor = document.getElementById('outdoor-pm-eea-panel');
  if (indoor.hidden || outdoor.hidden) return;
  for (const scheme of ['hj','epa','eea']) {
    const tab = document.getElementById('outdoor-pm-' + scheme + '-tab');
    tab.click();
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    const source = document.getElementById('pm-' + scheme + '-panel');
    if (panel.hidden || indoor.hidden || tab.getAttribute('aria-selected') !== 'true' ||
        panel.innerHTML !== source.innerHTML || panel.querySelectorAll('.metric-scale.six > div').length !== 12 ||
        document.querySelectorAll('#outdoor-pm [role=tabpanel]:not([hidden])').length !== 1) return;
  }
  document.body.dataset.pm = 'passed';
}
let missing = false;
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json" };
const server = createServer((request, response) => {
  const pathname = new URL(request.url ?? "/", "http://127.0.0.1").pathname;
  const file = resolve(root, pathname === "/" ? "index.html" : `.${pathname}`);
  if (!file.startsWith(root)) return response.writeHead(403).end();
  response.setHeader("Content-Type", types[extname(file)] ?? "application/octet-stream");
  if(pathname === '/site.js') {
    read('site.js').then(script=>response.end(script+'\n('+exerciseOutdoorPM.toString()+')();'));
    return;
  }
  if(pathname === '/reference.js') {
    read('reference.js').then(script=>response.end(script+'\n('+exerciseReferences.toString()+')();'));
    return;
  }
  const stream = createReadStream(file);
  stream.on("error", () => { missing = true; response.writeHead(404).end(); });
  stream.pipe(response);
});
await new Promise((done) => server.listen(0, "127.0.0.1", done));
const address = server.address();
if (typeof address === "string" || address == null) throw new Error("Preview server failed");
const renderTargets = [
  ["index.html", ["看懂你身边的环境", "环境科学从业者、研究人员和爱好者", "在 GitHub 上查看源码", "category-mosaic"]],
  ["indicators.html", ["环境指标解读", "PMV 七点冷热感"]],
  ["design.html", ["设计参考", "图标资源", "评级解读文案"]],
  ["developer.html", ["开发参考", "快速开始", "EnvironmentCopy.xcstrings"]],
  ...Object.entries({
    index: ["Die eigene Umgebung verstehen", "Узнайте больше об окружающей среде"],
    indicators: ["Beleuchtungsstärke", "Освещённость"],
    design: ["Mäßige Luftverschmutzung", "Умеренное загрязнение воздуха"],
    developer: ["Schnellstart", "Быстрый старт"]
  }).flatMap(([page, [de, ru]]) => [
    [`${page}.html?lang=de`, ['<html lang="de"', "Bewertungsmethode", de, "design.html?lang=de"]],
    [`${page}.html?lang=ru`, ['<html lang="ru"', "Методика оценки", ru, "design.html?lang=ru"]]
  ]),
  ["developer.html?lang=zh-Hant", ["<html lang=\"zh-Hant\"", "開發參考", "LVGL 韌體"]],
  ["developer.html?lang=en", ["<html lang=\"en\"", "Developer Guide", "Quick start", "design.html?lang=en"]],
  ["developer.html?lang=ja", ["<html lang=\"ja\"", "開発者ガイド", "LVGLファームウェア"]],
  ["colors.html", ["设计参考", "id=\"color-resources\""]],
  ["index.html?lang=en#color-principles", ["Design Reference", "id=\"color-resources\""]],
  ["indicators.html?lang=en#icon-sources", ["Design Reference", "id=\"icon-resources\""]],
  ["index.html?lang=en#thermal", ["Environmental Metrics Explained", "id=\"thermal\""]],
  ["indicators.html?lang=zh-Hant", ["<html lang=\"zh-Hant\"", "環境指標解讀", "分檔邊界"]],
  ["indicators.html?lang=en", ["<html lang=\"en\"", "Environmental Metrics Explained", "rating boundaries"]],
  ["indicators.html?lang=ja", ["<html lang=\"ja\"", "環境指標の読み解き", "評価区分"]],
  ["design.html?lang=zh-Hant", ["<html lang=\"zh-Hant\"", "設計參考", "評級解讀文字"]],
  ["design.html?lang=en", ["<html lang=\"en\"", "Design Reference", "Icon assets", "Color resources", "Rating copy", "indicators.html?lang=en"]],
  ["design.html?lang=ja", ["<html lang=\"ja\"", "デザイン資料", "アイコン素材", "カラー資料"]],
  ["index.html?lang=zh-Hant", ["<html lang=\"zh-Hant\"", "環境評級指南"]],
  ["index.html?lang=en", ["<html lang=\"en\"", "Environmental Rating Guide", "environmental science professionals", "View source on GitHub", "indicators.html?lang=en"]],
  ["index.html?lang=ja", ["<html lang=\"ja\"", "環境評価ガイド"]]
];
try {
  for (const [url, expected] of renderTargets) {
    const output = await new Promise((done) => {
      const child = spawn(chrome, ["--headless=new", "--no-sandbox", "--disable-gpu", "--virtual-time-budget=1000", "--dump-dom", `http://127.0.0.1:${address.port}/${url}`]);
      let stdout = "";
      child.stdout.on("data", (chunk) => { stdout += chunk; });
      child.on("close", (code) => done({ code, stdout }));
    });
    if (url.startsWith('indicators.html') && !url.includes('#')) {
      const locale = new URL(url,'http://localhost').searchParams.get('lang') ?? 'zh-Hans';
      const {metrics} = JSON.parse(await read('../../content/'+locale+'.json'));
      for (const metric of ['outdoor_temperature', 'outdoor_humidity', 'outdoor_pressure']) {
        for (const [key, {label}] of Object.entries(metrics[metric].ratings)) {
          if (key !== 'unknown') includesAll(output.stdout, url, [
            `data-copy-key="env_${metric}_rating_${key}_label">${label}</b>`
          ]);
        }
      }
      for (const key of ['good','moderate','poor']) {
        const {label,summary} = metrics.co2.ratings[key];
        includesAll(output.stdout, url, [
          `data-copy-key="env_co2_rating_${key}_label">${label}</b>`,
          `data-copy-key="env_co2_rating_${key}_summary">${summary}</small>`
        ]);
      }
      includesAll(output.stdout, url, ['data-pm="passed"', metrics.outdoor_pm25.description, metrics.outdoor_pm10.description]);
      const notes = [...output.stdout.matchAll(/<p class="period-note">([^<]+)<\/p>/g)].map(m => m[1]);
      if (notes.length !== 9 || notes.slice(6).some((note,i) => note !== notes[i]) || !notes[2].includes('NowCast') || !notes[3].includes('30') ||
          notes[4] !== notes[5] || (url.includes('?lang=') && !url.includes('zh-Hant') &&
          notes.some(note => note.includes('每到整点') || note.includes('连续测满')))) {
        throw Error('Missing period guidance: ' + url);
      }
    }
    if (url.startsWith("design.html?lang=de")) includesAll(output.stdout, url, ["Die Konzentration ist derzeit hoch.", 'data-copy-key="env_co2_rating_poor_label">Schlecht<']);
    if (url.startsWith("design.html?lang=ru")) includesAll(output.stdout, url, ["Сейчас концентрация высокая.", 'data-copy-key="env_co2_rating_poor_label">Плохо<']);
    if (/^(design|developer)\.html/.test(url)) includesAll(output.stdout,url,['data-controls="passed"']);
    if (url.startsWith('design.html')) {
      const section = output.stdout.match(/id="icon-resources"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
      if ((section.match(/<a /g) ?? []).length !== 1 || !section.includes('href="downloads/icons.zip"') || section.includes('<dl>')) throw Error(url+' icon gallery mismatch');
    }
    if (url.startsWith('index.html') && !url.includes('#')) {
      const links = output.stdout.match(/<p class="project-links">(.*?)<\/p>/)?.[1] ?? '';
      if (links.split('<a ').length !== 2 || !links.includes('GitHub') || !links.includes('Apache 2.0')) throw Error(url+' project link mismatch');
    }
    if (output.code !== 0 || expected.some((text) => !output.stdout.includes(text))) {
      throw new Error(`${url} did not render expected content`);
    }
  }
} finally { server.close(); }
if (missing) throw new Error("A page requested a missing local resource");
console.log("All four guide pages passed browser checks");
