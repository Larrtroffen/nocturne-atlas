'use strict';

const languages = ['en','zh','ja'];
const languageKey = 'nocturne-atlas.language';
function detectLanguage() {
  const requested = new URLSearchParams(location.search).get('lang')?.toLowerCase().split('-')[0];
  if (languages.includes(requested)) return requested;
  try {
    const saved = localStorage.getItem(languageKey);
    if (languages.includes(saved)) return saved;
  } catch {}
  return (navigator.languages || [navigator.language]).map(code=>code.split('-')[0]).find(code=>languages.includes(code)) || 'en';
}
let language = detectLanguage();
const messages = {
  brand:['Nocturne Atlas','夜曲回廊','夜想回廊'],
  home:['Nocturne Atlas home','夜曲回廊首页','夜想回廊のホーム'],
  navigation:['Main navigation','主导航','メインナビゲーション'],
  gallery:['Gallery','画廊','ギャラリー'],
  series:['Collections','系列','シリーズ'],
  saved:['Favorites','收藏','お気に入り'],
  language:['Language','语言','言語'],
  find:['Search wallpapers (/)','搜索壁纸 (/)','壁紙を検索 (/)'],
  immerse:['Full-screen slideshow','沉浸放映','全画面でスライドショー'],
  featured:['Featured','精选壁纸','おすすめの壁紙'],
  carousel:['Carousel','轮播','カルーセル'],
  inspect:['View wallpaper','查看壁纸','壁紙を見る'],
  download:['Choose a size to download','选择尺寸并下载','サイズを選んでダウンロード'],
  previous:['Previous wallpaper (←)','上一张壁纸 (←)','前の壁紙 (←)'],
  next:['Next wallpaper (→)','下一张壁纸 (→)','次の壁紙 (→)'],
  playHero:['Play featured wallpapers','自动轮播','おすすめを自動再生'],
  pauseHero:['Pause featured wallpapers','暂停轮播','自動再生を一時停止'],
  playSlides:['Start slideshow','自动放映','スライドショーを開始'],
  pauseSlides:['Pause slideshow','暂停放映','スライドショーを一時停止'],
  save:['Save “{title}”','收藏「{title}」','「{title}」をお気に入りに追加'],
  unsave:['Remove “{title}” from favorites','取消收藏「{title}」','「{title}」をお気に入りから削除'],
  allTracks:['All tracks','全部曲目','全曲'],
  batches:['Editions','制作批次','制作シリーズ'],
  library:['Wallpaper gallery','壁纸列表','壁紙一覧'],
  filterArtist:['Filter by artist','按音乐作者筛选','アーティストで絞り込む'],
  filterTrack:['Filter by track','按曲目筛选','曲で絞り込む'],
  sort:['Sort wallpapers','壁纸排序','壁紙の並び順'],
  curated:['Curated','推荐排序','おすすめ順'],
  recent:['Newest first','最新优先','新しい順'],
  number:['By number','编号升序','番号順'],
  large:['Large thumbnails','大图布局','大きなサムネイル'],
  compact:['Compact grid','紧凑布局','コンパクト表示'],
  noSaved:['No favorites yet','还没有收藏的壁纸','お気に入りはまだありません'],
  browse:['Explore the gallery','去画廊挑选','ギャラリーを見る'],
  top:['Back to top ↑','回到顶部 ↑','先頭へ戻る ↑'],
  search:['Search wallpapers','搜索壁纸','壁紙を検索'],
  placeholder:['Title, track, artist or number','搜索壁纸、曲名、作者或编号','タイトル・曲名・アーティスト・番号'],
  closeSearch:['Close search','关闭搜索','検索を閉じる'],
  downloads:['Download wallpaper','下载壁纸','壁紙をダウンロード'],
  closeDownloads:['Close download options','关闭下载选项','ダウンロード画面を閉じる'],
  missing:['Full image unavailable. Showing a preview.','高清图暂时无法加载，正在显示预览图','高解像度の画像を読み込めないため、プレビューを表示しています'],
  full:['Full screen','全屏','全画面表示'],
  exitFull:['Exit full screen','退出全屏','全画面表示を終了'],
  noFull:['Use your browser’s full-screen mode instead.','请使用浏览器的全屏功能','ブラウザの全画面表示をご利用ください'],
  closeView:['Close viewer (Esc)','关闭预览 (Esc)','プレビューを閉じる (Esc)'],
  sizes:['Choose a size','切换画幅','サイズを選択'],
  wide:['5K · 16:9','5K 外屏','5K 外部画面'],
  mac:['Laptop','内屏','ノートPC'],
  original:['Full size','原尺寸','原寸'],
  singleDownload:['Download this WebP','下载此 WebP 图片','この WebP をダウンロード'],
  storage:['Preferences only apply to this visit.','浏览器未允许本地存储，偏好仅本次有效','設定は今回の閲覧中のみ有効です'],
  back:['← All collections','← 全部系列','← シリーズ一覧'],
  allSaved:['All favorites','全部收藏','すべてのお気に入り'],
  all:['All wallpapers','全部壁纸','すべての壁紙'],
  wallpapers:['{count} wallpapers','{count} 幅壁纸','壁紙 {count} 枚'],
  images:['{count} images','{count} 幅','{count} 枚'],
  tracks:['{count} tracks','{count} 首曲目','{count} 曲'],
  artists:['{count} artists','{count} 位音乐人','{count} 組'],
  artistSeries:['By artist','音乐人系列','アーティスト別'],
  favorites:['My favorites','我的收藏','お気に入りの壁紙'],
  pairs:['Nightfall in Pairs','双生夜景','ふたつの夜景'],
  reprise:['Nightfall in Pairs · Encore','双生夜景 · 返场','ふたつの夜景・アンコール'],
  noResults:['No matching wallpapers','没有匹配的壁纸','該当する壁紙がありません'],
  earlier:['Earlier version','旧版','旧版'],
  compareNew:['Show revision','看修订版','新版を見る'],
  compareOld:['Show earlier version','看旧版','旧版を見る'],
  credit:['Unofficial, AI-assisted fan art inspired by the credited songs.','非官方 AI 辅助创作，灵感来自所列曲目。','各楽曲に着想を得た、AI を使用した非公式ファンアートです。']
};
const singular = {wallpapers:'1 wallpaper',images:'1 image',tracks:'1 track',artists:'1 artist'};
function text(key,value) {
  if (language === 'en' && value === 1 && singular[key]) return singular[key];
  return messages[key][languages.indexOf(language)].replace(/\{(?:count|title)\}/,()=>value);
}

