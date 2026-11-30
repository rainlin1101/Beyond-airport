const anatomySources = {
  hall: ['故宮博物院「太和殿」','https://www.dpm.org.cn/explore/building/236465.html'],
  repair: ['故宮博物院「太和殿维修深化设计专家论证会」','https://www.dpm.org.cn/classify_detail/159671.html'],
  runoff: ['安娜「古典皇家宫殿园林的排水设计」','https://www.dpm.org.cn/Uploads/File/2020/04/27/u5ea6a2bde2722.pdf'],
  axis: ['ユネスコ「北京中軸線」','https://whc.unesco.org/en/list/1714/'],
  lane: ['北京市「四合院の暮らし」','https://english.beijing.gov.cn/specials/beijingmagazine/list/202403/P020240325495049463407.pdf'],
  wall: ['北京市文物局「八達嶺長城保護規画」','https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_482911/325986292/2023060116522338710.pdf'],
  park: ['ユニバーサル北京リゾート「七つのテーマエリア」','https://www.universalbeijingresort.com/en/news/7']
};

const anatomyWalks = {
  palace: {
    title:'太和殿は、どこで屋根を支えている？',
    intro:'瓦のすぐ下、屋根の重さはどこへ行くのでしょう。図に触れて、軒先から足元までたどれます。',
    sources:['hall','repair','runoff','axis','lane'],
    stops:[
      ['roof','屋根','軒先の曲線に沿って','上の屋根と下の屋根を分けて見ると、いずれも外周をぐるりと軒が巡っています。太和殿の「重檐廡殿頂」は、四方へ流れる屋根に二重の軒を備えた、宮殿の格を示す形式です。瓦の下では、細い垂木が屋根面を受け、より太い木材へ重さを渡します。'],
      ['brackets','斗栱','張り出した軒を手のひらで受ける','柱頭に四角い木の台「斗」を置き、その上に腕のような「栱」を組みます。部材が上へ、外へと段を重ねるので、柱の真上から離れた軒先にも支えが届きます。日本の社寺を見上げたときの「組物」と見比べたい部分です。'],
      ['frame','柱と梁','力の行き先と、柱の継ぎ方','矢印は重さの伝わる向き。梁や斗栱が受けた荷重は柱を下り、柱の足元の石へ届きます。2006年の調査では、壁の内側に傷んだ柱が見つかりました。故宮の修繕チームが検討したのは、柱の健全な部分を生かし、傷んだ部分に新しい材を継ぐ方法でした。'],
      ['water','基壇と雨','石の床には、ごく小さな傾きがある','夏の雨が基壇に落ちると、水は床につけた緩い勾配に沿って縁に集まります。欄干の下を通り、龍の頭をかたどった吐水口から、一段下へ。三大殿の周囲を巡る三層の石の基壇では、床も欄干も排水の道の一部です。'],
      ['axis','宮城と胡同','同じ南北を、宮殿と住まいで読む','北を上にした図です。紫禁城では、太和門を北へ抜けると大きな前庭、その奥に太和殿が現れます。背後に中和殿、保和殿と続く並びは、都を南北に貫く中軸線の一部。右の住宅図では、胡同に面した門から中庭を経て、北側の主屋へ。南を向く主屋に日が入り、家族の部屋が庭を囲みます。']
    ]
  },
  wall: {
    title:'峠を横から見たら、長城はどう見える？',
    intro:'尾根を歩く人と、谷を通る人。二つの道を図の上で重ねてみます。',
    sources:['wall'],
    stops:[
      ['ridge','尾根の道','登って、下って、また登る','壁の上の道は尾根の起伏を拾い、小さな鞍部へ下ってから隣の高みへ上がります。遠くから見ると途切れそうな壁も、実際に歩く人にとっては坂と階段の連続です。'],
      ['pass','峠の道','旅人の進む方向から見る','山を越える人にとって通りやすいのは、峰と峰の間の低い場所。八達嶺の関城はその峠に築かれました。谷を抜ける道と尾根をたどる壁は、関門で交わります。'],
      ['tower','楼の内側','稜線に並ぶ四角は、中が空いている','城壁の途中には、内側に部屋をもつ敵楼があります。丸く迫り出すれんがのアーチは、上の重さを開口の両脇へ伝えます。一枚の窓から外をのぞくと、厚い壁の向こうに周囲の山が切り取られて見えます。']
    ]
  },
  usb: {
    title:'屋内に、どうやって夜の村をつくる？',
    intro:'通州のカンフー・パンダのエリアを、歩く人の目の高さから読み解きます。',
    sources:['park'],
    stops:[
      ['shell','建物','村全体を一つの屋内に','このエリアは街路を含めて屋内。通りから見える瓦屋根のさらに上に、エリア全体を覆う建物の屋根があります。図で外側の輪郭をたどると、北京の外の天気と、映画の村で見る情景との境目が分かります。'],
      ['light','提灯','光の高さをそろえて、通りをつなぐ','写真の中では、提灯の列が軒と軒の間に渡っています。明るい点を目でつないでみると、暗い天井よりも手前に、曲がり角まで続く道筋が浮かびます。'],
      ['street','店先','映画の食卓が、歩いて入れる店になる','ポーの育ての親、ミスター・ピンが営む麺の店。アニメの中で見ていた店先をくぐり、ここでは実際に麺を注文できます。遠くの屋根を眺めていた視点が、最後は自分のテーブルの高さに戻ります。']
    ]
  }
};

