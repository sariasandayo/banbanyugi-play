// ============================================================
// オフラインで遊べるようにする（仕様決定114）
// - build.py が FILES（ファイル → 中身の印）と V を書き入れて dist/sw.js にする
// - 保存の鍵は「ファイル?v=中身の印」。中身が変わったファイルだけ取り直し、変わらないファイルはそのまま使う
// - ページ（index.html）はネットを先に見る（つながれば常に最新。オンライン対戦は同じ版どうしで対局するため）。つながらなければ保存したもの
// - 絵・音は保存したものを先に使う。最初の起動では、ゲームが読み込んだものを保存し、残りは後から少しずつ保存する（fill）
// - 書体（Google Fonts）は別の箱に、使ったものを保存する
// - オンライン対戦のサーバー（別のサイト）には手を出さない
// ============================================================
const V = '44302126ec';
const FILES = {"img/c/agon/alert.webp": "1ad7947b63", "img/c/agon/confident.webp": "86f903bdf0", "img/c/agon/defeat.webp": "c8e04dd803", "img/c/agon/neutral.webp": "1849e096e7", "img/c/agon/smile.webp": "8d08b94ab2", "img/c/agon/struggling.webp": "ceb8f55652", "img/c/agon/surprised.webp": "55686444a4", "img/c/agon/thinking.webp": "37a1dd9022", "img/c/agon/victory.webp": "089d06d91c", "img/c/capablanca/alert.webp": "41d4d6bc08", "img/c/capablanca/confident.webp": "a3998132cb", "img/c/capablanca/defeat.webp": "df62c61409", "img/c/capablanca/neutral.webp": "8f90630196", "img/c/capablanca/smile.webp": "d197fcd0f0", "img/c/capablanca/struggling.webp": "7af3542fd8", "img/c/capablanca/surprised.webp": "a1bdc4a4df", "img/c/capablanca/thinking.webp": "645636a4d0", "img/c/capablanca/victory.webp": "83400d3be4", "img/c/checkers/alert.webp": "41d2b7f563", "img/c/checkers/confident.webp": "091716cff3", "img/c/checkers/defeat.webp": "377f2a69d1", "img/c/checkers/neutral.webp": "ce6ad552d3", "img/c/checkers/smile.webp": "ff5aa8ac23", "img/c/checkers/struggling.webp": "b609e2dda6", "img/c/checkers/surprised.webp": "edfa472db3", "img/c/checkers/thinking.webp": "d2e498ead1", "img/c/checkers/victory.webp": "3e64eefac3", "img/c/chess/alert.webp": "3d449eae67", "img/c/chess/confident.webp": "ad4ede9d72", "img/c/chess/defeat.webp": "561ed8b19e", "img/c/chess/neutral.webp": "a987234ed3", "img/c/chess/smile.webp": "6d5340c70d", "img/c/chess/struggling.webp": "2fcb65847f", "img/c/chess/surprised.webp": "eb75d8c42f", "img/c/chess/thinking.webp": "f802399616", "img/c/chess/victory.webp": "b81723298a", "img/c/go/alert.webp": "c7b96c9507", "img/c/go/confident.webp": "dfa6a3f489", "img/c/go/defeat.webp": "3cf94abfb0", "img/c/go/neutral.webp": "a736a7eaaf", "img/c/go/smile.webp": "b52301d159", "img/c/go/struggling.webp": "435b97e562", "img/c/go/surprised.webp": "1d877fba0a", "img/c/go/thinking.webp": "155f44cdd9", "img/c/go/victory.webp": "d7010d5c2f", "img/c/janggi/alert.webp": "4cf593bcbd", "img/c/janggi/confident.webp": "bb679eca48", "img/c/janggi/defeat.webp": "01d49013f1", "img/c/janggi/neutral.webp": "bf675128ee", "img/c/janggi/smile.webp": "737eaac96f", "img/c/janggi/struggling.webp": "6e66182d6d", "img/c/janggi/surprised.webp": "1d5fecce9a", "img/c/janggi/thinking.webp": "d25d5d61b2", "img/c/janggi/victory.webp": "052d3c6818", "img/c/jungle/alert.webp": "f2ff6a533a", "img/c/jungle/confident.webp": "70752bc121", "img/c/jungle/defeat.webp": "f095a5fd7e", "img/c/jungle/neutral.webp": "7f4ab33122", "img/c/jungle/smile.webp": "e271ae218b", "img/c/jungle/struggling.webp": "15566e3d68", "img/c/jungle/surprised.webp": "45985ca1eb", "img/c/jungle/thinking.webp": "e5d8f83cee", "img/c/jungle/victory.webp": "af58a705a9", "img/c/makruk/alert.webp": "68e8f54176", "img/c/makruk/confident.webp": "2f49eb3ad4", "img/c/makruk/defeat.webp": "b47067d088", "img/c/makruk/neutral.webp": "67be9114c1", "img/c/makruk/smile.webp": "6a3e7e15cc", "img/c/makruk/struggling.webp": "49e5c6b1ca", "img/c/makruk/surprised.webp": "8abee6c20e", "img/c/makruk/thinking.webp": "850f94e335", "img/c/makruk/victory.webp": "acdf9e37e0", "img/c/morris/alert.webp": "1fd3e642bb", "img/c/morris/confident.webp": "21fd64879b", "img/c/morris/defeat.webp": "e1dbdf1d45", "img/c/morris/neutral.webp": "b9726a2900", "img/c/morris/smile.webp": "f3f2b2f495", "img/c/morris/struggling.webp": "b15dcca105", "img/c/morris/surprised.webp": "b8823f92a5", "img/c/morris/thinking.webp": "8886b817e5", "img/c/morris/victory.webp": "eeb92d2a3e", "img/c/reversi/alert.webp": "52c8bb8504", "img/c/reversi/confident.webp": "fdb54dfa04", "img/c/reversi/defeat.webp": "d4e6a50e94", "img/c/reversi/neutral.webp": "b352000966", "img/c/reversi/smile.webp": "4e8a04317b", "img/c/reversi/struggling.webp": "75a0628d2b", "img/c/reversi/surprised.webp": "30e2e2a6a7", "img/c/reversi/thinking.webp": "54696f51b7", "img/c/reversi/victory.webp": "8728bffc0e", "img/c/shatranj/alert.webp": "31d6a1e4c0", "img/c/shatranj/confident.webp": "ea8a6f2044", "img/c/shatranj/defeat.webp": "dc49effc8e", "img/c/shatranj/neutral.webp": "9c3c5be5e9", "img/c/shatranj/smile.webp": "7cfff0ec86", "img/c/shatranj/struggling.webp": "bfddcc02f5", "img/c/shatranj/surprised.webp": "72bc72b541", "img/c/shatranj/thinking.webp": "176107d8d7", "img/c/shatranj/victory.webp": "d18e2e564f", "img/c/shogi/alert.webp": "9d2df6ad5d", "img/c/shogi/confident.webp": "2c37a93026", "img/c/shogi/defeat.webp": "1bf59e1e36", "img/c/shogi/neutral.webp": "9132a81964", "img/c/shogi/smile.webp": "e3c59163ab", "img/c/shogi/struggling.webp": "8e9b705687", "img/c/shogi/surprised.webp": "76d6cd1cbc", "img/c/shogi/thinking.webp": "1ef7ce6239", "img/c/shogi/victory.webp": "44ca2af35a", "img/c/sittuyin/alert.webp": "1b898d76f9", "img/c/sittuyin/confident.webp": "b4ad111485", "img/c/sittuyin/defeat.webp": "d60444b0de", "img/c/sittuyin/neutral.webp": "52661fd532", "img/c/sittuyin/smile.webp": "9638390b5c", "img/c/sittuyin/struggling.webp": "dfc948bc13", "img/c/sittuyin/surprised.webp": "1450fc9c8e", "img/c/sittuyin/thinking.webp": "b2f14e68f2", "img/c/sittuyin/victory.webp": "87cf0db875", "img/c/tafl/alert.webp": "371f8eedfd", "img/c/tafl/confident.webp": "322c334216", "img/c/tafl/defeat.webp": "9f4aeb4fad", "img/c/tafl/neutral.webp": "4536ac2354", "img/c/tafl/smile.webp": "d076892697", "img/c/tafl/struggling.webp": "8dcaeb093a", "img/c/tafl/surprised.webp": "b5b165cde7", "img/c/tafl/thinking.webp": "05dc5692fc", "img/c/tafl/victory.webp": "502690a5cb", "img/c/xiangqi/alert.webp": "c5292f76c2", "img/c/xiangqi/confident.webp": "6312ced44a", "img/c/xiangqi/defeat.webp": "ad29469470", "img/c/xiangqi/neutral.webp": "705e65ebbc", "img/c/xiangqi/smile.webp": "ddf49f66d4", "img/c/xiangqi/struggling.webp": "69c4275e3b", "img/c/xiangqi/surprised.webp": "270a9a1cad", "img/c/xiangqi/thinking.webp": "b2ddfaf61b", "img/c/xiangqi/victory.webp": "8c94b2fd0b", "img/icons/apple-touch-icon.png": "f778b444ed", "img/icons/favicon-32.png": "7534068c95", "img/icons/favicon.ico": "aea189b1ef", "img/icons/icon-192.png": "bcca7cbc0f", "img/icons/icon-512.png": "a7cd34ac1b", "img/icons/logo-256.webp": "f2614984a2", "img/logo.svg": "f7371590be", "img/ogp.jpg": "9386468489", "index.html": "06b3bd0757", "manifest.webmanifest": "ecaf86a8ec", "snd/bgm/africa.mp3": "5fa59c9443", "snd/bgm/china.mp3": "8829654a8a", "snd/bgm/draw.mp3": "46e2661aa2", "snd/bgm/gauntlet.mp3": "4b096dbc43", "snd/bgm/japan.mp3": "4da995414a", "snd/bgm/korea.mp3": "04bf351d49", "snd/bgm/library.mp3": "f94e809094", "snd/bgm/lose.mp3": "dfd33f4cb6", "snd/bgm/main.mp3": "ca15fba685", "snd/bgm/mideast.mp3": "243943d334", "snd/bgm/north.mp3": "b87a271e2b", "snd/bgm/sea.mp3": "26407945a3", "snd/bgm/unlock.mp3": "23179852a7", "snd/bgm/west.mp3": "d46dd09441", "snd/bgm/win.mp3": "8247a6f942", "snd/se/achieve.mp3": "18389407a0", "snd/se/back.mp3": "fc9f68a97f", "snd/se/capture.mp3": "de5f56637c", "snd/se/check.mp3": "16be5bd51a", "snd/se/dice.mp3": "a780a971d8", "snd/se/draw.mp3": "6197c9d610", "snd/se/flip.mp3": "287edca428", "snd/se/lose.mp3": "5af4a3191b", "snd/se/move.mp3": "bf0de0b613", "snd/se/pick.mp3": "c9d2693e72", "snd/se/place.mp3": "b86e19b91f", "snd/se/promote.mp3": "127b4a8a8a", "snd/se/start.mp3": "66f29342e2", "snd/se/tap.mp3": "754c9e1bff", "snd/se/win.mp3": "9f77b4425c"};
const BOX = 'bb-files', FONT = 'bb-fonts';
const base = () => self.registration.scope;
const keyOf = (rel) => base() + rel + '?v=' + FILES[rel];

