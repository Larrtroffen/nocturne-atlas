'use strict';

const element = id => document.getElementById(id);
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const pad = value => String(value).padStart(2, '0');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const artists = [
  {name:'いよわ', alias:'iyowa 胃弱', cover:1},
  {name:'かいりきベア', alias:'kairiki bear 怪力熊', cover:25},
  {name:'LonePi', alias:'ロンピー', cover:23},
  {name:'Sohbana', alias:'そうばな 中村真綿 花隈千冬', cover:53}
];
const aliases = {
  'ロジカ':'logica 逻辑', 'ゲンチアナ':'gentiana 龙胆', 'ヘブンズバグ':'heavens bug 天国',
  'レミングミング':'旅鼠狂热 lemming', 'アンヘル':'天使 angel', 'ダウンタイマー':'down timer',
  'たぶん終わり':'大概结束了', 'ローラー':'roller', 'マイナスレッテル':'消极标签',
  'レミングミング（kemu Remix）':'旅鼠狂热 lemming flower かいりきベア×kemu',
  '人生マタタビ':'人生木天蓼 ちくわ 竹轮', 'ネロイズム':'尼禄主义 neroism 鳴花ミコト',
  'クリエイトがある':'创意少女 create-girl create girl 初音ミク', 'わすれモノ':'遗忘之物 初音ミク',
  '水死体にもどらないで':'别变回溺水死亡的尸体 初音ミク flower',
  'くろうばあないと':'苜蓿骑士 clover knight 初音ミク flower 歌愛ユキ gumi',
  'つるみ私書箱':'好友邮政信箱 pistol epistle', 'きゅうくらりん':'心跳不止 kyu-kurarin kyu kurarin 可不',
  'ラストジャーニー':'last journey 最后的旅程 初音ミク flower', 'ヘヴンリーユー':'天堂般的你 heavenly you りむる',
  'ピース':'peace 音街ウナ 音街鳗 完整版'
};
const dimensions = {
  '01':[5106,3312], '03':[5179,3344], '05':[5175,3344], '06':[5184,3344], '08':[5179,3344],
  '09':[5184,3337], '11':[5179,3344], '12':[5179,3344], '13':[5184,3334], '23':[5184,3344],
  '25':[5184,3344], '29':[5179,3344], '46':[5175,3344], '47':[5167,3344], '48':[5179,3344],
  '49':[5179,3344], '50':[5184,3337], '51':[5179,3344], '55':[5167,3344], '56':[5184,3344],
  '57':[5175,3344], '58':[5179,3344], '59':[5184,3344], '60':[5179,3344], '61':[5167,3344], '62':[5167,3344],
  '56R':[5184,3344], '57R':[5175,3344], '63':[5184,3344], '64':[5179,3344], '66':[5179,3344],
  '67':[5184,3344], '68':[5179,3344]
};
const formats = ['wide','mac','original'];
function paths(code) {
  const files = Object.fromEntries(formats.map(size=>[size,`images/${size}/${code}.webp`]));
  return {code,...files,preview:`previews/${code}.webp`,
    sizes:{wide:[5120,2880],mac:[3456,2234],original:dimensions[code] || [5184,3342]}};
}
function downloadName(work,version,size) {
  return `${artistName(work.artist)} - ${trackName(work.song)} - ${version.code} ${work.title} - ${version.sizes[size].join('x')}.webp`;
}
const pairs = [
  ['レミングミング（kemu Remix）',1,'折叠路口','天台信号'],
  ['人生マタタビ',1,'掌心落星','行星小憩'],
  ['ネロイズム',1,'月牙步道','悬空游园'],
  ['クリエイトがある',0,'纸上放飞','屏中潮汐'],
  ['わすれモノ',0,'无人谢幕','蔓上留声'],
  ['水死体にもどらないで',0,'涨潮的房间','追光相框'],
  ['くろうばあないと',0,'叶下微光','四叶投影'],
  ['つるみ私書箱',3,'分拣室的风','信纸航线'],
  ['きゅうくらりん',0,'再睡五分钟','迟到的月亮'],
  ['ラストジャーニー',0,'荧海送行','春日夜车'],
  ['ヘヴンリーユー',2,'烛火灯塔','雨夜甜点店'],
  ['ピース',0,'暮色近道','月海拼图']
];
const pairArtists = new Map(pairs.map(([song,artist]) => [song,artists[artist]]));
const repriseRevisions = [44,46,54,56,57,59];
const works = [
  'ヘブンズバグ-星轨与萤', 'ヘブンズバグ-露珠来客', 'ヘブンズバグ-纸船剧场', 'たぶん終わり-未寄出的信',
  'ゲンチアナ-等雨', 'あだぽしゃ-冰湖灯火', 'SLIP-潮汐乐园', 'パジャミィ-洗衣机里的宇宙',
  'パジャミィ-鲸游书房', '地球の裏-打烊之后', 'ゲンチアナ-池月', 'ゲンチアナ-枫岸',
  'ヘブンズバグ-天缝', 'ヘブンズバグ-逆沙', 'ヘブンズバグ-夏夜出逃', 'たぶん終わり-翼心',
  'ゲンチアナ-廊间流萤', 'あだぽしゃ-初雪', 'SLIP-退潮的誓言', 'パジャミィ-散场以后',
  'パジャミィ-星屑被单', '地球の裏-候铃', 'ゲンチアナ-雨停以后', 'ゲンチアナ-保健室',
  'ロジカ-沉水书库', 'レミングミング-末班广播', 'ダウンタイマー-花时计', 'アンヘル-逆鸟居',
  'ココロナンセンス-温室纸牌', 'アンハッピーバースデイ-无人接听', 'マイナスレッテル-无名沙漏',
  'バラバラココロ-瓷心潮汐', 'テレストテレス-日落天仪', 'ローラー-月下底片',
  'ロジカ-退潮教室', 'ロジカ-舷窗纸鱼', 'ロジカ-折叠暮空', 'ロジカ-深海末班车',
  ...pairs.flatMap(([song,,...titles]) => titles.map(title => `${song}-${title}`)),
  'ピース-水母来信', 'ピース-桥上初雪', 'わすれモノ-掌心的橘灯', 'わすれモノ-书页回旋',
  'レミングミング（kemu Remix）-疾行列车', 'レミングミング（kemu Remix）-钟楼鸦影'
].map((item,index) => {
  const number = index + 1;
  const reprise = repriseRevisions.includes(number) || number >= 63;
  const revised = number === 25 || number === 28 || repriseRevisions.includes(number);
  const code = pad(number) + (revised ? 'R' : '');
  const [song,title] = item.split('-');
  const artist = pairArtists.get(song) || artists[song === 'ゲンチアナ' ? 2 : number > 24 ? 1 : 0];
  const earlier = revised ? paths(pad(number)) : null;
  const batch = reprise ? '双生夜景-返场' : number >= 39 ? '双生夜景-十二曲' : revised || number >= 35 ? '水线回声' : number > 24 ? '夜想十景' : '夜曲24景-线条优化版';
  const keywords = [code, song, ...trackNames[song], title, ...artworkNames[title], artist.name, artist.alias, aliases[song], batch].join(' ').toLowerCase().normalize('NFKC');
  return {number, get title(){ return artworkName(title); }, song, artist, earlier, keywords, reprise, ...paths(code)};
});
const byNumber = number => works[number-1];
const trackGroups = artists.flatMap(artist => {
  const songs = new Map();
  for (const work of works) {
    if (work.artist !== artist) continue;
    if (!songs.has(work.song)) songs.set(work.song,[]);
    songs.get(work.song).push(work);
  }
  return [...songs.values()].sort((first,second) => first[0].song.localeCompare(second[0].song,'ja'));
});
const seriesWorks = trackGroups.flat();
const albums = {
  reprise:{items:works.filter(work => work.reprise), covers:[63,65,67,44,56,59]},
  pairs:{items:works.filter(work => work.number >= 39 && work.number <= 62), covers:[61,39,53,59,47,49]}
};
const order = [63,64,65,66,67,68,44,46,54,56,57,59,61,62,39,40,49,50,53,41,42,47,48,60,55,43,51,52,45,58,
  1,25,23,9,37,11,35,28,6,13,19,38,5,36,16,8,14,33,12,22,30,18,2,26,17,7,31,21,15,24,3,32,10,27,4,34,20,29].map(byNumber);
