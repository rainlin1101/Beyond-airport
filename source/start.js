let lastSection='',sessionReady=false;
const menuToggle = document.querySelector('.menu-toggle');
const siteHeader = menuToggle.closest('.site-header');
function closeSiteMenu() { menuToggle.setAttribute('aria-expanded', 'false') }
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
});
siteHeader.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  if (link.hash === location.hash && menuToggle.getAttribute('aria-expanded') === 'true') {
    menuToggle.focus();
  }
  closeSiteMenu();
});
siteHeader.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeSiteMenu();
    menuToggle.focus();
  }
});
window.addEventListener('hashchange', closeSiteMenu);
window.matchMedia('(max-width: 820px), (orientation: portrait) and (max-width: 1032px)').addListener(closeSiteMenu);
function render(scroll=true){if(!sessionReady)return;const [page,cid,sec,id,sub]=route(),c=city();if(sec!=='table'){stopHandle();inKitchen=null}let html;
 const previous=activeHash,wasReturn=returnRequested;returnRequested=false;if(!scroll&&activeHash!==location.hash)saveScreen();const carrierCode=Object.keys(c.hierarchy?.airports||{}).find(k=>c.hierarchy.airports[k].carrier);if((page==='fleet'||page==='airline')&&carrierCode){location.replace(carrierPageLink(c,carrierCode,page==='fleet'&&c.aircraftPhotos?.some(x=>x.id===sec)?sec:''));return}const topic=page==='explore'&&sec==='overview'?'overview':page,group=({overview:'airport',airline:'airport',fleet:'airport',market:'table'})[topic];if(group&&!moduleTabs(c).some(([k])=>k===group))html=home(c);else if(topic==='overview'&&c.overview)html=overviewPage(c,page==='explore'?id:sec);else if(page==='blog'&&cid==='beijing')html=beijingBlog(sec);else if(page==='market'&&c.market)html=marketPage(c,sec);else if(page==='streets'||page==='explore'&&sec==='life'){location.replace(destinationHome(c));return}else if(['flight','boarding','arrival'].includes(page)&&!cities.some(x=>x.id===cid))html=home(c);else if(page==='boarding')html=boardingPage(c,sec);else if(page==='flight')html=flightPage(c,sec);else if(page==='arrival')html=welcomePage(c);else if(page==='explore'&&cities.some(x=>x.id===cid)){if(!moduleTabs(c).some(([k])=>k===(['carrier','compare'].includes(sec)?'airport':sec)))html=home(c);else if(sec==='airport')html=id?airports(c,id,sub):airportsLanding(c);else if(sec==='carrier')html=carrierView(c,id,sub);else if(sec==='compare')html=subnav(c,'airport')+`<section class="wrap">${compare(c)}</section>`;else if(sec==='city')html=cityView(c,id,sub);else if(sec==='table')html=kitchen(c,id);else html=airports(c)}
 else if(page==='passport')html=passport();else if(page==='sources')html=sources();else if(page==='studio')html=studioView();else html=home(c);
 main.innerHTML=html;decorateScreen(c,route());if(departingTo){const shouldFly=location.hash===departingTo;departingTo='';if(shouldFly&&main.querySelector('[data-takeoff]'))takeoff(c)}if(!previewing&&page==='explore'&&moduleTabs(c).some(([k])=>k===sec))write('last',location.hash);const k=[page,cid,sec].join('/');if(scroll&&(k!==lastSection||main.querySelector('.winter-story,.travel-folio,.id-feature,.sf-feature,.beijing-walk-detail')&&previous!==activeHash)){window.scrollTo(0,0);main.focus({preventScroll:true})}lastSection=k;if((wasReturn||restoreNative)&&previous!==activeHash&&screenMemory.has(activeHash))restoreScreen();else if(page==='lobby'&&cid&&previous!==activeHash){const heading=main.querySelector('.departure-desk h2');if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});heading.scrollIntoView({block:'center'})}}if(previous&&previous!==activeHash&&page==='explore'&&sec==='airport'&&sub&&previous.startsWith(link(c,'airport',id))&&!wasReturn&&!screenMemory.has(activeHash)&&matchMedia('(max-width: 760px), (orientation: portrait) and (max-width: 1032px)').matches){main.querySelector('.explore-grid .paper')?.scrollIntoView({block:'start'})}restoreNative=false;
}
let restoreNative=false;window.addEventListener('popstate',()=>{restoreNative=true});window.addEventListener('hashchange',()=>{saveScreen();render()});document.addEventListener('change',e=>{if(e.target.matches('[data-map-select]'))location.hash=e.target.value});
document.addEventListener('input',e=>{if(e.target.matches('[data-sauce]')&&inKitchen){inKitchen.g.sauce=Number(e.target.value);e.target.nextElementSibling.textContent=e.target.value+'%';cookingSave()}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=city();
 if(b.hasAttribute('data-photo')){const p=c.photos.find(x=>x.file===b.dataset.photo);if(!p)return;const d=document.querySelector('#gallery');d.querySelector('figure').innerHTML=img('photos/'+p.file,p.title)+`<figcaption>${h(p.title)}　${h(p.author)} · ${external(p.licenseUrl,p.license)}　${external(p.url,'原資料')}</figcaption>`;d.showModal();return}if(b.hasAttribute('data-close-gallery')){document.querySelector('#gallery').close();return}
 if(b.hasAttribute('data-season')){const id=route()[3]||c.city.points[0].id;location.hash=link(c,'city',id,b.dataset.season);return}
 if(b.hasAttribute('data-reader')){reader();return}if(b.hasAttribute('data-scene-new')||b.hasAttribute('data-edit')||b.hasAttribute('data-cancel')){editId=b.hasAttribute('data-cancel')?null:b.dataset.edit||'';studioDraft=null;render(false);return}
 if(b.dataset.delete&&confirm('この端末に追加した場面を削除しますか？')){if(setScenes(c,localScenes(c).filter(s=>s.id!==b.dataset.delete)))render(false);return}
 if(!inKitchen)return;const {r,g}=inKitchen;
 if(b.dataset.pick){pick(b.dataset.pick);return}if(b.dataset.find){const i=r.ingredients.find(i=>i.id===b.dataset.find);if(i){mark(c,'ingredient/'+i.id);document.querySelector('#ingredient-detail').innerHTML=`${img(c.experience.ingredients?.[i.id],i.name,'ingredient-art')}<h3>${h(i.name)}</h3><p>${h(i.origin)} · ${h(i.context)}</p>`}return}
 if(b.hasAttribute('data-motion')){const step=(c.experience.steps[r.id]||recipesUI[r.id])[g.step];if(step?.[2]?.length&&!g.picked.length){notify('先に材料や道具を選んでください。');return}advanceMotion((g.motion||0)+34);return}
 if(b.hasAttribute('data-game-next')){g.parts.push(...g.picked);g.picked=[];g.motion=0;g.step++;const earned=g.step===(c.experience.steps[r.id]||recipesUI[r.id]).length;if(earned)mark(c,'plate/'+r.id);cookRefresh();if(earned)cardPopup(c,r.id)}
 if(b.hasAttribute('data-game-reset')){Object.assign(g,{parts:[],picked:[],step:0,motion:0,sauce:50});cookRefresh()}
});openInternalSession().then(()=>{sessionReady=true;render()}).catch(()=>{main.textContent='社内セッションを確認できませんでした。社内ポータルから開き直してください。'});
