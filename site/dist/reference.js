(() => {
  const lang = document.documentElement.lang.replace('zh-CN','zh-Hans');
  const t = window.ENV_REFERENCE[lang];
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const notice = document.createElement('div');
  notice.className = 'copy-notice';
  notice.setAttribute('role','status');
  document.body.append(notice);
  let timer;
  function copyable(node,inline=false){
    const button = document.createElement('button');
    button.type = 'button';
    button.className = inline ? 'copy-hex' : 'copy-action';
    button.textContent = inline ? node.textContent : t.copy;
    button.setAttribute('aria-label', t.copy+' '+node.textContent.slice(0,40));
    if(inline) node.replaceChildren(button);
    else node.after(button);
    button.addEventListener('click', async()=>{
      try {
        await navigator.clipboard.writeText(node.textContent);
        notice.textContent=t.done;
      } catch {
        const selection = window.getSelection();
        selection.selectAllChildren(node);
        notice.textContent=t.manual;
      }
      clearTimeout(timer);
      timer=setTimeout(()=>notice.textContent='',2100);
    });
  }
  for(const button of $$('[data-platform]')){
    button.onclick=()=>{
      for(const tab of $$('[data-platform]')){
        tab.setAttribute('aria-pressed',String(tab===button));
        document.getElementById(tab.getAttribute('aria-controls')).hidden=tab!==button;
      }
    };
  }
  $$('.sample pre').forEach(pre=>copyable(pre));
  if(!$('#preview'))return;
  const copy=window.ENV_METRIC_COPY[lang];
  const {identity,ratings}=window.ENV_PALETTE;
  const iconFor = Object.fromEntries(
    $$('.resource-card').map(card => [card.dataset.metric, card.querySelector('svg')])
  );
  const local = path => path.replace('.html', '.html'+location.search);
  const link = (file,label)=>`<a href="downloads/${file}" download>${label} ↓</a>`;
  $('.design-hero .lead').textContent=t.design;
  $('#icon-resources .section-heading').insertAdjacentHTML('beforeend',`<div class="ref-links">${link('icons.zip',t.downloadIcons)}</div>`);
  $('#color-resources .section-heading').insertAdjacentHTML('beforeend',`<p>${t.assets}</p><div class="ref-links">${link('colors.json','JSON')}${link('colors.css','CSS')}</div>`);
  $('#rating-copy .section-heading').insertAdjacentHTML('beforeend',`<div class="ref-links"><a href="${local('developer.html#downloads')}">${t.downloads} ↗</a></div>`);
  $('#standard-copy').insertAdjacentHTML('afterend',`<section class="section"><div class="container design-chapter"><h2>${t.usage}</h2><p>${t.rights}</p><div class="ref-links"><a href="LICENSE.txt">Apache License 2.0</a><a href="https://github.com/tapeterjiang-gif/environment_rating/blob/main/LICENSE-SCOPE.md" target="_blank" rel="noopener noreferrer">LICENSE-SCOPE.md ↗</a><a href="${local('developer.html#quick-start')}">${t.link} ↗</a></div></div></section>`);
  $$('#color-resources code,.soft-chip').filter(n=>/^#[0-9a-f]{6}$/i.test(n.textContent)).forEach(n=>copyable(n,true));
  $$('.metric-explainer p [data-copy-key], .standard-copy-card p [data-copy-key]').forEach(n=>copyable(n));

  // Representative readings in grade order, with the applicable scheme shown.
  const samples={
    voc_index:['','Sensirion',[100,200,320,450]],
    co2:['ppm','UBA',[650,1200,2400]],
    pmv:['PMV','ISO 7730',[-3,-2,-1,0,1,2,3]],
    humidity:['%RH','EPA',[20,45,55,70]],
    pm25:['μg/m³','EEA',[4,10,32,70,110,160]],
    pm10:['μg/m³','EEA',[10,30,70,150,230,300]],
    hcho:['mg/m³','WHO',[0.01,0.04,0.08,0.15,0.35,0.6]],
    noise:['dB(A)','WHO · 35 dB(A)',[30,40,50,60]],
    illuminance:['lx','RP-11-26',[20,80,150,300,450,600]],
    o3:['μg/m³','EEA · 1 h',[40,80,110,140,170,200]],
    co:['ppm','EPA · 8 h',[2,7,11,14,20,35]],
    so2:['μg/m³','EEA · 1 h',[10,30,80,160,210,300]],
    no2:['μg/m³','EEA · 1 h',[5,18,40,80,125,170]],
    outdoor_temperature:['°C','CMA · JMA',[-35,-25,-15,-5,5,12,17,22,27,32,37,42]],
    outdoor_humidity:['%RH','JMA',[35,65,90]],
    uv_index:['UVI','WHO',[1,4,7,9,12]],
    aqi_hj:['','HJ 633—2026',[25,75,125,175,250,350]],
    aqi_epa:['','US EPA',[25,75,125,175,250,350]]
  };
  samples.outdoor_pm25 = samples.pm25;
  samples.outdoor_pm10 = samples.pm10;
  $('#preview .design-chapter').innerHTML=`
    <div class="preview-top">
      <h2>${t.preview}</h2>
      <div class="metric-picker">
        <button id="demo-metric" type="button" aria-expanded="false" aria-controls="metric-panel" aria-labelledby="metric-title metric-current">
          <span id="metric-title" hidden>${t.metric}</span><span id="metric-current" class="metric-value"></span>
        </button>
        <div id="metric-panel" hidden></div>
      </div>
    </div>
    <div class="grade-picker">
      <span id="grade-title" hidden>${t.grade}</span>
      <div id="demo-grade" role="radiogroup" aria-labelledby="grade-title"></div>
    </div>
    <div class="demo-content">
      <div class="demo-grid" aria-live="polite"></div>
      <div class="demo-copy"><p class="demo-description"></p><p class="demo-interpretation"></p></div>
    </div>`;
  const metric=$('#demo-metric'), grade=$('#demo-grade');
  const categories=[
    ['pmv','humidity'], ['co2','pm25','pm10','hcho','voc_index'], ['noise','illuminance'],
    ['outdoor_temperature','outdoor_humidity','outdoor_pm25','outdoor_pm10','o3','co','so2','no2','uv_index','aqi_hj','aqi_epa']
  ];
  const panel=$('#metric-panel'), picker=$('.metric-picker');
  const sharedIcons = {pmv:'temperature', outdoor_temperature:'temperature', outdoor_humidity:'humidity', outdoor_pm25:'pm25', outdoor_pm10:'pm10', aqi_hj:'aqi', aqi_epa:'aqi'};
  function symbolFor(id){
    const icon=sharedIcons[id] ?? id;
    return iconFor[icon]?`<span class="demo-icon" style="color:${identity[id === 'pmv' ? 'temperature' : id].primary}">${iconFor[icon].outerHTML}</span>`:'';
  }
  panel.innerHTML=t.groups.split(' / ').map((name,i)=>`
    <div role="group" aria-label="${name}">
      <strong>${name}</strong>
      ${categories[i].map(id=>`<button type="button" value="${id}" aria-pressed="false">${symbolFor(id)}<span>${copy['env_'+id+'_name']}</span></button>`).join('')}
    </div>`).join('');
  const choices=[...panel.querySelectorAll('button')];
  function closePicker(restoreFocus=false){
    panel.hidden=true;
    metric.setAttribute('aria-expanded','false');
    if(restoreFocus)metric.focus({preventScroll:true});
  }
  function openPicker(){
    panel.hidden=false;
    metric.setAttribute('aria-expanded','true');
    const current=panel.querySelector('[aria-pressed=true]');
    current.focus({preventScroll:true});
    panel.scrollTop=current.offsetTop-(panel.clientHeight-current.offsetHeight)/2;
  }
  metric.onclick=()=>panel.hidden?openPicker():closePicker(true);
  for(const choice of choices)choice.onclick=()=>{
    if(metric.value!==choice.value)chooseMetric(choice.value);
    closePicker(true);
  };
  picker.addEventListener('keydown',event=>{
    const index=choices.indexOf(event.target);
    if(event.key==='Escape' && !panel.hidden)closePicker(true);
    else if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
      if(panel.hidden)openPicker();
      else {
        const next=event.key==='Home'?0:event.key==='End'?choices.length-1:
          (index+(event.key==='ArrowDown'?1:-1)+choices.length)%choices.length;
        choices[next].focus();
      }
    }else return;
    event.preventDefault();
  });
  document.addEventListener('pointerdown',event=>{
    if(!panel.hidden && !picker.contains(event.target))closePicker();
  });
  document.addEventListener('focusin',event=>{
    if(!panel.hidden && !picker.contains(event.target))closePicker();
  });
  const keys=id=>Object.keys(ratings[id]).filter(k=>k!=='unknown');
  function paint(){
    const id=metric.value, key=grade.querySelector(':checked').value, levels=keys(id);
    const palette=ratings[id][key], base='env_'+id+'_', prefix=base+'rating_'+key+'_';
    const [unit,source,values]=samples[id];
    const num=values[levels.indexOf(key)]?.toLocaleString(lang)??'—';
    const name=copy[base+'name'];
    const badge=`<b class="demo-label" style="background:${palette.background};color:${palette.text}">${copy[prefix+'label']}</b>`;
    const history = window.ENV_PERIOD_PREVIEWS[id];
    const live = history ? `<small class="reading-time">${t.liveReading}</small>` : '';
    const value=`<div class="demo-number"${history ? ` style="color:${palette.status}"` : ''}>${live}${num} <small>${unit}</small></div>`;
    const symbol=symbolFor(id);
    const scale=levels.map(k=>`<i class="${k===key?'selected':''}" style="background:${ratings[id][k].graphic}"></i>`).join('');
    let periods = '';
    if (history) {
      const rows = Object.entries(history).map(([time, result]) => {
        const grade = result.quality.replaceAll('-', '_');
        const color = ratings[id][grade];
        const label = copy[base+'rating_'+grade+'_label'];
        const value = result.value?.toLocaleString(lang);
        const body = result.value == null
          ? `<span>${t.collecting}</span>`
          : `<span>${value} ${unit}</span><b style="color:${color.text};background:${color.background}">${label}</b>`;
        return `<div><span>${t[time]}</span>${body}</div>`;
      });
      periods = `<div class="demo-periods">${rows.join('')}</div>`;
    }
    $('.demo-grid').innerHTML=`
        ${key==='unknown'?'':`<div class="demo-scale" aria-hidden="true">${scale}</div>`}
      <div class="demo-reading">
        <div class="demo-line">${symbol}<strong>${name}</strong><small>${source}</small></div>
        <div class="demo-line">${value}${badge}</div>
        <p class="demo-suggestion">${copy[prefix+'detail']}</p>
        ${periods}
      </div>`;
  }
  function chooseMetric(id){
    metric.value=id;
    $('.demo-description').textContent=copy['env_'+id+'_description'];
    $('.demo-interpretation').textContent=copy['env_'+id+'_advice'];
    $('.metric-value').innerHTML=symbolFor(id)+`<b>${copy['env_'+id+'_name']}</b>`;
    for(const choice of choices)choice.setAttribute('aria-pressed',String(choice.value===id));
    const levels=keys(id);
    const selected=id==='co2'?'moderate':levels[Math.floor(levels.length/2)];
    grade.innerHTML=[...levels,'unknown'].map(key=>`
      <label style="--level:${ratings[id][key].status}">
        <input type="radio" name="preview-grade" value="${key}" ${key===selected?'checked':''}>
        <span>${copy['env_'+id+'_rating_'+key+'_label']}</span>
      </label>`).join('');
    paint();
  };
  grade.onchange=paint;
  chooseMetric('co2');
  $('#preview').hidden=false;
})();
