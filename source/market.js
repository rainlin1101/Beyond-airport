const marketRoute=(c,id='')=>'#/market/'+[c.id,id].filter(Boolean).map(encodeURIComponent).join('/');
function marketDish(id){
 const bowl=(fill,garnish='')=>`<path d="M25 70Q32 113 80 113T135 70" fill="#d4dcd4"/><ellipse cx="80" cy="70" rx="55" ry="19" fill="${fill}"/>${garnish}<path d="M45 94Q78 111 113 95" stroke="#47776c" fill="none"/>`;
 const ring=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.6}" stroke="#9a6033" stroke-width="9" fill="none"/><ellipse cx="${x}" cy="${y-1}" rx="${r}" ry="${r*.6}" stroke="#e2a94d" stroke-width="5" fill="none"/>`;
 const bread='<path d="M38 65q12-16 32-11l8 12-10 10-31-2ZM89 65l22-12 13 9-9 14-25 1Z" fill="#d8a76a"/>';
 const herb='<g stroke="#598352" stroke-width="4"><path d="m50 68 14-7m5 12 10-4m13-8 13 5m-17 7 8 3"/></g>';
 const ndl=Array.from({length:5},(_,i)=>`<path d="M40 ${64+i*3}q13-12 31-1t43-3" stroke="#e5c078" fill="none"/>`).join('');
 const shapes={
 breakfast:bowl('#e8ce9e')+ring(117,87,16)+bread,
 douzhi:bowl('#aaad85')+ring(115,89,21),
 madoufu:bowl('#a2a07b',herb+'<g fill="#858162"><ellipse cx="57" cy="62" rx="8" ry="3"/><ellipse cx="90" cy="68" rx="9" ry="3"/></g>'),
 chaogan:bowl('#96613b','<path d="M46 68l20-7 9 9-14 5Zm45-5 21-1-7 10-13-1Z" fill="#764b42"/>'),
 luzhu:bowl('#98653b',bread+herb),
 baodu:bowl('#e6ccaa',Array.from({length:7},(_,i)=>`<path d="M${39+i*11} 76q-5-9 4-15t8-7" fill="none" stroke="#ae8973" stroke-width="5"/>`).join('')),
 noodle:bowl('#f1ddb0',ndl+herb+'<ellipse cx="88" cy="66" rx="16" ry="6" fill="#6e4932"/>'),
 haw:'<path d="m55 113 49-88" stroke="#aa7841" stroke-width="4"/>'+[[69,87],[79,68],[91,48],[101,29]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="#b94737"/><path d="m${x-7} ${y-3} 3-4" stroke="white" opacity=".75"/>`).join(''),
 roll:[56,90].map((x,i)=>`<g transform="translate(${x},${81-i*14})"><path d="M-18-15l21-9 21 6v25l-22 12Z" fill="#d6b374"/><ellipse rx="18" ry="19" fill="#ede1ba"/><path d="M-11 10Q-18-10-1-12T11 8Q2 17-4 8T4-2" stroke="#974f49" stroke-width="3" fill="none"/></g>`).join(''),
 pot:bowl('#e6c98d')+'<path d="m66 76 7-46q6-4 13 0l9 46q-14 7-29 0Z" fill="#ac764b"/><ellipse cx="80" cy="31" rx="7" ry="3" fill="#694836"/>',
 sesame:bowl('#b68d5d','<path d="M47 69q17-14 45-5t-6 12q-28-1-12-8" stroke="#d4ad79" stroke-width="3" fill="none"/>')+'<path d="m92 68 39-42" stroke="#9f7557" stroke-width="5"/>',
 garlic:[61,97].map((x,i)=>`<g transform="translate(${x} ${83-9*i})"><path d="M-6-11l3-14h6l2 13q14 6 15 17t-23 12q-19-6-15-18Z" fill="#e2cda0"/><path d="M-5-8Q-13 7-6 15m10-24q9 15 3 23" fill="none" stroke="#b7a078"/></g>`).join(''),
 duck:'<ellipse cx="80" cy="81" rx="56" ry="23" fill="#eccc9b"/><path d="M46 79q14-20 40-10l-9 12-30 5Zm29 8q15-22 32-15l6 7-29 15Z" fill="#9e5432"/>'+herb,
 jiaozi:[48,80,109].map((x,i)=>`<g transform="translate(${x},${75+(i%2)*9})"><path d="M-18 9Q-13-14 0-14T18 9Q3 18-18 9Z" fill="#efe0bf"/><path d="M-13 3l4-8m2 3 4-7m3 5 4-4m0 4 5-2" fill="none" stroke="#bca584"/></g>`).join('')
 };
 return `<svg viewBox="0 0 160 130" role="img" aria-label="料理を描いたイラスト"><ellipse cx="81" cy="99" rx="61" ry="13" fill="#265246" opacity=".1"/><g stroke="#684f3d" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${shapes[id]||bowl('#dccd9f')}</g></svg>`;
}
function beijingSnackPage(c, id) {
 const {market} = c;
 const item = market.items.find(snack => snack.id === id) || market.items[0];
 const choices = market.items.map(snack => `<a href="${marketRoute(c,snack.id)}" ${snack === item ? 'aria-current="page"' : ''}>${h(snack.name)}</a>`).join('');
 const credit = item.photoUrl ? `<figcaption>${external(item.photoUrl,item.author)} · ${external(item.licenseUrl,item.license)} · トリミング</figcaption>` : '';
 return `${subnav(c,'table')}<section class="wrap beijing-sweets">
   <header><h1>${h(market.title)}</h1><nav aria-label="おやつを選ぶ">${choices}</nav></header>
   <article class="snack-plate">
    <figure>${img(item.image,item.alt || item.name)}${credit}</figure>
    <div class="snack-story"><p class="snack-reading">${h(item.reading || '')}</p><h2 lang="zh-CN">${h(item.name)}</h2>
      <h3>${h(item.heading)}</h3><p>${h(item.text)}</p><p>${h(item.detail)}</p>
    </div>
   </article>
   ${snackAnatomy(item.id)}
   <a class="beijing-blog-link" href="#/blog/beijing/food">作者の北京ブログへ ↗</a>
 </section>`;
}
function marketPage(c,id){
 if (c.id === 'beijing' && c.market.items.some(item => item.photoUrl)) return beijingSnackPage(c,id);
 const dishArt=x=>x.image?img(x.image,x.name):marketDish(x.id);const market=c.market,item=market.items.find(x=>x.id===id)||market.items[0];const groups=[...new Set(market.items.map(x=>x.stall))];const recipe=c.table.recipes.find(x=>x.id===item.id);
 return `${subnav(c,'table')}<section class="wrap market-view"><small>${h(c.en)} FOOD MARKET</small><h1>${h(market.title)}</h1><p>${h(market.intro||'朝の一杯から、冬の鍋まで。店先を選んで、お盆の上の一品を手に取ってみましょう。')}</p>${market.scene?img(market.scene.image,market.scene.alt,'market-interior'):''}<nav class="market-aisles" aria-label="食の場面">${groups.map(g=>`<a href="${marketRoute(c,market.items.find(x=>x.stall===g).id)}" ${g===item.stall?'aria-current="page"':''}>${h(g)}</a>`).join('')}</nav><div class="market-counter"><div class="market-tray" aria-label="${h(item.stall)}の品書き">${market.items.filter(x=>x.stall===item.stall).map(x=>`<a href="${marketRoute(c,x.id)}" ${x===item?'aria-current="true"':''}>${dishArt(x)}<b>${h(x.name)}</b></a>`).join('')}</div><article class="market-paper"><div class="market-hero">${dishArt(item)}</div><small>${h(item.stall)}</small><h2>${h(item.name)}</h2><h3>${h(item.heading)}</h3><p>${h(item.text)}</p><details><summary>${h(item.action)}</summary><p>${h(item.detail)}</p></details>${recipe?`<a class="primary" href="${link(c,'table',recipe.id)}">台所で作ってみる</a>`:''}<details class="ref"><summary>この一品の資料</summary>${item.source.map(k=>market.sources[k]).filter(Boolean).map(s=>`<p>${external(s.url,s.title)}　${h(s.checked)}</p>`).join('')}</details></article></div><a href="${link(c,'city',market.cityReturn?.id??'hutong')}">${h(market.cityReturn?.label||'器を置いて、胡同を歩く')}</a></section>`;
}
