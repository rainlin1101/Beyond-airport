const directoryState={query:'',zone:'',status:'',page:0};
const norm=v=>String(v??'').normalize('NFKC').trim().toLocaleLowerCase().replace(/[\u3041-\u3096]/g,s=>String.fromCharCode(s.charCodeAt(0)+96));
const destinationRows=directoryRows;
function pager(kind,count,index,size){
 const total=Math.ceil(count/size);if(total<=1)return '';
 return `<nav class="result-pager" aria-label="${kind==='dest'?'行き先':'便'}の一覧ページ"><button data-pager="${kind}" data-delta="-1" ${index<=0?'disabled':''}>前へ</button><span>${index+1} / ${total}</span><button data-pager="${kind}" data-delta="1" ${index>=total-1?'disabled':''}>次へ</button></nav>`;
}
function directoryList(selected){
 const s=directoryState,q=norm(s.query),rows=destinationRows().filter(r=>(!s.zone||r.area===s.zone)&&(!s.status||(s.status==='open')===r.open)&&(!q||[r.name,r.en,r.country,r.area,r.airport,...r.codes,...r.aliases,...r.services.map(f=>f.number)].some(v=>norm(v).replace(/\s+/g,'').includes(q.replace(/\s+/g,'')))));s.page=Math.min(s.page,Math.max(0,Math.ceil(rows.length/8)-1));
 return `<p class="result-count" role="status">${rows.length} 件の行き先</p><div class="city-list">${rows.slice(s.page*8,s.page*8+8).map(r=>{
 const inside=`<span class="city-code">${h(r.codes[0])}</span><span><b>${h(r.name)}</b><small>${h(r.en)}　${h(r.country)}</small></span><span class="open-state">${r.open?(r.id===selected?.id?'選択中':'便を見る'):'準備中・便を見る'}</span>`;return `<a href="${newHref(r,'lobby')}" ${r.id===selected?.id?'aria-current="true"':''}>${inside}</a>`}).join('')||'<p>該当する行き先がありません。検索語や絞り込みを変えてみてください。</p>'}</div>${pager('dest',rows.length,s.page,8)}`;
}
function directory(selected){
 const z=[...new Set(destinationRows().map(r=>r.area))],s=directoryState;
 return `<section class="destination-select" id="destinations"><small>HANEDA ROUTE DIRECTORY</small><h2>行き先を選ぶ</h2><div class="finder"><label>都市・空港コード・便名<input type="search" data-directory="query" value="${h(s.query)}" placeholder="北京・HKG・NH961"></label><label>地域<select data-directory="zone"><option value="">すべての地域</option>${z.map(v=>`<option ${s.zone===v?'selected':''}>${h(v)}</option>`).join('')}</select></label><label>公開状況<select data-directory="status"><option value="">すべて</option><option value="open" ${s.status==='open'?'selected':''}>公開中</option><option value="planned" ${s.status==='planned'?'selected':''}>準備中</option></select></label></div><div id="dest-results">${directoryList(selected)}</div><details class="ref"><summary>掲載便の範囲</summary><p>羽田発のANA自社運航国際旅客便を、出発日ごとに掲載しています。共同運航便と他社の運航日は対象外です。過去の一部で実運航会社を確認できなかった日（NH843の11月1〜19日、NH851の11月1〜6日）は掲載を保留しています。</p></details></section>`;
}
function refreshDirectory(){const container=document.querySelector('#dest-results');if(container)container.innerHTML=directoryList(selectedAirport())}
document.addEventListener('input',e=>{if(e.target.dataset.directory!=='query')return;directoryState.query=e.target.value;directoryState.page=0;refreshDirectory()});
document.addEventListener('change',e=>{const k=e.target.dataset.directory;if(k!=='status'&&k!=='zone')return;directoryState[k]=e.target.value;directoryState.page=0;refreshDirectory()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-open-finder')){const search=main.querySelector('[data-directory="query"]');search?.scrollIntoView({block:'center'});search?.focus({preventScroll:true});return}
 if(b.dataset.pager){const delta=Number(b.dataset.delta);if(b.dataset.pager==='dest'){directoryState.page=Math.max(0,directoryState.page+delta);refreshDirectory()}const nav=main.querySelector(`[data-pager="${b.dataset.pager}"]:not(:disabled)`);nav?.focus({preventScroll:true})}
});