const artworkNames = {
  '星轨与萤':['Star Trails and Fireflies','星の軌跡と蛍'],
  '露珠来客':['A Visitor in the Dew','露のしずくの訪問者'],
  '纸船剧场':['Paper Boat Theater','紙舟劇場'],
  '未寄出的信':['The Unsent Letter','出せなかった手紙'],
  '等雨':['Waiting for Rain','雨待ち'],
  '冰湖灯火':['Lights on the Ice','凍った湖の灯り'],
  '潮汐乐园':['Tidal Park','潮騒の遊園地'],
  '洗衣机里的宇宙':['A Galaxy in the Wash','洗濯機の中の宇宙'],
  '鲸游书房':['A Whale in the Study','書斎を泳ぐ鯨'],
  '打烊之后':['After Closing','閉店後'],
  '池月':['Moon in the Pond','池に映る月'],
  '枫岸':['Maple Shore','紅葉の岸辺'],
  '天缝':['Seam in the Sky','空の縫い目'],
  '逆沙':['Sand in Reverse','逆さの砂時計'],
  '夏夜出逃':['Summer Night Escape','夏の夜の逃避行'],
  '翼心':['Heart of Wings','翼の心'],
  '廊间流萤':['Fireflies in the Hall','廊下を舞う蛍'],
  '初雪':['First Snow','初雪'],
  '退潮的誓言':['A Promise at Low Tide','引き潮の誓い'],
  '散场以后':['After the Show','終演のあと'],
  '星屑被单':['Stardust Sheets','星屑のシーツ'],
  '候铃':['Waiting for the Bell','チャイムを待つ'],
  '雨停以后':['After the Rain','雨上がり'],
  '保健室':['The Infirmary','保健室'],
  '沉水书库':['The Sunken Library','水底の書庫'],
  '末班广播':['Last Announcement','最後の放送'],
  '花时计':['Flower Clock','花時計'],
  '逆鸟居':['Inverted Torii','逆さ鳥居'],
  '温室纸牌':['Greenhouse Cards','温室のトランプ'],
  '无人接听':['No Answer','応答なし'],
  '无名沙漏':['A Nameless Hourglass','名もない砂時計'],
  '瓷心潮汐':['Porcelain Tides','磁器の心と潮の満ち引き'],
  '日落天仪':['Sunset Orrery','夕暮れの天球儀'],
  '月下底片':['Moonlit Negatives','月下のネガフィルム'],
  '退潮教室':['Low Tide in the Classroom','潮の引いた教室'],
  '舷窗纸鱼':['Paper Fish at the Porthole','丸窓と紙の魚'],
  '折叠暮空':['Folded Dusk','折りたたんだ夕空'],
  '深海末班车':['Last Train Under the Sea','深海の終電'],
  '折叠路口':['Folded Crossroads','折りたたんだ交差点'],
  '天台信号':['Rooftop Signals','屋上のシグナル'],
  '掌心落星':['A Star in My Palm','手のひらに落ちた星'],
  '行星小憩':['Planetary Pause','惑星のひと休み'],
  '月牙步道':['Crescent Walk','三日月の小径'],
  '悬空游园':['Carnival in the Sky','空中遊園地'],
  '纸上放飞':['Taking Flight on Paper','紙の上の飛翔'],
  '屏中潮汐':['Tides on Screen','画面の中の潮騒'],
  '无人谢幕':['Empty Theater','誰もいないカーテンコール'],
  '蔓上留声':['A Voice in the Vines','蔓に残る歌声'],
  '涨潮的房间':['A Room at High Tide','満ち潮の部屋'],
  '追光相框':['A Frame Chasing Light','光を追う額縁'],
  '叶下微光':['Under the Clover','葉陰の光'],
  '四叶投影':['Clover Shadows','四つ葉の影'],
  '分拣室的风':['Sorting Room Breeze','仕分け室の風'],
  '信纸航线':['Paper Flight','便箋の航路'],
  '再睡五分钟':['Five More Minutes','あと五分だけ'],
  '迟到的月亮':['The Moon Runs Late','遅刻した月'],
  '荧海送行':['A Luminous Farewell','光る海の見送り'],
  '春日夜车':['Spring Night Train','春の夜行列車'],
  '烛火灯塔':['Candlelight Beacon','ろうそくの灯台'],
  '雨夜甜点店':['Rainy Night Café','雨夜の洋菓子店'],
  '暮色近道':['Twilight Shortcut','夕暮れの近道'],
  '月海拼图':['Moonlit Puzzle','月の海のパズル'],
  '水母来信':['Jellyfish Mail','クラゲからの手紙'],
  '桥上初雪':['First Snow on the Bridge','橋の上の初雪'],
  '掌心的橘灯':['A Little Orange Sun','手のひらのみかん灯り'],
  '书页回旋':['Pages in a Spiral','螺旋に舞うページ'],
  '疾行列车':['Passing Express','疾走する列車'],
  '钟楼鸦影':['Raven at the Belfry','鐘楼の烏影']
};
const trackNames = {
  'ヘブンズバグ':["Heaven’s Bug",'天国之虫'], 'たぶん終わり':['Probably the End','大概结束了'],
  'ゲンチアナ':['Gentiana','龙胆'], 'あだぽしゃ':['Adipocere','尸蜡'], 'SLIP':['SLIP','SLIP'],
  'パジャミィ':['Pajamy','帕加米'], '地球の裏':['The Other Side of Earth','地球的背面'],
  'ロジカ':['Logica','逻辑'], 'レミングミング':['Lemmingming','旅鼠狂热'], 'ダウンタイマー':['Down Timer','倒计时'],
  'アンヘル':['Angel','天使'], 'ココロナンセンス':['Kokoro Nonsense','心之荒诞'],
  'アンハッピーバースデイ':['Unhappy Birthday','生日不快乐'], 'マイナスレッテル':['Minus Label','消极标签'],
  'バラバラココロ':['Scattered Heart','支离破碎的心'], 'テレストテレス':['Teresutoteresu','泰勒斯托泰勒斯'],
  'ローラー':['Roller','滚轮'], 'レミングミング（kemu Remix）':['Lemmingming (kemu Remix)','旅鼠狂热（kemu Remix）'],
  '人生マタタビ':['Jinsei Matatabi','人生木天蓼'], 'ネロイズム':['Neroism','尼禄主义'],
  'クリエイトがある':['Create Girl','创意少女'], 'わすれモノ':['Forgotten Things','遗忘之物'],
  '水死体にもどらないで':['Don’t Go Back to Being a Drowned Body','别变回溺水死亡的尸体'],
  'くろうばあないと':['Clover Knight','苜蓿骑士'], 'つるみ私書箱':['Pistol Epistle','好友邮政信箱'],
  'きゅうくらりん':['Kyu-kurarin','心跳不止'], 'ラストジャーニー':['Last Journey','最后的旅程'],
  'ヘヴンリーユー':['Heavenly You','天堂般的你'], 'ピース':['Peace','和平']
};
const artistNames = {'いよわ':'Iyowa','かいりきベア':'Kairiki Bear'};
function artistName(artist) {
  return language === 'en' ? artistNames[artist.name] || artist.name : artist.name;
}
function trackName(song) {
  return trackNames[song]?.[languages.indexOf(language)] || song;
}
function artworkName(title) {
  if (language === 'zh') return title;
  return artworkNames[title]?.[language === 'en' ? 0 : 1] || title;
}
