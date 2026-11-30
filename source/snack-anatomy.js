const snackAnatomies = {
  haw: {
    title:'赤い一粒を割ってみる',
    parts:[
      ['飴の膜',66,17,'光を返す薄い殻','煮詰めた糖液が実のまわりで冷えて固まる。歯が最初に触れるのはこの薄膜。ひびが入ると、パリッという音がして果肉が現れる。'],
      ['サンザシ',66,58,'飴の下の酸味','内側はサンザシの果肉。甘い飴がほどけたところに、果実の酸味が届く。日本のりんご飴に似た仕掛けが、小さな一粒ずつにある。'],
      ['竹串',46,89,'店先から持ち歩ける形','何粒も貫く細い竹串は、そのまま持ち手になる。北京の冬の店先に赤い串が立ち並ぶと、一本取って外で食べられる。']
    ]
  },
  almond: {
    title:'白い四角の、香りの出どころ',
    parts:[
      ['杏の仁',81,83,'香りはここから','手前にあるのは杏の種の中の「仁」。北京の伝統的な作り方では甘い杏仁をすりつぶして乳白色の液にし、香りを菓子に移す。'],
      ['白い生地',44,50,'「豆腐」と呼ばれた形','液を冷やし固めて切り分けると、器の中で角のある白い形になる。豆腐に似た姿が名前の由来。舌にのせると、すっとほどける。'],
      ['桂花の蜜',56,33,'仕上げに重ねる香り','冷やした生地に、キンモクセイの香りを移した蜜を合わせる食べ方もある。果物を添えた上の写真と、蜜をまとわせたこの図は、同じ夏のおやつの二つの盛り付け。']
    ]
  },
  roll: {
    title:'ひと巻きの断面を読む',
    parts:[
      ['大豆の粉',69,26,'外側にだけ残る粉','表面のざらっとした薄茶色は、炒った大豆の粉。巻き上げた菓子のまわりに粉をまぶす。ロバが土の上でころがる姿に見立てたという名前も、この仕上げから。'],
      ['餅の層',46,53,'白い線をたどる','白い部分を指でたどると、外側から中心まで一続き。薄くのばした餅生地を巻いた跡で、切る向きを変えるとこの渦は見えなくなる。'],
      ['小豆あん',48,67,'渦ができる順番','薄い餅にあんを広げてから巻くので、一切れの中で餅とあんが交互に現れる。外側の香ばしい粉、やわらかな餅、甘いあんが一口に重なる。']
    ]
  }
};

function snackAnatomyPanel(id,index) {
  const [label,x,y,title,body]=snackAnatomies[id].parts[index];
  return `<div class="snack-loupe" aria-hidden="true" style="background-image:url('${assets['snacks/'+id+'-anatomy.webp']}');background-position:${x}% ${y}%"></div>
    <div><small>${h(label)}の拡大</small><h4>${h(title)}</h4><p>${h(body)}</p></div>`;
}

function snackAnatomy(id){
  const section=snackAnatomies[id];
  if(!section)return '';
  return `<section class="snack-anatomy" data-snack-anatomy="${id}"><h3>${h(section.title)}</h3>
    <div class="snack-specimen"><figure><div class="snack-figure">${img('snacks/'+id+'-anatomy.webp',section.title+'の模式図')}
    ${section.parts.map(([label,x,y],i)=>`<button type="button" data-snack-part="${i}" aria-controls="snack-anatomy-detail" aria-pressed="${i===0}" style="--x:${x}%;--y:${y}%">${h(label)}</button>`).join('')}</div><figcaption>素材と断面を示す模式図</figcaption></figure>
    <div class="snack-magnified" id="snack-anatomy-detail" aria-live="polite">${snackAnatomyPanel(id,0)}</div></div></section>`;
}

document.addEventListener('click',e=>{
  const button=e.target.closest('[data-snack-part]');
  if(!button)return;
  const section=button.closest('[data-snack-anatomy]');
  for(const el of section.querySelectorAll('[data-snack-part]'))el.setAttribute('aria-pressed',String(el===button));
  section.querySelector('.snack-magnified').innerHTML=snackAnatomyPanel(section.dataset.snackAnatomy,Number(button.dataset.snackPart));
});