function anatomyRoof() {
  const rafters = Array.from({length:23},(_,i) => {
    const x=161+i*12;
    return `<path d="M300 65 Q${x+19} 130 ${x} 139" fill="none" stroke="#9f702d" stroke-width="1.5"/>`;
  }).join('');
  return `<g class="ca-part ca-roof"><path d="M137 141 Q223 132 294 60 L306 60 Q368 130 463 141 Q428 153 408 150 H189 Q158 150 137 141Z" fill="#d2a34a" stroke="#815833" stroke-width="3"/>${rafters}
    <path d="M137 141 Q172 150 198 146 H404 Q440 150 463 141 M294 59 Q300 48 306 59" fill="none" stroke="#89552b" stroke-width="4"/>
    <path d="M106 197 Q166 192 205 159 H395 Q429 188 494 197 Q466 204 441 205 H157 Q131 205 106 197Z" fill="#d5a952" stroke="#815833" stroke-width="3"/>
    <path d="M113 197 Q151 203 175 198 H426 Q464 202 488 197" fill="none" stroke="#f8d890" stroke-width="3"/>
    </g>`;
}

function anatomySection() {
  const post = x => `<g><rect x="${x-5}" y="210" width="10" height="83" fill="#a24f35"/><rect x="${x-9}" y="287" width="18" height="6" fill="#9b947e"/></g>`;
  const bracket = (x,y) => `<g transform="translate(${x} ${y})" fill="#567b72" stroke="#35574f" stroke-width="1.2"><path d="M-5 1 H5 L7 -4 H-7Z M-12 -4 Q-4 0 0 -5 Q4 0 12 -4 L14 -10 Q5 -7 0 -10 Q-5 -7 -14 -10Z"/><path d="M-16 -10 H16 V-14 H-16Z" fill="#ba9365"/></g>`;
  const rails = Array.from({length:17},(_,i)=>`<path d="M${133+i*21} 283v10" stroke="#bbb19b" stroke-width="3"/>`).join('');
  return `<path d="M44 346H552" stroke="#bbb19b" stroke-width="1.5"/>
    <g class="ca-part ca-water" stroke="#a59b86" stroke-width="1.8">
      <path d="M115 294H485V309H115Z" fill="#e2daca"/><path d="M97 309H503V326H97Z" fill="#d6ccbb"/><path d="M77 326H523V345H77Z" fill="#c9c0ae"/>
      <path d="M126 287H475 M126 283H475" stroke="#bbb19b"/>${rails}
      <path d="M478 302h17q6-2 9-1l-3 5h-13 M499 319h15q5-2 9-1l-3 5h-11" fill="#e5dccb"/>
    </g>
    <g class="ca-part ca-frame">${[170,217,383,430].map(post).join('')}
      <path d="M163 216H437V225H163Z M207 164H393V174H207Z" fill="#9a5a3c" stroke="#713e2b"/>
      <path d="M213 167v41 M387 167v41" fill="none" stroke="#aa6848" stroke-width="11"/>
      <path d="M229 149v12 M371 149v12" stroke="#964c34" stroke-width="11"/>
    </g>
    <g class="ca-part ca-brackets">${[170,217,383,430].map(x=>bracket(x,216)).join('')}${[218,382].map(x=>bracket(x,160)).join('')}</g>
    ${anatomyRoof()}
    <g class="ca-overlay ca-weight" fill="none" stroke="#a7472f" stroke-width="3.5" marker-end="url(#ca-arrow-red)"><path d="M282 96 234 140"/><path d="M225 175 218 202"/><path d="M217 234v47"/></g>
    <g class="ca-overlay ca-rain" fill="none" stroke="#317a91" stroke-width="3.5" marker-end="url(#ca-arrow-blue)"><path d="M445 243v29"/><path d="M446 293q19 1 42 6"/><path d="M503 305q9 2 9 12"/><path d="M523 323q10 4 10 14"/></g>`;
}

