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
    const group=mode.key==='ana'?3+pos:mode.key==='rear'?(r<3?3:2):(r<2?1:0);
    return `<i class="seat seat-g${group}">${mode.key==='ana'?group:mode.key==='rear'?(r<3?'③':'②'):(r<2?'★':'')}</i>`;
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
function columnCover(p){return img('columns/'+p.id+'.webp',p.column.title+'の場面イラスト')}
function cultureColumnIndex(c){
 const entries=c.airports.flatMap((a,i)=>a.points.filter(p=>p.column).map(p=>({p,code:c.airportCodes[i].toLowerCase()})));
 if(!entries.length)return '';
 return `<section class="culture-index"><h2>空港文化コラム</h2><div class="culture-shelf">${entries.map(({p,code})=>`<a href="${link(c,'airport',code,p.id)}">${columnCover(p)}<span><strong>${h(p.column.title)}</strong><small>${h(p.column.question)}</small></span><b aria-hidden="true">↗</b></a>`).join('')}</div></section>`;
}
function chapterPanel(tab){return `<span class="chapter-icon">${journeyIcon(tab[1])}</span><div><h3>${h(tab[2])}</h3><p>${h(tab[3])}</p></div>`}
function cultureColumnPage(c,a,p){
 mark(c,'airport/'+c.airports.indexOf(a)+'/'+p.id);
 const col=p.column,photo=c.photos.find(x=>x.file===({'paperless':'pkx-hall.webp','face-id':'pkx-atrium.webp','boarding-seats':'pek-concourse.webp'})[p.id]);
 const controls=col.tabs?`<div class="chapter-tabs">${col.tabs.map((tab,i)=>`<button data-column-tab="${i}" aria-pressed="${i===0}">${h(tab[0])}</button>`).join('')}</div><div class="chapter-panel" aria-live="polite">${chapterPanel(col.tabs[0])}</div>`:seatComparison(p.diagram,0);
 return `<article class="wrap culture-story"><header class="culture-intro">${columnCover(p)}<div><small>空港文化コラム　／　${h(col.title)}</small><h1>${h(col.question)}</h1><p>${h(col.lead)}</p></div></header><section class="column-body">${controls}<p class="column-ending">${h(col.closing)}</p><details><summary>もう少し詳しく</summary><p>${h(p.detail)}</p>${photo?`<figure>${img('photos/'+photo.file,photo.title)}<figcaption>${h(photo.title)}　${external(photo.url,'写真の出典')}</figcaption></figure>`:''}</details>${refs(c,p.source)}</section></article>`;
}
document.addEventListener('click',event=>{
 const button=event.target.closest('[data-column-tab]');if(!button)return;
 const [,cid,,code,id]=route(),c=cities.find(x=>x.id===cid),p=c?.airports[c.airportCodes.findIndex(k=>k.toLowerCase()===code)]?.points.find(x=>x.id===id);
 const tab=p?.column?.tabs?.[Number(button.dataset.columnTab)];if(!tab)return;
 const section=button.closest('.column-body');section.querySelectorAll('[data-column-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));section.querySelector('.chapter-panel').innerHTML=chapterPanel(tab);
});
