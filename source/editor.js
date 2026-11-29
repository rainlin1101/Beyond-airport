const clone=v=>JSON.parse(JSON.stringify(v));
const factoryCities=clone(cities),baseAssets={...assets};
const baseEdition={version:2,cities:factoryCities,media:{},credits:payload.credits||{}};
let liveEdition=baseEdition,editCity=0,zone='route',draft,previewing=false;
const sections={route:'航路の基本情報',directory:'行き先の分類と検索名',hubs:'ハブ航空会社',hierarchy:'空港と航空会社の関連',aircraftPhotos:'航空機の写真とクレジット',overview:'空港データ',airline:'航空会社',fleet:'機体',market:'街の食文化',flights:'フライト',airports:'空港・地図・年表',city:'街・四季・地図',table:'食卓・暮らしの場面',experience:'構成・調理手順・コレクション',connections:'空港アクセス・比較',photos:'写真と出典',media:'画像ライブラリ'};
const jp={id:'識別子',title:'見出し',label:'表示名',text:'本文',name:'名前',enabled:'表示する',modules:'ホームの表示順',art:'場面の挿絵',steps:'調理の手順',seasons:'四季',points:'地図の地点',sources:'参考資料',timeline:'年表',intro:'導入',number:'便名',from:'出発地',to:'到着地',tagline:'リード文',coord:'経度・緯度',region:'地域',airportCodes:'空港コード',collect:'料理ステッカー',eggs:'おみやげ',gather:'地点から集める食材',featureImages:'地点の画像',recipes:'料理',ingredients:'食材',life:'街角の会話',author:'作者',license:'利用条件',url:'出典URL',file:'画像ファイル',note:'説明',origin:'出発空港',en:'英字表記'};
function validateEdition(d){
 if(d?.version!==2||!Array.isArray(d.cities)||!d.cities.length||!d.media||!d.credits)throw Error('形式が異なります。編集室から保存したバックアップを選んでください。');
 const ids=new Set();
 for(const c of d.cities){if(!/^[a-z0-9-]+$/.test(c.id)||ids.has(c.id)||!c.name?.trim())throw Error('都市の識別子と名前を確認してください。');ids.add(c.id);
 if(!c.airports?.length||c.airportCodes?.length!==c.airports.length||c.airports.some(a=>!a.points?.length||!a.timeline?.length||!Array.isArray(a.sources))||!c.city?.points?.length||!c.city.seasons?.length||!Array.isArray(c.photos)||!c.experience?.modules?.some(m=>m.enabled)||!c.table?.recipes?.length||!Array.isArray(c.connections?.runways)||!c.flights?.length)throw Error(c.name+'の必須項目が足りません。空港、地点、年表、季節、料理、便、表示する章を各一つ以上残してください。');
 for(const r of c.table.recipes){if(!c.experience.steps[r.id]?.length||!r.ingredients?.length||c.experience.steps[r.id].some(s=>s.length!==3||!Array.isArray(s[2])))throw Error('料理の識別子・調理手順・食材を確認してください。')}
 }
 for(const [key,v] of Object.entries(d.media))if(!/^[\w./-]+$/.test(key)||!/^(data:image\/(png|jpeg|webp);base64,)[A-Za-z0-9+/=]+$/.test(v))throw Error('画像データの形式が異なります。');
}
function pointSignature(point){let hash=2166136261;const str=JSON.stringify(point);for(let i=0;i<str.length;i++)hash=Math.imul(hash^str.charCodeAt(i),16777619);return (hash>>>0).toString(36)}
function mergeShippedTopics(section, latest, legacy) {
 if(!section||!latest||!legacy)return;
 const current=new Map(latest.points.map(p=>[p.id,p]));
 section.points=section.points.flatMap(p=>{
  if(legacy[p.id]!==pointSignature(p))return [p];
  return current.has(p.id)?[clone(current.get(p.id))]:[];
 });
 for(const p of latest.points)if(!(p.id in legacy)&&!section.points.some(v=>v.id===p.id))section.points.push(clone(p));
 const known=new Set(section.sources.map(s=>s.id));
 section.sources.push(...latest.sources.filter(s=>!known.has(s.id)).map(clone));
 if(!section.highlights&&latest.highlights)section.highlights=clone(latest.highlights);
}
function restoreShippedFilm(c, original){
 for(const [i, code] of c.airportCodes.entries()){
  const airport=c.airports[i], base=original.airports[original.airportCodes.indexOf(code)];
  if(!base?.featuredFilm||!airport)continue;
  const film=base.points.find(p=>p.id===base.featuredFilm);
  if(!film?.discovery)continue;
  const point=airport.points.find(p=>p.id===film.id);
  if(!point)airport.points.push(clone(film));
  else if(!point.discovery?.file||!point.discovery?.chapters?.length)point.discovery=clone(film.discovery);
  if(!airport.featuredFilm)airport.featuredFilm=film.id;
  for(const id of film.source.split(',')){
   const source=base.sources.find(s=>s.id===id);
   if(source&&!airport.sources.some(s=>s.id===id))airport.sources.push(clone(source));
  }
 }
}
// Revision 9 fingerprints let a saved edition adopt published corrections while retaining local edits.
const revision9Columns={
 'boarding-seats':{column:'1q9tvao',diagram:'6lbqbs',detail:'1jblmwo',text:'8fq5yi',source:'17d1ut'},
 'paperless':{column:'14tnffd',diagram:'ywxsq0',detail:'s690b9',text:'uzrm1i',source:'l66g8m'},
 'face-id':{column:'n16plc',diagram:'1mw49dm',detail:'17e2vlt',text:'1nhdwtp',source:'1k00vot'}
};
const revision9ColumnSources={
 'boarding-ana':'ktbui6','boarding-hu':'186xe8j','boarding-mu':'1xvenar',
 'digital-rail':'1cbjhsc','digital-pkx':'66t60y','digital-id':'srw6d4',
 'digital-oneid':'2wftfj','digital-hnd':'1x336iv','digital-enrol':'1fg72te'
};
function upgradeAirportFeatures(c, original){
 restoreShippedFilm(c,original);
 for(const [i, code] of c.airportCodes.entries()){
  const airport=c.airports[i], base=original.airports[original.airportCodes.indexOf(code)];
  if(!airport||!base)continue;
  for(const latest of base.points.filter(p=>revision9Columns[p.id])){
   const current=airport.points.find(p=>p.id===latest.id);
   if(!current){airport.points.push(clone(latest));continue}
   for(const [key,signature] of Object.entries(revision9Columns[latest.id])){
    if(latest[key]!==undefined&&(current[key]===undefined||pointSignature(current[key])===signature))current[key]=clone(latest[key]);
   }
  }
  const sources=new Map(base.sources.map(s=>[s.id,s]));
  airport.sources=airport.sources.filter(s=>!revision9ColumnSources[s.id]||sources.has(s.id)||pointSignature(s)!==revision9ColumnSources[s.id]);
  for(const latest of base.sources){
   const j=airport.sources.findIndex(s=>s.id===latest.id);
   if(j<0)airport.sources.push(clone(latest));
   else if(pointSignature(airport.sources[j])===revision9ColumnSources[latest.id])airport.sources[j]=clone(latest);
  }
 }
}
const revision10Snacks = {
 breakfast:'jumzqg', douzhi:'id517c', madoufu:'189pkxn', chaogan:'khaz99',
 luzhu:'se1upp', baodu:'1j0svl8', noodle:'cg8jf3', haw:'1gyikf4',
 roll:'18ckumx', pot:'rkcpdg', sesame:'1u9ehla', garlic:'13wjamq', duck:'mocs0o', jiaozi:'6k8rl8'
};
const revision10Columns = {
 'boarding-seats':'1s71uu6', 'paperless':'v1922a', 'face-id':'102zxv8'
};
function upgradeBeijingReading(c, base) {
 const oldMarket=c.market;
 if(!oldMarket || pointSignature(oldMarket)==='1xrtyua') c.market=clone(base.market);
 else if(Array.isArray(oldMarket.items)){
  const byId=new Map(oldMarket.items.map(item=>[item.id,item]));
  const curated=base.market.items.map(item=>{
   const old=byId.get(item.id);
   return old && pointSignature(old)!==revision10Snacks[item.id] ? {...clone(item),...old} : clone(item);
  });
  const custom=oldMarket.items.filter(item=>!base.market.items.some(row=>row.id===item.id) && pointSignature(item)!==revision10Snacks[item.id]);
  c.market={...clone(base.market),...oldMarket,items:[...curated,...custom],sources:{...oldMarket.sources,...clone(base.market.sources)}};
  if(oldMarket.title==='路地の小吃めぐり')c.market.title=base.market.title;
 }
 for(const [index, code] of c.airportCodes.entries()){
  const airport=c.airports[index], latest=base.airports[base.airportCodes.indexOf(code)];
  if(!airport || !latest)continue;
  for(const point of airport.points){
   const updated=latest.points.find(row=>row.id===point.id && row.column);
   if(!updated)continue;
   if(!point.column || pointSignature(point.column)===revision10Columns[point.id])point.column=clone(updated.column);
   else if(updated.column.records && !point.column.records)point.column.records=clone(updated.column.records);
   if(point.id==='boarding-seats' && (!point.diagram || pointSignature(point.diagram)==='mb7dun'))point.diagram=clone(updated.diagram);
   if(point.id==='paperless' && pointSignature(point.source||'')==='pvo69a')point.source=updated.source;
  }
  for(const source of latest.sources)if(!airport.sources.some(row=>row.id===source.id))airport.sources.push(clone(source));
 }
}
function upgradeBeijingPlaces(c, original) {
 const publishedPoints={wall:'10x449m',terrain:'1m7r9yz',shougang:'1ndb1a0',axis:'1klqwwe',
  hutong:'d6p36w',palace:'1g1ztdo',rings:'1cfbh5r',guomao:'1qffxur',usb:'pwbk40',
  gate:'1xrm9cr',south:'1wqepyi',chunyun:'emrzo9'};
 mergeShippedTopics(c.city,original.city,publishedPoints);
 for(const latest of original.city.points){
  const saved=c.city.points.find(p=>p.id===latest.id);
  if(saved && !saved.chapters && latest.chapters)saved.chapters=clone(latest.chapters);
 }
 const previousColumns={'face-id':'mgyb4t','boarding-seats':'kp59q7'};
 for(const [i,code] of c.airportCodes.entries()){
  const base=original.airports[original.airportCodes.indexOf(code)];
  if(!base)continue;
  const airport=c.airports[i];
  for(const p of airport.points){
   if(!previousColumns[p.id])continue;
   const next=base.points.find(q=>q.id===p.id);
   if(next && (!p.column || pointSignature(p.column)===previousColumns[p.id]))p.column=clone(next.column);
   if(next && p.id==='face-id' && p.source==='digital-id,digital-oneid,digital-hnd,digital-enrol')p.source=next.source;
  }
  for(const source of base.sources)if(!airport.sources.some(s=>s.id===source.id))airport.sources.push(clone(source));
 }
 const gift=c.experience.eggs.find(e=>e.id==='courtyard'&&e.place==='hutong');
 if(gift)gift.place='palace';
}
function upgradeCity(c){
 const original=factoryCities.find(x=>x.id===c.id);
 if(!original)return c;
 for(const key of ['overview','airline','fleet','market','hierarchy','aircraftPhotos','hubs','directory'])if(c[key]===undefined&&original[key])c[key]=clone(original[key]);
 const baseline=payload.upgradeBaseline?.[c.id];
 if(baseline&&(c.contentRevision||0)<4){
  for(const [i,code] of c.airportCodes.entries())mergeShippedTopics(c.airports[i],original.airports[original.airportCodes.indexOf(code)],baseline[code.toLowerCase()]);
  mergeShippedTopics(c.city,original.city,baseline.city);
  c.contentRevision=4;
 }
 if(original.contentRevision>=6 && (c.contentRevision||0)<6){
  for(const [i,code] of c.airportCodes.entries()){
   const a=c.airports[i],base=original.airports[original.airportCodes.indexOf(code)];if(!a||!base)continue;
   for(const p of base.points.filter(p=>p.diagram||p.id===base.featuredFilm))if(!a.points.some(x=>x.id===p.id))a.points.push(clone(p));
   for(const ref of base.sources)if(!a.sources.some(x=>x.id===ref.id))a.sources.push(clone(ref));
   if(base.featuredFilm&&!a.featuredFilm)a.featuredFilm=base.featuredFilm;
  }
  c.contentRevision=6;
 }
 if(original.contentRevision>=7 && (c.contentRevision||0)<7){
 for(const [i,code] of c.airportCodes.entries()){
 const a=c.airports[i],base=original.airports[original.airportCodes.indexOf(code)];if(!a||!base)continue;
 for(const p of a.points){const column=base.points.find(x=>x.id===p.id)?.column;if(column&&!p.column)p.column=clone(column)}
 if(a.highlights)a.highlights=a.highlights.filter(id=>!a.points.some(p=>p.id===id&&p.column));
 }
 c.contentRevision=7;
 }
 if(original.contentRevision>=9 && (c.contentRevision||0)<9){
 for(const [i,k] of c.airportCodes.entries()){const a=c.airports[i],b=original.airports[original.airportCodes.indexOf(k)];if(!a||!b)continue;
 for(const p of a.points){const newer=b.points.find(q=>q.id===p.id&&q.column);if(newer){Object.assign(p,{column:clone(newer.column),source:newer.source,diagram:clone(newer.diagram)});if(p.id==='boarding-seats'){p.detail=newer.detail;p.text=newer.text}}}
 a.sources=a.sources.filter(s=>s.id!=='boarding-sha');for(const s of b.sources)if(!a.sources.some(t=>t.id===s.id))a.sources.push(clone(s));}c.contentRevision=9;
 }
 if(original.contentRevision>=10&&(c.contentRevision||0)<10){upgradeAirportFeatures(c,original);c.contentRevision=10}
 if(c.id==='beijing' && original.contentRevision>=11 && (c.contentRevision||0)<11){upgradeBeijingReading(c,original);c.contentRevision=11}
 if(c.id==='beijing' && original.contentRevision>=12 && (c.contentRevision||0)<12){upgradeBeijingPlaces(c,original);c.contentRevision=12}
 return c;
}
function updateCatalogue(d){
 d.cities.forEach(upgradeCity);
 for(const city of factoryCities)if(city.introducedIn>(d.catalogueVersion||4)&&!d.cities.some(c=>c.id===city.id))d.cities.push(clone(city));
 d.catalogueVersion=5;
}
function applyEdition(d){updateCatalogue(d);cities.splice(0,cities.length,...clone(d.cities));for(const k of Object.keys(assets))delete assets[k];Object.assign(assets,baseAssets,d.media)}
try{const saved=stored(prefix+'edition',null);if(saved){validateEdition(saved);liveEdition=saved;applyEdition(saved)}}catch{}
draft=stored(prefix+'draft',null)||clone(liveEdition);if(!Array.isArray(draft?.cities)||!draft.cities.length)draft=clone(liveEdition)
updateCatalogue(draft);
const routeKeys=['id','name','en','origin','airportCodes','coord','region','tagline'];
function field(path,v,depth=0){
 const k=path.at(-1),p=h(JSON.stringify(path)),name=jp[k]||String(k),array=Array.isArray(v);
 if(v&&typeof v==='object'){
 const title=v.title||v.label||v.name||v.number||v.year||v.topic||v.id||(Array.isArray(v)&&typeof v[0]==='string'&&typeof k==='number'?v[0]:'');
 return `<details class="editgroup" ${depth===0?'open':''}><summary>${h(name)} ${title?' · '+h(title):''} ${array?'('+v.length+')':''}</summary>${Object.entries(v).map(([key,val],i)=>`<div class="edititem">${field([...path,array?i:key],val,depth+1)}${array?`<div class="itemactions">${['up','down','copy','remove'].map((act,j)=>`<button data-arr="${act}" data-at="${p}" data-index="${i}">${['↑','↓','複製','削除'][j]}</button>`).join('')}</div>`:''}</div>`).join('')}${array?`<button data-arr="add" data-at="${p}">＋ 項目を追加</button>`:''}</details>`}
 const label=typeof k==='number'?'項目 '+(k+1):name;
 return `<label class="edfield">${h(label)}${typeof v==='boolean'?`<input type="checkbox" data-field="${p}" ${v?'checked':''}>`:typeof v==='string'&&v.length>55?`<textarea data-field="${p}">${h(v)}</textarea>`:`<input data-field="${p}" ${typeof v==='number'?'type="number" step="any"':''} value="${h(v)}">`}</label>`;
}
function assetShelf(){const data={...baseAssets,...draft.media};return `<p>写真・挿絵を登録すると、下のファイル名を地点や季節の画像欄に指定できます。</p><form id="assetForm"><label>画像名（既存名で差し替え）<input name="key" required list="assetKeys" placeholder="my-photo.webp"></label><datalist id="assetKeys">${Object.keys(data).map(k=>`<option value="${h(k)}">`).join('')}</datalist><label>画像<input name="file" type="file" required accept="image/png,image/jpeg,image/webp"></label>${[['category','分類'],['author','作者・提供者'],['license','利用条件・出典']].map(([k,n])=>`<label>${n}<input name="${k}" required></label>`).join('')}<button>下書きに登録</button></form><div class="shelf">${Object.entries(data).map(([k,v])=>`<figure><img loading="lazy" src="${v}" alt=""><figcaption>${h(k)}<br>${h(Object.values(draft.credits[k]||{}).join(' · '))}</figcaption></figure>`).join('')}</div>`}
function studioView(){editCity=Math.min(editCity,draft.cities.length-1);const c=draft.cities[editCity];return `<section class="wrap studio"><small>CONTENT STUDIO</small><h1>航路の編集室</h1><p>下書きを保存し、読者の画面で確かめてから、この端末に公開します。配布用HTMLには公開済みの内容が入ります。</p><div class="editbar"><label>編集する都市 <select id="editCity">${draft.cities.map((x,i)=>`<option value="${i}" ${i===editCity?'selected':''}>${h(x.name)}</option>`).join('')}</select></label><button data-op="clone">この都市から新しい航路を作る</button><button data-op="save">下書き保存</button><button data-op="preview">プレビュー</button><button class="primary" data-op="publish">この端末に公開</button></div><div class="zones">${Object.entries(sections).map(([k,t])=>`<button data-zone="${k}" aria-pressed="${zone===k}">${t}</button>`).join('')}</div><h2>${sections[zone]}</h2>${zone==='media'?assetShelf():zone==='route'?routeKeys.map(k=>field([k],c[k])).join(''):field([zone],c[zone])}<hr><div class="editbar"><button data-op="backup">下書きのバックアップ</button><label>バックアップを読み込む <input type="file" id="restore" accept=".json"></label><button data-reader>配布用HTMLを保存</button></div></section>`}
function getAt(path){return path.reduce((o,k)=>o[k],draft.cities[editCity])}
function downloadEdition(name,body,mime){const u=URL.createObjectURL(new Blob([body],{type:mime})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),6000)}
function reader(){const root=document.documentElement.cloneNode(true);root.querySelector('#payload').textContent=JSON.stringify({...payload,cities:liveEdition.cities,assets:{...baseAssets,...liveEdition.media},credits:liveEdition.credits}).replace(/</g,'\\u003c');root.querySelector('main').replaceChildren();root.querySelector('#gallery figure').replaceChildren();root.querySelector('#gallery').removeAttribute('open');root.querySelector('#notice').textContent='';root.querySelector('.previewbar')?.remove();downloadEdition('Beyond-the-Airport.html','<!doctype html>'+root.outerHTML,'text/html;charset=utf-8')}
document.addEventListener('input',e=>{const b=e.target;if(!b.dataset.field)return;const path=JSON.parse(b.dataset.field);getAt(path.slice(0,-1))[path.at(-1)]=b.type==='checkbox'?b.checked:b.type==='number'?Number(b.value):b.value});
document.addEventListener('change',async e=>{const b=e.target;if(b.id==='editCity'){editCity=Number(b.value);render(false)}if(b.id==='restore'&&b.files[0])try{const next=JSON.parse(await b.files[0].text(),(k,v)=>{if(['__proto__','constructor','prototype'].includes(k))throw Error('無効なキーです。');return v});validateEdition(next);if(confirm('現在の下書きをこのバックアップで置き換えますか？')&&write('draft',next)){draft=next;editCity=0;render(false)}}catch(err){notify(err.message)}});
document.addEventListener('submit',async e=>{if(e.target.id!=='assetForm')return;e.preventDefault();const f=new FormData(e.target),file=f.get('file'),k=f.get('key').trim();if(!/^[\w./-]+$/.test(k)||k.includes('..')||!/^image\/(jpeg|webp|png)$/.test(file.type)){notify('画像名と形式をご確認ください。');return}const read=new FileReader();read.onload=()=>{draft.media[k]=read.result;draft.credits[k]={...Object.fromEntries(['category','author','license'].map(key=>[key,f.get(key)])),updated:new Date().toISOString().slice(0,10)};render(false);notify('画像を下書きに登録しました。')};read.readAsDataURL(file)});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.zone){zone=b.dataset.zone;render(false);return}
 if(b.dataset.arr){const path=JSON.parse(b.dataset.at),arr=getAt(path),i=Number(b.dataset.index),op=b.dataset.arr;const sample=arr[i]??arr.at(-1)??path.reduce((o,k)=>o?.[k],factoryCities.find(x=>x.id===draft.cities[editCity].id)||factoryCities[0])?.[0]??'';if(op==='add'||op==='copy')arr.splice(Number.isFinite(i)?i+1:arr.length,0,clone(sample));if(op==='remove'&&confirm('この項目を下書きから削除しますか？'))arr.splice(i,1);if(op==='up'&&i>0)[arr[i-1],arr[i]]=[arr[i],arr[i-1]];if(op==='down'&&i<arr.length-1)[arr[i+1],arr[i]]=[arr[i],arr[i+1]];const opened=[...main.querySelectorAll('details[open]')].map(d=>d.querySelector('summary')?.textContent);render(false);main.querySelectorAll('details').forEach(d=>{if(opened.includes(d.querySelector('summary')?.textContent))d.open=true});return}
 const op=b.dataset.op;if(!op)return;
 try{if(op==='clone'){const c=clone(draft.cities[editCity]);c.id='route-'+Date.now().toString(36);c.name+='（新しい航路）';draft.cities.push(c);editCity=draft.cities.length-1;zone='route';render(false);return}
 if(op==='end'){applyEdition(liveEdition);previewing=false;document.querySelector('.previewbar')?.remove();location.hash='#/studio';render(false);return}
 if(op==='backup'){downloadEdition('beyond-draft.json',JSON.stringify(draft,null,2),'application/json');return}
 if(op==='save'){if(write('draft',draft))notify('下書きを保存しました。');return}validateEdition(draft);
 if(op==='publish'&&write('edition',draft)){liveEdition=clone(draft);applyEdition(liveEdition);write('draft',draft);notify('この端末に公開しました。')}
 if(op==='preview'){applyEdition(draft);previewing=true;document.body.insertAdjacentHTML('beforeend','<button class="previewbar" data-op="end">下書きプレビューを終了して編集室へ</button>');location.hash='#/lobby/'+draft.cities[editCity].id}
 }catch(err){notify(err.message)}
});