function anatomyCourts() {
  const room=(x,y,w,height,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${height}" fill="${fill}" stroke="#79684e" stroke-width="2"/>`;
  const palaceRoom=(x,y,w,height)=>room(x,y,w,height,'#c88e47');
  const yardRoom=(x,y,w,height)=>room(x,y,w,height,'#7e827c');
  return `<rect x="58" y="57" width="218" height="264" fill="#e8ddc9" stroke="#997a5c" stroke-width="3"/>
    <path d="M167 39V343" stroke="#ad5039" stroke-width="2" stroke-dasharray="5 5"/>
    ${palaceRoom(100,74,135,29)}${palaceRoom(147,119,40,29)}${palaceRoom(86,166,161,35)}${palaceRoom(114,286,106,16)}
    <g class="ca-maptype"><text x="167" y="94">保和殿</text><text x="167" y="140">中和殿</text><text x="167" y="190">太和殿</text><text x="167" y="249">前庭</text><text x="167" y="299">太和門</text></g>
    <rect x="332" y="125" width="203" height="155" fill="#e9dfca" stroke="#a6947a" stroke-width="3"/>
    ${yardRoom(356,139,155,31)}${yardRoom(343,180,30,63)}${yardRoom(491,180,30,63)}${yardRoom(364,251,99,22)}
    <path d="M497 279h24" stroke="#f6f1e7" stroke-width="5"/><path d="M317 294h238m-238 23h238" stroke="#b5a995" stroke-width="2"/>
    <g class="ca-maptype"><text x="432" y="161" style="fill:white">主屋</text><text x="432" y="216">中庭</text><text x="426" y="310">胡同</text></g>
    <g class="ca-maptype"><text x="166" y="361">宮城の南北軸</text><text x="432" y="361">四合院と路地</text></g>
    <path d="M520 77V47m-6 10 6-12 6 12" fill="none" stroke="#665746" stroke-width="2"/><text x="538" y="59" class="ca-maptype">北</text>`;
}

function anatomyLandscape() {
  const ridge='M46 218 Q90 207 118 176 T177 156 Q228 174 262 210 T313 214 Q352 203 392 160 T461 128 Q490 140 548 164';
  const tower=(x,y)=>`<g transform="translate(${x} ${y})" stroke="#705e48" stroke-width="2"><path d="M-15 1v-20h5v4h6v-4h6v4h5v-4h6v20Z" fill="#bdac91"/><path d="M-8 0v-6q3-5 6 0v6 M3 0v-6q3-5 6 0v6" fill="#6b6658"/></g>`;
  return `<path d="M0 208 60 156 97 166 160 106 204 129 235 118 322 171 391 117 442 142 519 85 600 129V310H0Z" fill="#d0d8c9"/><path d="M0 252 62 221 146 151 186 144 284 215 327 201 448 118 493 126 600 187V330H0Z" fill="#9fb1a0"/>
    <path d="${ridge} L575 305H34Z" fill="#8aa08a"/><path d="${ridge}" fill="none" stroke="#716a58" stroke-width="11"/><path d="${ridge}" fill="none" stroke="#ebdcc0" stroke-width="6"/>
    ${tower(154,149)}${tower(443,126)}<path d="M284 238q25-5 30-23l-9-9h-19l-9 15Z" fill="#b5a588" stroke="#765e47" stroke-width="2"/>
    <path class="ca-overlay ca-pass" d="M258 306q44-38 41-78t22-57" fill="none" stroke="#fff2bb" stroke-width="5" stroke-dasharray="9 6"/>
    <path class="ca-overlay ca-ridge" d="${ridge}" fill="none" stroke="#ffdf79" stroke-width="4" stroke-dasharray="8 5"/>
    <g class="ca-overlay ca-tower"><path d="M431 120q-35-16-68-8" fill="none" stroke="#715f4c"/><rect x="227" y="51" width="134" height="89" rx="4" fill="#f4e9d9" stroke="#7f7057" stroke-width="2"/><path d="M245 125v-36q48-58 96 0v36h-12V92q-36-42-72 0v33Z" fill="#c2a183" stroke="#876b4e"/><text x="294" y="135" class="ca-maptype">楼内のアーチ</text></g>`;
}

function anatomyStudio() {
  const lanterns=[188,226,264,302,340,378,416].map((x,i)=>{
    const y=116+Math.round(16*Math.sin(i*Math.PI/6));
    return `<g transform="translate(${x} ${y})"><path d="M0 0v16m0 13v5" stroke="#b19559" stroke-width="2"/><ellipse cy="22" rx="8" ry="10" fill="#ddb26c" stroke="#a05939"/></g>`;
  }).join('');
  return `<path d="M46 304V100l42-36h423l42 36V304" fill="#354e51" stroke="#536769" stroke-width="7"/>
    <path d="M54 101h491m-462-31 27 28 27-28 27 28 28-28 27 28 27-28 27 28 27-28 29 28 27-28 27 28 27-28 27 28 27-28" fill="none" stroke="#718183" stroke-width="2"/>
    <path d="M72 306v-106l75-22 78 18v110 M397 305v-96l66-38 70 22v112" fill="#ba8664" stroke="#684d3f" stroke-width="3"/>
    <path d="M57 203q41-2 90-41 33 27 91 31l-10 9-77-13-85 22Z M381 211q36-3 78-54 33 24 83 27l-3 10-75-12-74 39Z" fill="#68847b" stroke="#3c514d" stroke-width="3"/>
    <path d="M91 306v-64h35v64m39 0v-68h36v68m216 0v-63h72v63" fill="#644a3d" stroke="#d0a57d" stroke-width="3"/>
    <path d="M157 111q145 47 283 0" stroke="#bcab83" fill="none"/>${lanterns}
    <path d="M36 306h533l-35 27H64Z" fill="#a79d87"/>
    <path class="ca-overlay ca-shell" d="M47 301V100l39-34h426l40 33v202" fill="none" stroke="#eebd73" stroke-width="5"/>
    <path class="ca-overlay ca-light" d="M189 169q115 30 227 0" fill="none" stroke="#f3cc80" stroke-dasharray="4 6" stroke-width="3"/>
    <path class="ca-overlay ca-street" d="M280 316q91 0 163-40" fill="none" stroke="#f6d098" stroke-width="4" stroke-dasharray="8 6"/>`;
}
const anatomyPins = {
  palace:[[36,22],[84,38],[70,56],[89,81]],
  wall:[[34,42],[50,60],[74,34]],
  usb:[[16,21],[48,40],[78,71]]
};

function anatomyDiagram(site,plan=false) {
  const artwork=plan?anatomyCourts():site==='palace'?anatomySection():site==='wall'?anatomyLandscape():anatomyStudio();
  const alt=plan?'外朝三大殿の南北の並びと、胡同に面した中庭住宅の配置':{
    palace:'太和殿の木組みを単純化した断面。柱の足元に三段の石の基壇が重なる。',
    wall:'二つの尾根をつなぐ城壁と、低地を通る道が峠で交わる模式図',
    usb:'屋内にある映画の村の概念図。大屋根の内側に、店の軒と提灯がある。'
  }[site];
  return `<svg class="ca-drawing" viewBox="0 0 600 380" role="img" aria-label="${h(alt)}">
    ${site==='palace'&&!plan?`<defs><marker id="ca-arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 1 9 5 0 9" fill="none" stroke="#a7472f" stroke-width="2"/></marker><marker id="ca-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 1 9 5 0 9" fill="none" stroke="#317a91" stroke-width="2"/></marker></defs>`:''}
    ${artwork}</svg>`;
}

function cityAnatomy(p) {
  if (!p || !Object.hasOwn(anatomyWalks,p.id)) return '';
  const id=p.id, book=anatomyWalks[id], first=book.stops[0], palace=id==='palace';
  const pinMarkup=anatomyPins[id].map(([x,y],i)=>{
    const [key,label]=book.stops[i];
    return `<button type="button" class="ca-pin" style="left:${x}%;top:${y}%" data-anatomy-stop="${key}" aria-label="${h(label)}を選択" aria-pressed="${i===0}"><span>${h(label)}</span></button>`;
  }).join('');
  return `<section class="city-anatomy" data-anatomy="${id}" data-part="${first[0]}">
    <header class="ca-title"><h2>${h(book.title)}</h2><p>${h(book.intro)}</p></header>
    <div class="ca-plate">
      <figure class="ca-figure"><div class="ca-layer">
        <div class="ca-main-art"><div class="ca-zoom-area">
          ${palace?img('guide/taihe-section.webp','左半分に黄色い瓦屋根、右半分に露出した梁と赤い柱、下部に三層の基壇を描いた太和殿の解説用断面イラスト'):anatomyDiagram(id)}
          </div><div class="ca-pins">${pinMarkup}</div></div>
        ${palace?`<div class="ca-plan-art" hidden>${anatomyDiagram(id,true)}</div>`:''}
        <button type="button" class="ca-zoom" data-anatomy-zoom aria-pressed="false">部分を拡大</button>
        </div><figcaption>${palace?'太和殿の構造を単純化したAIによる解説イラスト。':'現地の位置関係を単純化した模式図。'}</figcaption></figure>
      <div class="ca-reader"><div class="ca-tabs" role="group" aria-label="図の見どころ">
        ${book.stops.map(([key,label],i)=>`<button type="button" data-anatomy-stop="${key}" aria-pressed="${i===0}">${h(label)}</button>`).join('')}</div>
        <div class="ca-caption" aria-live="polite"><h3>${h(first[2])}</h3><p>${h(first[3])}</p></div>
        ${palace?`<div class="ca-mini">${anatomyDiagram(id)}<span class="ca-mini-label">部材の位置を示す模式断面</span></div>`:''}
      </div>
    </div>
    <details class="ca-sources"><summary>図の参考資料</summary><ul>${book.sources.map(key=>`<li>${external(anatomySources[key][1],anatomySources[key][0])}</li>`).join('')}</ul></details></section>`;
}

document.addEventListener('click',event=>{
  const button=event.target.closest('[data-anatomy-stop],[data-anatomy-zoom]');
  if(!button) return;
  const view=button.closest('.city-anatomy');
  if(!view) return;
  const id=view.dataset.anatomy, stops=anatomyWalks[id].stops;
  const zoomButton=view.querySelector('[data-anatomy-zoom]');
  const changeZoom=enabled=>{
    view.classList.toggle('ca-zoomed',enabled);
    zoomButton.setAttribute('aria-pressed',String(enabled));
    zoomButton.textContent=enabled?'全体に戻す':'部分を拡大';
  };
  if(button===zoomButton){changeZoom(!view.classList.contains('ca-zoomed'));return;}
  const key=button.dataset.anatomyStop;
  const index=stops.findIndex(row=>row[0]===key);
  if(index<0) return;
  view.dataset.part=key;
  for(const option of view.querySelectorAll('[data-anatomy-stop]')){
    option.setAttribute('aria-pressed',String(option.dataset.anatomyStop===key));
  }
  const [x,y]=anatomyPins[id][index]||[50,50];
  const canvas=view.querySelector('.ca-zoom-area');
  canvas.style.setProperty('--ca-x',x+'%');
  canvas.style.setProperty('--ca-y',y+'%');
  const plan=key==='axis';
  if(id==='palace'){
    view.querySelector('.ca-main-art').hidden=plan;
    view.querySelector('.ca-plan-art').hidden=!plan;
    view.querySelector('.ca-mini').hidden=plan;
    view.querySelector('figcaption').textContent=plan?'北を上にした平面模式図。左右の図は縮尺が異なります。':'太和殿の構造を単純化したAIによる解説イラスト。';
  }
  if(plan) changeZoom(false);
  zoomButton.hidden=plan;
  const caption=view.querySelector('.ca-caption');
  caption.querySelector('h3').textContent=stops[index][2];
  caption.querySelector('p').textContent=stops[index][3];
});
