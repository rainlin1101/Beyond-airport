/* Original counter-top illustrations. The existing kitchen supplies the step and gesture progress. */
function regionalVessel(scene, g) {
 const step = g.step;
 const picked = Array.isArray(g.picked) && g.picked.length > 0;
 const progress = Math.max(0, Math.min(1, Number(g.motion || 0) / 100));
 const drawings = {
  'milk-tea': [drawMilkTea, ['茶葉の缶と計量さじ', '茶葉を合わせる小皿', '湯を注ぐ金属のポット', '布袋を通って下のポットにたまる紅茶', '淡いミルクが紅茶に混ざるカップ']],
  'pineapple-bun': [drawPineappleBun, ['皿にのった焼きたての菠蘿包', '香ばしく割れたパンの表面', '横から切り込みが入る菠蘿包', '温かいパンに挟む厚切りのバター']],
  'har-gow': [drawHarGow, ['むきエビと刻んだあん', '円く伸ばした生地とエビあん', '縁にひだが増えていくエビ餃子', '竹のせいろに並ぶ蝦餃', 'ふたの下で蒸す蝦餃']]
 };
 const recipe = drawings[scene];
 if (!recipe) return '';
 const label = recipe[1][Math.min(step, recipe[1].length-1)];
 return `<svg class="vessel regional-vessel" viewBox="0 0 410 265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
 <defs>
  <linearGradient id="hk-counter" x2="0" y2="1"><stop stop-color="#eddfc9"/><stop offset="1" stop-color="#dcc9aa"/></linearGradient>
  <linearGradient id="hk-silver"><stop stop-color="#778e90"/><stop offset=".18" stop-color="#c6d5cd"/><stop offset=".42" stop-color="#f8f4df"/><stop offset=".69" stop-color="#91aaaa"/><stop offset=".88" stop-color="#c7c8b8"/><stop offset="1" stop-color="#647e81"/></linearGradient>
  <linearGradient id="hk-crust" x1=".15" y1="0" x2=".75" y2="1"><stop stop-color="#f9dd8e"/><stop offset=".47" stop-color="#e8af58"/><stop offset="1" stop-color="#bc773d"/></linearGradient>
  <linearGradient id="hk-bamboo" x2="0" y2="1"><stop stop-color="#e4b76e"/><stop offset=".43" stop-color="#ca9854"/><stop offset="1" stop-color="#a67546"/></linearGradient>
  <pattern id="hk-wall" width="41" height="30" patternUnits="userSpaceOnUse"><rect width="40" height="29" rx="2" fill="#c5d8ca"/><path d="M2 26V3H37" stroke="#e2e8d8" stroke-width="1.2" fill="none"/></pattern>
  <pattern id="hk-weave" width="12" height="12" patternUnits="userSpaceOnUse"><path d="m-3 3 15 15m-6-18 9 9" stroke="#865e3a" stroke-width="4"/><path d="m0 12 12-12" stroke="#efca88" stroke-width="4"/></pattern>
 </defs>
 <rect x="1" y="1" width="408" height="263" rx="12" fill="url(#hk-counter)"/>
 <path d="M1 13Q1 1 13 1h384q12 0 12 12v49H1Z" fill="url(#hk-wall)"/>
 <path d="M1 64H409" stroke="#a4b6a5" stroke-width="4"/><path d="M1 67H409" stroke="#f6ecd9" stroke-width="2"/>
 <g stroke-linecap="round" stroke-linejoin="round">${recipe[0](step,picked,progress,g)}</g></svg>`;
}
function hkTeaLeaves(x,y,scale,count=22) {
 return `<g transform="translate(${x} ${y}) scale(${scale})">${Array.from({length:count},(_,i)=>{
  const angle = i*2.39996, radius = 3.9*Math.sqrt(i), px = Math.cos(angle)*radius, py = Math.sin(angle)*radius*.53;
  return `<path d="M${px} ${py}q2-4 6-3" fill="none" stroke="${['#513a2b','#694735','#795336'][i%3]}" stroke-width="${2+i%2}" transform="rotate(${i*39%160-80} ${px} ${py})"/>`;
 }).join('')}</g>`;
}
function hkTin(x,y,color,scale=1) {
 return `<g transform="translate(${x} ${y}) scale(${scale})" stroke="#566866" stroke-width="1.6"><path d="M-30-18v48c0 12 60 12 60 0v-48" fill="url(#hk-silver)"/><path d="M-29-2q28 13 58 0v24q-28 13-58 0Z" fill="${color}"/><ellipse cy="-18" rx="30" ry="10" fill="#dadaca"/><ellipse cy="-18" rx="25" ry="7" fill="#574331"/>${hkTeaLeaves(0,-18,.77,16)}<path d="M-25 28q25 9 50 0" fill="none" stroke="#d7d5bf"/></g>`;
}
function hkPot(x,y,scale=1,tilt=0) {
 return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${scale})" stroke="#4f6b6c" stroke-width="2.4">
 <path d="M-35-29q-27-12-28 6c-2 19 13 32 25 34" fill="none" stroke="#526969" stroke-width="8"/>
 <path d="M28-13q17-1 32-28l13 1q-6 33-44 55" fill="url(#hk-silver)"/>
 <path d="M-30-45q-4 11-9 19l-5 51q-1 13 43 15t42-14l-6-55q-5-9-10-16Z" fill="url(#hk-silver)"/>
 <ellipse cy="-45" rx="29" ry="7" fill="#c2cec5"/><path d="M-26-45q1-13 26-13t25 13Z" fill="url(#hk-silver)"/>
 <ellipse cy="-60" rx="7" ry="4" fill="#4a5956"/><path d="M-35 25q27 16 65 4" stroke="#8fa39f" fill="none"/><path d="M-24-24l-5 44" stroke="#e9e8d4" stroke-width="3"/></g>`;
}
function hkFilterJug(x,y,level) {
 return `<g transform="translate(${x} ${y})" stroke="#536966" stroke-width="2"><path d="M34 3q29-9 23 10t-23 20" fill="none" stroke-width="6"/>
 <path d="M-37-2q6 31 9 49c4 10 47 10 52 0l10-50" fill="url(#hk-silver)"/><ellipse cy="-2" rx="37" ry="10" fill="#50483b"/>
 <path d="M-31-29Q-26 0-15 11q11 6 22 0 14-12 22-40Z" fill="${level>.25?'#b18155':'#c7a780'}" stroke="#795f49"/>
 <path d="M-20-25q5 23 11 31m9-30-1 29m19-29L9 1" stroke="#906b4d" fill="none"/>
 <ellipse cy="-29" rx="35" ry="8" fill="#cec4a6"/><ellipse cy="-29" rx="29" ry="5" fill="${level>0?'#704025':'#ac845b'}"/>
 <path d="M25-33l42-13" stroke="#58665f" stroke-width="5"/><path d="M-19 48q15 5 32 0" fill="none" stroke="#d6d7c6"/></g>`;
}
function hkSteam(x,y,n=3) {
 return `<g transform="translate(${x} ${y})" stroke="#fff8df" stroke-width="3" opacity=".82" fill="none">${Array.from({length:n},(_,i)=>`<path d="M${i*16} 0q-6-9 1-17t0-16"/>`).join('')}</g>`;
}
function drawMilkTea(step,picked,motion,g) {
 const shadow='<ellipse cx="212" cy="223" rx="147" ry="13" fill="#716a50" opacity=".15"/>';
 if(step===0 || step===1){
  const second=step===1, tint=String(g.picked?.[0]||'').includes('細')?'#a15a40':'#406f69';
  return shadow+hkTin(75,129,'#688d81',.85)+hkTin(138,111,'#aa6650',.69)+`<ellipse cx="241" cy="185" rx="87" ry="32" fill="#e4e4ce" stroke="#728982" stroke-width="2.4"/><ellipse cx="241" cy="180" rx="76" ry="24" fill="#faf0cf" stroke="#a3ada0"/>
   ${hkTeaLeaves(220,178,1.65,second||picked?43:13)}${second?hkTeaLeaves(255,182,1.12,picked?36:17):''}
   <g transform="translate(${picked?264:290} ${picked?147:126}) rotate(-24)"><path d="M-7 2Q20-3 66-1l2 5q-45 4-70 5" stroke="#5f7774" fill="url(#hk-silver)"/><ellipse cx="-8" cy="5" rx="16" ry="8" stroke="#627670" fill="url(#hk-silver)"/>${hkTeaLeaves(-9,4,.6,13)}</g>
   <path d="M53 192q20 11 40 0l1 7q-23 12-43-1Z" fill="${tint}"/><ellipse cx="73" cy="192" rx="24" ry="6" fill="url(#hk-silver)" stroke="#7c8c80"/>`;
 }
 if(step===2||step===3){
  const pull=step===3, tilt=pull?17+motion*16:(picked?27:5);
  const x=pull?113:120, y=pull?123-motion*37:137;
  const rad=tilt*Math.PI/180, tipX=x+.95*(71*Math.cos(rad)+40*Math.sin(rad)), tipY=y+.95*(71*Math.sin(rad)-40*Math.cos(rad));
  return shadow+hkFilterJug(266,170,pull?motion:(picked?0.7:0))+hkPot(x,y,.95,tilt)+
   ((picked||motion>0)?`<path d="M${tipX.toFixed(1)} ${tipY.toFixed(1)}Q225 ${tipY.toFixed(1)} 266 139" fill="none" stroke="${pull?'#894928':'#c5dfd9'}" stroke-width="${pull?4+motion*3:5}"/><path d="M256 140q10-4 20 0" stroke="#d5aa71" fill="none" stroke-width="2"/>`:'')+hkSteam(270,115,2);
 }
 const milk=picked||step>4;
 return shadow+`<ellipse cx="222" cy="209" rx="94" ry="20" fill="#f6efdb" stroke="#73928b" stroke-width="2"/><ellipse cx="220" cy="207" rx="70" ry="12" fill="#e3dfcb"/>
  <path d="M266 139q41-11 34 13t-37 23" fill="none" stroke="#718d83" stroke-width="12"/><path d="M267 137q39-8 27 15-9 16-30 18" fill="none" stroke="#f0e8d0" stroke-width="7"/>
  <path d="M158 127q8 72 45 75h27q36-10 45-75" fill="#f5efd9" stroke="#688780" stroke-width="2.5"/><path d="M167 157q54 22 99 0m-93 12q43 19 86 1" fill="none" stroke="#47827a" stroke-width="3"/>
  <ellipse cx="216" cy="127" rx="59" ry="17" fill="#faf1d4" stroke="#788d80" stroke-width="2"/><ellipse cx="216" cy="127" rx="53" ry="12" fill="${milk?'#bd8557':'#643b28'}"/>
  ${milk?'<path d="M185 127q20-9 46-2t-3 7q-21 2-24-2" fill="none" stroke="#e3b27d" stroke-width="3"/>':''}
  <g transform="translate(115 91) rotate(29)" stroke="#557670" stroke-width="2"><path d="M-26-15l49-1 6 44q-22 10-52 1Z" fill="#e9e7d3"/><path d="M-25-13q27 4 57-6l-10 15" fill="#e4e4ce"/><path d="M-20 10h40" stroke="#72998c" stroke-width="9"/></g>
  ${milk?'<path d="M150 88q18 0 29 35" stroke="#f4e7be" stroke-width="4" fill="none"/>':''}${hkSteam(227,99,2)}`;
}
function drawPineappleBun(step,picked,motion) {
 const close=step===1&&picked, cut=step>=2, butter=step>=3&&picked;
 const lift=step>=3?(butter?22:14):Math.round(motion*9);
 const knifeX= 362-motion*108;
 return `<ellipse cx="204" cy="221" rx="155" ry="15" fill="#867752" opacity=".16"/><path d="M43 177l81-34 70 62-77 34Z" fill="#d2876b"/><path d="m63 176 55 47m-39-54 56 46m-46-59 61 51m-58 11 68-28m-87 13 68-29" stroke="#e9c7a5" fill="none" stroke-width="3"/>
 <g transform="translate(204 151) scale(${close?1.2:1})"><ellipse cy="49" rx="128" ry="35" fill="#e4e3d1" stroke="#769182" stroke-width="2.2"/><ellipse cy="45" rx="109" ry="24" fill="#fff2d6" stroke="#a3b39a"/>
 <path d="M-87 1q-1 47 78 52 83 4 103-47Q70 25-87 1Z" fill="#b87d48" stroke="#9d673b" stroke-width="2"/><path d="M-85 12q52 27 174 1" stroke="#d9a56b" stroke-width="4" fill="none"/>
 ${cut?'<ellipse cy="9" rx="89" ry="29" fill="#eed4a0" stroke="#b58a55" stroke-width="2"/><g fill="#cfa876"><circle cx="-50" cy="13" r="2"/><circle cx="-31" cy="21" r="2"/><circle cx="34" cy="11" r="3"/><circle cx="52" cy="18" r="1.5"/></g>':''}
 ${butter?'<path d="m-59 2 68-18 54 18-69 22Z" fill="#f8df92" stroke="#d2ab62" stroke-width="2"/><path d="m-59 2 53 22v9l-54-22Z" fill="#e7bf63"/><path d="m-6 24 69-22-1 10-68 21Z" fill="#eecf80"/>':''}
 <g transform="translate(0 ${-lift})"><defs><clipPath id="hk-bun-cap"><path d="M-89 4q-4-40 39-66 50-30 104-2 35 18 41 62-10 31-96 32Q-67 29-89 4Z"/></clipPath></defs>
 <path d="M-89 4q-4-40 39-66 50-30 104-2 35 18 41 62-10 31-96 32Q-67 29-89 4Z" fill="url(#hk-crust)" stroke="#a87540" stroke-width="2.5"/>
 <g clip-path="url(#hk-bun-cap)" fill="none" stroke-linecap="round">
 ${[-101,-71,-42,-12,18,50,80].map((x,i)=>`<path d="M${x} -75q${18+i} 38 53 88l17 21" stroke="#b27c43" stroke-width="4"/><path d="M${x+3} -73q${17+i} 38 52 85" stroke="#f3ce80" stroke-width="2"/>`).join('')}
 ${[-65,-32,0,33,66,99,132].map((x,i)=>`<path d="M${x} -76q-18 38 -${61+i} 77l-29 24" stroke="#bd8748" stroke-width="3"/>`).join('')}
 <path d="M-72-29q27-40 75-39" stroke="#f7df9e" stroke-width="4"/></g></g></g>
 ${step===2?`<g transform="translate(${knifeX} 161) rotate(-8)"><path d="M-102-4q27 17 89 12l13-10-71-1Z" fill="url(#hk-silver)" stroke="#77867e" stroke-width="1.6"/><rect x="-8" y="-6" width="52" height="13" rx="6" fill="#80583a"/><circle cx="0" r="2" fill="#c7b58c"/></g>`:''}
 ${step===3&&!butter?'<path d="m315 174 28-10 28 10-30 10Z" fill="#f8dd91"/><path d="m315 174 26 10 30-10v9l-30 10-26-11Z" fill="#e7c16b"/>':''}
 ${step===0?hkSteam(195,71,2):''}`;
}
function hkPrawn(x,y,scale=1) {
 return `<g transform="translate(${x} ${y}) scale(${scale})" stroke="#ab7560" stroke-width="1.8"><path d="M-22 2q-6-20 16-24 22-2 28 15 7 25-16 28-13 2-23-10 14 5 21-3 4-7-4-12-10-4-16 6Z" fill="#e99e82"/><path d="m-18 2-13-7 5 11-7 4 17 1" fill="#e7a68d"/><path d="m-12-16 7 8M0-19l4 11m7-9-1 10m7-1-5 7m6 5-8 2" stroke="#f7c9a6" fill="none"/></g>`;
}
function hkDumpling(x,y,scale=1,pleats=7) {
 return `<g transform="translate(${x} ${y}) scale(${scale})"><ellipse cy="20" rx="39" ry="8" fill="#685e4f" opacity=".13"/>
 <path d="M-40 7q4-25 32-30 22-5 38 10L42 9q-18 20-48 14Q-32 22-40 7Z" fill="#e5ddd0" stroke="#9b9c8a" stroke-width="2"/>
 <path d="M-25 9q-1-15 18-20 23-7 36 14-9 15-31 14Z" fill="#eab397" opacity=".78"/>
 <path d="M-38 7q14-13 20-26 13 6 25-6 11 9 18 9 5 11 13 20" fill="#f5ecda" opacity=".87"/>
 ${Array.from({length:pleats},(_,i)=>{const px=-31+i*9,py=-10-Math.sin((i+.5)*Math.PI/7)*10;return `<path d="M${px} ${py}q-4 12 -1 19" fill="none" stroke="#aaa899" stroke-width="1.8"/>`}).join('')}
 <path d="M-32 11q23 14 52 6" fill="none" stroke="#fff8e9" stroke-width="3"/></g>`;
}
function hkBasket(lid) {
 const lattice=lid?'<ellipse cy="-13" rx="82" ry="29" fill="url(#hk-weave)"/><path d="M-20-17q19-23 39-1l-6 4q-14-14-26 0Z" fill="#a57645"/>':'<ellipse cy="-10" rx="83" ry="29" fill="#caa36c"/><ellipse cy="-8" rx="75" ry="23" fill="#e8d7b5"/>';
 return `<path d="M-95-12v40q9 30 94 34t96-33v-41" fill="url(#hk-bamboo)" stroke="#8c693e" stroke-width="2.4"/><path d="M-94 9q22 43 108 35t80-36m-187 16q21 35 116 27 50-3 69-21" fill="none" stroke="#996b3c" stroke-width="2"/><ellipse cy="-13" rx="95" ry="35" fill="#d6af71" stroke="#876640" stroke-width="2.4"/>${lattice}<g fill="none" stroke="#f0cf8f" stroke-width="3"><path d="m-67 22 2 17m5-15 1 18m110-20-1 15m5-16-1 15"/></g>`;
}
function drawHarGow(step,picked,motion) {
 const shadow='<ellipse cx="209" cy="220" rx="131" ry="14" fill="#776d50" opacity=".16"/>';
 if(step===0)return shadow+`<ellipse cx="135" cy="151" rx="80" ry="31" fill="#f5ebd2" stroke="#8a9f92" stroke-width="2"/>${hkPrawn(114,143,.86)}${hkPrawn(146,156,.71)}${hkPrawn(158,133,.62)}
 <path d="M213 149q5 61 58 64t67-65" fill="#b9cec1" stroke="#607c72" stroke-width="2.2"/><ellipse cx="276" cy="147" rx="63" ry="23" fill="#e5dfc9" stroke="#748e81" stroke-width="2"/>${[0,1,2,3,4,5].map(i=>`<ellipse cx="${248+(i%3)*21}" cy="${144+Math.floor(i/3)*9}" rx="${picked?13:9}" ry="7" fill="${i%2?'#e9ac92':'#d7957c'}"/>`).join('')}<path d="m292 143 43-72" stroke="#966d49" stroke-width="6"/>`;
 if(step===1||step===2)return shadow+`<ellipse cx="202" cy="186" rx="135" ry="43" fill="#bd976a" stroke="#a07c56" stroke-width="2"/><ellipse cx="201" cy="181" rx="134" ry="41" fill="#dfc6a1"/>
 ${step===1||motion<.15?`<ellipse cx="201" cy="170" rx="${picked?82:68}" ry="30" fill="#f9ecd8" stroke="#b9ac8d" stroke-width="2"/>${hkPrawn(200,156,.99)}`:hkDumpling(202,161,1.86,Math.max(1,Math.ceil(motion*7)))}
 ${step===1?'<g transform="translate(153 101) rotate(-12)" stroke="#ad8051" stroke-width="2"><rect x="-56" y="-7" width="139" height="15" rx="7" fill="#c99e6c"/><rect x="-40" y="-12" width="104" height="24" rx="7" fill="#dcb786"/></g>':''}`;
 const seated=step>3||picked, steaming=step===4, lidProgress=steaming?(picked?motion:0):0;
 return shadow+`<g transform="translate(205 161)">${hkBasket(false)}${hkDumpling(-39,-8,.65)}${hkDumpling(23,-18,.58)}${hkDumpling(seated?24:85,seated?3:-45,.67)}</g>
 ${steaming?`<g transform="translate(${180+25*lidProgress} ${68+77*lidProgress}) scale(1 .62)">${hkBasket(true)}</g>`:''}
 ${steaming&&picked?hkSteam(235,101,Math.max(1,Math.ceil(motion*4))):''}`;
}