const featured = [63,65,61,39,53,47,7,25,23,1,28,11].map(byNumber);
const focalPoints = [[43,77],[58,80],[48,75],[5,67],[36,66],[36,77],[48,76],[10,62],[48,46],[50,61],[15,62],[45,67]];
const empty = element('empty');
const hero = element('hero');
const viewer = element('viewer');
const finder = element('finder');
const downloads = element('downloads');
const grid = element('grid');
const tracks = element('tracks');
const sort = element('sort');
const canvas = element('canvas');
const input = finder.querySelector('input');
const toast = element('toast');
let view, chosenArtist, chosenAlbum, collection, slideTimer, heroTimer, idleTimer, toastTimer;
let seriesScroll = 0;
let heroIndex = 0;
let heroRequest = 0;
let frameRequest = 0;
let currentSize = 'wide';
let current, edition, queue;
let autoplay = false;
let isPlaying = false;

function loadSetting(key, fallback) {
  try { return JSON.parse(localStorage.getItem(`nocturne-atlas.${key}`)) ?? fallback; }
  catch { return fallback; }
}
function storeSetting(key, value) {
  try { localStorage.setItem(`nocturne-atlas.${key}`,JSON.stringify(value)); }
  catch { notify(text('storage')); }
}
const saved = new Set(loadSetting('saved',[]));
function notify(message) {
  clearTimeout(toastTimer);
  (viewer.open ? viewer : document.body).append(toast);
  toast.textContent = message;
  toast.classList.add('visible');
  toastTimer = setTimeout(() => toast.classList.remove('visible'),1850);
}
function setLabel(button, label) {
  button.title = label;
  button.setAttribute('aria-label',label);
}
function bindHeart(button,work) {
  const active = saved.has(work.number);
  button.dataset.number = work.number;
  button.setAttribute('aria-pressed',String(active));
  setLabel(button,text(active ? 'unsave' : 'save',work.title));
  button.onclick = () => {
    if (active) saved.delete(work.number);
    else saved.add(work.number);
    storeSetting('saved',[...saved]);
    for (const heart of document.querySelectorAll(`.heart[data-number="${work.number}"]`)) bindHeart(heart,work);
    if (view === 'saved') renderLibrary();
  };
}
function setPlaying(button, playing) {
  button.innerHTML = icon(playing ? 'pause' : 'play');
  button.setAttribute('aria-pressed',String(playing));
  setLabel(button,text((playing ? 'pause' : 'play') + (button.id==='auto' ? 'Hero' : 'Slides')));
}
function scheduleHero() {
  clearTimeout(heroTimer);
  const running = autoplay && !hero.hidden && !document.hidden && !document.querySelector('dialog[open]');
  hero.classList.remove('playing');
  if (!running) return;
  void hero.offsetWidth;
  hero.classList.add('playing');
  heroTimer = setTimeout(() => changeFeature(heroIndex+1),9000);
}
function updateFeature() {
  const work = featured[heroIndex];
  document.querySelector('#headline h1').textContent = work.title;
  element('author').textContent = artistName(work.artist);
  element('song').textContent = trackName(work.song);
  element('song').title = work.song;
  element('position').textContent = pad(heroIndex+1);
  element('total').textContent = pad(featured.length);
  bindHeart(element('save-feature'),work);
  Array.from(element('timeline').children).forEach((marker,index) => {
    setLabel(marker,featured[index].title);
    if (index === heroIndex) marker.setAttribute('aria-current','true');
    else marker.removeAttribute('aria-current');
  });
  scheduleHero();
}
async function changeFeature(index) {
  const request = ++heroRequest;
  const next = (index+featured.length) % featured.length;
  const work = featured[next];
  const still = new Image();
  still.alt = '';
  still.style.setProperty('--level',`${focalPoints[next][0]}%`);
  still.style.setProperty('--mobile',`${focalPoints[next][1]}%`);
  still.src = `previews/cover-${work.code}.webp`;
  try { await still.decode(); } catch { still.src = work.preview; }
  if (request !== heroRequest) return;
  const stills = element('stills');
  const previous = stills.lastElementChild;
  stills.replaceChildren(previous,still);
  void still.offsetWidth;
  still.classList.add('on');
  setTimeout(() => previous.remove(),950);
  heroIndex = next;
  updateFeature();
  if (!reduced.matches) element('headline').animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:500,easing:'ease-out'});
}
featured.forEach((work,index) => {
  const marker = document.createElement('button');
  marker.onclick = () => changeFeature(index);
  element('timeline').append(marker);
});
element('hero-back').onclick = () => changeFeature(heroIndex-1);
element('hero-next').onclick = () => changeFeature(heroIndex+1);
element('auto').onclick = () => {
  autoplay = !autoplay;
  setPlaying(element('auto'),autoplay);
  scheduleHero();
};
element('inspect').onclick = () => openViewer(featured[heroIndex],featured);
hero.onclick = event => { if (event.target === hero) element('inspect').click(); };
element('get-feature').onclick = () => chooseFile(featured[heroIndex]);

