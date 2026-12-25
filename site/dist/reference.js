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
    pmv:['PMV','ISO 7730 · ASHRAE',[-3,-2,-1,0,1,2,3]],
    illuminance:['lx','RP-11-26',[20,80,150,300,450,600]],
    outdoor_temperature:['°C','CMA · JMA',[-35,-25,-15,-5,5,12,17,22,27,32,37,42]],
    outdoor_humidity:['%RH','JMA',[35,65,90]],
    uv_index:['UVI','WHO',[1,4,7,9,12]],
  };
  const schemes={...window.ENV_PREVIEWS};
  for (const [id,[unit,title,values]] of Object.entries(samples)) {
    const levels=Object.keys(ratings[id]).filter(key=>key!=='unknown');
    schemes[id]=[{id,unit,title,values,levels}];
  }
  $('#preview .design-chapter').innerHTML=`
    <div class="preview-top">
      <h2>${t.preview}</h2>
      <div class="preview-controls">
        ${['metric','scheme'].map(type=>`
          <div class="metric-picker">
            <button class="picker-toggle" id="demo-${type}" type="button" aria-expanded="false" aria-controls="${type}-panel" aria-labelledby="${type}-title ${type}-current">
              <span id="${type}-title" hidden>${t[type]}</span><span id="${type}-current" class="metric-value"></span>
            </button>
            <div class="picker-panel" id="${type}-panel" hidden></div>
          </div>`).join('')}
      </div>
    </div>
    <div class="demo-grid">
      <div class="demo-panel"></div>
      <div class="demo-copy"><p class="demo-suggestion" aria-live="polite"></p><p class="demo-description"></p></div>
    </div>`;
  const metric=$('#demo-metric');
  const categories=[
    ['pmv','humidity','outdoor_pressure'], ['co2','pm25','pm10','hcho','voc_index'], ['noise','illuminance'],
    ['outdoor_temperature','outdoor_humidity','outdoor_pm25','outdoor_pm10','o3','co','so2','no2','aqi_hj','uv_index']
  ];
  const panel=$('#metric-panel'), standards=$('#scheme-panel');
  const sharedIcons = {pmv:'temperature', outdoor_temperature:'temperature', outdoor_humidity:'humidity', outdoor_pm25:'pm25', outdoor_pm10:'pm10', aqi_hj:'aqi', aqi_epa:'aqi'};
  function symbolFor(id){
    const icon=sharedIcons[id] ?? id;
    return iconFor[icon]?`<span class="demo-icon" style="color:${identity[id === 'pmv' ? 'temperature' : id].primary}">${iconFor[icon].outerHTML}</span>`:'';
  }
  const metricName=id=>id==='aqi_hj'?'AQI':copy['env_'+id+'_name'];
  panel.innerHTML=t.groups.split(' / ').map((name,i)=>`
    <div role="group" aria-label="${name}">
      <strong>${name}</strong>
      ${categories[i].map(id=>`<button type="button" value="${id}" aria-pressed="false">${symbolFor(id)}<span>${metricName(id)}</span></button>`).join('')}
    </div>`).join('');
  const choices=[...panel.querySelectorAll('button')];
  function bindPicker(trigger,panel,choose){
    const picker=trigger.parentElement;
    function closePicker(restoreFocus=false){
      panel.hidden=true;
      trigger.setAttribute('aria-expanded','false');
      if(restoreFocus)trigger.focus({preventScroll:true});
    }
    function openPicker(){
      panel.hidden=false;
      trigger.setAttribute('aria-expanded','true');
      const current=panel.querySelector('[aria-pressed=true]');
      current.focus({preventScroll:true});
      panel.scrollTop=current.offsetTop-(panel.clientHeight-current.offsetHeight)/2;
    }
    trigger.onclick=()=>panel.hidden?openPicker():closePicker(true);
    panel.onclick=event=>{
      const choice=event.target.closest('button');
      if(!choice)return;
      if(choice.getAttribute('aria-pressed')!=='true')choose(choice.value);
      closePicker(true);
    };
    picker.addEventListener('keydown',event=>{
      const choices=[...panel.querySelectorAll('button')];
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
  }
  bindPicker(metric,panel,chooseMetric);
  bindPicker($('#demo-scheme'),standards,chooseScheme);
  const title=option=>t[option.title] ?? option.title;
  const schemeName=option=>title(option)+(option.basis?.includes(' h')?' · '+option.basis:'');
  let active, reading;
  function paint(option){
    const {id,unit,levels,values,history,basis}=option;
    const base='env_'+id+'_';
    const name=copy[base+'name'];
    $('.demo-description').textContent=copy[base+'meaning'];
    const paired=Array.isArray(values[0]);
    const caption=option.previous !== undefined ? '' : history?t.liveReading:(!paired && basis?.includes(' h')?basis:'');
    const live=caption ? `<small class="reading-time">${caption}</small>` : '';
    const sameBasis=active && active.unit===unit && active.basis===basis;
    const matched=sameBasis ? option.compare?.[reading] : null;
    const initial=matched ?? levels[Math.floor(levels.length/2)];
    active=option;
    // Keep the DOM in visual order so native radio arrow keys follow the scale.
    const bands=[...levels].reverse().map(key=>{
      const label=copy[base+'rating_'+key+'_label'];
      return `<label title="${label}" style="--band:${ratings[id][key].graphic}">
        <input type="radio" name="preview-grade" value="${key}" aria-label="${label}" ${key===initial?'checked':''}>
        <i aria-hidden="true"></i>
      </label>`;
    }).join('');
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
    const tone=identity[id==='pmv'?'temperature':id];
    $('.demo-panel').innerHTML=`
      <div class="demo-current">
        <div class="demo-scale" role="radiogroup" aria-label="${name} · ${t.grade}" aria-orientation="vertical">${bands}</div>
        <div class="demo-reading">
          <div class="demo-heading">
            <span class="demo-symbol" style="background:${tone.background}">${symbolFor(id)}</span>
            <strong>${name}</strong>${live}
          </div>
          <div class="demo-line demo-result" aria-live="polite" aria-atomic="true"></div>
        </div>
      </div>
      ${periods}`;
    function showGrade(key, sample=values[levels.indexOf(key)]){
      const palette=ratings[id][key], prefix=base+'rating_'+key+'_';
      reading=sample;
      const number=paired ? sample.map((v,i)=>
        `<span><small>${basis.split(' / ')[i]}</small> ${v.toLocaleString(lang)} <small>${unit}</small></span>`
      ).join('') : `${sample.toLocaleString(lang, option.previous === undefined ? undefined : {minimumFractionDigits:1, useGrouping:false})} <small>${unit}</small>`;
      $('.demo-result').innerHTML=`
        <div class="demo-number${paired?' paired':''}"${history ? ` style="color:${palette.status}"` : ''}>${number}</div>
        <b class="demo-label" style="background:${palette.background};color:${palette.text}">${copy[prefix+'label']}</b>`;
      if (option.previous !== undefined) {
        const change = (sample - option.previous).toLocaleString(lang, {
          minimumFractionDigits:1, maximumFractionDigits:1, signDisplay:'exceptZero'
        });
        const delta = document.createElement('small');
        delta.className = 'pressure-change';
        const arrow = {falling_quickly:'↓↓', falling:'↓', steady:'→', rising:'↑', rising_quickly:'↑↑'};
        delta.textContent = `${arrow[key]}  ΔP · ${basis}   ${change} ${unit}`;
        $('.demo-result').append(delta);
      }
      $('.demo-suggestion').textContent=copy[prefix+'detail'];
    }
    $('.demo-scale').onchange=event=>showGrade(event.target.value);
    showGrade(initial,matched ? reading : undefined);
  }
  function chooseMetric(id){
    metric.value=id;
    active=null;
    $('#metric-current').innerHTML=symbolFor(id)+`<b>${metricName(id)}</b>`;
    for(const choice of choices)choice.setAttribute('aria-pressed',String(choice.value===id));
    const options=schemes[id];
    standards.innerHTML=options.map((option,i)=>`
      <button type="button" value="${i}"><span>${schemeName(option)}</span></button>`).join('');
    chooseScheme(0);
  }
  function chooseScheme(index){
    const option=schemes[metric.value][index];
    $('#scheme-current').innerHTML=`<b>${schemeName(option)}</b>`;
    for(const button of standards.children)button.setAttribute('aria-pressed',String(button.value===String(index)));
    paint(option);
  }
  chooseMetric('co2');
  $('#preview').hidden=false;
})();
