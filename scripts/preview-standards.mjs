// Generate the static preview from the same WebAssembly API as the product.
import {createEnvironmentRating, PMStandard, FormaldehydeStandard, OutdoorIndexStandard} from '../web/dist/index.js';

export async function previewStandards(palette) {
  const {air, period, thermal, soundLight, outdoorIndex, outdoorPressure} = await createEnvironmentRating();
  const schemes = {};
  const add = (id, title, unit, basis, values, rate, history) => {
    const grade = value => rate(...[value].flat()).replaceAll('-', '_');
    const levels = values.map(grade);
    if (new Set(levels).size !== values.length || levels.some(k => k === 'unknown' || !palette.ratings[id][k])) {
      throw Error('Invalid preview: '+id+' '+title+' '+levels);
    }
    (schemes[id] ??= []).push({id,title,unit,basis,values,levels,history,grade});
  };
  for (const [id, yesterday, hour] of [
    ['pm25',8,18], ['pm10',24,60], ['outdoor_pm25',12,28], ['outdoor_pm10',32,75]
  ]) {
    const pm = id.replace('outdoor_', '');
    const minutes = [...Array(1440).fill(yesterday), ...Array(60).fill(hour)];
    for (const [title, standard, fine, coarse] of [
      ['EEA', PMStandard.eeaAQI2024, [4,10,32,70,110,160], [10,30,70,150,230,300]],
      ['HJ 633—2026', PMStandard.hj6332026, [20,45,85,130,200,300], [30,75,180,300,380,460]],
      ['US EPA', PMStandard.epaAQI2026, [5,20,45,90,170,260], [30,100,200,300,390,460]]
    ]) {
      const result = type => period[pm](minutes,{standard,period:type,endMinute:60});
      const history = standard === PMStandard.epaAQI2026
        ? {nowCast:result('nowcast'), yesterday:result('day')}
        : {lastHour:result('hour'), [standard === PMStandard.eeaAQI2024?'dayReference':'yesterday']:result('day')};
      add(id,title,'μg/m³','live',pm==='pm25'?fine:coarse,x=>air[pm](x,standard),history);
    }
  }
  for (const [title,standard,values] of [
    ['WHO',FormaldehydeStandard.who2010,[0.01,0.04,0.08,0.15,0.35,0.6]],
    ['GB/T 18883—2022',FormaldehydeStandard.gbt188832022,[0.01,0.03,0.06,0.12,0.3,0.5]],
    ['OEHHA',FormaldehydeStandard.oehha2008,[0.01,0.02,0.04,0.08,0.2,0.35]]
  ]) {
    const minutes = [...Array(30).fill(0.08),...Array(30).fill(0.04)];
    add('hcho',title,'mg/m³','live',values,x=>air.formaldehyde(x,standard),
      {[standard===FormaldehydeStandard.who2010?'halfHour':'rollingHour']:period.formaldehyde(minutes,standard)});
  }
  add('humidity','UBA','%RH','live',[30,50,70],x=>thermal.rateHumidity(x,'uba'));
  add('humidity','US EPA','%RH','live',[20,45,55,70],x=>thermal.rateHumidity(x,'epa'));
  add('noise','homeNoise','dB(A)','live',[30,40,50,60],x=>soundLight.noise(x,'home'));
  add('noise','sleepNoise','dB(A)','live',[25,35,45,55],x=>soundLight.noise(x,'sleep'));
  add('o3','EEA','μg/m³','1 h',[40,80,110,140,170,200],air.o3Eea);
  add('o3','HJ 633—2026','μg/m³','1 h',[80,180,250,350,500,850],air.o3Hj);
  add('o3','US EPA','ppm','8 h / 1 h',[[0.04,0.06],[0.06,0.08],[0.08,0.1],[0.09,0.14],[0.13,0.22],[0.18,0.42]],air.o3Epa);
  add('co','US EPA','ppm','8 h',[2,7,11,14,20,35],air.coEpa);
  add('co','HJ 633—2026','mg/m³','1 h',[3,8,20,50,75,100],air.coHj);
  add('so2','EEA','μg/m³','1 h',[10,30,80,160,210,300],air.so2Eea);
  add('so2','HJ 633—2026','μg/m³','1 h',[80,300,580,750],air.so2HjHourly);
  add('so2','HJ 633—2026','μg/m³','24 h',[30,100,300,600,1200,1800],air.so2HjDaily);
  add('so2','US EPA','ppb','1 h / 24 h',[[20,10],[50,25],[120,60],[240,150],[480,360],[810,650]],air.so2Epa);
  add('no2','EEA','μg/m³','1 h',[5,18,40,80,125,170],air.no2Eea);
  add('no2','HJ 633—2026','μg/m³','1 h',[50,150,400,900,1600,2500],air.no2HjHourly);
  add('no2','HJ 633—2026','μg/m³','24 h',[25,60,130,220,400,650],air.no2HjDaily);
  add('no2','US EPA','ppb','1 h',[30,80,180,500,900,1400],air.no2Epa);
  for (const [id,title,std] of [['aqi_hj','HJ 633—2026',OutdoorIndexStandard.hj6332026],['aqi_epa','US EPA',OutdoorIndexStandard.epaAQI2026]]) {
    add(id,title,'','index',[25,75,125,175,250,350],x=>outdoorIndex.rate(x,std));
  }
  schemes.aqi_hj.push(...schemes.aqi_epa);
  delete schemes.aqi_epa;
  const previous = 1013.2;
  add('outdoor_pressure','Met Office','hPa','3 h',[1008.4,1010.8,1013.2,1015.6,1018],
    current => outdoorPressure.rate(current, previous));
  schemes.outdoor_pressure[0].previous = previous;
  // Only compare readings with matching units and time bases.
  for (const options of Object.values(schemes)) {
    for (const scheme of options) {
      const peers = options.filter(o=>o.unit===scheme.unit && o.basis===scheme.basis);
      if (peers.length>1) scheme.compare=Object.fromEntries(peers.flatMap(o=>o.values.map(x=>[x,scheme.grade(x)])));
      delete scheme.grade;
    }
  }
  return schemes;
}