function setLayout(large) {
  grid.classList.toggle('large',large);
  element('large').setAttribute('aria-pressed',String(large));
  element('compact').setAttribute('aria-pressed',String(!large));
}
for (const layout of ['large','compact']) {
  element(layout).onclick = () => {
    setLayout(layout === 'large');
    storeSetting('large',layout === 'large');
  };
}
function makeEntry(work,index) {
  const entry = document.createElement('article');
  entry.className = 'entry';
  entry.style.setProperty('--delay',`${Math.min(index,7)*28}ms`);
  entry.innerHTML = `<button class="entry-main"><span class="frame"><img src="${work.preview}" loading="lazy" decoding="async" alt="">${icon('expand')}</span>
    <span class="entry-meta"><strong>${work.title}</strong><span class="code">${work.code}</span></span>
    <span class="byline" title="${work.song}">${artistName(work.artist)}　·　${trackName(work.song)}</span></button>
    <button class="icon heart">${icon('heart')}</button>`;
  entry.querySelector('.entry-main').onclick = () => openViewer(work,collection);
  bindHeart(entry.querySelector('.heart'),work);
  return entry;
}
function renderLibrary(selectedSong = tracks.value) {
  const available = view === 'series' ? chosenAlbum?.items || seriesWorks : order.filter(work => view !== 'saved' || saved.has(work.number));
  const countFor = artist => available.filter(work => !artist || work.artist === artist).length;
  if (!countFor(chosenArtist)) chosenArtist = null;
  const filters = element('filters');
  filters.replaceChildren();
  if (view === 'series') {
    const back = document.createElement('button');
    back.textContent = text('back');
    back.onclick = () => { location.hash = 'series'; };
    filters.append(back);
  } else {
    for (const artist of [null,...artists]) {
      const count = countFor(artist);
      if (!count && artist) continue;
      const button = document.createElement('button');
      button.innerHTML = `${artist ? artistName(artist) : text(view === 'saved' ? 'allSaved' : 'all')}<sup>${count}</sup>`;
      button.setAttribute('aria-pressed',String(artist === chosenArtist));
      button.onclick = () => {
        chosenArtist = artist;
        tracks.value = '';
        renderLibrary();
        filters.querySelector('[aria-pressed=true]').focus({preventScroll:true});
      };
      filters.append(button);
    }
  }
  const scope = available.filter(work => !chosenArtist || work.artist === chosenArtist);
  const songs = [...new Set(scope.map(work => work.song))];
  tracks.replaceChildren(new Option(text('allTracks'),''), ...songs.map(song => new Option(trackName(song),song)));
  if (songs.includes(selectedSong)) tracks.value = selectedSong;
  if (view === 'series' && chosenArtist) element('section-title').textContent = tracks.value ? trackName(tracks.value) : artistName(chosenArtist);
  element('track-filter').hidden = songs.length < 2;
  for (const control of [sort,tracks]) control.parentElement.querySelector('span').textContent = control.selectedOptions[0].textContent;
  collection = scope.filter(work => !tracks.value || work.song === tracks.value);
  if (sort.value === 'number') collection.sort((first,second) => first.number-second.number);
  if (sort.value === 'recent') collection.sort((first,second) => Number(second.reprise)-Number(first.reprise) || second.number-first.number);
  grid.replaceChildren(...collection.map(makeEntry));
  empty.hidden = collection.length > 0;
  document.querySelector('.options').hidden = !available.length;
  element('summary').textContent = text('wallpapers',collection.length);
}
sort.onchange = () => renderLibrary();
tracks.onchange = () => {
  if (view !== 'series' || !chosenArtist) return renderLibrary();
  const track = works.find(work => work.artist === chosenArtist && work.song === tracks.value);
  location.hash = `series/${artists.indexOf(chosenArtist)+1}` + (track ? `/${track.number}` : '');
};
function selectionLink(href,title,subtitle,items,covers = items.slice(0,6)) {
  const link = document.createElement('a');
  link.href = href;
  link.innerHTML = `<span><strong>${title}</strong><small>${subtitle}<span class="work-count">${text('images',items.length)}</span></small></span>
    <span class="strip">${covers.map(work=>`<img alt="" loading="lazy" src="${work.preview}">`).join('')}</span>${icon('next')}`;
  return link;
}
function renderArtists() {
  element('artists').replaceChildren(...artists.map((artist,index) => {
    const subset = works.filter(work => work.artist === artist);
    const link = document.createElement('a');
    link.href = `#series/${index+1}`;
    link.className = 'artist';
    link.innerHTML = `<span class="frame"><img alt="" src="${byNumber(artist.cover).preview}"></span><span class="artist-info">
      <strong>${artistName(artist)}</strong><small>${text('tracks',new Set(subset.map(work=>work.song)).size)}　/　${text('wallpapers',subset.length)}</small>${icon('next')}</span>`;
    return link;
  }));
  element('track-count').textContent = `${text('tracks',trackGroups.length)}　/　${text('images',works.length)}`;
  element('editions').replaceChildren(...trackGroups.map(items => {
    const {artist,song,number} = items[0];
    const link = selectionLink(`#series/${artists.indexOf(artist)+1}/${number}`,trackName(song),artistName(artist),items);
    if (trackName(song) !== song) {
      const original = document.createElement('span');
      original.className = 'original-song';
      original.lang = 'ja';
      original.textContent = song;
      link.querySelector('strong').append(original);
    }
    return link;
  }));
  element('batches').replaceChildren(...Object.entries(albums).map(([key,album]) => {
    const count = new Set(album.items.map(work => work.song)).size;
    return selectionLink(`#series/${key}`,text(key),text('tracks',count),album.items,album.covers.map(byNumber));
  }));
  element('summary').textContent = [text('artists',artists.length),text('tracks',trackGroups.length),text('wallpapers',works.length)].join(' · ');
}
function route(preserve = false) {
  if (view === 'series' && !chosenArtist && !chosenAlbum) seriesScroll = window.scrollY;
  const [page,series,sample] = location.hash.slice(1).split('/');
  view = ['series','saved'].includes(page) ? page : 'gallery';
  chosenAlbum = view === 'series' && Object.hasOwn(albums,series) ? albums[series] : null;
  if (!preserve) chosenArtist = view === 'series' ? artists[Number(series)-1] || null : null;
  const artistIndex = view === 'series' && !chosenArtist && !chosenAlbum;
  for (const link of document.querySelectorAll('nav a')) {
    if (link.dataset.view === view) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  hero.hidden = view !== 'gallery';
  element('section-head').hidden = !hero.hidden;
  element('section-kicker').innerHTML = `${icon('spark')} ${text(view === 'saved' ? 'saved' : 'series')} <span></span>`;
  element('section-title').textContent = chosenAlbum ? text(series) : text(view === 'saved' ? 'favorites' : 'artistSeries');
  element('library').hidden = artistIndex;
  element('series-index').hidden = !artistIndex;
  document.querySelector('.toolbar').classList.toggle('track-row',view === 'series');
  if (artistIndex) {
    grid.replaceChildren();
    renderArtists();
  }
  else {
    const track = byNumber(Number(sample));
    renderLibrary(preserve ? tracks.value : chosenArtist && track?.artist === chosenArtist ? track.song : '');
  }
  scheduleHero();
  if (!preserve) window.scrollTo(0,artistIndex ? seriesScroll : 0);
}
window.addEventListener('hashchange',()=>route());
document.querySelector('.brand').onclick = () => { if (view === 'gallery') route(); };
element('top').onclick = () => window.scrollTo({top:0,behavior:reduced.matches ? 'instant' : 'smooth'});

function searchWorks() {
  const words = input.value.toLowerCase().normalize('NFKC').trim().split(/\s+/);
  const matches = order.filter(work => words.every(word => work.keywords.includes(word)));
  const results = element('results');
  results.replaceChildren(...matches.map(work => {
    const result = document.createElement('button');
    result.innerHTML = `<img loading="lazy" src="${work.preview}" alt=""><span>${work.title}<small>${artistName(work.artist)} · ${trackName(work.song)}</small></span><span class="code">${work.code}</span>`;
    result.onclick = () => { finder.close(); openViewer(work,matches); };
    return result;
  }));
  if (!matches.length) results.innerHTML = `<p>${text('noResults')}</p>`;
  results.scrollTop = 0;
}
input.oninput = searchWorks;
input.onkeydown = event => {
  if (event.key === 'Enter' && !event.isComposing) element('results').querySelector('button')?.click();
};
element('find').onclick = () => {
  input.value = '';
  searchWorks();
  finder.showModal();
  input.focus();
  scheduleHero();
};
function chooseFile(work) {
  element('formats').replaceChildren(...formats.map(key => {
    const link = document.createElement('a');
    link.href = work[key];
    link.download = downloadName(work,work,key);
    link.innerHTML = `<span>${text(key)}<small>WebP　${work.sizes[key].join(' × ')}</small></span>${icon('download')}`;
    link.onclick = () => setTimeout(() => downloads.close(),100);
    return link;
  }));
  downloads.showModal();
  scheduleHero();
}
for (const dialog of [finder,downloads]) {
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  };
  dialog.onclose = () => {
    scheduleHero();
    if (viewer.open) reveal();
  };
}
for (const button of document.querySelectorAll('[data-close]')) button.onclick = () => button.closest('dialog').close();

