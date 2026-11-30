const beijingSeatServices = [
  {
    title: '希望の席を指定',
    field: '座席指定',
    value: '前方の通路側',
    story: '北京から乗り継ぐ日は、到着してからの数分が気になる。前方のドアから降りる便なら、その近くの通路側を選んでおくと、隣の人に席を立ってもらわずに通路へ出られる。',
    terms: '中国東方航空の「優選座位」では、対象の国際線などで前方席や非常口付近の席を、現金やポイントで先に指定できる。選べる場所は便と機材の座席表に出る。'
  },
  {
    title: '先に乗る権利を購入',
    field: '搭乗口で使うサービス',
    value: '優先レーン',
    story: 'この日の目的は、早めに荷物を収めて席に着くこと。予約履歴を開くと、座席番号のほかに、搭乗口で見せる優先搭乗の利用証がある。',
    terms: '中国南方航空の対象便では、エコノミークラスでも優先搭乗を追加購入できる。利用証や電子搭乗券をスタッフに示すと、購入した便の出発地で優先レーンを使える。'
  },
  {
    title: '二つがそろう運賃',
    field: '対象商品の特典',
    value: '前方席の指定 ＋ 優先搭乗',
    story: '座席表では前の席を選べて、搭乗口では早めに案内された。次の旅で思い出すのは、予約した運賃の名前よりも、この二つが続けて起きたことかもしれない。',
    terms: '北京発の一部商品には、前方席を選べる特典と優先搭乗が一緒に付く。指定できる席は空席状況次第。バスで飛行機に向かう便では、優先搭乗を提供しない場合もある。'
  }
];

const beijingCabinLetters = 'ABCDEF';
const beijingCabinPositions = ['窓側','中央','通路側','通路側','中央','窓側'];
const beijingCabinGroups = [3,4,5,5,4,3];

function beijingSeatOrder(index) {
  const service = beijingSeatServices[index];
  return `<div class="sf-receipt"><span>${service.field}</span><strong>${service.value}</strong></div>
    <div class="sf-product-story"><p>${service.story}</p><p>${service.terms}</p></div>`;
}

function beijingCabinRow(row, selected) {
  const seats = [...beijingCabinLetters].map((letter,index)=>{
    const code = row + letter;
    return `<button type="button" class="sf-chair sf-group-${beijingCabinGroups[index]}" data-cabin-seat="${code}" aria-pressed="${code===selected}"
      aria-label="${code}、${beijingCabinPositions[index]}の席" aria-controls="sf-pass"><span>${letter}</span></button>`;
  });
  return `<div class="sf-row" aria-label="${row}列">${seats.slice(0,3).join('')}<b aria-hidden="true">${row}</b>${seats.slice(3).join('')}</div>`;
}

function beijingPassFields(code) {
  const row = Number(code.slice(0,-1));
  const index = beijingCabinLetters.indexOf(code.slice(-1));
  const group = beijingCabinGroups[index], position = beijingCabinPositions[index];
  return `<div class="sf-pass-band"><span>搭乗券の拡大</span><small>記載例</small></div>
   <div class="sf-pass-fields">
     <div><small>SEAT</small><strong>${code}</strong><span>${row}列・${position}</span></div>
     <div class="sf-pass-group sf-group-${group}"><small>GROUP</small><strong>${group}</strong><span>搭乗の組</span></div>
   </div>
   <p>${row===12?'前方の':'後方の'}${code}は${position}。優先搭乗の対象でない場合、この席に座る人は Group ${group} の案内で進む。</p>`;
}

