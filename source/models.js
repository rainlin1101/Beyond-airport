// Object drawings share a 100 × 84 miniature plinth. A pair expresses a relationship.
const miniatureObjects={
tag:'<path fill="#d3af6a" d="M17 32l13-17h51v49H30L17 51z"/><circle cx="27" cy="40" r="3" fill="#fff5d9"/><path d="M24 40Q0 34 15 24Q24 22 28 28" fill="none"/><path d="M41 49h27m-26 4h13" /><text x="41" y="37">PEK</text>',
ticket:'<path d="M8 20h82v41H8z" fill="#fff5df"/><path d="M9 20h80v10H9z" fill="#586f89"/><path d="M65 30v30" stroke-dasharray="2 2"/><text x="13" y="49">PEK</text><path d="M72 38v13m3-13v13m4-13v13m2-13v13"/>',
compass:'<circle cx="50" cy="41" r="29" fill="#efd09a"/><circle cx="50" cy="41" r="23" fill="#fffae2"/><path d="M50 18l7 27-16 16z" fill="#b55840"/><path d="M50 18l-1 25-8 18z" fill="#f9d398"/><text x="66" y="20">N</text>',
terminal:'<path d="M9 34l39-11 42 10-40 10z" fill="#83a7a9"/><path d="M9 34l41 9v22L9 54z" fill="#d1ddcf"/><path d="M50 43l40-10v22L50 65z" fill="#8eaaa5"/><path d="M16 41l27 6m-26-2 26 6m14-5 26-7m-26 11 26-7" stroke="#477185"/>',
satellite:'<path d="M8 43l24-8 25 8-23 9z" fill="#d4b77d"/><path d="M8 43v12l26 10 23-9V43l-23 9z" fill="#aabcae"/><path d="M55 42l22-8 6 4-25 10z" fill="#a9b3a4"/><path d="M75 30l9-3 13 4v10l-12 3-10-4z" fill="#75999b"/>',
levels:'<path d="M8 52l36-12 45 11-37 14z" fill="#8aafa9"/><path d="M18 49V27m62 23V29M49 61V39" stroke-width="3"/><path d="M8 28l36-12 45 11-37 14z" fill="#e7c68b"/><path d="M15 30l35 10 34-12" fill="none"/>',
runway:'<path d="M15 62l48-48 22 5-48 48z" fill="#637b7b"/><path d="M27 62l47-45" stroke="#fff4cb" stroke-dasharray="6 3"/><path d="M22 58l6 1m-4-4 6 1m40-36 6 1m-9 2 6 1" stroke="#fff4cb"/>',
plane:'<path d="M10 41l29-8 19-22 9-2-7 21 24-6q11-1 11 4t-10 8l-26 9 3 20-6 2-16-17-18 5-12-4 12-6z" fill="#f6eed9"/><path d="M13 43l15-4 5 4-15 5z" fill="#b65947"/>',
triple:'<g fill="#607c7c"><path d="M6 59l41-43 6 2-40 43zM29 63l41-44 6 2-40 43zM52 67l41-44 6 2-40 43z"/></g><g stroke="#e7dcb8" stroke-dasharray="3 3"><path d="M11 58l38-39M34 61l38-39M57 65l37-40"/></g>',
cross:'<g fill="#68827f"><path d="M6 55l38-40 6 2-37 41zM26 60l38-40 6 2-37 41zM47 65l38-40 6 2-37 41zM8 32l66 14-4 6-66-15z"/></g>',
roof:'<path d="M8 48Q33 20 52 32T92 22L85 41Q62 50 44 43T8 53z" fill="#c6744e"/><path d="M12 49Q33 31 50 37t35-5" stroke="#edc976" fill="none"/><path d="M19 51v10m24-16v13m24-11v11m15-15v9" stroke="#829896" stroke-width="3"/>',
train:'<path d="M8 32l49-12 31 9-48 15z" fill="#a9c3bb"/><path d="M8 32l32 12v17L8 48z" fill="#e0d8b6"/><path d="M40 44l48-15v18L40 62z" fill="#778f96"/><path d="M13 37l20 7v6l-20-7zM47 45l34-11v6L47 51z" fill="#254f68"/><path d="M6 56l31 12 57-18M3 61l32 12 60-19" fill="none"/>',
garden:'<path d="M6 59q14-18 29-6t39-2q18 1 18 9-28 14-67 5z" fill="#8db9b5"/><path d="M29 54V32m29 24V32" stroke="#a15c40" stroke-width="4"/><path d="M16 33q16 1 27-16 8 11 30 14-25 12-57 2z" fill="#81957e"/><path d="M24 54l19-4 21 4-21 6z" fill="#c09c6b"/>',
sign:'<path d="M40 68V21m30 44V17" stroke-width="4"/><path d="M14 25l71-10v27L14 52z" fill="#365769"/><path d="M24 37l13-2m-4-5 6 5-6 7m11-12 25-4m-25 11 18-3" stroke="#f5e3ae"/>',
fork:'<path d="M15 65l22-20 4-17m-3 17 30-3 15-15" fill="none" stroke="#b37544" stroke-width="5"/><g fill="#eac48a"><circle cx="15" cy="65" r="6"/><circle cx="42" cy="24" r="6"/><circle cx="84" cy="24" r="6"/></g>',
metro:'<path d="M9 55l20-14 20 3 20-23 21 2" fill="none" stroke="#4e838a" stroke-width="6"/><g fill="#fff3d5"><circle cx="10" cy="55" r="4"/><circle cx="29" cy="41" r="4"/><circle cx="49" cy="44" r="4"/><circle cx="69" cy="21" r="4"/><circle cx="89" cy="23" r="4"/></g>',
globe:'<circle cx="50" cy="40" r="30" fill="#acc9bc"/><ellipse cx="50" cy="40" rx="15" ry="30" fill="none"/><path d="M21 39h57M26 24q22 12 49 0M27 55q21-10 45 0M19 56Q40 8 82 23" fill="none"/><circle cx="72" cy="23" r="3" fill="#b15744"/>',
screen:'<rect x="11" y="15" width="78" height="46" rx="4" fill="#344f5c"/><path d="M20 25h21m9 0h18m8 0h4M20 36h12m6 0h22m7 0h12M20 47h19m8 0h19m6 0h8" stroke="#efd591" stroke-dasharray="3 2"/><path d="M27 62v7m44-7v7" stroke-width="4"/>',
phone:'<rect x="31" y="8" width="37" height="65" rx="6" fill="#406172"/><rect x="35" y="16" width="29" height="45" rx="2" fill="#dce6cc"/><path d="M40 25h18m-18 8h13m-13 9 5 4 11-11" fill="none"/><circle cx="50" cy="66" r="2" fill="#eee3be"/>',
desk:'<path d="M10 43l52-10 30 8-54 14z" fill="#e3bf8b"/><path d="M10 43v15l28 10 54-14V41L38 55z" fill="#82a5a6"/><path d="M44 39v-8m-10-4l24-5v13l-24 5z" fill="#395967"/><text x="61" y="53">i</text>',
snow:'<path d="M6 52l65-19 21 7-65 22z" fill="#c4d5c9"/><path d="M19 35l31-7 10-13 7-2-2 12 17-4 4 3-23 10-1 11-6 2-9-9-17 4z" fill="#ebf0df"/><g fill="#fff"><circle cx="23" cy="13" r="2"/><circle cx="43" cy="17" r="2"/><circle cx="78" cy="12" r="2"/><circle cx="12" cy="30" r="2"/></g>',
storm:'<path d="M11 43q-6-14 10-17 7-21 24-9 12-11 22 2 23-3 22 16 6 8-10 12H17z" fill="#809ba2"/><path d="M50 40l-11 16h9l-4 14 21-22H54l5-8z" fill="#e6be64"/><path d="M22 52l-5 11m15-9-4 9m45-12-4 10" stroke="#6f98ab"/>',
bags:'<path d="M16 39l19-5 14 5v25l-18 4-15-5z" fill="#c68b69"/><rect x="51" y="20" width="28" height="40" rx="4" fill="#97b4a4"/><path d="M59 19V10h11v9m-46 17v-6l11-3v7m25-6v24m10-27v24" fill="none"/><g fill="#4c655f"><circle cx="24" cy="66" r="3"/><circle cx="57" cy="63" r="3"/><circle cx="74" cy="63" r="3"/></g>',
star:'<path d="M45 36L30 12l7-3 15 22 8-25 7 1-7 25 22-14 5 6-23 17 28-3 1 8-34 4-10 22-8-2 7-24-28 12-4-7z" fill="#c7a777"/><circle cx="53" cy="40" r="9" fill="#e9d9ae"/>',
drawing:'<path d="M7 58l26-39 59 7-24 40z" fill="#f4ecd4"/><path d="M22 53l14-20 32 3-11 19z" fill="none" stroke="#839c98"/><path d="M49 57l25-41 4 3-25 40-5 3z" fill="#cc9561"/>',
court:'<path d="M7 46l39-17 46 17-42 20z" fill="#cfb88b"/><path d="M13 43l31-14 8 4-32 15zM54 34l31 11-8 4-31-10zM24 49l8-4 24 10-8 4z" fill="#889b8c"/><path d="M41 47l9-4 12 4-10 5z" fill="#a4b994"/>',
lamp:'<path d="M9 33q40-25 81-10v10Q49 19 9 45z" fill="#b9bfaa"/><path d="M23 31q23-9 42-9l-8 7-36 10z" fill="#fffce0"/><path d="M32 39l-9 21 37-11 6-17z" fill="#f3d994" stroke="none"/>',
pillar:'<path d="M8 20q32-12 83-3l-4 8q-24-4-38-1-18 7-12 32l-8 5Q17 42 30 25l-22 1z" fill="#d3cbb1"/><path d="M32 56q-6-35 27-37" fill="none" stroke="#9b9279"/>',
chip:'<rect x="32" y="21" width="34" height="35" rx="3" fill="#cba96d"/><path d="M40 28h19v20H40z" fill="#7e9587"/><path d="M25 27h7m-7 8h7m-7 9h7m33-17h7m-7 9h7m-7 9h7M40 13v8m10-8v8m9-8v8m-18 34v7m10-7v7m8-7v7"/>',
bearing:'<path d="M17 25l32-11 38 11-37 11z" fill="#c3c7b5"/><path d="M26 30v24l24 9 27-9V30" fill="#899c92"/><path d="M24 34l26 10 28-10m-54 7 26 10 28-10m-54 7 26 10 28-10" fill="none"/><path d="M15 57l35 13 36-13" fill="none" stroke-width="4"/>',
mountain:'<path d="M5 59l27-40 15 17L60 12l35 47-39 12z" fill="#8ba893"/><path d="M32 19l9 27-11-3-13 10zM60 12l-2 36 10-9 19 15z" fill="#b9c8a4"/>',
wall:'<path d="M4 61l29-24 22 9 35-29 5 10-37 31-23-10-26 23z" fill="#ac9c79"/><path d="M28 41V27h14v12m33-13V13h14v12" fill="#c7b890"/><path d="M29 26v-4h4v4h4v-4h5v4m33-14V9h4v3h4V9h6v4"/>',
furnace:'<path d="M18 59l10-14 4-21h25l4 19 11 15-24 9z" fill="#ae8067"/><path d="M34 24V13h20v11m1 5 12 4V17h8v30L62 43" fill="#9d9e85"/><path d="M26 48l29 7m-22-21 23 4" fill="none"/>',
gate:'<path d="M15 54l34 9 37-12v-9L48 51 15 43z" fill="#bd8066"/><path d="M28 44V31l20 6 22-7v13L48 51z" fill="#be8260"/><path d="M14 32q23-3 35-17 15 14 36 13-21 13-38 14z" fill="#9f996b"/><path d="M38 58v-6q6-8 11 1v8" fill="#5a5c50"/>',
rings:'<g transform="translate(50 42) rotate(-10) scale(1 .7)" fill="none" stroke-width="4"><rect x="-39" y="-35" width="78" height="70" rx="11" stroke="#aa9272"/><rect x="-28" y="-24" width="56" height="48" rx="8" stroke="#748d85"/><rect x="-17" y="-13" width="34" height="26" rx="5" stroke="#b36d50"/></g>',
flat:'<path d="M6 45l37-17 49 15-41 19z" fill="#bfbc93"/><path d="M21 45l33-12m-22 16 32-13m-22 17 34-13M23 37l46 14" stroke="#8caa86"/>',
tower:'<path d="M21 58V25l14-7 12 4v40l-12 4z" fill="#a4bcc0"/><path d="M51 54V14l15-6 14 4v45l-15 5z" fill="#7d9fa5"/><path d="M27 31l9-5m-9 14 9-5m19-11 10-4m-10 13 10-4m-10 13 10-4" stroke="#e1e8d6"/>',
cart:'<path d="M16 39l52-8 15 7-52 10z" fill="#d9bc88"/><path d="M16 39v14l16 8 49-10V38l-49 10z" fill="#84a598"/><path d="M22 37V23m49 9V18M13 23l51-9 19 6-54 9z" fill="#d0946e"/><circle cx="33" cy="64" r="5" fill="#61746c"/><circle cx="70" cy="57" r="5" fill="#61746c"/>',
factory:'<path d="M9 54V31l19 3V22l19 5V16l33 10v27l-36 13z" fill="#b9987c"/><path d="M13 40l9 3v7l-9-3zm17 5 9 3v7l-9-3zm20-7 17-6v8l-17 6z" fill="#69898f"/>',
gallery:'<path d="M14 53V17l62 11v34z" fill="#f0dfc2"/><path d="M26 45V27l33 6v18z" fill="#79989b"/><path d="M30 41l7-6 5 8 7-5 7 9z" fill="#ce9875"/>',
film:'<path d="M14 31l64-11 5 35-64 11z" fill="#456574"/><path d="M12 25l62-17 3 9-62 17z" fill="#ece3c7"/><path d="M23 22l7 7m9-11 7 7m9-11 7 7" stroke-width="4"/><path d="M29 48l28-5m-27 11 19-3" stroke="#e8cf9a"/>',
railfast:'<path d="M4 56q6-13 22-17l51-17 16 5v14L28 62z" fill="#e7e9d9"/><path d="M15 49l14-8 9-2-7 8z" fill="#526f7d"/><path d="M35 48l52-17m-58 24 60-20" stroke="#b96a55"/><path d="M11 64l79-26" fill="none"/>',
calendar:'<rect x="20" y="17" width="58" height="46" rx="4" fill="#ecd4a8"/><path d="M21 18h56v13H21z" fill="#b86a53"/><path d="M31 12v11m33-11v11m-35 20h7m8 0h7m8 0h7m-37 9h7m8 0h7"/>',
tea:'<path d="M13 37q0 26 27 26t24-27z" fill="#c0c4a3"/><ellipse cx="38" cy="37" rx="25" ry="7" fill="#b8a574"/><path d="M67 31q2-16 10-16 4 10-10 16zm2 8q8-13 18-10-1 10-18 10z" fill="#88a18b"/>',
map:'<path d="M6 26l25-9 27 8 26-7 7 38-26 8-26-8-24 8z" fill="#e5d2ab"/><path d="M31 17l8 39m19-31 7 39" fill="none"/><path d="M16 47q12-14 22-8t18 0 22-6" fill="none" stroke="#8caaa4" stroke-width="3"/>'
};
const miniThemes={
pek:{
code:['tag','昔の表記','ticket','今の荷札','Pekingの頭の三文字が、今も荷物と飛ぶ。'],
location:['compass','北東を向く','map','市内から見る','街を中心に置くと、首都空港は北東側。'],
t1:['terminal','旧T1','satellite','連絡通路','同じ建物でも、隣のターミナルとの関係が変わる。'],
t2:['levels','フロア','desk','出発の窓口','見送る人と迎える人は、違う高さから建物に入る。'],
runway:['runway','開港のころ','triple','拡張後','一本だった滑走路が、並行する三本に。'],
olympic:['calendar','2008年2月','terminal','T3開業','夏の大会に先立って新しい玄関が開いた。'],
roof:['roof','屋根の曲線','lamp','光と色','歩きながら、頭上の色の移り変わりにも目を向けたい。'],
apm:['train','シャトル','bags','荷物との再会','T3EからT3Cへ。空港の中を列車で移動する。'],
gardens:['garden','庭の屋根','court','庭を囲む空間','国際線の出発エリアで、庭の違いを眺めてみよう。'],
departs:['desk','T3Cのカウンター','sign','T3Eの搭乗口','出発の手続きをする場所と、飛行機に乗る場所。'],
transfer:['fork','乗り継ぎの分岐','train','ターミナル内移動','次の便の行き先で、人の流れも分かれる。'],
cityrail:['metro','五つの駅','train','空港と街を結ぶ','三元橋、東直門、北新橋。街に入ると駅に地名が並ぶ。'],
hub:['fork','各地から北京へ','globe','北京から海外へ','二つの便をつなぐと、街から行ける場所が増える。'],
network:['screen','搭乗口の表示','globe','路線網','出発表示の一行一行が、別の街へ続いている。'],
smart:['phone','手のひらの案内','tag','荷物を預ける','スマートフォンのサービスと空港の設備がつながる。'],
welcome:['desk','到着ロビー','phone','通信の相談','旅の最初に欲しい情報は、人によって違う。'],
weather:['snow','冬の霜','storm','夏の雷雨','季節が違えば、空が飛行機に出す宿題も変わる。'],
spring:['bags','帰省の荷物','screen','出発便の列','同じ便でも、家族に会う人も、旅を始める人もいる。']
},pkx:{
location:['map','首都圏を広げる','compass','南を向く','北京の中心から南へ目を移すと、もう一つの空の玄関がある。'],
new:['terminal','北東の玄関','star','南の新空港','市街地を挟む二つの空港から、旅を始められる。'],
team:['drawing','基本構想','star','建物の形','設計図から建物へ。複数のチームが設計をつないだ。'],
court:['court','中庭の発想','pillar','中央の大空間','囲むことと、つなぐこと。中庭の考え方を大きな空間へ。'],
piers:['star','中心と指廊','plane','搭乗口の外','枝を伸ばすと、飛行機が並ぶ建物の縁が長くなる。'],
walk:['sign','中央部から','star','指廊の先へ','約600mは、中央部の保安検査後から遠い側の搭乗口までの設計値。'],
light:['lamp','天窓','sign','歩く方向','頭上の光も、次に進む方向の手がかりになる。'],
floors:['levels','上下の層','bags','到着の流れ','同じ建物の中でも、高さを変えれば人の流れを分けられる。'],
yards:['garden','指廊の先の庭','tea','茶を主題にした庭','待ち時間に出会う五つの庭には、それぞれ主題がある。'],
runways:['triple','三本の向き','cross','四本を重ねる','開港時は三縦一横。四本すべてが同じ向きではない。'],
rail:['metro','大興機場線','railfast','京雄都市間鉄道','同じ空港駅から、市内交通と都市間鉄道を選べる。'],
caoqiao:['desk','草橋の受付','bags','空港へ向かう荷物','対象便では、街なかで荷物の旅が始まる。'],
tianjin:['railfast','天津西駅','ticket','搭乗の手続き','別の都市の駅にも、大興空港の入口がある。'],
flights:['screen','出発便から探す','fork','各社の路線','航空会社の名前だけでなく、便と空港の組み合わせを見る。'],
roof:['roof','屋根の面','pillar','C字形の柱','曲面をたどると、大きな屋根を支える柱に行き着く。'],
border:['map','行政区域','star','一つの空港','敷地を横切るのは、北京と河北の境界。'],
'bag-tag':['tag','手荷物タグ','chip','内部のチップ','小さなチップが、読み取り地点を通った荷物を見分ける。'],
structure:['railfast','地下の列車','bearing','建物を支える層','地震の揺れに備え、建物を支える部分にも仕掛けがある。']
},city:{
wall:['mountain','北西の尾根','wall','尾根をたどる壁','壁の形を決めたのは、平らな紙の上の直線ではなく山の起伏。'],
terrain:['mountain','西と北の山地','flat','南東の平野','一つの市の中で、山道と広い平野が隣り合う。'],
shougang:['furnace','製鉄の記憶','factory','今も残る建物','休日に人が集まる場所に、鉄を造っていた頃の輪郭が残る。'],
axis:['gate','門の並び','map','南北の軸','北の鐘楼・鼓楼から、南の永定門まで。'],
hutong:['gate','路地から見える門','court','門の内側','路地の奥に、建物が囲む小さな空がある。'],
palace:['gate','南北の門','court','門の先の庭','故宮の門をくぐっても、街の南北の軸は続く。'],
rings:['wall','かつての城壁','rings','環状道路','二環路の一部をたどると、かつての城壁の形に重なる。'],
guomao:['tower','国貿の街並み','cart','朝食の売り場','高層ビルに向かう朝の人波に、朝食を買う数分がある。'],
art:['factory','工場の外形','gallery','展示の空間','798では、工場だった場所で作品に出会える。'],
usb:['film','映画の世界','map','東の通州へ','歴史地区から視線を東に移すと、北京のもう一つの遊び場がある。'],
gate:['gate','永定門','compass','北を向く','門から北を向くと、旧市街を貫く一本の軸が伸びる。'],
south:['railfast','北京南駅','plane','空港','同じ街への旅でも、最初に向かう場所は一つとは限らない。'],
chunyun:['calendar','春節を挟む期間','bags','移動する人々','春運は一日ではなく、帰省や旅行が重なる期間全体を表す。'],
'beijing-sky':['tower','街の上空','storm','飛行機の行く先','目の前の空と、これから飛ぶ先の空とで天気は違う。']
}};
function miniVignette(key,label,x,secondary){
return '<g class="mini-object mini-object-'+(secondary?'b':'a')+'" transform="translate('+x+' 4)"><g class="mini-drawing"><ellipse cx="50" cy="68" rx="40" ry="6" fill="#6b7e71" opacity=".14"/><g stroke="#405d5d" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65">'+miniatureObjects[key]+'</g></g><text class="mini-caption" x="50" y="86" text-anchor="middle">'+h(label)+'</text></g>';
}
function pointModel(c,p,code){
const model=miniThemes[code]?.[p.id];if(!model)return inlineArt(c,p,code);
const [left,first,right,second,note]=model;
return '<figure class="mini-world" data-mini-state="all"><svg viewBox="0 0 236 100" role="img" aria-label="'+h(first+'と'+second+'の関係を示す模式図')+'"><path d="M0 79Q55 65 112 77T236 72V100H0Z" fill="#c7d9c8" opacity=".35"/><path d="M24 73q44-7 90 1t93-2" stroke="#88a59b" stroke-dasharray="2 3" fill="none"/>'+miniVignette(left,first,9,false)+miniVignette(right,second,125,true)+'</svg>'+eggButton(c,p.id)+'<figcaption><span>仕組みをのぞく · 模式図</span><div class="mini-controls">'+[['all','全体'],['a',first],['b',second]].map(([state,t])=>'<button type="button" data-mini-focus="'+state+'" aria-pressed="'+(state==='all')+'">'+h(t)+'</button>').join('')+'</div><p>'+h(note)+'</p></figcaption></figure>';
}
document.addEventListener('click',event=>{
const button=event.target.closest('[data-mini-focus]');if(!button)return;
const world=button.closest('.mini-world');world.dataset.miniState=button.dataset.miniFocus;
world.querySelectorAll('[data-mini-focus]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
});
