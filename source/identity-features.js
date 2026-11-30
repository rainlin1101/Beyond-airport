const idFieldNotes = [
  {name:'顔写真', detail:'窓口で、カードを差し出した人の顔と見比べられる。', x:74, y:40, scale:2.15},
  {name:'氏名', detail:'家族がきっぷを手配するときも、予約欄には実際に列車に乗る人の氏名と証件情報を記す。', x:26, y:31, scale:2.15},
  {name:'公民身分番号', detail:'番号は一人に一つ、生涯を通じて同じ。列車や便を変更したとき、更新されるのは予約先の記録だ。', x:40, y:74, scale:2.15}
];
const idScenes = [
  {name:'宿に着く', image:'hotel', alt:'北京のホテルで宿泊者がフロントに身分証を渡す場面', title:'「身分証をお願いします」', text:'北京のホテルに着いた夕方。予約を取ったのは家族でも、フロントに身分証を出すのは、今夜この部屋に泊まる本人。宿は有効な証件を確かめて宿泊者を登録する。', label:'フロントで確かめるもの', result:'証件を示した人と、部屋に泊まる人'},
  {name:'きっぷを買う', image:'booking', alt:'スマホで高速鉄道の乗客を選ぶ様子', title:'払った人と、乗る人。', text:'翌朝の高速鉄道を家族が代わりに予約してくれた。購入画面で選ぶのは、実際に乗る人。名前と証件情報が、その人の電子きっぷに結び付く。', label:'鉄道の予約に残るもの', result:'乗る人の証件情報と、日付・列車・座席'},
  {name:'駅を通る', image:'rail', alt:'高速鉄道の改札でカードを読み取り面に重ねる場面', title:'出発駅でも、到着駅でも。', text:'対応する改札で、購入時に使った居民身分証の原本をかざす。鉄道側の電子きっぷと照合できるので、紙を受け取らずに入場できる。到着駅の出口でも、財布から同じ一枚を取り出す。', label:'改札が確かめるもの', result:'この証件で買った、当日の有効な電子きっぷ'},
  {name:'飛行機に乗る', image:'daxing', alt:'北京大興空港の搭乗口で旅客が身分証を用意する場面', title:'チェックインは、先に。', text:'別の日、大興発の中国聯合航空の国内線へ。チェックインを済ませた対象旅客は、有効な身分証で保安検査と搭乗に進める。いつも紙の搭乗券を受け取る、という立ち寄り先が一つ減る。', label:'航空側に先にあるもの', result:'当日の便と、手続きの済んだ搭乗記録'}
];
const faceMoments = [
 {name:'最初に用意するもの',
  home:{title:'自宅で身分証を取り出す',focus:'居民身分証',text:'公共サービスの「網証（网证）」を初めて申し込む。アプリで有効な居民身分証を読み、案内に沿っていまの顔を確かめる。申請するかどうかは本人が選べる。'},
  airport:{title:'チェックインを済ませる',focus:'IC旅券 ＋ 当日の搭乗券',text:'羽田では、対象便を利用する人がFace Expressへの参加を選ぶ。手元に用意するのはIC旅券と当日の搭乗券。次に登録端末で顔を撮る。'}},
 {name:'照合するとき',
  home:{title:'この証件の持ち主か',focus:'本人の申請 → 網証の取得',text:'公的な本人認証サービスが法定の身分証情報に基づいて本人を確認する。ここで取得した網証は、後日、対応するオンラインサービスでも使える。'},
  airport:{title:'この便に乗るのは誰か',focus:'旅券の顔写真 ↔ いまの顔',text:'端末がIC旅券のチップに入った顔写真と、その場で撮った顔を照合する。搭乗券の情報を加えて、目の前の人と今回の便を結び付ける。'}},
 {name:'次に顔を向ける場所',
  home:{title:'別の日、対応サービスで',focus:'取得済みの網証で本人確認',text:'「網証で本人確認」を選び、案内に沿って認証する。証件情報の保存が不要なサービスには、公共サービスが照合結果を返す。身分証の写しから準備し直す手間が減る。'},
  airport:{title:'同じ日の、対応ゲートで',focus:'今回の登録 → 対応ゲート',text:'登録後は、対応する手荷物預け機、保安検査場入口、搭乗ゲートで顔認証を利用できる。出国審査は別の手続き。登録した顔画像など個人を識別できるデータは24時間以内に消去される。'}}
];
function idPicture(name, alt) {
  return img('columns/identity-'+name+'.webp',alt);
}
function idButtons(items, type, label, controls) {
  return `<div class="id-controls" role="group" aria-label="${h(label)}">${items.map((item,i)=>
    `<button type="button" data-id-action="${type}" data-choice="${i}" aria-controls="${controls}" aria-pressed="${i===0}">${h(item.name)}</button>`
  ).join('')}</div>`;
}
function idLens(note) {
  return `<div class="id-magnifier" aria-hidden="true">${img('columns/paperless.webp','')}</div>
    <div><h3>${h(note.name)}</h3><p>${h(note.detail)}</p></div>`;
}
function idScene(scene) {
  return `<figure>${idPicture(scene.image,scene.alt)}<figcaption>場面を再構成したイラスト</figcaption></figure>
    <div class="id-scene-text"><h3>${h(scene.title)}</h3><p>${h(scene.text)}</p>
    <dl><dt>${h(scene.label)}</dt><dd>${h(scene.result)}</dd></dl></div>`;
}
function facePair(moment) {
  return [['home','北京の自宅','北京の自宅でスマホに顔を向ける人'],['airport','羽田の出発ロビー','羽田の登録端末で旅券と搭乗券を用意する人']].map(([key,place,alt])=>{
    const frame=moment[key];
    return `<figure class="face-side face-${key}"><div class="face-still">${idPicture(key,alt)}<span>${h(place)}</span></div>
      <figcaption><h3>${h(frame.title)}</h3><b>${h(frame.focus)}</b><p>${h(frame.text)}</p></figcaption></figure>`;
  }).join('');
}
function paperlessFeature(p) {
  return `<div class="id-opening"><div><p class="id-location">北京南駅・改札前</p><h1>${h(p.column.question)}</h1>
    <p>${h(p.column.lead)}</p></div><figure>${idPicture('rail',idScenes[2].alt)}<figcaption>場面を再構成したイラスト</figcaption></figure></div>
    <section class="id-card-study" aria-label="居民身分証の見本を拡大"><div class="id-card-plate">${img('columns/paperless.webp',p.column.alt)}
    <span class="id-locator" aria-hidden="true"></span></div><div class="id-study-copy"><h2>財布の一枚を、近くで見る。</h2>
    <p>北京で最初の居民身分証が試験的に交付されたのは1984年。この説明用の見本には、窓口や予約で使う三つの手がかりがある。</p>
    ${idButtons(idFieldNotes,'field','見本のどの部分を拡大するか','id-lens')}
    <div id="id-lens" class="id-lens" aria-live="polite">${idLens(idFieldNotes[0])}</div></div></section>
    <section class="id-itinerary"><h2>同じ一枚を、違う場所で。</h2>
    ${idButtons(idScenes,'scene','旅の場面を切り替える','id-scene')}
    <div id="id-scene" class="id-scene" aria-live="polite">${idScene(idScenes[0])}</div></section>
    <aside class="id-margin"><h2>日本で思い浮かべるなら</h2><p>窓口でマイナンバーカードを出すと、顔写真付きの書類で本人を確認できる。マイナポータルに入るときには、ICチップの電子証明書を使う。北京の駅で身分証をかざして開くのは、鉄道会社が管理する、その人の電子きっぷだ。</p></aside>
    <section class="id-arrival"><p class="id-location">羽田・搭乗口</p><h2>「搭乗券をお願いします」</h2><p>列が進む。いつものように、手が財布へ伸びる。家では、列車の入口も出口も、飛行機に乗るときも、この一枚で通れた。今日はスマホを取り出し、航空会社のアプリで当日の搭乗券を開く。</p></section>`;
}
function faceFeature(p) {
  return `<div class="face-opening"><figure>${img('columns/face-id.webp',p.column.alt)}<figcaption>顔認証の場面を再構成したイメージ</figcaption></figure>
    <div><p class="id-location">羽田・出発ロビー</p><h1>${h(p.column.question)}</h1><p>${h(p.column.lead)}</p></div></div>
    <section class="face-comparison"><h2>カメラを見る、その前とあと。</h2>
    <p>北京でスマホの本人確認を使った日と、羽田でFace Expressを使う日。二つの場面を、同じ時点で開いてみる。</p>
    ${idButtons(faceMoments,'moment','比べる時点を選ぶ','face-pair')}
    <div class="face-pair" id="face-pair" aria-live="polite">${facePair(faceMoments[0])}</div>
    <p class="id-illustration-credit">場面を再構成したイラスト</p></section>
    <aside class="face-daxing"><h2>北京の空港でも、登録する場面がある。</h2>
    <p>2020年、大興で中国南方航空が試した「One ID」。対象便の旅客はアプリで証件を読み、顔を撮って本人確認を済ませてから搭乗手続きへ進んだ。空港で見えるのはカメラに顔を向ける一瞬でも、その準備をどこで終えたかは、使ったサービスによって違う。</p></aside>
    <section class="id-arrival"><p class="id-location">羽田・保安検査場入口の手前</p><h2>一度ロビーに戻って、旅券を開く。</h2>
    <p>「先に登録するんですね」。さっきは通り過ぎた登録端末で、旅券と今日の搭乗券を用意する。今度ゲートに戻って顔を上げると、そこには数分前、この便のために結び付けた記録がある。</p></section>`;
}
function identityFeature(c,a,p) {
  const isPaper=p.id==='paperless';
  mark(c,'airport/'+c.airports.indexOf(a)+'/'+p.id);
  return `<article class="id-feature wrap ${isPaper?'id-paper':'id-face'}">
    <p class="id-section-name">空港文化コラム　／　${h(p.column.title)}</p>
    ${isPaper?paperlessFeature(p):faceFeature(p)}
    <div class="id-bottom"><a href="${link(c,'airport',c.airportCodes[c.airports.indexOf(a)].toLowerCase())}">← ${h(a.title)}の探索へ</a><a href="#/sources">参考資料</a></div></article>`;
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-id-action]');
  if(!button) return;
  const article=button.closest('.id-feature');
  if(!article) return;
  const index=Number(button.dataset.choice);
  const type=button.dataset.idAction;
  const data=type==='field'?idFieldNotes:type==='scene'?idScenes:faceMoments;
  const choice=data[index];
  const panel=article.querySelector('#'+button.getAttribute('aria-controls'));
  if(!choice || !panel) return;
  for(const peer of button.parentElement.querySelectorAll('button')) peer.setAttribute('aria-pressed',String(peer===button));
  if(type==='field') {
    article.style.setProperty('--focus-x',choice.x+'%');
    article.style.setProperty('--focus-y',choice.y+'%');
    panel.innerHTML=idLens(choice);
  } else {
    panel.innerHTML=type==='scene'?idScene(choice):facePair(choice);
  }
});