self.addEventListener('install', (e) => {
  // ページだけは先に保存しておく（絵・音は fill で）。保存できなければ入れ替えに失敗させ、前の版の Service Worker とページのまま動かす
  // （前は失敗しても入れ替え、activate が前の版のページを捨てるので、更新の直後につながらないと開けなかった）
  e.waitUntil(caches.open(BOX).then((c) => put(c, 'index.html')).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  // 今の版で使わない鍵（中身が変わった古いファイル・消えたファイル）を捨てる
  const want = new Set(Object.keys(FILES).map(keyOf));
  e.waitUntil(caches.open(BOX).then((c) => c.keys().then((ks) => Promise.all(ks.filter((r) => !want.has(r.url)).map((r) => c.delete(r)))))
    .catch(() => {}).then(() => self.clients.claim()));
});

function put(c, rel) {
  // 中身が変わっていることがあるので、ブラウザの一時保存を確かめ直してから取る
  return fetch(base() + rel, { cache: 'no-cache' }).then((r) => { if (r.ok) return c.put(keyOf(rel), r.clone()).then(() => r); throw new Error(rel); });
}
let filling = null;
function fill() {
  if (filling) return filling;
  return (filling = caches.open(BOX).then(async (c) => {
    for (const rel of Object.keys(FILES)) {
      if (await c.match(keyOf(rel))) continue;
      try { await put(c, rel); } catch (err) { /* つながらない：次の起動で続きから */ }
    }
  }).finally(() => { filling = null; }));
}
self.addEventListener('message', (e) => { if (e.data === 'fill') e.waitUntil(fill()); });

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') { e.respondWith(font(req)); return; }
  if (!req.url.startsWith(base())) return;   // ほかのサイト（オンライン対戦のサーバーなど）
  if (req.mode === 'navigate') { e.respondWith(page()); return; }
  const rel = decodeURI(url.pathname.slice(new URL(base()).pathname.length));
  if (!(rel in FILES)) return;
  e.respondWith(caches.open(BOX).then((c) => c.match(keyOf(rel)).then((hit) => hit || put(c, rel))).catch(() => fetch(req)));
});

// ページ：ネットを先に。つながらない・遅すぎるときは保存したもの
function page() {
  return caches.open(BOX).then((c) => {
    const net = put(c, 'index.html');
    const saved = c.match(keyOf('index.html'));
    const slow = new Promise((ok) => setTimeout(ok, 6000)).then(() => saved);
    return Promise.race([net, slow.then((h) => h || net)]).catch(() => saved.then((h) => h || oldPage(c)));
  });
}
// 版が変わった直後につながらないとき：前の版のページでも開く
function oldPage(c) {
  return c.keys().then((ks) => { const k = ks.find((r) => new URL(r.url).pathname.endsWith('/index.html')); return k ? c.match(k) : Response.error(); });
}
// 書体：保存したものを先に（CSS は裏で取り直す）
function font(req) {
  return caches.open(FONT).then((c) => c.match(req).then((hit) => {
    const net = fetch(req).then((r) => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; });
    if (hit) { if (req.url.includes('googleapis')) net.catch(() => {}); return hit; }
    return net;
  }));
}
