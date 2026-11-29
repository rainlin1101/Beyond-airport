// Featured films are configured per airport. The scene and its sources travel with the city.
function airportFilmLink(c, airport) {
  if (!airport.featuredFilm) return '';
  const point = airport.points.find(p => p.id === airport.featuredFilm);
  const film = point?.discovery;
  if (!film) return '';
  const code = c.airportCodes[c.airports.indexOf(airport)].toLowerCase();
  return `<a class="winter-feature" href="${link(c,'airport',code,point.id)}">${img(film.poster,'')}<span><small>${h(airport.title)} ／ 冬のエプロン</small><strong>${h(point.label)}</strong><span>▶　除氷の実写映像を見る　／　30秒</span></span></a>`;
}

function wingInspection() {
  return `<section class="wing-inspect"><h3>薄い霜が消えると、翼はどう見える？</h3><p>つまみを動かして、同じ翼面を見比べてみよう。</p>
    <div class="wing-window" style="--cleared:45%">
      ${img('winter/wing-metal.svg','機体表面の継ぎ目とリベットが見える翼の拡大模式図')}
      <div class="wing-frost">${img('winter/wing-frost.svg','')}</div>
      <span class="wing-split"></span><b class="bare-label">除氷後</b><b class="frost-label">霜の付いた翼</b>
    </div>
    <label>翼面を比較 <input type="range" min="0" max="100" value="45" data-wing-reveal aria-label="除氷後の翼面を表示する割合" aria-valuetext="除氷後の翼面 45%"></label>
    <small>翼面の拡大模式図。境目は見比べるためのものです。</small></section>`;
}

function airportFilmPage(c, airport, point) {
  const film = point.discovery;
  mark(c, 'airport/' + c.airports.indexOf(airport) + '/' + point.id);
  return `${subnav(c,'airport')}<section class="wrap winter-story"><header class="winter-heading"><small>${h(airport.title)} ／ 冬のエプロン</small><h1>${h(point.heading)}</h1><p>${h(point.text)}</p></header>
    <figure class="winter-screen"><video controls playsinline preload="metadata" poster="${assets[film.poster]}" aria-label="客室から見る翼の除氷作業。音声なし" src="${assets[film.file]}"></video>
    <figcaption><b>客室の窓から見る除氷</b><span>実写・フランクフルト空港 ／ 約30秒・音声なし</span></figcaption></figure>
    <div class="winter-chapters" aria-label="映像の見どころ">${film.chapters.map(ch => `<button type="button" data-film-time="${Number(ch.time)}"><small>${h(ch.clock)}</small>${h(ch.label)}</button>`).join('')}</div>
    <p class="winter-caption" data-film-caption>${h(film.chapters[0].note)}</p>
    <div class="winter-notes">${wingInspection()}<aside><small>北京首都国際空港の記録</small><h3>初雪の朝、55機の翼へ。</h3><p>${h(point.detail)}</p><details><summary>除氷と防氷、何が違う？</summary><p>翼に付いた霜や雪、氷を取り除くのが「除氷」。きれいになった翼に、しばらく霜や雪が付きにくくするのが「防氷」です。</p></details>
    ${refs(c,point.source)}<details><summary>実写映像の撮影・利用条件</summary><p>Olga Ernst 撮影（2026年1月20日）。原作から3場面を抜粋し、無音化・縮小。表紙は同じ映像の静止画です。映像と静止画は ${external(film.license,'CC BY-SA 4.0')} で公開しています。 ${external(film.original,'原作を見る')}</p></details></aside></div></section>`;
}

function updateFilmCaption(video) {
  const airport = city().airports.find(a => a.featuredFilm === route()[4]);
  const chapters = airport?.points.find(p => p.id === airport.featuredFilm)?.discovery.chapters;
  if (!chapters) return;
  const active = chapters.filter(ch => ch.time <= video.currentTime + 0.03).pop() || chapters[0];
  const section = video.closest('.winter-story');
  const caption = section.querySelector('[data-film-caption]');
  if (caption.textContent !== active.note) caption.textContent = active.note;
  section.querySelectorAll('[data-film-time]').forEach(btn => btn.setAttribute('aria-pressed', String(Number(btn.dataset.filmTime) === active.time)));
}
document.addEventListener('click', event => {
  const btn = event.target.closest('[data-film-time]');
  if (!btn) return;
  const video = btn.closest('.winter-story').querySelector('video');
  video.currentTime = Number(btn.dataset.filmTime);
  updateFilmCaption(video);
  video.play().catch(() => {});
});
['timeupdate','loadedmetadata','seeked'].forEach(name => document.addEventListener(name, event => {
  if (event.target.matches?.('.winter-screen video')) updateFilmCaption(event.target);
}, true));
document.addEventListener('input', event => {
  const slider = event.target;
  if (!slider.matches('[data-wing-reveal]')) return;
  slider.closest('.wing-inspect').querySelector('.wing-window').style.setProperty('--cleared', slider.value + '%');
  slider.setAttribute('aria-valuetext', '除氷後の翼面 ' + slider.value + '%');
});