function boardingSeatFeature(c,a,p) {
  const airportIndex = c.airports.indexOf(a);
  mark(c,'airport/'+airportIndex+'/'+p.id);
  const back = link(c,'airport',c.airportCodes[airportIndex].toLowerCase());
  return `<article class="wrap sf-feature">
    <header class="sf-hero">
      <div class="sf-intro"><span>空港文化コラム　／　北京首都国際空港</span>
      <h1>前の席を取ると、<br>先に乗れる？</h1>
      <p>座席表で選んだ一席と、搭乗券に印字される「GROUP」。それぞれが決まる場面をたどる。</p></div>
      <figure>${img('columns/cabin-cutaway.webp','外壁を開いて前方ドアと座席までの距離を示した客室の概念模型')}
        <figcaption><span>窓に沿う客席</span><span>前方ドア</span><small>客室の概念模型</small></figcaption>
      </figure>
    </header>
    <section class="sf-purchase">
      <h2>北京で予約した日の記憶</h2>
      <p class="sf-lead">予約画面で何を選んだか。購入の明細をひとつずつ開いてみよう。</p>
      <div class="sf-products" role="group" aria-label="購入したサービスの例">
      ${beijingSeatServices.map((item,i)=>`<button type="button" data-seat-service="${i}" aria-controls="sf-order" aria-pressed="${i===0}">${item.title}</button>`).join('')}</div>
      <div id="sf-order" class="sf-order" aria-live="polite">${beijingSeatOrder(0)}</div>
    </section>
    <section class="sf-atlas">
      <div class="sf-atlas-head"><h2>同じ客室を、搭乗順で見る。</h2><p>座席に触れると、搭乗券の二つの欄が切り替わる。前方と後方で、同じ窓側を選んでみよう。</p></div>
      <div class="sf-workbench">
        <figure class="sf-cabin">
          <div class="sf-cabin-title"><b>ANA国際線の例</b><small>客室の一部を抜粋した模式図</small></div>
          <div class="sf-fuselage"><div class="sf-bulkhead"><span>← 前方ドア</span><span>機首方向 ↑</span></div>
          <div class="sf-front"><small>前方エリア</small>${beijingCabinRow(12,'12C')}</div>
          <div class="sf-break"><span>中間の列を省略</span></div>
          <div class="sf-rear"><small>後方エリア</small>${beijingCabinRow(24,'12C')}</div></div>
          <figcaption class="sf-legend"><span class="sf-key3">窓側 3</span><span class="sf-key4">中央 4</span><span class="sf-key5">通路側 5</span></figcaption>
        </figure>
        <div class="sf-pass" id="sf-pass" aria-live="polite">${beijingPassFields('12C')}</div>
      </div>
      <p class="sf-scope">図は事前改札・優先搭乗の対象でない、エコノミークラスで一人旅をする人の例。便や機材で座席の配置は変わる。</p>
    </section>
    <section class="sf-reflection"><h2>羽田で見る、同じ一席</h2>
      <div><section><h3>旅客が覚えていたこと</h3><p>以前は、前の席を選んだ旅で、先に機内へも入れた。今回も座席番号を見て、同じくらい早く乗れそうだと見当をつける。</p></section>
      <section><h3>今回の搭乗券が伝えること</h3><p>ANAの国際線では、事前改札に続いて、搭乗クラスや会員資格などに応じた優先搭乗がある。そのあと、対象のエコノミー・プレミアムエコノミーでは窓側、中央、通路側の順。並ぶ目印は当日の搭乗券のGROUP欄にある。</p></section></div>
    </section>
    <footer class="sf-footer"><a href="${back}">← ${h(a.title)}の探索へ</a></footer>
  </article>`;
}

document.addEventListener('click',event=>{
  const button = event.target.closest('.sf-feature button');
  if(!button) return;
  const article = button.closest('.sf-feature');
  if(button.hasAttribute('data-seat-service')){
    article.querySelectorAll('[data-seat-service]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    article.querySelector('#sf-order').innerHTML = beijingSeatOrder(Number(button.dataset.seatService));
  }else if(button.hasAttribute('data-cabin-seat')){
    article.querySelectorAll('[data-cabin-seat]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    article.querySelector('#sf-pass').innerHTML = beijingPassFields(button.dataset.cabinSeat);
  }
});
