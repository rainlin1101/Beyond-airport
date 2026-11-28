const directoryState={query:'',zone:'',status:'',page:0};
const flightPages=new Map(),flightChoices=new Map();
const norm=v=>String(v??'').normalize('NFKC').trim().toLocaleLowerCase().replace(/[\u3041-\u3096]/g,s=>String.fromCharCode(s.charCodeAt(0)+96));
function destinationRows(){
 const opened=cities.map(c=>({id:c.id,name:c.name,en:c.en,codes:c.airportCodes,area:c.directory?.area||'その他',country:c.directory?.country||'',aliases:c.directory?.aliases||[],open:true}));
 return opened.concat((payload.upcoming||[]).filter(u=>!opened.some(c=>c.id===u.id||c.codes.includes(u.code))).map(u=>({...u,open:false,codes:[u.code],aliases:u.aliases||[],area:u.area||'その他'})));
}
function pager(kind,count,index,size){
 const total=Math.ceil(count/size);if(total<=1)return '';
 return `<nav class="result-pager" aria-label="${kind==='dest'?'行き先':'便'}の一覧ページ"><button data-pager="${kind}" data-delta="-1" ${index<=0?'disabled':''}>前へ</button><span>${index+1} / ${total}</span><button data-pager="${kind}" data-delta="1" ${index>=total-1?'disabled':''}>次へ</button></nav>`;
}
function directoryList(selected){
 const s=directoryState,q=norm(s.query),rows=destinationRows().filter(r=>(!s.zone||r.area===s.zone)&&(!s.status||(s.status==='open')===r.open)&&(!q||[r.name,r.en,r.country,...r.codes,...r.aliases].some(v=>norm(v).includes(q))));s.page=Math.min(s.page,Math.max(0,Math.ceil(rows.length/8)-1));
 return `<p class="result-count" role="status">${rows.length} 件の行き先</p><div class="city-list">${rows.slice(s.page*8,s.page*8+8).map(r=>{
 const inside=`<span class="city-code">${h(r.codes[0])}</span><span><b>${h(r.name)}</b><small>${h(r.en)}　${h(r.country)}</small></span><span class="open-state">${r.open?(r.id===selected?.id?'選択中':'便を見る'):'準備中'}</span>`;return r.open?`<a href="${newHref(r,'lobby')}" ${r.id===selected?.id?'aria-current="true"':''}>${inside}</a>`:`<div>${inside}</div>`}).join('')||'<p>該当する行き先がありません。検索語や絞り込みを変えてみてください。</p>'}</div>${pager('dest',rows.length,s.page,8)}`;
}
function directory(selected){
 const z=[...new Set(destinationRows().map(r=>r.area))],s=directoryState;
 return `<section class="destination-select" id="destinations"><small>HANEDA ROUTE DIRECTORY</small><h2>行き先を選ぶ</h2><div class="finder"><label>都市名・空港コード<input type="search" data-directory="query" value="${h(s.query)}" placeholder="北京・Beijing・PEK"></label><label>地域<select data-directory="zone"><option value="">すべての地域</option>${z.map(v=>`<option ${s.zone===v?'selected':''}>${h(v)}</option>`).join('')}</select></label><label>公開状況<select data-directory="status"><option value="">すべて</option><option value="open" ${s.status==='open'?'selected':''}>公開中</option><option value="planned" ${s.status==='planned'?'selected':''}>準備中</option></select></label></div><div id="dest-results">${directoryList(selected)}</div></section>`;
}
function flightChoicesView(c){
 if(!c)return '';
 const sorted=[...c.flights].sort((a,b)=>a.departure.localeCompare(b.departure)),page=Math.min(flightPages.get(c.id)||0,Math.max(0,Math.ceil(sorted.length/6)-1)),chosen=flightChoices.get(c.id);
 return `<section class="departure-desk departures-v4" id="fids"><div class="fids-title"><div><small>INTERNATIONAL DEPARTURES</small><h2 tabindex="-1">${h(c.name)}行きの便を選ぶ</h2></div><span>現地時刻</span></div>${sorted.slice(page*6,page*6+6).map(f=>`<div class="flight-line ${chosen===f.number?'flight-chosen':''}"><span><b>${h(f.number)}</b><small>${h(f.airline)}</small></span><span><strong>${h(f.departure)} <i>→</i> ${h(f.arrival)}</strong><small>${h(f.fromName)}（${h(f.from)}）発　／　${h(f.toName)}（${h(f.to)}）着</small></span><button data-choose-flight="${h(f.number)}" aria-pressed="${chosen===f.number}">${chosen===f.number?'✓ 選択中':'この便を選ぶ'}</button></div>`).join('')}${pager('flight',sorted.length,page,6)}${chosen&&sorted.some(f=>f.number===chosen)?`<div class="issue-pass" role="status"><b>${h(chosen)} を選択しました</b><a href="${newHref(c,'boarding',chosen)}">搭乗券を受け取る</a></div>`:''}</section>`;
}
function refreshDirectory(){const container=document.querySelector('#dest-results');if(container)container.innerHTML=directoryList(cities.find(c=>c.id===route()[1]))}
function refreshFlights(){const root=document.querySelector('#fids');if(root)root.outerHTML=flightChoicesView(city())}
document.addEventListener('input',e=>{if(e.target.dataset.directory!=='query')return;directoryState.query=e.target.value;directoryState.page=0;refreshDirectory()});
document.addEventListener('change',e=>{const k=e.target.dataset.directory;if(k!=='status'&&k!=='zone')return;directoryState[k]=e.target.value;directoryState.page=0;refreshDirectory()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-open-finder')){const search=main.querySelector('[data-directory="query"]');search?.scrollIntoView({block:'center'});search?.focus({preventScroll:true});return}
 if(b.dataset.chooseFlight){flightChoices.set(city().id,b.dataset.chooseFlight);refreshFlights();main.querySelector('.issue-pass a')?.focus({preventScroll:true});return}
 if(b.dataset.pager){const delta=Number(b.dataset.delta);if(b.dataset.pager==='dest'){directoryState.page=Math.max(0,directoryState.page+delta);refreshDirectory()}else{flightPages.set(city().id,Math.max(0,(flightPages.get(city().id)||0)+delta));refreshFlights()}const nav=main.querySelector(`[data-pager="${b.dataset.pager}"]:not(:disabled)`);nav?.focus({preventScroll:true})}
});
