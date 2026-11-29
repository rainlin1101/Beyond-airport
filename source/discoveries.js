const discoveryPhotos={
 'pek/olympic':['pek-terminal.webp','大会の前年、開業を待つT3。屋根の輪郭をたどってみよう。'],
 'pek/roof':['pek-concourse.webp','見上げてみよう。柱の間を、天井の格子が奥まで続いていく。'],
 'pek/gardens':['pek-pavilion.webp','搭乗を待つロビーに、もう一つの屋根。東屋の軒先を探してみよう。'],
 'pkx/light':['pkx-hall.webp','天井の明るい線を目でたどると、広い空間にも向きが生まれる。'],
 'pkx/roof':['pkx-atrium.webp','天井から床へ、曲線を目で追ってみよう。建物の支えも風景の一部だ。'],
 'city/wall':['city-wall.webp','写真は慕田峪の区間。遠くの塔まで、尾根と城壁の曲がり方を見比べてみよう。'],
 'city/palace':['city-forbidden.webp','景山から南を向いた視線。連なる屋根の間に、広場が開く。'],
 'city/hutong':['city-hutong.webp','路地の写真に写るのは家の表側。門の向こうの中庭は通りから見えにくい。']
};
function discoveryPhoto(c,p,config){
 const [file,note]=config,meta=c.photos.find(v=>v.file===file);if(!meta||!assets['photos/'+file])return pointModel(c,p,meta?.tag||'city');
 return `<figure class="find-photo"><button type="button" data-photo="${h(file)}" aria-label="${h(meta.title)}を拡大">${img('photos/'+file,meta.title)}<span>写真を拡大</span></button>${eggButton(c,p.id)}<figcaption><b>${h(note)}</b><small>${h(meta.title)} · ${h(meta.author)} · ${external(meta.licenseUrl,meta.license)}</small></figcaption></figure>`;
}
function discoveryChronicle(c,p){
 const frames=p.discovery.frames,title=p.discovery.title||'一枚ずつ、当時の記録をめくる',first=frames[0];
 return `<section class="find-history" data-discovery="chronicle" aria-label="${h(title)}"><small>${h(p.discovery.kicker||p.label)} ／ 記録をめくる</small><div class="find-dates">${frames.map((v,i)=>`<button type="button" data-history-target="${i}" data-story-heading="${h(v.title)}" data-story-body="${h(v.text)}" aria-pressed="${i===0}">${h(v.label)}</button>`).join('')}</div><div class="find-page" aria-live="polite"><small>${h(first.label)}</small><h3>${h(first.title)}</h3><p>${h(first.text)}</p></div>${eggButton(c,p.id)}</section>`;
}
function discoveryTrain(c,p){
 return `<section class="find-train" data-discovery="train" data-end="false"><small>同じT3の中 ／ 国際到着の一例・模式図</small><svg viewBox="0 0 380 105" role="img" aria-label="T3Eの入国審査からT3Cの手荷物受取へ向かう構内シャトルの模式図"><path d="M24 77H356M24 83H356" stroke="#597983" stroke-width="3"/><path d="M28 80H354" stroke="#537278" stroke-width="11" stroke-dasharray="3 11"/><path d="M15 41v32h77V41m195 0v32h77V41" fill="#d6e2d9" stroke="#8aa8a6"/><g class="discovery-car"><path d="M34 41h45q7 0 10 7l8 13v8H29V49q0-8 5-8Z" fill="#fcf8e8" stroke="#28596a" stroke-width="2"/><path d="M33 46h47l8 13H33Z" fill="#628d9b"/><path d="M51 47v12m15-12v12" stroke="#f9f7ed" stroke-width="2"/><path d="M30 64h64" stroke="#a55738" stroke-width="3"/><g fill="#36515b"><circle cx="40" cy="70" r="5"/><circle cx="83" cy="70" r="5"/></g></g><g fill="#194357" font-size="13" font-weight="700"><text x="33" y="29">T3E</text><text x="305" y="29">T3C</text></g></svg><div class="find-stations"><span>入国審査の先</span><span>手荷物受取へ</span></div><button type="button" data-train-go>構内シャトルに乗る</button><p aria-live="polite">出発点はE。地下鉄の切符はまだいらない。</p>${eggButton(c,p.id)}</section>`;
}
const discoveryArms=[[66,68],[110,36],[190,20],[269,36],[316,68]];
function discoveryRadial(c,p){
 const shape=discoveryArms.map(([x,y],i)=>`<path d="M190 108 L${x} ${y}" stroke="#90aaa8" stroke-width="26"/><path data-arm="${i}" d="M190 108 L${x} ${y}" stroke="${i===2?'#aa633f':'#d2dfd5'}" stroke-width="20"/>`).join('');
 return `<section class="find-radial" data-discovery="radial"><small>中央から搭乗口へ ／ 形を読み解く模式図</small><svg viewBox="0 0 380 180" role="img" aria-label="中央に集まる五つの搭乗棟と、一つの交通側の軸"><g fill="none" stroke-linecap="round"><path d="M190 154V108" stroke="#697e8d" stroke-width="31"/>${shape}</g><circle cx="190" cy="108" r="21" fill="#fff8df" stroke="#8b9b8d" stroke-width="2"/><text x="190" y="113" text-anchor="middle" font-weight="700" font-size="12" fill="#274755">中央</text><text x="216" y="154" font-size="12" fill="#405b6b">鉄道・道路側</text></svg><div class="find-arms" aria-label="中央からたどる方向">${['左へ','左奥へ','奥へ','右奥へ','右へ'].map((t,i)=>`<button type="button" data-arm-select="${i}" aria-pressed="${i===2}">${t}</button>`).join('')}</div><p aria-live="polite">中央から奥へ。どの指廊を選んでも、出発点は同じ。</p><small>指廊の向きと縮尺を簡略化しています。</small>${eggButton(c,p.id)}</section>`;
}
function discoveryVisual(c,p,code){
 if(p.diagram)return visualJourney(p);
 if(p.discovery?.type==='chronicle'&&p.discovery.frames?.length)return discoveryChronicle(c,p);
 if(c.id!=='beijing'){const file=p.photo||p.discovery?.photo,photo=file&&c.photos.find(q=>q.file===file);return photo?discoveryPhoto(c,p,[file,p.photoCaption||photo.title]):inlineArt(c,p,code)}
 const key=code+'/'+p.id;if(key==='pek/apm')return discoveryTrain(c,p);
 if(key==='pkx/piers')return discoveryRadial(c,p);
 if(key==='pek/code')return `<details class="find-tag" data-discovery="tag"><summary><small>行き先 ／ 北京</small><b>PEK</b><span>荷札を裏返す</span></summary><div><small>もう一つの綴り</small><strong><em>Pek</em>ing</strong><p>料理名の Peking duck にも、この綴りが残っている。</p></div></details>`;
 if(discoveryPhotos[key])return discoveryPhoto(c,p,discoveryPhotos[key]);
 return pointModel(c,p,code);
}
document.addEventListener('click',event=>{
 const b=event.target.closest('[data-history-target],[data-train-go],[data-arm-select]');if(!b)return;
 const root=b.closest('[data-discovery]');if(!root)return;
 if(b.hasAttribute('data-history-target')){
  for(const item of root.querySelectorAll('[data-history-target]'))item.setAttribute('aria-pressed',String(item===b));
  const paper=root.querySelector('.find-page');paper.querySelector('small').textContent=b.textContent;paper.querySelector('h3').textContent=b.dataset.storyHeading;paper.querySelector('p').textContent=b.dataset.storyBody;
 }else if(b.hasAttribute('data-train-go')){
  const arrived=root.dataset.end!=='true';root.dataset.end=String(arrived);b.textContent=arrived?'出発点に戻す':'構内シャトルに乗る';root.querySelector('[aria-live]').textContent=arrived?'行き先はC。ここでスーツケースを受け取る。市内へ向かう電車は、この先。':'出発点はE。地下鉄の切符はまだいらない。';
 }else{
  for(const path of root.querySelectorAll('[data-arm]'))path.setAttribute('stroke',path.dataset.arm===b.dataset.armSelect?'#aa633f':'#d2dfd5');
  for(const item of root.querySelectorAll('[data-arm-select]'))item.setAttribute('aria-pressed',String(item===b));
  root.querySelector('[aria-live]').textContent='中央から'+b.textContent+'。搭乗口が並ぶのはこの五方向。鉄道や道路につながる軸は別にある。';
 }
});
