// Export exactly the icons and palettes displayed on the design page.
import { createHash } from 'node:crypto';
export async function designAssets(read, zip) {
  const page = await read('site/dist/design.html');
  const manifest = JSON.parse(await read('content/manifest.json'));
  const names = ['temperature','humidity','co2','pm25','pm10','hcho','voc_index','noise','illuminance','o3','co','so2','no2','uv_index'];
  const files = [...page.matchAll(/data-icon-src="(assets\/icons\/[^"]+\.svg)"/g)].map(m=>m[1]);
  const tones = [...page.matchAll(/class="color-resource" style="--tone:(#\w+);--soft-tone:(#\w+)"/g)];
  if (files.length !== names.length || tones.length !== 14) throw Error('Check design asset mapping');
  const identity = {}, ratings = {}, iconMap = {};
  const css = [':root {'];
  const add = (key,values) => {
    for (const [role,value] of Object.entries(values)) css.push('  --env-'+(key+'-'+role).replaceAll('_','-')+': '+value+';');
    return values;
  };
  names.forEach((id,i)=>{
    const [,primary,background]=tones[i];
    identity[id]=add(id,{primary,background});
    iconMap[id]=files[i].replace('assets/','');
  });
  const groups = ['aqi_hj','pmv','humidity','co2','pm25','voc_index','noise','illuminance','uv_index'];
  const tables = [...page.matchAll(/<table class="resource-table">([\s\S]*?)<\/table>/g)];
  if (tables.length !== groups.length) throw Error('Unexpected palette count');
  for (const [i,id] of groups.entries()) {
    const rows = [...tables[i][1].matchAll(/<tr><t[hd]>(.*?)<\/t[hd]>(.*?)<\/tr>/gs)].filter(m=>m[2].includes('<td>'));
    const rules = manifest.metrics[id].ratings.slice(rows[0][1].includes('未知')?0:1);
    if (rules.length !== rows.length) throw Error('Palette mismatch: '+id);
    ratings[id]={};
    rows.forEach((row,j)=>{
      const colors=[...row[2].matchAll(/<code>(#[a-f0-9]{6})<\/code>/gi)].map(m=>m[1]);
      if(colors.length!==4)throw Error('Missing color: '+id);
      const [status,background,graphic,text]=colors;
      ratings[id][rules[j].id]={status,background,graphic,text};
    });
  }
  for (const id of ['pm10','hcho','o3','co','so2','no2']) ratings[id]=ratings.pm25;
  ratings.aqi_epa=ratings.aqi_hj;
  for(const [id,levels] of Object.entries(ratings)){
    levels.unknown ??= ratings.co2.unknown;
    for(const [grade,colors] of Object.entries(levels)) add(id+'-'+grade,colors);
  }
  const json = data=>Buffer.from(JSON.stringify(data,null,2)+'\n');
  const icons=[...new Set(files),'assets/icons/material/LICENSE'].map(path=>[path.slice(7),path]);
  icons.push(['icons.json',json(iconMap)],['LICENSE','LICENSE'],['LICENSE-SCOPE.md','LICENSE-SCOPE.md']);
  const colors=[['colors.json',json({identity,ratings})],['colors.css',Buffer.from(css.join('\n')+'\n}\n')]];
  const bundle=[...icons,...colors,['copy/manifest.json','content/manifest.json'],...manifest.locales.map(l=>['copy/'+l+'.json','content/'+l+'.json'])];
  const outputs=new Map([...colors,['icons.zip',await zip(icons)],['design.zip',await zip(bundle)]]);
  const index=Object.fromEntries([...outputs].map(([name,data])=>[name,{bytes:data.length,sha256:createHash('sha256').update(data).digest('hex')}]));
  outputs.set('design-index.json',json(index));
  return outputs;
}
