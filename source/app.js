'use strict';
const payload=JSON.parse(document.querySelector('#payload').textContent),{cities,assets,land}=payload,main=document.querySelector('main');
const h=(v='')=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safe=u=>{try{const a=new URL(u);return /^https?:$/.test(a.protocol)?a.href:''}catch{return ''}};
const external=(url,label)=>safe(url)?`<a href="${h(safe(url))}" target="_blank" rel="noopener noreferrer">${h(label)} ↗</a>`:'';
const img=(file,alt,cls='')=>assets[file]?`<img class="${cls}" alt="${h(alt)}" src="${assets[file]}">`:'';
function stored(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}
const prefix='beyond.airport.v1.',initial=stored(prefix+'record',{});let record=initial&&typeof initial==='object'&&!Array.isArray(initial)?initial:{},saveFailed=false;
function notify(t){document.querySelector('#notice').textContent=t;clearTimeout(notify.timer);notify.timer=setTimeout(()=>document.querySelector('#notice').textContent='',3400)}
function write(k,v){try{localStorage.setItem(prefix+k,JSON.stringify(v));return true}catch{notify('この端末では保存できません。現在の画面では引き続き遊べます。');return false}}
const route=()=>location.hash.slice(1).split('/').filter(Boolean).map(v=>{try{return decodeURIComponent(v)}catch{return ''}});
const city=()=>cities.find(c=>c.id===route()[1])||cities[0];
function link(c,section,id='',sub=''){return '#/explore/'+[c.id,section,id,sub].filter(Boolean).map(encodeURIComponent).join('/')}
function mark(c,key){if(previewing)return;if(!record[c.id]||typeof record[c.id]!=='object')record[c.id]={};if(!record[c.id][key]){record[c.id][key]=true;saveFailed=!write('record',record)}}
function has(c,k){return !!record[c.id]?.[k]}
const sourceRows=c=>[...c.airports.flatMap(a=>a.sources||[]),...(c.city.sources||[]),...(c.table.sources||[])];
function refs(c,ids){const all=sourceRows(c);const ls=String(ids||'').split(/[,、\s]+/).flatMap(k=>all.filter(s=>s.id===k));return ls.length?`<details class="ref"><summary>この発見の資料</summary>${ls.map(s=>external(s.url,s.title)).join(' ')}</details>`:''}
const tabs=[['airport','空港を歩く'],['city','街を歩く'],['table','北京の台所'],];
function subnav(){return ''}
function photoKey(c,tag){return c.photos.find(p=>p.tag?.toLowerCase()===tag&&p.file&&assets['photos/'+p.file])}
function greatCircle(start,end,count=36){
 const rad=Math.PI/180;
 const vector=([lon,lat])=>[Math.cos(lat*rad)*Math.cos(lon*rad),Math.cos(lat*rad)*Math.sin(lon*rad),Math.sin(lat*rad)];
 const a=vector(start),b=vector(end),angle=Math.acos(Math.min(1,Math.max(-1,a.reduce((s,x,i)=>s+x*b[i],0))));
 return Array.from({length:count+1},(_,i)=>{
  if(!angle)return start;
  const t=i/count,l=Math.sin((1-t)*angle)/Math.sin(angle),r=Math.sin(t*angle)/Math.sin(angle);
  const [x,y,z]=a.map((v,j)=>l*v+r*b[j]);
  return [Math.atan2(y,x)/rad,Math.atan2(z,Math.hypot(x,y))/rad];
 });
}
function globe(c){
 const lo=Math.min(139.78,c.coord[0]),hi=Math.max(139.78,c.coord[0]),south=Math.min(35.55,c.coord[1]),north=Math.max(35.55,c.coord[1]),mid=(lo+hi)/2,latMid=(south+north)/2,z=Math.min(12,390/Math.max(1,hi-lo),215/Math.max(1,north-south));const xy=([lon,lat])=>[(lon-mid)*z+260,(latMid-lat)*z+160],pt=q=>xy(q).map(n=>n.toFixed(1)).join(','),a=xy([139.78,35.55]),b=xy(c.coord);
 return `<svg viewBox="0 0 520 320" role="img" aria-label="羽田から${h(c.name)}へ向かう航路の概念図"><defs><pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse"><path d="M44 0H0V44" fill="none" stroke="#91b1bb" opacity=".22"/></pattern></defs><rect width="520" height="320" fill="url(#grid)"/><g fill="#9eaca1" stroke="#728d85" stroke-width=".7">${land.filter(p=>p.some(([x,y])=>Math.abs(x-mid)<275/z&&Math.abs(y-latMid)<180/z)).map(p=>`<path d="M${p.map(pt).join('L')}Z"/>`).join('')}</g><path d="${c.flightTrack==='great-circle'?'M'+greatCircle([139.78,35.55],c.coord).map(pt).join('L'):'M'+a+' Q303,35 '+b}" stroke="#bd4b2a" stroke-width="3" stroke-dasharray="5 4" fill="none"/>${[[a,'HND'],[b,c.flightTrack?c.airportCodes[0]:c.en]].map(([[x,y],t])=>`<circle cx="${x}" cy="${y}" r="6" fill="#b94829" stroke="white" stroke-width="2"/><text x="${x-6}" y="${y-12}" text-anchor="end">${h(t)}</text>`).join('')}</svg>`}
function sources(){return `<section class="wrap"><small>FIELD LIBRARY</small><h1>資料と制作ノート</h1>${lobbySources()}<p>施設と歴史は公開資料を参照しました。構内図は文化探索用の模式図です。運航・乗り継ぎは当日の公式案内をご確認ください。暮らしの会話は創作で、各人の感じ方を描いています。</p>${cities.map(c=>`<h2>${h(c.name)}の資料</h2>${[...c.airports,c.city,c.table].map((part,i)=>`<details class="sourcegroup"><summary>${h(part.title||['空港','空港','街と季節','食卓と暮らし'][i])}　${part.sources.length}件</summary>${part.sources.map(s=>`<p>${external(s.url,s.title)} <small>${h(s.date||'')}</small></p>`).join('')}</details>`).join('')}<h2>フライト・空港アクセスの資料</h2>${c.flights.map(f=>external(f.source,f.number+'　'+f.period)).join(' ・ ')}${Object.values(c.connections.transit).flat().map(t=>external(t.url,t.label)).join(' ・ ')}<h2>航空図鑑と食の市場</h2>${extraSources(c)}<h2>登録素材</h2>${Object.entries(liveEdition.credits||{}).map(([k,v])=>`<p>${h(k)} ・ ${h(v.author)} ・ ${h(v.license)} ・ ${h(v.updated)}</p>`).join('')}<h2>写真と地図</h2>${c.photos.map(p=>`<p>${h(p.title)}　${h(p.author)} · ${external(p.licenseUrl,p.license)}　${external(p.url,'原資料')}　${h(p.changes||'')}</p>`).join('')}`).join('')}<p>海岸線は Natural Earth（パブリックドメイン）。北京篇の本人確認の場面、客室・太和殿・菓子の断面には、仕組みを読み解くために制作した生成画像を使用しています。街歩きの実景写真には撮影者または提供元を記載しています。</p></section>`}
