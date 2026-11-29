const season = payload.routeSeason;
const localToday = new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(new Date());
let boardDate = localToday >= season.first && localToday <= season.last ? localToday : season.checked;
function weekdayOf(date){return (new Date(date+'T12:00:00Z').getUTCDay()+6)%7}
function serviceOn(f,date){return f.periods.find(p=>p.start<=date && date<=p.end && weekdayOf(date)===p.weekday)}
function clockMinutes(value){const [h,m]=value.split(':').map(Number);return h*60+m}
function routeOffset(p){return clockMinutes(p.arrival)+1440*p.day-clockMinutes(p.departure)-p.minutes}
function offsetLabel(minutes){return minutes===0?'なし':(minutes>0?'＋':'−')+Math.floor(Math.abs(minutes)/60)+'時間'+(Math.abs(minutes)%60?'30分':'')}
function tripFlight(c,num,date){
  const legacy=c.flights.find(x=>x.number===num)||c.flights[0]||{};
  const record=season.flights.find(f=>f.number===num),airport=payload.routeAirports.find(a=>a.code===record?.to);
  if(!record||airport?.cityId!==c.id)return null;
  const day=date||boardDate,p=serviceOn(record,day);if(!p)return null;
  return {...legacy,...p,number:num,from:'HND',to:airport.code,toName:airport.airport,fromOffset:9,km:airport.km,toOffset:9+routeOffset(p)/60,date:day,period:day+' 羽田発・公表ダイヤ',checked:season.checked,source:record.source};
}
function directoryRows(){
  return payload.routeAirports.map(a=>{
    const c=cities.find(c=>c.id===a.cityId);
    return {...a,id:c?.id||a.code.toLowerCase(),open:!!c,codes:[a.code],aliases:c?.directory?.aliases||[],services:season.flights.filter(f=>f.to===a.code)};
  }).sort((a,b)=>Number(b.open)-Number(a.open)||a.name.localeCompare(b.name,'ja'));
}
function selectedAirport(){return directoryRows().find(a=>a.id===route()[1])}
function calendarPanel(a){
  if(!a)return '';
  const rows=a.services.map(f=>({f,p:serviceOn(f,boardDate)})).filter(x=>x.p).sort((a,b)=>a.p.departure.localeCompare(b.p.departure));
  const dayTag=n=>n<0?'（前日）':n>0?'（翌日）':'';
  const alternatives=a.services.flatMap(f=>f.periods.flatMap(p=>{let d=new Date((p.start>boardDate?p.start:boardDate)+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+(7+p.weekday-weekdayOf(d.toISOString().slice(0,10)))%7);const key=d.toISOString().slice(0,10);return key>boardDate&&key<=p.end?[key]:[]})).sort();
  return `<section class="departure-desk departures-v4" id="fids"><div class="fids-title"><div><small>HND → ${h(a.code)}</small><h2 tabindex="-1">${h(a.airport)} 行き</h2></div><span>${a.open?'探索公開中':'文化探索は準備中'}</span></div>
    <label class="calendar-row">羽田出発日 <input type="date" data-board-date min="${season.first}" max="${season.last}" value="${boardDate}"></label>
    ${rows.map(({f,p})=>`<div class="flight-line"><span><b>${h(f.number)}</b><small>羽田 HND · ${p.terminal?'T'+p.terminal:'ターミナルは当日確認'}</small></span><span><strong>${p.departure} → ${p.arrival}</strong> ${dayTag(p.day)}<small>${a.code}着 ／ ${Math.floor(p.minutes/60)}時間${p.minutes%60}分</small></span>${a.open?`<a data-choose-flight="${f.number}" href="#/boarding/${a.cityId}/${f.number}/${boardDate}">この便を選ぶ</a>`:''}</div>`).join('')||`<p>この日の掲載対象便はありません。${alternatives.length?` <button data-next-date="${alternatives[0]}">${alternatives[0]}の便を見る</button>`:''}</p>`}
    <p class="route-facts">空港間 約${a.km.toLocaleString('ja-JP')} km${rows.length?' ／ 日本との時差 '+offsetLabel(routeOffset(rows[0].p)):''}。出発・到着とも現地時刻。</p>
</section>`;
}
document.addEventListener('change',e=>{
  if(!e.target.matches('[data-board-date]'))return;
  const value=e.target.value;if(value<season.first||value>season.last){e.target.value=boardDate;return}
  boardDate=value;document.querySelector('#fids').outerHTML=calendarPanel(selectedAirport());
  document.querySelector('[data-board-date]').focus({preventScroll:true});
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-next-date]');if(!b)return;
  boardDate=b.dataset.nextDate;document.querySelector('#fids').outerHTML=calendarPanel(selectedAirport());document.querySelector('[data-board-date]').focus({preventScroll:true});
});
function lobbySources(){
 const plans=season.flights.map(f=>`<li>${external(f.source,f.number+' ／ '+f.to)} ${(f.extraSources||[]).map((url,i)=>external(url,'補足 '+(i+1))).join(' ')}</li>`).join('');
 return `<details class="sourcegroup"><summary>羽田の出発ロビー・国際線ダイヤ</summary><p>ロビーは羽田第3ターミナル3階を題材にした創作図です。${external('https://tokyo-haneda.com/ja/floor/terminal3/3rd_floor.html','羽田空港 フロアガイド')}</p><p>${season.first} ～ ${season.last} ／ 確認日 ${season.checked}。羽田発のANA自社運航国際旅客便を対象とし、共同運航便と他社の運航日は除いています。NH843の11月1〜19日、NH851の11月1〜6日は実運航会社の確認を保留しました。</p>${external(season.official,'ANA 国際線運航計画')}　${external('https://www.ana.co.jp/ja/jp/international/theme/haneda-t2/','出発ターミナル')}　${external(season.coordinates,'距離の計算に使った空港座標')}<ul>${plans}</ul></details>`;
}