function scheduleViewer() {
  clearTimeout(slideTimer);
  if (isPlaying && !document.hidden && viewer.open) slideTimer = setTimeout(() => step(1),8000);
}
function setSlideshow(value) {
  isPlaying = value;
  setPlaying(element('slideshow'),value);
  scheduleViewer();
}
function reveal() {
  viewer.classList.remove('idle');
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    if (viewer.open && !downloads.open && !viewer.querySelector('button:hover,a:hover')) viewer.classList.add('idle');
  },2600);
}
function zoom(event) {
  if (viewer.classList.contains('idle')) { reveal(); return; }
  const image = element('picture');
  if (image.dataset.ready !== 'true') return;
  const scale = Math.min(canvas.clientWidth/image.naturalWidth,canvas.clientHeight/image.naturalHeight);
  if (scale >= 1) return;
  setSlideshow(false);
  if (canvas.classList.toggle('zoom')) {
    canvas.scrollLeft = (event.clientX - canvas.clientWidth/2)/scale + image.naturalWidth/2 - canvas.clientWidth/2;
    canvas.scrollTop = (event.clientY - canvas.clientHeight/2)/scale + image.naturalHeight/2 - canvas.clientHeight/2;
  }
  reveal();
}
async function showFrame(work, oldVersion = false) {
  const request = ++frameRequest;
  current = work;
  edition = oldVersion ? work.earlier : work;
  canvas.classList.remove('zoom');
  element('error').hidden = true;
  element('view-count').textContent = `${pad(queue.indexOf(current)+1)} / ${pad(queue.length)}`;
  element('view-title').textContent = work.title + (oldVersion ? ` · ${text('earlier')}` : '');
  element('view-song').textContent = `${artistName(work.artist)}　·　${trackName(work.song)}`;
  element('compare').hidden = !work.earlier;
  element('compare').textContent = text(oldVersion ? 'compareNew' : 'compareOld');
  element('resolution').textContent = edition.sizes[currentSize].join(' × ');
  element('open-file').href = edition[currentSize];
  element('open-file').download = downloadName(work,edition,currentSize);
  bindHeart(element('save-view'),work);
  for (const button of document.querySelectorAll('[data-size]')) button.setAttribute('aria-pressed',String(button.dataset.size === currentSize));
  for (const id of ['previous','next-picture','slideshow']) element(id).hidden = queue.length === 1;
  const picture = element('picture');
  picture.dataset.ready = 'false';
  picture.alt = work.title;
  picture.src = edition.preview;
  if (!reduced.matches) picture.animate([{opacity:.45},{opacity:1}],{duration:380});
  const sharp = new Image();
  sharp.src = edition[currentSize];
  try {
    await sharp.decode();
    if (request !== frameRequest) return;
    picture.src = sharp.src;
    picture.dataset.ready = 'true';
  } catch {
    if (request === frameRequest) element('error').hidden = false;
  } finally {
    if (request === frameRequest && !isPlaying) reveal();
  }
}
function step(direction) {
  const index = (queue.indexOf(current)+direction+queue.length)%queue.length;
  showFrame(queue[index]);
  scheduleViewer();
}
function openViewer(work, list, play = false) {
  queue = list;
  viewer.showModal();
  viewer.focus({preventScroll:true});
  showFrame(work);
  reveal();
  setSlideshow(play && list.length > 1);
  scheduleHero();
}
async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch { notify(text('noFull')); }
}
document.onfullscreenchange = () => {
  const full = Boolean(document.fullscreenElement);
  element('fullscreen').innerHTML = icon(full ? 'collapse' : 'expand');
  setLabel(element('fullscreen'),text(full ? 'exitFull' : 'full'));
};
element('immerse').onclick = () => {
  const list = !element('library').hidden ? collection : order;
  if (!list.length) { notify(text('noSaved')); return; }
  const first = !hero.hidden && list.includes(featured[heroIndex]) ? featured[heroIndex] : list[0];
  openViewer(first,list,true);
  if (document.fullscreenEnabled && !document.fullscreenElement) toggleFullscreen();
};
element('fullscreen').onclick = toggleFullscreen;
element('slideshow').onclick = () => setSlideshow(!isPlaying);
element('previous').onclick = () => step(-1);
element('next-picture').onclick = () => step(1);
element('compare').onclick = () => {
  setSlideshow(false);
  showFrame(current,edition === current);
};
for (const button of document.querySelectorAll('[data-size]')) button.onclick = () => {
  currentSize = button.dataset.size;
  showFrame(current,edition !== current);
};
canvas.onclick = zoom;
viewer.onpointermove = event => { if (event.pointerType === 'mouse') reveal(); };
viewer.onclose = () => {
  ++frameRequest;
  clearTimeout(idleTimer);
  setSlideshow(false);
  element('picture').removeAttribute('src');
  if (document.fullscreenElement) document.exitFullscreen().catch(()=>{});
  scheduleHero();
};
function swipe(surface,change) {
  let start;
  surface.addEventListener('touchstart',event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  },{passive:true});
  surface.addEventListener('touchend',event => {
    if (!start || surface.classList.contains('zoom')) return;
    const finish = event.changedTouches[0];
    const delta = start.clientX - finish.clientX;
    if (Math.abs(delta) > 56 && Math.abs(delta) > Math.abs(start.clientY - finish.clientY)*1.6) change(Math.sign(delta));
    start = null;
  },{passive:true});
}
swipe(hero,direction => changeFeature(heroIndex+direction));
swipe(canvas,step);
document.addEventListener('keydown',event => {
  if (event.ctrlKey || event.altKey || event.metaKey || finder.open || downloads.open || event.target.tagName === 'SELECT') return;
  if (viewer.open) reveal();
  if (event.key === '/' && !viewer.open) { event.preventDefault(); element('find').click(); }
  if (viewer.open && event.key.toLowerCase() === 'f') toggleFullscreen();
  if (event.code === 'Space' && viewer.open && event.target === viewer && queue.length > 1) { event.preventDefault(); setSlideshow(!isPlaying); }
  if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  const direction = event.key === 'ArrowLeft' ? -1 : 1;
  if (viewer.open && !canvas.classList.contains('zoom')) step(direction);
  else if (!viewer.open && !hero.hidden && hero.getBoundingClientRect().bottom > 120) changeFeature(heroIndex+direction);
});
document.addEventListener('visibilitychange',() => { scheduleHero(); scheduleViewer(); });
function localize(preserve) {
  document.documentElement.lang = language === 'zh' ? 'zh-Hans' : language;
  document.title = language === 'en' ? text('brand') : `${text('brand')} · Nocturne Atlas`;
  element('language').value = language;
  element('locale-name').textContent = {en:'EN',zh:'中文',ja:'日本語'}[language];
  document.querySelectorAll('[data-copy]').forEach(node=>node.textContent=text(node.dataset.copy));
  document.querySelectorAll('[data-label]').forEach(node=>{
    const label = text(node.dataset.label);
    node.setAttribute('aria-label',label);
    if (node.matches('button,a,select')) node.title = label;
  });
  hero.setAttribute('aria-roledescription',text('carousel'));
  input.placeholder = text('placeholder');
  setPlaying(element('auto'),autoplay);
  updateFeature();
  route(preserve);
}
element('language').onchange = event => {
  language = event.target.value;
  const url = new URL(location.href);
  url.searchParams.set('lang',language);
  if (location.protocol !== 'file:') history.replaceState(null,'',url);
  try { localStorage.setItem(languageKey,language); } catch { notify(text('storage')); }
  localize(true);
  event.target.blur();
};
setLayout(loadSetting('large',false));
localize(false);
