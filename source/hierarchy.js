const lastLocations=new Map(),screenMemory=new Map();
let activeHash='',returnRequested=false;
function destinationHome(c){return newHref(c,'arrival')}
function airportIndex(c){return link(c,'airport')}
function currentAirport(c,k){return link(c,'airport',k)}
function carrierPageLink(c,k,model=''){return link(c,'carrier',k,model)}
function parentNav(c,r){
 const [page,,s,d,p]=r,home=destinationHome(c),lobby=['#/','羽田の出発ロビーへ'],dest=[home,c.name+'の探索ホームへ'],code=(page==='overview'?s:d)||c.airportCodes[0].toLowerCase();
 const airport=k=>[currentAirport(c,k),c.airports[c.airportCodes.findIndex(x=>x.toLowerCase()===k)]?.title+'へ'];
 if(page==='lobby'&&r[1])return lobby;
 if(page==='arrival'||page==='studio'||page==='sources'||page==='passport')return lobby;
 if(page==='boarding')return [newHref(c,'lobby'),'行き先・便の選択へ'];
 if(page==='flight')return [newHref(c,'boarding',s||c.flights[0]?.number)+(d?'/'+encodeURIComponent(d):''),'搭乗券へ'];
 if(page==='overview'||page==='explore'&&s==='overview'){const base=currentAirport(c,code);return [lastLocations.get(base)||base,airport(code)[1]]}
 if(page==='explore'&&s==='carrier'){if(p)return [carrierPageLink(c,d),c.airline.name+'へ'];const base=currentAirport(c,code);return [lastLocations.get(base)||base,airport(code)[1]]}
 if(page==='market'){if(s)return [newHref(c,page),page==='market'?'食の市場へ':'暮らしの場面へ'];return dest}
 if(page==='explore'){
 if(s==='airport'&&p){const a=c.airports[c.airportCodes.findIndex(k=>k.toLowerCase()===d)];if(a?.points.some(x=>x.id===p&&x.column))return [airportIndex(c),'空港文化コラムの一覧へ'];return airport(d)}
 if(s==='airport'&&d||s==='compare')return [airportIndex(c),'空港を選ぶ'];
 if((s==='city'||s==='table')&&d)return [link(c,s),s==='city'?'街の地図へ':'料理を選ぶ'];
 return dest}
 return null;
}
function saveScreen(){
 if(!activeHash)return;
 screenMemory.set(activeHash,{scroll:scrollY,open:[...main.querySelectorAll('details')].map(x=>x.open),focus:main.querySelector('[data-mini-focus][aria-pressed=true]')?.dataset.miniFocus,frame:main.querySelector('[data-history-target][aria-pressed=true]')?.dataset.historyTarget,arm:main.querySelector('[data-arm-select][aria-pressed=true]')?.dataset.armSelect,train:main.querySelector('[data-discovery="train"]')?.dataset.end==='true'});
}
function decorateScreen(c,r){
 main.dataset.destination=['explore','market','arrival','overview'].includes(r[0])?c.id:'';const next=location.hash||'#/',up=parentNav(c,r);if(up){const nav=document.createElement('nav');nav.className='return-strip';nav.setAttribute('aria-label','上の階層');const a=document.createElement('a');a.href=up[0];a.dataset.parent='';a.textContent='‹　'+up[1];nav.append(a);main.prepend(nav)}
 activeHash=next;if(r[0]==='explore'&&r[2]==='airport'&&r[3])lastLocations.set(currentAirport(c,r[3]),next);
}
function restoreScreen(){
 const st=screenMemory.get(activeHash);if(!st)return;
 main.querySelectorAll('details').forEach((d,i)=>{if(i<st.open.length)d.open=st.open[i]});
 for(const [selector,field,value] of [['[data-mini-focus]','miniFocus',st.focus],['[data-history-target]','historyTarget',st.frame],['[data-arm-select]','armSelect',st.arm]]){
  if(value!=null)Array.from(main.querySelectorAll(selector)).find(b=>b.dataset[field]===value)?.click();
 }
 if(st.train&&main.querySelector('[data-discovery="train"]')?.dataset.end!=='true')main.querySelector('[data-train-go]')?.click();
 window.scrollTo(0,st.scroll);
}
document.addEventListener('click',e=>{if(e.target.closest('a[data-parent]'))returnRequested=true});
function airportsLanding(c){return `<section class="wrap"><small>AIRPORT</small><h1>${h(c.name)}の空港を知る。</h1><div class="airport-choices">${c.airports.map((a,i)=>{const k=c.airportCodes[i].toLowerCase();return `<a href="${currentAirport(c,k)}">${img(c.experience.art[k],a.title)}<div><small>${h(c.airportCodes[i])}</small><h2>${h(a.title)}</h2><p>${h(a.subtitle)}</p></div></a>`}).join('')}</div>${cultureColumnIndex(c)}</section>`}
function carrierView(c,k,model){
 if(!c.hierarchy?.airports?.[k]?.carrier||!c.airline)return airportsLanding(c);
 const a=c.airline,ps=c.aircraftPhotos||[],item=ps.find(p=>p.id===model),m=item&&c.fleet?.models.find(x=>x.id===item.id);
 const credit=p=>`<figcaption>${h(p.title)}　${h(p.author)} · ${external(p.licenseUrl,p.license)} · ${external(p.url,'元の写真')}　${h(p.changes||'')}</figcaption>`;
 if(item&&m)return `<section class="wrap aircraft-profile"><small>${h(a.english)} ／ 機材の横顔</small><h1>${h(m.name)}</h1><figure>${img(item.file,item.title)}${credit(item)}</figure><h2>${h(m.title)}</h2><p>${h(m.story)} ${h(m.detail)}</p><p>全長 ${h(m.length)} m　／　翼幅 ${h(m.span)} m　／　エンジン ${h(m.engines)} 基</p><details class="ref"><summary>機体と客室の資料</summary>${external(m.techSource,'メーカー資料')}　${external(m.cabinSource,m.cabinLabel||a.name+'の機材資料')}</details></section>`;
 return `<section class="wrap aviation-story"><small>${h(c.airportCodes.find(code=>code.toLowerCase()===k))} ／ 航空会社</small><h1>${h(a.name)}</h1><p class="lede">${h(a.intro)}</p>${ps[0]?`<figure>${img(ps[0].file,ps[0].title)}${credit(ps[0])}</figure>`:''}<div class="av-index">${a.stories.map(([tag,title,body,src],i)=>`<details ${i===0?'open':''}><summary><small>${h(tag)}</small>　${h(title)}</summary><p>${h(body)}</p>${a.sources.filter(s=>s[0]===src).map(s=>external(s[2],s[1])).join('')}</details>`).join('')}</div><h2>写真で見る、機材の横顔</h2><div class="air-photo-list">${ps.map(p=>`<a href="${carrierPageLink(c,k,p.id)}">${img(p.file,p.title)}<b>${h(c.fleet.models.find(m=>m.id===p.id)?.name||p.title)}</b></a>`).join('')}</div></section>`;
}
