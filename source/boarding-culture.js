const journeyIcons = {
  card:'<rect x="4" y="9" width="40" height="29" rx="4"/><circle cx="15" cy="20" r="4"/><path d="M8 31q7-11 14 0m3-12h13m-13 6h10"/>',
  record:'<rect x="9" y="5" width="30" height="38" rx="4"/><path d="M16 15h16m-16 7h12m-12 8 4 4 10-10"/>',
  train:'<rect x="11" y="5" width="26" height="33" rx="8"/><rect x="15" y="11" width="18" height="10" rx="2"/><path d="m16 37-5 6m21-6 5 6m-23-3h20m-19-12h4m10 0h4"/>',
  plane:'<path d="M24 3q3 0 3 7v8l16 11v4l-16-6v9l5 4v3l-8-2-8 2v-3l5-4v-9L5 33v-4l16-11v-8q0-7 3-7Z"/>',
  face:'<path d="M5 17V6h11m16 0h11v11m0 14v11H32m-16 0H5V31"/><ellipse cx="24" cy="22" rx="10" ry="13"/><path d="M18 21h2m8 0h2m-10 7q4 4 8 0"/>',
  passport:'<rect x="7" y="6" width="30" height="36" rx="3"/><circle cx="22" cy="22" r="8"/><ellipse cx="22" cy="22" rx="3.5" ry="8"/><path d="M14 22h16m-14 12h12"/>',
  gate:'<path d="M5 37V18l8-4v23Zm30 0V18l8-4v23ZM15 23l6 4v6l-6-4m18-6-6 4v6l6-4M20 12l3 3 6-8"/>'
};
function journeyIcon(id){return `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${journeyIcons[id]||''}</svg>`}
function visualJourney(p){
  if(p.diagram.kind==='seats')return seatComparison(p.diagram,0);
  return `<figure class="journey-graphic">${p.diagram.lanes.map(l=>`<figcaption>${h(l.title)}</figcaption><ol>${l.steps.map(([icon,label])=>`<li>${journeyIcon(icon)}<strong>${h(label)}</strong></li>`).join('')}</ol>`).join('')}</figure>`;
}
function seatComparison(diagram,index){
  const mode=diagram.modes[index];
  const rows=Array.from({length:6},(_,r)=>`<div class="seat-row">${Array.from({length:6},(_,col)=>{
    const pos=Math.min(col,5-col);
    const group=mode.key==='ana'?3+pos:(r<2?1:0);
    return `<i class="seat seat-g${group}">${mode.key==='ana'?group:(r<2?'★':'')}</i>`;
  }).join('')}</div>`).join('');
  return `<figure class="seat-view"><div class="seat-tabs" aria-label="座席図を切り替える">${diagram.modes.map((m,i)=>`<button data-seat-mode="${i}" aria-pressed="${i===index}">${h(m.tab)}</button>`).join('')}</div><div class="seat-interior"><div class="seat-map" aria-hidden="true"><small>機首 ↑</small>${rows}</div><figcaption><b>${h(mode.title)}</b><p>${h(mode.note)}</p><small>客室は模式図</small></figcaption></div></figure>`;
}
document.addEventListener('click',event=>{
  const b=event.target.closest('[data-seat-mode]');if(!b)return;
  const r=route(),c=city(),a=c.airports[c.airportCodes.findIndex(code=>code.toLowerCase()===r[3])],p=a?.points.find(p=>p.id===r[4]);if(!p?.diagram)return;
  const index=Number(b.dataset.seatMode),parent=b.closest('.seat-view').parentElement;
  b.closest('.seat-view').outerHTML=seatComparison(p.diagram,index);
  parent.querySelector(`[data-seat-mode="${index}"]`).focus({preventScroll:true});
});
function columnCover(p){return img('columns/'+p.id+'.webp',p.column.alt)}
function cultureColumnIndex(c,airport){
 const stories=c.airports.flatMap((a,i)=>a.points.filter(p=>a===airport&&p.column).map(p=>({p,code:c.airportCodes[i].toLowerCase()}))).sort((a,b)=>['paperless','face-id','boarding-seats'].indexOf(a.p.id)-['paperless','face-id','boarding-seats'].indexOf(b.p.id));
 if(!stories.length)return '';
 return `<section class="folio-index"><h2>空港文化コラム</h2>${stories.map(({p,code})=>`<a href="${link(c,'airport',code,p.id)}">${columnCover(p)}<span><small>${h(p.column.title)}</small><strong>${h(p.column.question)}</strong></span><b aria-hidden="true">↗</b></a>`).join('')}</section>`;
}
function folioNotes(col) {
  if (!col.notes?.length) return '';
  return `<section class="folio-notes"><h2>${h(col.notesTitle)}</h2>
    <dl>${col.notes.map(([label, text]) => `<div><dt>${h(label)}</dt><dd>${h(text)}</dd></div>`).join('')}</dl></section>`;
}
function identityRecord(record) {
  return `<div class="identity-lookup">
    <div class="lookup-credential"><span>${h(record.credential)}</span><b>${record.credential==='居民身分証'?'乗る人の本人確認':'電子証明書で本人確認'}</b></div>
    <div class="lookup-document"><small>${h(record.system)}</small><h3>${h(record.document)}</h3>
      <dl>${record.fields.map(([key,value])=>`<div><dt>${h(key)}</dt><dd>${h(value)}</dd></div>`).join('')}</dl>
    </div></div><p class="lookup-explanation">${h(record.explain)}</p>`;
}
function identityExplorer(col) {
  if(!col.records?.length) return folioNotes(col);
  return `<section class="identity-explorer"><h2>${h(col.notesTitle)}</h2>
    <div class="lookup-tabs" role="group" aria-label="利用する場面">${col.records.map((record,index)=>
      `<button type="button" data-identity-record="${index}" aria-pressed="${index===0}" aria-controls="identity-record">${h(record.tab)}</button>`).join('')}</div>
    <div id="identity-record" aria-live="polite">${identityRecord(col.records[0])}</div></section>`;
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-identity-record]');
  if(!button) return;
  const [, , , code, id]=route(), c=city();
  const airport=c.airports[c.airportCodes.findIndex(k=>k.toLowerCase()===code)];
  const record=airport?.points.find(p=>p.id===id)?.column?.records?.[Number(button.dataset.identityRecord)];
  if(!record) return;
  const explorer=button.closest('.identity-explorer');
  explorer.querySelectorAll('[data-identity-record]').forEach(tab=>tab.setAttribute('aria-pressed',String(tab===button)));
  explorer.querySelector('#identity-record').innerHTML=identityRecord(record);
});
function cultureColumnPage(c, a, p) {
  if(c.id==='beijing' && p.id==='boarding-seats')return boardingSeatFeature(c,a,p);
  if(c.id==='beijing' && ['paperless','face-id'].includes(p.id))return identityFeature(c,a,p);
  mark(c,'airport/'+c.airports.indexOf(a)+'/'+p.id);
  const col=p.column, isCard=p.id==='paperless';
  const airportCode=c.airportCodes[c.airports.indexOf(a)].toLowerCase();
  return `<article class="wrap travel-folio folio-${h(p.id)}">
    <header><small>空港文化コラム　／　${h(col.title)}</small><h1>${h(col.question)}</h1><span>${h(col.place)}</span></header>
    <div class="folio-opening"><figure class="folio-film">${columnCover(p)}<figcaption>${isCard?'中国の居民身分証をもとにした説明用の見本':'場面を再構成したイメージ'}</figcaption></figure>
      <div class="folio-first"><p>${h(col.lead)}</p></div></div>
    ${isCard?identityExplorer(col):folioNotes(col)}
    <section class="folio-text"><h2>${h(col.scene)}</h2><p>${h(col.body)}</p></section>
    ${p.id==='boarding-seats'?seatComparison(p.diagram,1):''}
    ${!isCard&&col.lensTitle?`<details class="folio-pocket"><summary>${h(col.lensTitle)}</summary><p>${h(col.lens)}</p></details>`:''}
    <footer><a class="folio-back" href="${link(c,'airport',airportCode)}">← ${h(a.title)}の探索へ</a></footer>
  </article>`;
}
