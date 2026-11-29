const newHref=(c,key,id='')=>'#/'+[key,c.id,id].filter(Boolean).map(encodeURIComponent).join('/');
function home(c){
 const selected=selectedAirport();
 return `<section class="terminal"><div class="terminal-head"><div><small>HANEDA INTERNATIONAL DEPARTURES</small><h1>空港の、その先へ。</h1></div><div class="terminal-sign"><b>HND</b> 羽田・国際線出発 <button class="find-jump" data-open-finder>行き先を選ぶ</button></div></div>
 <div class="lobby-floor">${img('haneda-lobby.svg','羽田第3ターミナルをモチーフにした出発ロビーの模型。出発案内板、カウンター、窓の向こうの機体を選べます。')}${[['24','34','board','出発案内'],['49','63','counter','カウンター'],['80','44','apron','駐機場']].map(([x,y,id,title])=>`<button data-lobby="${id}" style="left:${x}%;top:${y}%">${title}</button>`).join('')}</div>
 <div class="floor-note" aria-live="polite">青いカウンターの奥に出発案内板。目印に触れるか、下の一覧から行き先を探せます。</div>
 ${directory(selected)}${calendarPanel(selected)}
 <div class="short">${resumeLink()}</div><details class="ref"><summary>ロビーのモデルと出発案内</summary><p>第3ターミナル3階の出発ロビーを題材にした創作図です。各便の使用ターミナルは当日の案内をご確認ください。</p>${external('https://tokyo-haneda.com/ja/floor/terminal3/3rd_floor.html','羽田空港 フロアガイド')} ${external(season.official,'冬の国際線運航計画')}</details></section>`;
}
function boardingPage(c,num){const f=tripFlight(c,num,route()[3]);if(!f)return home(c);return `<section class="wrap ticket-page"><article class="ticket"><header><small>CULTURE FLIGHTS</small><b>電子搭乗券</b></header><div class="ticket-main"><small>羽田から${h(c.name)}へ</small><h1>${h(f.from)} <i>→</i> ${h(f.to)}</h1><p>${h(f.fromName)}　／　${h(f.toName)}</p><p>${h(f.date)}　羽田出発 ${f.terminal?'T'+f.terminal:'ターミナルは当日確認'}</p><div class="ticket-stats"><label>便名<b>${h(f.number)}</b></label><label>出発<b>${h(f.departure)}</b></label><label>到着<b>${h(f.arrival)}</b></label></div><a class="primary" data-depart href="${flightLink(c,f.number)}/${f.date}">出発する</a></div><div class="ticket-stub">文化探索用の模擬搭乗券　／　時刻は各地の現地時間</div></article></section>`}
function destinationLinks(c){
 const on=new Set(moduleTabs(c).map(([k])=>k));const sep=k=>newHref(c,k);
 const links=[['airport','AIRPORT','空港を知る',link(c,'airport')],['city','CITY','街を知る',link(c,'city')],['table','MARKET','食文化を楽しむ',sep('market')],['table','KITCHEN','料理を体験する',link(c,'table')]];
 return `<div class="wayfinding">${links.filter(([k,en])=>on.has(k)&&({AIRLINE:!!c.airline,FLEET:!!c.fleet,MARKET:!!c.market,'AIRPORT DATA':!!c.overview}[en]??true)).map(([,en,ja,url])=>`<a href="${url}"><small>${en}</small>${ja}</a>`).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-lobby]');if(!b)return;const note=main.querySelector('.floor-note');note.textContent={counter:'ここは旅の始まり。便を選ぶと、出発地と到着地の現地時刻を並べた文化探索用の搭乗券が手に入ります。',board:'出発案内の便を選んで、電子搭乗券を受け取りましょう。',apron:'窓の向こうに飛行機が見えます。濃いブルーと水色の帯が見えます。これから乗る便の行き先を案内板で探してみましょう。'}[b.dataset.lobby];main.querySelectorAll('[data-lobby]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if(b.dataset.lobby==='board')(document.querySelector('#fids')||document.querySelector('#destinations')).scrollIntoView({block:'center'})});
function simTime(f,t){const [hr,min]=f.departure.split(':').map(Number);const local=(hr*60+min+Math.round(t*f.minutes)+(f.toOffset-f.fromOffset)*60+1440)%1440;return `${String(Math.floor(local/60)).padStart(2,'0')}:${String(local%60).padStart(2,'0')}`}

function extraSources(c){const fleet=c.fleet,rows=[...(c.overview?.sources||[]).map(s=>[s.title,s.url]),...(c.airline?.sources||[]).map(s=>[s[1],s[2]]),...(fleet?.sources||[]),...(fleet?.models||[]).flatMap(m=>[[m.name+'・寸法',m.techSource],[m.name+'・客室',m.cabinSource]]),...Object.values(c.market?.sources||{}).map(s=>[s.title,s.url])];return '<details class="ref"><summary>空港データ・航空会社・機材・食文化の資料</summary>'+rows.map(([t,u])=>'<p>'+external(u,t)+'</p>').join('')+'</details>'}

function resumeLink(){const last=stored(prefix+'last','');return typeof last==='string'&&last.startsWith('#/explore/')?`<a href="${h(last)}">前回の続き</a>`:''}
