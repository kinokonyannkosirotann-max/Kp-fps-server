// ==========================================
//  KP銃ゲー オンライン対戦サーバー（ver.90：🎁 /ownergive ／ ver.89：近接のノックバック・後ろ向きのダッシュ ／ ver.88：/kick 名前 だけで静かに弾く・相手に出る名前 ／ ver.87：退出の時間（/kick 名前 理由 時間）・運営の印の確かめ直し ／ ver.86：🛡️ 運営だと見せないスイッチ ／ ver.85：🛡️ 運営のランク（Helper・Mod・Admin）・🎁 ランクの補給 ／ ver.84：📡 位置を送る回数を、距離で変える（近くは1秒に20回） ／ ver.83：斜め下のノックバックは、なぐる人がジャンプしている時だけ ／ ver.82：近接のノックバック（空中は斜め下）・ウィングの花火の音・新しい武器5つ ／ ver.81：💬 KP Chat で ほかの人のアカウントIDが見えていたのを直した・送信者のなりすましを防止 ／ ver.80：🔑 土地の中の部屋（場所ごとに管理する人を決める。fx111 が必要）・🌙 月の基地の通路が ふさがっていたのを直した ／ ver.79：🌙 月・🏷️ ショップチェスト・🔒 チェストの南京錠（fx110・gas_shop.gs と組み合わせる）／ ver.78：🪪 /nick 中に回線が切れても、本当の名前が Tab の一覧などに出ないように ／ ver.77：🎒 持ち運びチェスト・🛡️ 防具たて（fx106 が必要） ／ ver.76：👻 急に落ちた人の残像をなくした・⚔️ /duel を作り直した・🌺 ハワイの箱（fx105 が必要） ／ ver.75：🐋 大飛行船「空くじら号」（空賊Bot・宝箱・宝物庫・歯車の店）・珍しい飛行機10種・記号V6 のまちがいを直した（fx104 が必要）・ver.74：🎲 サイコロ対戦・ver.73：🎟️ 招待コード（/invite。gas_invite.gs が必要）・ver.72：🛡️ 不正の疑いを作り直し（距離ではうたがわない。撃った・振った記録と合わない当たりだけ数える）・盾で防いだ／割れた知らせ・ver.71：🔌 回線切れ・kick で落ちた人は combat 死にしない（つなぎ直すと続きから）・出された理由を知らせる・まちがい kick を減らす。ver.70：🤖 ふつうの Bot の動きを作り直し（武器3つまで・近接への持ちかえ）。ver.69：🎄 クリスマス限定の武器6つ（台帳・爆発・近接の届く距離）。ver.68：🖼️ マップアート（チャットの画像を額縁に）・🔢 南京錠とかぎの番号はサーバーが決めて台帳に記録・⭐ 武器の使い込み度・🤸 アクロバットの動き・🛩️ 機体をしまう／ver.67：🌀/proorbital に領域10種類＋新しい軌道兵器6種類（中にいる人は出られない・中と外では撃ち合えない）。ver.66：🎯/proair（対空セット）・⚔️/promelee（近接セット）・ノックバックの式の直し（偽物も本物と同じ）・墜落は30秒で呼べる。ver.65：🛩️戦闘機と戦車（格納庫・レアな箱から出る）・⏳AFK ZONE。ver.64：👥チームの作り直し（味方には当たらない・チームのチャットと目印・集合の旗）。ver.63：📎チャットの画像・ファイル（10分で消える・クールダウンつき・/media）。ver.62：🛰️軌道兵器を12種類＋軌道リモコン（/proorbital）・🔫新しい基本武器8つ・💬URLつきのチャットは300文字まで。ver.61：🧤キャリーグローブ（人を運ぶ・投げる）・☄️/proorbital・🔭ズーム中のかまえ・いらない情報を配らない。ver.60：🫳伏せ（匍匐前進）を他の人にも見せる。ver.59：🪧看板・🎨体の色。ver.58：🖼️額縁・🎣釣り竿・🧨TNT・💥nuke と飛行機の爆弾の確認・⛏️💎地面採掘ゾーン（東の壁・北より）。ver.57：ドア・カーテン・レバー・ピストン・南京錠・Owner のフィル。ver.56：土地で掘った穴を保存（サーバーが落ちても残る）。ver.55：自分の土地の地面も掘れる（穴は元に戻らない）。ver.54：Owner の /reload 名前（その人のサイトを再読み込み）。ver.53：建築ブロックを武器の台帳チェックで止めない。ver.52：⛏️ 鉱山（西の壁の外・PvPなし）・つるはしの強化をアカウントごとに保存・📖 魔導書（魔法の見た目を送る・Owner の /grimoire）・土地の中のブロックは爆発で壊れない・ブロックの上限なし）
//   ★ver.51：⚔️ 戦闘中（Combat）・出現の塔の安全地帯を「塔の上だけ」に・Owner の /nick と /lookplayer・🏯 ダンジョン「試練の塔」（東の壁の外。1F→2F→3F→屋上・Bot・物資の箱・番人と宝箱））
//   ★ver.50：買った土地のブロック・チェストを GAS に保存（サーバーが落ちても消えない）・チャットの連投ブロックとミュート（/mute）。gas_save.gs が必要）
//   ★ver.49：南の道の先の「土地エリア」（土地を KP で買う・期限・設定）・置けるチェスト（中身はサーバー。壊すと落とし物）・WORLD_HALF を 610 に）
//   ★ver.48：神器「天沼矛アメノヌボコ」（シールドを20倍で削る・盾を割る）の受け渡し・投げた神器が飛んでいる間に持ちかえても誤判定しない・偽物の聖剣の二重ヒットを直す）
//   ★ver.47：本人確認を速く（入場パス・GAS の待ち方と記録）・マイクラのスキンをみんなに配る・Owner と分かる印をみんなに送らない・偽物のパラシュートは上へ飛ばされたらたたむ。ver.46b：ウィングスーツの着地でぐるぐる回らない・パラシュートは地面すれすれで開く。ver.46：偽物プレイヤーが、大ケガしそうな落ち方でパラシュートを開く・ウィングスーツでなめらかに着地する・新ウィングスーツ(fx39)と同じ飛び方・手持ちを開いても落ち続ける。ver.45：偽物プレイヤーが神器の技を使う・掘った穴を歩く・/tell・トレード・決闘で偽物とばれない・遠くまで届く神器（槍・杖・鎖・剣）の当たりを通す。ver.44：偽物プレイヤーの頭脳をサーバーへ（Owner が抜けても動く）・Bot と戦う・倒すと GG。ver.43：偽物プレイヤー（/fakeplayer）を本物のプレイヤーと同じあつかいに。ver.41：擬態かくれんぼ（/hide）。ver.38：ペット（petState）。ver.37：車の助手席・ライト・クラクション。ver.36：車（carState）・飛行機とヘリの亜種（v）。ver.35：剣ゲーのチャット・街の建物でBotが止まる。ver.34：スプレー＋剣ゲー /sword を追加。ver.33：ver.30 ＋ /invis をOwnerだけ・武器の台帳・不正ログのシート保存）
//   ★ver.30 の追加：/tpa（Owner専用）。Owner が /tpa 名前 と打つと、その人が Owner のところへテレポートします。イベント：fxTpa{pid}／fxTpaRes{to,ok,msg} ⇔ fxTpaGo{from,name,x,y,z}／fxTpaReply{ok,msg}。Admin は使えません（Owner だけ・GASで毎回確認）。
//   ★ver.29 の追加：線路は『地面かブロックの上』にだけ置ける（下のブロックが壊れたら線路も外れる）・坂（1段上の線路）対応・線路／トロッコの回収はサーバーが確かめてから渡す（fxrGive・複製の防止）・トロッコの位置は『線路の上で、ありえる速さ』だけ受け取る・降りた時に線路の外ならトロッコを回収・線路の升目に2台目は置けない。fxrList に v:2。
//   ★ver.28 の追加：地面を「1ブロックずつ」掘る方式に作り直し（横穴・トンネルもOK／下の段を掘っても、上は残る）。掘った所は、升目ごとのビット(lo/hi)で覚えて、20分で元に戻す。穴の中・トンネルの中に線路を置ける。戻る時に、中の線路・トロッコも片づける。fxServerInfo に digV:2。イベント：fxDigSync／fxDigHit{x,z,l}／fxDigBlast ⇔ fxDigList・fxDigSet{a:[ix,iz,lo,hi,…]}・fxDigGot{x,z,l,k}・fxDigDenied
//  （ver.27：ver.26 ＋ BAN杖が個人サーバーの人にも効く）
//   ★ver.27 の追加：BAN杖が、ほかのワールド（メイン⇄個人サーバー）にいる人にも使える（fxPWAsk／fxPWList で一覧を送り、fxBanRequest の targetId が 'W|ワールドID|socket.id' なら、その世界の中で演出：fxBanStart／fxBanSlam に ghost=1 を付ける）
//   ★ver.26 の追加：地面を掘れる（草→土→石→深層岩）／掘った穴はサーバーが覚えて、20分で元に戻す／爆発でも穴があく（アイテムは出ない）／掘った穴の中にはブロックを置ける
//   ★ver.25 の追加：IP BAN が消えないように（GASに書けるまでメモリから消さない）／あとから読み込んだ BAN でも今入っている人を切る／入室時にも IP BAN を確認／IPv6の先頭64ビットの取り方を修正／IP_DEBUG_LOG（Render のログに IP BAN の動きを出す）
//  （ver.24：ver.23 ＋ /hp・守るアイテムの落とし物の検問）
//   ★ver.24 の追加：/hp（fxHpAsk／fxShield：Owner だけ・体力＋シールド）／飛行機キットなどを、コマンド・宝箱以外から「落とし物」に出せなくする（fxDropSpawn の検問）／fxItemCheat（不正入手のログ）
//   ★ver.23 の追加：ヘリコプター（hlState／hlBoard／hlLeave／hlDmg／hlGone：席の割り当て・位置の中継・同乗者のダメージを機体へ）
//   ★ver.22 の追加：ボスBot（bossSpawn／bossDead）／ /tell（whisper）／ /duel（duelAsk・duelReply・duelBack）／ 決闘場（高さ250以上）の落とし物は5分残す
//   ★ver.21 の追加：killFeed に weaponId（倒した武器）を付ける／updateState の hs（ホームシールド中）を全員に配る
//   ★ver.20 の追加：エリトラの傾き（roll）を updateState で受け取り、全員に配る（1行だけ）
//   ★ver.19 の追加：トレードの中継（申請→承認→両者承認で5秒→交換）／ Owner の BAN杖で Bot を倒す fxBanBot
//   ★KP を含むトレードには、下の TRADE_SECRET（GAS の FX38_SECRET と同じ文字列）が要ります
//
//  ↓ ここから下は ver.18 のときの説明です
//   ★今回の変更は「飛行機」だけです（ほかの動きは、今のサーバーと同じ）
//    ・飛行機の最後の状態をサーバーが覚える → あとから入ってきた人にも、止まっている飛行機が見える
//    ・飛行機を片づけた／持ち主が抜けた時は、覚えていた状態も消す
//    ・誰もいなくなったら、飛行機の記憶もぜんぶ消す
//
//  これまでの主な機能：ブロック・壊れる建物の共有／ドロップアイテム／ゴッドライフル／Botの武器／宝箱／台座・地雷／
//   通信量の削減（位置は「ゲームに入っている人」にだけ）／Owner専用 /kick・BAN杖／本人確認つきの参加／ダメージの不正対策
// ==========================================
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
// ★このサイトからの接続だけ受け付ける（ほかのサイトに置いた改造版は、つながらなくなる）
const ALLOWED_ORIGIN_RE = /^https:\/\/([a-z0-9-]+\.)?point0\.pages\.dev$/;   // point0.pages.dev と、その直下のサブドメイン（Cloudflare のプレビュー用URL）
const ALLOW_LOCAL = false;                                                   // true にすると、自分のパソコン（localhost）でのテストもできる
const LOCAL_RE = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
function originOk(o) { if (typeof o !== 'string' || !o) return false; if (ALLOWED_ORIGIN_RE.test(o)) return true; return ALLOW_LOCAL && LOCAL_RE.test(o); }
const crypto = require('crypto');
const zlib = require('zlib');   // ★ver.68：マップアートの PNG を作る
const IP_XFF_FROM_RIGHT = 1;   // ★ x-forwarded-for の「右から何番目」を本人のIPとみなすか（まず Render のログで確認：下の [ip確認] の行を見る）
const IP_DEBUG_LOG = true;     // ★true の間、IP BAN の動きを Render のログに出す（原因が分かって落ち着いたら false に）
let lastIpBlockLogAt = 0;
const ipBans = new Map();      // IPの目印（ハッシュ）→ { until: 解除の時刻(ms)。0＝ずっと, at: 登録時刻 }
function ipOf(req) {
  const h = (req && req.headers) || {};
  const first = (v) => String(v || '').split(',')[0].trim();
  const xff = String(h['x-forwarded-for'] || '').split(',').map((s) => s.trim()).filter(Boolean);
  return first(h['cf-connecting-ip']) || first(h['true-client-ip']) || xff.slice(-IP_XFF_FROM_RIGHT)[0] || (req && req.socket && req.socket.remoteAddress) || '';
}
function ipv6Prefix(ip) {   // IPv6 の先頭64ビット（"::" の省略も正しく広げてから取る）
  ip = String(ip).split('%')[0];
  const parts = ip.split('::');
  const A = parts[0] ? parts[0].split(':') : [];
  const B = parts.length > 1 && parts[1] ? parts[1].split(':') : [];
  let g = A;
  if (parts.length > 1) g = A.concat(new Array(Math.max(0, 8 - A.length - B.length)).fill('0'), B);
  while (g.length < 4) g.push('0');
  return g.slice(0, 4).map((x) => (String(x || '0').toLowerCase().replace(/^0+(?=.)/, ''))).join(':');
}
function ipKey(ip) {   // 生のIPは保存しない。塩つきのハッシュにする（IPv6は先頭64ビットでひとまとめ）
  ip = String(ip || '').replace(/^::ffff:/, '');
  if (ip.indexOf(':') >= 0) ip = ipv6Prefix(ip);
  return crypto.createHash('sha256').update((process.env.IPBAN_SALT || TRADE_SECRET || 'kp') + '|' + ip).digest('hex').slice(0, 32);
}
function ipBanned(key) {
  const b = ipBans.get(key);
  if (!b) return false;
  if (b.until && b.until < Date.now()) { ipBans.delete(key); return false; }
  return true;
}
let lastOriginWarnAt = 0, ipLogN = 0;
const io = new Server(server, {
  cors: { origin: (o, cb) => cb(null, originOk(o)) },
  allowRequest: (req, cb) => {
    const o = req.headers.origin;
    const ok = originOk(o);
    if (!ok) { const t = Date.now(); if (t - lastOriginWarnAt > 5000) { lastOriginWarnAt = t; console.warn('[接続を断りました] 許可されていないサイト: ' + (o || '（Originなし）')); } }
    if (ok && ipLogN < 5) { ipLogN++; console.log('[ip確認] cf=' + (req.headers['cf-connecting-ip'] || '-') + ' true=' + (req.headers['true-client-ip'] || '-') + ' xff=' + (req.headers['x-forwarded-for'] || '-') + ' → 使うIP=' + ipOf(req) + ' key=' + ipKey(ipOf(req)).slice(0, 8)); }
    if (ok && ipBanned(ipKey(ipOf(req)))) { if (IP_DEBUG_LOG) { const t2 = Date.now(); if (t2 - lastIpBlockLogAt > 3000) { lastIpBlockLogAt = t2; console.log('[IPBAN 接続拒否] key=' + ipKey(ipOf(req)).slice(0, 8)); } } cb(null, false); return; }   // ★IP BAN されたネットワークからは、つながらない
    cb(null, ok);
  },
  pingInterval: 12000, pingTimeout: 20000,   // ★ver.76：切れたことに、早く気づく（前は最長45秒）
  perMessageDeflate: { threshold: 128, zlibDeflateOptions: { level: 3 }, concurrencyLimit: 10 }
});

app.get('/', (req, res) => res.send('KP銃ゲー オンラインサーバー 稼働中です（ver.28・地面1ブロック掘り・BAN杖が個人サーバーにも・地面掘り・IP BAN強化・ヘリ／/hp／ボス／/tell／/duel／トレード／Bot BAN／飛行機つき）'));

const SERVER_VERSION = 90;

// ---------- ★ver.16：Owner だけが使える /kick と BAN杖（ほんとうの確認は、サーバー＋GAS がします） ----------
const GAS_URL = 'https://script.google.com/macros/s/AKfycbyWewfibUTHnCwI19NjVwlASVsyY25Sf5az3L_Hfw_DztICGHC2hL3IBjTHEqQSY7o/exec';
const FX_BAN_SHOW_MS = 3500;          // BANの演出：相手の上にテレポートしてから、落ちてくるまで待つ時間(ms)
const fxOwnerCache = new Map();   // 'ID' → { owner, at }（同じ人を何度もGASに聞かないための記憶。30秒）
const fxPlaneSids = new Set();         // 飛行機を出している人（ほかの人に、飛行機の形を見せるため）
const fxPlaneLast = new Map();         // ★飛行機の最後の状態：socket.id → 配った内容（あとから入った人に、止まっている飛行機も見せるため）
function fxNum(v, lim) { v = Number(v); return Number.isFinite(v) ? Math.max(-lim, Math.min(lim, v)) : 0; }
let fxBanBusyUntil = 0;               // BANの演出は、同時に1つだけ
const fxGasLog = [];   // ★ver.47：GAS の返事の記録（かかった時間・失敗の理由）。Owner はゲームの中で /gas で見られる
async function fxGasPost(obj, ms) {
  if (!GAS_URL || typeof fetch !== 'function') return null;
  const lim = ms || 12000, act = String((obj && obj.action) || '?').slice(0, 30), t0 = Date.now();
  const ac = (typeof AbortController === 'function') ? new AbortController() : null;
  const tm = ac ? setTimeout(() => { try { ac.abort(); } catch (e) {} }, lim) : null;
  let why = '';
  try {
    const r = await fetch(GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(obj), redirect: 'follow', signal: ac ? ac.signal : undefined });
    const txt = await r.text();
    let j = null;
    try { j = JSON.parse(txt); } catch (e) { why = 'JSON ではない返事（HTTP ' + r.status + '）：' + txt.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140); return null; }   // Google のエラー画面（同時に動かせる数を超えた など）
    if (j && j.status && j.status !== 'success') why = 'GAS が失敗を返した：' + String(j.message || j.msg || j.status).slice(0, 100);
    return j;
  } catch (e) { why = (e && e.name === 'AbortError') ? (lim / 1000) + '秒で時間切れ' : ('つながらない：' + String((e && e.message) || e).slice(0, 80)); return null; }
  finally {
    if (tm) clearTimeout(tm);
    const dt = Date.now() - t0;
    fxGasLog.push({ a: act, ms: dt, ok: !why, why: why, at: t0 }); if (fxGasLog.length > 80) fxGasLog.shift();
    if (why) console.warn('[GAS] ' + act + '：' + why + '（' + dt + 'ms）'); else if (dt > 3000) console.warn('[GAS] ' + act + '：遅い（' + dt + 'ms）');
  }
}
// ★ver.17：本人確認（GAS に「そのIDは登録済みか・BANされていないか・正しい名前は何か」を聞く）
const FX_BAD_NAMES = ['プレイヤー', 'ユーザー', 'ゲスト', 'player', 'user', 'guest', '???'];   // GAS が古くて確認できない時だけ使う
const fxIdInflight = new Map();   // ★ver.47：同じ人の確認を、同時に何回も GAS に聞かない（GAS がさらに混むのを防ぐ）
const fxIdGood = new Map();       // ★ver.47：最後に確認できた結果（12時間）。GAS が返事しない時の予備。Owner・Admin の権限は付けない
async function fxIdentity(deviceId, fresh) {
  const id = String(deviceId || '').trim();
  if (!id || !GAS_URL) return null;

  const c = fxOwnerCache.get(id), now = Date.now();

  if (
    c && c.info &&
    now - c.at < 30000 &&
    !(fresh && (c.info.owner || c.info.admin))
  ) return c.info;

  if (fxIdInflight.has(id)) return fxIdInflight.get(id);
  const job = fxIdentityAsk(id, fresh);
  fxIdInflight.set(id, job);
  try { return await job; } finally { fxIdInflight.delete(id); }
}
async function fxIdentityAsk(id, fresh) {
  const now = Date.now();
  const j = await fxGasPost({ action: 'fpsOwnerCheck', id: id }, 15000);
  if (!j || j.status !== 'success') {   // 聞けなかった時は記憶しない
    const g = fxIdGood.get(id);
    if (g && !fresh && Date.now() - g.at < 12 * 3600 * 1000) {
      console.warn('[本人確認] GAS が返事しないので、' + Math.round((Date.now() - g.at) / 60000) + '分前の確認で通します');
      return Object.assign({}, g.info, { owner: false, admin: false, stf: 0, stale: true });
    }
    return null;
  }

  const info = {
    verified: typeof j.exists === 'boolean',
    owner: j.owner === true,
    admin: j.admin === true || String(j.rank || '') === 'Admin',
    stf: j.owner === true ? 4 : Math.max(0, Math.min(3, Math.floor(Number(j.stf)) || (String(j.rank || '') === 'Admin' ? 3 : 0))), pk: Math.max(0, Math.min(4, Math.floor(Number(j.pk)) || 0)), as: String(j.as || '').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 20), hid: j.hid === true, mark: /^[HMAO]$/.test(String(j.mark)) ? j.mark : j.mark === undefined ? -1 : Math.max(0, Math.min(4, Math.floor(Number(j.mark)) || 0)),   // ★ver.86：hid＝運営だと見せない、mark＝名前の横の印（-1 は古い GAS） ★ver.85：運営のランク（1 Helper ／ 2 Mod ／ 3 Admin ／ 4 Owner）・買ったランク（1〜4）
    exists: j.exists === true,
    name: String(j.name || ''),
    banned: j.banned === true,
    banReason: String(j.banReason || '')
  };

  fxOwnerCache.set(id, { info: info, at: now });
  if (info.verified) { fxIdGood.delete(id); fxIdGood.set(id, { info: info, at: now }); if (fxIdGood.size > 5000) fxIdGood.delete(fxIdGood.keys().next().value); }
  return info;
}
// ★ver.47：入場パス（この端末で本人確認ができた印。3日間）。次から GAS を待たずに入れて、確認は入ったあとに裏でする
//   パスには DeviceID そのものは入れない（ハッシュだけ）。署名はサーバーだけが知っている鍵（TRADE_SECRET から作る）
const FX_TOK_MS = 3 * 24 * 3600 * 1000;
const fxTokRevoked = new Set();   // 裏の確認で BAN・未登録と分かった人（パスを使えなくする）
let fxTokKey0 = null;
const fxTokKey = () => fxTokKey0 || (fxTokKey0 = crypto.createHash('sha256').update(String(TRADE_SECRET || '') + '|fxIdTok|v1').digest());   // 鍵（TRADE_SECRET から作る。最初に使う時に1回だけ）
const fxB64u = (buf) => buf.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fxIdHash = (id) => fxB64u(crypto.createHash('sha256').update('fxid|' + String(id)).digest()).slice(0, 22);
const fxTokSig = (body) => fxB64u(crypto.createHmac('sha256', fxTokKey()).update(body).digest()).slice(0, 32);
function fxTokMake(id, name) {
  if (!TRADE_SECRET) return '';
  const body = fxB64u(Buffer.from(JSON.stringify({ h: fxIdHash(id), n: String(name || '').slice(0, 24), e: Date.now() + FX_TOK_MS }), 'utf8'));
  return body + '.' + fxTokSig(body);
}
function fxTokCheck(tok, id) {
  try {
    if (!TRADE_SECRET || typeof tok !== 'string' || tok.length > 400 || fxTokRevoked.has(String(id))) return null;
    const i = tok.indexOf('.'); if (i < 1) return null;
    const body = tok.slice(0, i), sig = tok.slice(i + 1), want = fxTokSig(body);
    if (sig.length !== want.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want))) return null;
    const o = JSON.parse(Buffer.from(body.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8'));
    if (!o || o.h !== fxIdHash(id) || !(o.e > Date.now()) || typeof o.n !== 'string' || !o.n.trim()) return null;
    return o;
  } catch (e) { return null; }
}
async function fxIsOwnerId(deviceId, fresh) { const i = await fxIdentity(deviceId, fresh); return !!(i && i.owner); }


const TRADE_SECRET = 'Kinoko2013D';




// ★ver.32：武器の「台帳」。Owner の画面から「ほんとうにある武器の名前」を教えてもらい（fxWeaponReg）、台帳にない名前の武器は、ダメージ・発射・振りに使えない
//   （ブックマークレットなどで、勝手に作った武器を使う人への対策）。Owner が一度つながるまでは、台帳がないので何も止めない。false にすると、チェックを全部やめる
const FX_WEAPON_GUARD = true;
let fxWeaponIds = null;
const FX_WEAPON_EXTRA = new Set(['mn_blade', 'mn_laser', 'mn_grav', 'mn_meteor', 'mn_usagi', 'sky_anchor', 'sky_steam', 'sky_gear', 'sky_tesla', 'sky_harpoon', 'sky_parasol', 'sky_cutlass', 'sky_signal', 'xmas_cane', 'xmas_snow', 'xmas_bell', 'xmas_rudolph', 'xmas_gift', 'xmas_tree', 'prod_sen', 'prod_hoshi', 'prod_toki', 'prod_kori', 'prod_yoen', 'prod_umi', 'prod_yami', 'prod_masu', 'prod_sai', 'prod_hana', 'prox_ryu', 'prox_tsuki', 'prox_ken', 'prox_roku', 'prox_kobu', 'prox_santa', 'aa_sam', 'aa_swarm', 'aa_ciws', 'aa_flak', 'aa_gravity', 'aa_chain', 'aa_sky', 'aa_gale', 'aa_remote', 'kami_pm_jigen', 'kami_pm_gouka', 'kami_pm_void', 'kami_pm_claw', 'kami_pm_twin', 'kami_pm_reaper', 'kami_pm_raijin', 'kami_pm_giga', 'jet_gun', 'jet_laser', 'jet_rocket', 'jet_bomb', 'tank_gun', 'tank_mg', 'vh_ram', 'pistol', 'bow', 'plane_gun', 'plane_bomb', 'heli_missile', 'kb_stick', 'banrod', 'turret', 'mine', 'fist', 'punch', 'melee', 'pet_peck', 'pet_shot', 'pet_skill', 'pet_arms', 'item_fx83_map', 'item_fx83_feather', 'item_fx93_grab', 'pronuke', 'prostab', 'prorailgun', 'proremote', 'prometeor', 'prorod', 'problackhole', 'prosweep', 'profreeze', 'prothunder', 'procarpet', 'protsunami', 'proquake', 'provolcano', 'prostars', 'protornado', 'uzi', 'usp', 'aug', 'svd', 'vss', 'mg42', 'm1887', 'frypan', 'cd_sword', 'back_dagger', 'pin_rifle', 'tempo_rifle', 'pat_rifle']);   // ★ver.38：ペットの攻撃の名前も通す   // 台帳に入っていなくても、いつも通す名前（飛行機・ヘリ・BAN杖など、決まった名前）
const FX_ITEMFLAG_WEAPONS = new Set(['plane_gun', 'plane_bomb', 'heli_missile']);   // ★ver.33：不正アイテムの疑いがある人が、ダメージを出せなくなる武器
const FX_ITEMFLAG_MS = 30 * 60 * 1000;                                              // その「疑い」が続く時間（つなぎ直すと、消えます。でも、またズルをすればすぐ付きます）
// 🗒️ ★ver.33：不正ログ。ログに出すのと同時に、GAS を通して、スプレッドシートの「不正ログ」タブに保存します（GAS を入れていなくても、ゲームは普通に動きます）
const FX_CHEATLOG_ON = true;
const fxCheatQ = [], fxCheatSeen = new Map();
function fxCheatLog(p, kind, detail, world) {
  try {
    if (!p) return;
    const id = String(p.id || ''), name = String(p.name || '').slice(0, 40), now = Date.now();
    kind = String(kind || '').slice(0, 40); detail = String(detail || '').slice(0, 200);
    const key = id + '|' + kind + '|' + detail;
    if ((fxCheatSeen.get(key) || 0) > now - 60000) return;   // 同じ人の同じ内容は、1分に1回だけ
    if (fxCheatSeen.size > 3000) fxCheatSeen.clear();
    fxCheatSeen.set(key, now);
    console.warn('[不正ログ] ' + name + ' | ' + kind + ' | ' + detail);
    if (FX_CHEATLOG_ON && GAS_URL && fxCheatQ.length < 200) fxCheatQ.push({ t: now, name: name, id: id, kind: kind, detail: detail, world: String(world || '').slice(0, 30), tries: 0 });
  } catch (e) {}
}
async function fxCheatFlush() {
  if (!fxCheatQ.length || !GAS_URL) return;
  const rows = fxCheatQ.splice(0, 20);
  const j = await fxGasPost({ action: 'fpsCheatLog', rows: rows.map((r) => ({ t: r.t, name: r.name, id: r.id, kind: r.kind, detail: r.detail, world: r.world })) });
  if (j && j.status === 'success') return;
  const back = rows.filter((r) => ++r.tries <= 3);   // 書けなかった時は、あと3回までやり直す（GAS がまだ新しくなっていない時は、そのうちあきらめる）
  if (fxCheatQ.length + back.length <= 200) fxCheatQ.unshift(...back);
}
setInterval(() => { fxCheatFlush().catch(() => {}); }, 5000);

// ==========================================
// 📎 ★ver.63：チャットの画像・ファイル
//   ・中身は、このサーバーのメモリに 10分だけ置く（GAS にも、ほかのどこにも保存しない）。いっぱいになったら、古い物から消える
//   ・流れ：fxFileAsk（送っていい？）→ fxFileGo（1回だけ使える送り先）→ POST /fxfile/送り先 → みんなに fxFileMsg
//   ・ゲームの通信とは別の道（HTTP）で送るので、送っている間も位置などが止まらない
//   ・クールダウン：画像15秒・GIF30秒・ファイル60秒。ミュート中は送れない。Owner・Admin は だれの物でも消せる。3人が通報したら自動で消える
// ==========================================
const FXF_KEEP_MS = 10 * 60000, FXF_POOL = 48 * 1048576;   // 置いておく時間／全部の合計（Render の無料プランのメモリは 512MB）
const FXF_LIM = { img: { max: 900 * 1024, cd: 15000, n: '画像' }, gif: { max: 3 * 1048576, cd: 30000, n: 'GIF' }, file: { max: 5 * 1048576, cd: 60000, n: 'ファイル' } };
const FXF_EXT_RE = /^(txt|md|csv|json|pdf|zip|mp3|m4a|wav|ogg|mp4|mov|webm|docx|xlsx|pptx|mcworld|mcpack|mcaddon)$/;
const FXF_BAD_IN_ZIP = /\.(exe|scr|com|pif|bat|cmd|ps1|vbs|vbe|js|jse|wsf|wsh|hta|msi|msp|jar|apk|ipa|lnk|url|reg|dll|sys|cpl|app|dmg|pkg|command|sh|html?|svg|zip|rar|7z|tar|gz|iso|img)$/i;
const FXF_BAD_IN_MC = /\.(exe|scr|com|pif|bat|cmd|ps1|vbs|vbe|wsf|wsh|hta|msi|msp|jar|apk|lnk|reg|dll|cpl|command|sh)$/i;   // マイクラのアドオンは、中に js や zip が入るのがふつう
const FXF = { on: 'all', items: new Map(), ups: new Map(), cd: new Map(), ip: new Map(), used: 0 };   // on：all＝みんな／admin＝Owner・Adminだけ／off＝だれも送れない
function fxfDrop(id, why) { const it = FXF.items.get(id); if (!it) return false; FXF.items.delete(id); FXF.used -= it.size; if (why) { try { it.cast('fxFileGone', { id: id, why: why }); } catch (e) {} } return true; }
function fxfSweep() {
  const now = Date.now();
  FXF.items.forEach((it, id) => { if (it.until <= now) fxfDrop(id, 'time'); });
  FXF.ups.forEach((u, k) => { if (u.until <= now && !u.busy) FXF.ups.delete(k); });
  FXF.cd.forEach((c, k) => { if (c.until <= now) FXF.cd.delete(k); });
  FXF.ip.forEach((r, k) => { if (now - r.at > 120000) FXF.ip.delete(k); });
}
setInterval(fxfSweep, 20000);
function fxfName(s, ext) { s = String(s || '').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u206f\\\/:*?"<>|]/g, '').trim(); s = s.replace(/\.[^.]{0,12}$/, '').slice(0, 48).trim() || 'file'; return s + '.' + ext; }
function fxfAsk(key, d) {   // 送ってよいか → { ok, up } か { ok:false, why, wait }
  const now = Date.now(), k = String(d.k || ''), L = Object.prototype.hasOwnProperty.call(FXF_LIM, k) ? FXF_LIM[k] : null; if (!L) return { ok: false, why: 'その種類は送れません' };
  const c = FXF.cd.get(key); if (c && c.until > now) return { ok: false, why: 'cd', wait: c.until - now };
  const n = Math.floor(Number(d.n)), t = k === 'file' ? 0 : Math.floor(Number(d.t)); if (!(n > 0) || !(t >= 0)) return { ok: false, why: 'ファイルが空っぽです' };
  if (n > L.max) return { ok: false, perm: true, why: L.n + 'は ' + (L.max >= 1048576 ? (L.max / 1048576) + 'MB' : Math.round(L.max / 1024) + 'KB') + ' までです' };
  if (k !== 'file' && (t < 60 || t > 90 * 1024)) return { ok: false, why: '画像を小さくできませんでした' };
  let ext = k === 'file' ? String(d.ext || '').toLowerCase() : ''; if (k === 'file' && !FXF_EXT_RE.test(ext)) return { ok: false, perm: true, why: 'この種類のファイルは送れません（.' + ext.replace(/[^a-z0-9]/g, '').slice(0, 10) + '）' };
  let mine = 0; FXF.ups.forEach((u) => { if (u.key === key && u.until > now) mine++; }); if (mine) return { ok: false, why: '前の送信が終わるまで、待ってください' };
  if (FXF.ups.size >= 6) return { ok: false, why: 'いま、ほかの人が送っています。少し待ってください', wait: 4000 };
  const up = crypto.randomBytes(18).toString('base64url');
  FXF.ups.set(up, { key: key, k: k, n: n, t: t, ext: ext, name: String(d.name || ''), until: now + 60000, busy: false });
  return { ok: true, up: up };
}
function fxfDims(b) {   // 画像の種類と、大きさを中身から読む（うその大きさ・ちがう中身は受け取らない）
  if (b.length > 24 && b.readUInt32BE(0) === 0x89504E47 && b.toString('latin1', 12, 16) === 'IHDR') return { m: 'image/png', w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  if (b.length > 12 && /^GIF8[79]a$/.test(b.toString('latin1', 0, 6))) return { m: 'image/gif', w: b.readUInt16LE(6), h: b.readUInt16LE(8) };
  if (b.length > 20 && b[0] === 0xFF && b[1] === 0xD8 && b[2] === 0xFF) {
    let i = 2; while (i + 9 < b.length) { if (b[i] !== 0xFF) { i++; continue; } const c = b[i + 1]; if (c === 0xFF) { i++; continue; } if (c === 0x01 || (c >= 0xD0 && c <= 0xD9)) { i += 2; continue; } if (c >= 0xC0 && c <= 0xCF && c !== 0xC4 && c !== 0xC8 && c !== 0xCC) return { m: 'image/jpeg', w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) }; const L = b.readUInt16BE(i + 2); if (L < 2) return null; i += 2 + L; }
  }
  return null;
}
function fxfZipBad(b, mc) {   // zip の中の一覧を見て、あぶない物（プログラムなど）が入っていたら、その名前を返す
  let n = 0; for (let i = b.length - 22; i >= Math.max(0, b.length - 66000); i--) if (b.readUInt32LE(i) === 0x06054b50) { let p = b.readUInt32LE(i + 16); const cnt = b.readUInt16LE(i + 10); for (; n < cnt && n < 20000; n++) { if (p + 46 > b.length || b.readUInt32LE(p) !== 0x02014b50) return '？'; const a = b.readUInt16LE(p + 28), x = b.readUInt16LE(p + 30), c = b.readUInt16LE(p + 32), nm = b.toString('utf8', p + 46, p + 46 + a); if (b.readUInt16LE(p + 8) & 1) return 'かぎつきの zip'; if ((mc ? FXF_BAD_IN_MC : FXF_BAD_IN_ZIP).test(nm)) return nm.split(/[\\\/]/).pop().slice(-40); p += 46 + a + x + c; } return ''; }
  return '？';
}
function fxfFileBad(b, ext) {   // 名前と中身が合っているか。'' ＝ OK
  const h = b.toString('latin1', 0, 12), no = '中身と種類（.' + ext + '）が合っていません';
  if (/^MZ|^\x7fELF|^#!/.test(h) || /^(\xfe\xed\xfa|\xcf\xfa\xed\xfe|\xce\xfa\xed\xfe|\xca\xfe\xba\xbe)/.test(h)) return 'プログラムのファイルは送れません';
  switch (ext) {
    case 'txt': case 'md': case 'csv': case 'json': { const s = b.subarray(0, 8192); if (s.includes(0) && !/^\xff\xfe|^\xfe\xff/.test(h)) return no; return ''; }
    case 'pdf': return b.subarray(0, 1024).includes('%PDF') ? '' : no;
    case 'mp3': return /^ID3/.test(h) || (b[0] === 0xFF && (b[1] & 0xE0) === 0xE0) ? '' : no;
    case 'm4a': case 'mp4': case 'mov': return /^(ftyp|moov|mdat|wide|free|skip)$/.test(h.slice(4, 8)) ? '' : no;
    case 'wav': return /^RIFF/.test(h) ? '' : no;
    case 'ogg': return /^OggS/.test(h) ? '' : no;
    case 'webm': return /^\x1a\x45\xdf\xa3/.test(h) ? '' : no;
    default: { if (!/^PK\x03\x04/.test(h)) return no; const office = /^(docx|xlsx|pptx)$/.test(ext), z = office ? '' : fxfZipBad(b, /^mc/.test(ext)); return z ? 'zip の中に、送れない物が入っています（' + z + '）' : ''; }
  }
}
function fxfPost(req, res) {
  const no = function (code, why) { try { if (!res.headersSent) res.status(code).json({ ok: false, why: why, perm: code === 413 || code === 415 }); } catch (e) {} };
  const tok = String(req.params.up || ''), u = FXF.ups.get(tok);
  if (!originOk(req.headers.origin) || ipBanned(ipKey(ipOf(req)))) return no(403, '送れません');
  if (!u || u.busy || u.until < Date.now()) return no(410, '時間切れです。もう一度送ってください');
  const want = u.t + u.n, len = Number(req.headers['content-length']); if (len !== want) { FXF.ups.delete(tok); return no(413, '大きさが合いません'); }
  u.busy = true; const parts = []; let got = 0, done = false;
  const end = function (code, why) { if (done) return; done = true; clearTimeout(tm); FXF.ups.delete(tok); if (code) { no(code, why); if (!req.complete) { try { req.destroy(); } catch (e) {} } } };
  const tm = setTimeout(function () { end(408, '通信がおそくて、送れませんでした'); }, 90000);
  req.on('data', function (c) { if (done) return; got += c.length; if (got > want) return end(413, '大きさが合いません'); parts.push(c); });
  req.on('error', function () { end(400, '通信が切れました'); }); req.on('aborted', function () { end(400, '通信が切れました'); });
  req.on('end', function () {
    if (done) return; if (got !== want) return end(400, '通信が切れました');
    let buf, th = null; try { const all = Buffer.concat(parts); parts.length = 0; th = u.t ? all.subarray(0, u.t) : null; buf = all.subarray(u.t); } catch (e) { return end(500, 'サーバーのメモリが足りません'); }
    let mime = 'application/octet-stream', w = 0, h = 0, ext = u.ext, tm2 = '';
    if (u.k === 'file') { const bad = fxfFileBad(buf, ext); if (bad) return end(415, bad); }
    else {
      const a = fxfDims(buf), t = fxfDims(th); if (!a || !t || t.m === 'image/gif' || (u.k === 'gif') !== (a.m === 'image/gif')) return end(415, '画像の形がおかしいので、送れません');
      if (!(a.w > 0 && a.h > 0 && a.w <= 4096 && a.h <= 4096 && a.w * a.h <= 9e6) || !(t.w > 0 && t.h > 0 && t.w <= 640 && t.h <= 640)) return end(415, '画像が大きすぎます');
      mime = a.m; tm2 = t.m; w = a.w; h = a.h; ext = a.m === 'image/gif' ? 'gif' : a.m === 'image/png' ? 'png' : 'jpg';
    }
    fxfSweep(); while (FXF.used + want > FXF_POOL && FXF.items.size) fxfDrop(FXF.items.keys().next().value, 'full');
    const id = crypto.randomBytes(16).toString('base64url'), now = Date.now();
    FXF.items.set(id, { key: u.key, by: u.by, cast: u.cast, buf: buf, th: th, mime: mime, tmime: tm2, name: fxfName(u.name, ext), size: want, until: now + FXF_KEEP_MS, rep: new Set() }); FXF.used += want;
    FXF.cd.set(u.key, { until: now + FXF_LIM[u.k].cd });
    done = true; clearTimeout(tm); FXF.ups.delete(tok);
    try { u.cast('fxFileMsg', { id: id, k: u.k, name: u.by, sid: u.sid, w: w, h: h, n: u.n, ext: ext, fn: FXF.items.get(id).name, left: FXF_KEEP_MS }); } catch (e) {}
    console.log('[ファイル] ' + u.by + '：' + FXF_LIM[u.k].n + ' ' + Math.round(want / 1024) + 'KB（合計 ' + (FXF.used / 1048576).toFixed(1) + 'MB・' + FXF.items.size + '個）');
    try { res.json({ ok: true, id: id, cd: FXF_LIM[u.k].cd }); } catch (e) {}
  });
}
function fxfGet(req, res) {
  if (!originOk(req.headers.origin)) return res.status(403).end();
  const ipk = ipKey(ipOf(req)), now = Date.now(), it = FXF.items.get(String(req.params.id || '')), small = req.params.part === 't';
  const r = FXF.ip.get(ipk) || { t: 0, b: 0, at: now }; if (now - r.at > 60000) { r.t = 0; r.b = 0; r.at = now; } FXF.ip.set(ipk, r);
  if (++r.t > 240 || r.b > 80 * 1048576) return res.status(429).end();   // 1分に 240回・80MB まで（いたずら防止）
  if (!it || it.until <= now || ipBanned(ipk)) return res.status(404).end();
  const b = small && it.th ? it.th : it.buf; r.b += b.length;
  res.setHeader('Content-Type', small && it.th ? it.tmime : it.mime); res.setHeader('Content-Length', b.length); res.setHeader('Cache-Control', 'private, max-age=600');
  res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox"); res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
  res.setHeader('Content-Disposition', (it.th ? 'inline' : 'attachment') + "; filename*=UTF-8''" + encodeURIComponent(it.name).replace(/['()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase()));
  res.end(b);
}
function fxfSaveKey(mutes) { const m = mutes.get('x:file'); if (m && /^(admin|off)$/.test(m.reason)) FXF.on = m.reason; }   // /media の設定は、ミュートの記録といっしょに GAS に残す

// ==========================================
// 👥 ★ver.64：チーム（/team の作り直し）。前の「4.5秒ごとに GAS へ聞く」はやめて、ぜんぶサーバーで持つ。全ワールド共通
//   ・保存：サーバー保存のキー「teams」（GAS は変えなくてよい）。前のチームは、その人が入った時に1回だけ引きつぐ
//   ・メンバーの deviceid は、画面には絶対に送らない（チームの中だけの短い番号 i を使う）
//   ・味方どうしの攻撃は当たらない（チームの設定で変えられる。決闘中は当たる）
//   ・偽物プレイヤーへのさそいは、返事をしない人と同じ（1分で時間切れ）
// ==========================================
const TM_MAX = 8, TM_TEAMS = 500, TM_INV_MS = 60000, TM_REQ_MS = 10 * 60000, TM_FLAG_MS = 10 * 60000;
// 🪪 ★ver.78：/nick の名前を覚えておく（アカウント → 名前と時刻）。前は、回線が一瞬切れて つなぎ直しただけで、だまって本当の名前にもどっていた
const STF_NAME = ['', 'Helper', 'Mod', 'Admin', 'Owner'], STF_MUTE = [0, 30 * 60000, 7 * 86400000, 30 * 86400000, 365 * 86400000], KICKED = new Map();   // ★ver.85：運営のランク。KICKED＝退出させられた人（1分は入れない）
const asOf = (p, d) => (p && p.as) || (p && p.hid ? '運営' : d);   // ★ver.88：相手に出る名前（自分で決めていればそれ。かくしている人は「運営」）
const stfLog = (by, lv, act, to, memo) => { console.log('[運営] ' + by + '（' + STF_NAME[lv] + '）' + act + '：' + to + (memo ? '（' + memo + '）' : '')); fxGasPost({ action: 'stSrv', secret: TRADE_SECRET, by: by, rank: STF_NAME[lv], act: '銃ゲー：' + act, to: to, memo: memo || '' }).catch(() => {}); };
// 🎁 ランクの補給：1日1回（日本時間の0時で変わる）
const RKK = { d: '', s: new Set(), t: null }, RKK_L = [null, [['bandage', 2], ['onigiri', 2]], [['bandage', 3], ['medkit', 1], ['energy_drink', 1]], [['medkit', 2], ['energy_drink', 2], ['armor_plate', 1], ['golden_apple', 1]], [['medkit', 3], ['energy_drink', 2], ['armor_plate', 1], ['golden_apple', 2], ['firework', 5]]];
const rkkDay = () => new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10), rkkTurn = () => { const d = rkkDay(); if (RKK.d !== d) { RKK.d = d; RKK.s.clear(); } };
const NICKS = new Map(), NICK_MS = 12 * 3600000;
function nickPut(id, n) { NICKS.delete(String(id)); if (n) NICKS.set(String(id), { n: n, at: Date.now() }); while (NICKS.size > 50) NICKS.delete(NICKS.keys().next().value); }
function nickBack(p, id, players, sid) {   // 入った時：前の /nick の続きにする（同じ名前の人がいたら、うしろに数字をつける）
  const q = NICKS.get(String(id)); if (!q) return; if (Date.now() - q.at > NICK_MS) { NICKS.delete(String(id)); return; }
  const used = (n) => Object.keys(players).some((s) => s !== sid && players[s].id !== id && String(players[s].name || '').toLowerCase() === n.toLowerCase()); if (q.n.toLowerCase() === String(p.name).toLowerCase()) return;
  let n = q.n; for (let i = 2; used(n) && i < 30; i++) n = q.n.slice(0, 14) + i; p.nickReal = p.name; p.name = n; q.at = Date.now();
}
const TM = { T: new Map(), of: new Map(), imp: new Set(), inv: [], req: [], W: new Set(), loaded: false, dirty: false, saving: false, set: null, t: null, tagT: null, seq: 0 };
const tmLow = (s) => String(s == null ? '' : s).trim().toLowerCase();
const tmKeyOf = (p) => tmLow(p && p.id);
const tmText = (s, n) => Array.from(String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f<>\u200b-\u200f\u202a-\u202e\u2060-\u206f\ufeff]/g, '').replace(/\s+/g, ' ').trim()).slice(0, n).join('');
const tmTeam = (key) => { const id = key && TM.of.get(key); return (id && TM.T.get(id)) || null; };
const tmMem = (t, key) => t.mem.find((m) => m.k === key) || null;
const tmCan = (t, key) => t.lead === key || !!(tmMem(t, key) || {}).sub;
const tmInt = (v, max, d) => { const n = Math.floor(Number(v)); return n >= 0 && n <= max ? n : d; };
const tmRand = (used) => { let s; do s = Math.random().toString(36).slice(2, 7); while (s.length < 5 || used(s)); return s; };
const tmName = (p) => String((p && (p.nickReal || p.name)) || 'プレイヤー').slice(0, 24);
function tmOnline() { const m = new Map(); TM.W.forEach((w) => { for (const sid in w.players) { const p = w.players[sid]; if (p && p.id) m.set(tmKeyOf(p), { w: w, sid: sid, p: p }); } }); return m; }
const tmReqs = (t) => { const now = Date.now(); TM.req = TM.req.filter((r) => r.until > now); return TM.req.filter((r) => r.t === t.id); };
function tmView(t, key, on) {   // その人に見せる形（deviceid は入れない）
  const me = on.get(key), now = Date.now(), f = t.flag && t.flag.until > now && me && t.flag.w === me.w ? t.flag : null;
  return {
    id: t.id, name: t.name, tag: t.tag, c: t.c, e: t.e, rule: t.rule, ff: t.ff ? 1 : 0, note: t.note, kills: t.kills, made: t.made,
    me: (tmMem(t, key) || {}).i || '', boss: t.lead === key ? 1 : 0, can: tmCan(t, key) ? 1 : 0, max: TM_MAX,
    mem: t.mem.map((m) => { const o = on.get(m.k), v = !!(o && !o.p.invis && (!o.p.nickReal || m.k === key)), here = v && me && o.w === me.w; return { i: m.i, n: v ? String(o.p.name || m.n).slice(0, 24) : m.n, k: m.kills, lead: t.lead === m.k ? 1 : 0, sub: m.sub ? 1 : 0, on: v ? 1 : 0, sid: here ? o.sid : '', w: v && !here ? o.w.name : '' }; }),
    req: tmCan(t, key) ? tmReqs(t).map((r) => ({ i: r.i, n: r.n })) : [],
    flag: f ? { x: f.x, y: f.y, z: f.z, n: f.n, ms: f.until - now } : null
  };
}
const tmSend = (o, ev, d) => { try { o.w.io.to(o.sid).emit(ev, d); } catch (e) {} };
function tmPush(t) { t.pushAt = Date.now(); clearTimeout(t.pushT); t.pushT = null; const on = tmOnline(); t.mem.forEach((m) => { const o = on.get(m.k); if (o) tmSend(o, 'fxTeamMe', { t: tmView(t, m.k, on) }); }); }
function tmPushSoon(t) { if (t.pushT) return; t.pushT = setTimeout(() => { t.pushT = null; if (TM.T.has(t.id)) tmPush(t); }, Math.max(150, 1500 - (Date.now() - (t.pushAt || 0)))); }
function tmNote(t, msg, but, kind) { const on = tmOnline(); t.mem.forEach((m) => { if (m.k === but) return; const o = on.get(m.k); if (o) tmSend(o, 'fxTeamNote', { msg: msg, k: kind || '' }); }); }
function tmTell(key, msg, kind) { const o = tmOnline().get(key); if (o) tmSend(o, 'fxTeamNote', { msg: msg, k: kind || '' }); }
function tmTags(w) { const o = {}; for (const sid in w.players) { const p = w.players[sid]; if (!p || p.invis || p.nickReal) continue; const t = tmTeam(tmKeyOf(p)); if (t) o[sid] = [t.tag, t.c, t.e, t.id]; } return o; }
function tmTagsSoon() { if (TM.tagT) return; TM.tagT = setTimeout(() => { TM.tagT = null; TM.W.forEach((w) => { const d = tmTags(w), s = JSON.stringify(d); if (s === w.tagS) return; w.tagS = s; try { w.io.emit('fxTeamTags', { m: d }); } catch (e) {} }); }, 400); }
function tmList() {
  const on = tmOnline(), L = [];
  TM.T.forEach((t) => { let n = 0; t.mem.forEach((m) => { const o = on.get(m.k); if (o && !o.p.invis && !o.p.nickReal) n++; }); L.push({ id: t.id, name: t.name, tag: t.tag, c: t.c, e: t.e, n: t.mem.length, on: n, rule: t.rule, k: t.kills, note: t.note }); });
  L.sort((a, b) => (b.on > 0) - (a.on > 0) || b.k - a.k || b.n - a.n); return L.slice(0, 80);
}
function tmDirty(slow) { TM.dirty = true; if (TM.t && !slow) { clearTimeout(TM.t); TM.t = null; } if (!TM.t) TM.t = setTimeout(() => { TM.t = null; tmFlush().catch(() => {}); }, slow ? 180000 : 6000); }
async function tmFlush() {
  if (!TM.dirty || !TM.loaded || !TM.set || TM.saving) return true;
  TM.saving = true; TM.dirty = false; let ok = false;
  try { ok = await TM.set('teams', tmDump()); } catch (e) { ok = false; }
  TM.saving = false; if (!ok) { TM.dirty = true; if (!TM.t) TM.t = setTimeout(() => { TM.t = null; tmFlush().catch(() => {}); }, 60000); }
  return ok;
}
function tmDump() { return JSON.stringify({ v: 1, t: Array.from(TM.T.values()).map((t) => [t.id, t.name, t.tag, t.c, t.e, t.rule, t.ff ? 1 : 0, t.note, t.kills, t.made, t.lead, t.mem.map((m) => [m.k, m.i, m.n, m.sub ? 1 : 0, m.kills, m.at]), t.old || '']), imp: Array.from(TM.imp).slice(-4000) }); }
function tmRestore(str) {
  let n = 0;
  try {
    const d = JSON.parse(str || '{}');
    (Array.isArray(d.imp) ? d.imp : []).forEach((k) => TM.imp.add(String(k)));
    (Array.isArray(d.t) ? d.t : []).forEach((q) => {
      if (!Array.isArray(q) || TM.T.has(q[0])) return;
      const mem = (q[11] || []).filter((m) => m && m[0] && !TM.of.has(m[0])).map((m) => ({ k: String(m[0]), i: String(m[1]), n: String(m[2]).slice(0, 24), sub: !!m[3], kills: Number(m[4]) || 0, at: Number(m[5]) || 0 }));
      if (!mem.length) return;
      const t = { id: String(q[0]), name: tmText(q[1], 16) || 'チーム', tag: tmText(q[2], 4) || 'T', c: tmInt(q[3], 11, 0), e: tmInt(q[4], 15, 0), rule: /^(open|ask|invite)$/.test(q[5]) ? q[5] : 'ask', ff: !!q[6], note: tmText(q[7], 60), kills: Number(q[8]) || 0, made: Number(q[9]) || Date.now(), lead: String(q[10]), mem: mem, flag: null, old: String(q[12] || '') };
      if (!tmMem(t, t.lead)) t.lead = mem[0].k;
      TM.T.set(t.id, t); mem.forEach((m) => TM.of.set(m.k, t.id)); n++;
    });
  } catch (e) { console.warn('[チーム] 読みこみ', e && e.message); }
  TM.loaded = true; if (TM.dirty) tmDirty(); TM.T.forEach((t) => tmPushSoon(t)); tmTagsSoon();
  return n;
}
function tmCheck(d, t) {   // 名前・札・色・印を点検する（t＝いまのチーム。作る時は null）
  const o = { why: '' };
  o.name = d.name === undefined && t ? t.name : tmText(d.name, 16); if (!o.name) { o.why = 'チームの名前を入れてください'; return o; }
  const clash = (f, v) => { for (const x of TM.T.values()) if (x !== t && tmLow(x[f]) === tmLow(v)) return true; return false; };
  if (clash('name', o.name)) { o.why = '「' + o.name + '」は、もう使われています'; return o; }
  o.tag = d.tag === undefined && t ? t.tag : tmText(d.tag, 4).replace(/[\s\[\]]/g, '');
  if (!o.tag) { const b = Array.from(o.name.replace(/[\s\[\]]/g, '')).slice(0, 3).join('') || 'T'; o.tag = b; for (let i = 2; clash('tag', o.tag) && i < 100; i++) o.tag = Array.from(b).slice(0, i > 9 ? 2 : 3).join('') + i; }
  if (clash('tag', o.tag)) { o.why = '札の「' + o.tag + '」は、ほかのチームが使っています'; return o; }
  o.c = tmInt(d.c, 11, t ? t.c : 0); o.e = tmInt(d.e, 15, t ? t.e : 0); o.rule = /^(open|ask|invite)$/.test(d.rule) ? d.rule : (t ? t.rule : 'ask');
  return o;
}
function tmAdd(t, key, name) { if (TM.of.has(key) || t.mem.length >= TM_MAX) return false; t.mem.push({ k: key, i: tmRand((s) => t.mem.some((m) => m.i === s)), n: name, sub: false, kills: 0, at: Date.now() }); TM.of.set(key, t.id); TM.inv = TM.inv.filter((v) => v.k !== key); TM.req = TM.req.filter((r) => r.k !== key); tmDirty(); tmTagsSoon(); return true; }
function tmDel(t) { t.mem.forEach((m) => TM.of.delete(m.k)); TM.T.delete(t.id); clearTimeout(t.pushT); TM.inv = TM.inv.filter((v) => v.t !== t.id); TM.req = TM.req.filter((r) => r.t !== t.id); tmDirty(); tmTagsSoon(); }
function tmOut(t, key) {   // 1人抜ける。リーダーが抜けたら、副リーダー → 長くいる人の順に引きつぐ
  t.mem = t.mem.filter((m) => m.k !== key); TM.of.delete(key); tmDirty(); tmTagsSoon();
  if (!t.mem.length) { tmDel(t); return; }
  if (t.lead === key) { const n = t.mem.find((m) => m.sub) || t.mem[0]; t.lead = n.k; n.sub = false; tmNote(t, n.n + ' が新しいリーダーになりました'); }
  tmPush(t);
}
function tmJoined(t, key, name) { tmPush(t); tmNote(t, name + ' がチームに入りました', key, 'in'); }
function tmGoneMe(key) { const on = tmOnline(), o = on.get(key); if (o) tmSend(o, 'fxTeamMe', { t: null }); }
function tmKill(kp, vp) { const k = tmKeyOf(kp), t = tmTeam(k); if (!t || (vp && tmTeam(tmKeyOf(vp)) === t)) return; const m = tmMem(t, k); if (!m) return; m.kills++; t.kills++; tmDirty(true); tmPushSoon(t); }
function tmAlly(a, b) { const t = tmTeam(tmKeyOf(a)); return t && !t.ff && tmMem(t, tmKeyOf(b)) ? t : null; }   // 攻撃が当たらない味方か
function tmHello(w, sid, quiet) {   // ゲームに入った時（quiet＝画面から聞かれただけ）
  const p = w.players[sid]; if (!p) return; const key = tmKeyOf(p), t = tmTeam(key);
  try { w.io.to(sid).emit('fxTeamTags', { m: tmTags(w) }); } catch (e) {}
  if (t) { const m = tmMem(t, key), n = tmName(p); if (m.n !== n) { m.n = n; tmDirty(true); } tmPush(t); if (!p.invis && !p.nickReal && !quiet) tmNote(t, p.name + ' が来ました', key, 'on'); }
  else { try { w.io.to(sid).emit('fxTeamMe', { t: null }); } catch (e) {} if (!quiet) tmImport(w, sid, p, key).catch(() => {}); }
  tmTagsSoon();
}
function tmBye(key) { const t = tmTeam(key); if (t) tmPushSoon(t); tmTagsSoon(); }
async function tmImport(w, sid, p, key) {   // 前のチーム（GAS）を、1人1回だけ引きつぐ
  if (!GAS_URL || !TM.loaded || TM.imp.has(key)) return;
  const j = await fxGasPost({ action: 'fpsTeam', teamAction: 'get', id: p.id }, 15000); if (!j || j.status !== 'success') return;
  if (TM.imp.has(key)) return; TM.imp.add(key); tmDirty(true);
  const o = j.team; if (!o || !o.teamId || tmTeam(key)) return;
  let t = null; TM.T.forEach((x) => { if (x.old === String(o.teamId)) t = x; });
  if (!t) { const c = tmCheck({ name: o.name, c: Math.floor(Math.random() * 12), e: Math.floor(Math.random() * 16), rule: 'ask' }, null); if (c.why) { const c2 = tmCheck({ name: tmText(o.name, 13) + Math.floor(Math.random() * 90 + 10), rule: 'ask' }, null); if (c2.why) return; c.name = c2.name; c.tag = c2.tag; c.c = c2.c; c.e = c2.e; c.rule = 'ask'; } t = { id: 't' + tmRand((s) => TM.T.has('t' + s)), name: c.name, tag: c.tag, c: c.c, e: c.e, rule: 'ask', ff: false, note: '', kills: 0, made: Date.now(), lead: key, mem: [], flag: null, old: String(o.teamId) }; TM.T.set(t.id, t); }
  if (!tmAdd(t, key, tmName(p))) return; if (o.isLeader) t.lead = key; tmJoined(t, key, tmName(p)); tmTell(key, '前のチーム「' + t.name + '」を、新しいチームに引きつぎました');
}
function tmAct(w, sid, p, d) {   // ボタンを押した時の本体。返り＝{ ok, msg }
  const key = tmKeyOf(p), a = String(d.a || ''), now = Date.now(), t = tmTeam(key), nm = tmName(p);
  const ok = (msg, x) => Object.assign({ ok: 1, msg: msg || '' }, x || {}), no = (msg) => ({ ok: 0, msg: msg });
  if (a === 'list') return ok('', { list: tmList() });
  if (a === 'create') {
    if (t) return no('もうチームに入っています。新しく作る時は、先に抜けてください');
    if (TM.T.size >= TM_TEAMS) return no('チームの数がいっぱいです');
    const c = tmCheck(d, null); if (c.why) return no(c.why);
    const T = { id: 't' + tmRand((s) => TM.T.has('t' + s)), name: c.name, tag: c.tag, c: c.c, e: c.e, rule: c.rule, ff: false, note: '', kills: 0, made: now, lead: key, mem: [], flag: null, old: '' };
    TM.T.set(T.id, T); tmAdd(T, key, nm); TM.imp.add(key); tmPush(T); return ok('チーム「' + T.name + '」を作りました');
  }
  if (a === 'join' || a === 'accept') {
    const T = TM.T.get(String(d.id || '')); if (!T) return no('そのチームは、もうありません');
    if (t) return no(t === T ? 'もう入っています' : 'ほかのチームに入っています。先に抜けてください');
    if (T.mem.length >= TM_MAX) return no('「' + T.name + '」は満員です（' + TM_MAX + '人）');
    const iv = TM.inv.find((v) => v.k === key && v.t === T.id && v.until > now);
    if (iv || (a === 'join' && T.rule === 'open')) { if (!tmAdd(T, key, nm)) return no('入れませんでした'); TM.imp.add(key); tmJoined(T, key, String(p.name || nm)); return ok('「' + T.name + '」に入りました'); }
    if (a === 'accept') return no('さそいの時間が切れました。もう一度さそってもらってください');
    if (T.rule === 'invite') return no('「' + T.name + '」は、さそわれた人だけが入れます');
    const R = tmReqs(T); if (R.some((r) => r.k === key)) return no('もうおねがいしています。返事を待ってください'); if (R.length >= 20) return no('おねがいがいっぱいです。少し待ってください');
    TM.req.push({ i: tmRand((s) => TM.req.some((r) => r.i === s)), t: T.id, k: key, n: String(p.name || nm).slice(0, 24), until: now + TM_REQ_MS });
    tmPush(T); const on = tmOnline(); T.mem.forEach((m) => { if (tmCan(T, m.k)) { const o = on.get(m.k); if (o) tmSend(o, 'fxTeamNote', { msg: String(p.name || nm) + ' が、チームに入りたいそうです', k: 'req' }); } });
    return ok('「' + T.name + '」に、入りたいと伝えました');
  }
  if (a === 'decline') { const iv = TM.inv.find((v) => v.k === key && v.t === String(d.id || '')); if (iv) { TM.inv = TM.inv.filter((v) => v !== iv); tmTell(iv.by, String(p.name || nm) + ' は、今回は入らないそうです'); } return ok(''); }
  if (!t) return no('チームに入っていません');
  const me = tmMem(t, key), boss = t.lead === key, can = tmCan(t, key), who = t.mem.find((m) => m.i === String(d.i || '')) || null;
  if (a === 'invite') {
    if (!can && t.rule !== 'open') return no('さそえるのは、リーダーと副リーダーだけです');
    const ts = String(d.sid || ''), q = w.players[ts] && !w.players[ts].invis ? w.players[ts] : null, F = !q && w.fk ? w.fk() : null, f = F ? F.target(ts) : null;
    if ((!q && !f) || ts === sid) return no('その人は、いまこのワールドにいません');
    const tk = q ? tmKeyOf(q) : 'fk:' + ts, tn = String((q || f).name || '').slice(0, 24); if (q && tmMem(t, tk)) return no(tn + ' は、もうチームにいます'); if (q && tmTeam(tk)) return no(tn + ' は、ほかのチームに入っています');
    const P = TM.inv.filter((v) => v.t === t.id && v.until > now); if (P.some((v) => v.k === tk)) return no(tn + ' の返事を待っています'); if (t.mem.length + P.length >= TM_MAX) return no('これ以上はさそえません（' + TM_MAX + '人まで）');
    const iv = { t: t.id, k: tk, by: key, until: now + TM_INV_MS }; TM.inv.push(iv);
    if (q) w.io.to(ts).emit('fxTeamInv', { id: t.id, name: t.name, tag: t.tag, c: t.c, e: t.e, n: t.mem.length, max: TM_MAX, by: String(p.name || nm).slice(0, 24), ms: TM_INV_MS });
    setTimeout(() => { if (TM.inv.indexOf(iv) < 0) return; TM.inv = TM.inv.filter((v) => v !== iv); tmTell(key, tn + ' から、返事がありませんでした'); }, TM_INV_MS + 300);
    return ok(tn + ' をさそいました');
  }
  if (a === 'reqOk' || a === 'reqNo') {
    if (!can) return no('リーダーと副リーダーだけができます'); const r = tmReqs(t).find((x) => x.i === String(d.i || '')); if (!r) return no('そのおねがいは、もうありません');
    TM.req = TM.req.filter((x) => x !== r); if (a === 'reqNo') { tmPush(t); tmTell(r.k, '「' + t.name + '」には、今回は入れませんでした'); return ok(''); }
    if (tmTeam(r.k)) { tmPush(t); return no(r.n + ' は、ほかのチームに入りました'); } if (!tmAdd(t, r.k, r.n)) { tmPush(t); return no('満員です（' + TM_MAX + '人）'); }
    TM.imp.add(r.k); tmJoined(t, r.k, r.n); tmTell(r.k, '「' + t.name + '」に入りました', 'in'); return ok(r.n + ' が入りました');
  }
  if (a === 'leave') { const n = t.name; tmNote(t, nm + ' がチームを抜けました', key); tmOut(t, key); return ok('「' + n + '」を抜けました', { gone: 1 }); }
  if (a === 'kick') { if (!who || who === me) return no('その人は、チームにいません'); if (!can || who.k === t.lead || (who.sub && !boss)) return no('その人は、外せません'); const k = who.k, n = who.n; tmOut(t, k); tmGoneMe(k); tmTell(k, '「' + t.name + '」から外れました'); tmNote(t, n + ' がチームから外れました', key); return ok(n + ' を外しました'); }
  if (a === 'lead') { if (!boss) return no('リーダーだけができます'); if (!who || who === me) return no('その人は、チームにいません'); t.lead = who.k; who.sub = false; me.sub = true; tmDirty(); tmPush(t); tmNote(t, who.n + ' が新しいリーダーになりました', key); return ok(who.n + ' をリーダーにしました'); }
  if (a === 'sub') { if (!boss) return no('リーダーだけができます'); if (!who || who === me) return no('その人は、チームにいません'); who.sub = !who.sub; tmDirty(); tmPush(t); tmTell(who.k, who.sub ? '副リーダーになりました' : '副リーダーではなくなりました'); return ok(who.n + (who.sub ? ' を副リーダーにしました' : ' の副リーダーを外しました')); }
  if (a === 'set') {
    if (!boss) return no('リーダーだけが変えられます'); const c = tmCheck(d, t); if (c.why) return no(c.why);
    t.name = c.name; t.tag = c.tag; t.c = c.c; t.e = c.e; t.rule = c.rule; if (d.ff !== undefined) t.ff = !!Number(d.ff); if (d.note !== undefined) t.note = tmText(d.note, 60);
    tmDirty(); tmTagsSoon(); tmPush(t); return ok('保存しました');
  }
  if (a === 'flag') { if (!can) return no('旗を立てられるのは、リーダーと副リーダーです'); const x = Number(d.x), y = Number(d.y), z = Number(d.z); if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z) || Math.hypot(x - p.x, z - p.z) > 400) return no('そこには立てられません'); t.flag = { w: w, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, z: Math.round(z * 10) / 10, n: String(p.name || nm), until: now + TM_FLAG_MS }; tmPush(t); tmNote(t, String(p.name || nm) + ' が、集合の旗を立てました', key, 'flag'); return ok('集合の旗を立てました（10分）'); }
  if (a === 'flagOff') { if (!can) return no('リーダーと副リーダーだけができます'); t.flag = null; tmPush(t); return ok('旗を片づけました'); }
  if (a === 'disband') { if (!boss) return no('リーダーだけができます'); const n = t.name, ks = t.mem.map((m) => m.k); tmNote(t, 'チーム「' + n + '」は解散しました', key); tmDel(t); ks.forEach(tmGoneMe); return ok('「' + n + '」を解散しました', { gone: 1 }); }
  return no('できませんでした');
}
function tmAdm(id) { const t = TM.T.get(String(id || '')); if (!t) return { ok: 0, msg: 'そのチームは、もうありません' }; const n = t.name, ks = t.mem.map((m) => m.k); tmNote(t, 'チーム「' + n + '」は、Owner が解散しました'); tmDel(t); ks.forEach(tmGoneMe); return { ok: 1, msg: '「' + n + '」を解散しました', list: tmList() }; }

// ==========================================
// 🛩️ ★ver.65：戦闘機と戦車（格納庫）・⏳ AFK ZONE
//   ・手に入れた機体は、その人の「格納庫」にずっと残る（サーバー保存のキー「garage」。GAS は変えなくてよい）。全ワールド共通
//   ・レアな箱を開けた時に、サーバーが抽選する（画面のプログラムを書きかえても、増やせない）
//   ・同じ機体がまた出たら ★ が上がる（5まで）。戦闘機10種・戦車4種をそろえると、かくし機体
//   ・持っていない機体の位置・攻撃は、受け付けない
// ==========================================
const VH_JETS = ['f22', 'su57', 'j20', 'rafale', 'gripen', 'f2', 'harrier', 'tornado', 'a10', 'zero'], VH_TANKS = ['type10', 'leo2', 'abrams', 'leclerc'], VH_HID = ['x00', 'raitei'];
const VH_ODD = ['b2', 'sr71', 'f117', 'x29', 'avro', 'bv141', 'xf5u', 'ekrano', 'osprey'];   // ★ver.75：珍しい形の飛行機（全部そろうと「こくじら号」）
const VH_ALL = VH_JETS.concat(VH_ODD, VH_TANKS, VH_HID, 'kujira'), VH_KIND = {}; VH_JETS.concat(VH_ODD, 'x00', 'kujira').forEach((k) => { VH_KIND[k] = 'jet'; }); VH_TANKS.concat('raitei').forEach((k) => { VH_KIND[k] = 'tank'; });
const VH_NAME = { f22: 'F-22 ラプター', su57: 'Su-57', j20: 'J-20', rafale: 'ラファール', gripen: 'グリペン', f2: 'F-2', harrier: 'ハリアー', tornado: 'トーネード', a10: 'A-10', zero: '零戦', type10: '10式戦車', leo2: 'レオパルト2', abrams: 'M1エイブラムス', leclerc: 'ルクレール', x00: 'X-00 黒曜', raitei: '雷帝', b2: 'B-2 スピリット', sr71: 'SR-71 ブラックバード', f117: 'F-117 ナイトホーク', x29: 'X-29', avro: 'アブロカー', bv141: 'BV 141', xf5u: 'フライング・パンケーキ', ekrano: 'エクラノプラン', osprey: 'V-22 オスプレイ', kujira: 'こくじら号' };
const VH_WEIGHT = { gripen: 12, f2: 11, harrier: 11, tornado: 11, a10: 10, rafale: 10, zero: 9, j20: 7, su57: 7, f22: 5, leclerc: 11, type10: 10, leo2: 9, abrams: 9, b2: 2.5, sr71: 2.5, f117: 3.5, x29: 4, avro: 3, bv141: 4, xf5u: 4, ekrano: 2.5, osprey: 3.5 };   // 出やすさ（数字が大きいほど出やすい）
const VH_RATE = { rare: 0.02, nether: 0.05, tower: 0.10, hawaii: 0.004 };   // 1回の抽選で、どれか1つが出る確率（レアな箱は2%。ふつうの飛行機キットは4.2%）
const VH_PITY = 0.0003, VH_PITY_MAX = 0.035;   // レアな箱：はずれるたびに少しずつ上がる・その上限
const VH_LV_MAX = 5, VH_DOWN_CD = 60000, VH_BACK_CD = 8000;   // ★の上限／こわれた後・しまった後に、また呼べるまで
const VHW = { jet_gun: { one: 60, sec: 300 }, jet_laser: { one: 45, sec: 300 }, jet_rocket: { one: 260, sec: 900 }, jet_bomb: { one: 260, sec: 900 }, tank_gun: { one: 280, sec: 480 }, tank_mg: { one: 16, sec: 190 }, vh_ram: { one: 70, sec: 150 } };   // 武器：1回の上限・1秒の合計の上限
const VH = { G: new Map(), loaded: false, dirty: false, saving: false, set: null, t: null };
const vhKey = (p) => String((p && p.id) == null ? '' : p.id).trim().toLowerCase();
function vhRec(key, make) { let r = VH.G.get(key); if (!r && make && key) VH.G.set(key, r = { o: {}, c: {}, ms: 0, k: 0, nm: '', cd: {} }); return r || null; }
function vhView(r) { const now = Date.now(), cd = {}; if (r) for (const k in r.cd) if (r.cd[k] > now) cd[k] = r.cd[k] - now; return r ? { o: r.o, c: r.c, k: r.k, cd: cd } : { o: {}, c: {}, k: 0, cd: {} }; }   // 本人に見せる形
function vhDirty() { VH.dirty = true; if (!VH.t) VH.t = setTimeout(() => { VH.t = null; vhFlush().catch(() => {}); }, 9000); }
function vhDump() { return JSON.stringify({ v: 1, g: Array.from(VH.G).filter((e) => Object.keys(e[1].o).length || e[1].ms > 20 || e[1].gr > 0).map((e) => [e[0], e[1].nm, e[1].o, e[1].c, e[1].ms, e[1].k, e[1].gr | 0]) }); }
async function vhFlush() {
  if (!VH.dirty || !VH.loaded || !VH.set || VH.saving) return true;
  VH.saving = true; VH.dirty = false; let ok = false; try { ok = await VH.set('garage', vhDump()); } catch (e) { ok = false; }
  VH.saving = false; if (!ok) { VH.dirty = true; if (!VH.t) VH.t = setTimeout(() => { VH.t = null; vhFlush().catch(() => {}); }, 60000); }
  return ok;
}
function vhCfg(c) { c = c && typeof c === 'object' ? c : {}; const n = (v, m) => { v = Math.floor(Number(v)); return v >= 0 && v <= m ? v : 0; }; return { p: n(c.p, 15), g: n(c.g, 9), m: n(c.m, 9), u: (Array.isArray(c.u) ? c.u : []).map((x) => String(x)).filter((x) => /^[gm][1-9]$/.test(x)).slice(0, 18) }; }
function vhRestore(str) {   // 起動してから読むまでに手に入れた物は、足し合わせる
  let n = 0;
  try {
    const d = JSON.parse(str || '{}');
    (Array.isArray(d.g) ? d.g : []).forEach((q) => {
      if (!Array.isArray(q) || !q[0]) return; const r = vhRec(String(q[0]), true), o = q[2] || {}, c = q[3] || {}; r.nm = r.nm || String(q[1] || '').slice(0, 24); r.ms += Number(q[4]) || 0; r.k += Number(q[5]) || 0; r.gr = (r.gr | 0) + Math.max(0, Math.min(99999, Math.floor(Number(q[6]) || 0)));
      for (const k in o) if (VH_KIND[k]) { r.o[k] = Math.min(VH_LV_MAX, (r.o[k] | 0) + Math.max(1, o[k] | 0)); }
      for (const k in c) if (VH_KIND[k] && !r.c[k]) r.c[k] = vhCfg(c[k]);
      n++;
    });
  } catch (e) { console.warn('[保存] 格納庫', e && e.message); }
  VH.loaded = true; return n;
}
function vhGain(key, name, id) {   // 1つ手に入れた。{ id, lv, nw } の並び（そろった時は、かくし機体も）
  const r = vhRec(key, true), out = []; r.nm = String(name || r.nm).slice(0, 24);
  const add = (k, hid) => { const was = r.o[k] | 0; if (was >= VH_LV_MAX || (hid && was)) return; r.o[k] = was + 1; if (!r.c[k]) r.c[k] = vhCfg(null); out.push({ id: k, lv: was + 1, nw: was ? 0 : 1, hid: hid ? 1 : 0 }); };
  add(id); if (VH_JETS.every((k) => r.o[k])) add('x00', true); if (VH_TANKS.every((k) => r.o[k])) add('raitei', true); if (VH_ODD.every((k) => r.o[k])) add('kujira', true);
  if (out.length) vhDirty(); return out;
}
function vhPick(r) {   // どれが出るか（まだ持っていない物は 2倍出やすい。★5の物は出ない）
  const L = VH_JETS.concat(VH_TANKS, VH_ODD).filter((k) => ((r && r.o[k]) | 0) < VH_LV_MAX).map((k) => [k, VH_WEIGHT[k] * (r && r.o[k] ? 1 : 2)]); let sum = L.reduce((a, q) => a + q[1], 0), x = Math.random() * sum;
  for (const q of L) { x -= q[1]; if (x <= 0) return q[0]; } return L.length ? L[L.length - 1][0] : '';
}
const vh3 = (a, lim) => { if (!Array.isArray(a) || a.length < 3) return null; const o = [Number(a[0]), Number(a[1]), Number(a[2])]; return o.every((v) => Number.isFinite(v) && Math.abs(v) <= (lim || 6000)) ? o.map((v) => Math.round(v * 100) / 100) : null; };

// ---- ⏳ AFK ZONE（main.js の fx97 の AFK と同じ場所に） ----
const AFKZ = { on: true, x: 285, z: 250, h: 14, top: 40, max: 3 * 3600, unit: 300 };   // まん中・半分の大きさ・高さ・続けて数える上限(秒)・何秒ごとに KP を渡すか
const AFKQ = { L: [], run: false };
function afkPush(q) { AFKQ.L.push(Object.assign({ tries: 0, at: 0 }, q)); afkPump(); }
async function afkPump() {   // GAS に「この人に、この時間ぶん」を1つずつ知らせる（だめだったら時間をおいて、同じ番号でもう一度。二重には渡らない）
  if (AFKQ.run) return; AFKQ.run = true;
  try {
    for (;;) {
      const now = Date.now(), i = AFKQ.L.findIndex((q) => q.at <= now); if (i < 0) break; const q = AFKQ.L.splice(i, 1)[0];
      let j = null; try { j = await fxGasPost({ action: 'fpsAfkPay', secret: TRADE_SECRET, uid: q.uid, key: q.key, from: q.from, to: q.to }, 20000); } catch (e) {}
      if (j && j.status === 'success') { try { q.tell({ op: 'paid', kp: Number(j.kp) || 0, point: Number(j.point) || 0, sec: q.to }); } catch (e) {} continue; }
      if (++q.tries >= 7) { console.warn('[AFK] 渡せませんでした：' + String((j && j.msg) || '返事なし').slice(0, 120)); continue; }
      q.at = now + [0, 15000, 45000, 120000, 300000, 600000, 900000][q.tries]; AFKQ.L.push(q); if (q.tries === 2) { try { q.tell({ op: 'fail' }); } catch (e) {} }
    }
  } finally { AFKQ.run = false; }
}
setInterval(() => { if (AFKQ.L.length) afkPump().catch(() => {}); }, 5000);

// ==========================================
// 🎒 ★ver.77：持ち運びチェストの中身（全ワールド共通）
//   ・持ち物のほうには「番号」だけが入っていて、中身はサーバーが持つ → 落としても・保存しても・渡しても、中身がそのままついていく。増やすこともできない
//   ・番号は でたらめな10文字（当てられない）。ほかの人の画面には、いつも「持ち運びチェスト」としか送らない。開けられるのは、いまの持ち主だけ（ほかの人が拾う・チェストから取る・トレードすると、持ち主が変わる）
//   ・からっぽの物は番号なし（pbox1〜3）。だから重ねて持てる。GAS の「サーバー保存」に bag0〜bag7 として保存（変わってから4秒後・サーバーが止まる時）
//   ・名前は、形が ぴったり合う物だけ通す：pbox1_ のあとが英数字10文字ちょうど。「pbox1_好きな名前」のような作り物は通らない
// ==========================================
const BX_ANY = /^(?:item_)?(?:pbox|astand)/, BX_OK = /^(?:item_)?(?:pbox[123](?:_[a-z0-9]{10})?|astand_[0-5]{4})$/;
const BG_RE = /^(?:item_)?pbox([123])_([a-z0-9]{10})$/, AS2_RE = /^(?:item_)?astand_([0-5]{4})$/;
const BG = { m: new Map(), cap: [0, 10, 20, 27], SH: 8, ready: false, loading: false, why: '', dirty: new Set(), t: null, busy: false, KEEP: 400 * 86400000, stand: '', onStand: null, stDirty: false, stDump: null, log: new Map() };   // m：番号 → { lv, it:[中身。うしろほど新しい], t:使った時, o:持ち主の印 }　log：返事の控え（通信が切れた時に、もう一度送る）
const bgMask = (id) => { const m = BG_RE.exec(String(id || '')); return m ? (String(id).slice(0, 5) === 'item_' ? 'item_' : '') + 'pbox' + m[1] : id; };   // ほかの人に見せる名前
const bgWho = (k) => crypto.createHash('sha1').update('bag|' + k).digest('hex').slice(0, 10);   // 持ち主の印（もとの ID は残さない）
function bgShard(id) { let h = 7; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0; return h % BG.SH; }
function bgTouch(id) { BG.dirty.add(bgShard(id)); bgSoon(4000); }
function bgSoon(ms) { if (!BG.t) BG.t = setTimeout(() => { BG.t = null; bgFlush().catch(() => {}); }, ms); }
function bgNewId(lv) { for (;;) { const r = crypto.randomBytes(10); let s = 'pbox' + lv + '_'; for (let i = 0; i < 10; i++) s += 'abcdefghijklmnopqrstuvwxyz0123456789'[r[i] % 36]; if (!BG.m.has(s)) return s; } }
function bgMake(lv, it, who) { const id = bgNewId(lv); BG.m.set(id, { lv: lv, it: it || [], t: Date.now(), o: who || '' }); bgTouch(id); return id; }
function bgDel(id) { if (BG.m.delete(id)) bgTouch(id); }
function bgLog(who, q, o) { BG.log.delete(who + '|' + q); BG.log.set(who + '|' + q, o); while (BG.log.size > 600) BG.log.delete(BG.log.keys().next().value); return o; }
const bgRow = (i) => { const a = [i.k, i.id, i.n | 0, i.am | 0, i.at || '', i.wl | 0]; while (a.length > 2 && !a[a.length - 1]) a.pop(); return a; };
function bgDump(sh) { const o = {}; BG.m.forEach((b, id) => { if (b.it.length && bgShard(id) === sh) o[id] = [Math.round(b.t / 1000), b.o || ''].concat(b.it.map(bgRow)); }); return JSON.stringify({ v: 1, b: o }); }
function bgRestore(json) {
  let d = null, n = 0; try { d = JSON.parse(json || '{}'); } catch (e) { return 0; } const o = (d && d.b) || {}, now = Date.now();
  Object.keys(o).forEach((id) => { const m = BG_RE.exec(id), a = o[id]; if (!m || !Array.isArray(a) || BG.m.has(id)) return; const t = (Number(a[0]) || 0) * 1000; if (now - t > BG.KEEP) return;
    const it = a.slice(2, 2 + BG.cap[m[1] | 0]).filter((r) => Array.isArray(r) && /^[wia]$/.test(r[0]) && /^[a-z0-9_]{1,32}$/.test(String(r[1]))).map((r) => ({ k: r[0], id: String(r[1]), n: Math.max(1, Math.min(999, r[2] | 0)), am: Math.max(0, r[3] | 0), at: r[4] === 'omni' ? 'omni' : '', wl: Math.max(0, Math.min(5, r[5] | 0)) }));
    if (it.length) { BG.m.set(id, { lv: m[1] | 0, it: it, t: t, o: /^[a-f0-9]{10}$/.test(a[1]) ? a[1] : '' }); n++; } });
  return n;
}
async function bgLoad() {   // 起動した時：中身を読む（読めるまで20秒ごとに。読めるまでは、だれも開けられない＝空っぽで上書きしない）
  if (BG.ready || BG.loading) return; if (!GAS_URL) { BG.ready = true; if (BG.onStand) BG.onStand('[]'); return; } BG.loading = true;
  try {
    const keys = ['stands']; for (let i = 0; i < BG.SH; i++) keys.push('bag' + i); const j = await fxGasPost({ action: 'fpsSrvGet', secret: TRADE_SECRET, keys: keys }, 25000);
    if (!j || j.status !== 'success' || !j.data || typeof j.data !== 'object') { BG.why = String((j && j.msg) || 'GAS につながりません').slice(0, 100); console.warn('[🎒] 読めません：' + BG.why); return; }
    let n = 0; for (let i = 0; i < BG.SH; i++) n += bgRestore(j.data['bag' + i]); BG.ready = true; BG.why = ''; console.log('[🎒] 持ち運びチェスト ' + n + ' 個'); BG.stand = String(j.data.stands || '[]'); if (BG.onStand) BG.onStand(BG.stand);
  } finally { BG.loading = false; }
}
async function bgFlush() {
  if (!BG.ready || !GAS_URL) return true; if (BG.busy) { bgSoon(3000); return false; } BG.busy = true; let ok = true;
  try {
    for (const sh of Array.from(BG.dirty)) { BG.dirty.delete(sh); const j = await fxGasPost({ action: 'fpsSrvSet', secret: TRADE_SECRET, key: 'bag' + sh, data: bgDump(sh) }, 30000).catch(() => null); if (!j || j.status !== 'success') { BG.dirty.add(sh); ok = false; break; } }
    if (ok && BG.stDirty && BG.stDump) { BG.stDirty = false; const j = await fxGasPost({ action: 'fpsSrvSet', secret: TRADE_SECRET, key: 'stands', data: BG.stDump() }, 30000).catch(() => null); if (!j || j.status !== 'success') { BG.stDirty = true; ok = false; } }
  } finally { BG.busy = false; }
  if (!ok || BG.dirty.size || BG.stDirty) bgSoon(ok ? 4000 : 30000); return ok;
}
setTimeout(() => { bgLoad().catch(() => {}); }, 3500); setInterval(() => { if (!BG.ready) bgLoad().catch(() => {}); }, 20000);

// ==========================================
// 🔢 ★ver.68：番号つきアイテムの台帳（南京錠・かぎ・マップアート）
//   ・番号は、このサーバーだけが決める → 台帳にある番号だけが「本物」。「〇〇.好きな文字」のような作り物は、形がちがう・台帳に無いので通らない
//   ・前からの南京錠・かぎ（台帳ができる前に買った物）は、正しい形なら 1人12個まで・45日のあいだ登録できる（番号は100万通りあるので、人の番号は当てられない）
//   ・外れの番号を5回使った人は、30分のあいだ止める（手当たりしだいに番号をためす不正よけ）
// ==========================================
const UID = { reg: new Set(), cl: {}, since: 0, ready: false, dirty: false, t: null, set: null, trust: false };   // trust：自分が保存した物をもどしている間（うたがわない）
const UID_LOCK_RE = /^(?:item_)?fx87_(lk|ky)(\d{6})$/, UID_MAP_RE = /^(?:item_)?mapart_([a-z0-9]{10})$/, UID_ANY = /^(?:item_)?(?:fx87_(?:lk|ky)|mapart_)/;
function uidOk(id) {   // 番号つきでない物は、いつも true
  id = String(id == null ? '' : id); if (BX_ANY.test(id)) return BX_OK.test(id); if (!UID_ANY.test(id)) return true;   // ★ver.77：持ち運びチェスト・防具たては、ぴったりの形だけ
  let m = UID_LOCK_RE.exec(id); if (m) return UID.reg.has(m[2]) || !UID.ready || UID.trust;
  m = UID_MAP_RE.exec(id); return !!m && (UID.trust || MA.items.has(m[1]) || (!MA.listed && Date.now() < MA.strictAt));
}
function uidNum(num) { if (/^\d{6}$/.test(String(num)) && !UID.reg.has(String(num))) { UID.reg.add(String(num)); uidSoon(); } }
function uidScan(text) { String(text || '').replace(/fx87_(?:lk|ky)(\d{6})/g, (a, n) => { UID.reg.add(n); return a; }); }   // 土地のチェスト・額縁に入っている番号
function uidNew() { for (let i = 0; i < 200; i++) { const n = String(crypto.randomInt(0, 1000000)).padStart(6, '0'); if (!UID.reg.has(n)) { UID.reg.add(n); uidSoon(); return n; } } return ''; }
function uidBlocked(p) { return !!p && (p.uBlk || 0) > Date.now(); }
function uidMiss(p, id, tag) { if (!p) return; p.uMis = (p.uMis || 0) + 1; if (p.uMis >= 5) { p.uMis = 0; p.uBlk = Date.now() + 30 * 60000; fxCheatLog(p, '存在しない番号のかぎ', String(id).slice(0, 40) + '／' + tag, ''); } }
function uidClaim(p, key, num) {   // 前からの持ち物：正しい形なら、かぎられた数だけ台帳に入れる
  if (UID.reg.has(num) || !UID.ready) return true; if (Date.now() > UID.since + 45 * 86400000) return false;
  const c = UID.cl[key] | 0; if (c >= 12) return false; UID.cl[key] = c + 1; UID.reg.add(num); uidSoon(); console.log('[番号] 前からの かぎを登録：' + (p && p.name) + '（' + (c + 1) + '個目）'); return true;
}
function uidSoon() { UID.dirty = true; if (!UID.t) UID.t = setTimeout(() => { UID.t = null; uidFlush().catch(() => {}); }, 9000); }
async function uidFlush() { if (!UID.dirty || !UID.ready || !UID.set) return true; UID.dirty = false; const ok = await UID.set('uids', JSON.stringify({ v: 1, since: UID.since, n: Array.from(UID.reg).join(''), cl: UID.cl })).catch(() => false); if (!ok) { UID.dirty = true; if (!UID.t) UID.t = setTimeout(() => { UID.t = null; uidFlush().catch(() => {}); }, 60000); } return ok; }
function uidRestore(json) {
  let d = null; try { d = JSON.parse(json || '{}'); } catch (e) { d = {}; } const s = String((d && d.n) || ''); for (let i = 0; i + 6 <= s.length; i += 6) { const n = s.slice(i, i + 6); if (/^\d{6}$/.test(n)) UID.reg.add(n); }
  UID.since = Number(d && d.since) || Date.now(); const c = (d && d.cl) || {}; Object.keys(c).slice(0, 5000).forEach((k) => { UID.cl[k] = c[k] | 0; }); UID.ready = true; if (!(d && d.since)) uidSoon(); return UID.reg.size;
}

// ==========================================
// 🖼️ ★ver.68：マップアート（チャットに送られた画像 → 額縁に飾れる絵）
//   ・画面側で 1マス128×128 の点に直して、色の番号だけを送ってもらう → サーバーが PNG を作る（もらったファイルを、そのまま配らない）
//   ・土地の額縁・チェストに入れた／手持ち保存した → GAS の「マップアート」シートに保存（ずっと残る）。それ以外は、サーバーが再起動すると消える
//   ・作れるのは、今チャットに出ている画像だけ。/media が off・admin の時は、それに合わせる。Owner・Admin は消せる。3人が通報したら、かくす
// ==========================================
const MA = { items: new Map(), ups: new Map(), cd: new Map(), q: [], ldN: 0, busy: false, listed: false, strictAt: Date.now() + 240000, gas: 0, why: '', used: 0, POOL: 40 * 1048576, SIDE: 4, TILES: 12, PX: 128, CD: 15000, PER: 60 };   // SIDE・TILES＝いちばん大きいマスの数  PER＝1人がずっと残せる数
const MA_CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function maChunk(t, d) { const b = Buffer.alloc(12 + d.length); b.writeUInt32BE(d.length, 0); b.write(t, 4, 'latin1'); d.copy(b, 8); let c = 0xFFFFFFFF; for (let i = 4; i < 8 + d.length; i++) c = MA_CRC[(c ^ b[i]) & 255] ^ (c >>> 8); b.writeUInt32BE((c ^ 0xFFFFFFFF) >>> 0, 8 + d.length); return b; }
function maPng(w, h, pal, idx) {   // 色の表（r,g,b…）と、点ごとの色の番号 → PNG
  const n = pal.length / 3, bits = n <= 2 ? 1 : n <= 4 ? 2 : n <= 16 ? 4 : 8, per = 8 / bits, row = Math.ceil(w / per), raw = Buffer.alloc((row + 1) * h); let o = 0, i = 0;
  for (let y = 0; y < h; y++) { o++; for (let x = 0; x < w; x += per) { let v = 0; for (let k = 0; k < per; k++) v = (v << bits) | (x + k < w ? idx[i++] : 0); raw[o++] = v; } }
  const hd = Buffer.alloc(13); hd.writeUInt32BE(w, 0); hd.writeUInt32BE(h, 4); hd[8] = bits; hd[9] = 3;
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]), maChunk('IHDR', hd), maChunk('PLTE', pal), maChunk('IDAT', zlib.deflateSync(raw, { level: 9 })), maChunk('IEND', Buffer.alloc(0))]);
}
const maMeta = (m) => [m.id, m.w, m.h, m.nm, m.by, m.hide ? 1 : 0];
function maName(s) { return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060-\u206f<>"'&]/g, '').trim().slice(0, 16) || 'マップアート'; }
function maRoom() { if (MA.used <= MA.POOL) return; const L = Array.from(MA.items.values()).filter((m) => m.png).sort((a, b) => a.use - b.use); for (const m of L) { if (MA.used <= MA.POOL * 0.85) break; MA.used -= m.png.length; m.png = null; if (!m.keep) MA.items.delete(m.id); } }   // 使われていない順に、メモリから下ろす
function maAsk(key, p, d) {   // 作ってよいか
  const src = FXF.items.get(String(d.src || '')), w = Math.floor(Number(d.w)), h = Math.floor(Number(d.h)), n = Math.floor(Number(d.n)), now = Date.now();
  if (!src || !src.th || !/^image\//.test(src.mime) || src.until <= now) return { ok: false, why: 'その画像は、もう消えています（チャットに出てから10分以内の画像だけ使えます）' };
  if (!(w >= 1 && h >= 1 && w <= MA.SIDE && h <= MA.SIDE && w * h <= MA.TILES) || !(n >= 2 && n <= 256)) return { ok: false, why: 'その大きさでは作れません' };
  if ((MA.cd.get(key) || 0) > now) return { ok: false, why: '続けては作れません（あと ' + Math.ceil((MA.cd.get(key) - now) / 1000) + '秒）' };
  MA.ups.forEach((u, k) => { if (u.until < now || u.key === key) MA.ups.delete(k); }); if (MA.ups.size > 12) return { ok: false, why: 'いま混んでいます。少し待ってください' };
  const up = crypto.randomBytes(18).toString('base64url'); MA.ups.set(up, { key: key, by: String(p.name || '？').slice(0, 24), w: w, h: h, n: n, nm: maName(d.nm), until: now + 60000, busy: false }); return { ok: true, up: up };
}
function maPost(req, res) {
  const no = (c, why) => { try { if (!res.headersSent) res.status(c).json({ ok: false, why: why }); } catch (e) {} }, tok = String(req.params.up || ''), u = MA.ups.get(tok);
  if (!originOk(req.headers.origin) || ipBanned(ipKey(ipOf(req)))) return no(403, '送れません'); if (!u || u.busy || u.until < Date.now()) return no(410, '時間切れです。もう一度どうぞ');
  const W = u.w * MA.PX, H = u.h * MA.PX, want = u.n * 3 + W * H; if (Number(req.headers['content-length']) !== want) { MA.ups.delete(tok); return no(413, '大きさが合いません'); }
  u.busy = true; const parts = []; let got = 0, done = false; const end = (c, why) => { if (done) return; done = true; clearTimeout(tm); MA.ups.delete(tok); no(c, why); if (!req.complete) { try { req.destroy(); } catch (e) {} } }, tm = setTimeout(() => end(408, '通信がおそくて、作れませんでした'), 60000);
  req.on('data', (c) => { if (done) return; got += c.length; if (got > want) return end(413, '大きさが合いません'); parts.push(c); }); req.on('error', () => end(400, '通信が切れました')); req.on('aborted', () => end(400, '通信が切れました'));
  req.on('end', () => {
    if (done) return; if (got !== want) return end(400, '通信が切れました'); const all = Buffer.concat(parts), pal = Buffer.from(all.subarray(0, u.n * 3)), idx = all.subarray(u.n * 3); for (let i = 0; i < idx.length; i++) if (idx[i] >= u.n) return end(415, '中身がおかしいです');
    let png = null; try { png = maPng(W, H, pal, idx); } catch (e) { return end(500, '作れませんでした'); } if (png.length > 230000) return end(413, '絵が細かすぎます。小さいマスにするか「マップ風」にしてください');
    done = true; clearTimeout(tm); MA.ups.delete(tok); let id = ''; do { id = ''; const r = crypto.randomBytes(10); for (let i = 0; i < 10; i++) id += 'abcdefghijklmnopqrstuvwxyz0123456789'[r[i] % 36]; } while (MA.items.has(id));
    const now = Date.now(); MA.items.set(id, { id: id, w: u.w, h: u.h, nm: u.nm, by: u.by, k: u.key, at: now, png: png, keep: false, use: now, hide: false, rep: new Set() }); MA.used += png.length; MA.cd.set(u.key, now + MA.CD); maRoom();
    console.log('[🖼️マップアート] ' + u.by + ' が「' + u.nm + '」を作った（' + u.w + '×' + u.h + '・' + Math.round(png.length / 1024) + 'KB）'); try { res.json({ ok: true, m: maMeta(MA.items.get(id)) }); } catch (e) {}
  });
}
async function maLoadPng(m) { if (m.png) return m.png; if (!m.keep) return null; if (m.ld) return m.ld; m.ld = (async () => { while (MA.ldN >= 3) await new Promise((r) => setTimeout(r, 200)); MA.ldN++; let j = null; try { j = await fxGasPost({ action: 'fpsMapGet', secret: TRADE_SECRET, id: m.id }, 25000); } finally { MA.ldN--; } const b = j && j.status === 'success' && j.data ? Buffer.from(String(j.data), 'base64') : null; if (b && b.length > 60 && b.readUInt32BE(0) === 0x89504E47) { m.png = b; MA.used += b.length; maRoom(); return b; } return null; })().catch(() => null).then((b) => { m.ld = null; return b; }); return m.ld; }
async function maGet(req, res) {
  const ipk = ipKey(ipOf(req)), rk = 'map:' + ipk, now = Date.now(), r = FXF.ip.get(rk) || { t: 0, b: 0, at: now }; if (now - r.at > 60000) { r.t = 0; r.b = 0; r.at = now; } FXF.ip.set(rk, r); if (++r.t > 400 || r.b > 60 * 1048576) return res.status(429).end();
  const m = MA.items.get(String(req.params.id || '')); if (!originOk(req.headers.origin) || ipBanned(ipk) || !m || m.hide) return res.status(404).end(); m.use = now; const b = await maLoadPng(m); if (!b) return res.status(404).end(); r.b += b.length;
  res.setHeader('Content-Type', 'image/png'); res.setHeader('Content-Length', b.length); res.setHeader('Cache-Control', 'private, max-age=604800, immutable'); res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin'); res.end(b);
}
function maKeep(id) { const m = MA.items.get(String(id || '')); if (!m || m.keep || m.kq) return; let n = 0; MA.items.forEach((o) => { if (o.k === m.k && (o.keep || o.kq)) n++; }); if (n >= MA.PER) { m.full = true; return; } m.kq = true; MA.q.push(m.id); maPump(); }   // ずっと残す（GAS へ）
async function maPump() {
  if (MA.busy || !MA.q.length || !GAS_URL) return; MA.busy = true;
  try { while (MA.q.length) { const m = MA.items.get(MA.q[0]); if (!m || !m.png) { MA.q.shift(); if (m) m.kq = false; continue; } const j = await fxGasPost({ action: 'fpsMapPut', secret: TRADE_SECRET, id: m.id, w: m.w, h: m.h, nm: m.nm, by: m.by, k: m.k, at: m.at, data: m.png.toString('base64') }, 30000); if (!j || j.status !== 'success') { MA.why = String((j && j.msg) || 'GAS に gas_fx100.gs がまだありません').slice(0, 120); if (/おかしい|いっぱい/.test(MA.why)) { MA.q.shift(); m.kq = false; m.full = true; continue; } console.warn('[🖼️マップアート] 保存できません：' + MA.why); setTimeout(() => { maPump().catch(() => {}); }, 90000); break; } m.keep = true; m.kq = false; MA.why = ''; MA.q.shift(); } }
  finally { MA.busy = false; }
}
async function maList() {   // 起動した時：残してある絵の一覧（中身は、見られた時に読む）
  if (!GAS_URL) { MA.listed = true; return; } const j = await fxGasPost({ action: 'fpsMapList', secret: TRADE_SECRET }, 25000); if (!j || j.status !== 'success' || !Array.isArray(j.list)) { MA.why = String((j && j.msg) || 'GAS に gas_fx100.gs がまだありません').slice(0, 120); return; }
  j.list.forEach((r) => { const id = String(r[0] || ''), w = r[1] | 0, h = r[2] | 0; if (!/^[a-z0-9]{10}$/.test(id) || MA.items.has(id) || !(w > 0 && h > 0)) return; MA.items.set(id, { id: id, w: w, h: h, nm: maName(r[3]), by: String(r[4] || '？').slice(0, 24), k: String(r[5] || ''), at: Number(r[6]) || 0, png: null, keep: true, use: 0, hide: !!r[7], rep: new Set() }); }); MA.listed = true; MA.gas = 1; console.log('[🖼️マップアート] 残してある絵 ' + j.list.length + ' 枚'); maPump();
}
async function maDel(id) { const m = MA.items.get(id); if (!m) return false; MA.items.delete(id); if (m.png) MA.used -= m.png.length; if (m.keep) fxGasPost({ action: 'fpsMapDel', secret: TRADE_SECRET, id: id }, 20000).catch(() => {}); return true; }

// ==========================================
// ⭐ ★ver.68：武器の使い込み度
//   ・撃つ・当てると、その武器のポイントがたまる（サーバーが数えるので、画面側では増やせない）。記録は「人」につく：落としても・やられても消えない
//   ・Lv100まで。10Lvごとに武器ランク、2ランクごと（Lv20・40・60・80・100）に「段」が上がり、見た目・名前・少しだけ能力が変わる
//   ・段のある武器を落とすと、その段のまま落ちる → 拾った人は、手ばなすまで その段で使える（記録は増えない）
// ==========================================
const MS = { m: new Map(), mode: '', kv: null, t: null, set: null, W: new Set() };   // m：アカウント → { w:{武器:ポイント}, ok:読みこみ済み, dirty, at }
const MS_DMG = 0.01;   // 1段ごとの、ダメージの増え方（5段で +5%）
const MS_NO = /^(item_|banrod|godrifle|jet_|tank_|vh_|plane_|heli_|aa_|pro|pet_|kami_pm_|turret|nuke|stab$|railgun|lapaix|fakelapaix|grapple|binoculars|shield$|armor_|trap_|fist|punch|rod_|fx\d|gm_|c4|tnt|grenade|molotov|flashbang|smoke|flare|lava_bomb|warp)/;   // 使い込み度が無い物（1回きりの物・道具・乗り物・特別な兵器）
const msOk = (w) => !!w && w.length <= 30 && /^[a-z0-9_]+$/.test(w) && !MS_NO.test(w);
const msNeed = (l) => (12 + 4 * l) * (l >= 50 ? 2.4 : 1);   // Lv l → l+1 に要るポイント（50から上がりにくい）
const MS_CUM = (() => { const a = [0, 0]; for (let l = 1; l < 100; l++) a[l + 1] = a[l] + msNeed(l); return a; })();
function msLv(x) { x = Number(x) || 0; let l = 1; while (l < 100 && x >= MS_CUM[l + 1]) l++; return l; }
const msStage = (l) => Math.min(5, Math.floor(l / 20));
function msRec(key) { let r = MS.m.get(key); if (!r) MS.m.set(key, r = { w: {}, ok: false, dirty: false, at: Date.now(), ld: null }); r.at = Date.now(); return r; }
async function msLoad(key) {   // 入った時に読む（読めるまでに撃った分は、足す）
  const r = msRec(key); if (r.ok || r.ld) return r.ld; r.ld = (async () => {
    let d = null; for (let i = 0; i < 3 && !d; i++) { if (MS.mode === 'gas') { const j = await fxGasPost({ action: 'fpsMastGet', secret: TRADE_SECRET, key: key }, 20000); if (j && j.status === 'success') { try { d = JSON.parse(j.data || '{}') || {}; } catch (e) { d = {}; } } } else if (MS.mode === 'kv') d = (MS.kv && MS.kv[key]) || {}; else if (MS.mode === 'mem') d = {}; if (!d) await new Promise((q) => setTimeout(q, 4000)); }
    if (d) { Object.keys(d).slice(0, 400).forEach((k) => { if (msOk(k) && d[k] > 0) r.w[k] = Math.min(MS_CUM[100], (r.w[k] || 0) + Number(d[k])); }); r.ok = true; }
  })().catch(() => {}).then(() => { r.ld = null; }); return r.ld;
}
function msAdd(key, w, x) { if (!key || !(x > 0)) return 0; const r = msRec(key), a = r.w[w] || 0, b = Math.min(MS_CUM[100], a + x); if (b === a) return a; r.w[w] = b; r.dirty = true; if (!MS.t) MS.t = setTimeout(() => { MS.t = null; msFlush().catch(() => {}); }, 100000); return b; }
async function msFlush() {
  const L = []; MS.m.forEach((r, k) => { if (r.dirty && r.ok) L.push([k, r]); else if (!r.dirty && Date.now() - r.at > 45 * 60000) MS.m.delete(k); }); if (!L.length || !MS.mode || MS.mode === 'mem') return true; const pack = (r) => { const o = {}; Object.keys(r.w).forEach((k) => { if (r.w[k] >= 1) o[k] = Math.round(r.w[k]); }); return o; }; let ok = true;
  if (MS.mode === 'gas') { for (let i = 0; i < L.length; i += 30) { const c = L.slice(i, i + 30); c.forEach((e) => { e[1].dirty = false; }); const j = await fxGasPost({ action: 'fpsMastSet', secret: TRADE_SECRET, rows: c.map((e) => [e[0], JSON.stringify(pack(e[1]))]) }, 25000); if (!j || j.status !== 'success') { ok = false; c.forEach((e) => { e[1].dirty = true; }); } } }
  else { L.forEach((e) => { e[1].dirty = false; MS.kv[e[0]] = pack(e[1]); }); ok = !!(MS.set && await MS.set('mastery', JSON.stringify(MS.kv)).catch(() => false)); if (!ok) L.forEach((e) => { e[1].dirty = true; }); }
  if (!ok && !MS.t) MS.t = setTimeout(() => { MS.t = null; msFlush().catch(() => {}); }, 60000); return ok;
}
async function msStart(kvJson) { const j = await fxGasPost({ action: 'fpsMastGet', secret: TRADE_SECRET, key: '__probe' }, 20000).catch(() => null); if (j && j.status === 'success') MS.mode = 'gas'; else { MS.mode = 'kv'; try { MS.kv = JSON.parse(kvJson || '{}') || {}; } catch (e) { MS.kv = {}; } } console.log('[⭐使い込み度] 保存先：' + (MS.mode === 'gas' ? 'シート「武器の使い込み」' : 'サーバー保存（gas_fx100.gs を貼ると、もっと速く保存できます）')); }

// ★ver.22：ここから下は「ワールド1つぶんの中身」。ワールドごとに別々に作られます（メイン＋個人サーバー）
// ---- 🐋 ★ver.75：空くじら号の設計図（main.js の fx104 と同じ物。部屋・床・かべ・宝箱の場所） ----
const asPlan = function (draw) {   // 🐋 空くじら号の設計図（server.js と fx104 で、同じ物を使う）。船の中の座標：x＝前が＋、y＝船底が0、z＝右が＋。draw がある時は、形もかく
  const N0 = () => {}, G = draw || { q: N0, box: N0, cyl: N0, ball: N0, gear: N0, lamp: N0, sign: N0, pane: N0, cloth: N0 };
  const D1 = 2, D2 = 10, D3 = 18, D4 = 26, TP = 35, W = 13, H1 = 34.4;
  const S = { D: [D1, D2, D3, D4, TP], B: [], ramp: [], lad: [], ch: [], plate: [], valve: [], vent: [], home: [], spin: [], glass: [] };
  // f：1＝見通せない・Bot がぶつかる　2＝上に乗れる　4＝横に通れない
  const put = (x0, x1, y0, y1, z0, z1, f) => { S.B.push([x0, x1, y0, y1, z0, z1, f === undefined ? 7 : f]); };
  const box = (st, x0, x1, y0, y1, z0, z1, f, fc) => { G.box(st, x0, x1, y0, y1, z0, z1, fc); if (f !== 0) put(x0, x1, y0, y1, z0, z1, f); };
  const cut = (a0, a1, b0, b1, H) => {   // 四角から、穴をぬいた残り
    H = (H || []).filter((h) => h[1] > a0 && h[0] < a1 && h[3] > b0 && h[2] < b1); const ys = [b0, b1]; H.forEach((h) => { ys.push(Math.max(b0, h[2]), Math.min(b1, h[3])); }); ys.sort((p, q) => p - q); const out = [];
    for (let i = 0; i < ys.length - 1; i++) {
      const y0 = ys[i], y1 = ys[i + 1]; if (y1 - y0 < 1e-6) continue; let L = [[a0, a1]];
      H.forEach((h) => { if (h[2] >= y1 - 1e-6 || h[3] <= y0 + 1e-6) return; const M = []; L.forEach((s) => { if (h[0] >= s[1] || h[1] <= s[0]) { M.push(s); return; } if (h[0] > s[0]) M.push([s[0], h[0]]); if (h[1] < s[1]) M.push([h[1], s[1]]); }); L = M; });
      L.forEach((s) => { const e = out.find((r) => r[0] === s[0] && r[1] === s[1] && Math.abs(r[3] - y0) < 1e-6); if (e) e[3] = y1; else out.push([s[0], s[1], y0, y1]); });
    }
    return out;
  };
  const TR = (r) => [r, 'wood', 0xc9973f];   // 出入り口のふち（しんちゅう）
  // かべ：ax＝'x'（x が同じ所）か 'z'。p〜p+t の厚み。a0〜a1＝横のはし。sn・sp＝手前・むこうの面の見た目
  const wall = (ax, p, t, a0, a1, y0, y1, H, sn, sp, f) => {
    cut(a0, a1, y0, y1, H).forEach((r) => {
      if (ax === 'x') { put(p, p + t, r[2], r[3], r[0], r[1], f); if (sn) G.q(sn, [[p, r[2], r[0]], [p, r[2], r[1]], [p, r[3], r[1]], [p, r[3], r[0]]], [-1, 0, 0]); if (sp) G.q(sp, [[p + t, r[2], r[0]], [p + t, r[2], r[1]], [p + t, r[3], r[1]], [p + t, r[3], r[0]]], [1, 0, 0]); }
      else { put(r[0], r[1], r[2], r[3], p, p + t, f); if (sn) G.q(sn, [[r[0], r[2], p], [r[1], r[2], p], [r[1], r[3], p], [r[0], r[3], p]], [0, 0, -1]); if (sp) G.q(sp, [[r[0], r[2], p + t], [r[1], r[2], p + t], [r[1], r[3], p + t], [r[0], r[3], p + t]], [0, 0, 1]); }
    });
    const st = TR((sn || sp || ['e'])[0]), e = 0.09;
    (H || []).forEach((h) => { if (S.D.indexOf(h[2]) >= 0 && y0 <= h[2] && t > 0.45) { if (ax === 'x') box(st, p, p + t, h[2] - 0.5, h[2], h[0], h[1], 7); else box(st, h[0], h[1], h[2] - 0.5, h[2], p, p + t, 7); }   // しきい（すきまをふさぐ）
      const y = Math.max(h[2], y0), u = Math.min(h[3], y1), bx = (a, b, c, d) => { if (ax === 'x') G.box(st, p - e, p + t + e, c, d, a, b); else G.box(st, a, b, c, d, p - e, p + t + e); }; bx(h[0] - 0.18, h[0] + 0.05, y, u); bx(h[1] - 0.05, h[1] + 0.18, y, u); bx(h[0] - 0.18, h[1] + 0.18, u - 0.04, u + 0.2); });
  };
  const floor = (y, t, x0, x1, z0, z1, H, st, sb, f) => {   // ゆか：上の面が y
    cut(x0, x1, z0, z1, H).forEach((r) => { put(r[0], r[1], y - t, y, r[2], r[3], f); if (st) G.q(st, [[r[0], y, r[3]], [r[1], y, r[3]], [r[1], y, r[2]], [r[0], y, r[2]]], [0, 1, 0]); if (sb) G.q(sb, [[r[0], y - t, r[2]], [r[1], y - t, r[2]], [r[1], y - t, r[3]], [r[0], y - t, r[3]]], [0, -1, 0]); });
    (H || []).forEach((h) => { const s = TR((st || sb)[0]), e = 0.12; if (h[0] > x0) G.box(s, h[0] - e, h[0], y - t - 0.02, y + 0.04, h[2], h[3]); if (h[1] < x1) G.box(s, h[1], h[1] + e, y - t - 0.02, y + 0.04, h[2], h[3]); if (h[2] > z0) G.box(s, h[0] - e, h[1] + e, y - t - 0.02, y + 0.04, h[2] - e, h[2]); if (h[3] < z1) G.box(s, h[0] - e, h[1] + e, y - t - 0.02, y + 0.04, h[3], h[3] + e); });
  };
  const rail = (r, x0, z0, x1, z1, y) => {   // 手すり（見通せる）
    const ax = Math.abs(x1 - x0) > Math.abs(z1 - z0), L = ax ? x1 - x0 : z1 - z0, n = Math.max(1, Math.round(Math.abs(L) / 2)), b = [r, 'wood', 0xb88a3a], w = [r, 'wood', 0x5d3a22]; if (ax) put(x0, x1, y, y + 1.05, z0 - 0.07, z0 + 0.07, 6); else put(x0 - 0.07, x0 + 0.07, y, y + 1.05, z0, z1, 6);
    if (ax) { G.box(b, x0, x1, y + 0.98, y + 1.08, z0 - 0.07, z0 + 0.07); G.box(w, x0, x1, y + 0.46, y + 0.52, z0 - 0.03, z0 + 0.03); } else { G.box(b, x0 - 0.07, x0 + 0.07, y + 0.98, y + 1.08, z0, z1); G.box(w, x0 - 0.03, x0 + 0.03, y + 0.46, y + 0.52, z0, z1); }
    for (let i = 0; i <= n; i++) { const x = ax ? x0 + L * i / n : x0, z = ax ? z0 : z0 + L * i / n; G.box(w, x - 0.06, x + 0.06, y, y + 1.0, z - 0.06, z + 0.06); }
  };
  const ramp = (r, x0, x1, yA, yB, z0, z1, c) => {   // 階段（当たり判定は坂）。x0 で yA、x1 で yB
    S.ramp.push([x0, x1, yA, yB, z0, z1]); const n = Math.round(Math.abs(yB - yA) / 0.32), dx = (x1 - x0) / n, dy = (yB - yA) / n; for (let i = 0; i < n; i++) { const a = x0 + dx * i, b = a + dx, y = yA + dy * (i + 1); G.box([r, 'wood', i % 2 ? c : c], Math.min(a, b), Math.max(a, b), y - 0.34, y, z0, z1); G.box([r, 'cloth', 0x9b2a3c], Math.min(a, b) - 0.01, Math.max(a, b) + 0.01, y - 0.02, y + 0.03, z0 + 0.7, z1 - 0.7); }
    [z0, z1].forEach((z) => { G.beam && G.beam([r, 'wood', 0x5d3a22], [x0, yA + 0.05, z], [x1, yB + 0.05, z], 0.16, 0.5); G.beam && G.beam([r, 'wood', 0xb88a3a], [x0, yA + 1.05, z], [x1, yB + 1.05, z], 0.12, 0.1); for (let i = 0; i <= 5; i++) { const x = x0 + (x1 - x0) * i / 5, y = yA + (yB - yA) * i / 5; G.box([r, 'wood', 0x5d3a22], x - 0.06, x + 0.06, y, y + 1.05, z - 0.06, z + 0.06); } });
  };
  const ladder = (r, x, z, y0, y1, out) => { S.lad.push([x, z, y0, y1, out[0], out[1]]); const al = Math.abs(out[0]) > 0.5, st = [r, 'metal', 0xc08a3c]; for (const s of [-0.42, 0.42]) { if (al) G.box(st, x - 0.05, x + 0.05, y0, y1 + 1, z + s - 0.05, z + s + 0.05); else G.box(st, x + s - 0.05, x + s + 0.05, y0, y1 + 1, z - 0.05, z + 0.05); } for (let y = y0 + 0.3; y < y1 + 0.2; y += 0.4) { if (al) G.box(st, x - 0.03, x + 0.03, y, y + 0.06, z - 0.42, z + 0.42); else G.box(st, x - 0.42, x + 0.42, y, y + 0.06, z - 0.03, z + 0.03); } };
  const ch = (x, z, y, yaw, g) => { S.ch.push([x, y, z, yaw, g || 0]); };   // 宝箱：g 0＝ふつう 1＝いい物 2＝すごい物

  // ---------- 色 ----------
  const HF = ['h', 'plank', 0x8a5a38], HW = ['h', 'panel', 0x2f5f58], HC = ['h', 'plank', 0x6d4a30], SF = ['s', 'plate', 0x5b646c], SW = ['s', 'plate', 0x7b6a58], CF = ['c', 'plate', 0x646b70], CW = ['c', 'plank', 0x7c5638], FF = ['f', 'plank', 0x94643f], FW = ['f', 'panel', 0x7b3f45], FC = ['f', 'plank', 0x7a5437], OW = ['e', 'plank', 0x8d5a34], WD = (r, c) => [r, 'wood', c || 0x7a4c2b], MT = (r, c) => [r, 'metal', c || 0x59636d], BR = (r) => [r, 'metal', 0xc9973f], CL = (r, c) => [r, 'cloth', c];

  // ---------- 床 ----------
  floor(D1, 1.4, -54, -30, -W, W, [], SF, null); floor(D1, 1.4, -30, 22, -W, W, [[-22, -12, -5, 5], [11.1, 13.7, -7.4, -4.6]], CF, null); floor(D1, 1.4, 22, 54, -W, W, [], ['f', 'plate', 0x4c545c], null);
  G.q(['e', 'plank', 0x6b4226], [[-54.6, 0.6, -13.6], [-22, 0.6, -13.6], [-22, 0.6, 13.6], [-54.6, 0.6, 13.6]], [0, -1, 0]); G.q(['e', 'plank', 0x6b4226], [[-12, 0.6, -13.6], [54.6, 0.6, -13.6], [54.6, 0.6, 13.6], [-12, 0.6, 13.6]], [0, -1, 0]); G.q(['e', 'plank', 0x6b4226], [[-22, 0.6, -13.6], [-12, 0.6, -13.6], [-12, 0.6, -5], [-22, 0.6, -5]], [0, -1, 0]); G.q(['e', 'plank', 0x6b4226], [[-22, 0.6, 5], [-12, 0.6, 5], [-12, 0.6, 13.6], [-22, 0.6, 13.6]], [0, -1, 0]);
  floor(D2, 0.6, -54, -30, -W, W, [[-53.9, -51.3, 10, 12.6]], ['s', 'plate', 0x6d757c], ['s', 'plate', 0x50585f]); floor(D2, 0.6, -30, 22, -W, W, [[-21, -7.4, 8.4, 12.6]], HF, ['c', 'plank', 0x5a3d28]); floor(D2, 0.6, 22, 54, -W, W, [], FF, ['f', 'plate', 0x444c54]);
  floor(D3, 0.5, -30, 22, 9, W, [], HF, HC); floor(D3, 0.5, -30, 22, -W, -9, [], HF, HC); floor(D3, 0.5, 17, 22, -9, 9, [], HF, HC); floor(D3, 0.5, -30, -26, -9, 9, [], HF, HC); floor(D3, 0.5, -9, -6, -9, 9, [], HF, HC); floor(D3, 0.6, 22, 54, -W, W, [], FF, FC);
  floor(D4, 0.5, -30, 22, 9, W, [[-22.4, -8, 9.4, 12.9]], HF, HC); floor(D4, 0.5, -30, 22, -W, -9, [[-29.7, -27.4, -12.2, -9.8]], HF, HC); floor(D4, 0.5, -30, -25, -9, 9, [], HF, HC); floor(D4, 0.5, 5, 8, -9, 9, [], HF, HC); floor(D4, 0.6, 22, 54, -W, W, [], FF, FC); floor(D4, 0.6, -54, -30, -W, W, [], ['s', 'plank', 0x5e3b2a], ['s', 'plate', 0x59626a]);
  floor(TP, 0.6, -54, -30, -15, 15, [], ['e', 'plank', 0xa9754a], ['s', 'plank', 0x4b3426]); floor(TP, 0.6, -30, 22, -15, 15, [[-14, 2, -6, 6]], ['e', 'plank', 0xa9754a], ['h', 'plank', 0x5a3c28]); floor(TP, 0.6, 22, 56, -15, 15, [[51.3, 53.9, -10.2, -7.8]], ['e', 'plank', 0xa9754a], ['f', 'plank', 0x5a3c28]); floor(TP, 0.6, -56, -54, -15, 15, [], ['e', 'plank', 0xa9754a], null);
  // ---------- 外のかべ（中の面と、外の面） ----------
  const SD = [[-17, -11, D2, 14.8], [4, 10, D2, 14.8]], LW = [[47.2, 53, 11.3, 15.6]];
  [[13, 1], [-13.6, -1]].forEach((q) => { const s = q[1], i = (st, sp) => s > 0 ? [st, sp] : [sp, st];
    [[-54, -30, SW, []], [-30, 22, HW, SD], [22, 54, FW, LW]].forEach((r) => { const a = i(r[2], OW); wall('z', q[0], 0.6, r[0], r[1], r[0] === -30 ? D2 - 0.6 : D1, H1, r[3], a[0], a[1]); }); const c = i(CW, OW); wall('z', q[0], 0.6, -30, 22, D1, D2 - 0.6, [], c[0], c[1]); });
  wall('x', -54.6, 0.6, -13.6, 13.6, D1 - 1.4, H1, [[-9, 9, D2, 21]], OW, SW); wall('x', 54, 0.6, -13.6, 13.6, D1 - 1.4, H1, [[-9, 9, 19.6, 24.4]], FW, OW);
  // ガラス（通れないけど、むこうが見える）
  const glass = (x0, x1, y0, y1, z0, z1) => { put(x0, x1, y0, y1, z0, z1, 4); S.glass.push([x0, x1, y0, y1, z0, z1]); }; glass(54.2, 54.4, 19.6, 24.4, -9, 9); glass(47.2, 53, 11.3, 15.6, 13.2, 13.4); glass(47.2, 53, 11.3, 15.6, -13.4, -13.2); for (let z = -9; z <= 9; z += 3) G.box(BR('f'), 54.05, 54.6, 19.6, 24.4, z - 0.09, z + 0.09); G.box(BR('f'), 54.05, 54.6, 21.9, 22.1, -9, 9);
  // ---------- 中のしきり ----------
  wall('x', -30.25, 0.5, -W, W, D1, D2 - 0.6, [[-2.5, 2.5, D1, 6.8]], SW, CW); wall('x', -30.25, 0.5, -W, W, D2, D4 - 0.6, [[-4, 4, D2, 16.4]], SW, HW); wall('x', -30.25, 0.5, -W, W, D4, H1, [[-2.5, 2.5, D4, 31]], ['s', 'panel', 0x4d2a3c], HW);
  wall('x', 21.8, 0.4, -W, W, D1, D2 - 0.6, [[-1.5, 1.5, D1, 6]], CW, ['f', 'plate', 0x59616a]); wall('x', 21.8, 0.4, -W, W, D2, D3 - 0.6, [[-1.6, 1.6, D2, 14.4]], HW, FW); wall('x', 21.8, 0.4, -W, W, D3, D4 - 0.6, [[-2, 2, D3, 22.6]], HW, FW); wall('x', 21.8, 0.4, -W, W, D4, H1, [[9.7, 12.3, D4, 30.4], [-12.3, -9.7, D4, 30.4]], HW, FW);
  wall('x', -2.2, 0.4, -W, W, D1, D2 - 0.6, [[-2, 2, D1, 6.4]], CW, CW); wall('x', 40, 0.4, -W, W, D1, D2 - 0.6, [], ['f', 'plate', 0x59616a], null);
  [1.9, -2.2].forEach((z) => { wall('z', z, 0.3, 22.2, 46, D2, D3 - 0.6, [[25, 27, D2, 13.6], [33, 35, D2, 13.6], [41, 43, D2, 13.6]], z > 0 ? FW : ['f', 'panel', 0x3d5a78], z > 0 ? ['f', 'panel', 0x3d5a78] : FW); }); [30, 38].forEach((x) => { wall('x', x, 0.3, 2.2, W, D2, D3 - 0.6, [], ['f', 'panel', 0x3d5a78], ['f', 'panel', 0x3d5a78]); wall('x', x, 0.3, -W, -2.2, D2, D3 - 0.6, [], ['f', 'panel', 0x3d5a78], ['f', 'panel', 0x3d5a78]); });
  wall('x', 46, 0.3, -W, W, D2, D3 - 0.6, [[-1.6, 1.6, D2, 14.4]], FW, ['f', 'panel', 0x2f5f58]); wall('x', 38, 0.3, -W, W, D3, D4 - 0.6, [[-2, 2, D3, 22.4]], FW, ['f', 'plank', 0x5b3b2b]); wall('x', 46, 0.3, -W, W, D3, D4 - 0.6, [[-2, 2, D3, 22.4]], ['f', 'plank', 0x5b3b2b], ['f', 'panel', 0x2b4f5e]);
  wall('z', -0.2, 0.4, 22.2, 44, D4, H1, [], ['f', 'panel', 0x6d2338], ['f', 'panel', 0x3e5f3f]); wall('x', 44, 0.3, -W, W, D4, H1, [[5, 7.4, D4, 30], [-7.4, -5, D4, 30]], FW, ['f', 'panel', 0x2b4f5e]);
  // 宝物庫（船長の間の奥）
  wall('x', -47, 0.5, -6, 6, D4, H1, [[-1.5, 1.5, D4, 30.4]], ['s', 'plate', 0x8c7440], ['s', 'plate', 0x6a4b32]); wall('z', 6, 0.4, -54, -46.5, D4, H1, [], ['s', 'plate', 0x8c7440], ['s', 'panel', 0x4d2a3c]); wall('z', -6.4, 0.4, -54, -46.5, D4, H1, [], ['s', 'panel', 0x4d2a3c], ['s', 'plate', 0x8c7440]);

  // ---------- 階段・はしご・手すり ----------
  ramp('c', -26, -8, D1, D2, 8.6, 12.4, 0x6f4a30); ramp('h', 2, 17, D2, D3, 4.4, 8, 0x7a4c2b); ramp('h', 2, 17, D2, D3, -8, -4.4, 0x7a4c2b); ramp('h', -8, -23, D3, D4, 9.8, 12.6, 0x7a4c2b);
  ladder('s', -53.4, 11.3, D1, D2, [1, 0]); ladder('h', -29.2, -11, D3, D4, [1, 0]); ladder('f', 53.4, -9, D4, TP, [-1, 0]);
  rail('h', -26, 9, -9, 9, D3); rail('h', -6, 9, 17, 9, D3); rail('h', -26, -9, -9, -9, D3); rail('h', -6, -9, 17, -9, D3); rail('h', -26, -9, -26, 9, D3); rail('h', 17, -4.2, 17, 4.2, D3); rail('h', -9, -9, -9, 9, D3); rail('h', -6, -9, -6, 9, D3);
  rail('h', -25, 9, 5, 9, D4); rail('h', 8, 9, 21.8, 9, D4); rail('h', -25, -9, 5, -9, D4); rail('h', 8, -9, 21.8, -9, D4); rail('h', -25, -9, -25, 9, D4); rail('h', 5, -9, 5, 9, D4); rail('h', 8, -9, 8, 9, D4); rail('h', -22.4, 9.4, -8, 9.4, D4); rail('h', -21, 8.4, -7.4, 8.4, D2);
  // 外の通路（船の横）・甲板
  [1, -1].forEach((s) => { const a = s > 0 ? 13.6 : -17.6, b = s > 0 ? 17.6 : -13.6; floor(D2, 0.45, -28, 20, a, b, [], ['e', 'plank', 0xa9754a], ['e', 'plank', 0x6b4226]); const z = 17.45 * s; rail('e', -28, z, -17.5, z, D2); rail('e', -10.5, z, 3.5, z, D2); rail('e', 10.5, z, 20, z, D2); rail('e', -28, a, -28, b, D2); rail('e', 20, a, 20, b, D2); for (let x = -26; x <= 18; x += 5.5) G.beam && G.beam(WD('e', 0x4a2d1a), [x, 6.4, 13.6 * s], [x, D2 - 0.4, 17.2 * s], 0.3, 0.3);
    const y = 14.8 * s; rail('e', -56, y, -34, y, TP); rail('e', -28, y, -8, y, TP); rail('e', -2, y, 26, y, TP); rail('e', 32, y, 56, y, TP); }); rail('e', -55.8, -14.8, -55.8, 14.8, TP); rail('e', 55.8, -14.8, 55.8, 14.8, TP);

  // ---------- あかり（r,x,y,z,色,強さ,とどく距離,形 0＝なし 1＝つり下げ 2＝かべ・台） ----------
  const lp = (r, x, y, z, c, i, d, k) => G.lamp(r, x, y, z, c, i, d, k); const W1 = 0xffc37a, W2 = 0xffe2b0, FR = 0xff8a3a, BL = 0x8fd8ff;
  [[-22, 0], [-3, 0], [13, 0]].forEach((q) => { lp('h', q[0], 28.6, q[1], W2, 1.15, 17, 3); }); [-24, -13, 1, 12].forEach((x) => [12.2, -12.2].forEach((z) => { lp('h', x, D2 + 3.2, z, W1, 0.75, 9, 2); lp('h', x, D3 + 3.2, z, W1, 0.7, 8, 2); lp('h', x, D4 + 3.2, z, W1, 0.7, 8, 2); }));
  [[-23, 0], [-8, 0], [-8, 9], [-24, -10]].forEach((q) => lp('c', q[0], 8.4, q[1], W1, 0.95, 10, 1)); [2, 10, 18].forEach((x) => { lp('c', x, 7.6, 0, W1, 0.7, 7, 1); lp('c', x, 7.2, 8.5, FR, 0.55, 7, 0); lp('c', x, 7.2, -8.5, BL, 0.5, 7, 0); });
  [[-49, 9], [-49, -9], [-36, 9], [-36, -9]].forEach((q) => { lp('s', q[0], 8.2, q[1], FR, 0.9, 10, 1); }); lp('s', -38.2, 4, 0, 0xff5a1e, 1.5, 9, 0); [[-48, 0], [-36, 0]].forEach((q) => lp('s', q[0], 23, q[1], W2, 1.1, 15, 1)); [[-35, 10], [-35, -10], [-44, 11], [-44, -11]].forEach((q) => lp('s', q[0], D4 + 3.4, q[1], 0xff9a4a, 0.95, 10, 2)); lp('s', -39, 33, 0, W2, 0.9, 13, 3); lp('s', -50.5, 32, 0, 0xffe08a, 1.5, 9, 1);
  [26, 34, 42].forEach((x) => { lp('f', x, D2 + 4.6, 0, W1, 0.8, 7, 1); [7.6, -7.6].forEach((z) => lp('f', x, D2 + 5, z, W2, 0.95, 9, 1)); }); lp('f', 50, D2 + 5.4, 0, W2, 0.9, 11, 1); lp('f', 30, D3 + 5.4, 5, W2, 1, 11, 3); lp('f', 30, D3 + 5.4, -7, W1, 0.9, 10, 1); lp('f', 42, D3 + 5, 6, W1, 0.9, 9, 1); lp('f', 42, D3 + 5, -6, W1, 0.9, 9, 1); lp('f', 49, D3 + 6, 0, BL, 0.75, 12, 1);
  lp('f', 28, D4 + 5.6, 6.5, W2, 0.95, 11, 1); lp('f', 38, D4 + 5.6, 6.5, W2, 0.95, 11, 1); lp('f', 27, D4 + 5.6, -6.5, W1, 1, 11, 3); lp('f', 38, D4 + 5.6, -6.5, W1, 0.95, 11, 1); lp('f', 49, D4 + 5.4, 0, W2, 0.9, 12, 1); [[27, 8], [27, -8], [36, 0]].forEach((q) => lp('f', q[0], 7, q[1], 0x9dff8a, 0.8, 11, 1));

  // ---------- 貨物室 ----------
  { const cr = (x, z, y, s, c) => { box(['c', 'crate', c || 0xa57a46], x - s / 2, x + s / 2, y, y + s, z - s / 2, z + s / 2); }, r = 'c';
    cr(-25.5, -9.5, D1, 2.2); cr(-25.7, -9.3, D1 + 2.2, 1.6, 0x8a6236); cr(-23, -10.6, D1, 1.7, 0xb58a52); cr(-7, -9.4, D1, 2.4); cr(-5.2, -7.3, D1, 1.6, 0x8a6236); cr(-8.4, -5.2 - 1.9, D1, 1.5, 0xb58a52); cr(-4.4, 5.2, D1, 2.2, 0x8a6236); cr(-6.8, 4.9, D1, 1.6); cr(-27.6, 5.6, D1, 2);
    [[-20, -10.8], [-18.6, -11.4], [-17.3, -10.7], [-3.6, 9.6]].forEach((q) => { G.cyl(['c', 'wood', 0x8b5a30], [q[0], D1, q[1]], [q[0], D1 + 1.5, q[1]], 0.6, 0.6, 12, 3); G.cyl(MT('c'), [q[0], D1 + 0.32, q[1]], [q[0], D1 + 0.44, q[1]], 0.64, 0.64, 12, 0); G.cyl(MT('c'), [q[0], D1 + 1.06, q[1]], [q[0], D1 + 1.18, q[1]], 0.64, 0.64, 12, 0); put(q[0] - 0.55, q[0] + 0.55, D1, D1 + 1.5, q[1] - 0.55, q[1] + 0.55); });
    // ハッチのまわり：クレーン
    [-22.7, -11.3].forEach((x) => { box(MT(r, 0xb4683c), x - 0.25, x + 0.25, D1, 9.2, -5.8, -5.3); box(MT(r, 0xb4683c), x - 0.25, x + 0.25, D1, 9.2, 5.3, 5.8); G.box(MT(r, 0xb4683c), x - 0.3, x + 0.3, 8.7, 9.3, -5.8, 5.8); }); G.box(MT(r, 0xb4683c), -22.7, -11.3, 8.7, 9.3, -0.4, 0.4); G.cyl(BR(r), [-17, 8.6, -0.9], [-17, 8.6, 0.9], 0.75, 0.75, 14, 3);
    for (let x = -22; x < -12; x += 1.25) { G.box(['c', 'glow', x % 2.5 ? 0xffc83a : 0x20242a], x, x + 1.25, D1 + 0.01, D1 + 0.05, -5.7, -5.12); G.box(['c', 'glow', x % 2.5 ? 0x20242a : 0xffc83a], x, x + 1.25, D1 + 0.01, D1 + 0.05, 5.12, 5.7); }
    G.sign('c', -29.7, 6.9, 0, 5, 1, '機関室', 'x+'); G.sign('c', -2.25, 6.9, 0, 5, 1, '倉庫・ろうや', 'x-'); }
  // 倉庫・ろうや（まん中が通路。両わきに小部屋）。右の まん中＝いかりの鎖の部屋
  [2.4, -2.4].forEach((z) => { [[-1.8, 1], [3, 9], [11, 17], [19, 21.8]].forEach((q) => { put(q[0], q[1], D1, 8.6, z - 0.08, z + 0.08, 4); for (let x = q[0]; x <= q[1]; x += 0.5) G.box(MT('c', 0x3c434a), x - 0.05, x + 0.05, D1, 8.6, z - 0.05, z + 0.05, 51); G.box(MT('c', 0x3c434a), q[0], q[1], 5, 5.15, z - 0.08, z + 0.08); }); [6, 14].forEach((x) => { wall('x', x - 0.15, 0.3, z > 0 ? 2.4 : -W, z > 0 ? W : -2.4, D1, D2 - 0.6, [], CW, CW); }); });
  box(CL('c', 0xb9a988), 3.6, 5.6, D1, D1 + 0.55, 10.4, 12.7); box(CL('c', 0xb9a988), 14.6, 16.6, D1, D1 + 0.55, 10.4, 12.7); [[1, -9], [0.2, -7.6], [18, -8.6], [16.2, -11.6]].forEach((q) => box(['c', 'crate', 0x9a7040], q[0] - 0.8, q[0] + 0.8, D1, D1 + 1.5, q[1] - 0.8, q[1] + 0.8)); box(['c', 'crate', 0xb58a52], 17.4, 19, D1, D1 + 1.4, 8, 9.6);
  box(MT('c', 0x6d4a35), 9, 10.2, D1, D1 + 2.4, -10.4, -7.6); G.cyl(BR('c'), [9.6, D1 + 2.9, -10.8], [9.6, D1 + 2.9, -7.2], 1, 1, 14, 3); G.sign('c', 12.5, 7.2, -12.9, 5, 1, 'いかりの鎖', 'z+'); G.box(BR('c'), 11.2, 13.8, 8.7, 9.1, -6.4, -5.6);
  // ---------- 機関室 ----------
  { const r = 's'; G.cyl(MT(r, 0x8a5a3c), [-50, 5.3, 0], [-38.4, 5.3, 0], 2.7, 2.7, 22, 3); [-48.6, -45, -41.4, -38.7].forEach((x) => G.cyl(BR(r), [x - 0.16, 5.3, 0], [x + 0.16, 5.3, 0], 2.84, 2.84, 22, 3)); put(-50, -38.4, 2.6, 8, -2.6, 2.6); box(MT(r, 0x3d444b), -49, -46.6, D1, 3, -2, 2); box(MT(r, 0x3d444b), -42.4, -40, D1, 3, -2, 2);
    G.cyl(['s', 'glow', 0xff7a2a], [-38.36, 4.6, 0], [-38.3, 4.6, 0], 1.1, 1.1, 14, 2); G.cyl(MT(r, 0x23282e), [-38.4, 4.6, 0], [-38.2, 4.6, 0], 1.35, 1.35, 14, 0); for (let i = -2; i <= 2; i++) G.box(MT(r, 0x23282e), -38.28, -38.18, 3.4, 5.8, i * 0.42 - 0.05, i * 0.42 + 0.05);
    [-46, -42].forEach((x) => { G.cyl(MT(r, 0xb4683c), [x, 7.8, 0], [x, 9.4, 0], 0.5, 0.5, 12, 0); }); [[8.6, 0xb4683c], [-8.6, 0x4f7f78]].forEach((q) => { G.cyl(MT(r, q[1]), [-53.5, 8.4, q[0]], [-30.5, 8.4, q[0]], 0.32, 0.32, 10, 0); G.cyl(MT(r, q[1]), [-53.5, 7.4, q[0] * 1.1], [-30.5, 7.4, q[0] * 1.1], 0.2, 0.2, 8, 0); [-50, -40, -33].forEach((x) => { G.cyl(MT(r, q[1]), [x, D1, q[0] * 1.42], [x, 8.4, q[0] * 1.42], 0.24, 0.24, 8, 0); G.cyl(BR(r), [x, 5.2, q[0] * 1.42], [x, 5.5, q[0] * 1.42], 0.34, 0.34, 8, 3); }); });
    S.spin.push([-46, 6, 12.7, 'z', 2.6, 0.4, 16, 0.5, 0xb88a3a], [-42.1, 7.1, 12.7, 'z', 1.6, 0.4, 10, -0.81, 0x8f6a34], [-39.6, 4.7, 12.7, 'z', 1.9, 0.4, 12, 0.68, 0xa9793a], [-46, 6, -12.7, 'z', 2.2, 0.4, 14, -0.6, 0x8f6a34], [-41.8, 5.6, -12.7, 'z', 2.2, 0.4, 14, 0.6, 0xb88a3a]);
    box(MT(r, 0x4b5560), -35, -32.4, D1, D1 + 1.2, -12.6, -11.2); G.box(['s', 'glow', 0x7dffb0], -34.6, -33.9, D1 + 1.22, D1 + 1.26, -12.2, -11.6); G.box(['s', 'glow', 0xff5a4a], -33.6, -32.9, D1 + 1.22, D1 + 1.26, -12.2, -11.6); [[-34, 6.6], [-35.4, 7.4], [-34.4, 8.4]].forEach((q) => { G.ball(MT(r, 0x22262b), q[0], D1 + 0.4, q[1], 0.8, 1, 0.7, 1); }); G.sign('s', -30.3, 7.2, 0, 5, 1, '貨物室', 'x-'); }
  // ---------- 格納庫 ----------
  { const r = 's'; for (let x = -53; x <= -31; x += 4.4) { [13, -13].forEach((z) => G.box(MT(r, 0x59636d), x - 0.22, x + 0.22, D2, 25.2, z > 0 ? z - 0.5 : z, z > 0 ? z : z + 0.5)); G.box(MT(r, 0x59636d), x - 0.22, x + 0.22, 24.6, 25.3, -13, 13); }
    for (let i = 0; i < 9; i++) G.box(['s', 'glow', i % 2 ? 0x20242a : 0xffc83a], -53.8, -53, D2 + 0.01, D2 + 0.05, -9 + i * 2, -7 + i * 2); G.box(['s', 'glow', 0xf4f1e6], -50, -33, D2 + 0.01, D2 + 0.04, -0.14, 0.14);
    // かざってある小さい複葉機
    const p = (x, y, z) => [x - 40.5, y + D2, z + 6.6]; G.cyl(CL(r, 0xc8372d), p(-3.4, 1.7, 0), p(1.8, 1.9, 0), 0.22, 0.72, 12, 1); G.cyl(CL(r, 0xe8e0cc), p(1.8, 1.9, 0), p(2.9, 1.9, 0), 0.72, 0.6, 12, 3); [[0.7, 1.35], [0.9, 3.1]].forEach((q) => { G.box(CL(r, 0xc8372d), -40.5 + q[0] - 0.8, -40.5 + q[0] + 0.8, D2 + q[1], D2 + q[1] + 0.13, 6.6 - 4.2, 6.6 + 4.2); }); [-2.6, 2.6].forEach((z) => { G.box(WD(r), -40.5 + 0.2, -40.5 + 0.32, D2 + 1.4, D2 + 3.1, 6.6 + z - 0.06, 6.6 + z + 0.06); G.box(WD(r), -40.5 + 1.3, -40.5 + 1.42, D2 + 1.4, D2 + 3.1, 6.6 + z - 0.06, 6.6 + z + 0.06); }); G.box(CL(r, 0xe8e0cc), -44.1, -43.2, D2 + 1.8, D2 + 1.9, 5.2, 8); G.box(CL(r, 0xc8372d), -44.2, -43.3, D2 + 1.8, D2 + 3, 6.54, 6.66); [-0.9, 0.9].forEach((z) => G.cyl(MT(r, 0x23282e), p(1.1, 0.5, z - 0.1), p(1.1, 0.5, z + 0.1), 0.5, 0.5, 12, 3)); put(-44.2, -37.5, D2, D2 + 2.6, 5.7, 7.5); G.box(WD(r, 0x5a371f), -37.62, -37.5, D2 + 0.7, D2 + 3.1, 6.45, 6.75);
    // 台・ドラムかん・工具だな
    [[-34, -10.6], [-35.4, -11.4], [-34.2, -9.2]].forEach((q, i) => { G.cyl(MT(r, [0xb5402f, 0x3a6d8f, 0xb5402f][i]), [q[0], D2, q[1]], [q[0], D2 + 1.7, q[1]], 0.62, 0.62, 12, 3); put(q[0] - 0.55, q[0] + 0.55, D2, D2 + 1.7, q[1] - 0.55, q[1] + 0.55); }); box(MT(r, 0x6d4a35), -47, -42, D2, D2 + 1.1, -12.7, -11.4); G.box(MT(r, 0x39424a), -47, -42, D2 + 1.7, D2 + 3.6, -12.95, -12.8); for (let i = 0; i < 7; i++) G.box(MT(r, i % 2 ? 0xc9973f : 0xc3ccd4), -46.6 + i * 0.66, -46.5 + i * 0.66, D2 + 2, D2 + 3.2, -12.8, -12.72);
    G.sign('s', -30.3, 17.2, 0, 6, 1.1, '大ホール', 'x-'); }
  // ---------- 大ホール ----------
  { const r = 'h', col = (x, z) => { G.cyl(['h', 'wood', 0xe5d6b4], [x, D2, z], [x, H1, z], 0.42, 0.42, 12, 0); [D2, D3 - 0.9, D3, D4 - 0.9, D4, H1 - 0.8].forEach((y) => G.cyl(BR('h'), [x, y, z], [x, y + 0.4, z], 0.56, 0.56, 12, 2)); put(x - 0.4, x + 0.4, D2, H1, z - 0.4, z + 0.4); };
    [-26, -9, 5, 17].forEach((x) => { col(x, 9.05); col(x, -9.05); });
    // じゅうたん・丸いかざり
    G.box(CL(r, 0x8e2436), -29.5, 21.5, D2 + 0.005, D2 + 0.03, -2.6, 2.6, 4); G.box(CL(r, 0xd8a844), -29.5, 21.5, D2 + 0.005, D2 + 0.035, -2.75, -2.5, 4); G.box(CL(r, 0xd8a844), -29.5, 21.5, D2 + 0.005, D2 + 0.035, 2.5, 2.75, 4); [13, 10].forEach((x) => { void x; });
    [[11, 1.5], [-11, 1.5]].forEach((q) => { G.box(CL(r, 0x8e2436), -29.5, 21.5, D3 + 0.005, D3 + 0.03, q[0] - q[1], q[0] + q[1], 4); G.box(CL(r, 0x8e2436), q[0] > 0 ? -7.8 : -27.2, 21.5, D4 + 0.005, D4 + 0.03, q[0] - q[1], q[0] + q[1], 4); });
    // テーブルと いす
    [[-21, -6.2], [-14, -6.4], [-3, 6.2], [-3, -6.2], [-24.5, 5.6]].forEach((q) => { G.cyl(CL(r, 0xf3ead6), [q[0], D2 + 0.95, q[1]], [q[0], D2 + 1.02, q[1]], 1.25, 1.25, 16, 3); G.cyl(CL(r, 0xe2d5ba), [q[0], D2 + 0.5, q[1]], [q[0], D2 + 0.95, q[1]], 1.34, 1.26, 16, 0); G.cyl(WD(r), [q[0], D2, q[1]], [q[0], D2 + 0.6, q[1]], 0.16, 0.16, 8, 0); G.ball(['h', 'glow', 0xffd98a], q[0], D2 + 1.2, q[1], 0.1, 1, 1.5, 1); put(q[0] - 1, q[0] + 1, D2, D2 + 1.02, q[1] - 1, q[1] + 1); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.6, x = q[0] + Math.cos(a) * 1.9, z = q[1] + Math.sin(a) * 1.9; G.box(CL(r, 0x7a2434), x - 0.3, x + 0.3, D2 + 0.42, D2 + 0.54, z - 0.3, z + 0.3); G.box(WD(r), x - 0.26, x + 0.26, D2, D2 + 0.42, z - 0.26, z + 0.26, 51); G.box(WD(r), x + Math.cos(a) * 0.28 - 0.28, x + Math.cos(a) * 0.28 + 0.28, D2 + 0.5, D2 + 1.25, z + Math.sin(a) * 0.28 - 0.06, z + Math.sin(a) * 0.28 + 0.06); } });
    // ステージとオルガン（後ろがわ）・はた
    box(WD(r, 0x5d3a22), -29.7, -26.5, D2, D2 + 0.7, -12.8, -6.6); box(WD(r, 0x4a2d1a), -29.6, -28.3, D2 + 0.7, D2 + 3.2, -11.8, -8); for (let i = 0; i < 11; i++) { const h = 3 + Math.abs(i - 5) * -0.28 + 1.4; G.cyl(BR(r), [-29.2, D2 + 3.2, -11.5 + i * 0.32], [-29.2, D2 + 3.2 + h, -11.5 + i * 0.32], 0.12, 0.12, 8, 2); } G.box(['h', 'glow', 0xf6f0e0], -28.35, -28, D2 + 1.6, D2 + 1.68, -11, -8.8);
    [[-18, 1], [-1, 1], [14, 1], [-18, -1], [-1, -1], [14, -1]].forEach((q, i) => { const z = 8.75 * q[1]; G.cloth(r, [0x9b2a3c, 0x2f6f8a, 0xc9973f][i % 3], q[0], D4 - 0.6, z, 1.7, 5.2, i % 2); });
    G.sign('h', 21.75, 15.6, 0, 5, 1, '客室・展望室', 'x-'); G.sign('h', 21.75, 23.6, 0, 6, 1, '食堂・操舵室', 'x-'); G.sign('h', -29.7, 32.2, 0, 6, 1.1, '船長の間', 'x+'); G.sign('h', -29.7, 17.2, 0, 5, 1, '格納庫', 'x+'); G.sign('h', 21.75, 31.2, 11, 3.6, 0.9, '図書室', 'x-'); G.sign('h', 21.75, 31.2, -11, 3.6, 0.9, '船長室', 'x-');
    // 歯車の じどうはんばい機・ガラポン（階段の下）
    box(MT(r, 0x8e2f2a), 20.4, 21.7, D2, D2 + 3, 9.6, 12.2); G.box(BR(r), 20.34, 20.5, D2 + 0.1, D2 + 2.95, 9.5, 9.7); G.box(BR(r), 20.34, 20.5, D2 + 0.1, D2 + 2.95, 12.1, 12.3); G.box(['h', 'glow', 0xffe9b0], 20.36, 20.4, D2 + 1.3, D2 + 2.6, 9.9, 11.9); for (let i = 0; i < 8; i++) G.box(['h', 'glow', [0xe0523f, 0x3f8fd0, 0x4fae5c, 0xe6a52e][i % 4]], 20.3, 20.37, D2 + 1.4 + (i >> 2) * 0.6, D2 + 1.8 + (i >> 2) * 0.6, 10 + (i % 4) * 0.48, 10.34 + (i % 4) * 0.48); G.box(MT(r, 0x1d2126), 20.34, 20.42, D2 + 0.4, D2 + 0.9, 10.2, 11.6); G.sign('h', 20.3, 13.5, 10.9, 3, 0.7, '歯車の店', 'x-');
    box(WD(r, 0x7a4c2b), 20.6, 21.7, D2, D2 + 1.1, -12, -10); // ガラポン：8角形の箱・まるい窓・中の玉・手で回す取っ手・玉の出る皿
    { const y = D2 + 2.12, z = -11, C4 = [0xf2c23e, 0xe0523f, 0x3f8fd0, 0xf7f3ea]; G.cyl(['h', 'wood', 0xd8a844], [20.8, y, z], [21.55, y, z], 1.02, 1.02, 8, 3); G.cyl(MT(r, 0xa87420), [20.72, y, z], [20.84, y, z], 0.86, 0.86, 20, 1); G.cyl(['h', 'glow', 0xcfe6ec], [20.7, y, z], [20.73, y, z], 0.76, 0.76, 20, 1);
      for (let i = 0; i < 26; i++) { const a = i * 2.39996, q = Math.sqrt((i + 0.5) / 26) * 0.62; G.ball(['h', 'glow', C4[(i * 7) % 4]], 20.69, y - 0.05 + Math.sin(a) * q * 0.94, z + Math.cos(a) * q, 0.098, 0.45, 1, 1); } G.cyl(BR(r), [20.42, y, z], [20.72, y, z], 0.13, 0.13, 10, 3); G.beam && G.beam(BR(r), [20.47, y, z], [20.47, y - 0.42, z + 0.86], 0.09, 0.09); G.cyl(MT(r, 0xe0523f), [20.14, y - 0.42, z + 0.86], [20.5, y - 0.42, z + 0.86], 0.1, 0.1, 10, 3);
      G.box(WD(r, 0x5d3a22), 20.5, 20.62, D2 + 0.12, D2 + 1, -11.86, -10.14); G.box(BR(r), 20.46, 20.64, D2 + 1, D2 + 1.12, -12.02, -9.98); G.box(CL(r, 0xf7f3ea), 20.1, 20.62, D2 + 0.86, D2 + 0.92, -11.4, -10.6); [-11.42, -10.62].forEach((k) => G.box(BR(r), 20.08, 20.62, D2 + 0.86, D2 + 0.98, k, k + 0.05)); G.box(BR(r), 20.06, 20.11, D2 + 0.86, D2 + 0.98, -11.42, -10.57); [[-11.2, 0xf2c23e], [-10.95, 0x3f8fd0]].forEach((q) => G.ball(['h', 'glow', q[1]], 20.34, D2 + 1, q[0], 0.09, 1, 1, 1)); } G.sign('h', 20.3, 13.5, -11, 3, 0.7, '飛行機ガラポン', 'x-'); S.shop = [19.4, D2, 10.9]; S.gara = [19.6, D2, -11]; }
  // ---------- 客室・展望室 ----------
  [26, 34, 42].forEach((x, i) => [1, -1].forEach((s) => { const c = [0x3f7fb0, 0xb0503f, 0x5b8f4a, 0x8a5fb0, 0xc08a2e, 0x3f9a8f][i * 2 + (s > 0 ? 0 : 1)], z = (a, b) => s > 0 ? [a, b] : [-b, -a], q = z(9.6, 12.9), k = z(10.2, 12.6); box(WD('f'), x - 3.6, x - 1.4, D2, D2 + 0.45, q[0], q[1]); G.box(CL('f', 0xf3ead6), x - 3.55, x - 1.45, D2 + 0.45, D2 + 0.72, q[0] + 0.05, q[1] - 0.05); G.box(CL('f', c), x - 3.56, x - 1.44, D2 + 0.6, D2 + 0.76, s > 0 ? q[0] : q[0] + 1, s > 0 ? q[1] - 1 : q[1]); G.box(CL('f', 0xffffff), x - 3.1, x - 1.9, D2 + 0.7, D2 + 0.9, s > 0 ? 12.1 : -12.7, s > 0 ? 12.7 : -12.1);
    const t = z(12, 12.9); box(WD('f', 0x5d3a22), x + 0.6, x + 2.6, D2, D2 + 0.95, t[0], t[1]); G.ball(['f', 'glow', 0xffe2a8], x + 2.2, D2 + 1.25, 12.4 * s, 0.2); G.box(CL('f', c), x - 3, x + 3, D2 + 0.005, D2 + 0.025, s > 0 ? 4 : -9, s > 0 ? 9 : -4, 4); G.pane('f', x, D2 + 4, 13 * s, 1.1, s > 0 ? 'z-' : 'z+'); void k; }));
  G.box(CL('f', 0x2f6f8a), 22.2, 46, D2 + 0.005, D2 + 0.03, -1.3, 1.3, 4); [7.6, -7.6].forEach((z) => { box(CL('f', 0x2f6f5a), 47.4, 48.4, D2, D2 + 0.55, z - 2.4, z + 2.4); box(CL('f', 0x2f6f5a), 47.1, 47.5, D2, D2 + 1.2, z - 2.4, z + 2.4); box(WD('f'), 50, 51.2, D2, D2 + 0.5, z - 0.9, z + 0.9); }); G.cyl(BR('f'), [52.4, D2 + 1.4, 0], [53.4, D2 + 1.9, 0], 0.16, 0.26, 12, 3); G.cyl(WD('f'), [52.4, D2, 0], [52.4, D2 + 1.4, 0], 0.08, 0.08, 6, 0);
  // ---------- 食堂・武器庫・操舵室 ----------
  { const r = 'f'; box(WD(r), 24.6, 35.6, D3 + 0.86, D3 + 0.98, 5.4, 8.2); [[25, 5.8], [35.2, 5.8], [25, 7.8], [35.2, 7.8]].forEach((q) => G.box(WD(r, 0x5d3a22), q[0] - 0.1, q[0] + 0.1, D3, D3 + 0.86, q[1] - 0.1, q[1] + 0.1)); G.box(CL(r, 0xf3ead6), 24.5, 35.7, D3 + 0.98, D3 + 1.0, 6.1, 7.5); for (let i = 0; i < 6; i++) { const x = 25.8 + i * 1.72; [4.8, 8.8].forEach((z) => { G.box(CL(r, 0x7a2434), x - 0.3, x + 0.3, D3 + 0.42, D3 + 0.54, z - 0.3, z + 0.3); G.box(WD(r), x - 0.26, x + 0.26, D3, D3 + 0.42, z - 0.26, z + 0.26, 51); const b = z < 6 ? z - 0.3 : z + 0.3; G.box(WD(r), x - 0.3, x + 0.3, D3 + 0.5, D3 + 1.35, b - 0.05, b + 0.05); }); G.cyl(['f', 'glow', 0xfbf6ea], [x, D3 + 1.0, 5.9], [x, D3 + 1.03, 5.9], 0.24, 0.24, 10, 2); G.cyl(['f', 'glow', 0xfbf6ea], [x, D3 + 1.0, 7.7], [x, D3 + 1.03, 7.7], 0.24, 0.24, 10, 2); }
    box(MT(r, 0x8d99a6), 25, 36, D3, D3 + 1.1, -12.9, -11.4); box(MT(r, 0x8d99a6), 27, 34, D3, D3 + 1.05, -8.2, -7); [27, 29, 31.4].forEach((x, i) => { G.cyl(MT(r, 0x23282e), [x, D3 + 1.1, -12.1], [x, D3 + 1.6, -12.1], 0.42, 0.42, 12, 2); if (i === 1) G.cyl(['f', 'glow', 0xe07a2a], [x, D3 + 1.58, -12.1], [x, D3 + 1.61, -12.1], 0.36, 0.36, 12, 2); }); G.box(MT(r, 0x6d7780), 28, 33, D3 + 4, D3 + 5.6, -12.9, -11.6);
    for (let i = 0; i < 7; i++) { const x = 39.4 + i * 0.95; G.box(MT(r, 0x3a424a), x - 0.05, x + 0.05, D3 + 1, D3 + 3, 12.7, 12.86); G.box(WD(r, 0x8a5a38), x - 0.09, x + 0.09, D3 + 0.8, D3 + 1.5, 12.66, 12.9); } box(WD(r, 0x4a2d1a), 38.8, 45.4, D3, D3 + 0.7, 12.2, 12.95); box(['f', 'crate', 0x5f7446], 39.4, 41, D3, D3 + 1, -12.6, -10.8); box(['f', 'crate', 0x5f7446], 41.4, 43, D3, D3 + 1, -12.6, -10.8); box(['f', 'crate', 0x5f7446], 40.2, 41.8, D3 + 1, D3 + 2, -12.6, -10.8);
    box(WD(r, 0x4a2d1a), 51.6, 53.4, D3, D3 + 1.15, -8, -2.4); box(WD(r, 0x4a2d1a), 51.6, 53.4, D3, D3 + 1.15, 2.4, 8); for (let i = 0; i < 10; i++) { const z = i < 5 ? -7.4 + i : 3 + (i - 5); G.cyl(BR(r), [52.2, D3 + 1.15, z], [52.2, D3 + 1.2, z], 0.34, 0.34, 12, 2); G.cyl(['f', 'glow', [0x9fe8ff, 0xffe08a, 0xff9a8a][i % 3]], [52.2, D3 + 1.2, z], [52.2, D3 + 1.22, z], 0.27, 0.27, 12, 2); } G.cyl(WD(r, 0x5d3a22), [50.6, D3, 0], [50.6, D3 + 1.2, 0], 0.22, 0.16, 8, 0); S.spin.push([50.2, D3 + 1.7, 0, 'x', 1.0, 0.12, -8, 0.12, 0xb88a3a]); put(50.2, 51, D3, D3 + 1.6, -0.3, 0.3); G.box(CL(r, 0x26485a), 46.4, 54, D3 + 0.005, D3 + 0.03, -3.4, 3.4, 4); }
  // ---------- 図書室・船長室・海図室 ----------
  { const r = 'f', bk = (x0, x1, z0, z1) => { box(WD(r, 0x5d3a22), x0, x1, D4, D4 + 4.4, z0, z1); const al = x1 - x0 > z1 - z0, L = al ? x1 - x0 : z1 - z0, C = [0x9b2a3c, 0x2f6f8a, 0xc9973f, 0x4f7a43, 0x6b4a86, 0xd9cfb4]; for (let s = 0; s < 4; s++) for (let i = 0; i < L / 0.42 - 0.6; i++) { const o = 0.22 + i * 0.42, h = 0.56 + ((i * 7 + s * 5) % 5) * 0.06, y = D4 + 0.35 + s * 1.02, c = C[(i * 3 + s * 2 + (x0 | 0)) % 6]; if ((i * 5 + s * 3) % 11 === 0) continue; if (al) { G.box([r, 'wood', c], x0 + o, x0 + o + 0.32, y, y + h, z0 - 0.03, z0 + 0.02); G.box([r, 'wood', c], x0 + o, x0 + o + 0.32, y, y + h, z1 - 0.02, z1 + 0.03); } else { G.box([r, 'wood', c], x0 - 0.03, x0 + 0.02, y, y + h, z0 + o, z0 + o + 0.32); G.box([r, 'wood', c], x1 - 0.02, x1 + 0.03, y, y + h, z0 + o, z0 + o + 0.32); } } };
    bk(26, 33, 12.2, 12.9); bk(35, 41, 12.2, 12.9); bk(27, 28, 3, 9); bk(32, 33, 3, 9); bk(37, 38, 3, 9); box(WD(r), 40, 42.4, D4 + 0.8, D4 + 0.95, 5, 7.4); G.box(WD(r), 41, 41.4, D4, D4 + 0.8, 6, 6.4); G.ball(['f', 'glow', 0xa8ffd0], 41.2, D4 + 1.25, 6.2, 0.22);
    box(WD(r, 0x5a2f1c), 33, 35.2, D4, D4 + 1.1, -9, -4.4); G.box(CL(r, 0x24563f), 33.2, 35, D4 + 1.1, D4 + 1.13, -8.6, -4.8); box(CL(r, 0x7a2434), 36.4, 37.4, D4, D4 + 1.5, -7.4, -6); G.ball(MT(r, 0x3f7fb0), 34.6, D4 + 1.6, -8.2, 0.4); box(WD(r), 23, 25.2, D4, D4 + 0.5, -6, -2.2); G.box(CL(r, 0x9b2a3c), 23.05, 25.15, D4 + 0.5, D4 + 0.8, -5.9, -2.3); G.box(CL(r, 0x6d2338), 26, 42, D4 + 0.005, D4 + 0.03, -11, -2.4, 4);
    box(MT(r, 0x3b444f), 26.2, 28.2, D4, D4 + 2.4, -12.9, -11.5); S.safe = [27.2, D4, -11.3]; G.cyl(BR(r), [27.2, D4 + 1.3, -11.5], [27.2, D4 + 1.3, -11.36], 0.42, 0.42, 14, 2); G.box(['f', 'glow', 0xff5a4a], 26.6, 26.7, D4 + 2, D4 + 2.1, -11.5, -11.46); G.sign('f', 27.2, D4 + 3.2, -12.9, 3, 0.7, '金庫', 'z+');
    box(WD(r), 47, 50.4, D4 + 0.85, D4 + 1, -2, 2); [[47.3, -1.7], [50.1, -1.7], [47.3, 1.7], [50.1, 1.7]].forEach((q) => G.box(WD(r, 0x5d3a22), q[0] - 0.12, q[0] + 0.12, D4, D4 + 0.85, q[1] - 0.12, q[1] + 0.12)); G.box(CL(r, 0xe9dcb8), 47.3, 50.1, D4 + 1, D4 + 1.02, -1.6, 1.6); G.ball(MT(r, 0x3f7fb0), 46.2, D4 + 1.5, 10.6, 0.9); G.cyl(BR(r), [46.2, D4, 10.6], [46.2, D4 + 0.7, 10.6], 0.5, 0.2, 10, 0); put(45.5, 46.9, D4, D4 + 2.3, 9.9, 11.3); }
  // ---------- 船長の間・宝物庫 ----------
  { const r = 's'; G.box(CL(r, 0x7a1f30), -46, -30.3, D4 + 0.005, D4 + 0.03, -3, 3, 4); G.box(CL(r, 0xd8a844), -46, -30.3, D4 + 0.005, D4 + 0.035, -3.2, -2.9, 4); G.box(CL(r, 0xd8a844), -46, -30.3, D4 + 0.005, D4 + 0.035, 2.9, 3.2, 4);
    [[-33, 9], [-33, -9], [-43, 9], [-43, -9]].forEach((q) => { G.cyl(['s', 'wood', 0x5a3448], [q[0], D4, q[1]], [q[0], H1, q[1]], 0.6, 0.6, 12, 0); G.cyl(BR(r), [q[0], D4, q[1]], [q[0], D4 + 0.6, q[1]], 0.8, 0.8, 12, 2); G.cyl(BR(r), [q[0], H1 - 0.6, q[1]], [q[0], H1, q[1]], 0.8, 0.8, 12, 0); put(q[0] - 0.55, q[0] + 0.55, D4, H1, q[1] - 0.55, q[1] + 0.55); }); [[-38, 12.6, 1], [-38, -12.6, -1]].forEach((q, i) => G.cloth(r, 0x7a1f30, q[0], H1 - 0.5, q[1], 3, 6, i));
    [-3.6, 0, 3.6].forEach((z) => { box(['s', 'panel', 0xe5d6b4], -51.6, -50.4, D4, D4 + 0.9, z - 0.6, z + 0.6); G.box(CL(r, 0x7a1f30), -51.7, -50.3, D4 + 0.9, D4 + 0.98, z - 0.7, z + 0.7); }); S.ped = [[-51, D4 + 1, -3.6], [-51, D4 + 1, 0], [-51, D4 + 1, 3.6]]; [[-53, 5], [-52.6, -5.2], [-48.2, 5.2]].forEach((q) => { for (let i = 0; i < 9; i++) { const a = i * 2.4, d = 0.12 * i; G.cyl(['s', 'metal', 0xffcf4a], [q[0] + Math.cos(a) * d, D4 + 0.02 + (9 - i) * 0.05, q[1] + Math.sin(a) * d], [q[0] + Math.cos(a) * d, D4 + 0.08 + (9 - i) * 0.05, q[1] + Math.sin(a) * d], 0.3, 0.3, 8, 2); } }); G.sign('s', -46.45, 31.4, 0, 4, 0.9, '宝物庫', 'x+'); }
  // ---------- 隠し倉庫 ----------
  [[26, 10.6], [28.4, 11], [26.4, -10.8], [29, -11]].forEach((q) => box(['f', 'crate', 0x4f7a43], q[0] - 0.9, q[0] + 0.9, D1, D1 + 1.7, q[1] - 0.9, q[1] + 0.9)); [[31, 7], [33.4, -7]].forEach((q) => { G.cyl(MT('f', 0x3f7f78), [q[0], D1, q[1]], [q[0], D1 + 4, q[1]], 1.3, 1.3, 14, 3); put(q[0] - 1.2, q[0] + 1.2, D1, D1 + 4, q[1] - 1.2, q[1] + 1.2); G.cyl(['f', 'glow', 0x8affc0], [q[0], D1 + 1.6, q[1]], [q[0], D1 + 2.4, q[1]], 1.33, 1.33, 14, 0); });
  // ---------- 甲板の上 ----------
  { const r = 'e'; [[-44, 1], [-22, 1], [12, 1], [40, 1], [-44, -1], [-22, -1], [12, -1], [40, -1]].forEach((q) => { const x = q[0], s = q[1]; box(WD(r, 0x5d3a22), x - 0.7, x + 0.7, TP, TP + 0.7, s > 0 ? 11.2 : -13.4, s > 0 ? 13.4 : -11.2); G.cyl(MT(r, 0x2c3238), [x, TP + 1, 11 * s], [x, TP + 1.15, 15.6 * s], 0.42, 0.3, 12, 3); });
    box(WD(r, 0x7a4c2b), 34, 44, TP, TP + 3.4, -4, 4); G.box(['e', 'wood', 0x9b2a3c], 33.6, 44.4, TP + 3.4, TP + 3.7, -4.4, 4.4); G.box(['e', 'glow', 0xffd98a], 33.94, 34, TP + 1.4, TP + 2.5, -2.6, -1); G.box(['e', 'glow', 0xffd98a], 33.94, 34, TP + 1.4, TP + 2.5, 1, 2.6); G.cyl(BR(r), [38, TP + 3.7, 0], [38, TP + 5.2, 0], 0.12, 0.12, 8, 0); G.cyl(BR(r), [38, TP + 4.4, 0], [38, TP + 5.1, 0], 0.55, 0.26, 12, 2); box(['e', 'crate', 0xa57a46], -39, -37, TP, TP + 2, -8, -6); box(['e', 'crate', 0x8a6236], -36.6, -35, TP, TP + 1.6, -7.6, -6); box(['e', 'crate', 0xa57a46], 20, 22, TP, TP + 2, 6, 8); box(['e', 'crate', 0xa57a46], 22.2, 23.8, TP, TP + 1.6, 6.4, 8);
    [[-14, 2, -6.6, -6], [-14, 2, 6, 6.6]].forEach((q) => box(BR(r), q[0] - 0.6, q[1] + 0.6, TP, TP + 0.5, q[2], q[3])); box(BR(r), -14.6, -14, TP, TP + 0.5, -6.6, 6.6); box(BR(r), 2, 2.6, TP, TP + 0.5, -6.6, 6.6); [[-50, 0], [-28, 11], [-28, -11], [8, 11], [8, -11], [30, 11], [30, -11], [52, 4]].forEach((q) => lp('e', q[0], TP + 2.6, q[1], W1, 0.8, 10, 4)); }

  // ---------- 宝箱・数字の札・バルブ・上昇じょうき ----------
  [[-74, -58, 7.5, 63], [-58, -38, 11.5, 62], [-38, -14, 15.4, 61], [-14, 44, 17.2, 61], [44, 64, 15.2, 60.6], [64, 75, 10, 60]].forEach((q) => { const r = q[2], y = q[3]; put(q[0], q[1], y - r * 0.4, y + r * 0.4, -r * 0.9, r * 0.9); put(q[0], q[1], y + r * 0.4, y + r * 0.78, -r * 0.62, r * 0.62); put(q[0], q[1], y - r * 0.78, y - r * 0.4, -r * 0.62, r * 0.62); put(q[0], q[1], y + r * 0.78, y + r, -r * 0.3, r * 0.3); });
  put(-10.5, -1.5, 77.6, 79.2, -3.4, 3.4); [[54.6, 60, 10.6, 17], [60, 65, 6.6, 17.4], [65, 68.5, 2.6, 18]].forEach((q) => put(q[0], q[1], 3, q[3], -q[2], q[2])); [17.5, -19.5].forEach((z) => put(-54, -44, 11.4, 15.4, z, z + 2));
  const PI = Math.PI; ch(-28, -11.8, D1, PI / 2); ch(-9.6, -11.8, D1, 0); ch(-4, 12, D1, PI); ch(-52, -11.4, D1, PI / 2, 1); ch(-32, 11.4, D1, -PI / 2); ch(2, -11.6, D1, 0); ch(2, 6, D1, PI); ch(20, 11.6, D1, PI); ch(20, -11.6, D1, 0); ch(8, -11.8, D1, 0);
  ch(36.6, 10.6, D1, PI, 1); ch(36.6, -10.6, D1, 0, 1); ch(38.6, 0, D1, -PI / 2, 2);
  ch(-32, -7.4, D2, -PI / 2); ch(-51, -11.6, D2, 0); ch(-28.4, 11.8, D2, PI); ch(15, -11.8, D2, 0); ch(12, 11.8, D2, PI); ch(28.6, 11.4, D2, PI); ch(36.6, 11.4, D2, PI); ch(44.6, -11.4, D2, 0); ch(28.6, -11.4, D2, 0); ch(52.4, 11, D2, PI);
  ch(-14, -12.2, D3, 0); ch(20.4, 12, D3, PI); ch(23.4, -6, D3, PI / 2); ch(44.6, 9, D3, -PI / 2, 1); ch(47.6, -11.8, D3, 0);
  ch(6.5, 0, D4, PI / 2, 1); ch(-4, -12.2, D4, 0); ch(42.6, 11.6, D4, PI); ch(41.6, -11.6, D4, 0, 1); ch(45.6, -11.6, D4, 0); ch(-52.4, 10.6, D4, PI / 2, 1); ch(-52.4, -10.6, D4, PI / 2, 1); ch(-50, 11.6, TP, PI); ch(28, -12, TP, 0); ch(-6, 0, 79.2, 0, 2);
  S.plate = [[-30.32, 5.4, 9, 'x-'], [-2.26, 5, -8, 'x-'], [-53.95, 14, -11, 'x+'], [-29.7, 13.4, 9, 'x+'], [21.75, 21.4, -10, 'x-'], [26, 14.4, 12.94, 'z-'], [34, 14.2, -12.94, 'z+'], [37.94, 21, 8, 'x-'], [45.94, 21.4, -8, 'x-'], [33, 29.6, 12.1, 'z-'], [43.94, 29.4, -9.6, 'x-'], [-37, 29.6, -12.9, 'z+'], [10, 12.5, -13.7, 'z-'], [36.9, 13.4, 2.28, 'z+']];
  S.valve = [[-36, 4, 12.9, 'z-'], [-4.2, 4, -12.9, 'z+'], [21.7, 4, 9, 'x-']]; S.vent = [[-16, D2, 0, 30], [12, D2, 0, 27.5]];
  S.secret = [21.7, 22.3, D1, 6.05, -1.5, 1.5]; S.vault = [-47.1, -46.4, D4, 30.45, -1.5, 1.5];
  S.home = [['h', -20, 24, 3], ['h', -6, 29, -4], ['h', 9, 23, 5], ['h', -14, 19, -5], ['h', 3, 15.5, 3], ['t', -34, 42, 6], ['t', 8, 42, -8], ['t', 44, 42, 7], ['g', -46, 19, -5], ['g', -36, 21, 4], ['c', -19, 7, -8], ['c', -9, 7, 6], ['b', -40, 31.5, 7], ['b', -40, 31.5, -7]]; S.boss = ['b', -41, 28.5, 0];
  S.zone = { h: [-29.4, 21.4, D2, 33.8, -12.6, 12.6], t: [-54, 54, TP, 43.4, -21, 21], g: [-53.6, -30.4, D2, 24.6, -12.4, 12.4], c: [-29.6, -2.4, D1, 9.1, -12.6, 12.6], b: [-46.2, -30.6, D4, 33.8, -12.4, 12.4] };
  S.near = [-96, 82, -14, 92, -34, 34]; S.in = [-56, 56, 0, 44, -18.2, 18.2]; S.chain = [[12.5, -6, 1], [-44, -9, 0], [-44, 9, 0], [44, -9, 0], [44, 9, 0]]; S.hatch = [-17, 0]; S.whale = { x0: -92, x1: 80, y: 61, r: 17.5 };
  return S;
};

function createWorld(io, WCFG) {
const IS_MAIN = !!WCFG.main;
const _iv = [];   // このワールドの定期処理（ワールドを閉じる時に止めるため）
const setInterval = function (fn, ms) { const h = global.setInterval(fn, ms); _iv.push(h); return h; };
const pubInfo = function () { return IS_MAIN ? { main: true, id: 'main', name: 'メインワールド' } : { id: WCFG.id, name: WCFG.name, ownerName: WCFG.ownerName, dropOnDeath: WCFG.dropOnDeath, pvp: WCFG.pvp, blocks: WCFG.blocks, botCount: WCFG.botCount, half: WCFG.half, spawnMode: WCFG.spawnMode, spawnY: WCFG.spawnY, maxPlayers: WCFG.maxPlayers }; };
const players = {};
const TMWREF = { io: io, players: players, name: IS_MAIN ? 'メインワールド' : String(WCFG.name || '個人サーバー'), fk: () => { try { return FKM; } catch (e) { return null; } }, tagS: '' }; TM.W.add(TMWREF);   // ★ver.64：👥 チームは全ワールド共通
// ---------- ★ver.14：通信量を減らす道具 ----------
const GAME_ROOM = 'fpsGame';            // ゲームに入っている人だけの「部屋」。位置の知らせは、この部屋の人にだけ送る（チャット用の接続には送らない）
const BCAST_KEEPALIVE_MS = 3500;        // 前回と同じ内容の時は、この間隔(ms)に1回だけ送る（動いている間は、0.1秒ごとのまま）
const HIDE_KEYS = { as: 1, hid: 1, mark: 1, stf: 1, pk: 1, slp: 1, slz: 1, asNear: 1, asChAt: 1, asGaAt: 1, velX: 1, velZ: 1, lastUpdateT: 1, lastGodHitAt: 1, lastDeath: 1, rate: 1, id: 1, owner: 1, admin: 1, banLock: 1, vio: 1, lastAct: 1, lastHitBy: 1, ipk: 1, hits: 1, shd: 1, crateAt: 1, gotProt: 1, invis: 1, fxBgAt: 1, fxWBad: 1, fxItemFlagUntil: 1, skin: 1, skinSlim: 1, farAt: 1, brkFrom: 1, landIn: 1, chatSp: 1, nickReal: 1, cbUntil: 1, cbSent: 1, cbInv: 1, cbJoin: 1, dgS: 1, dgOut: 1, dgNear: 1, dgGot: 1, lookSid: 1, gmUlt: 1, mineK: 1, rod: 1, blasts: 1, nukeShot: 1, uMis: 1, uBlk: 1, uOnce: 1, kits: 1, lent: 1, msS: 1, msH: 1, msP: 1, msAt: 1, wlW: 1, wlAt: 1 };   // ★ver.47：invis・fxBgAt（Owner・Admin だけに付く印）、fxWBad・fxItemFlagUntil（中の記録）、スキン（別に配る）も送らない  // ★id（アカウントのID）を、みんなに配らないように（IDが見えると、なりすまされるため）   // サーバーの中だけで使う項目（みんなには送らない）
const round2 = (v) => (typeof v === 'number' ? Math.round(v * 100) / 100 : v);      // 1cm 単位
const round3 = (v) => (typeof v === 'number' ? Math.round(v * 1000) / 1000 : v);    // 向きは 0.001 単位
function publicPlayers() {   // みんなに送る形（中身は players と同じで、内部用の項目を外し、数字を丸めたもの）
  const out = {};
  for (const sid of Object.keys(players)) {
    const p = players[sid], o = {};
    if (p.invis || p.slp) continue;   // ★ver.76：返事がない人は、出さない
    for (const k of Object.keys(p)) { if (!HIDE_KEYS[k]) o[k] = p[k]; }
    if (!p.nickReal) { const k = p.hid || (p.mark !== undefined && p.mark !== -1) ? p.mark : p.stf ? 'HMAO'[p.stf - 1] : p.pk; if (k && k !== -1) o.rk = k; } if (p.hid && o.currentWeaponId === 'banrod') o.currentWeaponId = 'knife'; if (p.hid && o.weaponId === 'banrod') o.weaponId = 'knife';   // ★ver.85：名前の横のランクの印（/nick の間は出さない）
    o.x = round2(p.x); o.y = round2(p.y); o.z = round2(p.z); o.yaw = round3(p.yaw); o.pitch = round3(p.pitch); o.health = round2(p.health);
    out[sid] = o;
  }
  if (FKM) FKM.pub(out);   // ★ver.43：偽物プレイヤーも、本物と同じ形で入れる
  return out;
}
// ==========================================
// 🧍 ★ver.46：偽物プレイヤー（Owner の /fakeplayer）。メインワールドだけ（ver.44：頭脳をサーバーへ／ver.45：神器の技・掘った穴・/tell・トレード・決闘／ver.46：パラシュート・ウィングスーツの着地・新ウィングスーツ fx39 の飛び方）
//   ・本物のプレイヤーと同じ形で playersUpdate に入る → みんなの画面で、本物と同じ見た目・名前・防具・武器・しゃがみ・ウィングスーツ
//   ・頭脳（動く・ねらう・撃つ・アイテム）も、当たり判定も、体力も、ぜんぶサーバーで動かす → 出した Owner が抜けても動き続ける
//   ・地面と壁の形は、Owner の画面から1回だけもらう（fkMap）。置かれたブロック・壊れた建物・宝箱は、サーバーが知っている分を使う
//   ・プレイヤーが遠い時は、弱い Bot をねらう（Bot も偽物をねらってくる）
//   ・ときどき、倒した時にチャットで GG・ez などと言う
//   ・神器は、ゲームと同じ技（雷・斬撃波・流星・必中の槍・満月の矢・引き寄せの鎖 など）。見た目も、みんなの画面に本物と同じように出る
//   ・掘った穴に落ちる・穴の壁に当たる（深い穴・崖には自分から入らない。下にいる相手を追う時は、人と同じように少し迷ってから飛び降りる）
//   ・高い所から落ちて大ケガしそうな時は、パラシュートを開く（プロは地面の近くまで待ってから）。ウィングスーツで飛んでいる時（空中戦）は、なめらかな角度で着地する。
//     どちらも間に合わない時は、そのまま落ちる（人と同じ反応の速さ・持ちかえの時間がかかる）。手持ちを開いている間も、ゲーム（fx39）と同じで体は落ち続ける
//   ・偽物への /tell は「届いた」ことにして、出した Owner にだけ見せる。トレード・決闘の申し込みは、返事をしない人と同じに時間切れになる
//   ・出した Owner が抜けて1時間・倒される・/fakeplayer clear・サーバーが止まる まで残る
// ==========================================
const FKM = IS_MAIN ? (function () {
  // ---------- 小さな道具 ----------
  class V3 {
    constructor(x, y, z) { this.x = x || 0; this.y = y || 0; this.z = z || 0; }
    clone() { return new V3(this.x, this.y, this.z); }
    sub(v) { this.x -= v.x; this.y -= v.y; this.z -= v.z; return this; }
    length() { return Math.hypot(this.x, this.y, this.z); }
    lengthSq() { return this.x * this.x + this.y * this.y + this.z * this.z; }
    divideScalar(s) { this.x /= s; this.y /= s; this.z /= s; return this; }
    dot(v) { return this.x * v.x + this.y * v.y + this.z * v.z; }
    addScaledVector(v, s) { this.x += v.x * s; this.y += v.y * s; this.z += v.z * s; return this; }
    distanceTo(v) { return Math.hypot(this.x - v.x, this.y - v.y, this.z - v.z); }
    lerp(v, a) { this.x += (v.x - this.x) * a; this.y += (v.y - this.y) * a; this.z += (v.z - this.z) * a; return this; }
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const wrapA = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const gauss = () => (Math.random() + Math.random() + Math.random() + Math.random() - 2) * 0.87;
  const N = (v, d) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
  const isItemId = (id) => !!id && id.indexOf('item_') === 0;
  const K = { grav: 22, aa: 66, ad: 4.4, cs: 0.6, hv: 200, fs: 5, fp: 2.3, kb: 6 };   // ゲームの数字（Owner の画面から上書き）
  const KN = { side: [0, 1.9, 1.8], fall: 1.05, hold: [0, 450, 420], back: 350, leg: 2.5, chain: 1200, weak: 0.25 };   // ★ver.89：近接のノックバック。main.js の fx112（KB_SIDE など）と同じ数字に
  const dashMul = (z) => 1.8 + 0.8 * Math.max(0, Math.min(1, (0.9 - z) / 1.1));   // ★ver.89：ダッシュは、後ろ向きの時だけ遅い（z：-1＝前 +1＝後ろ）。main.js の fpsDashMul と同じ
  const GOD_SLOW = 3000, GOD_SPEED = 1100;
  const FAR_BOT = 90;   // いちばん近い人がこれより遠い時は、Bot もねらう
  const RED = [0, 0.29, 0.51, 0.8, 0.8, 0.91];   // 防具 Lv.0〜5 をフルで着た時のダメージカット（Lv.5＝プリズム）
  const NOSTEAL = /^(item_)?(banrod|godrifle|kami_[a-z0-9_]*|cool_[a-z0-9_]*|nuke[0-9]*|stab|railgun|pro(nuke|stab|railgun|remote|meteor|rod|blackhole|sweep|freeze|thunder|carpet|tsunami|quake|volcano|stars|tornado)|pro[dx]_[a-z]+|aa_[a-z]+|lapaix|fakelapaix)$/;   // 倒した人に渡してはいけない武器
  const ITEM_ORDER = ['medkit', 'firework', 'elytra', 'bandage', 'canned_food', 'armor_plate', 'energy_drink', 'onigiri'];
  const HEALS = ['medkit', 'canned_food', 'bandage', 'energy_drink', 'onigiri'];
  const STYLES = [   // プロの手持ちの「型」（武器6つ。残り3つは 医療キット・花火・ウィングスーツ）。戦っていない時に、ときどき入れかえる
    ['rifle', 'shotgun', 'sniper', 'mace_wb', 'stungun', 'kb_stick'],
    ['smg', 'lmg', 'shotgun', 'marksman', 'mace_wb', 'stungun'],
    ['rifle', 'shotgun', 'sniper', 'katana', 'mace_wb', 'stungun'],
    ['rifle', 'marksman', 'sniper', 'shotgun', 'mace_wb', 'stungun'],
    ['lmg', 'shotgun', 'sniper', 'mace_wb', 'knife', 'stungun'],
  ];
  const PHR = ['GG', 'gg', 'GGs', 'ggs', 'W', 'w', 'lol', 'LOL', 'ez', 'Ez', 'EZ', 'GoodGame', 'goodgame', 'easy', 'Easy', 'EasyGame W', 'ez W', 'gg ez', 'GG W'];
  const F = new Map();     // pid → 偽物
  const LH = new Map();    // 偽物に撃たれた人の socket.id → { pid, name, w, at }（キルログ用）
  const BUL = [];          // 偽物の弾
  const HEARD = [];        // 聞こえた銃声
  let TG = [], TGM = new Map();   // ねらえる相手（人・偽物・Bot）。1回の計算ごとに作り直す

  // ---------- 地図（Owner の画面から1回だけもらう）----------
  const CELL = 8;
  const MAP = { ready: false, g: [], w: [], hills: [], sink: 0.08, hillTop: 0, gGrid: new Map(), wGrid: new Map(), hGrid: new Map(), gBig: [], wBig: [], gMk: new Uint32Array(0), wMk: new Uint32Array(0), mk: 0, up: null };
  const ck = (cx, cz) => cx * 100003 + cz;
  function gridAdd(grid, big, i, x0, z0, x1, z1, cell) {
    if (big && (x1 - x0 > 96 || z1 - z0 > 96)) { big.push(i); return; }
    for (let cx = Math.floor(x0 / cell); cx <= Math.floor(x1 / cell); cx++) for (let cz = Math.floor(z0 / cell); cz <= Math.floor(z1 / cell); cz++) { const k = ck(cx, cz); let a = grid.get(k); if (!a) grid.set(k, a = []); a.push(i); }
  }
  function mapBuild(gl, wl, hl, sink, c) {
    const g = [], w = [], hills = [];
    for (const a of gl) {   // 地面：回った箱 [cx,cy,cz, hx,hy,hz, 軸u(3), 軸v(3), 軸w(3), 壊れる部品の名前]
      if (!Array.isArray(a) || a.length < 15) continue;
      const q = a.slice(0, 15).map(Number); if (!q.every(Number.isFinite)) continue;
      const ce = [q[0], q[1], q[2]], h = [Math.abs(q[3]), Math.abs(q[4]), Math.abs(q[5])], ax = [[q[6], q[7], q[8]], [q[9], q[10], q[11]], [q[12], q[13], q[14]]];
      if (Math.abs(ce[0]) > 3000 || Math.abs(ce[2]) > 3000 || h[0] > 2000 || h[1] > 500 || h[2] > 2000) continue;
      const ex = [0, 1, 2].map((k) => Math.abs(ax[0][k]) * h[0] + Math.abs(ax[1][k]) * h[1] + Math.abs(ax[2][k]) * h[2]);
      const lo = [ce[0] - ex[0], ce[1] - ex[1], ce[2] - ex[2]], hi = [ce[0] + ex[0], ce[1] + ex[1], ce[2] + ex[2]];
      const flat = Math.abs(ax[1][1]) > 0.999;   // 回っていない（上が上）
      g.push({ c: ce, h: h, ax: ax, lo: lo, hi: hi, key: typeof a[15] === 'string' ? a[15].slice(0, 44) : '', base: flat && Math.abs(hi[1]) < 0.06 && lo[1] <= -0.45 && (hi[0] - lo[0]) >= 20 && (hi[2] - lo[2]) >= 20 });   // base＝地面の高さ0の板（掘れる地面）
    }
    for (const a of wl) {   // 壁：箱 [x0,y0,z0, x1,y1,z1, 壊れる部品の名前]
      if (!Array.isArray(a) || a.length < 6) continue;
      const q = a.slice(0, 6).map(Number); if (!q.every(Number.isFinite) || Math.abs(q[0]) > 3000 || Math.abs(q[2]) > 3000) continue;
      w.push({ lo: [Math.min(q[0], q[3]), Math.min(q[1], q[4]), Math.min(q[2], q[5])], hi: [Math.max(q[0], q[3]), Math.max(q[1], q[4]), Math.max(q[2], q[5])], key: typeof a[6] === 'string' ? a[6].slice(0, 44) : '' });
    }
    for (const a of hl) {   // 丘 [x, z, rx, rz, cos, sin, h, reach]
      if (!Array.isArray(a) || a.length < 8) continue;
      const q = a.slice(0, 8).map(Number); if (!q.every(Number.isFinite) || q[2] <= 0 || q[3] <= 0) continue;
      hills.push({ x: q[0], z: q[1], rx: q[2], rz: q[3], cos: q[4], sin: q[5], h: q[6], reach: q[7] });
    }
    MAP.g = g; MAP.w = w; MAP.hills = hills; MAP.sink = clamp(N(sink, 0.08), 0, 2);
    MAP.gGrid = new Map(); MAP.wGrid = new Map(); MAP.hGrid = new Map(); MAP.gBig = []; MAP.wBig = [];
    g.forEach((b, i) => gridAdd(MAP.gGrid, MAP.gBig, i, b.lo[0], b.lo[2], b.hi[0], b.hi[2], CELL));
    w.forEach((b, i) => gridAdd(MAP.wGrid, MAP.wBig, i, b.lo[0] - 0.5, b.lo[2] - 0.5, b.hi[0] + 0.5, b.hi[2] + 0.5, CELL));
    hills.forEach((hl2, i) => gridAdd(MAP.hGrid, null, i, hl2.x - hl2.reach, hl2.z - hl2.reach, hl2.x + hl2.reach, hl2.z + hl2.reach, 16));
    MAP.hillTop = hills.reduce((m, hl2) => Math.max(m, hl2.h), 0) + 0.5;
    MAP.gMk = new Uint32Array(g.length); MAP.wMk = new Uint32Array(w.length); MAP.mk = 0;
    if (c && typeof c === 'object') for (const k of Object.keys(K)) if (typeof c[k] === 'number' && Number.isFinite(c[k])) K[k] = clamp(c[k], 0, 1000);
    MAP.ready = true;
  }
  function hillH(x, z) {   // ゲームの fpsGetHillHeightAt と同じ
    const a = MAP.hGrid.get(ck(Math.floor(x / 16), Math.floor(z / 16))); if (!a) return 0;
    let best = 0;
    for (const i of a) {
      const hl = MAP.hills[i], dx = x - hl.x, dz = z - hl.z;
      if (Math.abs(dx) > hl.reach || Math.abs(dz) > hl.reach) continue;
      const lx = (hl.cos * dx - hl.sin * dz) / hl.rx, lz = (hl.sin * dx + hl.cos * dz) / hl.rz, d = Math.sqrt(lx * lx + lz * lz);
      if (d >= 1) continue;
      const y = hl.h * (0.5 + 0.5 * Math.cos(Math.PI * d)) - MAP.sink; if (y > best) best = y;
    }
    return best;
  }
  function rayObb(ox, oy, oz, dx, dy, dz, b, max) {   // 箱の外から入る所までの距離（中からは当たらない＝ゲームと同じ）
    let t0 = -Infinity, t1 = Infinity;
    const px = ox - b.c[0], py = oy - b.c[1], pz = oz - b.c[2];
    for (let i = 0; i < 3; i++) {
      const a = b.ax[i], e = a[0] * px + a[1] * py + a[2] * pz, f = a[0] * dx + a[1] * dy + a[2] * dz, h = b.h[i];
      if (Math.abs(f) < 1e-9) { if (e < -h || e > h) return -1; continue; }
      let ta = (-h - e) / f, tb = (h - e) / f; if (ta > tb) { const s = ta; ta = tb; tb = s; }
      if (ta > t0) t0 = ta; if (tb < t1) t1 = tb; if (t0 > t1) return -1;
    }
    return (t0 >= 0 && t0 <= max) ? t0 : -1;
  }
  function rayAabb(ox, oy, oz, dx, dy, dz, lo, hi, max) {
    const o = [ox, oy, oz], d = [dx, dy, dz]; let t0 = -Infinity, t1 = Infinity;
    for (let i = 0; i < 3; i++) {
      if (Math.abs(d[i]) < 1e-9) { if (o[i] < lo[i] || o[i] > hi[i]) return -1; continue; }
      let ta = (lo[i] - o[i]) / d[i], tb = (hi[i] - o[i]) / d[i]; if (ta > tb) { const s = ta; ta = tb; tb = s; }
      if (ta > t0) t0 = ta; if (tb < t1) t1 = tb; if (t0 > t1) return -1;
    }
    return (t0 >= 0 && t0 <= max) ? t0 : -1;
  }
  function digSolid(ix, iz, L) { if (L < 0) return false; if (L >= DIG_MAXD || !digInGrid(ix, iz)) return true; return !digBitOf(digCols.get(digIdx(ix, iz)), L); }   // 地面の層 L（上から。0＝草）が、まだあるか
  const digDug = (ix, iz) => DIG_ON && digCols.size > 0 && digInGrid(ix, iz) && !!digCols.get(digIdx(ix, iz));
  function digSurf(ix, iz, yTop) { for (let L = Math.max(0, Math.ceil(-yTop - 1e-6)); L < DIG_MAXD; L++) if (digSolid(ix, iz, L)) return -L; return -DIG_MAXD; }   // その升目の、yTop より下で一番上の地面
  function crateBox(c) { const y0 = (typeof c.y === 'number') ? c.y : hillH(c.x, c.z); return { lo: [c.x - 0.85, y0, c.z - 0.85], hi: [c.x + 0.85, y0 + 1.7, c.z + 0.85] }; }
  function cellsOnRay(ox, oz, dx, dz, max, fn) {   // 線が通る升目（8m）を、順に
    let cx = Math.floor(ox / CELL), cz = Math.floor(oz / CELL);
    const ex = Math.floor((ox + dx * max) / CELL), ez = Math.floor((oz + dz * max) / CELL), sx = dx > 0 ? 1 : -1, sz = dz > 0 ? 1 : -1;
    const ax = Math.abs(dx), az = Math.abs(dz);
    const tdx = ax > 1e-9 ? CELL / ax : Infinity, tdz = az > 1e-9 ? CELL / az : Infinity;
    let tmx = ax > 1e-9 ? (sx > 0 ? (cx + 1) * CELL - ox : ox - cx * CELL) / ax : Infinity, tmz = az > 1e-9 ? (sz > 0 ? (cz + 1) * CELL - oz : oz - cz * CELL) / az : Infinity;
    for (let n = 0; n < 300; n++) {
      fn(ck(cx, cz));
      if (cx === ex && cz === ez) break;
      if (tmx < tmz) { if (tmx > max) break; cx += sx; tmx += tdx; } else { if (tmz > max) break; cz += sz; tmz += tdz; }
    }
  }
  function rayDist(o, d, max, wallsOnly) {   // 壁・床・丘・ブロック・宝箱に当たるまでの距離（wallsOnly＝壁だけ）
    if (!MAP.ready) return max;
    let best = max;
    const dug = DIG_ON && digCols.size > 0;   // 掘った穴がある時は、地面の板の代わりに、層を調べる
    if (++MAP.mk >= 4e9) { MAP.mk = 1; MAP.gMk.fill(0); MAP.wMk.fill(0); }
    const mk = MAP.mk;
    const tg = (i) => { if (wallsOnly || MAP.gMk[i] === mk) return; MAP.gMk[i] = mk; const b = MAP.g[i]; if ((b.key && fxMapBroken.has(b.key)) || (dug && b.base)) return; const t = rayObb(o.x, o.y, o.z, d.x, d.y, d.z, b, best); if (t >= 0 && t < best) best = t; };
    const tw = (i) => { if (MAP.wMk[i] === mk) return; MAP.wMk[i] = mk; const b = MAP.w[i]; if (b.key && fxMapBroken.has(b.key)) return; const t = rayAabb(o.x, o.y, o.z, d.x, d.y, d.z, b.lo, b.hi, best); if (t >= 0 && t < best) best = t; };
    cellsOnRay(o.x, o.z, d.x, d.z, max, (k) => { const a = MAP.gGrid.get(k); if (a) for (const i of a) tg(i); const b = MAP.wGrid.get(k); if (b) for (const i of b) tw(i); });
    for (const i of MAP.gBig) tg(i);
    for (const i of MAP.wBig) tw(i);
    for (const c of onlineCrates) { if (!c.alive || Math.abs(c.x - o.x) > max + 2 || Math.abs(c.z - o.z) > max + 2) continue; const b = crateBox(c), t = rayAabb(o.x, o.y, o.z, d.x, d.y, d.z, b.lo, b.hi, best); if (t >= 0 && t < best) best = t; }
    if (wallsOnly) return best;
    if (dug && (o.y < 0 || o.y + d.y * best < 0)) {   // 地面の中（高さ0より下）：掘っていない層に当たる
      const s0 = o.y < 0 ? 0 : (d.y < 0 ? o.y / -d.y : best);
      for (let s2 = s0; s2 < best; s2 += 0.3) { const y = o.y + d.y * s2; if (y >= 0) { if (d.y > 0) break; continue; } if (digSolid(Math.floor(o.x + d.x * s2), Math.floor(o.z + d.z * s2), Math.floor(-y))) { best = s2; break; } }
    }
    if (MAP.hills.length && Math.min(o.y, o.y + d.y * best) < MAP.hillTop) {
      for (let s = 0.5; s < best; s += 1) { const y = o.y + d.y * s; if (y >= MAP.hillTop) { if (d.y >= 0) break; continue; } const hh = hillH(o.x + d.x * s, o.z + d.z * s); if (hh > 0 && y < hh) { best = s; break; } }
    }
    if (fxBlocks.size) { const lim = Math.min(best, 80); for (let s = 0.4; s < lim; s += 0.4) { if (fxBlocks.has(fxKeyOf(Math.floor(o.x + d.x * s), Math.floor(o.y + d.y * s), Math.floor(o.z + d.z * s)))) { best = s; break; } } }
    return best;
  }
  function losBlocked(a, b) { const d = b.clone().sub(a), L = d.length(); if (L < 0.05) return false; d.divideScalar(L); return rayDist(a, d, L - 0.05) < L - 0.05; }
  function groundAt(x, yTop, z) {   // ゲームと同じ：頭の少し上から下へ、床をさがす。なければ -0.5
    let best = -0.5, hit = false;
    const put = (y) => { if (!hit || y > best) { best = y; hit = true; } };
    if (DOMS.length) { const t67 = Date.now(); for (const q of DOMS) if (q.rk && domLive(q, t67)) for (const o of q.rk) if (o.y < yTop && Math.abs(x - o.x) < o.w + 0.1 && Math.abs(z - o.z) < o.w + 0.1) put(o.y); }   // ★ver.67：溶岩の領域の岩
    if (MAP.ready) {
      const dug = digDug(Math.floor(x), Math.floor(z));
      const chk = (i) => { const b = MAP.g[i]; if (x < b.lo[0] || x > b.hi[0] || z < b.lo[2] || z > b.hi[2] || b.lo[1] >= yTop) return; if ((b.key && fxMapBroken.has(b.key)) || (dug && b.base)) return; const t = rayObb(x, yTop, z, 0, -1, 0, b, 1e4); if (t >= 0) put(yTop - t); };
      const a = MAP.gGrid.get(ck(Math.floor(x / CELL), Math.floor(z / CELL))); if (a) for (const i of a) chk(i);
      for (const i of MAP.gBig) chk(i);
      if (MAP.hills.length) { const hh = hillH(x, z); if (hh > 0 && hh < yTop) put(hh); }
      if (dug) put(digSurf(Math.floor(x), Math.floor(z), yTop));   // 掘った穴：その升目の一番上の層
    }
    for (const c of onlineCrates) { if (!c.alive || Math.abs(c.x - x) > 0.85 || Math.abs(c.z - z) > 0.85) continue; const b = crateBox(c); if (b.hi[1] < yTop) put(b.hi[1]); }
    if (fxBlocks.size) { const ix = Math.floor(x), iz = Math.floor(z); for (let cy = Math.ceil(yTop) - 1; cy >= Math.floor(yTop) - 10; cy--) { if (cy + 1 > yTop) continue; if (fxBlocks.has(fxKeyOf(ix, cy, iz))) { put(cy + 1); break; } } }
    return best;
  }
  function wallHit(x, z, feet, head) {   // ゲームの fpsResolveHorizontalMove と同じ判定（体の幅 0.45）
    const pad = 0.45;
    const inBox = (lo, hi) => !(hi[1] < feet + 0.4 || lo[1] > head) && x > lo[0] - pad && x < hi[0] + pad && z > lo[2] - pad && z < hi[2] + pad;
    if (MAP.ready) {
      const chk = (i) => { const b = MAP.w[i]; return inBox(b.lo, b.hi) && !(b.key && fxMapBroken.has(b.key)); };
      const a = MAP.wGrid.get(ck(Math.floor(x / CELL), Math.floor(z / CELL))); if (a) for (const i of a) if (chk(i)) return true;
      for (const i of MAP.wBig) if (chk(i)) return true;
    }
    for (const c of onlineCrates) { if (!c.alive || Math.abs(c.x - x) > 2 || Math.abs(c.z - z) > 2) continue; const b = crateBox(c); if (inBox(b.lo, b.hi)) return true; }
    if (DIG_ON && digCols.size && feet + 0.4 < 0) {   // 穴の中：まわりの土は壁
      const y0 = feet + 0.4, y1 = Math.min(head, 0);
      for (let cx = Math.floor(x - pad); cx <= Math.floor(x + pad); cx++) for (let cz = Math.floor(z - pad); cz <= Math.floor(z + pad); cz++) for (let L = Math.max(0, Math.floor(-y1)); L <= Math.floor(-y0); L++) { if (-L > y0 && -L - 1 < y1 && digSolid(cx, cz, L)) return true; }
    }
    if (fxBlocks.size) {
      for (let cx = Math.floor(x - pad); cx <= Math.floor(x + pad); cx++) for (let cz = Math.floor(z - pad); cz <= Math.floor(z + pad); cz++) for (let cy = Math.floor(feet + 0.4) - 1; cy <= Math.floor(head); cy++) {
        if (fxBlocks.has(fxKeyOf(cx, cy, cz)) && inBox([cx, cy, cz], [cx + 1, cy + 1, cz + 1])) return true;
      }
    }
    return false;
  }
  function resolveMove(cx, cz, nx, nz, feet, head) { let tx = nx; if (wallHit(tx, cz, feet, head)) tx = cx; let tz = nz; if (wallHit(tx, tz, feet, head)) tz = cz; return { x: tx, z: tz }; }
  const overTower = (x, z) => Math.abs(x - ONLINE_TOWER.x) < 8 && Math.abs(z - ONLINE_TOWER.z) < 8;   // ゲームの fpsIsOverSpawnTower と同じ

  // ---------- 相手の一覧（人・偽物・Bot）----------
  function originOf(f) { const feet = f.y - (f.crouching ? 1.1 : 1.7); return feet + 0.85 * (f.crouching ? K.cs : 1); }
  function buildTargets() {
    TG = []; TGM = new Map();
    const add = (e) => { TG.push(e); TGM.set(e.id, e); };
    const now = Date.now();
    for (const sid in players) {
      const p = players[sid];
      if (!p || p.invis || !(p.health > 0) || !p.lastUpdateT || (p.banLock && p.banLock > now)) continue;
      const sy = p.crouching ? K.cs : 1;
      add({ id: sid, k: 'p', did: String(p.id || ''), x: p.x, y: p.y - 0.85 * sy, z: p.z, oy: p.y, safe: fxInSafeTower(p) || !!duelActive(sid) || p.y >= NETHER_Y || mnHere(p) || dgInB(p.x, p.z, 0) || mineSafe(p), vx: N(p.velX, 0), vz: N(p.velZ, 0), hp: p.health });
    }
    for (const f of F.values()) {
      if (!(f.health > 0)) continue;
      const oy = originOf(f);
      add({ id: f.pid, k: 'f', did: f.did, x: f.x, y: f.y - (f.crouching ? 1.1 : 1.7), z: f.z, oy: oy, safe: fxInSafeTower({ x: f.x, y: oy, z: f.z }), vx: f.vx + f.mx2, vz: f.vz + f.mz2, hp: f.health });
    }
    for (const b of bots) {
      if (b.boss || b.dg || b.as || b.mn || !(b.health > 0)) continue;
      const oy = b.y > 500 ? b.y : b.y + hillH(b.x, b.z);
      add({ id: 'bot:' + b.id, k: 'b', bot: b, x: b.x, y: oy - 1.3, z: b.z, oy: oy, safe: false, vx: 0, vz: 0, hp: b.health });
    }
  }
  const okT = (f, e) => e.id !== f.pid && !(e.k === 'f' && e.did === f.did);   // 自分・同じ Owner の偽物はねらわない

  // ---------- 偽物をつくる・持ち物 ----------
  const WW = (f, id) => (id && f.W[id]) || null;
  const II = (f, id) => (id && f.IT[id]) || null;
  const usable = (d) => !!d && !d.isItem;
  const meleeR = (w) => w.meleeRange || (w.isMace ? 4.1 : 2.8);
  function makeFake(o) {
    const t = Date.now();
    const f = {
      pid: o.pid, did: o.did, name: o.name, lv: o.lv, armor: o.armor, move: o.move, pro: o.pro, W: o.W, IT: o.IT, bi: o.bi, ws: o.ws.slice(), pin: o.pin.slice(), born: t,
      x: o.x + rnd(-0.004, 0.004), y: o.eye, z: o.z + rnd(-0.004, 0.004), yaw: o.yaw, pitch: 0, roll: 0, vx: 0, vy: 0, vz: 0, mx2: 0, mz2: 0, onGround: false, blocked: false, gy: o.eye - 1.7,
      crouching: false, isGliding: false, glideSpeed: 12, glideBoostUntil: 0, gl: null, gv: null, isParachuting: false, quick: '', peak: o.eye, peakTower: false, hoverUntil: 0,
      stunUntil: 0, slowUntil: 0, boostUntil: 0, boostMul: 1, cr: null, thr: null, health: 100, shield: 0, hurtAt: 0, lastBy: '', lastHitBy: null, deadAt: 0, left: 0, lastGodHitAt: 0, chatCd: 0, err: 0,
      bar: [], cur: '', ammo: {}, reload: null, lastShot: 0, recoil: 0, q: [], invUntil: 0, itemAt: 0, items: {},
      mv: { x: 0, z: 0, dash: false }, air: null, lastYaw: o.yaw,
      ai: { next: 0, tgt: null, hint: '', vis: {}, err: { y: 0, p: 0 }, reactUntil: 0, head: false, kami: false, qs: false, mm: 'mace', meleePref: true, kamiAt: 0, stunned: {}, stunCd: 0,
        sdir: 1, sAt: 0, dashStrafe: false, dodgeUntil: 0, dodgeDir: 1, jumpReq: false, wantJump: false, avoidUntil: 0, avoidAng: 0, style: 0, styleAt: t + rnd(60000, 120000),
        swCd: 0, airCd: t + rnd(6000, 12000), hopAt: 0, healCd: 0, armorCd: 0, orgAt: 0, semiGap: 0, crouchAt: 0, prog: { x: o.x, z: o.z, t: t }, aimYaw: o.yaw, aimPit: 0 },
    };
    loadout(f);
    return f;
  }
  function prefBar(f) {   // いまの「型」で、手持ちに入れておく武器（6つ。名前を書いた武器が先）
    const list = [], own = (w) => f.ws.indexOf(w) >= 0;
    const add = (w) => { if (w && own(w) && list.indexOf(w) < 0 && list.length < 6) list.push(w); };
    f.pin.forEach(add);
    (STYLES[f.ai.style] || STYLES[0]).forEach(add);
    f.ws.forEach(add);
    if (f.ai.kami) {   // 神器を使う気分の時は、神器も手持ちに
      const k = f.ws.find((w) => /^kami_/.test(w));
      if (k && list.indexOf(k) < 0) { for (let i = list.length - 1; i >= 0; i--) if (f.pin.indexOf(list[i]) < 0 && list[i] !== 'mace_wb' && list[i] !== 'stungun') { list.splice(i, 1); break; } add(k); }
    }
    return list;
  }
  function loadout(f) {
    f.ws = f.ws.filter((w) => usable(WW(f, w)));
    if (f.pro) {
      f.items = { medkit: 3, bandage: 4, armor_plate: 2, energy_drink: 2, firework: 10, elytra: 1, parachute: 1 };
      Object.keys(f.items).forEach((k) => { if (!II(f, k)) delete f.items[k]; });
      f.quick = (f.items.parachute || 0) > 0 ? 'parachute' : '';   // クイックアイテム（持ちかえずにキー1つで使う）はパラシュート
      f.ai.style = Math.random() * STYLES.length | 0;
      f.bar = f.bi ? prefBar(f) : f.ws.slice(0, 9);
    } else f.bar = f.ws.slice(0, 9);
    while (f.bar.length < 9) f.bar.push('');
    f.ws.forEach((w) => { const d = WW(f, w); if (d && !d.infiniteAmmo) f.ammo[w] = d.magSize || 1; });
    syncBar(f);
    f.cur = f.bar.find((b) => b && !isItemId(b)) || '';
  }
  function syncBar(f) {   // ゲームと同じ：0個のアイテムは手持ちから消え、空いたマスにはアイテムが入る
    if (!f.bi) return;
    for (let i = 0; i < 9; i++) { const b = f.bar[i]; if (isItemId(b) && !((f.items[b.slice(5)] || 0) > 0)) f.bar[i] = ''; }
    for (const iid of ITEM_ORDER) {
      if (!((f.items[iid] || 0) > 0) || !WW(f, 'item_' + iid) || f.bar.indexOf('item_' + iid) >= 0) continue;
      const e = f.bar.indexOf(''); if (e < 0) break; f.bar[e] = 'item_' + iid;
    }
    if (isItemId(f.cur) && f.bar.indexOf(f.cur) < 0) f.cur = f.bar.find((b) => b && !isItemId(b)) || '';
  }
  const held = (f) => f.cur || 'pistol';   // ゲームには「何も持っていない」人形がないので、何もない時はピストル（でも撃たない）
  const busy = (f, t) => f.q.length > 0 || t < f.invUntil;
  function hasAmmo(f, id) { const v = WW(f, id); return !!v && (v.isMelee || v.infiniteAmmo || (f.ammo[id] || 0) > 0); }

  // ---------- 手の動き（持ちかえ・手持ち・アイテム・リロード）。どれも、ふつうの人と同じように時間がかかる ----------
  const SW = (f) => (f.pro ? rnd(90, 160) : rnd(230, 420));       // 持ちかえ（数字キーを押すまで）
  const INV = (f) => (f.pro ? rnd(420, 720) : rnd(1100, 1800));   // 手持ちを開いて、出して、閉じるまで
  function qTick(f, t) {
    while (f.q.length) {
      const a = f.q[0];
      if (!a.st) {
        a.st = t;
        if (a.k === 'inv') f.invUntil = t + a.ms;   // 開いている間は、動けない・向きも変えられない（ゲームと同じ）
        if (a.k === 'use') a.ms = Math.max(0, f.itemAt + 450 - t) + (f.pro ? rnd(25, 70) : rnd(120, 260));   // アイテムは 0.45 秒に1回
        if (a.k === 'sw' && f.reload) f.reload = null;   // 持ちかえると、リロードはやめる
      }
      if (t < a.st + (a.ms || 0)) return;
      if (a.k === 'inv') invPut(f, a.want);
      else if (a.k === 'sw') { if (!a.to || f.bar.indexOf(a.to) >= 0 || !f.bi) f.cur = a.to; }
      else if (a.k === 'use') useItem(f, a.iid, t);
      f.q.shift();
    }
  }
  function invPut(f, want) {   // 手持ちを開いて、アイテムや、しまってある武器を、手持ちのマスに出す（1回で何個でも）
    if (!want || !f.bi) return;
    const list = Array.isArray(want) ? want : [want], pref = f.pro ? prefBar(f) : [];
    for (const entry of list) {
      if (!entry || f.bar.indexOf(entry) >= 0) continue;
      if (isItemId(entry) ? !(WW(f, entry) && (f.items[entry.slice(5)] || 0) > 0) : f.ws.indexOf(entry) < 0) continue;
      const keep = ['item_medkit', 'item_firework', 'item_elytra', f.cur].concat(list);
      let e = f.bar.indexOf('');
      if (e < 0) for (let i = 8; i >= 0; i--) { const b = f.bar[i]; if (isItemId(b) && keep.indexOf(b) < 0) { e = i; break; } }
      if (e < 0) for (let i = 8; i >= 0; i--) { const b = f.bar[i]; if (keep.indexOf(b) < 0 && pref.indexOf(b) < 0) { e = i; break; } }
      if (e < 0) for (let i = 8; i >= 0; i--) { if (keep.indexOf(f.bar[i]) < 0) { e = i; break; } }
      if (e >= 0) f.bar[e] = entry;
    }
  }
  function selItem(f, iid) {   // アイテムを手に持つ（手持ちに無ければ、手持ちを開いて出す）
    if (!f.bi) { f.q.push({ k: 'inv', ms: INV(f) }); return; }
    if (f.bar.indexOf('item_' + iid) < 0) f.q.push({ k: 'inv', ms: INV(f), want: 'item_' + iid });
    if (f.cur !== 'item_' + iid) f.q.push({ k: 'sw', ms: SW(f), to: 'item_' + iid });
  }
  function useIt(f, iid) { selItem(f, iid); f.q.push({ k: 'use', iid: iid }); }
  function planUse(f, iid) {   // アイテムを使って、元の武器にもどす
    if (!iid || f.q.length || !((f.items[iid] || 0) > 0)) return false;
    const prev = f.cur;
    useIt(f, iid);
    if (f.bi && prev && !isItemId(prev)) f.q.push({ k: 'sw', ms: SW(f), to: prev });
    return true;
  }
  function useItem(f, iid, t) {
    if (!((f.items[iid] || 0) > 0) || !(f.health > 0)) return;
    if (f.bi && f.cur !== 'item_' + iid) return;   // 手に持っていない
    const d = II(f, iid) || {};
    f.itemAt = t;
    if (d.special === 'elytra') { toggleGlide(f); return; }
    if (d.special === 'parachute') { toggleChute(f); return; }
    if (d.special === 'firework') { f.items.firework--; if (f.isGliding) { f.glideBoostUntil = t + 3000; io.to(GAME_ROOM).emit('wingFw', { id: f.pid, x: round2(f.x), y: round2(f.y), z: round2(f.z) }); } syncBar(f); return; }
    if (d.special) return;
    f.items[iid]--;
    if (d.speedBoostMs) { f.boostUntil = t + d.speedBoostMs; f.boostMul = d.speedMult || 1.3; }
    if (d.heal) f.health = Math.min(100, f.health + d.heal);
    if (d.shield) f.shield += d.shield;
    syncBar(f);
  }
  function toggleGlide(f) {   // ゲームと同じ：地面では開けない。空中でしまうと、その時の勢いが残る（fx39）
    if (f.isGliding) { glExit(f); f.isGliding = false; return; }
    if (f.onGround || Date.now() < (f.ngU || 0)) return;   // ★ver.66：翼がこわれている間は開けない
    f.isGliding = true; f.glideSpeed = 12; glOpen(f);
  }
  function jump(f, dash) { if (f.onGround && !f.isGliding && !f.crouching) { f.vy = dash ? 10.5 : 8.5; f.onGround = false; } }

  // ---------- ウィングスーツ（ゲームの fx39 と同じ：速さと高さの交換・ゆっくり曲がる・失速・花火で加速・しまうと勢いが残る）----------
  const G39 = { G: 20, DRAG: 0.0035, VMIN: 5, VMAX: 46, VSOFT: 36, ST0: 6, ST1: 16, NOSE: 0.35, TK: 2.2, TMAX: 1.7, PK: 4.5, PR: 2.6, BG: 0.5, BMAX: 0.9, BODY: 1.9, BOOST: 35, EXIT: 26 };
  function glOpen(f) {   // 開いた瞬間：落ちている勢いのまま、滑空に入る
    const mx = f.vx + f.mx2, mz = f.vz + f.mz2, h = Math.hypot(mx, mz), vy = f.vy, b = f.gl ? f.gl.bank : 0;
    f.gl = { v: clamp(Math.hypot(h, vy) * 0.95, 11, 30), fy: h > 6 ? Math.atan2(-mx, -mz) : f.yaw, fp: clamp(Math.atan2(vy, Math.max(h, 4)), -1.0, 0.2), the: 0, bank: b, kbx: 0, kbz: 0, evy: 0, boostUntil: 0, snap: false };
    f.gl.the = f.gl.fp;
  }
  function glStep(f, dt, t) {   // → 進む速さ {Vx, Vz, vy}
    const g = f.gl;
    if (f.glideBoostUntil > t) g.boostUntil = Math.max(g.boostUntil, f.glideBoostUntil);
    f.glideBoostUntil = 0;
    const boosting = t < g.boostUntil, kd = Math.exp(-1.6 * dt);
    g.kbx *= kd; g.kbz *= kd; g.evy *= Math.exp(-2.5 * dt);
    const kl = Math.hypot(g.kbx, g.kbz); if (kl > 30) { g.kbx *= 30 / kl; g.kbz *= 30 / kl; }
    const dy = wrapA(f.yaw - g.fy);
    if (Math.abs(dy) > 1.2) g.snap = true; else if (Math.abs(dy) < 0.2) g.snap = false;
    const sn = g.snap ? clamp((Math.abs(dy) - 0.15) / 0.35, 0, 1) : 0, tm = G39.TMAX * (1.15 - 0.45 * clamp((g.v - 10) / 30, 0, 1)) + 7 * sn;
    let yr = clamp(dy * G39.TK * (1 + 2 * sn), -tm, tm); if (Math.abs(yr * dt) > Math.abs(dy)) yr = dy / dt;
    g.fy = wrapA(g.fy + yr * dt);
    const pm = boosting ? 1.6 : 1, dp = clamp(f.pitch, -1.45, 1.45) - g.fp;
    let pr = clamp(dp * G39.PK * pm, -G39.PR * pm, G39.PR * pm); if (Math.abs(pr * dt) > Math.abs(dp)) pr = dp / dt;
    g.fp += pr * dt;
    g.bank += (clamp(yr * G39.BG, -G39.BMAX, G39.BMAX) - g.bank) * (1 - Math.exp(-dt * 6));
    const s = clamp((g.v - G39.ST0) / (G39.ST1 - G39.ST0), 0, 1);
    let the = g.fp > 0 ? g.fp * Math.max(s, 0.25) : g.fp; if (g.fp <= 0.05) the -= (1 - s) * G39.NOSE;   // 遅すぎると機首が下がる（失速）
    g.the = the;
    let dv = -G39.G * Math.sin(the) - G39.DRAG * g.v * g.v;
    if (g.v > G39.VSOFT) dv -= (g.v - G39.VSOFT) * 1.2;
    if (boosting) dv += G39.BOOST * (1 - clamp((g.v - 24) / 16, 0, 1));
    g.v = clamp(g.v + dv * dt, G39.VMIN, G39.VMAX);
    const hv = g.v * Math.cos(the);
    return { Vx: -Math.sin(g.fy) * hv + g.kbx, Vz: -Math.cos(g.fy) * hv + g.kbz, vy: clamp(g.v * Math.sin(the) + g.evy, -45, 30) };
  }
  function glExit(f) {   // 空中でしまう：その時の勢い（横は最大 26）を持ちこして、自然に落ちる
    const g = f.gl; if (!g) return;
    const hv = g.v * Math.cos(g.the), hs = Math.min(hv, G39.EXIT);
    f.vx = 0; f.vz = 0; f.mx2 = -Math.sin(g.fy) * hs + g.kbx; f.mz2 = -Math.cos(g.fy) * hs + g.kbz;
    f.vy = clamp(g.v * Math.sin(g.the) + g.evy, -30, 14); f.hoverUntil = 0;
  }
  function kick(f, x, z, vyMin) {   // ノックバックなど：ウィングスーツ中は、ゲームと同じで滑空の勢いに足される
    if (f.isGliding && f.gl) {
      f.gl.kbx += x; f.gl.kbz += z;
      if (typeof vyMin === 'number' && vyMin - f.vy > 4) f.gl.evy += vyMin - f.vy;
      return;
    }
    f.mx2 += x; f.mz2 += z;
    if (typeof vyMin === 'number') { f.vy = Math.max(f.vy, vyMin); f.onGround = false; }
  }
  function toggleChute(f) {   // ゲームと同じ：ウィングスーツ中・地面では開けない。開くと、ゆっくり（3.5m/s）落ちる
    if (f.isGliding) return;
    if (f.isParachuting) { f.isParachuting = false; return; }
    if (f.onGround) return;
    f.isParachuting = true;
  }
  // ---------- 落ちる時：大ケガしそうなら、パラシュート → 間に合わなければウィングスーツでなめらかに着地 → どちらも無理なら、そのまま落ちる ----------
  function fallRisk(f) {   // このまま落ちた時のケガ（ゲームと同じ計算）と、地面に着くまでの時間
    const eyeH = f.crouching ? 1.1 : 1.7, vy = f.vy, tOf = (h) => (vy + Math.sqrt(vy * vy + 2 * K.grav * Math.max(0, h))) / K.grav;
    let g = groundAt(f.x, f.y + 0.5, f.z), h = (f.y - eyeH) - g;
    if (h < 0.4 || f.peakTower || overTower(f.x, f.z)) return null;   // 出現の塔からは、けがをしない
    const vx = f.vx + f.mx2, vz = f.vz + f.mz2;
    if (Math.hypot(vx, vz) > 1) {   // 横に動いている：着く所の床が高ければ、そっちで計算（地面すれすれで開くので、ここを正確に）
      const T1 = tOf(h), g2 = groundAt(f.x + vx * T1, f.y + 0.5, f.z + vz * T1);
      if (g2 > g) { g = g2; h = (f.y - eyeH) - g; if (h < 0.4) return null; }
    }
    const peak = Math.max(f.peak, vy > 0 ? f.y + vy * vy / (2 * K.grav) : f.y), fall = peak - (g + eyeH);
    return { dmg: fall > K.fs ? Math.round((fall - K.fs) * K.fp) : 0, T: tOf(h), h: h };
  }
  function fallGuard(f, t) {
    const A = f.ai;
    if (f.isParachuting && f.pro) {   // パラシュート中に、爆風・メイスなどで上へ飛ばされた → たたんで落ちる（地面すれすれで、また開く）
      if (f.vy > 4 && !A.cu) A.cu = t + rnd(130, 220);   // 気づいて、キーを押すまで
      if (A.cu && t >= A.cu) {
        A.cu = 0;
        const h = (f.y - 1.7) - groundAt(f.x, f.y + 0.5, f.z), vy = Math.max(0, f.vy), T = (vy + Math.sqrt(vy * vy + 2 * K.grav * Math.max(0, h))) / K.grav;
        if (T >= 0.6 && (f.items.parachute || 0) > 0) toggleChute(f);   // 地面に近すぎて、開き直す時間がない時は、たたまない
      }
      A.fg = null; return;
    }
    A.cu = 0;
    if (!f.pro || f.onGround || f.isGliding || f.isParachuting || f.air) { A.fg = null; return; }
    const r = fallRisk(f);
    if (!r || (r.dmg < 15 && r.dmg < f.health + f.shield - 12)) { if (A.fg && !A.fg.kind) A.fg = null; return; }   // 小さいケガなら、そのまま着地
    const G = A.fg || (A.fg = { kind: '', at: 0, late: rnd(90, 200), react: rnd(130, 220) });
    if (G.kind) {   // 気づいてから、キーを押すまで（人の反応の速さ）
      if (t < G.at) return;
      if (G.kind === 'chute') {   // パラシュート（クイックアイテムのキー）。手持ちを開いていたら、閉じてから
        if (t < f.invUntil) { if (f.q[0] && f.q[0].k === 'inv') f.q.shift(); f.invUntil = 0; G.at = t + rnd(90, 150); return; }
        if ((f.items.parachute || 0) > 0 && !f.onGround) toggleChute(f);
        A.fg = null;
      }
      else if (G.kind === 'ely') { f.q.length = 0; f.invUntil = 0; useIt(f, 'elytra'); G.kind = 'wait'; G.at = t + 1500; }   // ウィングスーツ（持ちかえて開く）
      else if (G.kind === 'wait') A.fg = null;
      return;
    }
    const Tms = r.T * 1000;
    if ((f.items.parachute || 0) > 0 && f.quick === 'parachute') {
      const extra = t < f.invUntil ? 170 : 0;   // 手持ちを開いていたら、閉じる分だけ早めに
      if (Tms > G.react + G.late + extra + 60) return;   // プロ：地面すれすれ（着く 0.1〜0.25秒前）まで待ってから開く。ふわふわ浮いている時間が短い
      if (Tms > G.react + extra + 40) { G.kind = 'chute'; G.at = t + G.react; return; }
    }
    if ((f.items.elytra || 0) > 0 && f.bi) {   // パラシュートが無い・間に合わない → ウィングスーツを開いて、なめらかに着地
      const sw = f.cur === 'item_elytra' ? 0 : f.bar.indexOf('item_elytra') >= 0 ? 170 : 760, need = G.react + sw + Math.max(0, f.itemAt + 450 - t) + 160;
      if (Tms > need) { G.kind = 'ely'; G.at = t + G.react; return; }
    }
    G.kind = 'none'; G.at = 1e15;   // どちらも間に合わない：そのまま落ちる
  }
  function glideHome(f, t, dt, tg) {   // ウィングスーツで飛んでいる（急降下のあと・空中戦をやめた時）：まっすぐ降りて着地（相手を追いかけて、ぐるぐる回らない）
    const g = f.gl, low = (f.y - 1.7) - groundAt(f.x, f.y + 0.5, f.z);
    let yawT = g ? g.fy : f.yaw;   // 今進んでいる向きのまま
    if (tg && g) { const off = wrapA(Math.atan2(-(tg.x - f.x), -(tg.z - f.z)) - g.fy); if (Math.abs(off) < 1.0) yawT = g.fy + clamp(off, -0.3, 0.3); }   // 相手が前の方にいる時だけ、少し寄せる（後ろなら、そのまま）
    turn(f, yawT, low < 6 ? -0.35 : -0.65, dt);   // まっすぐ降りて、地面の近くで浅く（ゲームでは「急な角度（0.9より下）で速い」時だけ着地でケガ）
  }


  // ---------- 体の動き（ゲームの fpsUpdatePlayer と同じ計算）----------
  function body(f, dt, t) {   // 手持ちを開いている間も、ゲーム（fx39）と同じで体は動き続ける（キー操作・向きだけ止まる）
    const stunned = t < f.stunUntil, wasGround = f.onGround, wasGlide = f.isGliding, wasPara = f.isParachuting, x0 = f.x, z0 = f.z;
    let mx = stunned ? 0 : f.mv.x, mz = stunned ? 0 : f.mv.z;
    const len = Math.hypot(mx, mz); if (len > 1) { mx /= len; mz /= len; }
    let speed = f.crouching ? 3.5 : 7; if (f.dk) speed *= f.dk;   // ★ver.67：星海・深海の領域では、ゆっくり
    const cw = WW(f, f.cur); if (cw && cw.slowWhileFiring && t - f.lastShot < 300) speed *= 0.55;
    if (t < f.boostUntil) speed *= f.boostMul;
    if (f.mv.dash && !stunned && !f.crouching) speed *= f.isParachuting || len < 0.001 ? 2.6 : dashMul((mx * Math.sin(f.yaw) + mz * Math.cos(f.yaw)) / Math.min(1, len));
    { const a = t - (f.knAt || 0); if (a < (f.knH || 0) + (f.knB || 0)) speed = Math.min(speed, a < f.knH ? KN.leg : KN.leg + (18.2 - KN.leg) * (a - f.knH) / f.knB); }   // ★ver.89：近接で飛ばされた直後は、足が止まる
    let gv = null;
    const air = !wasGround && !f.isGliding && !f.isParachuting, tvx = mx * speed, tvz = mz * speed;   // パラシュート中は、地面と同じように横へ動ける（ゲームと同じ）
    if (f.isGliding) {   // ウィングスーツ（fx39）：進む向き・速さは、滑空の計算で決まる
      if (!f.gl) glOpen(f);
      gv = glStep(f, dt, t); f.gv = gv; f.glideSpeed = clamp(f.gl.v, 5, 42);
      f.vx = gv.Vx; f.vz = gv.Vz; f.mx2 = 0; f.mz2 = 0;
    } else if (air) {
      f.gv = null;
      if (Math.hypot(mx, mz) > 0.001) { const dvx = tvx - f.vx, dvz = tvz - f.vz, dl = Math.hypot(dvx, dvz), m = K.aa * dt * (t < (f.kbU || 0) ? 0.16 : 1); if (dl <= m) { f.vx = tvx; f.vz = tvz; } else { f.vx += dvx / dl * m; f.vz += dvz / dl * m; } }
      else { const k = Math.exp(-K.ad * dt); f.vx *= k; f.vz *= k; }
    } else { f.gv = null; f.vx = tvx; f.vz = tvz; }
    let nx = f.x + (f.vx + f.mx2) * dt, nz = f.z + (f.vz + f.mz2) * dt;
    if (t < f.slowUntil) { nx = f.x + (nx - f.x) * 0.4; nz = f.z + (nz - f.z) * 0.4; }   // ゴッドライフルの鈍足（0.4倍）
    if (f.mx2 || f.mz2) { const k = Math.max(0, 1 - dt * (t < (f.kbD || 0) ? 3.4 : 1.2)); f.mx2 *= k; f.mz2 *= k; if (Math.hypot(f.mx2, f.mz2) < 0.3) { f.mx2 = 0; f.mz2 = 0; } }
    const eyeH = f.crouching ? 1.1 : 1.7, lim = WORLD_HALF - 1;
    const r = resolveMove(f.x, f.z, nx, nz, f.y - eyeH, f.y + 0.2);   // 壁はすり抜けない
    f.blocked = Math.abs(r.x - nx) > 0.001 || Math.abs(r.z - nz) > 0.001;
    if (air) { if (Math.abs(r.x - nx) > 0.001) f.vx = 0; if (Math.abs(r.z - nz) > 0.001) f.vz = 0; }
    f.x = clamp(r.x, -lim, lim); f.z = clamp(r.z, -lim, lim);
    if (f.isGliding) {
      const want = Math.hypot(gv.Vx, gv.Vz) * dt;
      if (want > 0.03 && Math.hypot(f.x - x0, f.z - z0) < want * 0.5) f.gl.v = Math.max(G39.VMIN, f.gl.v * Math.exp(-6 * dt));   // 壁にぶつかると失速
      f.vy = gv.vy; f.y += f.vy * dt; f.onGround = false;
      const g = groundAt(f.x, f.y + 2, f.z); f.gy = g;
      if (f.y - 1.7 <= g + 0.35 && f.vy <= 0) { f.y = g + 1.7; f.vy = 0; f.onGround = true; f.isGliding = false; f.mx2 = 0; f.mz2 = 0; f.vx = 0; f.vz = 0; }
    } else if (f.isParachuting) {   // パラシュート：ゆっくり（3.5m/s）落ちる。着地でたたむ
      f.vy = Math.max(f.vy - 30 * dt, -3.5); f.y += f.vy * dt; f.onGround = false;
      const g = groundAt(f.x, f.y + 2, f.z); f.gy = g;
      if (f.y - 1.7 <= g + 0.35 && f.vy <= 0) { f.y = g + 1.7; f.vy = 0; f.onGround = true; f.isParachuting = false; }
    } else {
      const g = groundAt(f.x, f.y + 2, f.z); f.gy = g;
      if (f.y - eyeH <= g + 0.35 && f.vy <= 0) { f.y = g + eyeH; f.vy = 0; f.onGround = true; }
      else {
        if (typeof f.dw === 'number') { f.vy = f.dh ? 0 : f.vy + (f.dw - f.vy) * Math.min(1, dt * 2.6); f.peak = f.y; f.y += f.vy * dt; }   // ★ver.67：🌀 無重力・水の中・時が止まっている
        else if (t < f.hoverUntil && f.vy <= 0) f.vy = 0;   // メイスで当てた直後は、少し浮く
        else { if (t < (f.prU || 0)) { f.vy = Math.min(f.vy, -28); f.peak = Math.min(f.peak, f.y + 14); } f.vy -= K.grav * dt; f.y += f.vy * dt; }
        f.onGround = false;
        if (f.y - eyeH < g && f.vy <= 0) { f.y = g + eyeH; f.vy = 0; f.onGround = true; }
      }
    }
    if (f.y < -60) { f.y = groundAt(f.x, 200, f.z) + 1.7; f.vy = 0; }   // 万が一、地面の下に落ちた時
    if (!wasGround && f.onGround) {   // 着地：ゲームと同じ落下ダメージ
      const fall = Math.max(0, f.peak - f.y);
      if (fall > K.fs && !f.peakTower && !overTower(f.x, f.z) && !wasPara) {   // パラシュートで着地した時は、ケガをしない
        let dmg = Math.round((fall - K.fs) * K.fp);
        if (wasGlide) { const steep = Math.abs(f.pitch) > 0.9 && f.glideSpeed > 20; dmg = steep ? Math.round(dmg / 2) : 0; }
        if (dmg > 0) hurt(f, dmg, { fall: true });
      }
    }
    if (f.onGround) { f.peak = f.y; f.peakTower = overTower(f.x, f.z); f.hoverUntil = 0; } else f.peak = Math.max(f.peak, f.y);
  }

  // ---------- 撃つ・振る・当てる ----------
  function band(w, id) {   // [近すぎ, ちょうどいい, 遠すぎ]（m）
    const kk = kindOf(w, id); if (kk) return KS[kk].band;
    if (w.isMelee) { const r = meleeR(w); return [0, r - 0.6, r]; }
    if (w.pelletCount) return [2, 7, 15];
    if (w.isRocket || w.isThrowable) return [10, 22, 40];
    if (w.stunMs) return [4, 14, 30];
    if (id === 'sniper' || w.hasScope) return [45, 90, 230];   // スナイパー：すごく遠い時のメイン
    if (id === 'marksman' || id === 'crossbow' || id === 'revolver' || id === 'godrifle') return [12, 32, 110];
    if (w.fireMode === 'auto') return (w.fireRateMs || 100) <= 85 ? [4, 12, 30] : [8, 24, 65];
    return [7, 20, 60];
  }
  function bandFor(f, w, id) { const b = band(w, id); return (!f.pro && !w.isMelee && b[2] >= 55) ? [25, 45, 52] : b; }   // ふつう：遠距離武器は 50m くらいから撃つ
  const bulletSpeed = (w, id) => (id === 'godrifle' ? Math.max(w.bulletSpeed || 0, GOD_SPEED) : (w.bulletSpeed || 80));
  function canFire(f, t) {
    if (busy(f, t) || t < f.stunUntil || f.reload) return false;
    const w = WW(f, f.cur); if (!usable(w)) return false;
    if (t - f.lastShot < (w.fireRateMs || 300)) return false;
    if (!w.isMelee && !w.infiniteAmmo && (f.ammo[f.cur] || 0) <= 0) return false;
    return true;
  }
  function aimDir(pit, yaw) { const c = Math.cos(pit); return new V3(-Math.sin(yaw) * c, Math.sin(pit), -Math.cos(yaw) * c); }
  function heardAt(x, y, z) { HEARD.push({ x: x, y: y, z: z, t: Date.now() }); if (HEARD.length > 40) HEARD.shift(); }
  function fire(f, t, w) {
    const id = f.cur;
    if (!w.infiniteAmmo) f.ammo[id] = (f.ammo[id] || 0) - 1;
    f.lastShot = t;
    if (w.stunMs) f.ai.stunCd = t + rnd(5000, 8000);
    const base = f.pitch + f.recoil, sd = aimDir(f.pitch, f.yaw);   // ゲームと同じ：知らせる向きは反動なし。弾は反動の分だけ上にずれる
    io.to(GAME_ROOM).emit('remoteShotFired', { originX: f.x, originY: f.y, originZ: f.z, dirX: sd.x, dirY: sd.y, dirZ: sd.z, weaponId: id, id: f.pid });   // みんなの画面に、本物と同じ弾（本物と同じ形・同じ細かさの数字）
    heardAt(f.x, f.y, f.z);
    if (w.recoil) f.recoil += w.recoil;
    const kk = kindOf(w, id);
    if (kk && kFire(f, kk, w, id, aimDir(base, f.yaw), t)) return;   // 神器：ふつうの弾の代わりに、ゲームと同じ技
    if (w.pelletCount) { const sp = w.spreadAngle || 0.1; for (let i = 0; i < w.pelletCount; i++) spawn(f, id, w, base + rnd(-sp, sp), f.yaw + rnd(-sp, sp)); }
    else spawn(f, id, w, base, f.yaw);
  }
  function spawn(f, id, w, pit, yaw) {
    const d = aimDir(pit, yaw), o = new V3(f.x, f.y, f.z);
    BUL.push({ f: f, id: id, w: w, o: o, d: d, sp: bulletSpeed(w, id), s: 0, max: rayDist(o, d, 220), born: Date.now(), dmg: Math.max(0, w.damage || 0) });   // 壁・床に当たる所までしか飛ばない
  }
  function segDist(a, b, c) { const ab = b.clone().sub(a), L2 = ab.lengthSq(); let k = L2 > 0 ? c.clone().sub(a).dot(ab) / L2 : 0; k = clamp(k, 0, 1); return { d: a.clone().addScaledVector(ab, k).distanceTo(c), k: k }; }
  function bullets(t, dt) {   // ゲームと同じ当たり方：体（原点+0.5）から 0.9m 以内。頭（原点+0.95）から 0.4m 以内なら 1.5倍
    for (let i = BUL.length - 1; i >= 0; i--) {
      const b = BUL[i], f = b.f;
      if (F.get(f.pid) !== f || !(f.health > 0)) { BUL.splice(i, 1); continue; }   // 撃った偽物がやられた
      const s0 = b.s, s1 = Math.min(b.max, b.s + b.sp * dt); b.s = s1;
      const A = b.o.clone().addScaledVector(b.d, s0), B = b.o.clone().addScaledVector(b.d, s1);
      let hit = null, hk = 2, mult = 1;
      for (const p of TG) {
        if (p.safe || !okT(f, p)) continue;
        const r = segDist(A, B, new V3(p.x, p.oy + 0.5, p.z));
        if (r.d < 0.9 && r.k < hk) { hk = r.k; hit = p; mult = segDist(A, B, new V3(p.x, p.oy + 0.95, p.z)).d < 0.4 ? 1.5 : 1; }
      }
      if (hit) { hitOut(f, hit, Math.round(b.dmg * mult), b.id, b.w, {}); if (b.w.isRocket || b.w.isThrowable) splash(b, A.clone().lerp(B, hk), hit.id); BUL.splice(i, 1); continue; }
      if (s1 >= b.max - 1e-6 || t - b.born > 3000) { if (b.w.isRocket || b.w.isThrowable) splash(b, B, ''); BUL.splice(i, 1); }
    }
  }
  function splash(b, at, skip) { for (const p of TG) { if (p.safe || p.id === skip || !okT(b.f, p)) continue; const d = at.distanceTo(new V3(p.x, p.oy + 0.5, p.z)); if (d < 4) hitOut(b.f, p, Math.round(b.dmg * Math.max(0.25, 1 - d / 4)), b.id, b.w, {}); } }
  function hitOut(f, e, dmg, wid, w, ex) {   // 偽物の攻撃が当たった（本物の hitPlayer / hitBot と同じ知らせ）
    const now = Date.now(), st = Math.min(6000, (ex && ex.stunMs > 0) ? ex.stunMs : (w && w.stunMs) || 0);   // しびれ（神器は技ごとの長さ）
    if (!(dmg > 0) && !st) return;
    const fo = { x: f.x, y: originOf(f), z: f.z };
    if (fxInSafeTower(fo) || e.safe) return;
    if (DOMS.length) { const e67 = { x: e.x, y: e.y + 0.85, z: e.z }, f67 = { x: f.x, y: f.y - 0.85, z: f.z }; if (domPeace(f67) || domPeace(e67) || domSplit(f67, e67)) return; }   // ★ver.67：🌀
    if (st) f.ai.stunned[e.id] = now + st;   // スタンが当たった → 追い打ちの武器へ
    if (e.k === 'b') { botHitBy(f, e.bot, dmg, wid, ex, st); return; }
    if (!fxHitReachOk(fo, { x: e.x, y: e.oy, z: e.z }, wid)) return;
    const payload = { damage: clamp(Math.round(dmg), 0, 550), attackerName: f.name, attackerId: f.pid };
    if (typeof ex.kbX === 'number') { payload.kbX = clamp(ex.kbX, -1.5, 1.5); payload.kbZ = clamp(ex.kbZ, -1.5, 1.5); payload.kbForce = clamp(N(ex.kbForce, 6), 0, 30); payload.kbVertical = !!ex.kbVertical; if (ex.mk) payload.mk = ex.mk; }
    if (st) payload.stunMs = st;
    if (wid === 'godrifle' && now - (f.lastGodHitAt || 0) >= FX_GOD_MIN_GAP_MS) { f.lastGodHitAt = now; payload.pierce = true; payload.slowMs = GOD_SLOW; }   // ゴッドライフル：防具無視・鈍足
    if (FX_SHIELD_MUL[wid]) payload.shieldMul = FX_SHIELD_MUL[wid];   // ★ver.48：天沼矛
    if (FX_GUARD_BREAK[wid]) payload.guardBreak = 1;
    if (e.k === 'f') {
      const tf = F.get(e.id); if (!tf) return;
      hurt(tf, payload.damage, { by: f.pid, byName: f.name, w: wid, pierce: !!payload.pierce, kbX: payload.kbX, kbZ: payload.kbZ, kbForce: payload.kbForce, kbVertical: payload.kbVertical, stunMs: payload.stunMs, slowMs: payload.slowMs, shieldMul: payload.shieldMul });
      io.to(GAME_ROOM).emit('playerHitFlash', { targetId: e.id });
      return;
    }
    const tp = players[e.id]; if (!tp || tp.invis || !(tp.health > 0) || duelActive(e.id)) return; nvHot(e.id, f.pid);   // ★ver.84
    tp.lastHitBy = { sid: f.pid, at: now, w: wid };
    if (payload.shieldMul) tp.brkFrom = { sid: f.pid, at: now };   // ★ver.48
    LH.set(e.id, { pid: f.pid, name: f.name, w: wid, at: now });
    if (f.pro && payload.damage > 0) cbTag(e.id);   // ★ver.51：pro の偽物の攻撃は「戦闘中」になる（ふつうの偽物・Bot はならない）
    io.to(e.id).emit('youWereHit', payload);
    io.to(GAME_ROOM).emit('playerHitFlash', { targetId: e.id });
  }
  function botHitBy(f, bot, dmg, wid, ex, st) {   // 偽物が Bot に当てた（本物の hitBot と同じ）
    if (!bot || bot.boss || !(bot.health > 0)) return;
    bot.health -= clamp(dmg, 0, 550);
    if (st) bot.stunnedUntil = Date.now() + st;
    if (wid === 'godrifle') bot.slowUntil = Math.max(bot.slowUntil || 0, Date.now() + GOD_SLOW);
    botHurt(bot, f.pid, f);   // ★ver.70
    io.to(GAME_ROOM).emit('botHitFlash', { botId: bot.id });
    if (bot.health <= 0) { io.emit('botKilled', { botId: bot.id, killerId: f.pid, killerName: f.name }); respawnBotLater(bot); onScore(f, 'b'); }
    else if (typeof ex.kbX === 'number') {
      const kf = Math.min(BOT_KB_MAX, N(ex.kbForce, 2));
      bot.x += clamp(ex.kbX, -1.5, 1.5) * kf; bot.z += clamp(ex.kbZ, -1.5, 1.5) * kf; clampBotToWorld(bot);
      if (ex.kbVertical) bot.vy = Math.max(bot.vy, Math.min(BOT_UP_MAX, BOT_UP_BASE + kf * BOT_UP_RATIO));
    }
  }
  function facing(f, p, w) {   // 近接：相手が前にいるか（ゲームと同じ向きの判定）
    const to = new V3(p.x - f.x, p.oy - f.y, p.z - f.z), L = to.length();
    return L < 0.01 || to.divideScalar(L).dot(aimDir(f.pitch, f.yaw)) > (w.meleeAim || (w.isMace ? 0.15 : 0.5));
  }
  function swing(f, t, w) {   // ゲームの fpsDoMeleeAttack と同じ計算（メイスは落ちた高さでスマッシュ）
    const id = f.cur; f.lastShot = t;
    io.to(GAME_ROOM).emit('remoteMeleeSwing', { id: f.pid, weaponId: id });
    const kk = kindOf(w, id); if (kk) { kMelee(f, kk, w, id, t); return; }   // 神器：ゲームと同じ技
    const range = meleeR(w);
    let dmg = w.damage || 0, smash = false;
    if (w.isMace) {
      const fall = Math.max(0, f.peak - f.y), dj = !!w.hasWindBurst && !f.onGround && f.mv.dash;
      if (fall >= 15) { dmg = 999; smash = true; } else if (fall >= 7) { dmg = 55; smash = true; } else if (fall >= 3 || dj) { dmg = (w.damage || 0) + 15; smash = true; }
    } else if (id === 'knife' && f.vy < -3 && Math.random() < 0.25) dmg = 999;   // ナイフ：落ちながら刺すと、ときどき会心
    let hit = null, hd = 1e9;
    for (const p of TG) {
      if (p.safe || !okT(f, p)) continue;
      const L = Math.hypot(p.x - f.x, p.oy - f.y, p.z - f.z);
      if (L <= range && L < hd && facing(f, p, w)) { hit = p; hd = L; }
    }
    if (!hit) return;
    const dir = aimDir(f.pitch, f.yaw);
    hitOut(f, hit, dmg, id, w, { kbX: dir.x, kbZ: dir.z, kbForce: K.kb, mk: f.onGround ? 1 : 2 });
    if (w.isMace) f.peak = f.y;
    if (smash && w.hasWindBurst) { if (f.isGliding) kick(f, 0, 0, 14); else { f.vy = 14; f.onGround = false; f.hoverUntil = 0; } }   // 旋風：はね上がる
    else if (w.isMace && !f.onGround && !f.isGliding) { f.vy = 0; f.hoverUntil = t + K.hv; }   // メイス・コンボスティック：空中で当てると少し浮く
  }

  // ---------- 神器（ゲームの ㉔・㉛・㊶ と同じ技・同じ数字）。みんなの画面には、本物の人が使った時と同じ知らせで見せる ----------
  const KAMI_ID = { kami_axe: 'axe', kami_sword: 'sword', kami_dagger: 'dagger', kami_staff: 'staff', kami_gun: 'gun', kami_spear: 'spear', kami_scythe: 'scythe', kami_hammer: 'hammer', kami_bow: 'bow', kami_chain: 'chain', kami_nulpo: 'nulpo', kami_warota: 'warota' };
  const KINDS = Object.values(KAMI_ID);
  // band：[近すぎ, ちょうどいい, 遠すぎ]（m）。far：近接でも、この距離から使える技（剣の斬撃波・短剣の疾風突き）。max：撃つのは、この距離まで。sp：飛ぶ物の速さ（動く相手の先をねらう）
  const KS = {
    axe: { band: [0, 3.6, 4.2] }, sword: { band: [0, 3.4, 22], far: 22, sp: 44 }, dagger: { band: [0, 2.2, 9.5], far: 9.2 }, scythe: { band: [0, 3.8, 4.4] }, hammer: { band: [0, 3.6, 4.2] }, nulpo: { band: [0, 3.4, 4.0] },
    gun: { band: [5, 30, 75], max: 74 }, spear: { band: [6, 30, 75], max: 74, sp: 62 }, staff: { band: [12, 35, 55], max: 54 }, bow: { band: [8, 35, 80], max: 78, sp: 85 }, chain: { band: [4, 14, 26], max: 25.5 }, warota: { band: [5, 25, 70], max: 68, sp: 95 },
  };
  const kindOf = (w, id) => (w && w.kk) || KAMI_ID[id] || '';
  const kst = (f) => f.ks || (f.ks = { combo: 0, comboAt: 0, punches: 0, bowN: 0, wN: 0, ramp: 0, wLast: 0 });
  const KP = [], KM = [];   // 神器の飛ぶ物（斬撃波・槍・矢・w）／流星の予約
  const camR = (f) => new V3(Math.cos(f.yaw), 0, -Math.sin(f.yaw));
  const camU = (f) => { const sp = Math.sin(f.pitch); return new V3(sp * Math.sin(f.yaw), Math.cos(f.pitch), sp * Math.cos(f.yaw)); };
  const ctr = (e) => new V3(e.x, e.oy + 0.5, e.z);
  function rng(seed) { let s = (seed >>> 0) || 1; return function () { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }   // ゲームと同じ数列（流星の場所）
  function kEmit(f, id, o) { io.to(GAME_ROOM).emit('remoteShotFired', Object.assign({ weaponId: id }, o, { id: f.pid })); }   // 本物の人の emitShot をサーバーが中継した時と同じ形
  function kCands(f, o, dir, range, aim, max) {   // 近接：前にいる相手（近い順）。壁の向こうは叩けない
    const out = [];
    for (const e of TG) {
      if (e.safe || !okT(f, e)) continue;
      const c = ctr(e), v = c.clone().sub(o), d = v.length();
      if (d < 0.01 || d > range + 0.5 || v.divideScalar(d).dot(dir) < aim) continue;
      if (d > 1.3 && losBlocked(o, c)) continue;
      out.push({ e: e, c: c, d: d });
    }
    out.sort((a, b) => a.d - b.d);
    return max ? out.slice(0, max) : out;
  }
  function kHurt(f, e, dmg, id, w, kb, stun) {   // ゲームの神器の hurt と同じ（Bot へのノックバックは 1/4）
    dmg = Math.round(dmg); if (!(dmg > 0)) return;
    if (stun > 0 && FX_KAMI_STUN_GAP_MS > 0 && e.k !== 'b') {   // ★ver.48：神器のしびれは、切れてから少しの間、同じ相手にかからない（ゲームの fx80 と同じ。ずっとしびれさせ続けるのを防ぐ）
      const ks = f.kStun || (f.kStun = new Map()), now = Date.now(), until = ks.get(e.id) || 0;
      if (now < until + FX_KAMI_STUN_GAP_MS) stun = 0; else ks.set(e.id, now + stun);
      if (ks.size > 64) for (const [k, v] of ks) if (now > v + 10000) ks.delete(k);
    }
    const ex = { stunMs: stun || 0 };
    if (kb) { ex.kbX = kb.x; ex.kbZ = kb.z; ex.kbForce = e.k === 'b' ? kb.force * 0.25 : kb.force; ex.kbVertical = !!kb.vertical; }
    hitOut(f, e, dmg, id, w, ex);
  }
  function kRing(f, pt, R, dy, fall, dmg, id, w, force, vert, stun, main) {   // まわりの全員に（中心ほど強く）。main（叩かれた本人）は満額
    for (const e of TG) {
      if (e.safe || !okT(f, e)) continue;
      const c = ctr(e), d = Math.hypot(c.x - pt.x, c.z - pt.z), isMain = !!main && e.id === main.id;
      if (!isMain && (d > R || Math.abs(c.y - pt.y) > dy)) continue;
      const k = isMain ? 1 : 1 - fall * Math.min(1, d / R), L = d || 1;
      kHurt(f, e, dmg * k, id, w, { x: (c.x - pt.x) / L, z: (c.z - pt.z) / L, force: force, vertical: vert }, stun);
    }
  }
  function kFloorPt(f, o, dir, range, c, miss) {   // 斧・槌：叩いた相手の足もと／地面・壁を叩いた所（槌は、空振りでも すぐ前の地面）
    if (c) return new V3(c.e.x, groundAt(c.e.x, c.e.oy + 0.5, c.e.z), c.e.z);
    const reach = range + 2.2, hd = rayDist(o, dir, reach);
    if (hd < reach) return o.clone().addScaledVector(dir, hd);
    if (!miss) return null;
    const q = o.clone().addScaledVector(dir, range * 0.8);
    return new V3(q.x, groundAt(q.x, q.y, q.z), q.z);
  }
  // ---- 近接（振った時）----
  function kMelee(f, kk, w, id, t) {
    const o = new V3(f.x, f.y, f.z), dir = aimDir(f.pitch + f.recoil, f.yaw), range = w.meleeRange || 4, aim = w.meleeAim || 0.3;
    if (kk === 'axe') {   // 雷神斧：叩いた相手 48 ＋ 足もとに雷（まわり 4.2m に 36・しびれ）
      const c = kCands(f, o, dir, range, aim)[0];
      if (c) kHurt(f, c.e, w.damage || 48, id, w, { x: dir.x, z: dir.z, force: 7 }, 0);
      const pt = kFloorPt(f, o, dir, range, c, false); if (!pt) return;
      kRing(f, pt, 5.0, 3.4, 0.45, 36, id, w, 7, false, 650, c ? c.e : null);
      kEmit(f, id, { fx: 'strike', seed: (Math.random() * 1e9) | 0, originX: pt.x, originY: pt.y, originZ: pt.z, dirX: 0, dirY: -1, dirZ: 0 });
    } else if (kk === 'hammer') {   // 大地槌：本体 55 ＋ 地割れ（まわり 6.5m に 34・打ち上げ・しびれ）
      const c = kCands(f, o, dir, range, aim)[0];
      if (c) kHurt(f, c.e, w.damage || 55, id, w, { x: dir.x, z: dir.z, force: 8 }, 0);
      const pt = kFloorPt(f, o, dir, range, c, true);
      kRing(f, pt, 6.5, 3.4, 0.4, 34, id, w, 9, true, 900, c ? c.e : null);
      kEmit(f, id, { fx: 'slam', seed: (Math.random() * 1e9) | 0, originX: pt.x, originY: pt.y, originZ: pt.z, dirX: 0, dirY: -1, dirZ: 0 });
    } else if (kk === 'sword') {   // 聖剣：斬って、光の斬撃波を飛ばす（3回目は大きい）
      const S = kst(f); if (t - S.comboAt > 1300) S.combo = 0; S.combo++; S.comboAt = t;
      const big = S.combo % 3 === 0, c = kCands(f, o, dir, range, aim)[0];
      if (c) kHurt(f, c.e, (w.damage || 50) * (big ? 1.5 : 1), id, w, { x: dir.x, z: dir.z, force: big ? 10 : 6 }, 0);
      const roll = (S.combo % 2 ? 1 : -1) * 0.6, p = o.clone().addScaledVector(dir, 1.4).addScaledVector(camU(f), -0.15);
      KP.push({ k: 'wave', f: f, id: id, w: w, p: p, d: dir.clone(), sp: big ? 38 : 44, left: big ? 30 : 24, big: big, hit: new Set(c ? [c.e.id] : []), dmg: 28 * (big ? 1.5 : 1), born: t });   // ★ver.48：斬った相手には、同じ振りの波は当たらない
      kEmit(f, id, { fx: 'wave', roll: roll, big: big ? 1 : 0, originX: p.x, originY: p.y, originZ: p.z, dirX: dir.x, dirY: dir.y, dirZ: dir.z });
    } else if (kk === 'dagger') {   // 疾風短剣：近くにいなければ、正面 9.5m までの相手の手前へ一瞬で飛んで突く
      let c = kCands(f, o, dir, range, aim)[0], dashed = false;
      if (!c) {
        let best = null;
        for (const e of TG) {
          if (e.safe || !okT(f, e)) continue;
          const cc = ctr(e), v = cc.clone().sub(o), d = v.length();
          if (d < range + 0.3 || d > 9.5 || v.divideScalar(d).dot(dir) < 0.94 || losBlocked(o, cc)) continue;
          if (!best || d < best.d) best = { e: e, c: cc, d: d };
        }
        if (best && kBlink(f, best.c, o, id)) { c = best; dashed = true; }
      }
      if (!c) return;
      const crit = Math.random() < 0.15;
      kHurt(f, c.e, (w.damage || 16) * (dashed ? 1.5 : 1) * (crit ? 2 : 1), id, w, { x: dir.x, z: dir.z, force: 5 }, dashed ? 350 : 0);
    } else if (kk === 'scythe') {   // 黄金鎌：前の8人まで 40。当てた分の 1/4 回復
      const hits = kCands(f, o, dir, range, w.meleeAim || 0.05, 8);
      kEmit(f, id, { fx: 'sweep', originX: o.x, originY: o.y, originZ: o.z, dirX: dir.x, dirY: dir.y, dirZ: dir.z });
      let total = 0;
      for (const h of hits) { kHurt(f, h.e, w.damage || 40, id, w, { x: dir.x, z: dir.z, force: 6 }, 0); total += Math.round(w.damage || 40); }
      const heal = Math.round(total * 0.25); if (heal > 0 && f.health > 0) f.health = Math.min(100, f.health + heal);
    } else if (kk === 'nulpo') {   // 神拳：3発目ごとに会心（40・しびれ）
      const S = kst(f); S.punches++;
      const crit = S.punches % 3 === 0, c = kCands(f, o, dir, range, aim)[0], tip = o.clone().addScaledVector(dir, 1.6); tip.y -= 0.2;
      if (c) kHurt(f, c.e, crit ? 40 : (w.damage || 22), id, w, { x: dir.x, z: dir.z, force: crit ? 10 : 5 }, crit ? 500 : 0);
      const P = c ? c.c : tip;
      kEmit(f, id, { fx41: 'punch', crit: crit ? 1 : 0, hit: c ? 1 : 0, originX: P.x, originY: P.y, originZ: P.z, dirX: dir.x, dirY: dir.y, dirZ: dir.z });
    }
  }
  function kBlink(f, c, o, id) {   // 短剣：相手の手前 1.5m まで（壁・めり込みは避ける）
    const to = c.clone().sub(o); to.y = 0;
    const L = to.length(); if (L < 1.5) return false;
    const n = to.divideScalar(L), stopD = L - 1.5, wd = rayDist(o, n, stopD, true), D = wd < stopD - 1e-6 ? Math.max(0, wd - 0.7) : stopD;
    if (D < 1.2) return false;
    const nx = o.x + n.x * D, nz = o.z + n.z * D, feet = f.y - (f.crouching ? 1.1 : 1.7);
    if (wallHit(nx, nz, feet, f.y + 0.2)) return false;
    kEmit(f, id, { fx: 'dash', dist: D, originX: o.x, originY: o.y, originZ: o.z, dirX: n.x, dirY: 0, dirZ: n.z });
    f.x = nx; f.z = nz;
    return true;
  }
  // ---- 撃つ神器（ふつうの弾の代わり）。ふつうの「撃った」知らせは fire() が先に出している（本物と同じ）----
  function kFire(f, kk, w, id, d, t) {
    const o = new V3(f.x, f.y, f.z);
    if (kk === 'gun') {   // 陽光砲：光線。手前から2人まで（2人目は 0.7倍）。頭なら 1.5倍
      const D = rayDist(o, d, 75), hits = [];
      for (const e of TG) {
        if (e.safe || !okT(f, e)) continue;
        const c = ctr(e), v = c.clone().sub(o), s = v.dot(d);
        if (s < 0.4 || s > D + 0.5 || v.addScaledVector(d, -s).length() > 0.9) continue;
        hits.push({ e: e, c: c, s: s });
      }
      hits.sort((a, b) => a.s - b.s);
      let n = 0;
      for (const h of hits) {
        if (n >= 2) break;
        if (h.s > 2 && losBlocked(o, h.c)) continue;
        const a = o.clone().addScaledVector(d, Math.max(0, h.s - 1.5)), b = o.clone().addScaledVector(d, h.s + 1.5), head = segDist(a, b, new V3(h.e.x, h.e.oy + 0.95, h.e.z)).d < 0.4;
        kHurt(f, h.e, (w.damage || 9) * (n ? 0.7 : 1) * (head ? 1.5 : 1), id, w, { x: d.x, z: d.z, force: 1.2 }, 0);
        n++;
      }
    } else if (kk === 'spear') {   // 神槍：画面の真ん中に近い相手を、飛びながら追いかける
      const start = o.clone().addScaledVector(d, 1.0).addScaledVector(camR(f), 0.25).addScaledVector(camU(f), -0.18);
      let lock = null, best = 0.965;
      for (const e of TG) { if (e.safe || !okT(f, e)) continue; const c = ctr(e), v = c.clone().sub(o), L = v.length(); if (L < 1.5 || L > 75) continue; const dt2 = v.divideScalar(L).dot(d); if (dt2 > best && !losBlocked(o, c)) { best = dt2; lock = e.id; } }
      if (KP.length < 300) KP.push({ k: 'spear', f: f, id: id, w: w, p: start, d: d.clone(), sp: 62, left: 95, lock: lock, born: t });
    } else if (kk === 'staff') {   // 流星杖：ねらった地面に、流星が7つ（少しずつ遅れて落ちる）
      const hd = rayDist(o, d, 55);
      let c;
      if (hd < 55) { const p = o.clone().addScaledVector(d, hd); c = new V3(p.x, groundAt(p.x, p.y + 0.5, p.z), p.z); }
      else { const q = o.clone().addScaledVector(d, 28); c = new V3(q.x, groundAt(q.x, q.y, q.z), q.z); }   // 空を向いている時は 28m 先の地面
      const seed = (Math.random() * 1e9) | 0, r = rng(seed);
      for (let i = 0; i < 7; i++) { const a = r() * Math.PI * 2, dd = Math.sqrt(r()) * 4.4; KM.push({ f: f, id: id, w: w, at: t + 520 + i * 150 + r() * 60 + 620, x: c.x + Math.cos(a) * dd, z: c.z + Math.sin(a) * dd, cy: c.y }); }
      kEmit(f, id, { fx: 'meteor', seed: seed, originX: c.x, originY: c.y, originZ: c.z, dirX: 0, dirY: -1, dirZ: 0 });
    } else if (kk === 'bow') {   // 神弓：3本を扇形に（貫通）。4回目は満月の矢（当たると爆発）
      const S = kst(f); S.bowN++;
      const big = S.bowN % 4 === 0, start = o.clone().addScaledVector(d, 1.0).addScaledVector(camR(f), 0.2).addScaledVector(camU(f), -0.15);
      const arrow = (dir) => { if (KP.length < 300) KP.push({ k: 'arrow', f: f, id: id, w: w, p: start.clone(), d: dir, sp: big ? 70 : 85, left: 80, big: big, hit: new Set(), dmg: big ? 78 : (w.damage || 26), born: t }); };
      if (big) arrow(d.clone());
      else for (let i = 0; i < 3; i++) { const a = (i - 1) * 0.075, ca = Math.cos(a), sa = Math.sin(a); arrow(new V3(d.x * ca + d.z * sa, d.y, -d.x * sa + d.z * ca)); }
      kEmit(f, id, { fx: 'arrows', big: big ? 1 : 0, originX: start.x, originY: start.y, originZ: start.z, dirX: d.x, dirY: d.y, dirZ: d.z });
    } else if (kk === 'chain') {   // 神鎖：相手を引き寄せて、しびれさせる。壁・地面にかけると、自分が飛んでいく
      const start = o.clone().addScaledVector(d, 1.0).addScaledVector(camR(f), 0.25).addScaledVector(camU(f), -0.18);
      let lock = null, bc = null, best = 0.965;
      for (const e of TG) { if (e.safe || !okT(f, e)) continue; const c = ctr(e), v = c.clone().sub(o), L = v.length(); if (L < 1.2 || L > 26) continue; const dt2 = v.divideScalar(L).dot(d); if (dt2 > best && !losBlocked(o, c)) { best = dt2; lock = e; bc = c; } }
      const share = (end) => { const v = end.clone().sub(start), L = v.length() || 1; kEmit(f, id, { fx: 'chain', dist: L, originX: start.x, originY: start.y, originZ: start.z, dirX: v.x / L, dirY: v.y / L, dirZ: v.z / L }); };
      if (lock) { const L = Math.hypot(o.x - bc.x, o.z - bc.z) || 1; kHurt(f, lock, w.damage || 24, id, w, { x: (o.x - bc.x) / L, z: (o.z - bc.z) / L, force: 16 }, 700); share(bc); return true; }
      const hd = rayDist(o, d, 30);
      if (hd < 30) {
        const an = o.clone().addScaledVector(d, hd); share(an);
        if (hd > 4) { const vx = an.x - o.x, vz = an.z - o.z, vy = an.y - o.y, hl = Math.hypot(vx, vz) || 1, sp = 22 * Math.min(1, hd / 14); kick(f, vx / hl * sp, vz / hl * sp, Math.min(14, 6 + Math.max(0, vy) * 0.35)); }
      } else share(start.clone().addScaledVector(d, 14));
    } else if (kk === 'warota') {   // 神銃ワロタ：撃ち続けるほど速くなる。10発目ごとに大きい「草」（貫通・最後に爆発）
      const S = kst(f);
      S.ramp = (t - S.wLast < 420) ? S.ramp + 1 : 0; S.wLast = t;
      w.fireRateMs = Math.max(85, 170 - S.ramp * 4);
      S.wN++;
      const big = S.wN % 10 === 0, so = o.clone().addScaledVector(d, 1.0).addScaledVector(camR(f), 0.22).addScaledVector(camU(f), -0.16), d2 = d.clone();
      if (!big) { d2.x += (Math.random() - 0.5) * 0.012; d2.y += (Math.random() - 0.5) * 0.012; d2.z += (Math.random() - 0.5) * 0.012; d2.divideScalar(d2.length()); }
      if (KP.length < 300) KP.push({ k: 'w', f: f, id: id, w: w, p: so, d: d2, sp: big ? 76 : 95, left: 70, big: big, hit: new Set(), dmg: big ? 26 : (w.damage || 5), rad: big ? 1.6 : 0.7, pierce: big ? 2 : 0, born: t });
      kEmit(f, id, { fx41: 'w', big: big ? 1 : 0, originX: so.x, originY: so.y, originZ: so.z, dirX: d2.x, dirY: d2.y, dirZ: d2.z });
    } else return false;
    return true;
  }
  // ---- 飛ぶ物・流星（1秒に20回）----
  function kStep(t, dt) {
    for (let i = KP.length - 1; i >= 0; i--) {
      const p = KP[i], f = p.f;
      if (F.get(f.pid) !== f || !(f.health > 0) || t - p.born > 6000) { KP.splice(i, 1); continue; }   // 投げた人がやられた（本物でも、やられた人の攻撃はサーバーが通さない）
      let done = true;
      try { done = kMove(p, dt); } catch (e) { done = true; }
      if (done) KP.splice(i, 1);
    }
    for (let i = KM.length - 1; i >= 0; i--) {
      const m = KM[i]; if (t < m.at) continue;
      KM.splice(i, 1);
      if (F.get(m.f.pid) !== m.f || !(m.f.health > 0)) continue;
      const P = new V3(m.x, groundAt(m.x, m.cy + 3, m.z), m.z);
      kRing(m.f, P, 4.2, 3.2, 0.4, m.w.damage || 30, m.id, m.w, 6, false, 250, null);
    }
  }
  function kMove(p, dt) {   // true＝消える
    const prev = p.p.clone();
    if (p.k === 'spear' && p.lock) {   // 槍：ねらった相手を追いかける
      const e = TGM.get(p.lock);
      if (e && !e.safe) { const want = ctr(e).sub(prev), L = want.length(); if (L > 1e-6) { p.d.lerp(want.divideScalar(L), Math.min(1, 6 * dt)); p.d.divideScalar(p.d.length() || 1); } } else p.lock = null;
    }
    const dd = p.sp * dt, hd = rayDist(prev, p.d, dd, p.k === 'wave'), stop = hd < dd - 1e-6, step = stop ? hd : dd;   // 斬撃波は壁でだけ止まる
    p.p.addScaledVector(p.d, step); p.left -= step;
    if (p.k === 'spear') {
      let hitE = null, bd = 1e9;
      for (const e of TG) { if (e.safe || !okT(p.f, e)) continue; const c = ctr(e); if (segDist(prev, p.p, c).d < 1.15) { const q = prev.distanceTo(c); if (q < bd) { bd = q; hitE = e; } } }
      if (hitE) {   // 命中：60・しびれ。まわり 2.6m にも 22
        const c = ctr(hitE);
        kHurt(p.f, hitE, p.w.damage || 60, p.id, p.w, { x: p.d.x, z: p.d.z, force: 6 }, 300);
        for (const e of TG) { if (e.id === hitE.id || e.safe || !okT(p.f, e)) continue; const c2 = ctr(e); if (c2.distanceTo(c) <= 2.6) kHurt(p.f, e, 22, p.id, p.w, { x: c2.x - c.x, z: c2.z - c.z, force: 4 }, 0); }
        return true;
      }
      return stop || p.left <= 0;
    }
    let end = stop && p.k !== 'wave' ? true : false;
    const rad = p.k === 'wave' ? (p.big ? 2.0 : 1.4) : p.k === 'arrow' ? (p.big ? 1.6 : 0.85) : p.rad;
    for (const e of TG) {
      if (e.safe || !okT(p.f, e) || p.hit.has(e.id)) continue;
      if (segDist(prev, p.p, ctr(e)).d >= rad) continue;
      p.hit.add(e.id);
      if (p.k === 'wave') kHurt(p.f, e, p.dmg, p.id, p.w, { x: p.d.x, z: p.d.z, force: 5 }, 0);
      else if (p.k === 'arrow') { kHurt(p.f, e, p.dmg, p.id, p.w, { x: p.d.x, z: p.d.z, force: p.big ? 8 : 3 }, 0); if (p.big) end = true; }
      else { kHurt(p.f, e, p.dmg, p.id, p.w, { x: p.d.x, z: p.d.z, force: p.big ? 7 : 1.5 }, 0); p.pierce--; if (p.pierce < 0) end = true; }
    }
    if (p.k === 'wave') return stop || p.left <= 0;
    if (p.k === 'w' && p.left <= 0) end = true;
    if (end && p.big) {
      if (p.k === 'arrow') { for (const e of TG) { if (e.safe || !okT(p.f, e) || p.hit.has(e.id)) continue; const c = ctr(e); if (c.distanceTo(p.p) <= 4.0) kHurt(p.f, e, 30, p.id, p.w, { x: c.x - p.p.x, z: c.z - p.p.z, force: 6 }, 400); } }   // 満月の爆発
      else kRing(p.f, p.p, 3.2, 4, 0, 10, p.id, p.w, 4, false, 0, null);   // 大きい草の爆発
    }
    return end || p.left <= 0;
  }
  function kCrowd(f, tg, R) { if (!tg) return 0; let n = 0; for (const e of TG) { if (e.id === tg.id || e.safe || !okT(f, e)) continue; if (Math.hypot(e.x - tg.x, e.z - tg.z) <= R && Math.abs(e.y - tg.y) < 3) n++; } return n; }
  function kAdj(f, kk, w, d, tg, t, stunned, s) {   // 神器ごとの使いどころ
    const wait = (w.fireRateMs || 300) - (t - f.lastShot), tsp = tg ? Math.hypot(tg.vx, tg.vz) : 0;
    if (kk === 'staff') { if (wait > 400) return -1; if (tsp < 3 || stunned) s += 18; s += Math.min(3, kCrowd(f, tg, 4.4)) * 10; }   // 止まっている相手・かたまっている相手に
    else if (kk === 'chain') { if (stunned || d < 4 || d > 25) return -1; s += 18; }   // 引き寄せてから、ほかの武器で追い打ち
    else if (kk === 'spear') { if (tsp > 5) s += 10; }   // 速く動く相手は、追いかける槍で
    else if (kk === 'bow') s += 8;
    else if (kk === 'sword') s -= Math.max(0, d - 4.5) * 1.5;   // 遠いほど、斬撃波だけになる
    else if (kk === 'dagger') { if (d > 3.2 && d <= 9.2) s += 6; }
    else if (kk === 'scythe' || kk === 'axe' || kk === 'hammer') s += Math.min(3, kCrowd(f, tg, 5)) * 8;   // 囲まれている時ほど
    if (kk !== 'staff' && wait > 700) s -= Math.min(50, wait / 50);   // 待ち時間が長い（槍・鎖を使った直後）
    return s;
  }

  // ---------- 体力・やられた・倒した ----------
  function hurt(f, dmg, o) {
    if (!(f.health > 0)) return;
    let d = Math.max(0, Number(dmg) || 0);
    const raw = d;
    if (!o.fall) { if (o.pierce) { if (f.lv >= 5) d *= 0.5; } else d *= 1 - RED[f.lv]; }   // ゴッドライフルは防具無視（プリズムは半分）。落下は防具で減らない
    if (f.shield > 0) {
      const m = o.shieldMul > 1 ? Math.min(50, o.shieldMul) : 0;
      if (m && raw > 0) {   // ★ver.48：天沼矛＝シールドを「防具で減る前のダメージ × m」で削る。割れたあとの残りは、ふつうに体力へ
        const cap = raw * m, a = Math.min(f.shield, cap);
        f.shield -= a; d *= 1 - a / cap;
        if (f.shield <= 0.001) { f.shield = 0; io.to(GAME_ROOM).emit('fxShieldBrk', { id: f.pid, by: o.by || '', s: 1, g: 0 }); }
      } else { const a = Math.min(f.shield, d); f.shield -= a; d -= a; }
    }
    f.health -= d;
    const now = Date.now();
    if (o.by || o.byName) f.lastHitBy = { sid: o.by || null, name: o.byName || '', w: o.w || '', at: now };
    if (!o.fall) {
      f.hurtAt = now;
      if (o.by) f.lastBy = String(o.by);
      if (o.hint) f.lastBy = o.hint;
      const kf = N(o.kbForce, 0);
      if (kf && typeof o.kbX === 'number') {   // ノックバック（★ver.66：ゲームの fx98 と同じ。横と上を同時に・はじめに強く）
        const kl = Math.hypot(o.kbX, o.kbZ);
        if (f.isGliding || f.isParachuting || kf > 12 || kl < 0.02) kick(f, o.kbX * kf, o.kbZ * kf, 4.2 + kf * 0.5);
        else {
          const ux = o.kbX / kl, uz = o.kbZ / kl, h = kf * 1.5 * Math.max(1, kl), up = 3 + kf * 0.4, fly = !f.onGround && (f.y - 1.7) - groundAt(f.x, f.y + 0.5, f.z) > 0.7;
          if (o.mk === 1 || o.mk === 2) {   // ★ver.89：人の近接。なぐる人がジャンプ中（2）なら、斜め下へ（地面にいたら、真横へ）
            const g8 = f.onGround, s8 = kf * KN.side[o.mk] * Math.max(1, kl), k8 = clamp(kf / 6, 0.4, 1) * (now - (f.knAt || 0) > 1000 ? 1 : now - (f.knFrom || 0) > KN.chain ? KN.weak : 1); if (now - (f.knAt || 0) > 1000) f.knFrom = now;
            f.vx *= 0.1; f.vz *= 0.1; f.mx2 = f.mx2 * 0.35 + ux * s8; f.mz2 = f.mz2 * 0.35 + uz * s8; if (o.mk === 2) f.vy = g8 ? 0 : -kf * KN.fall; else { f.vy = fly ? clamp(f.vy * 0.35 + up * 0.72, up * 0.45, up * 0.9) : up; f.onGround = false; }
            f.hoverUntil = 0; f.kbU = 0; f.kbD = now + 520; f.knAt = now; f.knH = KN.hold[o.mk] * k8; f.knB = KN.back * k8;
          }
          else { f.vx *= 0.15; f.vz *= 0.15; f.mx2 = f.mx2 * 0.35 + ux * h; f.mz2 = f.mz2 * 0.35 + uz * h; f.vy = fly ? clamp(f.vy * 0.35 + up * 0.72, up * 0.45, up * 0.9) : up; f.onGround = false; f.hoverUntil = 0; f.kbU = now + 360; f.kbD = now + 520; }
        }
      }
      if (o.stunMs) f.stunUntil = Math.max(f.stunUntil, now + o.stunMs);
      if (o.slowMs) f.slowUntil = Math.max(f.slowUntil, now + o.slowMs);
      react(f, now);
    }
    if (f.health <= 0) die(f);
  }
  function die(f) {
    f.health = 0; f.deadAt = Date.now(); f.isGliding = false; f.isParachuting = false; f.air = null; f.q = []; f.thr = null; f.pl = null; if (f.cr) { f.cr = null; crGone(f.pid, 'dead'); }
    const lh = f.lastHitBy && Date.now() - f.lastHitBy.at < 15000 ? f.lastHitBy : null;   // 落ちて死んでも、15秒以内に攻撃した人が倒したことになる
    io.emit('killFeed', { victimId: NOSTEAL.test(held(f)) ? f.pid + '_' : f.pid, victimName: f.name, killerId: lh ? lh.sid : null, killerName: lh ? lh.name : null, weaponId: lh ? lh.w : '' });
    if (lh && lh.sid && F.has(lh.sid)) onScore(F.get(lh.sid), 'f');
    if (lh && lh.sid && players[lh.sid]) tmKill(players[lh.sid], null);   // ★ver.64
    notify(f.did, '💥 偽物「' + f.name + '」が倒されました' + (lh && lh.name ? '（' + lh.name + '）' : ''));
  }
  function onScore(f, kind) {   // 倒した → ときどきチャットで GG など（人の時は半分くらい、Bot の時はたまに）
    const now = Date.now();
    if (!f || !(f.health > 0) || now < f.chatCd || Math.random() > (kind === 'b' ? 0.2 : 0.5)) return;
    f.chatCd = now + rnd(9000, 20000);
    const text = PHR[Math.random() * PHR.length | 0];
    setTimeout(() => { if (F.get(f.pid) === f && f.health > 0 && !muteByName(f.name)) io.emit('chatBroadcast', { name: f.name, text: text }); }, rnd(600, 2800));
  }
  function notify(did, text) { for (const sid in players) { const p = players[sid]; if (p && p.owner && String(p.id) === did) io.to(sid).emit('fkEv', { t: 'msg', text: text }); } }
  function drop(f) { if (F.get(f.pid) !== f) return; F.delete(f.pid); crGone(f.pid, 'left'); io.emit('playerLeft', { id: f.pid }); }

  // ---------- 頭脳 ----------
  function react(f, t) {   // 撃たれた
    const A = f.ai;
    if (f.pro) { A.sdir = -A.sdir; A.sAt = t + rnd(200, 480); A.dodgeUntil = t + rnd(150, 350); A.dodgeDir = A.sdir; if (Math.random() < 0.4) A.jumpReq = true; }
    else { A.dodgeUntil = t + rnd(600, 1100); A.dodgeDir = Math.random() < 0.5 ? -1 : 1; }   // ふつう：左右によけてから、また撃つ
    if (f.lastBy) A.hint = f.lastBy;
    A.err.y += gauss() * (f.pro ? 0.02 : 0.05); A.err.p += gauss() * (f.pro ? 0.012 : 0.03);   // 撃たれると、ねらいが少しぶれる
  }
  function score(f, id, d, tg) {
    const w = WW(f, id); if (!usable(w)) return -1;
    if (!(w.damage > 0) && !w.isMace && !w.stunMs) return -1;
    if (w.isThrowable && f.ws.length > 1) return -1;   // 投げ物は、それしか持っていない時だけ
    const A = f.ai, b = band(w, id), t = Date.now(), stunned = !!(tg && A.stunned[tg.id] > t);
    const sniper = id === 'sniper' || !!w.hasScope;
    let s;
    if (w.stunMs && !w.isMelee && f.pro) {   // スタンガン：止めてから、強い武器で追い打ち
      if (stunned || t < A.stunCd || d < b[0] || d > b[2] || !hasAmmo(f, id)) return -1;
      s = 128;
    } else if (w.isMelee) {
      if (d > b[2] + 2) s = d < 9 ? 25 : -1;
      else {
        s = 100 + Math.min(30, (w.damage || 0) * 1000 / Math.max(50, w.fireRateMs || 500) / 6);
        if (w.isMace && w.hasWindBurst) s += 25;
        if (A.mm === 'combo' && id === 'kb_stick') s += 30;
        if (A.mm === 'blade' && !w.isMace) s += 30;
        if (f.pro && !A.meleePref) s -= 60;
        if (stunned && w.isMace && w.hasWindBurst) s += 40;
      }
    } else {
      s = 60;
      if (d < b[0]) s -= (b[0] - d) * 5; else if (d > b[2]) s -= (d - b[2]) * 1.5; else s += 22 - Math.abs(d - b[1]) * 0.5;
      const frac = w.pelletCount ? Math.min(1, Math.pow(0.9 / Math.max(0.05, d * (w.spreadAngle || 0.1)), 2)) : 1;   // 散弾は、遠いと少ししか当たらない
      s += Math.min(30, (w.damage || 0) * (w.pelletCount || 1) * frac * 1000 / Math.max(50, w.fireRateMs || 500) / 6);
      if (f.pro && sniper && A.qs && d >= 3 && d <= 25) s = Math.max(s, 112);   // ときどき、近くでもスナイパー
      if (f.pro && tg && tg.hp <= 45 && d >= 10 && d <= 90 && (w.damage || 0) >= 38) s += 20;   // 弱っている相手には、強い1発でとどめ
      if (stunned) { if (w.pelletCount && d < 12) s += 35; if ((sniper || id === 'marksman') && d >= 12) s += 30; }
      if (!hasAmmo(f, id)) s -= 45;
    }
    const kk = kindOf(w, id); if (kk && s >= 0) s = kAdj(f, kk, w, d, tg, t, stunned, s);
    if (s < 0) return -1;
    if (/^kami_/.test(id)) s += A.kami ? 30 : -20;   // ときどき神器
    if (id === f.cur) s += 10;
    return s;
  }
  function pickWeapon(f, d, tg, skip) {   // 手持ちの中から。プロは、しまってある武器も（手持ちを開く時間の分だけ、少し不利に数える）
    let best = '', bs = -1, bag = false;
    const v = tg && f.ai.vis[tg.id], pen = (v && v.ok && d < 35) ? 30 : 10;
    for (const id of f.ws) {
      if (!id || id === skip) continue;
      const onBar = f.bar.indexOf(id) >= 0;
      if (!onBar && !(f.pro && f.bi)) continue;
      let s = score(f, id, d, tg); if (s < 0) continue;
      if (!onBar) s -= pen;
      if (s > bs) { bs = s; best = id; bag = !onBar; }
    }
    return { id: best, bag: bag };
  }
  function bestHeal(f) {   // 減った分にちょうどいい回復
    const need = 100 - f.health; let best = '', bv = 1e9;
    for (const h of HEALS) { const d = II(f, h); if (!d || !((f.items[h] || 0) > 0)) continue; const v = Math.abs((d.heal || 0) - need) + (h === 'energy_drink' ? 6 : 0); if (v < bv) { bv = v; best = h; } }
    return best;
  }
  const openSky = (x, y, z) => !losBlocked(new V3(x, y, z), new V3(x, y + 26, z));
  function maceOf(f) { return f.ws.find((b) => { const w = WW(f, b); return w && w.isMace && w.hasWindBurst; }) || f.ws.find((b) => { const w = WW(f, b); return w && w.isMace && b !== 'kb_stick'; }) || ''; }
  function canAir(f, tg, d, t) {   // プロ：上からの急降下をするか（人が相手の時だけ）
    if (!f.pro || tg.k === 'b' || t < f.ai.airCd || !f.onGround || busy(f, t) || f.health < 50 || f.isGliding || f.isParachuting) return false;
    if (!((f.items.elytra || 0) > 0) || (f.items.firework || 0) < 2 || !maceOf(f) || !f.bi) return false;
    if (d < 14 || d > 70 || tg.y - (f.y - 1.7) > 6 || Math.random() > 0.12) return false;
    return openSky(tg.x, tg.oy + 1.2, tg.z) && openSky(f.x, f.y + 0.3, f.z);   // 相手の上も、自分の上もあいている
  }
  function decide(f, t) {
    const A = f.ai, eye = new V3(f.x, f.y, f.z);
    // 見えるかどうか（近い人4人＋近い Bot 2つ＋ねらっている相手＋撃ってきた相手。0.25秒ごと）。壁ごしには見えない
    const cand = [];
    for (const e of TG) { if (e.safe || !okT(f, e)) continue; cand.push({ p: e, d: Math.hypot(e.x - f.x, e.z - f.z) }); }
    cand.sort((a, b) => a.d - b.d);
    const people = cand.filter((c) => c.p.k !== 'b'), nearPerson = people.length ? people[0].d : 1e9, useBots = nearPerson > FAR_BOT;
    const chk = people.slice(0, 4);
    if (useBots) cand.filter((c) => c.p.k === 'b').slice(0, 2).forEach((c) => chk.push(c));
    cand.forEach((c) => { if ((c.p.id === A.tgt || c.p.id === A.hint) && chk.indexOf(c) < 0) chk.push(c); });
    for (const c of chk) {
      const v = A.vis[c.p.id] || (A.vis[c.p.id] = { ok: false, at: 0, seenAt: 0, pos: null });
      if (t - v.at > 250) { v.at = t; v.ok = c.d < 230 && !(DOMS.length && domSplit({ x: f.x, y: f.y - 0.85, z: f.z }, { x: c.p.x, y: c.p.oy, z: c.p.z })) && !losBlocked(eye, new V3(c.p.x, c.p.oy + 0.5, c.p.z)); }
      if (v.ok) { v.seenAt = t; v.pos = { x: c.p.x, y: c.p.y, z: c.p.z }; }
    }
    for (const k in A.vis) { if (!chk.some((c) => c.p.id === k)) { A.vis[k].ok = false; if (t - A.vis[k].seenAt > 20000) delete A.vis[k]; } }   // 調べていない相手は「見えていない」あつかい
    const dOf = (p) => Math.hypot(p.x - f.x, p.z - f.z);
    const okE = (id) => { const e = TGM.get(id); return e && !e.safe && okT(f, e) ? e : null; };
    let tg = null;
    if (A.tgt) { const p = okE(A.tgt), v = A.vis[A.tgt]; if (p && v && t - v.seenAt < 3000) tg = p; }
    if (A.hint) { const p = okE(A.hint), v = p && A.vis[p.id]; if (p && v && v.ok) tg = p; if (t - f.hurtAt > 6000) A.hint = ''; }
    let nearP = null, ndP = 1e9, nearB = null, ndB = 1e9;
    for (const c of chk) { const v = A.vis[c.p.id]; if (!v || !v.ok) continue; if (c.p.k === 'b') { if (c.d < ndB) { ndB = c.d; nearB = c.p; } } else if (c.d < ndP) { ndP = c.d; nearP = c.p; } }
    if (tg && tg.k === 'b' && nearP && ndP < FAR_BOT) tg = nearP;   // Bot と戦っていても、人が近くに見えたら人へ
    if (!tg) tg = nearP || (useBots ? nearB : null);
    else if (nearP && nearP !== tg && ndP < 25 && ndP < dOf(tg) * 0.5) tg = nearP;   // ずっと近くに見える人がいたら、そっちへ
    if (tg && tg.id !== A.tgt) { A.err.y += gauss() * (f.pro ? 0.04 : 0.09); A.err.p += gauss() * (f.pro ? 0.02 : 0.05); A.reactUntil = t + (f.pro ? rnd(140, 260) : rnd(300, 550)); }   // 見つけた直後は、ねらいがずれていて、少し反応がおくれる
    A.tgt = tg ? tg.id : null;
    const d = tg ? dOf(tg) : 1e9, visTg = !!(tg && A.vis[tg.id] && A.vis[tg.id].ok);
    // ねらいのぶれ（相手や自分が速いほど、ぶれる）
    const tsp = tg ? Math.hypot(tg.vx, tg.vz) : 0, msp = Math.hypot(f.vx, f.vz);
    const sig = f.pro ? 0.004 + 0.003 * tsp / 7 + 0.0012 * msp / 7 : 0.02 + 0.012 * tsp / 7 + 0.006 * msp / 7;
    A.err.y = A.err.y * 0.62 + gauss() * sig; A.err.p = A.err.p * 0.62 + gauss() * sig * 0.7;
    if (t > A.kamiAt) {   // 気分（8〜15秒ごと）
      A.kamiAt = t + rnd(8000, 15000);
      A.kami = f.pro && Math.random() < 0.3; A.head = f.pro && Math.random() < 0.35; A.qs = f.pro && Math.random() < 0.2; A.meleePref = Math.random() < 0.7;
      const r = Math.random(); A.mm = r < 0.55 ? 'mace' : r < 0.8 ? 'blade' : 'combo';
    }
    if (t > A.sAt) { A.sAt = t + (f.pro ? rnd(250, 650) : rnd(900, 2200)); A.sdir = Math.random() < 0.5 ? -1 : 1; if (f.pro && tg && Math.random() < 0.3) A.jumpReq = true; A.dashStrafe = f.pro && Math.random() < 0.45; }
    // 動けていない → 横へ回りこむ・とぶ
    const pg = A.prog;
    if (t - pg.t > 1000) {
      const moved = Math.hypot(f.x - pg.x, f.z - pg.z), want = Math.hypot(f.mv.x, f.mv.z) > 0.3;
      if (want && moved < 0.3 && !f.air && t >= f.invUntil) { A.avoidUntil = t + rnd(600, 1000); A.avoidAng = (Math.random() < 0.5 ? 1 : -1) * rnd(1.1, 2.2); A.wantJump = true; }
      pg.x = f.x; pg.z = f.z; pg.t = t;
    }
    if (!f.move || f.air) return;
    // プロ：回復・防弾ベスト・エナジー・上からの急降下
    if (f.pro && !f.q.length) {
      if (f.health < 52 && t > A.healCd && bestHeal(f)) { planUse(f, bestHeal(f)); A.healCd = t + 900; }
      else if (f.shield <= 0 && (f.items.armor_plate || 0) > 0 && t > A.armorCd && f.health >= 52 && (!tg || !visTg || d > 30)) { planUse(f, 'armor_plate'); A.armorCd = t + 6000; }
      else if (!tg && f.health < 85 && t > A.healCd) { const k = ['bandage', 'canned_food', 'onigiri'].find((k2) => (f.items[k2] || 0) > 0); if (k) { planUse(f, k); A.healCd = t + 1500; } }
      else if (tg && d > 30 && t > f.boostUntil && (f.items.energy_drink || 0) > 0 && Math.random() < 0.05) planUse(f, 'energy_drink');
      else if (tg && visTg && canAir(f, tg, d, t)) { f.air = { st: 'prep', tid: tg.id, t0: t, ts: t, fw: 0, mace: maceOf(f), ld: 1e9 }; return; }
    }
    // 武器えらび（距離で持ちかえ。手持ちに無ければ、手持ちを開いて出す）
    if (!f.q.length && (tg || !f.cur || isItemId(f.cur))) {
      const r = pickWeapon(f, tg ? d : 30, tg);
      if (r.id && r.id !== f.cur && t > A.swCd) {
        if (r.bag) f.q.push({ k: 'inv', ms: INV(f), want: [r.id] });
        f.q.push({ k: 'sw', ms: SW(f), to: r.id });
        A.swCd = t + (f.pro ? 450 : 1400);
      }
    }
    // 弾切れ → プロは持ちかえ、それ以外はリロード（武器ごとの時間）。戦っていない時は、早めにリロード
    const w = WW(f, f.cur);
    if (!f.reload && !f.q.length && w && !isItemId(f.cur) && !w.isMelee && !w.infiniteAmmo) {
      const ammo = f.ammo[f.cur] || 0, mag = w.magSize || 1;
      if (ammo <= 0) {
        const alt = f.pro && tg ? pickWeapon(f, d, tg, f.cur) : { id: '' };
        if (alt.id && hasAmmo(f, alt.id)) { if (alt.bag) f.q.push({ k: 'inv', ms: INV(f), want: [alt.id] }); f.q.push({ k: 'sw', ms: SW(f), to: alt.id }); }
        else if (!w.noReload) f.reload = { w: f.cur, until: t + (w.reloadMs || 6000) };
      } else if (!tg && !w.noReload && ammo < mag * (f.pro ? 0.7 : 0.3)) f.reload = { w: f.cur, until: t + (w.reloadMs || 6000) };
    }
    // プロ：戦っていない時に、手持ちを整理（型どおりに並べる・ほかの武器もリロード）。ときどき型を変える
    if (f.pro && !tg && !f.reload && !f.q.length && t > A.orgAt) {
      A.orgAt = t + 2500;
      if (t > A.styleAt) { A.styleAt = t + rnd(60000, 120000); A.style = Math.random() * STYLES.length | 0; }
      const miss = f.bi ? prefBar(f).filter((x) => f.bar.indexOf(x) < 0) : [];
      const low = f.bar.find((x) => { const v = WW(f, x); return v && x !== f.cur && !isItemId(x) && !v.isMelee && !v.infiniteAmmo && !v.noReload && (f.ammo[x] || 0) < (v.magSize || 1) * 0.7; });
      if (miss.length) f.q.push({ k: 'inv', ms: INV(f) + 110 * (miss.length - 1), want: miss });   // 1回開いて、まとめて並べる
      else if (low) f.q.push({ k: 'sw', ms: SW(f), to: low });
    }
  }
  function turn(f, yawT, pitT, dt) {   // 人の手の速さで向きを変える（一瞬では向かない）
    const k = 1 - Math.exp(-dt * (f.pro ? 16 : 7)), m = (f.pro ? 11 : 5) * dt;
    f.yaw = wrapA(f.yaw + clamp(wrapA(yawT - f.yaw) * k, -m, m));
    f.pitch = clamp(f.pitch + clamp((pitT - f.pitch) * k, -m, m), -1.56, 1.56);
  }
  function aimAt(f, tg, dt, lead) {
    const A = f.ai, w = WW(f, f.cur), gun = !!w && !w.isMelee && !isItemId(f.cur), kk = w ? kindOf(w, f.cur) : '';
    const head = gun && !kk && w.fireMode !== 'auto' && (A.head || (A.stunned[tg.id] > Date.now() && (f.cur === 'sniper' || f.cur === 'marksman' || !!w.hasScope)));
    let ax = tg.x, ay = tg.oy + (head ? 0.95 : 0.5), az = tg.z;
    if (kk === 'staff') { const k = lead ? (f.pro ? 1.3 : 0.6) : 0; ax += tg.vx * k; az += tg.vz * k; ay = tg.y + 0.1; }   // 杖：流星が落ちるころに相手がいる、足もとの地面
    else if (lead && (gun || (kk && KS[kk].sp))) {   // 弾・斬撃波・槍・矢はゆっくり飛ぶので、動いている相手は先を撃つ
      const tt = Math.hypot(ax - f.x, ay - f.y, az - f.z) / (kk ? (KS[kk].sp || 1e4) : bulletSpeed(w, f.cur)) * (f.pro ? 1 : 0.5);
      ax += tg.vx * tt; az += tg.vz * tt;
    }
    const dx = ax - f.x, dy = ay - f.y, dz = az - f.z;
    const yawT = Math.atan2(-dx, -dz) + A.err.y, pitT = Math.atan2(dy, Math.hypot(dx, dz)) - f.recoil * (f.pro ? 0.85 : 0.3) + A.err.p;
    turn(f, yawT, pitT, dt);
    A.aimYaw = yawT; A.aimPit = pitT;
  }
  function aimed(f, d, m) { const A = f.ai, tol = Math.atan2(m || 0.42, Math.max(1, d)) * (f.pro ? 1 : 1.7) + 0.004; return Math.abs(wrapA(A.aimYaw - f.yaw)) < tol && Math.abs(A.aimPit - f.pitch) < tol; }
  function probeBlocked(f, dx, dz) { const tx = f.x + dx * 0.9, tz = f.z + dz * 0.9, r = resolveMove(f.x, f.z, tx, tz, f.y - (f.crouching ? 1.1 : 1.7), f.y + 0.2); return Math.hypot(r.x - tx, r.z - tz) > 0.05; }
  function dropAt(f, dx, dz, gy, dist) {   // その向きに 1.2m（dist）進むと、2.2m より深く落ちるか（掘った穴・崖）。ねらう相手が下にいる時は、相手の高さまでなら降りる
    if (overTower(f.x, f.z)) return false;   // 出現の塔からは、落ちてもけがをしない
    const k = dist || 1.2, feet = f.y - (f.crouching ? 1.1 : 1.7), g = groundAt(f.x + dx * k, feet + 0.6, f.z + dz * k), drop = feet - g;
    if (drop <= 2.2) return false;
    return !(typeof gy === 'number' && gy < feet - 2 && g >= gy - 1.5 && drop <= (f.pro && (f.items.parachute || 0) > 0 ? 60 : 14));   // パラシュートがあれば、高い所からでも降りる
  }
  function jumpSafe(f, gy) {   // とんだ先（いま動いている向き・動こうとしている向きの 2〜6m 先）が、穴・崖でないか
    for (const v of [[f.vx + f.mx2, f.vz + f.mz2], [f.mv.x, f.mv.z]]) {
      const L = Math.hypot(v[0], v[1]); if (L < 0.3) continue;
      for (const s2 of [2, 4, 6]) if (dropAt(f, v[0] / L, v[1] / L, gy, s2)) return false;
    }
    return true;
  }
  function steer(f, dx, dz, t, gy) {   // 壁にぶつかったら、少し向きを変えてためす（すり抜けない）。穴・崖には入らない
    const A = f.ai;
    let rx = dx, rz = dz;
    const turnTo = (a) => { const c = Math.cos(a), s = Math.sin(a); return { x: dx * c - dz * s, z: dx * s + dz * c }; };
    if (t < A.avoidUntil) { const r = turnTo(A.avoidAng); rx = r.x; rz = r.z; }
    else if (f.blocked && f.onGround) {
      let ok = false;
      for (const a of [0.7, -0.7, 1.3, -1.3, 2.0, -2.0]) { const r = turnTo(a); if (!probeBlocked(f, r.x, r.z) && !dropAt(f, r.x, r.z, gy)) { A.avoidUntil = t + 500; A.avoidAng = a; rx = r.x; rz = r.z; ok = true; break; } }
      if (!ok) A.wantJump = true;
    }
    if (f.onGround && !f.isGliding && dropAt(f, rx, rz, gy)) {
      for (const a of [0.6, -0.6, 1.2, -1.2, 1.9, -1.9]) { const r = turnTo(a); if (!dropAt(f, r.x, r.z, gy) && !probeBlocked(f, r.x, r.z)) { A.avoidUntil = t + 400; A.avoidAng = a; A.edgeAt = 0; return r; } }
      const feet = f.y - (f.crouching ? 1.1 : 1.7);
      if (typeof gy === 'number' && gy < feet - 2) { if (!A.edgeAt) A.edgeAt = t; if (t - A.edgeAt > 2500) return { x: rx, z: rz }; }   // 下の相手を追う：少し迷ってから飛び降りる
      A.wantJump = false; A.jumpReq = false;
      return { x: 0, z: 0 };   // 落ちない所で止まる
    }
    A.edgeAt = 0;
    return { x: rx, z: rz };
  }
  function goTo(f, gx, gz, t, dash, gy) { const dx = gx - f.x, dz = gz - f.z, L = Math.hypot(dx, dz); if (L < 0.05) return; const s = steer(f, dx / L, dz / L, t, gy); f.mv.x = s.x; f.mv.z = s.z; f.mv.dash = !!dash; }
  function control(f, t, dt) {
    const A = f.ai;
    f.mv.x = 0; f.mv.z = 0; f.mv.dash = false;
    fallGuard(f, t);   // 大ケガしそうな落ち方 → パラシュート／ウィングスーツ
    if (t < f.invUntil) return;   // 手持ちを開いている
    const tg = A.tgt ? TGM.get(A.tgt) : null;
    if (!f.move) { if (tg && !tg.safe) aimAt(f, tg, dt, false); return; }   // 的：向くだけ
    if (f.air) { airCtl(f, t, dt); return; }
    if (f.isGliding) { glideHome(f, t, dt, tg && !tg.safe ? tg : null); return; }   // ウィングスーツで飛んでいる → なめらかな角度で着地
    if (tg && !tg.safe) {
      const vis = !!(A.vis[tg.id] && A.vis[tg.id].ok);
      const w = WW(f, f.cur), dx = tg.x - f.x, dz = tg.z - f.z, d = Math.hypot(dx, dz) || 0.01, nx = dx / d, nz = dz / d;
      aimAt(f, tg, dt, true);
      if (!w) { if (d > 2.4) goTo(f, tg.x, tg.z, t, f.pro && d > 12, tg.y); }   // 武器なし：近くまで来るだけ
      else if (isItemId(f.cur)) rangedMove(f, tg, d, nx, nz, t, null, vis);   // アイテムを持っている間：距離をとって横に動く
      else if (w.isMelee) meleeMove(f, tg, d, nx, nz, t, w);
      else rangedMove(f, tg, d, nx, nz, t, w, vis);
      if (w && !isItemId(f.cur)) tryFire(f, t, tg, d, vis, w);
    } else roam(f, t, dt);
    if ((A.jumpReq || A.wantJump) && f.onGround) { if (jumpSafe(f, tg && !tg.safe ? tg.y : undefined)) jump(f, f.mv.dash); A.jumpReq = false; A.wantJump = false; }   // とんだ先が穴・崖なら、とばない
    // プロ：遠くをスナイパーでねらう時は、止まってしゃがむ
    const cw = WW(f, f.cur), wantCrouch = !!(f.pro && tg && cw && (f.cur === 'sniper' || f.cur === 'marksman') && A.vis[tg.id] && A.vis[tg.id].ok && Math.hypot(tg.x - f.x, tg.z - f.z) > 35 && Math.hypot(f.mv.x, f.mv.z) < 0.6);
    if (f.onGround && f.crouching !== wantCrouch && t > A.crouchAt) { f.crouching = wantCrouch; A.crouchAt = t + rnd(400, 900); }
  }
  function rangedMove(f, tg, d, nx, nz, t, w, vis) {
    const A = f.ai, b = w ? bandFor(f, w, f.cur) : [8, 18, 40];
    if (!vis) { goTo(f, tg.x, tg.z, t, f.pro, tg.y); return; }   // 見えない → 見える所まで近づく
    let rx = 0, rz = 0, dash = false;
    if (d > b[2]) { rx = nx; rz = nz; dash = f.pro || d > b[2] + 25; }
    else if (d > b[1] + 6) { rx = nx * 0.6; rz = nz * 0.6; }
    else if (d < b[0]) { rx = -nx; rz = -nz; }
    const dodge = t < A.dodgeUntil, side = (dodge ? A.dodgeDir : A.sdir) * (f.pro || dodge ? 1 : 0.45);
    const mx = rx - nz * side, mz = rz + nx * side, L = Math.hypot(mx, mz);
    if (L > 0.01) { const s = steer(f, mx / L, mz / L, t, tg.y), k = Math.min(1, L); f.mv.x = s.x * k; f.mv.z = s.z * k; }
    f.mv.dash = dash || (f.pro && A.dashStrafe && f.cur !== 'sniper' && f.cur !== 'marksman');
  }
  function meleeMove(f, tg, d, nx, nz, t, w) {
    const A = f.ai, r = meleeR(w);
    if (!f.onGround) { f.mv.x = nx; f.mv.z = nz; f.mv.dash = f.pro || d > 12; return; }   // 空中：相手のほうへ寄せる
    if (d > r - 0.6) { const s = steer(f, nx, nz, t, tg.y); f.mv.x = s.x; f.mv.z = s.z; f.mv.dash = f.pro || d > 12; }   // 射程ギリギリまで近づく
    else if (f.pro) { const s = steer(f, -nz * A.sdir, nx * A.sdir, t, tg.y); f.mv.x = s.x * 0.7; f.mv.z = s.z * 0.7; }   // 近い時は、横に回りこむ
    if (!f.pro || t < A.hopAt) return;
    if (!jumpSafe(f, tg.y) || dropAt(f, nx, nz, tg.y, 5)) return;   // 前が穴・崖：とびこまない
    if (w.isMace && d < 6.5 && d > 1.2) { A.hopAt = t + rnd(500, 900); f.mv.x = nx; f.mv.z = nz; f.mv.dash = true; jump(f, true); }   // メイス(旋風)はダッシュジャンプでスマッシュ → はね上がって連続。コンボスティックは空中で連打
    else if (f.cur === 'knife' && d < 3.2) { A.hopAt = t + rnd(700, 1100); jump(f, false); }   // ナイフ：とんで、落ちながら刺す（ときどき会心）
  }
  function staffOk(f, tg) {   // 杖：ねらっている地面が、相手（の少し先）の足もと近くか
    const o = new V3(f.x, f.y, f.z), dir = aimDir(f.pitch, f.yaw), hd = rayDist(o, dir, 55);
    if (hd >= 55) return false;
    const p = o.addScaledVector(dir, hd), lead = f.pro ? 1.3 : 0.6;
    return Math.hypot(p.x - (tg.x + tg.vx * lead), p.z - (tg.z + tg.vz * lead)) < 3.5 && Math.abs(p.y - tg.y) < 3;
  }
  function tryFire(f, t, tg, d, vis, w) {
    if (!canFire(f, t) || t < f.ai.reactUntil || !vis) return;
    if (!f.pro && t < f.ai.dodgeUntil) return;   // ふつう：よけている間は撃たない
    const kk = kindOf(w, f.cur), D3 = Math.hypot(tg.x - f.x, tg.oy + 0.5 - f.y, tg.z - f.z);
    if (w.isMelee) {
      if (Math.hypot(tg.x - f.x, tg.oy - f.y, tg.z - f.z) > meleeR(w) || !facing(f, tg, w)) {
        const far = kk ? KS[kk].far : 0;   // 剣：遠くの相手には斬撃波／短剣：9m までなら飛びこんで突く
        if (!far || D3 > far || !aimed(f, d, kk === 'sword' ? 0.9 : 0.42)) return;
        swing(f, t, w); return;
      }
      if (f.pro && f.cur === 'knife' && !f.onGround && f.vy > -3 && f.vy < 6) return;   // ナイフ：落ち始めるまで待つ
      swing(f, t, w); return;
    }
    if (kk) {   // 撃つ神器：届く距離・ねらいの甘さは技ごと
      if (D3 > Math.min(KS[kk].max, bandFor(f, w, f.cur)[2] + 8) || !aimed(f, d, kk === 'staff' ? 2.5 : kk === 'bow' ? 0.7 : 0.42)) return;
      if (kk === 'staff' && !staffOk(f, tg)) return;
    } else if (d > bandFor(f, w, f.cur)[2] + 8 || !aimed(f, d)) return;
    if (w.fireMode !== 'auto') { if (t - f.lastShot < (w.fireRateMs || 300) + f.ai.semiGap) return; f.ai.semiGap = f.pro ? rnd(15, 70) : rnd(90, 260); }   // 単発：クリックの速さ
    fire(f, t, w);
  }
  function roam(f, t, dt) {   // 相手が見えない：さっき見た所 → 聞こえた銃声 → いちばん近い人（遠すぎたら Bot）
    const A = f.ai;
    let g = null, gt = 0;
    for (const k in A.vis) { const v = A.vis[k]; if (v.pos && t - v.seenAt < 8000 && v.seenAt > gt) { gt = v.seenAt; g = v.pos; } }
    if (!g) for (const h of HEARD) { if (t - h.t < 6000 && h.t > gt && Math.hypot(h.x - f.x, h.z - f.z) < 90 && Math.hypot(h.x - f.x, h.z - f.z) > 3) { gt = h.t; g = h; } }
    if (!g) {
      let bp = null, dp = 1e9, bb = null, db = 1e9;
      for (const p of TG) { if (p.safe || !okT(f, p)) continue; const dd = Math.hypot(p.x - f.x, p.z - f.z); if (p.k === 'b') { if (dd < db) { db = dd; bb = p; } } else if (dd < dp) { dp = dd; bp = p; } }
      g = (bp && dp <= FAR_BOT) ? bp : (bb || bp);
    }
    if (!g) return;
    const dd = Math.hypot(g.x - f.x, g.z - f.z);
    if (dd < 2) { f.yaw = wrapA(f.yaw + 1.5 * dt); return; }   // 着いた：ゆっくり見回す
    goTo(f, g.x, g.z, t, f.pro && dd > 15, typeof g.y === 'number' ? g.y - (g.t ? 1.7 : 0) : undefined);   // 聞こえた銃声は、目の高さ
    if (Math.hypot(f.mv.x, f.mv.z) > 0.1) turn(f, Math.atan2(-f.mv.x, -f.mv.z), 0, dt);
  }
  // プロ：走ってジャンプ → ウィングスーツ → 花火で相手の上へ → 下の相手を見て花火で急降下 → 着く寸前にメイスで叩く
  function airCtl(f, t, dt) {
    const R = f.air, A = f.ai, tg = TGM.get(R.tid);
    const end = (ok) => { f.air = null; A.airCd = t + (ok ? rnd(25000, 45000) : rnd(12000, 20000)); };
    if (!tg || tg.safe || t - R.t0 > 16000 || f.health < 30) { end(false); return; }
    const dx = tg.x - f.x, dz = tg.z - f.z, d = Math.hypot(dx, dz) || 0.01, nx = dx / d, nz = dz / d;
    const above = (f.y - 1.7) - tg.y, yawT = Math.atan2(-dx, -dz), boostLeft = Math.max(f.glideBoostUntil, f.gl ? f.gl.boostUntil : 0) - t, bz = busy(f, t);
    if (R.st === 'prep') {   // 地上で、手持ちにウィングスーツと花火を出しておく
      if (bz) return;
      const miss = ['item_elytra', 'item_firework'].filter((x) => f.bar.indexOf(x) < 0);
      if (miss.length) { f.q.push({ k: 'inv', ms: INV(f) + 110 * (miss.length - 1), want: miss }); return; }
      if (f.cur !== 'item_elytra') f.q.push({ k: 'sw', ms: SW(f), to: 'item_elytra' });   // 走りながら、ウィングスーツを持っておく
      R.st = 'run'; R.ts = t; return;
    }
    if (R.st === 'run') {
      if (f.onGround && dropAt(f, nx, nz, tg.y)) { end(false); return; }
      f.mv.x = nx; f.mv.z = nz; f.mv.dash = true; turn(f, yawT, 0.15, dt);
      if (!bz && f.onGround && t - R.ts > 220) { jump(f, true); R.st = 'deploy'; R.ts = t; } else if (t - R.ts > 2500) end(false);
      return;
    }
    if (R.st === 'deploy') {   // ジャンプの上の方で、ウィングスーツを開く
      f.mv.x = nx; f.mv.z = nz; f.mv.dash = true; turn(f, yawT, 0.35, dt);
      if (!f.onGround && f.vy < 7 && !bz) { useIt(f, 'elytra'); R.st = 'open'; R.ts = t; } else if (f.onGround && t - R.ts > 600) end(false);
      return;
    }
    if (R.st === 'open') {   // 開いたら、花火で上へ
      turn(f, yawT, 0.55, dt);
      if (bz) return;
      if (f.isGliding) { useIt(f, 'firework'); R.fw = 1; R.st = 'climb'; R.ts = t; } else if (f.onGround || t - R.ts > 1200) end(false);
      return;
    }
    if (R.st === 'climb') {   // 相手のまわりを回りながら、上 20m くらいへ（新しいウィングスーツは急には曲がれないので、真上ではなく、斜め上から急降下する。15m 以上落ちてから叩くと、いちばん強いスマッシュ）
      const side = R.side || (R.side = Math.random() < 0.5 ? 1 : -1), high = above >= 19 && d >= 16 && d <= 48;
      const yc = high ? yawT : yawT + side * (Math.PI / 2 - clamp((d - 30) / 20, -1, 1) * 0.9);   // 高さが足りた → 相手の方へ／まだ → 遠ければ内へ、近ければ外へ回る
      turn(f, yc, clamp(Math.atan2(tg.y + 24 - (f.y - 1.7), 30), -0.3, 0.8), dt);
      if (bz) return;
      if (!f.isGliding) { end(false); return; }
      if (high && f.gl && Math.abs(wrapA(f.gl.fy - yawT)) < 0.45) { R.st = 'aim'; R.ts = t; return; }   // 体（進む向き）が相手を向いた
      if (f.gl) { R.spin = (R.spin || 0) + Math.abs(wrapA(f.gl.fy - (R.lfy == null ? f.gl.fy : R.lfy))); R.lfy = f.gl.fy; }
      if (R.spin > 4.2) { if (above >= 12 && d <= 50) { R.st = 'aim'; R.ts = t; } else end(false); return; }   // 回りすぎ（3/4周）：その高さから行く／やめて降りる
      if (boostLeft <= 0 && above < 19) {
        if (R.fw < 3 && (f.items.firework || 0) > 1) { useIt(f, 'firework'); R.fw++; }
        else if (above >= 10 && d <= 48) { R.st = 'aim'; R.ts = t; } else end(false);
      }
      if (t - R.ts > 9000) end(false);
      return;
    }
    if (R.st === 'aim') {   // 下にいる相手を見る。体（進む向き）が相手を向いたら急降下 → メイスに持ちかえ
      const pT = Math.atan2(tg.oy + 0.5 - f.y, d);
      turn(f, yawT, pT, dt);
      if (bz) return;
      if (!f.isGliding && f.onGround) { end(false); return; }
      const lined = f.gl && Math.abs(wrapA(f.gl.fy - yawT)) < 0.3 && Math.abs(f.gl.fp - pT) < 0.35;
      if (lined || t - R.ts > 2200) {
        if (f.isGliding && f.gl && f.gl.v < 22 && boostLeft < 900 && (f.items.firework || 0) > 0) useIt(f, 'firework');   // 遅い時だけ花火（速すぎると、ねらいがずれる）
        if (R.mace && f.cur !== R.mace) { if (f.bar.indexOf(R.mace) < 0) f.q.push({ k: 'inv', ms: INV(f), want: [R.mace] }); f.q.push({ k: 'sw', ms: SW(f), to: R.mace }); }
        R.st = 'dive'; R.ts = t; R.ld = 1e9;
      }
      return;
    }
    if (R.st === 'dive') {   // 相手めがけて落ちながら、着く寸前に叩く（高い所から落ちた分だけ強い）
      {
        const low0 = (f.y - 1.7) - f.gy, T0 = low0 / Math.max(1, -(f.gv ? f.gv.vy : f.vy)), pA = Math.atan2(tg.oy + 0.5 - f.y, d);
        turn(f, yawT, T0 < 0.4 ? Math.max(pA, -0.84) : pA, dt);   // 地面の直前は、急すぎない角度に（急な角度・速いまま着くとケガ）
      }
      f.mv.x = nx; f.mv.z = nz; f.mv.dash = true;
      const w = WW(f, f.cur), dist = Math.hypot(tg.x - f.x, tg.oy - f.y, tg.z - f.z);
      if (w && w.isMace && canFire(f, t) && dist <= meleeR(w) && facing(f, tg, w)) {
        const fall = f.peak - f.y, low = (f.y - 1.7) - f.gy;
        if (fall >= 15 || dist > R.ld || low < 1.6) { swing(f, t, w); end(true); return; }
      }
      if (f.isGliding) {   // よけられた・通りすぎた → 急降下をやめて、なめらかな角度で着地する
        if (dist > R.ld + 0.25 && dist > (w && w.isMace ? meleeR(w) : 3)) { end(false); return; }
      }
      R.ld = dist;
      if (f.onGround) end(false);
    }
  }
  function domFake(f, t, dt) {   // ★ver.67：🌀 領域の中のルール（人と同じ）：無重力・時が止まる・岩にのる・あわに入る・赤いマスをよける・こおらないように動く
    f.dw = null; f.dh = false; f.dk = 1; domTick(t); const foot = f.y - (f.crouching ? 1.1 : 1.7), q = domIn(f.x, foot, f.z, t); if (!q || f.isGliding || f.isParachuting) return;
    const s = (t - q.t1) / 1000, A = f.ai, sd = f.dsd || (f.dsd = Math.random() * 6.3), go = (x, z, near) => { const dx = x - f.x, dz = z - f.z, d = Math.hypot(dx, dz); if (d < (near || 0.4)) { f.mv.x = f.mv.z = 0; } else { f.mv.x = dx / d; f.mv.z = dz / d; } f.mv.dash = false; return d; };
    if (q.k === 'hana') { f.health = Math.min(100, f.health + 5 * dt); return; }
    if (q.k === 'hoshi' || q.k === 'umi') {
      f.dk = q.k === 'umi' ? 0.6 : 0.62; const h = foot - q.y; let w = 2.1 * Math.sin(t / 1150 + sd) + (h < 1 ? 1.6 : h > 8 ? -2.2 : 0);
      if (q.k === 'umi') { const k = Math.min(q.bb.length - 1, Math.floor(s / 4.3)), u = s - k * 4.3; if (f.dq !== q) { f.dq = q; f.dbr = 1; } let b = null, bd = 1e9; for (const o of q.bb[k]) { const d = Math.hypot(o.x - f.x, o.z - f.z); if (d < bd) { bd = d; b = o; } } const iB = u > 0.5 && u < 4.1 && bd < 2.6 && h < 3.6; f.dbr = clamp(f.dbr + (iB ? dt * 1.6 : -dt / 5), 0, 1); if (f.dbr < (f.pro ? 0.7 : 0.5) || (iB && f.dbr < 0.97)) { f.dgo = true; } else if (f.dbr >= 0.97) f.dgo = false; if (f.dgo && b) { go(b.x, b.z, 1.2); w = clamp((1 - h) * 1.6, -3, 3); } w -= 0.4; }
      if (f.onGround && w > 0.5) { f.onGround = false; f.vy = 2.6; f.y += 0.05; } if (!f.onGround) f.dw = w; A.jumpReq = A.wantJump = false; return;
    }
    if (q.k === 'toki') {
      const c = domClock(s); if (c.on) { f.stunUntil = Math.max(f.stunUntil, t + 70); f.vx = f.vz = f.mx2 = f.mz2 = 0; if (!f.onGround) { f.dw = 0; f.dh = true; } return; }
      if (f.onGround && s > 0.8) { const dx = f.x - q.x, dz = f.z - q.z, r = Math.hypot(dx, dz), a = Math.atan2(dx, -dz), T2 = Math.PI * 2; [[q.a0 + q.dir * T2 * c.r / 4.6, q.dir, T2 / 4.6, 0.92], [q.a1 - q.dir * T2 * c.r / 8, -q.dir, T2 / 8, 0.6]].forEach((H, i) => { const e = wrapA(a - H[0]) * H[1] / H[2]; if (r > 1.5 && r < DOM_R * H[3] && e > 0.05 && e < 0.26 && t > (f.djn || 0)) { f.djn = t + 700; if (Math.random() < (f.pro ? 0.86 : 0.5)) { f.crouching = false; jump(f, false); } } }); } return;
    }
    if (q.k === 'yoen') {
      let b = null, bd = 1e9; for (const o of q.rk) { const d = Math.max(Math.abs(o.x - f.x), Math.abs(o.z - f.z)) - o.w; if (d < bd) { bd = d; b = o; } } if (!b) return; const on = bd < 0.1 && foot > b.y - 0.3;
      if (on) { const ox = f.x + f.mv.x * 0.5 - b.x, oz = f.z + f.mv.z * 0.5 - b.z; if (Math.abs(ox) > b.w - 0.35 || Math.abs(oz) > b.w - 0.35) go(b.x, b.z, b.w * 0.55); f.mv.dash = false; A.jumpReq = A.wantJump = false; } else { go(b.x, b.z, 0.3); if (f.onGround && (bd < 3.4 || foot - q.y < 0.5)) { f.crouching = false; jump(f, false); } } return;
    }
    if (q.k === 'masu') {
      const o = q.st.find((v) => s >= v.a + (f.pro ? 0.24 : 0.42) && s < v.b); if (!o || Math.abs(Math.sin((sd + o.a) * 78.233) * 43758.5453) % 1 < (f.pro ? 0.12 : 0.4)) return; const C = 5.2, i = Math.floor((f.x - q.x) / C + 0.5), j = Math.floor((f.z - q.z) / C + 0.5), bad = (a, b) => domDanger(o, a, b);
      if (!bad(i, j)) { const nx = f.x + f.mv.x * 1.2 - q.x, nz = f.z + f.mv.z * 1.2 - q.z; if (bad(Math.floor(nx / C + 0.5), Math.floor(nz / C + 0.5))) { f.mv.x = f.mv.z = 0; f.mv.dash = false; } return; }
      let g = null, gd = 1e9; for (let a = i - 2; a <= i + 2; a++) for (let b = j - 2; b <= j + 2; b++) { if (Math.hypot(a, b) * C > DOM_R - 1 || bad(a, b)) continue; const x = clamp(f.x, q.x + a * C - 1.7, q.x + a * C + 1.7), z = clamp(f.z, q.z + b * C - 1.7, q.z + b * C + 1.7), d = Math.hypot(x - f.x, z - f.z); if (d < gd) { gd = d; g = { x: x, z: z }; } } if (g) { go(g.x, g.z, 0.2); if (f.pro && gd > 4) f.mv.dash = true; } return;
    }
    if (q.k === 'kori' && Math.hypot(f.mv.x, f.mv.z) < 0.35) { const a = t / 1300 + sd; f.mv.x = Math.cos(a) * 0.8; f.mv.z = Math.sin(a) * 0.8; }
  }
  function step(f, t, dt) {
    if (f.cr) { carried(f, t, dt); f.lastYaw = f.yaw; return; }   // ★ver.61：🧤 頭の上に乗せられている
    if (f.pl) { pulled(f, t, dt); f.lastYaw = f.yaw; return; }   // ★ver.66：⛓️ 鎖で引かれている
    if (f.thr) { thrown(f, t, dt); f.lastYaw = f.yaw; f.recoil = 0; if (f.gl && !f.isGliding) f.gl.bank *= Math.exp(-dt * 6); return; }   // ★ver.61：🤾 投げられて飛んでいる
    qTick(f, t);
    if (t >= f.ai.next) { f.ai.next = t + (f.pro ? rnd(70, 130) : rnd(180, 320)); decide(f, t); }
    control(f, t, dt);
    if (DOMS.length) domFake(f, t, dt); else if (f.dk) { f.dk = 0; f.dw = null; f.dh = false; }   // ★ver.67
    body(f, dt, t);
    if (DOMS.length) domKeep(f.pid, f, t);
    if (f.reload && t >= f.reload.until) { const w = WW(f, f.reload.w); if (w) f.ammo[f.reload.w] = w.magSize || 1; f.reload = null; }
    f.recoil *= Math.pow(0.85, dt * 60);
    f.lastYaw = f.yaw;
    if (f.gl && !f.isGliding) f.gl.bank += (0 - f.gl.bank) * (1 - Math.exp(-dt * 6));   // ウィングスーツの傾きは、しまうと戻る
  }

  // ---------- 1秒に20回：みんなの頭と体を動かす ----------
  let lastTick = Date.now();
  setInterval(() => {
    const now = Date.now(), dt = clamp((now - lastTick) / 1000, 0.01, 0.1); lastTick = now;
    if (!F.size) { BUL.length = 0; KP.length = 0; KM.length = 0; return; }
    if (!MAP.ready) return;   // 地図がまだ無い（Owner の画面から届くまで、その場に立つ）
    buildTargets();
    for (const f of F.values()) {
      if (!(f.health > 0)) continue;
      try { step(f, now, dt); } catch (e) { if (f.err++ < 3) console.error('[偽物] ' + f.name + ':', e && e.message); }
    }
    bullets(now, dt);
    kStep(now, dt);
  }, 50);
  setInterval(() => {   // 1秒ごと：倒されてから3.5秒で退出（本物が抜けた時と同じ playerLeft）。出した Owner が抜けて1時間たったものも
    const now = Date.now(), owners = new Set();
    for (const sid in players) { const p = players[sid]; if (p && p.owner) owners.add(String(p.id)); }
    for (const f of [...F.values()]) {
      if (owners.has(f.did)) f.left = 0; else if (!f.left) f.left = now;
      if ((f.deadAt && now - f.deadAt > 3500) || (f.left && now - f.left > 3600000)) drop(f);
    }
    for (const [k, v] of LH) if (now - v.at > 20000) LH.delete(k);
    while (HEARD.length && now - HEARD[0].t > 8000) HEARD.shift();
    if (MAP.up && now - MAP.up.at > 60000) MAP.up = null;   // 地図の受け取りが止まった
  }, 1000);

  // ---------- 受け取る物をきれいにする ----------
  function cleanW(o) {
    if (!o || typeof o !== 'object') return null;
    const b = (k) => o[k] === true, n = (k, lo, hi, d) => { const v = Number(o[k]); return Number.isFinite(v) ? clamp(v, lo, hi) : d; };
    return { name: String(o.name || '').replace(/[\u0000-\u001f<>]/g, '').slice(0, 30), fireMode: ['auto', 'semi', 'charge'].indexOf(o.fireMode) >= 0 ? o.fireMode : 'semi',
      fireRateMs: n('fireRateMs', 30, 5000, 300), damage: n('damage', 0, 999, 0), magSize: Math.round(n('magSize', 0, 500, 0)), reloadMs: n('reloadMs', 0, 20000, 0),
      bulletSpeed: n('bulletSpeed', 0, 3000, 0), pelletCount: Math.round(n('pelletCount', 0, 30, 0)), spreadAngle: n('spreadAngle', 0, 1, 0), recoil: n('recoil', 0, 1, 0),
      meleeRange: n('meleeRange', 0, 12, 0), meleeAim: n('meleeAim', -1, 1, 0), stunMs: n('stunMs', 0, 6000, 0), kk: [o.fx24, o.fx31, o.fx41].find((k) => KINDS.indexOf(k) >= 0) || '',
      isMelee: b('isMelee'), isMace: b('isMace'), hasWindBurst: b('hasWindBurst'), infiniteAmmo: b('infiniteAmmo'), noReload: b('noReload'), isRocket: b('isRocket'), isThrowable: b('isThrowable'), hasScope: b('hasScope'), slowWhileFiring: b('slowWhileFiring'), isItem: b('isItem') };
  }
  function cleanI(o) {
    if (!o || typeof o !== 'object') return null;
    const n = (k, lo, hi) => { const v = Number(o[k]); return Number.isFinite(v) ? clamp(v, lo, hi) : 0; };
    return { heal: n('heal', 0, 100), shield: n('shield', 0, 100), special: ['elytra', 'firework', 'parachute'].indexOf(o.special) >= 0 ? o.special : '', speedBoostMs: n('speedBoostMs', 0, 20000), speedMult: n('speedMult', 0, 3) || 1.3 };
  }
  const ID_RE = /^[A-Za-z0-9_]{1,30}$/;
  function newPid() {   // socket.io の接続IDと同じ形（20文字）
    const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
    for (;;) { let s = ''; for (let i = 0; i < 20; i++) s += A[Math.random() * 64 | 0]; if (!players[s] && !F.has(s)) return s; }
  }
  const ownerOf = (sid) => { const p = players[sid]; return p && p.owner ? String(p.id || '') : ''; };
  function proxy(f) { return { x: f.x, y: originOf(f), z: f.z, health: f.health, velX: f.vx + f.mx2, velZ: f.vz + f.mz2 }; }
  let btAt = 0, btList = [];

  function fkWlOf(f, w) {   // ★ver.68：⭐ 武器の段。人と同じくらいの割合で（始まったばかりの時は、だれも高くない）
    if (!msOk(w)) return 0; const L = f.wls || (f.wls = {}); if (L[w] === undefined) L[w] = Math.random(); const day = Math.max(0, (Date.now() - (UID.since || Date.now())) / 86400000), g = 1 - Math.exp(-day / (f.pro ? 5 : 11)), r = L[w] / Math.max(0.0001, g);
    return r < 0.02 ? 5 : r < 0.05 ? 4 : r < 0.12 ? 3 : r < 0.26 ? 2 : r < 0.5 ? 1 : 0;
  }
  function fkWl(f) { return fkWlOf(f, held(f)); }
  function fkAc(f) {   // ★ver.68：🤸 走っていてしゃがんだ時に、ときどきすべる（見た目だけ）
    const t = Date.now(), run = f.onGround && Math.hypot(f.vx || 0, f.vz || 0) + Math.hypot(f.mx2 || 0, f.mz2 || 0) > 6.5 || !!(f.mv && f.mv.dash);
    if (f.crouching && !f.acC && run && t - (f.acAt || 0) > 5000 && Math.random() < 0.3) { f.acAt = t; f.acN = ((f.acN | 0) + 1) & 3; f.acV = 1 + 64 * f.acN; } f.acC = f.crouching;
    if (f.acV && (t - f.acAt > 620 || !f.onGround || !(f.health > 0))) f.acV = 0; return f.acV | 0;
  }
  function fkAd(f) {   // ★ver.61：ズームしてかまえているか（本物と同じように、遠くの相手を銃でねらっている時だけ）
    const w = WW(f, f.cur); if (!w || !(f.health > 0) || w.isMelee || w.isThrowable || w.isItem || w.fireMode === 'charge' || kindOf(w, f.cur) || Date.now() - f.lastShot > 900 || f.isGliding || f.cr) return 0;
    const tg = f.ai.tgt ? TGM.get(f.ai.tgt) : null, d = tg ? Math.hypot(tg.x - f.x, tg.z - f.z) : 0; return d > (w.hasScope ? 12 : f.pro ? 22 : 34) ? 1 : 0;
  }
  // ---------- 🧤 ★ver.61：キャリーグローブ（つかまれる・投げられる。本物のプレイヤーと同じ動き） ----------
  function carried(f, t, dt) {   // だれかの頭の上に乗せられている
    const c = f.cr, q = players[c.a]; if (!q || !(q.health > 0)) { f.cr = null; return; }
    f.x = q.x; f.z = q.z; f.y = q.y + (q.isGliding ? 0.95 : q.crouching ? 0.92 : CR_HEAD) + 0.85; f.vx = f.vz = f.vy = f.mx2 = f.mz2 = 0; f.onGround = false; f.isGliding = false; f.isParachuting = false; f.crouching = false; f.peak = f.y; f.peakTower = false; f.air = null; f.q.length = 0; f.mv.x = f.mv.z = 0; f.mv.dash = false;
    if (c.ty === undefined || t > c.ta) { c.ta = t + rnd(180, 620); c.ty = f.yaw + rnd(-1.5, 1.5); c.tp = rnd(-0.7, 0.4); }
    f.yaw = wrapA(f.yaw + clamp(wrapA(c.ty - f.yaw), -5 * dt, 5 * dt)); f.pitch += clamp(c.tp - f.pitch, -3 * dt, 3 * dt);
    if (t < c.lk) return; if (!c.off) c.off = t + (f.pro ? rnd(140, 420) : rnd(300, 1100)); else if (t >= c.off) crOff(f.pid);
  }
  function pulled(f, t, dt) {   // ★ver.66：天の鎖（ゲームの fx98 と同じ動き）
    const P = f.pl, x = P.x - f.x, z = P.z - f.z, h = Math.hypot(x, z); if (t > P.until || !(f.health > 0) || (P.soft && h < 2.3)) { f.pl = null; f.mx2 = f.mz2 = 0; f.vx = f.vz = 0; if (P.soft) f.vy = clamp(f.vy, 0, 3.5); return; }
    if (P.soft) { const s = clamp(h / 0.26, 13, 44); f.mv.x = f.mv.z = 0; f.mv.dash = false; f.vx = f.vz = 0; f.mx2 = x / h * s; f.mz2 = z / h * s; f.vy = clamp((P.y - f.y) / 0.3 + 2.6, -22, 22); f.onGround = false; f.peak = f.y; body(f, dt, t); return; }
    const over = h > 2 && t - P.t0 < 850, sp = Math.min(46, h / 0.26);
    f.mv.x = f.mv.z = 0; f.mv.dash = false; f.vx = f.vz = 0; f.mx2 = h > 0.3 ? x / h * sp : 0; f.mz2 = h > 0.3 ? z / h * sp : 0; f.vy = over ? Math.max(f.vy, 3) : -46; f.onGround = false; f.peak = f.y; body(f, dt, t); f.peak = f.y;
    if (f.onGround && !over && t - P.t0 > 200) { f.pl = null; f.mx2 = f.mz2 = 0; }
  }
  function thrown(f, t, dt) {   // 投げられて飛んでいる（ゲームの fx93 と同じ計算）
    const h = f.thr, hs = Math.hypot(h.hx, h.hz), n = Math.max(1, Math.ceil(hs * dt / 0.45)), k = dt / n; f.mv.x = f.mv.z = 0; f.mv.dash = false;
    const plain = !f.isGliding && !f.isParachuting && !h.free;
    if (!plain) { if (f.isGliding) { const lo = (f.y - 1.7) - groundAt(f.x, f.y + 0.5, f.z); f.pitch += clamp((lo < 7 ? -0.12 : -0.3) - f.pitch, -2 * dt, 2 * dt); f.yaw = wrapA(f.yaw + clamp(wrapA((f.gl ? f.gl.fy : f.yaw) - f.yaw), -2 * dt, 2 * dt)); } body(f, dt, t); }
    else for (let i = 0; i < n; i++) {
      f.mx2 = h.hx; f.mz2 = h.hz; f.vx = f.vz = 0; const x0 = f.x, z0 = f.z; body(f, k, t); if (f.onGround || !(f.health > 0)) break;
      if (hs * k > 0.04 && Math.hypot(f.x - x0, f.z - z0) < hs * k * 0.4) { h.hx = h.hz = 0; f.mx2 = f.mz2 = 0; break; }
      const q = Math.exp(-0.1 * k); h.hx *= q; h.hz *= q; f.mx2 = h.hx; f.mz2 = h.hz;
    }
    const age = t - h.at; if (!(f.health > 0) || (f.onGround && age > 120) || age > 40000) { f.thr = null; return; }
    if (!h.apex && age > 250 && f.vy <= 0.5) {
      h.apex = true;
      if ((h.m & 2) && !f.isGliding && !f.isParachuting && (f.y - 1.7) - groundAt(f.x, f.y + 0.5, f.z) > 3.3) { f.vx = h.hx; f.vz = h.hz; f.mx2 = f.mz2 = 0; f.isGliding = true; f.gl = null; glOpen(f); f.vx = f.vz = 0; h.free = true; h.wing = t; h.wv = clamp(24 + h.v0 * 0.9, 36, 80); f.pitch = clamp(f.pitch, -0.3, 0.2); }
    }
    if (h.wing && f.isGliding && f.gl) {
      h.wv *= Math.exp(-0.17 * dt); const ex = h.wv - 46;
      if (h.wv > f.gl.v) { f.gl.v = Math.min(46, h.wv); if (ex > 0.2) { const c = Math.cos(f.gl.the), nx = f.x - Math.sin(f.gl.fy) * ex * c * dt, nz = f.z - Math.cos(f.gl.fy) * ex * c * dt, r = resolveMove(f.x, f.z, nx, nz, f.y - 1.7, f.y + 0.2); if (Math.abs(r.x - nx) + Math.abs(r.z - nz) < 0.01) { f.x = nx; f.z = nz; f.y += Math.sin(f.gl.the) * ex * dt; } else h.wv = 40; } }
    }
    if ((h.m & 1) && !f.isParachuting && f.vy < -3 && (f.isGliding ? (h.wing && t - h.wing > 1500) : f.peak - f.y > 4)) {
      const g = groundAt(f.x, f.y + 0.5, f.z); if (f.y - 1.7 - g <= 15 + Math.abs(f.vy) * dt) { if (f.isGliding && f.gl) { h.hx = -Math.sin(f.gl.fy) * f.gl.v; h.hz = -Math.cos(f.gl.fy) * f.gl.v; } f.isGliding = false; f.isParachuting = true; h.free = true; f.vy = Math.max(f.vy, -6); f.mx2 = h.hx * 0.3; f.mz2 = h.hz * 0.3; }
    }
  }
  return {
    carry(pid, a, lk) { const f = F.get(String(pid || '')); if (!f) return; const t = Date.now(); f.cr = { a: a, lk: lk }; f.thr = null; f.air = null; f.q.length = 0; f.reload = null; f.isGliding = false; f.isParachuting = false; if (lk > t) f.stunUntil = Math.max(f.stunUntil, lk); f.ai.hint = a; f.lastBy = a; carried(f, t, 0.001); },
    uncarry(pid, o) {   // 下ろす・投げる・飛び降りる・はなれる
      const f = F.get(String(pid || '')); if (!f || !(f.health > 0)) return; const t = Date.now(); f.cr = null; f.peak = f.y; f.peakTower = false; f.onGround = false;
      if (o.lk > t) f.stunUntil = Math.max(f.stunUntil, o.lk); else f.stunUntil = Math.min(f.stunUntil, t);
      if (o.op === 'down') { f.x = o.x; f.z = o.z; f.y = o.y - 0.85 + 1.7; f.vy = 0; f.peak = f.y; }
      else if (o.op === 'throw') { f.vy = o.vy; f.vx = f.vz = 0; f.mx2 = o.vx; f.mz2 = o.vz; f.thr = { hx: o.vx, hz: o.vz, m: o.m, v0: Math.hypot(o.vx, o.vy, o.vz), at: t, apex: false, free: false, wing: 0, wv: 0 }; f.lastHitBy = { sid: o.by, name: o.name, w: 'item_fx93_grab', at: t }; f.lastBy = o.by; }
      else if (o.op === 'off') { f.vy = 7.5; f.mx2 = -Math.sin(f.yaw) * 5; f.mz2 = -Math.cos(f.yaw) * 5; }
    },
    pub(out) {   // 本物のプレイヤーと同じ項目・同じ順番
      for (const f of F.values()) out[f.pid] = { name: f.name, x: round2(f.x), y: round2(originOf(f)), z: round2(f.z), yaw: round3(f.yaw), pitch: round3(f.pitch), weaponId: held(f), health: round2(Math.max(0, f.health)), armor: f.armor, costume: '', bcol: fkBcol(f), crouching: f.crouching, pr: 0, ad: fkAd(f), isGliding: f.isGliding, isParachuting: !!f.isParachuting, roll: f.isGliding && f.gl && Math.abs(f.gl.bank) > 0.002 ? round2(clamp(f.gl.bank * G39.BODY, -1.5708, 1.5708)) : 0, hs: 0, ac: fkAc(f), wl: fkWl(f) };
    },
    count: () => F.size,
    at: () => lastTick, has: (pid) => F.has(String(pid || '')),
    isPro: (pid) => { const f = F.get(String(pid || '')); return !!(f && f.pro); },   // ★ver.51
    target: (pid) => { const f = F.get(String(pid || '')); return f ? proxy(f) : null; },
    proxy: (pid) => { const f = F.get(String(pid || '')); return f && f.health > 0 ? proxy(f) : null; },
    hitBy(pid, payload, bySid, byName, w) {   // 本物のプレイヤーの攻撃が当たった（hitPlayer から）
      const f = F.get(pid); if (!f) return;
      hurt(f, payload.damage, { by: bySid, byName: byName, w: w, mk: payload.mk, pierce: !!payload.pierce, kbX: payload.kbX, kbZ: payload.kbZ, kbForce: payload.kbForce, kbVertical: payload.kbVertical, stunMs: payload.stunMs, slowMs: payload.slowMs, shieldMul: payload.shieldMul });
    },
    airHit(pid, a) {   // ★ver.66：🎯 対空の武器（1＝翼がこわれる 2＝鎖 3＝重力 4＝風 5＝近接の技で引きよせ）
      const f = F.get(String(pid || '')); if (!f || !(f.health > 0) || f.cr) return; const t = Date.now(), ty = a[0] | 0, was = f.isGliding;
      if (ty !== 5) f.ngU = Math.max(f.ngU || 0, t + a[4]); f.thr = null; f.air = null; if (was) { f.isGliding = false; f.gl = null; f.peak = f.y; } if (ty !== 1) f.isParachuting = false;
      if (ty === 1) { if (was) { f.vy = Math.min(f.vy, clamp(a[2], -12, 0)); f.onGround = false; } }
      else if (ty === 2) f.pl = { x: a[1], y: a[2], z: a[3], t0: t, until: t + 2500 };
      else if (ty === 5) f.pl = { x: a[1], y: a[2], z: a[3], t0: t, until: t + 950, soft: true };
      else if (ty === 3) f.prU = t + Math.min(a[4], 1200);
      else { f.mx2 = a[1]; f.mz2 = a[3]; f.vx = f.vz = 0; f.vy = clamp(a[2], -20, 10); f.onGround = false; f.kbU = t + 500; }
    },
    yank(pid, vx, vy, vz) {   // ★ver.58：釣り竿で引っぱられた
      const f = F.get(String(pid || '')); if (!f || !(f.health > 0)) return false;
      if (f.isGliding && f.gl) { kick(f, vx, vz, vy); return true; }
      f.mx2 = vx; f.mz2 = vz; f.vy = Math.max(f.vy, vy); f.onGround = false; return true;
    },
    botHit(pid, dmg, bot) { const f = F.get(pid); if (f) hurt(f, dmg, { byName: bot && bot.boss ? BOSS_NAME : '🤖 Bot', hint: bot ? 'bot:' + bot.id : '' }); },   // Bot の弾が当たった
    botTargets() {   // Bot がねらえる偽物（0.1秒ごとに作り直す）
      const now = Date.now(); if (now - btAt < 100) return btList;
      btAt = now; btList = []; for (const f of F.values()) if (f.health > 0) btList.push([f.pid, proxy(f)]);
      return btList;
    },
    killer(vsid, claimed) { const v = LH.get(vsid); if (!v || !claimed || String(claimed) !== v.pid || Date.now() - v.at > 15000) return null; LH.delete(vsid); return v; },
    scored(pid) { const f = F.get(String(pid || '')); if (f) onScore(f, 'p'); },   // 偽物が本物のプレイヤーを倒した
    hill(x, z) { return MAP.ready ? hillH(x, z) : null; },   // ★ver.67
    heard(d) { if (d && Number.isFinite(+d.originX) && Number.isFinite(+d.originZ)) heardAt(+d.originX, +d.originY || 0, +d.originZ); },
    byName(n) {   // 名前で（/tell・決闘）。本物のプレイヤーが見つからなかった時だけ使う
      n = String(n || '').trim().toLowerCase(); if (!n) return null;
      for (const f of F.values()) if (f.name.toLowerCase() === n) return { pid: f.pid, name: f.name, health: f.health };
      return null;
    },
    kick(pid) { const f = F.get(String(pid || '')); if (f) drop(f); return !!f; },   // ★ver.85
    person(pid) { const f = F.get(String(pid || '')); return f ? { name: f.name, health: f.health } : null; },   // トレードの申し込み先（返事はしない）
    tell(pid, fromName, text) {   // 偽物への /tell：出した Owner にだけ見せる（送った人には、ふつうに届いたように見える）
      const f = F.get(String(pid || '')); if (!f) return;
      for (const sid in players) { const p = players[sid]; if (p && p.owner && String(p.id) === f.did) io.to(sid).emit('whisperRecv', { from: String(fromName || '') + ' → ' + f.name, text: text }); }
    },
    bind(socket, on) {
      on('fkAdd', (d) => {   // 偽物を出す（Owner だけ）
        const did = ownerOf(socket.id); if (!did || !d || typeof d !== 'object') return;
        const say = (text) => socket.emit('fkEv', { t: 'msg', text: text });
        if (!d.W || typeof d.W !== 'object') { say('⚠️ fx77 を v5 にしてください（今の fx77 は古いので、偽物を出せません）'); return; }
        let mine = 0; for (const f of F.values()) if (f.did === did) mine++;
        if (mine >= 12) { say('⚠️ 偽物は 1人の Owner につき 12人まで'); return; }
        if (F.size >= 40) { say('⚠️ 偽物は、サーバー全体で 40人まで'); return; }
        const W = {}, IT = {};
        for (const k of Object.keys(d.W).slice(0, 80)) { if (!ID_RE.test(k)) continue; const c = cleanW(d.W[k]); if (c) W[k] = c; }
        if (d.IT && typeof d.IT === 'object') for (const k of Object.keys(d.IT).slice(0, 20)) { if (!ID_RE.test(k)) continue; const c = cleanI(d.IT[k]); if (c) IT[k] = c; }
        const ws = (Array.isArray(d.ws) ? d.ws : []).map(String).filter((x) => ID_RE.test(x) && W[x]).slice(0, 20);
        const pin = (Array.isArray(d.pin) ? d.pin : []).map(String).filter((x) => ws.indexOf(x) >= 0).slice(0, 6);
        const lv = Math.max(0, Math.min(5, Math.floor(Number(d.lv) || 0))), a = Math.min(4, lv);
        const name = String(d.name || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 20) || 'Player';
        const lim = WORLD_HALF - 1, x = clamp(N(+d.x, 0), -lim, lim), z = clamp(N(+d.z, 0), -lim, lim), oy = clamp(N(+d.y, 1), -50, 800);
        const f = makeFake({ pid: newPid(), did: did, name: name, lv: lv, armor: [a, a, a, a].join(','), move: !!d.mv, pro: !!d.pro, W: W, IT: IT, bi: !!d.bi, ws: ws, pin: pin, x: x, z: z, eye: oy - 0.85 + 1.7, yaw: N(+d.yaw, 0) });
        F.set(f.pid, f);
        if (!MAP.ready) socket.emit('fkEv', { t: 'mapNeed' });   // 地図がまだ無い → この Owner の画面から送ってもらう
      });
      on('fkMap', (d) => {   // 地図を受け取る（何回かに分けて届く）
        if (!ownerOf(socket.id) || !d || typeof d !== 'object') return;
        const n = Math.floor(N(+d.n, 0)), i = Math.floor(N(+d.i, -1)), u = String(d.u || '').slice(0, 24);
        if (n < 1 || n > 120 || i < 0 || i >= n || !u) return;
        if (!MAP.up || MAP.up.u !== u) MAP.up = { u: u, n: n, seen: new Set(), g: [], w: [], h: [], sink: 0.08, c: null, at: Date.now() };
        const U = MAP.up; if (U.n !== n || U.seen.has(i)) return;
        U.seen.add(i); U.at = Date.now();
        if (Array.isArray(d.g)) for (const a of d.g.slice(0, 4000)) U.g.push(a);
        if (Array.isArray(d.w)) for (const a of d.w.slice(0, 4000)) U.w.push(a);
        if (Array.isArray(d.h)) for (const a of d.h.slice(0, 600)) U.h.push(a);
        if (typeof d.sink === 'number') U.sink = d.sink;
        if (d.c && typeof d.c === 'object') U.c = d.c;
        if (U.g.length > 80000 || U.w.length > 80000) { MAP.up = null; return; }
        if (U.seen.size < n) return;
        MAP.up = null;
        mapBuild(U.g, U.w, U.h, U.sink, U.c);
        console.log('[偽物] 地図を受け取りました：床 ' + MAP.g.length + '・壁 ' + MAP.w.length + '・丘 ' + MAP.hills.length);
        socket.emit('fkEv', { t: 'mapOk', g: MAP.g.length, w: MAP.w.length, h: MAP.hills.length });
      });
      on('fkDel', () => { const did = ownerOf(socket.id); if (!did) return; for (const f of [...F.values()]) if (f.did === did) drop(f); });
      on('fkList', () => {
        const did = ownerOf(socket.id); if (!did) return;
        const list = [];
        for (const f of F.values()) if (f.did === did) { const w = WW(f, f.cur); list.push({ n: f.name, hp: Math.max(0, Math.round(f.health)), sh: Math.round(f.shield), w: w ? (w.name || f.cur) : '', pro: f.pro ? 1 : 0, mv: f.move ? 1 : 0, lv: f.lv, left: f.left ? Math.round((Date.now() - f.left) / 60000) : -1 }); }
        socket.emit('fkEv', { t: 'list', list: list, map: MAP.ready ? 1 : 0 });
      });
    },
  };
})() : null;
if (FKM) globalThis.__FKM = FKM;
function publicBots() { return bots.filter(b => b.health > 0 && !b.dg && !b.as && !b.mn).map(b => { const o = { id: b.id, x: round2(b.x), y: round2(b.y), z: round2(b.z), weaponId: b.weaponId }; if (b.boss) { o.boss = 1; o.hp = Math.round(b.health); o.maxHp = b.maxHp; o.name = BOSS_NAME; } else if (b.q) { o.yw = round2(b.q.yaw); o.pt = round2(b.q.pitch); o.s = b.q.st; o.mw = b.q.kit[0]; } return o; }); }   // ★ver.70：yw・pt＝向き s＝1ねらい中 2入れかえ中 mw＝奪える銃
const BOT_COUNT = IS_MAIN ? 4 : WCFG.botCount;              //オンラインのbotの数
const BOT_BULLET_MUL = 1.7;      // ★クライアントの FX18_SPEED_ALL（全体の弾の速さの倍率）と同じ数字にしてください（見た目と当たる速さがそろいます）
// ★Botの武器（確率で決まります）。数字を変えると、強さ・出やすさを調整できます
//   w＝出やすさ（重み。合計に対する割合）／gap＝撃つ間隔(ms)／dmg＝1発のダメージ／n＝1回に何発ずつ撃つか／burstGap＝その連射の間隔(ms)
//   spread＝弾のばらつき／speed＝弾の速さ（クライアントの元の数字。上の BOT_BULLET_MUL をかけます）／range＝この距離(m)より遠くは撃たない
//   pellets＝ショットガンの粒の数（近いほど多く当たる）
//   強さの目安：1回に撃つ分の最大ダメージが 12〜15 ほど（昔のBotは 6 を 1.5 秒ごと）。ばらつき・動きで、実際に当たるのは、もっと少なめです
const BOT_GUNS = {
  pistol:   { w: 38, gap: 1500, dmg: 6,  n: 1, burstGap: 0,   spread: 0.05, speed: 55, range: 40 },
  smg:      { w: 20, gap: 2100, dmg: 3,  n: 4, burstGap: 90,  spread: 0.09, speed: 60, range: 28 },
  rifle:    { w: 16, gap: 2200, dmg: 4,  n: 3, burstGap: 110, spread: 0.07, speed: 65, range: 36 },
  shotgun:  { w: 12, gap: 2400, dmg: 3,  n: 1, burstGap: 0,   spread: 0.04, speed: 50, range: 16, pellets: 5 },
  revolver: { w: 9,  gap: 2300, dmg: 11, n: 1, burstGap: 0,   spread: 0.05, speed: 70, range: 36 },
  marksman: { w: 5,  gap: 2800, dmg: 12, n: 1, burstGap: 0,   spread: 0.02, speed: 80, range: 40 }
};
const BOT_GUN_IDS = Object.keys(BOT_GUNS);
function pickBotWeapon() {   // 重みに比べて、くじ引きで1つ決める
  let total = 0;
  for (const id of BOT_GUN_IDS) total += BOT_GUNS[id].w;
  let r = Math.random() * total;
  for (const id of BOT_GUN_IDS) { r -= BOT_GUNS[id].w; if (r < 0) return id; }
  return 'pistol';
}

const FX_STEAL_WINDOW_MS = 20 * 1000;   // 倒してから、この時間の間だけ「武器を奪った」と受け付ける
const FX_SHOT_MAX_PER_SEC = 60;         // 1人が1秒に送れる「撃った知らせ」の数（ミニガン・台座を何台か置いても足りる数）
const BOT_SLOW_MUL = 0.4;        // ★鈍足中のBotの動きの速さ（クライアントの FX18_SLOW_MUL と同じ）
const FX_SLOW_MAX_MS = 10000;    // 鈍足の長さの上限（ズル対策）
const FX_GOD_MAX_DAMAGE = 550;   // ゴッドライフル1発のダメージの上限（ふつうは34、頭で51、攻撃力アップの薬でも約100）
const FX_GOD_MIN_GAP_MS = 150;   // ゴッドライフルの「特別な効果（防具無視・鈍足）」が付く最短の間隔（連射のズル対策。ふつうは260ms以上あきます）
const FIELD_HALF = IS_MAIN ? 425 : WCFG.half;          // Botや箱が出てくる範囲（元のフィールドの半幅）
const WORLD_HALF = IS_MAIN ? 610 : WCFG.half + 8;          // 歩ける全体の半幅（⑫-A で外側に広げた分も入れた数字。FX13_EXTRA を変えたら「105＋その数字」にする）
const TOWER_SAFE_Y = 20;
const ONLINE_TOWER = { x: 0, z: 0 };
const SPAWN_Y = (!IS_MAIN && WCFG.spawnMode === 'sky') ? WCFG.spawnY : 100;              // 参加した直後の高さ（塔のてっぺん）
const NETHER_Y = 900;            // これより上にいる人は「ネザーにいる」
const PLACE_MAX_Y = 130;         // 銃台座・地雷を置ける高さの上限（塔のてっぺんは約92m）

// ---------- ブロック（クライアントの⑲）の決まり ----------
const FX_BLOCK_MAX_TOTAL = Infinity;   // ★ver.52：上限なし（前は 50000）。           // ★クライアントの FX19_MAX_PLACED と同じ数字にしてください（ブロックの合計の上限・みんなの分）
const FX_BLOCK_MAX_PER_PLAYER = Infinity;   // ★ver.52：上限なし（前は 1500）。      // 1人が同時に置いておける数
const FX_BLOCK_MAX_Y = 120;               // ★クライアントの FX19_MAX_Y と同じ数字に（置ける高さの上限）
const FX_BLOCK_HALF = WORLD_HALF - 2;     // 置ける範囲（マップの半幅 − 2。クライアントと同じ考え方）
const FX_BLOCK_REACH = 14;                // 置く・壊す時に、サーバーが知っているプレイヤーの位置からこの距離(m)まで（通信の遅れの余裕を含む。ふつうの遊び方は6m）
const FX_MAP_RESTORE_MS = 30 * 60 * 1000; // ★クライアントの FX19_RESTORE_MS と同じ数字に（壊した建物が元に戻るまでの時間）
const FX_TOWER_TOP_Y = SPAWN_Y - 2;       // 塔のてっぺんの高さ（この近くの高い所は、ブロックで囲めない）



// ---------- 小さな道具 ----------
function num(v, lo, hi, dflt) {   // 数字として正しければ lo〜hi に収めて返す。変な値は dflt
  v = Number(v);
  if (!Number.isFinite(v)) return dflt;
  return Math.max(lo, Math.min(hi, v));
}
function guard(name, fn) {   // 1つの通信でエラーが出ても、サーバー全体が止まらないようにする
  return function () {
    try { return fn.apply(this, arguments); } catch (e) { console.error('[エラー] ' + name + ':', e && e.message); }
  };
}

// ==========================================
// 🛡️ ★ver.18：ダメージの不正対策（ヒットの知らせを、サーバーが確かめる）
// ==========================================
const FX_HIT_SAFE_R = 10.5, FX_HIT_SAFE_Y = 88;   // 出現の塔（半径9・てっぺん約92m）の上からは、ダメージを出せない（クライアントの「塔を出るまで攻撃できない」と同じ）
const FX_HIT_ORBITAL_RE = /^(nuke[0-9]*|stab|railgun|godrifle|gm_star|gm_seal|gm_holy)$/;   // ★ver.52：とても強い魔導書も、別の入れ物で数える
const FX_FX84_RE = /^(gm_(fire|frost|thunder|heal|ward|gale|blink|mine|star|seal|holy)|item_(ore_[a-z]+|fk_coin|gm_[a-z]+_[1-5]|fx19_b_[a-z0-9_]{1,14}|fx87_(?!lk|ky)[a-z0-9_]{1,24}|fx88_(rod|tnt)|fx89_[a-z0-9_]{1,30}))$/;   // ★ver.53：fx84 の建築ブロック（item_fx19_b_〜）も通す   // ★ver.52：魔導書の魔法・鉱山のアイテム（台帳になくても通す）
const FX_GM_ULT_HIT_RE = /^gm_(star|seal|holy)$/;   // ★ver.52：とても強い魔導書（/grimoire で Owner と確かめた人だけ）
//   // 大きなダメージが出てよい武器（別の入れ物で数える）
const FX_ACTION_WINDOW_MS = 45000;   // 「撃った／振った」知らせから、この時間の間だけヒットを受け付ける（0 にすると、この確認をしない）
const FX_VIOLATION_KICK = 12;        // 10秒の間に、おかしな知らせがこの回数に届いた接続は、切る
const FX_TEMPBAN_MS = 10 * 60 * 1000;   // 切られた人が、また入れるようになるまで
const fxTempBan = new Map();         // ID → 入れるようになる時刻
function fxBucket(p, name, cap, perSec, cost) {   // 「使える量」がたまっていく入れ物。足りなければ false
  const now = Date.now();
  if (!p.rate) p.rate = {};
  const r = p.rate[name] || (p.rate[name] = { t: cap, at: now });
  r.t = Math.min(cap, r.t + (now - r.at) / 1000 * perSec); r.at = now;
  if (r.t < cost) return false;
  r.t -= cost;
  return true;
}
const FX_HIT_SAFE_TOP = 128;   // ★ver.51：これより上は、塔の真上でも安全地帯ではない（前は空の上までずっと安全だった）
function fxInSafeTower(p) { return Math.hypot(p.x - ONLINE_TOWER.x, p.z - ONLINE_TOWER.z) <= FX_HIT_SAFE_R && p.y >= FX_HIT_SAFE_Y && p.y <= FX_HIT_SAFE_TOP; }
function botTowerSafe(p) { return mnHere(p) || (Math.hypot(p.x - ONLINE_TOWER.x, p.z - ONLINE_TOWER.z) < 16 && p.y >= TOWER_SAFE_Y) || mineSafe(p); }   // ★ver.52：鉱山の中の人もねらわない   // ★ver.51：Bot がねらわないのは「出現の塔のまわりの高い所」だけ（前は高さ20m より上なら、どこでもねらわなかった）
function fxHasArmedTurret(sid) {   // ★銃を付けた台座を、いま置いている人か（台座の弾は、持ち主が何もしていなくても当たるため）
  for (const id in fxPlaced) { const o = fxPlaced[id]; if (o.ownerSid === sid && o.kind === 'turret' && o.gun) return true; }
  return false;
}
const fxKickAt = new Map(), FX_WHYNO = ['許可のない保護アイテム', 'ゲームにいない相手', '届かない距離への', '一瞬で何人にも', '撃っても振っても', 'ヒットの数', 'ダメージの合計', '届かない距離のBot'];   // ★ver.71：理由の番号（V1〜V8。画面には番号だけ出す。くわしくは「不正ログ」）
function fxCut(socket, p, why, no) {   // 自動で切る（★ver.71：1時間で1回目は、すぐ入り直せる。2回目からは10分待ち）
  const now = Date.now(), k71 = String(p.id), again = now - (fxKickAt.get(k71) || 0) < 3600000; fxKickAt.set(k71, now); if (fxKickAt.size > 500) fxKickAt.delete(fxKickAt.keys().next().value);
  console.warn('[不正？] 切断しました: ' + p.name);
  fxCheatLog(p, '切断（不正の疑い）', why, WCFG.name);   // ★ver.33
  if (again) fxTempBan.set(k71, now + FX_TEMPBAN_MS);
  try { socket.emit('youWereKicked', { why: 'auto', wait: again ? 10 : 0, msg: '自動の不正チェックにかかって切断されました（記号 V' + (no || 0) + '）' }); } catch (e) {}
  setTimeout(() => { try { socket.disconnect(true); } catch (e) {} }, 200);
}
function fxViolation(socket, p, why) {   // おかしな知らせを数えて、多すぎたら切る（ログに名前が残る）
  const now = Date.now();
  if (!p.vio || now - p.vio.at > 10000) p.vio = { n: 0, at: now };
  p.vio.n++;
  if (p.vio.n === 1 || p.vio.n % 5 === 0) console.warn('[不正？] ' + p.name + ' : ' + why + ' (' + p.vio.n + ')');
  fxCheatLog(p, '不正の疑い', why, WCFG.name);   // ★ver.33
  if (p.vio.n >= FX_VIOLATION_KICK) {
    if (p.owner || p.admin) { if (p.vio.n === FX_VIOLATION_KICK) fxCheatLog(p, '切断しない（Owner・Admin）', why, WCFG.name); return; }   // ★ver.71：GAS で確かめた Owner・Admin は、自動では切らない
    if (p.vio.n === FX_VIOLATION_KICK) fxCut(socket, p, why, FX_WHYNO.findIndex((x) => String(why).indexOf(x) === 0) + 1);
  }
}
  const FX_RESTRICTED_RE = /^(item_)?(banrod|godrifle|kami_[a-z0-9_]*|nuke[0-9]*|stab|railgun|pro(nuke|stab|railgun|remote|meteor|rod|blackhole|sweep|freeze|thunder|carpet|tsunami|quake|volcano|stars|tornado)|pro[dx]_[a-z]+|aa_[a-z]+)$/;   // Owner 以外は、持ち出し・トレード・出品ができない物
const FX_MELEE_RE = /(knife|sword|mace|axe|hammer|spear|scythe|dagger|chain|stick|staff|nuboko|frypan|xmas_tree)/i;       // 近接武器
const FX_MELEE_REACH = 16;       // 近接武器が当てられる最大の距離(m)。ふつうは4mほど。通信の遅れの分を、多めに見ている
const FX_RANGED_REACH = 630;     // 遠距離武器の最大の距離(m)
const FX_MULTI_WINDOW_MS = 400;  // この時間(ms)の間に…
const FX_MULTI_MAX = 4;          // …この人数より多くに当てたら、killaura とみなす（爆発・オービタルは数えない）
const FX_AREA_RE = /(mn_(grav|meteor|usagi|blade)|sky_(steam|gear|tesla|signal)|xmas_gift|tank_gun|vh_ram|nuke|stab|railgun|rocket|grenade|tnt|molotov|m79|flare|flash|lava|wither|thunder|blaze|mine|turret|bomb|gm_)/i;   // ★ver.52：魔導書の魔法（範囲）も
const FX_FAR_KAMI_RE = /^kami_(spear|staff|chain|sword)$/;   // ★ver.45：名前に spear などが入っていても、遠くまで届く神器（槍 75m・流星 55m・鎖 26m・斬撃波 30m）
const FX_FAR_GRACE_MS = 4000;   // ★ver.48：遠くへ飛ぶ物（槍・流星・矢・弾）を撃ってから この時間は、近接に持ちかえても遠距離あつかい（飛んでいる槍・流星が当たった時の「届かない距離」の誤判定を防ぐ）
const FX_SHIELD_MUL = Object.assign(Object.create(null), { kami_nuboko: 20 });   // ★ver.48：シールド（防弾ベストなど）を、ふつうの何倍で削るか
const FX_GUARD_BREAK = Object.assign(Object.create(null), { kami_nuboko: 1 });   // ★ver.48：盾のガードを割る武器
const FX_KAMI_STUN_GAP_MS = 500;   // ★ver.48：偽物の神器のしびれが切れてから、同じ相手をまたしびれさせられるまで（ゲームの fx80 の KAMI_STUN_GAP_MS と同じにする）
function fxHitReachOk(attacker, t, wid) {   // 偽物プレイヤーの攻撃が届く距離（★ver.72：本物の人は、下の ckHit で見る）
  if (pmRe.test(wid)) return Math.hypot(attacker.x - t.x, attacker.y - t.y, attacker.z - t.z) <= 46;   // ★ver.66：技は30mまで届く
  const dx = attacker.x - t.x, dy = attacker.y - t.y, dz = attacker.z - t.z;
  const melee = !PRO61[wid] && FX_MELEE_RE.test(wid) && !FX_FAR_KAMI_RE.test(wid) && !(attacker.farAt && Date.now() - attacker.farAt < FX_FAR_GRACE_MS);
  return Math.sqrt(dx * dx + dy * dy + dz * dz) <= (melee ? FX_MELEE_REACH : FX_RANGED_REACH);
}
function fxMultiHit(attacker, tsid, now, wid) {   // いま何人に当てているか（爆発系は1人として数える）
  if (FX_AREA_RE.test(wid) || PRO61[wid] || pmRe.test(wid) || /^pet_/.test(wid)) return 1;   // ★ver.62：軌道兵器も範囲の攻撃   // ★ver.38：ペットの攻撃は、1人として数える（飼い主の攻撃と合わせて killaura あつかいにしない）
  const w = attacker.hits || (attacker.hits = []);
  w.push({ t: now, s: tsid });
  while (w.length && now - w[0].t > FX_MULTI_WINDOW_MS) w.shift();
  const set = {}; w.forEach((x) => { set[x.s] = 1; });
  return Object.keys(set).length;
}
// ==========================================
// 🛡️ ★ver.72：不正の疑い（作り直し）
//   ・前：「630m より遠い」「近接なのに 16m より遠い」「45秒 撃っていない」が1回でもあると、そのたびに疑惑に書いていた
//         → 長距離の狙撃・弾が飛んでいる間の持ちかえ・回線のおくれでも、書かれたり切られたりしていた
//   ・今：「その当たりを出せる攻撃を、本当にしていたか」を見る（距離だけでは、うたがわない）
//         銃　：撃った記録（時刻・場所・向き・弾の数）と、当たった相手の場所・弾が届くまでの時間が合うか
//         近接：振った記録と、2人の少し前までの場所（回線のおくれの分）
//   ・合わない当たりは効かない。点をためて、CK_LOG 点で「不正の疑い」に1分に1回まで・CK_CUT 点で切断。点は時間と、ちゃんとした当たりで減る
// ==========================================
const CK_LOG = 6, CK_CUT = 18, CK_DECAY = 0.2;   // 疑惑に書く点・切断する点・1秒で減る点
const CK = new Map();   // 接続 → { sh:撃った記録, sw:最後に振った時刻, ar:範囲の攻撃, pos:少し前までの場所, sc:点 … }（players には入れない）
// 銃 → [弾の速さ m/s, 1回に出る弾の数, 1発のダメージ, 撃つ間隔 ms, 1回の引き金で出る数]　※ゲームの銃の数字と同じ
const CK_GUN = Object.assign(Object.create(null), {
  pistol: [94, 1, 20, 380], smg: [102, 1, 11, 80], shotgun: [85, 7, 18, 750], rifle: [111, 1, 13, 110], marksman: [120, 1, 38, 420], sniper: [140, 1, 90, 950], lmg: [102, 1, 15, 95], crossbow: [70, 1, 70, 900], minigun: [99, 1, 9, 55],
  revolver: [119, 1, 45, 550], stungun: [102, 1, 1, 900], ak47: [116, 1, 16, 100], deagle: [139, 1, 52, 480], glock18: [99, 1, 8, 62], p90: [112, 1, 9, 58], thompson: [99, 1, 12, 85], dbshotgun: [82, 9, 17, 260], barrett: [196, 1, 125, 1300], famas: [119, 1, 14, 340, 3],
  scar: [78, 1, 21, 125], m4a1: [70, 1, 13, 92], mp5: [62, 1, 10, 70], vector: [60, 1, 7, 46], spas12: [50, 8, 14, 620], aa12: [48, 7, 7, 230], m14: [88, 1, 36, 340], awp: [140, 1, 105, 1500], m249: [66, 1, 14, 78], chaingun: [60, 1, 8, 48],
  uzi: [92, 1, 8, 55], usp: [84, 1, 25, 230], aug: [118, 1, 14, 98], svd: [150, 1, 54, 470], vss: [76, 1, 22, 135], mg42: [110, 1, 9, 50], m1887: [86, 10, 16, 880], xmas_cane: [105, 1, 14, 98], xmas_snow: [66, 1, 10, 76], xmas_bell: [62, 8, 16, 780], xmas_rudolph: [145, 1, 88, 930],
  pin_rifle: [58, 1, 13, 105], tempo_rifle: [112, 1, 17, 115], pat_rifle: [122, 1, 23, 100]   // ★ver.82
});
// 近接 → 1回のダメージの上限（会心・薬の分も入れた、大きめの数字。0＝決めない）
const CK_MELEE = Object.assign(Object.create(null), { knife: 280, katana: 220, netherite_sword: 400, shield: 100, frypan: 240, mace: 0, mace_wb: 0, kb_stick: 0, star_leo_sword: 380, star_antares_dagger: 250, star_ursa_hammer: 460, star_andromeda_chain: 280, xmas_tree: 270, cd_sword: 240, back_dagger: 280 });
const CK_FAR_RE = /^(star_|laser$|leech$|thunder$|nether_rifle$|magma_shotgun$|piglin_crossbow$|bow$|godrifle$|kami_|cool_|prism_|plane_|nuke|stab$|railgun$)/;   // 遠くまで届く、特別な武器
const CK_W = { noshot: 2, noswing: 2, far: 2, dir: 2, many: 2, num: 2, sum: 2, early: 1.5, big: 1.5, noact: 1, ghost: 1, place: 1, fast: 0.5 };
const CK_J = { noshot: '撃っていないのに銃の当たり', noswing: '振っていないのに近接の当たり', far: '届かない距離の近接', dir: '撃った向きと相手の場所がちがう', early: '弾が届く前の当たり', many: '一瞬で何人にも当てた', num: 'ヒットの数が多すぎる', sum: 'ダメージの合計が多すぎる', big: '武器の強さより大きいダメージ', noact: '攻撃していないのにダメージ', ghost: 'ゲームにいない相手へのヒット', place: '自分のいない所から撃った', fast: '連射が速すぎる' };
const CK_NO = { ghost: 2, far: 3, many: 4, noswing: 5, noact: 5, num: 6, sum: 7, noshot: 9, dir: 10, early: 11, fast: 12, place: 13, big: 14 };   // 切断の画面に出す記号（V〇）。くわしくは「不正ログ」
function ckOf(sid) { let c = CK.get(sid); if (!c) CK.set(sid, c = { sh: [], sw: 0, ar: 0, an: 0, tu: 0, pos: [], up: 0, stall: 0, sc: 0, at: Date.now(), n: {}, last: {}, rt: {}, ex: 0, logAt: 0, cutAt: 0, born: Date.now() }); return c; }
function ckPos(sid, x, y, z, now) {   // 位置の知らせが届くたび：少し前までの場所（4秒分）と、回線の途切れ
  const c = ckOf(sid), P = c.pos, l = P[P.length - 1]; if (c.up && now - c.up > 700) c.stall = now; c.up = now;
  if (!l || now - l[0] >= 70) { P.push([now, x, y, z]); while (P.length && now - P[0][0] > 4000) P.shift(); } else { l[1] = x; l[2] = y; l[3] = z; }
}
function ckAct(sid, now) { const c = ckOf(sid); c.ar = now; c.an = 0; }   // 投げた・置いた・火を付けた など（あとから当たる攻撃）
function ckShot(sid, p, d, now) {   // 「撃った」知らせ
  const w = String(d.weaponId || '').slice(0, 30), c = ckOf(sid), G = CK_GUN[w]; if (!G) { ckAct(sid, now); c.w75 = w; c.t75 = now; return; }
  const x = Number(d.originX), y = Number(d.originY), z = Number(d.originZ), a = Number(d.dirX), b = Number(d.dirY), e = Number(d.dirZ), l = Math.hypot(a, b, e); if (!Number.isFinite(x + y + z) || !(l > 0.2 && l < 5)) return;   // 向きの無い知らせは、撃った事にしない
  const r = 1000 / G[3] * (G[4] || 1), cap = 5 + r * 3.5, k = c.rt[w] || (c.rt[w] = { t: cap, at: now }); k.t = Math.min(cap, k.t + (now - k.at) / 1000 * r * 1.5); k.at = now; if (k.t < 1) { ckBad(sid, p, 'fast', w); return; } k.t--;   // 回線が途切れて まとめて届く分は、3.5秒分まで数える
  let near = Math.hypot(p.x - x, p.y - y, p.z - z); if (near > 60) for (let i = 0; i < c.pos.length; i++) near = Math.min(near, Math.hypot(c.pos[i][1] - x, c.pos[i][2] - y, c.pos[i][3] - z)); if (near > 60) { ckBad(sid, p, 'place', w); return; }
  c.ex = Math.min(3, c.ex + 0.05); c.sh.push({ t: now, w: w, x: x, y: y, z: z, a: a / l, b: b / l, e: e / l, n: d.isOmni ? 40 : G[1], om: d.isOmni ? 1 : 0 }); while (c.sh.length > 280 || (c.sh.length && now - c.sh[0].t > 14000)) c.sh.shift();
}
function ckList(sid, t, now) { const c = CK.get(sid), L = [[now, t.x, t.y, t.z]]; if (c && players[sid]) for (let i = c.pos.length - 1; i >= 0; i--) L.push(c.pos[i]); return L; }   // 相手の、いまと少し前までの場所（撃った人の画面では、少し前の場所に見えているため）
function ckGun(c, now, w, L, other) {   // その当たりを出せる「撃った記録」。見つかれば、時間がいちばん合う記録。無ければ 0＝撃っていない 1＝まだ届かない 2＝向きがちがう
  let why = 0, best = null, be = 1e9, young = null;
  for (let i = c.sh.length - 1; i >= 0; i--) {
    const s = c.sh[i]; if (!(s.n > 0) || (s.w === w) === !!other) continue; const G = CK_GUN[s.w], age = (now - s.t) / 1000; let ok = 0;
    for (let j = 0; j < L.length; j++) {
      const q = L[j], ex = q[1] - s.x, ey = q[2] - s.y, ez = q[3] - s.z, D = Math.hypot(ex, ey, ez), H = Math.hypot(ex, ez);
      if (D > 14 && age + 0.35 < D / G[0] * 0.6) { ok = Math.max(ok, 1); continue; }
      if (!s.om && D > 12) {
        if (H > 8 && Math.hypot(s.a, s.e) > 0.15) { const an = Math.abs(Math.atan2(s.a * ez - s.e * ex, s.a * ex + s.e * ez)); if (an > 0.26 + Math.atan(8 / H) + (G[1] > 1 ? 0.12 : 0)) { ok = 2; continue; } }
        if (Math.abs(Math.asin(Math.max(-1, Math.min(1, s.b))) - Math.atan2(ey, H)) > 0.75 + Math.atan(8 / D)) { ok = 2; continue; }   // 反動で上がる分・落ちる分を見て、広めに
      }
      ok = 3; const er = Math.abs(age - D / G[0] * 1.08); if (er < be) { be = er; best = s; } break;
    }
    if (ok === 1 && !young) young = s; if (ok < 3) why = Math.max(why, ok);
  }
  if (best) { best.n--; return best; }
  if (why === 1 && young) young.n--;   // 届く前の当たり：その弾は使った事にする（次の当たりの「撃った記録」には使えない）
  return why;
}
function ckGap(c, L, now) {   // 2人がいちばん近かった時の距離（自分は1秒・相手は4秒前まで）と、動く速さの分のおまけ
  let D = 1e9; const M = []; for (let i = c.pos.length - 1; i >= 0 && now - c.pos[i][0] < 1000; i--) M.push(c.pos[i]);
  for (let i = 0; i < M.length; i++) for (let j = 0; j < L.length; j++) D = Math.min(D, Math.hypot(M[i][1] - L[j][1], M[i][2] - L[j][2], M[i][3] - L[j][3]));
  const sp = (P) => { let v = 0; for (let i = 1; i < P.length; i++) { const t = Math.abs(P[i][0] - P[i - 1][0]) / 1000; if (t > 0.05) v = Math.max(v, Math.hypot(P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2], P[i][3] - P[i - 1][3]) / t); } return v; };
  return { D: D, more: Math.min(25, (Math.min(120, sp(M)) + Math.min(120, sp(L.slice(1, 14)))) * 0.2) };
}
function ckGood(c, now) { c.sc = Math.max(0, c.sc - (now - c.at) / 1000 * CK_DECAY - 0.4); c.at = now; }
function ckBad(sid, p, code, w, D, tn) {   // 点を足す。0 を返す（この当たりは効かない）
  if (p.owner) return 1;   // GAS で確かめた Owner は、うたがわない
  const c = ckOf(sid), now = Date.now(); if (now - (c.last[code] || 0) < (code === 'noshot' || code === 'noswing' ? 150 : 400)) return 0; c.last[code] = now;
  c.sc = Math.max(0, c.sc - (now - c.at) / 1000 * CK_DECAY) + CK_W[code] * (now - c.stall < 3000 ? 0.5 : 1); c.at = now; c.n[code] = (c.n[code] || 0) + 1; if (w) c.lw = String(w).slice(0, 24) + (D >= 0 && D < 1e8 ? '・' + Math.round(D) + 'm' : '') + (tn ? '・相手 ' + String(tn).slice(0, 20) : '');
  const txt = () => Object.keys(c.n).sort((a, b) => c.n[b] - c.n[a]).slice(0, 4).map((k) => CK_J[k] + '×' + c.n[k]).join('、') + (c.lw ? '（最後：' + c.lw + '）' : '');
  if (c.sc >= CK_CUT && now - c.cutAt > 60000) {
    c.cutAt = now; const t = txt(); if (p.admin) { fxCheatLog(p, '切断しない（Owner・Admin）', t, WCFG.name); return 0; }
    const s = io.sockets.sockets.get(sid); if (s) fxCut(s, p, t, CK_NO[code] || 0); return 0;
  }
  if (c.sc >= CK_LOG && now - c.logAt > 60000) { c.logAt = now; console.warn('[不正？] ' + p.name + ' : ' + txt()); fxCheatLog(p, '不正の疑い', txt(), WCFG.name); c.n = {}; }
  return 0;
}
function ckArea(c, now) { if (now - c.ar < 20000 && c.an < 8) { c.an++; return true; } return false; }   // 手榴弾・ロケット・TNT など。当たった時に持っている武器の名前で届くことがある
function ckHit(sid, me, tsid, tg, d, w, now) {   // 1＝通す　0＝通さない　文字＝その銃の当たりとして通す（飛んでいる間に持ちかえた時）
  const c = ckOf(sid), L = ckList(tsid, tg, now), xw = String(d.xw || '').slice(0, 30), gw = CK_GUN[xw] ? xw : CK_GUN[w] ? w : '';
  if (gw) {
    const a = ckGun(c, now, gw, L, false); if (typeof a === 'object') { ckGood(c, now); return a.w; }
    const b = ckGun(c, now, gw, L, true); if (typeof b === 'object') { ckGood(c, now); return b.w; }
    if (ckArea(c, now) || now - c.born < 3000) return 1;   // つなぎ直した直後は、撃った記録が無い
    if (a === 0 && b === 0 && c.ex >= 1) { c.ex--; return 1; }   // 連射の数えまちがいの分（20発撃つごとに1発）
    const y = Math.max(a, b), D = Math.hypot(me.x - tg.x, me.y - tg.y, me.z - tg.z); if (y === 1 && now - c.stall < 3000) return 1;   // 回線が途切れて、まとめて届いた
    return ckBad(sid, me, y === 2 ? 'dir' : y === 1 ? 'early' : 'noshot', gw, D, tg.name);
  }
  if (xw && !CK_MELEE[xw] && !(xw in CK_MELEE) && ckArea(c, now)) return 1;
  const g = ckGap(c, L, now), D = Math.min(g.D, Math.hypot(me.x - tg.x, me.y - tg.y, me.z - tg.z)), fly = () => { const b = ckGun(c, now, '', L, true); return typeof b === 'object' ? b.w : 0; };
  if (w in CK_MELEE) {
    if (D <= 10 + g.more && now - c.sw < 3000) { if (fxMultiHit(me, tsid, now, w) > 10) return ckBad(sid, me, 'many', w, D, tg.name); ckGood(c, now); return 1; }
    return fly() || (ckArea(c, now) || now - c.born < 3000 ? 1 : ckBad(sid, me, D > 10 + g.more ? 'far' : 'noswing', w, D, tg.name));
  }
  // そのほか（神器・範囲・軌道・魔導書 など）：今までと同じ「45秒のうちに攻撃したか」と、大まかな距離
  const mel = FX_MELEE_RE.test(w) && !FX_FAR_KAMI_RE.test(w) && !(me.farAt && now - me.farAt < FX_FAR_GRACE_MS), lim = SK_LIM[w] ? SK_LIM[w][0] : pmRe.test(w) ? 50 : mel ? 18 : CK_FAR_RE.test(w) ? 2500 : 650;
  if (D > lim + g.more) return fly() || (ckArea(c, now) ? 1 : ckBad(sid, me, 'far', w, D, tg.name));
  if (FX_ACTION_WINDOW_MS > 0 && now - (me.lastAct || 0) > FX_ACTION_WINDOW_MS) return ckBad(sid, me, 'noact', w, D, tg.name);
  if (fxMultiHit(me, tsid, now, w) > FX_MULTI_MAX + 2) return ckBad(sid, me, 'many', w, D, tg.name);
  return 1;
}
const SK_LIM = Object.assign(Object.create(null), { mn_blade: [48, 90], mn_laser: [180, 46], mn_grav: [95, 60], mn_meteor: [150, 120], mn_usagi: [22, 130], sky_anchor: [44, 550], sky_steam: [20, 46], sky_gear: [95, 52], sky_tesla: [95, 50], sky_harpoon: [130, 96], sky_parasol: [70, 24], sky_cutlass: [34, 96], sky_signal: [420, 90] });   // ★ver.75：飛行船の武器 → [届く距離, 1回のダメージの上限]
function ckCap(w, dmg) { const G = CK_GUN[w], m = G ? Math.ceil(G[2] * 3 + 12) : CK_MELEE[w] || (SK_LIM[w] ? SK_LIM[w][1] : 0); return m && dmg > m ? m : 0; }   // その武器の強さより大きいダメージなら、上限を返す
function ckBot(sid, me, bot, w, now) {   // Bot への当たり：近接の距離だけ見る（台座・地雷・投げた物も、持っている武器の名前で届くため）
  if (!FX_MELEE_RE.test(w) && w !== 'shield') return true; if (pmRe.test(w) || PRO61[w] || FX_FAR_KAMI_RE.test(w)) return true;
  const c = ckOf(sid), g = ckGap(c, [[now, bot.x, bot.y > 500 ? bot.y : bot.y + 0.85, bot.z]], now), D = Math.min(g.D, Math.hypot(me.x - bot.x, me.z - bot.z)); if (D <= 24 + g.more) return true;
  if (now - c.ar < 60000 || now - (me.farAt || 0) < 15000 || fxHasArmedTurret(sid) || (c.sh.length && now - c.sh[c.sh.length - 1].t < 14000)) return true;
  ckBad(sid, me, 'far', w, D, 'Bot'); return false;
}

// ---------- 🛡️ ★ver.72：盾で防いだ・割れた ----------
const GDQ = new Map();   // 盾を持っている人 → 返事を待っている当たり
function gdWait(sid, by, now, flash) {   // 盾を持っている人への当たり：防いだかどうかの返事（0.35秒まで）を待ってから、白く光らせる
  let q = GDQ.get(sid); if (!q) GDQ.set(sid, q = []); const e = { by: by, at: now, done: false, flash: flash }; q.push(e); while (q.length > 40) q.shift();
  setTimeout(() => { if (!e.done && players[sid]) { e.done = true; flash(); } }, 350);
}


function randomSpot() {
  return { x: (Math.random() - 0.5) * FIELD_HALF * 1.7, z: (Math.random() - 0.5) * FIELD_HALF * 1.7 };
}

const ONLINE_MAP_SEED = 918273645;
function makeSeededRandom(seed) {
  let s = seed >>> 0;
  return function () {
    s |= 0; s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STATIC_OBSTACLES = [
  { x: 0, z: 0, hx: 3.2, hz: 3.2 },
  { x: 30, z: 0, hx: 4.8, hz: 4.8 },
  { x: -30, z: 20, hx: 4.8, hz: 4.8 }
];
function resolveBotMove(curX, curZ, desiredX, desiredZ, botY) {
  const y = (typeof botY === 'number') ? botY : 1.3;
  const inside = fxBotBlocked(curX, curZ, y);   // すでにブロックの中に入ってしまっている時は、止めない（抜け出せなくなるのを防ぐ）
  let testX = desiredX;
  for (const ob of STATIC_OBSTACLES) {
    if (testX > ob.x - ob.hx && testX < ob.x + ob.hx && curZ > ob.z - ob.hz && curZ < ob.z + ob.hz) { testX = curX; break; }
  }
  if (!inside && testX !== curX && fxBotBlocked(testX, curZ, y)) testX = curX;   // ★置かれたブロックにぶつかる
  let testZ = desiredZ;
  for (const ob of STATIC_OBSTACLES) {
    if (testX > ob.x - ob.hx && testX < ob.x + ob.hx && testZ > ob.z - ob.hz && testZ < ob.z + ob.hz) { testZ = curZ; break; }
  }
  if (!inside && testZ !== curZ && fxBotBlocked(testX, testZ, y)) testZ = curZ;
  return { x: testX, z: testZ };
}

function generateCrateLayout() {
  const rand = makeSeededRandom(ONLINE_MAP_SEED);
  const H = FIELD_HALF;
  const list = [];
  const N_NORMAL = Math.max(6, Math.round(H * H / 5000));   // ★ふつうの箱の数（広さに合わせて自動。半径425なら約36個）
  const N_RARE = Math.max(2, Math.round(N_NORMAL / 4));     // ★レアな箱の数（ふつうの箱の4分の1。半径425なら約9個）
  for (let i = 0; i < N_NORMAL; i++) {    let x, z;
    do { x = (rand() - 0.5) * H * 1.7; z = (rand() - 0.5) * H * 1.7; } while (Math.hypot(x - ONLINE_TOWER.x, z - ONLINE_TOWER.z) < 20);
    list.push({ id: 'crate_' + i, x, z, isRare: false, alive: true });
  }
  for (let i = 0; i < N_RARE; i++) {
    let x, z;
    do { x = (rand() - 0.5) * H * 1.7; z = (rand() - 0.5) * H * 1.7; } while (Math.hypot(x - ONLINE_TOWER.x, z - ONLINE_TOWER.z) < 20);
    list.push({ id: 'rare_crate_' + i, x, z, isRare: true, alive: true });
  }
  return list;
}
let onlineCrates = generateCrateLayout();
// ★ver.76：🌺 ハワイの箱（防具が出る水色の箱）。撃つとこわれて、90秒たつと、ちがう場所に出る
const HW_N = Math.max(4, Math.round(FIELD_HALF * FIELD_HALF / 13000)), HW_MS = 90000;   // 数（半径425なら14個）
function hwIn(x, z) { try { return !!fxCity && fxCity.boxes.some((q) => x > q[0] - 1.2 && x < q[1] + 1.2 && z > q[4] - 1.2 && z < q[5] + 1.2 && q[3] > 1); } catch (e) { return false; } }   // 建物の中・すぐそば
function hwFix() { let n = 0; onlineCrates.forEach((c) => { if (!c.hw || !c.alive || !hwIn(c.x, c.z)) return; const q = hwSpot(); c.x = q.x; c.z = q.z; n++; }); if (n) io.emit('crateUpdate', onlineCrates); }   // 街の建物が分かったら、建物の中の箱を外へ
function hwSpot() { const H = FIELD_HALF; let x = 0, z = 0; for (let i = 0; i < 60; i++) { x = Math.round((Math.random() - 0.5) * H * 17) / 10; z = Math.round((Math.random() - 0.5) * H * 17) / 10; if (Math.hypot(x - ONLINE_TOWER.x, z - ONLINE_TOWER.z) < 22) continue; if (STATIC_OBSTACLES.some((o) => Math.abs(x - o.x) < o.hx + 1.2 && Math.abs(z - o.z) < o.hz + 1.2)) continue; if (hwIn(x, z)) continue; if (onlineCrates.some((c) => c.alive && Math.hypot(c.x - x, c.z - z) < (c.hw ? 50 : 5))) continue; break; } return { x: x, z: z }; }
for (let i = 0; i < HW_N; i++) { const q = hwSpot(); onlineCrates.push({ id: 'hawaii_crate_' + i, x: q.x, z: q.z, isRare: false, hw: 1, alive: true }); }

// ==========================================
// 🤖 Bot（上に吹き飛ばされたら、重力で落ちてくる）
// ==========================================
const BOT_REST_Y = 1.3;          // 地面に立っている時の高さ（クライアントと同じ）
const BOT_GRAV = 22;             // 重力（プレイヤーと同じ）
const BOT_UP_BASE = 3.4;         // 吹き飛ばされた時の上向きの速さ ＝ この数字 ＋ 「横に飛ばした距離(m)」 × BOT_UP_RATIO
const BOT_UP_RATIO = 1.5;        //   （オフラインのBotと同じ数字。TNTで3.5m飛ばされたBotは、約1.7mの高さまで跳ね上がります）
const BOT_UP_MAX = 11;
const BOT_KB_MAX = 15;           // 1回の横の吹き飛ばしの上限（ズル対策）
const bots = [];
function initBots() {
  for (let i = 0; i < BOT_COUNT; i++) {
    const p = randomSpot();
    bots.push({ id: 'bot_' + i, x: p.x, y: BOT_REST_Y, vy: 0, z: p.z, targetX: p.x, targetZ: p.z, health: 100, weaponId: pickBotWeapon(), lastShot: 0, stunnedUntil: 0, slowUntil: 0 });
  }
}
initBots();
// ===== 👹 ボスBot =====
const BOSS_NAME = '👹 ボス・ゴーレム';
const BOSS_FIRST_MS = 60 * 1000;          // サーバー起動から、最初のボスが出るまで
const BOSS_RESPAWN_MS = 4 * 60 * 1000;    // 倒されてから、次のボスが出るまで
const BOSS_BASE_HP = 1500;                // ボスのHP（1人のとき）
const BOSS_HP_PER_PLAYER = 500;           // 2人目から、1人増えるごとに足すHP
const BOSS_GUN = { gap: 1400, dmg: 9, n: 3, burstGap: 120, spread: 0.06, speed: 70, range: 40 };   // ボスの銃（ふつうのBotの約3倍の強さ）
const BOSS_REWARD = { join: 8, top: 4, kill: 2 };   // 討伐報酬（1 = +30KP）。参加／最大ダメージ／とどめ。足し算です
const BOSS_JOIN_MIN = 0.04;               // ボスのHPのこの割合（4%）以上のダメージを与えた人が「参加」
const boss = { id: 'boss_0', boss: true, x: 0, y: BOT_REST_Y, vy: 0, z: 0, targetX: 0, targetZ: 0, health: 0, maxHp: BOSS_BASE_HP, weaponId: 'rifle', lastShot: 0, stunnedUntil: 0, slowUntil: 0, dmgBy: {}, lastHitSid: null };
bots.push(boss);
function spawnBoss() {
  const n = Object.keys(players).length;
  if (n === 0) { setTimeout(spawnBoss, 30 * 1000); return; }   // 誰もいない間は出さない
  const p = randomSpot();
  boss.maxHp = BOSS_BASE_HP + BOSS_HP_PER_PLAYER * Math.max(0, n - 1);
  boss.health = boss.maxHp; boss.x = p.x; boss.z = p.z; boss.targetX = p.x; boss.targetZ = p.z; boss.y = BOT_REST_Y; boss.vy = 0;
  boss.stunnedUntil = 0; boss.slowUntil = 0; boss.dmgBy = {}; boss.lastHitSid = null; boss.lastShot = 0;
  io.emit('bossSpawn', { name: BOSS_NAME, maxHp: boss.maxHp });
}
function onBossDead(b) {
  const rewards = {}; let topSid = null, top = 0;
  for (const sid in b.dmgBy) {
    if (!players[sid]) continue;
    const dm = b.dmgBy[sid];
    if (dm > top) { top = dm; topSid = sid; }
    if (dm >= b.maxHp * BOSS_JOIN_MIN) rewards[sid] = BOSS_REWARD.join;
  }
  if (topSid) rewards[topSid] = (rewards[topSid] || 0) + BOSS_REWARD.top;
  const ks = b.lastHitSid;
  if (ks && players[ks]) rewards[ks] = (rewards[ks] || 0) + BOSS_REWARD.kill;
  io.emit('bossDead', { name: BOSS_NAME, topName: topSid && players[topSid] ? players[topSid].name : '', killerName: ks && players[ks] ? players[ks].name : '', rewards: rewards });
  b.dmgBy = {}; b.lastHitSid = null;
  setTimeout(spawnBoss, BOSS_RESPAWN_MS);
}
setTimeout(spawnBoss, BOSS_FIRST_MS);
function respawnBotLater(bot) {
  if (bot.boss) { onBossDead(bot); return; }
  if (bot.as) { asDead(bot); return; }   // ★ver.75：飛行船
  if (bot.mn) { mnDead(bot); return; }   // ★ver.79：🌙
  if (bot.dg) { dgBotDead(bot); return; }   // ★ver.51：ダンジョンの Bot は、同じ場所に出なおす
  setTimeout(() => {
    const p = randomSpot();
    bot.health = 100; bot.x = p.x; bot.z = p.z; bot.y = BOT_REST_Y; bot.vy = 0; bot.stunnedUntil = 0; bot.slowUntil = 0;
    bot.weaponId = pickBotWeapon(); bot.q = null;   // ★復活のたびに、くじ引きで武器が変わる
  }, 6000);
}
function clampBotToWorld(bot) {
  if (bot.as) { asClamp(bot); return; }   // ★ver.75
  if (bot.mn) { mnClamp(bot); return; }   // ★ver.79
  if (bot.dg) { const D = bot.dg; if (dgBlocked2(D.f, bot.x, bot.z)) { bot.x = D.px !== undefined ? D.px : D.hx; bot.z = D.pz !== undefined ? D.pz : D.hz; } return; }   // ★ver.51
  const lim = WORLD_HALF - 3;
  bot.x = Math.max(-lim, Math.min(lim, bot.x));
  bot.z = Math.max(-lim, Math.min(lim, bot.z));
}


// ==========================================
// 🌺 ハワイの宝箱（取り合いの管理）／防具の共有
// ==========================================
const FX_CHEST_COUNT = 4;              // ★クライアントの宝箱の数（オンラインは4個）と同じにしてください
const FX_CHEST_RESPAWN_MS = 90000;     // ★開けたあと、また閉まるまでの時間（ミリ秒）
const fxChests = [];
for (let i = 0; i < FX_CHEST_COUNT; i++) fxChests.push({ open: false, reopenAt: 0 });
function fxOpenChestIds() {
  const ids = [];
  fxChests.forEach((c, i) => { if (c.open) ids.push(i); });
  return ids;
}

// ==========================================
// 🔥 ネザーの宝箱（全員で同じ箱を取り合う）
// ==========================================
// 箱の番号と場所は、ネザーを作る⑫-B が決めた順番（0番から）です。みんな同じネザーなので、番号も同じになります
const FX_NCHEST_COUNT = 22;                // ★ネザーの箱の数（⑫-B が作る数）と同じにしてください
const FX_NCHEST_RARE = [0, 1, 2, 3];       // ★レアチェストの番号（ピラミッドのてっぺん×3・要塞の中央）
const FX_NCHEST_RESPAWN_MS = 150000;       // ふつうの箱：開けてから、また閉まるまで
const FX_NCHEST_RARE_RESPAWN_MS = 300000;  // レアチェスト
const fxNChests = [];
for (let i = 0; i < FX_NCHEST_COUNT; i++) fxNChests.push({ open: false, reopenAt: 0, rare: FX_NCHEST_RARE.indexOf(i) >= 0 });
function fxNChestList() {   // いま開いている箱：[[番号, また閉まるまでの残りミリ秒], ...]
  const now = Date.now(), out = [];
  fxNChests.forEach((c, i) => { if (c.open) out.push([i, Math.max(0, c.reopenAt - now)]); });
  return out;
}

setInterval(() => {   // 1秒ごとに、時間がたった箱を閉める／30分たった建物を元に戻す
  const now = Date.now();
  let changed = false, nChanged = false;
  fxChests.forEach((c) => { if (c.open && now >= c.reopenAt) { c.open = false; changed = true; } });
  fxNChests.forEach((c) => { if (c.open && now >= c.reopenAt) { c.open = false; nChanged = true; } });
  if (changed) io.emit('fxChestState', { open: fxOpenChestIds() });
  if (nChanged) io.emit('fxNChestState', { open: fxNChestList() });
  if (fxMapBroken.size) {   // ★壊れたマップの建物：時間がたったものを、全員の画面で元に戻す
    const back = [];
    fxMapBroken.forEach((at, key) => { if (now >= at) back.push(key); });
    if (back.length) {
      back.forEach((k) => fxMapBroken.delete(k));
      io.emit('fxMapRestored', { keys: back });
    }
  }
}, 1000);

// ==========================================
// 🛠️ 設置物（銃台座・地雷）の管理
// ==========================================
const FX_MAX_MINES = 6;            // ★クライアントの数字（FX_MAX_MINES）と同じにしてください
const FX_MAX_TURRETS = 2;          // ★クライアントの数字（FX_MAX_TURRETS）と同じにしてください
const FX_TURRET_HP = 200;          // ★クライアントの数字（FX_TURRET_HP）と同じにしてください
const FX_MAX_HIT_PER_SHOT = 120;   // 1回のダメージの上限（ズル対策）
const fxPlaced = {};               // いま置かれている物（id → 設置物）
let fxPlacedSeq = 0;
function fxPlacedInfo(o) { return { id: o.id, kind: o.kind, ownerId: o.ownerSid, ownerName: o.ownerName, x: o.x, y: o.y, z: o.z, hp: o.hp, gun: o.gun }; }
function fxPlacedOwnedCount(sid, kind) { let n = 0; for (const id in fxPlaced) { if (fxPlaced[id].ownerSid === sid && fxPlaced[id].kind === kind) n++; } return n; }

function isOrbitalType(t) {   // nuke ＝ レベル2（今までの強さ）／nuke1・nuke3・nuke5・nuke10 … ＝ レベル指定（nuke1〜nuke999）
  return t === 'nuke' || t === 'stab' || t === 'railgun' || /^nuke[1-9][0-9]{0,2}$/.test(t);
}

// ==========================================
// 🧱 ブロック（置く・壊す）／壊したマップの部品（30分で元に戻る）
// ==========================================
// ブロックは 1m の升目（整数の x, y, z）に1個。マップの部品は、クライアントが付けた名前（キー）で数えます
const FX_BLOCK_KIND_RE = /^[a-z0-9_]{1,16}$/;                                        // ブロックの種類の名前（クライアントが種類を増やしても、サーバーはそのまま使えます）
const FX_MAP_KEY_RE = /^m-?\d{1,5},-?\d{1,4},-?\d{1,5}:\d{1,4},\d{1,4},\d{1,4}$/;   // マップの部品の名前（例 m-1500,25,300:60,50,60）
const fxBlocks = new Map();        // 置かれているブロック：'x,y,z' → { x, y, z, kind, owner, ownerName }
const fxBlockOwned = {};           // 持ち主（deviceId）→ いま置いている数
const fxMapBroken = new Map();     // 壊れているマップの部品：キー → 元に戻る時刻(ms)

function fxKeyOf(x, y, z) { return x + ',' + y + ',' + z; }
function fxCell(d) {   // { x, y, z } がぜんぶ整数なら [x, y, z]、そうでなければ null
  if (!d || typeof d !== 'object') return null;
  if (!Number.isInteger(d.x) || !Number.isInteger(d.y) || !Number.isInteger(d.z)) return null;
  return [d.x, d.y, d.z];
}
function fxParseKey(s) {   // 'x,y,z' → [x, y, z]（形が正しくなければ null）
  if (typeof s !== 'string' || s.length > 24) return null;
  const m = /^(-?\d{1,4}),(-?\d{1,4}),(-?\d{1,4})$/.exec(s);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}
function fxMapKeyInfo(k) {   // マップの部品の名前 → 中心(m)と大きさ(m)。形が正しくなければ null
  if (typeof k !== 'string' || k.length > 44 || !FX_MAP_KEY_RE.test(k)) return null;
  const m = /^m(-?\d+),(-?\d+),(-?\d+):(\d+),(\d+),(\d+)$/.exec(k);
  if (!m) return null;
  return { x: Number(m[1]) / 10, y: Number(m[2]) / 10, z: Number(m[3]) / 10, size: Math.max(Number(m[4]), Number(m[5]), Number(m[6])) / 10 };
}
function fxRate(p, name, perSec, burst) {   // 連打のズル対策：1秒に perSec 回まで（最初の burst 回はまとめてOK）
  const now = Date.now();
  if (!p.rate) p.rate = {};
  const r = p.rate[name] || (p.rate[name] = { t: burst, at: now });
  r.t = Math.min(burst, r.t + (now - r.at) / 1000 * perSec); r.at = now;
  if (r.t < 1) return false;
  r.t -= 1;
  return true;
}
function fxOwnerKey(p, sid) { return String((p && p.id) || sid); }
function fxNear(p, x, y, z, reach) {   // サーバーが知っているプレイヤーの位置から、reach(m) 以内か
  return Math.hypot(p.x - x, p.z - z) <= reach && Math.abs(p.y - y) <= reach;
}
function fxBodyHits(x, y, z, exceptSid) {   // 置こうとする升目に、ほかのプレイヤー・Botの体が入っていないか（自分の分は、クライアントが細かく確かめます）
  const ov = function (px, py0, py1, pz, hw) {
    return px + hw > x + 0.001 && px - hw < x + 1 - 0.001 && pz + hw > z + 0.001 && pz - hw < z + 1 - 0.001 && py1 > y + 0.001 && py0 < y + 1 - 0.001;
  };
  for (const sid of Object.keys(players)) {
    if (sid === exceptSid) continue;
    const q = players[sid];
    if (ov(q.x, q.y - 1.0, q.y + 1.1, q.z, 0.5)) return true;
  }
  for (const b of bots) { if (b.health > 0 && !(b.mn && b.mn.k === 'd') && ov(b.x, b.y - 1.0, b.y + 1.1, b.z, 0.5)) return true; }   // ★ver.79：月の探査機は、じゃましない
  return false;
}
function fxPlaceWhyNot(p, sid, x, y, z, kind) {   // 置けない理由の文（置けるなら ''）
  if (mnCell(x, y, z)) return mnPlaceWhy(p, sid, x, y, z, kind); if (kind === 'b_mn_air') return '空気ブロックは、月でだけ使えます';   // ★ver.79：🌙
  if (p.y >= NETHER_Y) return 'ネザーではブロックを使えません';
  const inPlot = landInPlot(x + 0.5, z + 0.5);   // ★ver.49：土地エリアの中
  if (landOnRoad(x + 0.5, z + 0.5)) return '道には置けません';
  if (AFKZ.on && IS_MAIN && Math.abs(x + 0.5 - AFKZ.x) < AFKZ.h + 3 && Math.abs(z + 0.5 - AFKZ.z) < AFKZ.h + 3) return 'AFK ZONE の中と、すぐ外には置けません';   // ★ver.65
  if (!inPlot && (x < -FX_BLOCK_HALF || x + 1 > FX_BLOCK_HALF || z < -FX_BLOCK_HALF || z + 1 > FX_BLOCK_HALF)) return 'マップの端には置けません';
  { const L = landAt(x + 0.5, z + 0.5); if (L && !landMay(L, p, 'build', x, y, z)) return landWho(L, x, y, z) + '（置けません）'; }
  if (y < 0 && !(DIG_ON && digAirAt(x, y, z))) return '地面より下には置けません';   // 掘った穴の中（空気の升目）にだけ置ける
  if (y > FX_BLOCK_MAX_Y) return 'これより高くは置けません';
  if (!fxNear(p, x + 0.5, y + 0.5, z + 0.5, FX_BLOCK_REACH)) return '遠すぎます。近づいてください';
  if (fxBlocks.has(fxKeyOf(x, y, z))) return 'そこには、もうブロックがあります';
  // ★ver.52：ブロックの数の上限はなし（みんなの合計・1人あたり）。土地の外のブロックは、サーバーが止まると消える
  if (Math.abs(x + 0.5 - ONLINE_TOWER.x) < 14 && Math.abs(z + 0.5 - ONLINE_TOWER.z) < 14 && y > FX_TOWER_TOP_Y - 6) return '塔のまわりの高い所には置けません';
  if (fxBodyHits(x, y, z, sid)) return '誰かの体と重なる場所には置けません';
  return '';
}
function keepAt(x, y, z) { return !!landAt(x + 0.5, z + 0.5) || mnCell(x, y, z); }   // ★ver.79：サーバーが止まっても残す所（買った土地・月）
function fxBlockAddNow(sid, p, x, y, z, kind) {
  const owner = fxOwnerKey(p, sid);
  const b = { x: x, y: y, z: z, kind: kind, owner: owner, ownerName: String(p.name || 'プレイヤー').slice(0, 24) };
  fxBlocks.set(fxKeyOf(x, y, z), b);
  fxBlockOwned[owner] = (fxBlockOwned[owner] || 0) + 1;
  if (LAND_ON && keepAt(x, y, z)) saveDirty();   // ★ver.50
  if (mnCell(x, y, z)) mnTouch(b, true);   // ★ver.79：🌙
  return b;
}
function fxBlockRemoveKey(key) {   // 1個消す（消せたら true）
  const b = fxBlocks.get(key);
  if (!b) return false;
  if (b.kind === BOX_KIND) { boxLockOff(key); boxSpill(key); if (SHOPS.has(key)) shGone(key); }   // ★ver.49：チェストの中身は、その場に落とし物として出る（★ver.79：付いていた南京錠も）
  if (mnCell(b.x, b.y, b.z)) mnTouch(b, false);   // ★ver.79：🌙
  if (FRAME_RE.test(b.kind)) frameSpill(key, b);   // ★ver.58：額縁の中身も、その場に落ちる
  if (SIGN_RE.test(b.kind)) signDrop(key);   // ★ver.59：看板の文字
  fxBlocks.delete(key); if (STANDS.size) { try { stFall(b.x, b.y + 1, b.z); } catch (e) { console.error('[🛡️]', e && e.message); } }   // ★ver.77
  if (LAND_ON && keepAt(b.x, b.y, b.z)) saveDirty();   // ★ver.50
  const n = (fxBlockOwned[b.owner] || 1) - 1;
  if (n > 0) fxBlockOwned[b.owner] = n; else delete fxBlockOwned[b.owner];
  if (fxRails.size) fxrDropRail(fxKeyOf(b.x, b.y + 1, b.z));   // ★ver.29：下のブロックが無くなったら、上の線路も外す
  return true;
}
function fxBlockSnapshot() {   // いまの全部（参加した人・つなぎ直した人に送る）
  const now = Date.now(), list = [], broken = [];
  fxBlocks.forEach((b) => { list.push([b.x, b.y, b.z, b.kind]); });
  fxMapBroken.forEach((at, key) => { broken.push([key, Math.max(0, at - now)]); });
  return { list: list, broken: broken, restoreMs: FX_MAP_RESTORE_MS };
}
function fxMapBreakKeys(keys) {   // 壊れた建物として記録する。新しく壊れた分のキーだけを返す
  const out = [], at = Date.now() + FX_MAP_RESTORE_MS;
  keys.forEach((k) => { if (!fxMapBroken.has(k)) { fxMapBroken.set(k, at); out.push(k); } });
  return out;
}
function fxBlocksResetAll() {   // 誰もいなくなったら、ブロックも壊れた建物も、はじめの状態に戻す（★ver.49：買われている土地の中のブロック・チェストは残す）
  const keep = [];
  if (LAND_ON) fxBlocks.forEach((b, key) => { if (keepAt(b.x, b.y, b.z)) keep.push([key, b]); });
  fxBlocks.clear();
  digCols.clear();
  for (const k of Object.keys(fxBlockOwned)) delete fxBlockOwned[k];
  keep.forEach((e) => { fxBlocks.set(e[0], e[1]); fxBlockOwned[e[1].owner] = (fxBlockOwned[e[1].owner] || 0) + 1; });
  Array.from(fxBoxes.keys()).forEach((k) => { if (!fxBlocks.has(k)) fxBoxes.delete(k); else fxBoxes.get(k).view.clear(); });
  fxMapBroken.clear(); try { stLost(); } catch (e) {} MN.resync = true;   // ★ver.77

}
// ---------- ★ver.28：地面を、1ブロックずつ掘る（草→土→石→深層岩）。掘った所はここで覚えて、20分たったら元に戻す ----------
// ---- 地面のブロックの種類と、爆発の穴の形（クライアントとサーバーで同じ計算にするための部分） ----
// 地面は「升目（x,z）ごとに、上から64層」。層 L＝上から数えた層（0＝草ブロック）。掘った層は、升目ごとの2つの数（lo＝層0〜31、hi＝層32〜63）のビットで覚える
const DIG_MAXD = 64, DIG_STONE = 20;
const DIG_KINDS = ['grass', 'dirt', 'stone', 'deepslate', 'bedrock'];
function digHash(ix, iz) { let h = Math.imul(ix, 73856093) ^ Math.imul(iz, 19349663); h = Math.imul(h ^ (h >>> 13), 1274126177); return (h ^ (h >>> 16)) >>> 0; }
function digDirtT(ix, iz) { return 3 + digHash(ix >> 2, iz >> 2) % 3; }   // 土の厚さ（3〜5。4×4の升目ごとに同じ）
function digKindIdx(ix, iz, L) {   // 層 L の種類 → 0草 1土 2石 3深層岩 4岩盤
  if (L <= 0) return 0;
  const T = digDirtT(ix, iz);
  if (L <= T) return 1;
  if (L <= T + DIG_STONE) return 2;
  if (L < DIG_MAXD) return 3;
  return 4;
}
function digCtz(x) { x >>>= 0; if (!x) return 32; return 31 - Math.clz32(x & -x); }
function digTopRun(lo, hi) {   // 上から何層、続けて掘れているか（0〜64）
  lo >>>= 0; hi >>>= 0;
  if (lo !== 0xFFFFFFFF) return digCtz(~lo >>> 0);
  if (hi !== 0xFFFFFFFF) return 32 + digCtz(~hi >>> 0);
  return 64;
}
function digBlastCells(x, y, z, R, maxD, maxCols, cb) {   // 爆発（中心 x,y,z・半径 R）の球にかかる層を、升目ごとに cb(ix, iz, lo, hi) で渡す
  const R2 = R * R; let n = 0;
  for (let ix = Math.floor(x - R); ix <= Math.floor(x + R); ix++) {
    for (let iz = Math.floor(z - R); iz <= Math.floor(z + R); iz++) {
      const ddx = ix + 0.5 - x, ddz = iz + 0.5 - z, h2 = ddx * ddx + ddz * ddz;
      if (h2 > R2) continue;
      const s = Math.sqrt(R2 - h2), c = -y - 0.5;      // 層 L の中心の高さ＝ -L-0.5 。球の中に入るのは  c-s <= L <= c+s
      const a = Math.max(0, Math.ceil(c - s)), b = Math.min(maxD - 1, DIG_MAXD - 1, Math.floor(c + s));
      if (b < a) continue;
      let lo = 0, hi = 0;
      for (let L = a; L <= b; L++) { if (L < 32) lo |= (1 << L); else hi |= (1 << (L - 32)); }
      if (++n > maxCols) return;
      cb(ix, iz, lo >>> 0, hi >>> 0);
    }
  }
}

const DIG_ON = IS_MAIN || !!WCFG.blocks;        // ブロックが使えるワールドだけ、地面も掘れる
const DIG_HALF = 300, DIG_N = DIG_HALF * 2, DIG_ZMAX = 944;   // ★ver.55：DIG_ZMAX＝南の土地エリアまで（クライアント fx53 と同じ数字に）     // ★クライアント(fx53)の DIG_HALF と同じ数字に（掘れる範囲：中心から ±300m）
const DIG_RESTORE_MS = 20 * 60 * 1000;          // ★クライアントの DIG_RESTORE_MS と同じ数字に（最後に掘ってから、元に戻るまで）
const DIG_TOWER_R = 16, DIG_REACH = 14, DIG_MAX_COLS = 40000;   // 塔のまわりの掘れない半径／届く距離／掘れていられる升目の合計
const DIG_BLAST_R = 14, DIG_BLAST_D = 10, DIG_BLAST_COLS = 700, DIG_BLAST_MIN_R = 2;   // ★クライアントと同じ数字に（爆発の穴）
const digCols = new Map();                      // 掘れている升目：番号 → { lo: 層0〜31のビット, hi: 層32〜63のビット, t: 最後に変わった時刻 }（ビット1＝掘って空気）
function digIdx(ix, iz) { return (iz + DIG_HALF) * DIG_N + (ix + DIG_HALF); }
function digInGrid(ix, iz) { return ix >= -DIG_HALF && ix < DIG_HALF && iz >= -DIG_HALF && iz < DIG_ZMAX; }
function digLandOk(p, ix, iz) { if (!digInGrid(ix, iz) || !landInPlot(ix + 0.5, iz + 0.5)) return false; const l = landAt(ix + 0.5, iz + 0.5); return !!l && landMay(l, p, 'build', ix, 0, iz); }   // ★ver.55：自分の土地（建築OK）なら掘れる
function digBitOf(c, L) { return !!c && (L < 32 ? ((c.lo >>> L) & 1) === 1 : ((c.hi >>> (L - 32)) & 1) === 1); }
function digAirAt(x, y, z) {   // ブロックの升目 (x,y,z) が、掘って空気になっているか（y は floor(高さ)。y=-1 が上から1層目）
  if (y >= 0 || !digInGrid(x, z)) return false;
  const L = -y - 1; return L < DIG_MAXD && digBitOf(digCols.get(digIdx(x, z)), L);
}
function digInField(ix, iz) { const L = Math.min(DIG_HALF - 2, FX_BLOCK_HALF - 1); return ix + 0.5 > -L && ix + 0.5 < L && iz + 0.5 > -L && iz + 0.5 < L; }
function digTower(ix, iz) { return Math.abs(ix + 0.5 - ONLINE_TOWER.x) < DIG_TOWER_R && Math.abs(iz + 0.5 - ONLINE_TOWER.z) < DIG_TOWER_R; }
function digBroadcast(q) { for (let i = 0; i < q.length; i += 8000) io.emit('fxDigSet', { a: q.slice(i, i + 8000) }); }   // q＝[ix, iz, lo, hi, ...]
function digSendAll(sock) {   // いまの穴を、ぜんぶ送る（入った時・つなぎ直した時）
  const a = []; let first = true;
  const flush = () => { sock.emit('fxDigList', { reset: first, a: a.splice(0, a.length) }); first = false; };
  digCols.forEach((c, idx) => { a.push(idx % DIG_N - DIG_HALF, Math.floor(idx / DIG_N) - DIG_HALF, c.lo, c.hi); if (a.length >= 8000) flush(); });
  if (first || a.length) flush();
}
function digRailsOnTopOf(ix, iz, L) {   // 層 L のブロックの上に乗っている線路（掘ったら、浮かないよう外す）
  if (fxRails.size && fxrDropRail(fxKeyOf(ix, 0 - L, iz))) return true; return false;
}
setInterval(() => {   // 5秒ごとに、20分たった所を元に戻す（中に置かれたブロック・線路・トロッコも消える）
  if (!digCols.size) return;
  const now = Date.now(), due = [];
  digCols.forEach((c, idx) => { if (now - c.t >= DIG_RESTORE_MS && idx < DIG_N * DIG_N) due.push(idx); });   // ★ver.55：土地の穴は元に戻さない
  if (!due.length) return;
  const quads = [], keys = [], dueSet = new Set(due);
  due.forEach((idx) => {
    digCols.delete(idx);
    const ix = idx % DIG_N - DIG_HALF, iz = Math.floor(idx / DIG_N) - DIG_HALF;
    quads.push(ix, iz, 0, 0);
    if (fxBlocks.size) { for (let y = -1; y >= -DIG_MAXD; y--) { const k = fxKeyOf(ix, y, iz); if (fxBlockRemoveKey(k)) keys.push(k); } }
    if (fxRails.size) { for (let y = -1; y >= -DIG_MAXD; y--) fxrDropRail(fxKeyOf(ix, y, iz)); }
  });
  if (fxCarts.size) fxCarts.forEach((cart, id) => { if (cart.y < 0 && dueSet.has(digIdx(Math.floor(cart.x), Math.floor(cart.z)))) { fxCarts.delete(id); io.to(GAME_ROOM).emit('fxrCartGone', { id: id }); } });
  digBroadcast(quads);
  for (let i = 0; i < keys.length; i += 300) io.emit('fxBlockRemove', { keys: keys.slice(i, i + 300), fx: false });
}, 5000);
// ---------- ★ver.35：街（fx72）の建物の箱 → Bot が建物をすり抜けない・壁ごしに撃たない ----------
const fxPetLast = new Map();   // ★ver.38：ペットの最後の状態（socket.id → 配った内容）
const fxCarLast = new Map(); const fxCarSeat = new Map();   // ★ver.37：助手席（運転する人のid → 助手席の人のid）     // ★ver.36：車の最後の状態（socket.id → 配った内容）
let fxCity = null;                 // { boxes: [[x0,x1,y0,y1,z0,z1], ...], grid: Map('gx,gz' → [番号...]), stamp, mark }
const FX_CITY_CELL = 16, FX_CITY_INNER = 110;
function fxCitySet(list, strict) {
  const boxes = [], grid = new Map();
  for (const b of list) {
    if (!Array.isArray(b) || b.length !== 6) continue;
    const q = b.map(Number);
    if (!q.every(Number.isFinite) || !(q[1] > q[0] && q[3] > q[2] && q[5] > q[4])) continue;
    if (Math.abs(q[0]) > 2000 || Math.abs(q[1]) > 2000 || Math.abs(q[4]) > 2000 || Math.abs(q[5]) > 2000 || q[2] < -60 || q[3] > 500) continue;
    if (q[1] - q[0] > 300 || q[5] - q[4] > 300) continue;   // 大きすぎる箱は使わない
    if (strict && q[1] > -FX_CITY_INNER && q[0] < FX_CITY_INNER && q[5] > -FX_CITY_INNER && q[4] < FX_CITY_INNER) return -1;   // Owner 以外：真ん中の戦場をふさぐ箱があったら、全部使わない
    const n = boxes.length; boxes.push(q);
    for (let gx = Math.floor(q[0] / FX_CITY_CELL); gx <= Math.floor(q[1] / FX_CITY_CELL); gx++) for (let gz = Math.floor(q[4] / FX_CITY_CELL); gz <= Math.floor(q[5] / FX_CITY_CELL); gz++) { const k = gx + ',' + gz; let a = grid.get(k); if (!a) grid.set(k, a = []); a.push(n); }
  }
  fxCity = boxes.length ? { boxes: boxes, grid: grid, stamp: new Int32Array(boxes.length), mark: 0 } : null;
  return boxes.length;
}
function fxCityAt(x, z, botY) {   // Bot の体（足 = botY−1.3、高さ1.8、半径0.45）が、建物の箱に重なっているか
  if (!fxCity) return false;
  const a = fxCity.grid.get(Math.floor(x / FX_CITY_CELL) + ',' + Math.floor(z / FX_CITY_CELL)); if (!a) return false;
  const feet = (typeof botY === 'number' ? botY : 1.3) - 1.3, r = 0.45;
  for (let i = 0; i < a.length; i++) { const q = fxCity.boxes[a[i]]; if (x > q[0] - r && x < q[1] + r && z > q[4] - r && z < q[5] + r && q[3] > feet + 0.4 && q[2] < feet + 1.8) return true; }
  return false;
}
function fxCityLine(ax, ay, az, bx, by, bz) {   // 2点の間に、建物の箱があるか
  if (!fxCity) return false;
  const dx = bx - ax, dy = by - ay, dz = bz - az, C = FX_CITY_CELL;
  const gx0 = Math.floor(Math.min(ax, bx) / C), gx1 = Math.floor(Math.max(ax, bx) / C), gz0 = Math.floor(Math.min(az, bz) / C), gz1 = Math.floor(Math.max(az, bz) / C);
  if ((gx1 - gx0 + 1) * (gz1 - gz0 + 1) > 400) return false;
  const mk = ++fxCity.mark;
  for (let gx = gx0; gx <= gx1; gx++) for (let gz = gz0; gz <= gz1; gz++) {
    const a = fxCity.grid.get(gx + ',' + gz); if (!a) continue;
    for (let i = 0; i < a.length; i++) {
      const n = a[i]; if (fxCity.stamp[n] === mk) continue; fxCity.stamp[n] = mk;
      const q = fxCity.boxes[n]; let t0 = 0, t1 = 1, ok = true;
      for (let ax3 = 0; ax3 < 3 && ok; ax3++) {
        const o = ax3 === 0 ? ax : ax3 === 1 ? ay : az, d = ax3 === 0 ? dx : ax3 === 1 ? dy : dz, lo = q[ax3 * 2] + 0.05, hi = q[ax3 * 2 + 1] - 0.05;
        if (Math.abs(d) < 1e-9) { if (o <= lo || o >= hi) ok = false; }
        else { let u = (lo - o) / d, v = (hi - o) / d; if (u > v) { const w = u; u = v; v = w; } if (u > t0) t0 = u; if (v < t1) t1 = v; if (t0 >= t1) ok = false; }
      }
      if (ok) return true;
    }
  }
  return false;
}
function fxBotBlocked(x, z, y) {   // その場所（Botの体の大きさ）に、ブロックが重なっているか
  if (fxCityAt(x, z, y)) return true;   // ★ver.35：街の建物
  if (!fxBlocks.size) return false;
  const y0 = Math.floor(y - 1.0), y1 = Math.floor(y + 1.1), r = 0.45;
  const xs = [Math.floor(x - r), Math.floor(x + r)], zs = [Math.floor(z - r), Math.floor(z + r)];
  for (const cx of xs) for (const cz of zs) for (let cy = y0; cy <= y1; cy++) { if (fxBlocks.has(fxKeyOf(cx, cy, cz))) return true; }
  return false;
}
function fxLineBlocked(ax, ay, az, bx, by, bz) {   // 2点の間（弾の通り道）に、ブロックがあるか
  if (fxCityLine(ax, ay, az, bx, by, bz)) return true;   // ★ver.35：街の建物ごしには撃たない
  if (!fxBlocks.size) return false;
  const dx = bx - ax, dy = by - ay, dz = bz - az, len = Math.sqrt(dx * dx + dy * dy + dz * dz);
  const n = Math.min(200, Math.ceil(len / 0.4));
  for (let i = 1; i < n; i++) {
    const t = i / n;
    if (fxBlocks.has(fxKeyOf(Math.floor(ax + dx * t), Math.floor(ay + dy * t), Math.floor(az + dz * t)))) return true;
  }
  return false;
}

// ---------- ★ver.15：ドロップアイテム（地面に落ちている物。ゲームに入っている全員の画面に出る） ----------
const FX_DROP_LIFETIME_MS = 150 * 1000;   // 落ちている時間（★クライアントの FX21_LIFETIME_S と同じ数字に）
const FX_DROP_MAX = 400;                  // 地面に落ちていられる合計（超えたら古い物から消える）
const FX_DROP_PER_EVENT = 60;             // 1回の知らせで落とせる数
const FX_DROP_PICK_REACH = 8;             // 拾う時：サーバーが知っている位置から、この距離(m)まで（通信の遅れの余裕を含む）
const FX_DROP_ID_RE = /^[a-z0-9_]{1,32}$/;
const FX_DROP_DENY_RE = /^(item_)?(banrod|godrifle|kami_.*|gm_(star|seal|holy)_[1-5]|pro(nuke|stab|railgun|remote|meteor|rod|blackhole|sweep|freeze|thunder|carpet|tsunami|quake|volcano|stars|tornado)|pro[dx]_[a-z]+|aa_[a-z]+)$/;   // ★ver.52：とても強い魔導書も
const FX_PROT_RE = /^(item_)?(plane_kit|plane_bomb|heli_kit|heli_missile|plane_kit_(jet|stunt|heavy)|heli_kit_(scout|gunship|rescue))$/;   // ★ver.24：「コマンド・落とし物・宝箱以外では手に入らない」アイテム（増やす時は、クライアント fx49 の GD_ITEMS にも同じものを足してください）
function fxProtDropOk(socket, p, it, src) {   // 守るアイテムを「落とし物」に出していいか：やられた直後／箱をこわした直後（1つにつき1個）／拾った直後の戻し（1回）だけ。それ以外は出せない
  if (!it || typeof it !== 'object') return true;
  const id = String(it.id || ''); if (!FX_PROT_RE.test(id)) return true;
  const now = Date.now(), pid = id.replace(/^item_/, '');
  let ok = false;
  if (src === 'death') ok = !!(p.lastDeath && now - p.lastDeath.at < 8000);
  else if (src === 'crate') { if (p.crateAt && now - p.crateAt < 6000) { p.crateAt = 0; ok = true; } }
  else if (src === 'trash') { const g = p.gotProt; if (g && g.id === pid && !g.used && now - g.at < 4000) { g.used = true; ok = true; } }
  if (ok) { it.n = Math.min(Math.max(1, Number(it.n) || 1), 20); return true; }
  fxViolation(socket, p, '許可のない保護アイテムの落とし物: ' + id + '（' + src + '）');
  return false;
}
const fxDrops = new Map();                // 番号 → 落とし物
let fxDropSeq = 0;
function fxDropPublic(r) { return { did: r.did, k: r.k, id: bgMask(r.id), n: r.n, am: r.am, at: r.at, x: r.x, y: r.y, z: r.z, s: r.s, src: r.src, rare: r.rare, wl: r.wl | 0 }; }
function fxDropClean(d, src, sid) {   // クライアントから来た落とし物を点検して、正しい形にする（変なものは null）
  if (!d || typeof d !== 'object') return null;
  const k = String(d.k || ''), id = String(d.id || '');
  if (k !== 'w' && k !== 'i' && k !== 'a' && k !== 'm') return null;
  if (!FX_DROP_ID_RE.test(id) || !uidOk(id)) return null;   // ★ver.68：🔢
    if (FX_DROP_DENY_RE.test(id)) return null;
  const x = Number(d.x), y = Number(d.y), z = Number(d.z);
  if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) return null;
  if (Math.abs(x) > 1000 || Math.abs(z) > 1000 || y < -60 || y > NETHER_Y + 300) return null;
  return {
    did: 0, k: k, id: id, n: Math.round(num(d.n, 1, 99, 1)), am: Math.round(num(d.am, 0, 9999, 0)), at: d.at === 'omni' ? 'omni' : '',
    x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100, z: Math.round(z * 100) / 100, s: sid, src: src, rare: d.rare ? 1 : 0, born: Date.now()
  };
}
function fxDropMakeRoom(n) {   // 入りきらない時は、古い物から消す
  const gone = [];
  while (fxDrops.size + n > FX_DROP_MAX && fxDrops.size > 0) { const first = fxDrops.keys().next().value; fxDrops.delete(first); gone.push(first); }
  if (gone.length) io.to(GAME_ROOM).emit('fxDropGone', { ids: gone });
}

// ==========================================
// 🏠 ★ver.49：土地エリア（メインのワールドだけ）
//   マップの南の壁（z＝WORLD_HALF）のまん中から、細い道（はば8m・長さ40m）がのびて、その先の囲いが「土地エリア」
//   土地は KP で買う（期間で値段が変わる）。記録は GAS の「土地」シート（gas_land.gs が必要）。期限が切れたら、だれの物でもない場所にもどる
// ==========================================
const LAND_ON = IS_MAIN;
const LAND = { wallZ: WORLD_HALF, roadHalf: 4, x0: -140, x1: 140, z0: WORLD_HALF + 40, z1: WORLD_HALF + 320 };   // 道は z＝wallZ〜z0、土地エリアは x0〜x1・z0〜z1（★クライアントはこの数字で作ります）
const LAND_RATE = 0.25;            // 1m² ・1日あたりの KP
const LAND_DAYS = [[1, 0], [3, 0], [7, 0.1], [14, 0.15], [30, 0.25], [90, 0.35]];   // [日数, 割引]（長く買うほど安い）
const LAND_MIN_SIDE = 4, LAND_MAX_SIDE = 64;   // 1辺の長さ(m)
const LAND_MAX_PER = 3;            // 1人が持てる土地の数
const LAND_MIN_KP = 30;            // いちばん安い値段
const LAND_MAX_DAYS = 180;         // 延長しても、今から何日先までか
const LAND_DAY_MS = 86400000;
const lands = new Map();           // 土地ID → { id, ok(持ち主のID・小文字), on(持ち主の名前), x0, z0, x1, z1, until, nm, set:{enter,build,chest,pvp}, fr:[名前(小文字)] }
const landHold = [];               // 買っている途中（GAS の返事待ち）の四角。重ねて買えないように
let landReady = false, landWhy = '', landLoading = false;
function landInPlot(x, z) { return LAND_ON && x >= LAND.x0 && x <= LAND.x1 && z >= LAND.z0 && z <= LAND.z1; }
function landOnRoad(x, z) { return LAND_ON && Math.abs(x) < LAND.roadHalf + 1 && z > LAND.wallZ - 1.5 && z < LAND.z0; }
function landAt(x, z) { if (!LAND_ON || !lands.size) return null; for (const l of lands.values()) if (x >= l.x0 && x < l.x1 && z >= l.z0 && z < l.z1) return l; return null; }
function landKey(p) { return String((p && p.id) || '').trim().toLowerCase(); }
function landRole(l, p) { const k = landKey(p); if (!l || !k) return 0; if (l.ok === k) return 2; return l.fr.indexOf(String((p && p.name) || '').toLowerCase()) >= 0 ? 1 : 0; }   // 2＝持ち主 1＝許可した人
function landCan(l, p, what) { return !l || landRole(l, p) > 0 || !!l.set[what]; }
function landPrice(w, d, days) { const row = LAND_DAYS.find((r) => r[0] === days); return row ? Math.max(LAND_MIN_KP, Math.ceil(w * d * LAND_RATE * days * (1 - row[1]))) : -1; }
function landName(s, dflt) { const t = String(s == null ? '' : s).replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 20); return t || dflt; }
function landSet(o) { o = (o && typeof o === 'object') ? o : {}; return { enter: o.enter !== false, build: !!o.build, chest: !!o.chest, pvp: o.pvp !== false }; }
function landFr(a) { return (Array.isArray(a) ? a : []).map((s) => String(s || '').trim().toLowerCase().slice(0, 24)).filter((s, i, arr) => s && arr.indexOf(s) === i).slice(0, 20); }
function landRow(l) { return { id: l.id, ok: l.ok, on: l.on, x0: l.x0, z0: l.z0, x1: l.x1, z1: l.z1, until: l.until, nm: l.nm, set: l.set, fr: l.fr }; }
function landFromRow(r) {   // GAS から来た1行 → 土地（おかしな物は null）
  if (!r || typeof r !== 'object') return null;
  const x0 = Math.floor(Number(r.x0)), z0 = Math.floor(Number(r.z0)), x1 = Math.floor(Number(r.x1)), z1 = Math.floor(Number(r.z1)), until = Number(r.until);
  if (![x0, z0, x1, z1, until].every(Number.isFinite) || x1 <= x0 || z1 <= z0 || until <= Date.now()) return null;
  const id = String(r.id || '').slice(0, 24), ok = String(r.ok || '').trim().toLowerCase();
  if (!id || !ok) return null;
  return { id: id, ok: ok, on: String(r.on || '？').slice(0, 24), x0: x0, z0: z0, x1: x1, z1: z1, until: until, nm: landName(r.nm, '土地'), set: landSet(r.set), fr: landFr(r.fr) };
}
function landOverlap(x0, z0, x1, z1, skipId) {
  for (const l of lands.values()) if (l.id !== skipId && x0 < l.x1 && x1 > l.x0 && z0 < l.z1 && z1 > l.z0) return l;
  for (const h of landHold) if (x0 < h.x1 && x1 > h.x0 && z0 < h.z1 && z1 > h.z0) return { on: '（だれかが買っている途中）' };
  return null;
}
function landInfo() { return { on: LAND_ON, ready: landReady, why: landReady ? '' : landWhy, wallZ: LAND.wallZ, roadHalf: LAND.roadHalf, x0: LAND.x0, x1: LAND.x1, z0: LAND.z0, z1: LAND.z1, rate: LAND_RATE, days: LAND_DAYS, minSide: LAND_MIN_SIDE, maxSide: LAND_MAX_SIDE, maxPer: LAND_MAX_PER, minKp: LAND_MIN_KP, maxDays: LAND_MAX_DAYS }; }
function landPubFor(p) {   // その人に見せる形（持ち主の ID は送らない。設定と許可する人は、持ち主にだけ）
  const out = [];
  lands.forEach((l) => {
    const role = landRole(l, p), o = { id: l.id, x0: l.x0, z0: l.z0, x1: l.x1, z1: l.z1, on: l.on, nm: l.nm, mine: role === 2, fr: role === 1, en: role > 0 || l.set.enter, bu: role > 0 || l.set.build, ch: role > 0 || l.set.chest, pvp: l.set.pvp };
    if (role === 2) { o.until = l.until; o.set = l.set; o.frs = l.fr; }
    const rm = roomPub(l, p); if (rm) { o.rm = rm; if (!o.en && rm.some((r) => r.me)) o.en = true; }   // ★ver.80
    out.push(o);
  });
  return out;
}
function landSendTo(sid) { const p = players[sid]; if (!p || !LAND_ON) return; io.to(sid).emit('fxLandList', { info: landInfo(), lands: landPubFor(p), now: Date.now() }); }
function landBroadcast() { if (!LAND_ON) return; Object.keys(players).forEach(landSendTo); if (SAVE.ready) saveDirty(); }
async function landLoad() {   // GAS から、いま有効な土地を読みこむ（起動した時・読めていない間は30秒ごと）
  if (!LAND_ON || landLoading) return;
  if (!GAS_URL) { landWhy = 'GAS_URL がないので、土地を使えません'; return; }
  landLoading = true;
  try {
    const j = await fxGasPost({ action: 'fpsLandList', secret: TRADE_SECRET }, 20000);
    if (j && j.status === 'success' && Array.isArray(j.list)) {
      lands.clear();
      j.list.forEach((r) => { const l = landFromRow(r); if (l) lands.set(l.id, l); });
      const first = !landReady; landReady = true; landWhy = '';
      if (first) console.log('[土地] 読みこみ：' + lands.size + ' 件');
      if (first) saveLoad().catch(() => {});   // ★ver.50
      landBroadcast();
    } else landWhy = (j && j.msg) ? 'GAS：' + String(j.msg).slice(0, 80) : 'GAS が古いので、土地を保存できません（KP_GAS.gs を新しい物にしてください）';
  } catch (e) { landWhy = 'GAS につながりません'; }
  finally { landLoading = false; }
}
function landSweep() {   // 期限が切れた土地を消す ／ 入れない土地の中にいる人を外に出す
  const now = Date.now(); let ch = false;
  lands.forEach((l, id) => { if (l.until <= now) { lands.delete(id); if (ROOMS.delete(id)) rmDirty(); ch = true; } });
  if (ch) landBroadcast();
  for (const sid of Object.keys(players)) {
    const p = players[sid]; if (!p || p.y >= NETHER_Y) continue;
    const L = landAt(p.x, p.z);
    if (L && !landMay(L, p, 'enter', p.x, p.y - 1.2, p.z)) { p.landIn = (p.landIn || 0) + 1; if (p.landIn >= 2) { p.landIn = 0; const r = roomAt(L, p.x, p.y - 1.2, p.z); io.to(sid).emit(r && !r.set.enter && landMay(L, p, 'enter', L.x0 - 9, 0, 0) ? 'fxRoomOut' : 'fxLandOut', { id: L.id, on: L.on, r: r ? r.id : '' }); } }   // ★ver.80：部屋
    else p.landIn = 0;
  }
}
if (LAND_ON) { setTimeout(() => { landLoad().catch(() => {}); }, 2500); setInterval(() => { if (!landReady) landLoad().catch(() => {}); }, 30000); setInterval(landSweep, 2000); }

// ==========================================
// 🔑 ★ver.80：土地の中の「部屋」（マンションなど。土地の中なら、いくつでも。main.js の fx111 が必要）
//   ・土地の持ち主が、箱の形（x・y・z）で えらんで、管理する人を決める。その人は その部屋の中だけ、自由にいじれる
//   ・土地の持ち主と「許可する人」は、どの部屋でもいじれる ／ 部屋の人は、廊下など ほかの所はいじれない（通るのは いつでもOK）
//   ・記録は「サーバー保存」の rooms（GAS の変更はいらない）。人は、名前と ID（ID はサーバーの中だけ。画面には送らない）
// ==========================================
const ROOM_MAX = 500, ROOM_FR = 12;   // 1つの土地に作れる部屋の数・いっしょに使う人の数
const ROOMS = new Map(), RMS = { dirty: false, t: null, seq: 0 };   // 土地ID → [{ id, nm, b:[x0,y0,z0,x1,y1,z1], o:{n,k}|null, f:[{n,k}], set:{enter,build,chest} }]
const rmLow = (s) => String(s == null ? '' : s).trim().toLowerCase();
function rmWho(name) {   // 名前 → { n, k }。今つないでいる人なら、ID もいっしょに覚える（名前を変えても そのまま使える）
  const n = String(name == null ? '' : name).replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 24); if (!n) return null;
  for (const s of Object.keys(players)) { const q = players[s]; if (q && rmLow(q.name) === rmLow(n)) return { n: String(q.name).slice(0, 24), k: landKey(q) }; } return { n: n, k: '' };
}
function rmIs(w, p) {   // この人か（はじめて来た時に、ID を覚える）
  if (!w || !p) return false; const k = landKey(p); if (!k) return false; if (w.k) return w.k === k; if (rmLow(w.n) !== rmLow(p.name)) return false; w.k = k; rmDirty(); return true;
}
function roomRole(r, p) { return !r || !p ? 0 : rmIs(r.o, p) ? 2 : r.f.some((w) => rmIs(w, p)) ? 1 : 0; }   // 2＝部屋の管理者 1＝いっしょに使う人
function roomAt(l, x, y, z) { const L = l && ROOMS.get(l.id); if (!L) return null; x = Math.floor(x); y = Math.floor(y); z = Math.floor(z); for (let i = 0; i < L.length; i++) { const b = L[i].b; if (x >= b[0] && x < b[3] && y >= b[1] && y < b[4] && z >= b[2] && z < b[5]) return L[i]; } return null; }
function pzAt(x, y, z) { const l = landAt(x + 0.5, z + 0.5); return (l && roomAt(l, x, y, z)) || l; }   // ピストン用：部屋の外へは押し出さない
function landMay(l, p, what, x, y, z) {   // この場所で、してもいいか
  if (!l || landRole(l, p) > 0) return true; const r = roomAt(l, x, y, z), L = ROOMS.get(l.id);
  if (what === 'enter') { const any = !!L && L.some((q) => roomRole(q, p) > 0); if (!any && !l.set.enter) return false; return !r || r.set.enter || roomRole(r, p) > 0; }
  if (!r) return !!l.set[what]; return roomRole(r, p) > 0 || !!r.set[what];
}
function landMayLock(l, p, x, y, z) {   // 南京錠：部屋のドアは、かべの中（部屋のすぐ外）にあるので、となりが自分の部屋なら付けられる
  return landMay(l, p, 'build', x, y, z) || [[1, 0], [-1, 0], [0, 1], [0, -1]].some((d) => { const r = roomAt(l, x + d[0], y, z + d[1]) || roomAt(l, x + d[0], y + 1, z + d[1]); return !!r && roomRole(r, p) > 0; });
}
function landWho(l, x, y, z) { const r = roomAt(l, x, y, z); return r ? 'ここは「' + r.nm + '」' + (r.o ? '（' + r.o.n + ' さんの部屋）' : '（' + l.on + ' さんの土地）') + 'です' : 'ここは ' + l.on + ' さんの土地です'; }
function roomPub(l, p) {
  const L = ROOMS.get(l.id); if (!L || !L.length) return undefined; const own = landRole(l, p);
  return L.map((r) => { const q = roomRole(r, p), o = { id: r.id, nm: r.nm, b: r.b, o: r.o ? r.o.n : '', me: q, en: own > 0 || q > 0 || r.set.enter, bu: own > 0 || q > 0 || r.set.build, ch: own > 0 || q > 0 || r.set.chest }; if (own === 2 || q === 2) { o.set = r.set; o.f = r.f.map((w) => w.n); } return o; });
}
function rmDirty() { RMS.dirty = true; if (!RMS.t) RMS.t = setTimeout(() => { RMS.t = null; rmFlush().catch(() => {}); }, 8000); }
function rmDump() { const o = {}; ROOMS.forEach((L, id) => { if (L.length && lands.has(id)) o[id] = L.map((r) => [r.id, r.nm, r.b, r.o, r.f, [r.set.enter ? 1 : 0, r.set.build ? 1 : 0, r.set.chest ? 1 : 0]]); }); return JSON.stringify({ v: 1, r: o }); }
async function rmFlush() { if (!RMS.dirty) return true; if (!SAVE.ready) { if (!RMS.t) RMS.t = setTimeout(() => { RMS.t = null; rmFlush().catch(() => {}); }, 30000); return false; } RMS.dirty = false; const ok = await srvSet('rooms', rmDump()).catch(() => false); if (!ok) { RMS.dirty = true; if (!RMS.t) RMS.t = setTimeout(() => { RMS.t = null; rmFlush().catch(() => {}); }, 60000); } return ok; }
function rmRestore(s) {
  let d = null; try { d = JSON.parse(s || 'null'); } catch (e) { return 0; } if (!d || !d.r || typeof d.r !== 'object') return 0; let n = 0; const w = (q) => q && typeof q === 'object' && q.n ? { n: String(q.n).slice(0, 24), k: rmLow(q.k) } : null;
  Object.keys(d.r).forEach((id) => { const l = lands.get(id); if (!l || !Array.isArray(d.r[id])) return; const L = []; d.r[id].forEach((e) => { if (!Array.isArray(e) || !Array.isArray(e[2]) || L.length >= ROOM_MAX) return; const b = rmBox(l, e[2]); if (typeof b === 'string') return; const t = e[5] || [1, 0, 0]; L.push({ id: String(e[0]).slice(0, 12), nm: landName(e[1], '部屋'), b: b, o: w(e[3]), f: (Array.isArray(e[4]) ? e[4] : []).map(w).filter(Boolean).slice(0, ROOM_FR), set: { enter: !!t[0], build: !!t[1], chest: !!t[2] } }); n++; }); if (L.length) ROOMS.set(id, L); }); return n;
}
function rmBox(l, a) {   // 箱を点検（だめなら理由の文字）
  const v = (Array.isArray(a) ? a : []).slice(0, 6).map((q) => Math.floor(Number(q))); if (v.length < 6 || !v.every(Number.isFinite)) return '範囲がおかしいです'; const b = [Math.min(v[0], v[3]), Math.min(v[1], v[4]), Math.min(v[2], v[5]), Math.max(v[0], v[3]), Math.max(v[1], v[4]), Math.max(v[2], v[5])];
  if (b[3] <= b[0] || b[4] <= b[1] || b[5] <= b[2]) return '範囲がおかしいです'; if (b[0] < l.x0 || b[3] > l.x1 || b[2] < l.z0 || b[5] > l.z1) return '土地の外にはみ出しています'; if (b[1] < -64 || b[4] > FX_BLOCK_MAX_Y + 1) return '高すぎるか、低すぎます'; return b;
}
function rmHit(l, b, skip) { const L = ROOMS.get(l.id) || []; return L.find((r) => r.id !== skip && b[0] < r.b[3] && b[3] > r.b[0] && b[1] < r.b[4] && b[4] > r.b[1] && b[2] < r.b[5] && b[5] > r.b[2]) || null; }
function rmPeople(a) { const out = []; (Array.isArray(a) ? a : []).slice(0, ROOM_FR).forEach((n) => { const w = rmWho(n); if (w && !out.some((q) => rmLow(q.n) === rmLow(w.n))) out.push(w); }); return out; }
function rmKeep(old, w) { return w && old && !w.k && old.k && rmLow(old.n) === rmLow(w.n) ? old : w; }   // いない人の ID は、前に覚えた物を使う
function rmOn(socket, d) {   // op: put（作る・直す。土地の持ち主）/ mine（部屋の管理者が、名前・設定・いっしょに使う人を変える）/ del
  const p = players[socket.id], l = d && lands.get(String(d.land || '')), op = String((d && d.op) || ''), res = (ok, msg, ex) => socket.emit('fxRoomRes', Object.assign({ op: op, ok: ok, msg: msg }, ex || {}));
  if (!p || !LAND_ON) return; if (!l) return res(false, 'その土地は、もうありません'); if (!SAVE.ready) return res(false, 'サーバーの記録を読みこみ中です。少しまってから、もう一度'); if (!fxRate(p, 'room', 2, 8)) return res(false, '少しまってから、もう一度');
  const own = landRole(l, p) === 2, L = ROOMS.get(l.id) || [], id = String(d.id || ''), r = L.find((q) => q.id === id) || null, st = (o) => ({ enter: !o || o.enter !== false, build: !!(o && o.build), chest: !!(o && o.chest) });
  if (op === 'del') { if (!own) return res(false, '消せるのは、土地の持ち主だけです'); if (!r) return res(false, 'その部屋は、もうありません'); L.splice(L.indexOf(r), 1); if (!L.length) ROOMS.delete(l.id); rmDirty(); landBroadcast(); return res(true, '「' + r.nm + '」を消しました（ブロックは残ります）'); }
  if (op === 'mine') {
    if (!r || (!own && roomRole(r, p) !== 2)) return res(false, 'この部屋の管理者ではありません'); r.nm = landName(d.nm, r.nm); r.set = st(d.set); const f = rmPeople(d.f); r.f = f.map((w) => rmKeep(r.f.find((q) => rmLow(q.n) === rmLow(w.n)), w)); rmDirty(); landBroadcast(); return res(true, '「' + r.nm + '」の設定を保存しました', { id: r.id });
  }
  if (op === 'put') {
    if (!own) return res(false, '部屋を決められるのは、土地の持ち主だけです'); if (id && !r) return res(false, 'その部屋は、もうありません'); if (!r && L.length >= ROOM_MAX) return res(false, '部屋は、1つの土地に ' + ROOM_MAX + ' こまでです');
    const b = rmBox(l, d.b); if (typeof b === 'string') return res(false, b); const h = rmHit(l, b, id); if (h) return res(false, '「' + h.nm + '」と重なっています'); const o = rmWho(d.o), was = r && r.o, q = r || { id: 'r' + Date.now().toString(36) + (RMS.seq = (RMS.seq + 1) % 1296).toString(36), f: [] };
    q.nm = landName(d.nm, q.nm || '部屋 ' + (L.length + 1)); q.b = b; q.o = rmKeep(was, o); q.set = st(d.set); const f = rmPeople(d.f); q.f = f.map((w) => rmKeep(q.f.find((e) => rmLow(e.n) === rmLow(w.n)), w)); if (!r) { L.push(q); ROOMS.set(l.id, L); } rmDirty(); landBroadcast();
    res(true, r ? '「' + q.nm + '」を直しました' : '「' + q.nm + '」を作りました', { id: q.id }); if (q.o && (!was || rmLow(was.n) !== rmLow(q.o.n))) { for (const s of Object.keys(players)) if (s !== socket.id && rmIs(q.o, players[s])) io.to(s).emit('fxRoomGive', { land: l.id, id: q.id, nm: q.nm, on: l.on, ln: l.nm, b: b }); }
  }
}

// ==========================================
// 💾 ★ver.50：サーバーの保存（GAS の「サーバー保存」シート。gas_save.gs が必要）
//   ・landBlocks：買われている土地の中のブロックと、チェストの中身（変わってから20秒後・サーバーが止まる時に保存。起動したら元にもどす）
//   ・mutes：ミュートの記録
//   ※ はじめに読みこめるまでは、保存しない（空っぽで上書きしないため）
// ==========================================
const SAVE = { ready: false, loading: false, dirty: false, t: null, why: '', saving: false, mutesT: null };
async function srvGet(keys) {
  const j = await fxGasPost({ action: 'fpsSrvGet', secret: TRADE_SECRET, keys: keys }, 25000);
  if (j && j.status === 'success' && j.data && typeof j.data === 'object') return j.data;
  throw new Error((j && j.msg) ? String(j.msg) : 'GAS に「サーバー保存」の機能がありません（gas_save.gs を貼ってください）');
}
async function srvSet(key, data) { const j = await fxGasPost({ action: 'fpsSrvSet', secret: TRADE_SECRET, key: key, data: data }, 30000); return !!(j && j.status === 'success'); }
function landBlocksDump() {
  const owners = [], oi = new Map(), b = [], c = {};
  fxBlocks.forEach((blk) => {
    if (!keepAt(blk.x, blk.y, blk.z)) return;
    let i = oi.get(blk.owner); if (i === undefined) { i = owners.length; owners.push([blk.owner, blk.ownerName || '']); oi.set(blk.owner, i); }
    b.push([blk.x, blk.y, blk.z, blk.kind, i]);
  });
  fxBoxes.forEach((x, key) => { const blk = fxBlocks.get(key); if (blk && x.items.length && keepAt(blk.x, blk.y, blk.z)) c[key] = x.items.map((it) => (it.wl ? [it.k, it.id, it.n, it.am, it.at, it.wl] : [it.k, it.id, it.n, it.am, it.at])); });
  const h = [];   // ★ver.56：土地で掘った穴 [x, z, lo, hi]
  digCols.forEach((col, idx) => { if (idx < DIG_N * DIG_N) return; const ix = idx % DIG_N - DIG_HALF, iz = Math.floor(idx / DIG_N) - DIG_HALF; if (landAt(ix + 0.5, iz + 0.5) && (col.lo || col.hi)) h.push([ix, iz, col.lo >>> 0, col.hi >>> 0]); });
  const L = mechLocksOf((key) => { const q = fxParseKey(key); return !!q && keepAt(q[0], q[1], q[2]); });   // ★ver.57：南京錠
  const F = framesDump();   // ★ver.58：額縁の中身
  const S = signsDump();    // ★ver.59：看板の文字
  return JSON.stringify({ v: 1, at: Date.now(), o: owners, b: b, c: c, h: h, L: L, F: F, S: S });
}
function landBlocksRestore(json) {
  let d = null; try { d = JSON.parse(json || '{}'); } catch (e) { return 0; }
  uidScan(json);   // ★ver.68：🔢 土地のチェスト・額縁にある番号
  const own = Array.isArray(d.o) ? d.o : []; let n = 0;
  (Array.isArray(d.b) ? d.b : []).forEach((e) => {
    if (!Array.isArray(e) || e.length < 4) return;
    const x = Math.floor(Number(e[0])), y = Math.floor(Number(e[1])), z = Math.floor(Number(e[2])), kind = String(e[3]);
    if (![x, y, z].every(Number.isFinite) || !FX_BLOCK_KIND_RE.test(kind) || !keepAt(x, y, z)) return;   // 期限が切れた土地の分は、もどさない
    const key = fxKeyOf(x, y, z); if (fxBlocks.has(key)) return;
    const o = own[e[4]] || ['restored', '？'], ok = String(o[0] || 'restored');
    fxBlocks.set(key, { x: x, y: y, z: z, kind: kind, owner: ok, ownerName: String(o[1] || '？').slice(0, 24) });
    fxBlockOwned[ok] = (fxBlockOwned[ok] || 0) + 1; n++;
  });
  const cs = (d.c && typeof d.c === 'object') ? d.c : {};
  Object.keys(cs).forEach((key) => {
    const blk = fxBlocks.get(key); if (!blk || blk.kind !== BOX_KIND || !Array.isArray(cs[key])) return;
    const items = cs[key].map((a) => { const o = boxItemClean(Array.isArray(a) ? { k: a[0], id: a[1], n: a[2], am: a[3], at: a[4] } : a); if (o && o.k === 'w' && Array.isArray(a) && a[5]) o.wl = Math.max(0, Math.min(5, a[5] | 0)); return o; }).filter(Boolean).slice(0, BOX_SLOTS);
    if (items.length) { const x = fxBoxes.get(key) || { items: [], view: new Set() }; if (!x.items.length) x.items = items; fxBoxes.set(key, x); }
  });
  const hq = [];   // ★ver.56：土地の穴をもどす（期限が切れた土地の分は、もどさない）
  (Array.isArray(d.h) ? d.h : []).forEach((e) => {
    if (!Array.isArray(e) || e.length < 4) return;
    const ix = Math.floor(Number(e[0])), iz = Math.floor(Number(e[1])), lo = Number(e[2]) >>> 0, hi = Number(e[3]) >>> 0;
    if (![ix, iz].every(Number.isFinite) || !(lo || hi) || !digInGrid(ix, iz) || !landAt(ix + 0.5, iz + 0.5)) return;
    digCols.set(digIdx(ix, iz), { lo: lo, hi: hi, t: Date.now() }); hq.push(ix, iz, lo, hi);
  });
  if (hq.length) { console.log('[保存] 土地の穴 ' + (hq.length / 4) + ' 列をもどしました'); if (Object.keys(players).length) digBroadcast(hq); }
  (Array.isArray(d.L) ? d.L : []).forEach((e) => { if (!Array.isArray(e) || e.length < 2) return; const key = String(e[0]), num = String(e[1]), q = fxParseKey(key), bb = fxBlocks.get(key); if (q && /^\d{6}$/.test(num) && bb && (mkDoor(bb.kind) || bb.kind === BOX_KIND) && keepAt(q[0], q[1], q[2])) { MECH.locks.set(key, num); uidNum(num); } });   // ★ver.57
  if (MECH.locks.size && Object.keys(players).length) io.emit('fxLockList', { keys: Array.from(MECH.locks.keys()) });
  if (n && Object.keys(players).length) io.to(GAME_ROOM).emit('fxBlockList', fxBlockSnapshot()); MN.resync = true;
  try { const nf = framesRestore(d.F); if (nf) console.log('[保存] 額縁の中身 ' + nf + ' 個をもどしました'); } catch (e) { console.warn('[保存] 額縁', e && e.message); }   // ★ver.58
  try { const ns = signsRestore(d.S); if (ns) console.log('[保存] 看板の文字 ' + ns + ' 枚をもどしました'); } catch (e) { console.warn('[保存] 看板', e && e.message); }   // ★ver.59
  return n;
}
async function saveLoad() {   // 起動した時：保存してある物を読む（読めるまで1分ごとに）
  if (!IS_MAIN || SAVE.ready || SAVE.loading || !GAS_URL) return;
  SAVE.loading = true;
  try {
    const data = await srvGet(['rkkit', 'landBlocks', 'mutes', 'mine', 'gdig', 'gdsp', 'teams', 'garage', 'uids', 'mastery', 'shops', 'moon', 'rooms']);
    try { const ms = JSON.parse(data.mutes || '[]'); if (Array.isArray(ms)) ms.forEach((e) => { if (Array.isArray(e) && e[1] && e[1].until > Date.now()) mutes.set(String(e[0]), e[1]); }); fxfSaveKey(mutes); } catch (e) {}   // ★ver.63：/media の設定も
    try { const k = JSON.parse(data.rkkit || 'null'); rkkTurn(); if (k && k.d === RKK.d && Array.isArray(k.s)) k.s.forEach((x) => RKK.s.add(String(x))); } catch (e) {}   // ★ver.85
    UID.set = srvSet; const nu68 = uidRestore(data.uids); UID.trust = true;   // ★ver.68：🔢
    let n = 0; try { n = landBlocksRestore(data.landBlocks); } finally { UID.trust = false; }
    console.log('[保存] 番号つきアイテム ' + nu68 + ' 個'); MS.set = srvSet; msStart(data.mastery).then(() => { Object.keys(players).forEach((s) => msHello(s)); }).catch(() => {}); maList().catch(() => {});   // ★ver.68：⭐🖼️
    const nm = mineRestore(data.mine);   // ★ver.52
    try { const ng = gdRestore(data.gdig, data.gdsp); console.log('[保存] 地面採掘ゾーン：取り出し済み ' + ng + ' 個・使用済みID ' + GDS.spent.size + ' 個'); } catch (e) { GDS.loaded = true; console.warn('[保存] 地面採掘', e && e.message); }   // ★ver.58
    TM.set = srvSet; const nt64 = tmRestore(data.teams); console.log('[保存] チーム ' + nt64 + ' 個');   // ★ver.64
    VH.set = srvSet; const nv65 = vhRestore(data.garage); console.log('[保存] 格納庫 ' + nv65 + ' 人');   // ★ver.65
    try { UID.trust = true; const ns79 = shRestore(data.shops); console.log('[保存] ショップチェスト ' + ns79 + ' こ'); } catch (e) { console.warn('[保存] ショップ', e && e.message); } finally { UID.trust = false; }   // ★ver.79：🏷️
    if (MN_ON) { try { mnRestore(data.moon); } catch (e) { console.warn('[保存] 月', e && e.message); } }   // ★ver.79：🌙
    try { const nr80 = rmRestore(data.rooms); console.log('[保存] 部屋 ' + nr80 + ' こ'); } catch (e) { console.warn('[保存] 部屋', e && e.message); }   // ★ver.80：🔑
    SAVE.ready = true; SAVE.why = ''; if (ROOMS.size) landBroadcast();
    if (MINEP.dirty) mineSaveSoon();
    console.log('[保存] 読みこみ：土地のブロック ' + n + ' 個・ミュート ' + mutes.size + ' 件・つるはし ' + nm + ' 人');
  } catch (e) { SAVE.why = String((e && e.message) || e).slice(0, 120); console.warn('[保存] 読めません：' + SAVE.why); }
  finally { SAVE.loading = false; }
}
function saveDirty() { SAVE.dirty = true; if (!SAVE.t) SAVE.t = setTimeout(() => { SAVE.t = null; saveFlush().catch(() => {}); }, 20000); }
async function saveFlush() {
  if (!SAVE.dirty || !IS_MAIN) return true;
  if (!SAVE.ready || SAVE.saving) { if (!SAVE.t) SAVE.t = setTimeout(() => { SAVE.t = null; saveFlush().catch(() => {}); }, 30000); return false; }
  SAVE.saving = true; SAVE.dirty = false;
  let ok = false;
  try { ok = await srvSet('landBlocks', landBlocksDump()); } catch (e) { ok = false; }
  SAVE.saving = false;
  if (!ok) { SAVE.dirty = true; if (!SAVE.t) SAVE.t = setTimeout(() => { SAVE.t = null; saveFlush().catch(() => {}); }, 60000); }
  return ok;
}
if (IS_MAIN) {
  setInterval(() => { if (!SAVE.ready && landReady) saveLoad().catch(() => {}); }, 60000);
  let exiting = false;
  process.on('SIGTERM', () => {   // Render がサーバーを止める時：最後に保存してから止まる
    if (exiting) return; exiting = true;
    console.log('[保存] サーバーが止まるので、保存します…');
    const jobs = [];
    if (SAVE.ready && SAVE.dirty) jobs.push(saveFlush());
    if (SAVE.ready) jobs.push(srvSet('mutes', muteDump()).catch(() => false));
    if (SAVE.ready && TM.dirty) jobs.push(tmFlush().catch(() => false));   // ★ver.64
    if (SAVE.ready && VH.dirty) jobs.push(vhFlush().catch(() => false));   // ★ver.65
    if (BG.dirty.size || BG.stDirty) jobs.push(bgFlush().catch(() => false));   // ★ver.77
    if (SAVE.ready && SHS.dirty) jobs.push(shFlush().catch(() => false));   // ★ver.79
    if (SAVE.ready && RMS.dirty) jobs.push(rmFlush().catch(() => false));   // ★ver.80
    if (SAVE.ready && MN.flDirty) jobs.push(mnFlush().catch(() => false));   // ★ver.79：🌙
    if (UID.dirty) jobs.push(uidFlush().catch(() => false)); jobs.push(msFlush().catch(() => false));   // ★ver.68
    if (SAVE.ready && MINEP.loaded && MINEP.dirty) jobs.push(srvSet('mine', mineDump()).catch(() => false));   // ★ver.52
    if (SAVE.ready && GDS.loaded && (GDS.dirty || GDS.spDirty)) jobs.push(gdFlush().catch(() => false));   // ★ver.58
    Promise.race([Promise.all(jobs), new Promise((r) => setTimeout(r, 9000))]).finally(() => process.exit(0));
  });
}

// ==========================================
// 💬 ★ver.50：チャットの連投ブロック・ミュート
//   ・同じ言葉を続けて送ると、6回目から ほかの人に見えない（ちがうことを言うか、5秒あければ、また送れる）
//   ・1分に同じ言葉を30回以上 → 10分ミュート。ミュート中も /tell はできる
//   ・Owner：/mute 名前 理由 時間 ・ /unmute 名前 ・ /mutelist
// ==========================================
const CHAT_SAME_MAX = 5, CHAT_SAME_GAP_MS = 5000, CHAT_FLOOD_N = 30, CHAT_FLOOD_MS = 60000, CHAT_AUTO_MUTE_MS = 10 * 60000;
const mutes = new Map();   // 'i:ID' か 'n:名前' → { name, until, reason, by }
function muteKeys(p) { const k = []; if (p && p.id) k.push('i:' + String(p.id).trim().toLowerCase()); if (p && p.name) k.push('n:' + String(p.name).trim().toLowerCase()); return k; }
function muteGet(keys) { const now = Date.now(); for (const k of keys) { const m = mutes.get(k); if (m) { if (m.until > now) return m; mutes.delete(k); } } return null; }
function muteOf(p) { return muteGet(muteKeys(p)); }
function muteByName(name) { return muteGet(['n:' + String(name || '').trim().toLowerCase()]); }
function muteDump() { const now = Date.now(), out = []; mutes.forEach((m, k) => { if (m.until > now) out.push([k, m]); }); return JSON.stringify(out); }
function muteSaveSoon() { if (!IS_MAIN || !SAVE.ready) return; clearTimeout(SAVE.mutesT); SAVE.mutesT = setTimeout(() => { srvSet('mutes', muteDump()).catch(() => {}); }, 3000); }
function muteLeft(ms) { if (ms < 3600000) { const s = Math.max(1, Math.ceil(ms / 1000)); return (s >= 60 ? Math.floor(s / 60) + '分' : '') + (s % 60 || s < 60 ? s % 60 + '秒' : ''); } const m = Math.max(1, Math.ceil(ms / 60000)); return m >= 1440 ? Math.floor(m / 1440) + '日' + (Math.floor(m % 1440 / 60) ? Math.floor(m % 1440 / 60) + '時間' : '') : m >= 60 ? Math.floor(m / 60) + '時間' + (m % 60 ? (m % 60) + '分' : '') : m + '分'; }
function chatSpam(p, text) {   // '' ＝ OK ／ 'block' ＝ ほかの人に見せない ／ 'mute' ＝ 10分ミュート
  const now = Date.now(), n = String(text).toLowerCase().replace(/\s+/g, ' ').trim();
  const c = p.chatSp || (p.chatSp = { last: '', run: 0, at: 0, blk: false, hist: [] });
  c.hist.push([now, n]); while (c.hist.length && now - c.hist[0][0] > CHAT_FLOOD_MS) c.hist.shift(); if (c.hist.length > 150) c.hist.shift();
  let same = 0; for (const h of c.hist) if (h[1] === n) same++;
  const gap = now - c.at; c.at = now;
  if (same >= CHAT_FLOOD_N) { c.hist = []; c.run = 0; c.blk = false; return 'mute'; }
  if (n !== c.last || gap >= CHAT_SAME_GAP_MS) { c.last = n; c.run = 1; c.blk = false; return ''; }
  if (c.blk) return 'block';
  c.run++;
  if (c.run > CHAT_SAME_MAX) { c.blk = true; return 'block'; }
  return '';
}

// ==========================================
// 🏯 ★ver.51：ダンジョン「試練の塔」（マップの東の壁の外・まん中より南。メインのワールドだけ）
//   1F 兵舎 → 2F 倉庫 → 3F 研究所 → 屋上。階段で上っていく。上の階ほど Bot が強い
//   屋上の「🗿 塔の番人」をたおすと「🏆 宝箱」が開く（1F から階段で上ってきた人だけ。空から屋上に下りても開かない）
//   形はここで決めて、入ってきた人に送る（fxDgInfo → クライアントの fx83 が建てる）。Bot の動き・見通しもこの形で調べる
//   ダンジョンの Bot は、塔の近くにいる人にだけ送る（fxDgBots）。近くにだれもいない間は止まっている
// ==========================================
const DG_ON = IS_MAIN;
const DG_BOT_HP = [100, 120, 150, 150];          // 階ごとの Bot の体力（1F・2F・3F・屋上）
const DG_GUARD_HP = 800;                         // 🗿 塔の番人の体力
const DG_GUARD_MS = 3 * 60 * 1000;               // 番人がたおされてから、また出るまで
const DG_CHEST_MS = 4 * 60 * 1000;               // 宝箱を開けてから、また宝が入るまで
const DG_BOT_RESPAWN_MS = 30 * 1000;             // ふつうの Bot が出なおすまで
const DG_CRATE_MS = 90 * 1000;                   // 物資の箱が戻るまで
const DG_SIGHT = 38;                             // Bot が見つけられる距離(m)
const DG_GUNS = [['pistol', 'smg', 'pistol', 'shotgun'], ['smg', 'rifle', 'shotgun', 'rifle', 'pistol'], ['rifle', 'revolver', 'marksman', 'smg', 'shotgun'], ['rifle', 'marksman']];
const DG_GUARD_GUN = { gap: 1300, dmg: 8, n: 3, burstGap: 110, spread: 0.06, speed: 72, range: 42 };   // 番人の銃（ボスより少し弱い）
const DG_CHEST_WEAPONS = ['barrett', 'm79', 'flamethrower', 'katana', 'laser', 'warp', 'thunder', 'minigun', 'sniper', 'lmg', 'rocket', 'crossbow'];
const DG_CHEST_ITEMS = ['elytra', 'parachute', 'firework', 'armor_plate', 'energy_drink', 'medkit'];

function makeDG() {
  const X0 = WORLD_HALF + 1, W = 72, X1 = X0 + W, Z0 = 40, L = 200, Z1 = Z0 + L;   // 中の広さ 72m × 200m（西の壁＝マップの東の壁）
  const FY = [0, 10, 20, 30], SLAB = 2.5, TOP = 32, SW = 8;                       // 床の高さ・床の厚み・壁のてっぺん（屋上の手すり）・階段のはば
  const U = (u) => X0 + u, V = (v) => Z0 + v, r2 = (n) => Math.round(n * 100) / 100;   // 建物の中の座標（u：西→東 0〜72、v：北→南 0〜200）
  const boxes = [];   // [x0, y0, z0, x1, y1, z1, 種類]  W＝壁 G＝地面 S＝床 R＝手すり o:〜＝障害物 c＝宝箱
  const B = (x0, y0, z0, x1, y1, z1, k) => { boxes.push([r2(x0), r2(y0), r2(z0), r2(x1), r2(y1), r2(z1), k]); };
  const O = (f, u, v, w, d, h, k) => B(U(u - w / 2), FY[f], V(v - d / 2), U(u + w / 2), FY[f] + h, V(v + d / 2), k);
  const door = [V(6), V(20)], DOOR_H = 6, drop = [V(5), V(11)];
  // 外の壁（西の壁は 1F に門、屋上に降下口）
  B(X0 - 2, 0, Z0 - 2, X0, FY[3], door[0], 'W');
  B(X0 - 2, 0, door[1], X0, FY[3], Z1 + 2, 'W');
  B(X0 - 2, DOOR_H, door[0], X0, FY[3], door[1], 'W');
  B(X0 - 2, FY[3], Z0 - 2, X0, TOP, drop[0], 'W');
  B(X0 - 2, FY[3], drop[1], X0, TOP, Z1 + 2, 'W');
  B(X1, 0, Z0 - 2, X1 + 2, TOP, Z1 + 2, 'W');
  B(X0, 0, Z0 - 2, X1, TOP, Z0, 'W');
  B(X0, 0, Z1, X1, TOP, Z1 + 2, 'W');
  B(X0 - 1, -1, Z0 - 2, X1 + 2, 0, Z1 + 2, 'G');
  // 階段（A：1F→2F 東のはし ／ B：2F→3F 西のはし ／ C：3F→屋上 A の真上。どれも南へ上る）
  const st = [
    { f: 0, x0: X1 - SW, x1: X1, z0: V(176), z1: V(196) },
    { f: 1, x0: X0, x1: X0 + SW, z0: V(4), z1: V(24) },
    { f: 2, x0: X1 - SW, x1: X1, z0: V(176), z1: V(196) },
  ];
  st.forEach((s) => { s.y0 = FY[s.f]; s.y1 = FY[s.f + 1]; });
  for (let k = 1; k <= 3; k++) {   // 床（下からの階段の上はあける）
    const h = st[k - 1], y0 = FY[k] - SLAB, y1 = FY[k];
    B(X0, y0, Z0, X1, y1, h.z0, 'S');
    B(X0, y0, h.z1, X1, y1, Z1, 'S');
    if (h.x0 > X0) B(X0, y0, h.z0, h.x0, y1, h.z1, 'S');
    if (h.x1 < X1) B(h.x1, y0, h.z0, X1, y1, h.z1, 'S');
  }
  [st[0], st[2]].forEach((s) => {   // A・C：西の横壁（上の階では手すり）・上の階のあなの北の手すり・上のはしの下（すき間をうめる）
    B(s.x0 - 0.6, s.y0, s.z0, s.x0, s.y1 + 1.1, s.z1, 'W');
    B(s.x0, s.y1, s.z0 - 0.6, s.x1, s.y1 + 1.1, s.z0, 'R');
    B(s.x0, s.y0, s.z1, s.x1, s.y1 - SLAB, Z1, 'W');
  });
  { const s = st[1];   // B：東の横壁・上の階のあなの北の手すり・上のはしの面（下から入れない）
    B(s.x1, s.y0, s.z0, s.x1 + 0.6, s.y1 + 1.1, s.z1, 'W');
    B(s.x0, s.y1, s.z0 - 0.6, s.x1, s.y1 + 1.1, s.z0, 'R');
    B(s.x0, s.y0, s.z1 - 0.6, s.x1, s.y1 - 0.6, s.z1, 'W');
  }
  const CEIL = FY[1] - SLAB - FY[0];
  // 1F 兵舎：バリケード（ジグザグに進む）・柱・土のう・コンテナ
  [[23, 36], [49, 72], [23, 108], [49, 144]].forEach((a) => O(0, a[0], a[1], 46, 1, 3.2, 'o:bar'));
  [[36, 54], [10, 90], [62, 92], [36, 126], [12, 162], [46, 166]].forEach((a) => O(0, a[0], a[1], 2, 2, CEIL, 'o:pil'));
  [[16, 22], [56, 18], [22, 56], [50, 58], [44, 90], [24, 122], [54, 126], [30, 158], [58, 158]].forEach((a) => O(0, a[0], a[1], 5, 1.2, 1.2, 'o:sand'));
  O(0, 60, 50, 3, 8, 2.8, 'o:cont'); O(0, 18, 128, 8, 3, 2.8, 'o:cont');
  // 2F 倉庫：たな（通路）・コンテナ・パレット
  [14, 26, 38, 50].forEach((u) => { O(1, u, 60, 1.6, 48, 4.2, 'o:shelf'); O(1, u, 128, 1.6, 48, 4.2, 'o:shelf'); });
  O(1, 62, 118, 3, 10, 2.8, 'o:cont'); O(1, 4, 96, 3, 8, 2.8, 'o:cont');
  [[32, 94], [44, 172], [22, 170], [58, 26], [8, 46]].forEach((a) => O(1, a[0], a[1], 2.4, 2.4, 1.3, 'o:pal'));
  // 3F 研究所：ガラスのしきり・実験台・サーバーラック
  O(2, 43, 50, 58, 0.3, 3.4, 'o:glass'); O(2, 29, 95, 58, 0.3, 3.4, 'o:glass'); O(2, 43, 140, 58, 0.3, 3.4, 'o:glass');
  [[30, 34], [50, 34], [22, 72], [42, 72], [62, 78], [20, 118], [40, 118], [30, 160], [50, 162]].forEach((a) => O(2, a[0], a[1], 5, 2, 1.0, 'o:table'));
  [[62, 20], [66, 108], [8, 70], [8, 124]].forEach((a) => O(2, a[0], a[1], 1.2, 6, 2.6, 'o:rack'));
  // 屋上：室外機・土のう・給水タンク・宝箱の台
  [[14, 150], [56, 120], [20, 90], [60, 64], [12, 44]].forEach((a) => O(3, a[0], a[1], 3, 3, 2.2, 'o:ac'));
  [[36, 170], [40, 110], [30, 60], [50, 40]].forEach((a) => O(3, a[0], a[1], 5, 1.2, 1.3, 'o:sand'));
  O(3, 54, 156, 4, 4, 4.2, 'o:tank');
  O(3, 36, 12, 3.2, 3.2, 0.4, 'o:ped');
  B(U(36 - 0.9), FY[3] + 0.4, V(12 - 0.6), U(36 + 0.9), FY[3] + 1.7, V(12 + 0.6), 'c');
  // 物資の箱：[階, u, v, レア]
  const crates = [[0, 66, 28, 0], [0, 4, 62, 0], [0, 66, 116, 0], [0, 4, 136, 0],
    [1, 66, 160, 0], [1, 6, 162, 0], [1, 44, 96, 1], [1, 66, 70, 0], [1, 30, 26, 0],
    [2, 66, 38, 1], [2, 4, 108, 0], [2, 66, 126, 0], [2, 36, 186, 1]].map((c, i) => ({ id: 'dg_crate_' + i, x: U(c[1]), y: FY[c[0]], z: V(c[2]), isRare: !!c[3], alive: true, dg: c[0] + 1 }));
  // Bot：[階, u, v, 番人]
  const bts = [[0, 24, 50], [0, 58, 86], [0, 16, 116], [0, 50, 164],
    [1, 52, 186], [1, 32, 140], [1, 60, 96], [1, 20, 76], [1, 40, 24],
    [2, 40, 40], [2, 30, 82], [2, 56, 118], [2, 24, 152], [2, 48, 182],
    [3, 36, 34, 1], [3, 20, 120], [3, 50, 148]].map((b) => ({ f: b[0], x: U(b[1]), z: V(b[2]), guard: !!b[3] }));
  // Bot がぶつかる物（階ごと。上から見た四角）：その階の障害物・その階から上る階段・下からの階段のあな
  const rects = [0, 1, 2, 3].map((f) => {
    const R = [];
    boxes.forEach((b) => { if (b[6] === 'G' || b[6] === 'S') return; if (b[4] < FY[f] + 0.3 || b[1] > FY[f] + 1.9) return; R.push([b[0], b[2], b[3], b[5]]); });
    st.forEach((s) => { if (s.f === f || s.f === f - 1) R.push([s.x0, s.z0, s.x1, s.z1]); });
    return R;
  });
  const los = boxes.filter((b) => b[6] !== 'G');
  return { X0, X1, Z0, Z1, FY, SLAB, TOP, door, DOOR_H, drop, st, boxes, crates, bots: bts, rects, los,
    chest: { x: U(36), y: FY[3] + 0.4, z: V(12) }, pad: { x: U(2.4), z: V(8) }, names: ['兵舎', '倉庫', '研究所', '屋上'] };
}
const DG = DG_ON ? makeDG() : null;
const dgS = { chestAt: 0, active: false, lastJson: '', lastAt: 0, info: null };
function dgInB(x, z, m) { m = m || 0; return !!DG && x > DG.X0 - 2 - m && x < DG.X1 + 2 + m && z > DG.Z0 - 2 - m && z < DG.Z1 + 2 + m; }   // 塔（壁をふくむ）＋まわり m(m)
function dgFloorOf(p) {   // 塔の中なら 0〜3（1F〜屋上）、外なら -1（門のすぐ外も 1F あつかい：門の外から撃っても、1F の Bot が撃ち返す）
  if (!DG || !p || p.y >= NETHER_Y) return -1;
  if (p.x > DG.X0 - 6 && p.x <= DG.X0 && p.z > DG.door[0] && p.z < DG.door[1] && p.y - 0.85 < DG.DOOR_H) return 0;
  if (!(p.x > DG.X0 && p.x < DG.X1 && p.z > DG.Z0 && p.z < DG.Z1)) return -1;
  const feet = p.y - 0.85;
  for (let k = 3; k >= 1; k--) if (feet >= DG.FY[k] - 0.9) return k;
  return 0;
}
function dgInfoPub() {
  if (!dgS.info) dgS.info = { v: 1, half: WORLD_HALF, x0: DG.X0, x1: DG.X1, z0: DG.Z0, z1: DG.Z1, fy: DG.FY, slab: DG.SLAB, top: DG.TOP, door: DG.door, doorH: DG.DOOR_H, drop: DG.drop,
    st: DG.st.map((s) => ({ f: s.f, x0: s.x0, x1: s.x1, z0: s.z0, z1: s.z1, y0: s.y0, y1: s.y1 })), boxes: DG.boxes, chest: DG.chest, pad: DG.pad, names: DG.names };
  return dgS.info;
}
function dgGuard() { return bots.find((b) => b.dg && b.dg.guard) || null; }
function dgStatePub() { const g = dgGuard(); return { chest: Math.max(0, dgS.chestAt - Date.now()), guard: g && g.health > 0 ? 1 : 0, gin: g && g.health <= 0 && g.dg.backAt ? Math.max(0, g.dg.backAt - Date.now()) : 0 }; }
function dgStateAll() { io.to(GAME_ROOM).emit('fxDgState', dgStatePub()); }
function dgAnn(text) { io.to(GAME_ROOM).emit('fxDgAnn', { text: text }); }
function dgPickGun(f) { const L = DG_GUNS[f] || DG_GUNS[0]; return L[Math.random() * L.length | 0]; }
function dgBlocked2(f, x, z) {   // Bot の体（はば約1m）が、その階の物・外の壁にぶつかるか
  if (x < DG.X0 + 0.6 || x > DG.X1 - 0.6 || z < DG.Z0 + 0.6 || z > DG.Z1 - 0.6) return true;
  const R = DG.rects[f];
  for (let i = 0; i < R.length; i++) { const r = R[i]; if (x > r[0] - 0.5 && x < r[2] + 0.5 && z > r[1] - 0.5 && z < r[3] + 0.5) return true; }
  return false;
}
function dgMove(bot, dx, dz) {   // 横・たてに分けて動く（ぶつかる向きだけ止まる）
  const f = bot.dg.f; let moved = false;
  if (dx && !dgBlocked2(f, bot.x + dx, bot.z)) { bot.x += dx; moved = true; }
  if (dz && !dgBlocked2(f, bot.x, bot.z + dz)) { bot.z += dz; moved = true; }
  return moved;
}
function dgSegBox(ax, ay, az, bx, by, bz, b) {   // 線分が箱を通るか
  let t0 = 0, t1 = 1; const o = [ax, ay, az], d = [bx - ax, by - ay, bz - az];
  for (let i = 0; i < 3; i++) {
    const lo = b[i], hi = b[i + 3];
    if (Math.abs(d[i]) < 1e-9) { if (o[i] < lo || o[i] > hi) return false; continue; }
    let ta = (lo - o[i]) / d[i], tb = (hi - o[i]) / d[i]; if (ta > tb) { const t = ta; ta = tb; tb = t; }
    if (ta > t0) t0 = ta; if (tb < t1) t1 = tb; if (t0 > t1) return false;
  }
  return true;
}
function dgLineBlocked(ax, ay, az, bx, by, bz) {   // 塔の壁・床・障害物にさえぎられるか
  if (!DG) return false;
  const yl = Math.min(ay, by), yh = Math.max(ay, by), L = DG.los;
  for (let i = 0; i < L.length; i++) { const b = L[i]; if (b[4] < yl || b[1] > yh) continue; if (dgSegBox(ax, ay, az, bx, by, bz, b)) return true; }
  return false;
}
if (DG) {
  DG.crates.forEach((c) => onlineCrates.push(c));
  DG.bots.forEach((b, i) => {
    const hp = b.guard ? DG_GUARD_HP : DG_BOT_HP[b.f];
    bots.push({ id: (b.guard ? 'dgg_' : 'dgb_') + i, x: b.x, y: DG.FY[b.f] + BOT_REST_Y, vy: 0, z: b.z, targetX: b.x, targetZ: b.z, health: hp, weaponId: b.guard ? 'lmg' : dgPickGun(b.f), lastShot: 0, stunnedUntil: 0, slowUntil: 0,
      dg: { f: b.f, hx: b.x, hz: b.z, px: b.x, pz: b.z, maxHp: hp, guard: b.guard, seen: 0, tx: b.x, tz: b.z, side: 0, sideUntil: 0, patrolAt: 0, killer: '', backAt: 0 } });
  });
}
function dgBotTick(bot, now, slowK) {
  const D = bot.dg, f = D.f, eyeY = bot.y + 1.3;
  D.px = bot.x; D.pz = bot.z;
  let best = null, bestSid = null, bestD = 1e9;
  for (const sid in players) {
    const p = players[sid];
    if (!p || !(p.health > 0) || p.invis || dgFloorOf(p) !== f) continue;
    const d = Math.hypot(p.x - bot.x, p.z - bot.z);
    if (d > DG_SIGHT || d >= bestD) continue;
    if (dgLineBlocked(bot.x, eyeY, bot.z, p.x, p.y + 0.6, p.z) || fxLineBlocked(bot.x, eyeY, bot.z, p.x, p.y + 0.6, p.z)) continue;
    best = p; bestSid = sid; bestD = d;
  }
  if (best) { D.seen = now; D.tx = best.x; D.tz = best.z; }
  const chasing = now - D.seen < 5000 && Math.hypot(D.tx - D.hx, D.tz - D.hz) < 48;
  if (chasing) {
    const dx = D.tx - bot.x, dz = D.tz - bot.z, L = Math.hypot(dx, dz) || 1;
    if (L > (best ? 9 : 1.2)) {
      let sx = dx / L, sz = dz / L;
      if (now < D.sideUntil) { const t = sx; sx = -sz * D.side; sz = t * D.side; }   // ぶつかった：しばらく横へよける
      const sp = 0.55 * slowK;
      if (!dgMove(bot, sx * sp, sz * sp) && now >= D.sideUntil) { D.side = Math.random() < 0.5 ? -1 : 1; D.sideUntil = now + 1200; }
    } else if (best && Math.random() < 0.35) { const sp = 0.3 * slowK, s = Math.random() < 0.5 ? -1 : 1; dgMove(bot, -dz / L * sp * s, dx / L * sp * s); }   // 近い：少し横に動く
    if (best) {
      const gun = D.guard ? DG_GUARD_GUN : (BOT_GUNS[bot.weaponId] || BOT_GUNS.pistol);
      if (now - bot.lastShot > gun.gap && bestD <= gun.range) { bot.lastShot = now; botFireVolley(bot, gun, bestSid); }
    }
  } else {   // 見回り（出てきた場所のまわり 10m）
    if (Math.hypot(bot.targetX - bot.x, bot.targetZ - bot.z) < 0.8 || now > D.patrolAt) {
      D.patrolAt = now + 9000;
      for (let t = 0; t < 8; t++) { const a = Math.random() * Math.PI * 2, r = 2 + Math.random() * 9, x = D.hx + Math.cos(a) * r, z = D.hz + Math.sin(a) * r; if (!dgBlocked2(f, x, z)) { bot.targetX = x; bot.targetZ = z; break; } }
    }
    const dx = bot.targetX - bot.x, dz = bot.targetZ - bot.z, L = Math.hypot(dx, dz);
    if (L > 0.3) { const sp = Math.min(L, 0.25 * slowK); if (!dgMove(bot, dx / L * sp, dz / L * sp)) D.patrolAt = 0; }
  }
}
function dgBotDead(bot) {
  const D = bot.dg, wait = D.guard ? DG_GUARD_MS : DG_BOT_RESPAWN_MS;
  D.backAt = Date.now() + wait;
  if (D.guard) { dgStateAll(); dgAnn('🗿 塔の番人が ' + (D.killer || 'だれか') + ' にたおされた！ 屋上の 🏆 宝箱が開けられます'); }
  setTimeout(() => {
    bot.health = D.maxHp; bot.x = D.hx; bot.z = D.hz; bot.targetX = D.hx; bot.targetZ = D.hz; bot.y = DG.FY[D.f] + BOT_REST_Y; bot.vy = 0;
    bot.stunnedUntil = 0; bot.slowUntil = 0; bot.lastShot = 0; D.seen = 0; D.px = D.hx; D.pz = D.hz; D.killer = ''; D.backAt = 0;
    if (!D.guard) bot.weaponId = dgPickGun(D.f);
    if (D.guard) { dgStateAll(); dgAnn('🗿 試練の塔の屋上に、塔の番人がもどってきた'); }
  }, wait);
}
function dgPublicBots() {
  const out = [];
  for (const b of bots) {
    if (!b.dg || !(b.health > 0)) continue;
    const o = { id: b.id, x: round2(b.x), y: round2(b.y), z: round2(b.z), weaponId: b.weaponId };
    if (b.dg.guard) { o.gh = Math.round(b.health); o.gm = b.dg.maxHp; }
    out.push(o);
  }
  return out;
}
function dgSendBots(now) {   // 塔の近くの人にだけ（0.1秒ごと。変わらない時は 3.5 秒に1回）
  const dl = dgPublicBots(), ds = JSON.stringify(dl), ch = ds !== dgS.lastJson || now - dgS.lastAt >= BCAST_KEEPALIVE_MS;
  if (ch) { dgS.lastJson = ds; dgS.lastAt = now; }
  for (const sid in players) {
    const p = players[sid]; if (!p) continue;
    if (p.dgNear) { if (ch || !p.dgGot) { p.dgGot = true; io.to(sid).emit('fxDgBots', { list: dl }); } }
    else if (p.dgGot) { p.dgGot = false; io.to(sid).emit('fxDgBots', { list: [] }); }
  }
}
if (DG) setInterval(() => {   // 0.5秒ごと：塔の近くにいる人・どこまで上ったか
  const now = Date.now(); let act = false;
  for (const sid in players) {
    const p = players[sid]; if (!p) continue;
    const self = dgInB(p.x, p.z, 40) && p.y < NETHER_Y, lt = p.lookSid ? players[p.lookSid] : null;
    p.dgNear = self || !!(lt && dgInB(lt.x, lt.z, 40) && lt.y < NETHER_Y);   // /lookplayer で塔の中の人を見ている Owner にも送る
    if (self) act = true;
    const f = self ? dgFloorOf(p) : -1, s = p.dgS | 0;
    if (f >= 0) { p.dgOut = 0; if (f <= s && f + 1 > s) p.dgS = f + 1; }   // 1つ下の階まで来ていた人だけ、1つ上の階に進める
    else if (s) { if (!p.dgOut) p.dgOut = now; else if (now - p.dgOut > 20000) p.dgS = 0; }   // 塔の外に 20 秒いたら、やり直し
  }
  dgS.active = act;
}, 500);
function dgChestLoot() {
  const R = (a) => a[Math.random() * a.length | 0], out = [];
  out.push({ k: 'a', id: 'armor_' + (Math.random() < 0.3 ? 4 : 3) + '_' + R(['helmet', 'chest', 'legs', 'boots']) });
  out.push({ k: 'w', id: R(DG_CHEST_WEAPONS), am: 0 });
  out.push({ k: 'i', id: 'fx83_map', n: 1 });
  if (Math.random() < 0.6) out.push({ k: 'i', id: 'fx83_feather', n: 1 });
  out.push({ k: 'i', id: 'medkit', n: 2 });
  out.push({ k: 'i', id: R(DG_CHEST_ITEMS), n: 1 });
  return out;
}

// ==========================================
// 🐋 ★ver.75：大飛行船「空くじら号」（メインワールドだけ。main.js の fx104 が必要）
//   ・1時間に1回（毎時0分）スポーン塔の真上に来て、25分とまる。Owner は /airship call（すぐ来る）・/airship go（帰る）
//   ・空賊（飛んで、メイスだけで おそってくる）・船長・宝箱・宝物庫・金庫・隠し倉庫・つり荷・歯車のお店。中身は全部サーバーが決める
//   ・歯車の数は、格納庫の記録（garage）と一緒に保存する（GAS は変えなくてよい）
// ==========================================
const AS_ON = IS_MAIN, AS_Y = 172;                 // 船底の高さ（m）
const AS_EVERY = 60 * 60000, AS_AT = 0;            // 何分ごとに来るか・毎時何分に着くか
const AS_COME = 70000, AS_STAY = 25 * 60000, AS_GO = 60000;   // 近づいてくる時間・とまっている時間・帰る時間
const AS_HP = 140, AS_BOSS_HP = 1600, AS_BOSS_ADD = 600;       // 空賊の体力・船長の体力・2人目からの追加
const AS_BACK_MS = 45000;                          // 空賊が、また出てくるまで
const AS_VALVE_MS = 30000;                         // 3つのバルブを、この時間の間に回す
const AS_COMMON = [['medkit', 2, 14], ['firework', 3, 14], ['energy_drink', 2, 10], ['armor_plate', 2, 10], ['parachute', 1, 7], ['elytra', 1, 5]];   // [アイテム, 数, 出やすさ]
const AS_ITEMS = [['sky_balloon', 2, 12], ['sky_cloud', 2, 12], ['sky_tank', 2, 11], ['sky_ale', 1, 9], ['sky_signal', 1, 7]];
const AS_GUNS = [['sky_steam', 1, 11], ['sky_parasol', 1, 11], ['sky_gear', 1, 9], ['sky_harpoon', 1, 9], ['sky_tesla', 1, 6], ['sky_cutlass', 1, 4], ['sky_anchor', 1, 4]];
const AS_WEAPONS = ['ak47', 'vector', 'spas12', 'm14', 'awp', 'laser', 'thunder', 'm79', 'katana', 'grapple', 'boomerang', 'crossbow', 'mace'];
const AS_SHOP = { sky_balloon: 2, sky_cloud: 3, sky_tank: 2, sky_ale: 2, sky_signal: 5, medkit: 2, sky_parasol: 18, sky_steam: 24, sky_harpoon: 28, sky_gear: 30, sky_tesla: 42, sky_anchor: 55, sky_wing: 24, sky_boots: 20 }, AS_GARA = 12;   // 歯車のねだん
const SK = AS_ON ? asPlan() : null;
const AS = { ph: 'away', t0: 0, until: 0, man: 0, id: 0, ch: [], pl: [], code: '', safe: [], lock: new Map(), key: null, vault: 0, ped: [], val: [0, 0, 0], sec: 0, told: 0, act: false, out: new Map(), dirty: false, lastJson: '', lastAt: 0, cloud: 0 };
const asR = (a, b) => a + Math.random() * (b - a), asI = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), asPick = (L) => { let s = 0; L.forEach((q) => { s += q[2]; }); let x = Math.random() * s; for (const q of L) { x -= q[2]; if (x <= 0) return q; } return L[0]; };
const AS_SOL = SK ? SK.B.filter((b) => b[6] & 1) : [];
function asSolid(x, y, z, r, h) { for (let i = 0; i < AS_SOL.length; i++) { const b = AS_SOL[i]; if (x > b[0] - r && x < b[1] + r && z > b[4] - r && z < b[5] + r && y + h > b[2] && y - h < b[3]) return b; } return null; }   // 船の中の座標
function asRamp(x, y, z) { for (const r of SK.ramp) { const a = Math.min(r[0], r[1]), b = Math.max(r[0], r[1]); if (x < a || x > b || z < r[4] || z > r[5]) continue; const h = r[2] + (r[3] - r[2]) * (x - r[0]) / (r[1] - r[0]); if (y < h && y > h - 1.6) return h; } return null; }
function asSight(ax, ay, az, bx, by, bz) {   // 見通せるか
  const d = [bx - ax, by - ay, bz - az], o = [ax, ay, az];
  for (let i = 0; i < AS_SOL.length; i++) { const b = AS_SOL[i]; let t0 = 0, t1 = 1, ok = true; for (let k = 0; k < 3; k++) { const lo = b[k * 2], hi = b[k * 2 + 1]; if (Math.abs(d[k]) < 1e-9) { if (o[k] < lo || o[k] > hi) { ok = false; break; } } else { let a = (lo - o[k]) / d[k], c = (hi - o[k]) / d[k]; if (a > c) { const q = a; a = c; c = q; } if (a > t0) t0 = a; if (c < t1) t1 = c; if (t0 > t1) { ok = false; break; } } } if (ok) return false; }
  return true;
}
const asIn = (p, m) => { const y = p.y - AS_Y, N = SK.in; m = m || 0; return p.x > N[0] - m && p.x < N[1] + m && y > N[2] - m && y < N[3] + m && p.z > N[4] - m && p.z < N[5] + m; };   // 船（甲板・横の通路もふくむ）の中か
const asNearP = (p) => { const y = p.y - AS_Y, N = SK.near; return p.x > N[0] - 25 && p.x < N[1] + 25 && y > N[2] - 30 && y < N[3] + 40 && p.z > N[4] - 40 && p.z < N[5] + 40; };
function asSay(t) { io.to(GAME_ROOM).emit('asFx', { k: 'say', t: t }); }
function asNear(ev, d) { for (const s in players) if (players[s].asNear) io.to(s).emit(ev, d); }
function asDock(now) { return Math.ceil((now + AS_COME - AS_AT * 60000) / AS_EVERY) * AS_EVERY + AS_AT * 60000; }   // 次に着く時刻
function asPub() {
  const now = Date.now(), K = AS.key;
  return { v: 1, y: AS_Y, id: AS.id, ph: AS.ph, ms: Math.max(0, AS.until - now), tot: AS.until - AS.t0, nx: Math.max(0, asDock(now) - now), ch: AS.ch.join(''), pl: AS.pl, sf: AS.safe.length, val: AS.val.map((t) => t && now - t < AS_VALVE_MS ? Math.round((AS_VALVE_MS - (now - t)) / 100) / 10 : 0), sec: AS.sec, vt: AS.vault, ped: AS.ped.map((q) => [q.k, q.got ? 1 : 0]), key: K ? { by: K.by && players[K.by] ? K.by : '', n: K.by && players[K.by] ? players[K.by].name : '', x: round2(K.x), y: round2(K.y), z: round2(K.z) } : null, boss: AS.boss && AS.boss.health > 0 ? 1 : 0 };
}
function asTell(sid) { const d = asPub(); if (sid) io.to(sid).emit('asInfo', d); else io.to(GAME_ROOM).emit('asInfo', d); }
function asGears(sid, n, why) { const p = players[sid]; if (!p) return 0; const r = vhRec(vhKey(p), true); if (!r) return 0; r.gr = Math.max(0, Math.min(99999, (r.gr | 0) + n)); if (n) vhDirty(); io.to(sid).emit('asMe', { g: r.gr, d: n, w: why || '' }); return r.gr; }
const asWallet = (p) => { const r = vhRec(vhKey(p)); return r ? r.gr | 0 : 0; };
// ---------- 戦利品 ----------
const asWear = () => Math.random() < 0.5 ? 'sky_wing' : 'sky_boots';   // 持っているだけで効く物
function asLoot(g) {   // 宝箱1つ分。g＝0 ふつう 1 いい物 2 すごい物
  const L = [], it = (q, m) => { L.push({ k: 'i', id: q[0], n: Math.max(1, asI(1, q[1]) * (m || 1)) }); }, gun = () => { const w = asPick(AS_GUNS)[0]; L.push({ k: 'w', id: w, am: 0 }); };
  if (g >= 2) { gun(); it(asPick(AS_ITEMS), 1); it(asPick(AS_ITEMS), 2); if (Math.random() < 0.4) L.push({ k: 'i', id: asWear(), n: 1 }); return L; }
  it(asPick(Math.random() < (g ? 0.7 : 0.45) ? AS_ITEMS : AS_COMMON), 1); if (Math.random() < (g ? 0.75 : 0.4)) it(asPick(AS_COMMON), 1);
  if (Math.random() < (g ? 0.42 : 0.12)) gun(); else if (Math.random() < (g ? 0.35 : 0.22)) L.push({ k: 'w', id: AS_WEAPONS[asI(0, AS_WEAPONS.length - 1)], am: 0 }); if (Math.random() < (g ? 0.09 : 0.025)) L.push({ k: 'i', id: asWear(), n: 1 });
  if (Math.random() < (g ? 0.4 : 0.16)) L.push({ k: 'a', id: 'armor_' + (Math.random() < (g ? 0.35 : 0.12) ? 4 : Math.random() < 0.6 ? 3 : 2) + '_' + ['helmet', 'chest', 'legs', 'boots'][asI(0, 3)] });
  return L;
}
function asDrop(L, x, y, z, sid) { if (L.length) fxDropsAt(L, x, y, z, 'crate', sid || '', false); }
function asPlane(sid, sure) {   // 珍しい飛行機の抽選（sure：1 なら必ず）
  const p = players[sid]; if (!p || !(Math.random() < sure)) return ''; const key = vhKey(p), r = vhRec(key, true), L = VH_ODD.filter((k) => (r.o[k] | 0) < VH_LV_MAX).map((k) => [k, 1, VH_WEIGHT[k] * (r.o[k] ? 1 : 3)]); if (!L.length) return '';
  const id = asPick(L)[0], out = vhGain(key, p.nickReal || p.name, id); if (!out.length) return ''; io.to(sid).emit('fxVh', { op: 'get', list: out, g: vhView(vhRec(key)) }); out.forEach((q) => { if (q.nw && !p.invis) asSay(p.name + ' が、珍しい飛行機「' + (q.hid ? '？？？' : VH_NAME[q.id]) + '」を手に入れた！'); }); return id;
}
// ---------- 来る・帰る ----------
function asSet(ph, ms) { AS.ph = ph; AS.t0 = Date.now(); AS.until = AS.t0 + ms; AS.dirty = true; }
function asCome(left) { AS.id++; asSet('come', left || AS_COME); asSay('大飛行船「空くじら号」が近づいている！ あと ' + Math.round((left || AS_COME) / 1000) + '秒で、スポーン塔の上にとまる'); }
function asStay(ms) {
  if (!AS.id) AS.id = 1; asSet('stay', ms); AS.told = 0; AS.ch = SK.ch.map(() => 0); AS.safe = []; AS.lock.clear(); AS.key = null; AS.vault = 0; AS.val = [0, 0, 0]; AS.sec = 0; AS.out.clear();
  const P = SK.plate.map((q, i) => i).sort(() => Math.random() - 0.5).slice(0, 4), dg = [0, 1, 2, 3].map(() => asI(0, 9)); AS.pl = P.map((q, i) => [q, i, dg[i]]); AS.code = dg.join('');
  AS.ped = [{ k: asPick([['sky_anchor', 1, 4], ['sky_cutlass', 1, 4], ['sky_tesla', 1, 3]])[0] }, { k: 'plane' }, { k: 'sky_wing' }];
  asBotsOff(); SK.home.forEach((h, i) => asBotNew('ask_' + i, h, false)); asBotNew('ask_b', SK.boss, true); [[-20, 16.4], [6, -16.4], [15, 16.4]].forEach((q, i) => { const b = { id: 'askc_' + i, x: q[0], y: AS_Y + 3.4, vy: 0, z: q[1], targetX: q[0], targetZ: q[1], health: 90, weaponId: 'mace', lastShot: 0, stunnedUntil: 0, slowUntil: 0, as: { cg: 1, z: 'x', hx: q[0], hy: 3.4, hz: q[1], max: 90, st: 'cg' } }; bots.push(b); });
  asSay('大飛行船「空くじら号」が、スポーン塔の真上にとまった！ いかりの鎖をグラップルで上るか、つり足場をわたって乗りこもう（あと' + Math.round(ms / 60000) + '分）');
}
function asGo() { asBotsOff(); asSet('go', AS_GO); AS.key = null; asSay('「空くじら号」が出発した。船に乗っていた人は、パラシュートでおります'); }
function asBotsOff() { AS.boss = null; for (let i = bots.length - 1; i >= 0; i--) if (bots[i].as) { bots[i].health = 0; bots.splice(i, 1); } }
if (AS_ON) setInterval(() => {
  const now = Date.now();
  if (AS.ph === 'away') {
    const last = asDock(now) - AS_EVERY; if (!AS.id && now - last >= 0 && now - last < AS_STAY - 300000) { AS.id = 1; asStay(AS_STAY - (now - last)); }   // サーバーが途中で起きた時：とまっている時間なら、すぐに出す
    else { AS.id = AS.id || 1; const n = asDock(now) - now; if (n <= AS_COME) asCome(n); }
  } else if (now >= AS.until) { if (AS.ph === 'come') asStay(AS_STAY); else if (AS.ph === 'stay') asGo(); else asSet('away', 0); }
  else if (AS.ph === 'stay') { const L = AS.until - now; if (AS.told < 1 && L < 300000) { AS.told = 1; asSay('「空くじら号」は、あと5分で出発します'); } if (AS.told < 2 && L < 60000) { AS.told = 2; asSay('「空くじら号」は、あと1分で出発します！'); asNear('asFx', { k: 'bell' }); } }
  const js = AS.ph + AS.ch.join('') + AS.sec + AS.vault + AS.safe.length + (AS.key ? AS.key.by || 'g' : '-') + AS.val.join() + AS.ped.map((q) => q.got || 0).join() + (AS.boss && AS.boss.health > 0 ? 1 : 0);
  if (AS.dirty || js !== AS.lastJson || now - AS.lastAt > 60000) { AS.dirty = false; AS.lastJson = js; AS.lastAt = now; asTell(); }
}, 1000);
// ---------- 空賊 ----------
function asBotNew(id, h, boss) {
  const n = Object.keys(players).filter((s) => players[s].asNear).length, hp = boss ? Math.min(4600, AS_BOSS_HP + AS_BOSS_ADD * Math.max(0, n - 1)) : AS_HP;
  const b = { id: id, x: h[1], y: AS_Y + h[2], vy: 0, z: h[3], targetX: h[1], targetZ: h[3], health: hp, weaponId: 'mace', lastShot: 0, stunnedUntil: 0, slowUntil: 0, as: { z: h[0], hx: h[1], hy: h[2], hz: h[3], boss: boss ? 1 : 0, max: hp, st: 'idle', t: 0, vx: 0, vy: 0, vz: 0, a: Math.random() * 6.28, d: Math.random() < 0.5 ? -1 : 1, look: 0, sid: '', cd: 0, h0: 0, n: 0, yaw: 0, hitAt: {}, bad: 0, call: 0 } };
  bots.push(b); if (boss) AS.boss = b; return b;
}
function asDead(bot) {   // hitBot で体力が0になった時（respawnBotLater から）
  const A = bot.as, sid = A.killer, p = players[sid], y = bot.y - AS_Y; A.st = 'dead'; if (!AS.id || AS.ph !== 'stay') return;
  if (A.cg) {   // つり荷：地面に落ちて、中身がちらばる
    const x = Math.max(-WORLD_HALF + 20, Math.min(WORLD_HALF - 20, bot.x + asR(-6, 6))), z = bot.z + (bot.z > 0 ? 1 : -1) * asR(4, 14), id = AS.id; io.to(GAME_ROOM).emit('asFx', { k: 'cg', i: bot.id, x: round2(x), z: round2(z), ms: 4200 });
    setTimeout(() => { if (AS.id !== id) return; asDrop(asLoot(1).concat(asLoot(0)), x, ((FKM && FKM.hill(x, z)) || 0) + 0.4, z, ''); }, 4200); return;
  }
  if (A.boss) {
    AS.key = { x: bot.x, y: AS_Y + SK.D[3] + 0.9, z: bot.z, by: '', at: Date.now(), free: Date.now() + 1200 }; const L = [{ k: 'w', id: Math.random() < 0.5 ? 'sky_cutlass' : 'sky_anchor', am: 0 }, { k: 'i', id: 'sky_signal', n: 2 }, { k: 'i', id: 'medkit', n: 3 }]; asDrop(L, bot.x, AS_Y + SK.D[3] + 0.3, bot.z, '');
    for (const s in A.by || {}) if (players[s] && A.by[s] >= 80) asGears(s, 8, 'boss'); asSay('船長が ' + (p ? p.name : 'だれか') + ' にたおされた！ 「船長の鍵」を拾って、奥の宝物庫を開けよう'); return;
  }
  if (p && A.n < 5) asGears(sid, A.z === 'b' || A.z === 't' ? 2 : 1, 'bot'); A.n++;
  if (Math.random() < (A.n > 3 ? 0.08 : 0.3)) asDrop([Math.random() < 0.16 ? { k: 'w', id: Math.random() < 0.55 ? 'mace' : asPick(AS_GUNS)[0], am: 0 } : { k: 'i', id: asPick(AS_ITEMS)[0], n: 1 }], bot.x, bot.y - 0.4, bot.z, '');
  const id = AS.id; void y; setTimeout(() => { if (AS.id !== id || AS.ph !== 'stay' || AS.until - Date.now() < 40000 || A.z === 'b') return; bot.health = A.max; bot.x = A.hx; bot.y = AS_Y + A.hy; bot.z = A.hz; bot.stunnedUntil = bot.slowUntil = 0; Object.assign(A, { st: 'idle', vx: 0, vy: 0, vz: 0, sid: '', cd: Date.now() + 2500, killer: '' }); }, AS_BACK_MS + asR(0, 12000));
}
function asClamp(bot) {   // ノックバック：いっぺんに動かさず、速さに足す（かべにめりこまない・場所から出ない）
  const A = bot.as; if (A.cg) { bot.x = A.hx; bot.z = A.hz; return; } const x = A.px === undefined ? A.hx : A.px, z = A.pz === undefined ? A.hz : A.pz, dx = bot.x - x, dz = bot.z - z, l = Math.hypot(dx, dz), k = A.boss ? 0.5 : 3.2; bot.x = x; bot.z = z; if (l > 0.01) { const m = Math.min(l, 6) / l * k; A.vx += dx * m; A.vz += dz * m; if (!A.boss && l > 1.2 && (A.st === 'aim' || A.st === 'dive')) { A.st = 'up'; A.t = Date.now(); A.cd = A.t + 1200; } }
}
function asHurt(sid, b, dmg, f, up, r) {   // 空賊のメイスが、人に当たった
  const p = players[sid], A = b.as, now = Date.now(); if (!p || !(p.health > 0) || now - (A.hitAt[sid] || 0) < 350) return false; A.hitAt[sid] = now; let dx = p.x - b.x, dz = p.z - b.z; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
  io.to(sid).emit('asHit', { d: Math.round(dmg), x: round2(dx), z: round2(dz), f: f, v: up ? 1 : 0, n: A.boss ? '船長' : '空賊', r: r ? 1 : 0 }); return true;
}
function asTarget(b) {   // いちばん近い人（同じ場所にいる人だけ）
  const A = b.as, Z = SK.zone[A.z], m = A.z === 't' ? 9 : 2.5; let best = '', bd = A.boss ? 34 : 30;
  for (const s in players) { const p = players[s]; if (!p.asNear || !(p.health > 0) || p.invis || duelActive(s)) continue; const y = p.y - AS_Y; if (p.x < Z[0] - m || p.x > Z[1] + m || y < Z[2] - 1 || y > Z[3] + 3 || p.z < Z[4] - m || p.z > Z[5] + m) continue; const d = Math.hypot(p.x - b.x, p.y - b.y, p.z - b.z) - (s === A.sid ? 5 : 0); if (d < bd) { bd = d; best = s; } }
  return best;
}
function asFree(sid, me) { let n = 0; for (const b of bots) if (b.as && b !== me && b.health > 0 && b.as.sid === sid && (b.as.st === 'aim' || b.as.st === 'dive')) n++; return n < 2 && Date.now() - (asAim.get(sid) || 0) > AS_GAP; }   // いっぺんに急降下してくるのは2人まで・間もあける
const asAim = new Map(), AS_GAP = 2200;
function asStep(b, dt) {   // 動く（ぶつかったら、その向きだけ止まる）。ぶつかった向きを返す
  const A = b.as, Z = SK.zone[A.z], m = A.z === 't' ? 7 : 0, r = A.boss ? 0.75 : 0.5, h = A.boss ? 1.15 : 0.8, ht = A.boss ? 2.05 : 1.05; let hit = 0; const y0 = b.y - AS_Y, inn = !!asSolid(b.x, y0, b.z, r - 0.1, h - 0.1);
  const x = Math.max(Z[0] - m, Math.min(Z[1] + m, b.x + A.vx * dt)); if (!inn && asSolid(x, y0, b.z, r, h)) { hit |= 1; A.vx *= -0.2; } else b.x = x; const z = Math.max(Z[4] - m, Math.min(Z[5] + m, b.z + A.vz * dt)); if (!inn && asSolid(b.x, y0, z, r, h)) { hit |= 2; A.vz *= -0.2; } else b.z = z;
  let y = y0 + A.vy * dt; const f = asRamp(b.x, y - h, b.z); if (f !== null) { y = f + h; hit |= 4; } const q = inn ? null : asSolid(b.x, A.vy < 0 ? y : y + ht - h, b.z, r, h); if (q) { hit |= A.vy < 0 ? 4 : 8; y = A.vy < 0 ? q[3] + h + 0.01 : Math.max(y - 1, q[2] - ht - 0.01); } if (y < Z[2] + h) { if (A.z !== 't' || (Math.abs(b.x) < 56 && Math.abs(b.z) < 15)) { y = Z[2] + h; hit |= 4; } else if (y < Z[2] - 3) y = Z[2] - 3; } if (y > Z[3] - ht + 0.1) { y = Z[3] - ht + 0.1; hit |= 8; } b.y = AS_Y + y; A.px = b.x; A.pz = b.z; return hit;
}
function asSteer(A, x, y, z, sp, k) { const l = Math.hypot(x, y, z) || 1, s = Math.min(sp, l * 3); A.vx += (x / l * s - A.vx) * k; A.vy += (y / l * s - A.vy) * k; A.vz += (z / l * s - A.vz) * k; }
function asRing(b, R, dmg, sid0) {   // 地面をたたいた衝撃波（とんでいる人には当たらない）
  const y = b.y - AS_Y - (b.as.boss ? 1.15 : 0.8); asNear('asFx', { k: 'sm', i: b.id, x: round2(b.x), y: round2(AS_Y + y), z: round2(b.z), r: R });
  for (const s in players) { const p = players[s]; if (!p.asNear || s === sid0 || !(p.health > 0)) continue; const d = Math.hypot(p.x - b.x, p.z - b.z), py = p.y - AS_Y - 1.7; if (d < R && py > y - 0.8 && py < y + 1.1) asHurt(s, b, dmg * (1 - d / R * 0.45), 10, true, 1); }
}
function asBot(b, now, dt) {
  const A = b.as, Z = SK.zone[A.z], y = b.y - AS_Y, sl = now < (b.slowUntil || 0) ? 0.5 : 1, k = 1 - Math.pow(0.02, dt);
  if (now < (b.stunnedUntil || 0)) { if (A.st !== 'stun') { A.st = 'stun'; A.t = now; } A.vx *= 0.85; A.vz *= 0.85; A.vy -= 20 * dt; asStep(b, dt); return; } if (A.st === 'stun') { A.st = 'up'; A.t = now; A.cd = now + 900; }
  if (now > A.look && A.st !== 'dive' && A.st !== 'aim' && A.st !== 'spin') { A.look = now + 250 + Math.random() * 250; const s = asTarget(b); if (s !== A.sid) { A.sid = s; if (s && A.st === 'idle') { A.st = 'up'; A.t = now; A.cd = Math.max(A.cd, now + 700); asNear('asFx', { k: 'see', i: b.id }); } } }
  const p = A.sid ? players[A.sid] : null, ok = !!p && p.health > 0 && p.asNear, ty = ok ? p.y - AS_Y - 0.6 : 0;
  if (!ok && A.st !== 'idle' && A.st !== 'down') { A.st = 'idle'; A.t = now; A.sid = ''; }
  if (ok) { const v = asV.get(A.sid); A.tv = v || [0, 0, 0]; A.yaw = Math.atan2(-(p.x - b.x), -(p.z - b.z)); }
  if (A.st === 'idle') {
    A.a += dt * 0.55 * A.d; const R = A.boss ? 2.5 : A.z === 't' ? 9 : 5, x = A.hx + Math.cos(A.a) * R, z = A.hz + Math.sin(A.a) * R * 0.6, yy = A.hy + Math.sin(A.a * 2.3) * 1.1; asSteer(A, x - b.x, yy - y, z - b.z, 6.5 * sl, k); if (asStep(b, dt) & 3) A.d *= -1; if (Math.hypot(A.vx, A.vz) > 0.6) A.yaw = Math.atan2(-A.vx, -A.vz); return;
  }
  if (A.st === 'up') {   // 相手の上へ回りこむ
    const ph = b.health / A.max; if (A.boss) { if (ph < 0.55 && !A.call) { A.call = 1; asNear('asFx', { k: 'roar', i: b.id }); [0, 1].forEach((i) => { const h = SK.home[SK.home.length - 1 - i], e = bots.find((q) => q.id === 'ask_' + (SK.home.length - 1 - i)); if (e && !(e.health > 0)) { e.health = e.as.max; e.x = h[1]; e.y = AS_Y + h[2]; e.z = h[3]; Object.assign(e.as, { st: 'idle', vx: 0, vy: 0, vz: 0, sid: '', cd: now + 1500 }); } }); } if (now > A.cd && Math.random() < 0.05 && Math.hypot(p.x - b.x, p.z - b.z) < 9 && Math.abs(ty - y) < 6) { A.st = 'spin'; A.t = now; asNear('asFx', { k: 'spin', i: b.id }); return; } }
    const top = Z[3] - (A.boss ? 2.2 : 1.3), R = 3.5 + (A.bad % 4) * 2, x = p.x + Math.cos(A.a) * R, z = p.z + Math.sin(A.a) * R, yy = Math.min(top, ty + (A.boss ? 8 : 9.5)); A.a += dt * 0.7 * A.d; asSteer(A, x - b.x, yy - y, z - b.z, (A.boss ? 11 : 13.5) * sl, k); const h = asStep(b, dt); if (h & 11) { A.bad += dt * 3; if (h & 3) A.vy += 5 * dt; if (A.bad > 4 && now - A.t > 1600) { A.a = Math.random() * 6.28; A.d *= -1; A.t = now; A.bad = 0; } }
    const dh = b.y - AS_Y - ty, hd = Math.hypot(p.x - b.x, p.z - b.z); if (now > A.cd && dh > (top - ty < 5 ? 1.2 : 3.6) && hd < 15 && hd > 0.4 && asFree(A.sid, b) && asSight(b.x, b.y - AS_Y, b.z, p.x, ty, p.z)) { A.st = 'aim'; A.t = now; A.bad = 0; asAim.set(A.sid, now); asNear('asFx', { k: 'aim', i: b.id, s: A.sid }); }
    return;
  }
  if (A.st === 'aim') { A.vx *= 0.7; A.vz *= 0.7; A.vy = A.vy * 0.6 + 0.8; asStep(b, dt); if (now - A.t > (A.boss ? 520 : 420)) { A.st = 'dive'; A.t = now; A.h0 = b.y; const T = Math.hypot(p.x - b.x, p.y - b.y, p.z - b.z) / 26, x = p.x + A.tv[0] * T * 0.6 - b.x, yy = ty - (b.y - AS_Y), z = p.z + A.tv[2] * T * 0.6 - b.z, l = Math.hypot(x, yy, z) || 1; A.dir = [x / l, yy / l, z / l]; } return; }
  if (A.st === 'dive') {   // 急降下（少しだけ相手の方へ曲がる）
    const sp = (A.boss ? 24 : 26) * sl, x = p.x - b.x, yy = ty - y, z = p.z - b.z, l = Math.hypot(x, yy, z) || 1, D = A.dir, u = Math.min(1, dt * 1.25); D[0] += (x / l - D[0]) * u; D[1] += (yy / l - D[1]) * u; D[2] += (z / l - D[2]) * u; const n = Math.hypot(D[0], D[1], D[2]) || 1; D[0] /= n; D[1] /= n; D[2] /= n; A.vx = D[0] * sp; A.vy = D[1] * sp; A.vz = D[2] * sp;
    const fall = Math.max(0, A.h0 - b.y), rch = A.boss ? 3 : 2.3; let hit = 0; for (let i = 0; i < 2 && !hit; i++) { const q = Math.hypot(p.x - b.x, ty - (b.y - AS_Y), p.z - b.z); if (q < rch) { if (asHurt(A.sid, b, A.boss ? Math.min(42, 20 + fall * 1.4) : Math.min(28, 9 + fall * 1.2), A.boss ? 15 : 10, true)) { asNear('asFx', { k: 'hit', i: b.id }); if (A.boss) asRing(b, 6, 14, A.sid); } hit = 1; break; } hit = asStep(b, dt / 2) ? 2 : 0; }
    if (hit === 1) { A.st = 'up'; A.t = now; A.vy = 12; A.vx *= -0.2; A.vz *= -0.2; A.cd = now + (A.boss ? 1700 : 3800) + Math.random() * 2200; } else if (hit === 2 || now - A.t > 1700) { A.st = 'down'; A.t = now; A.vx *= 0.1; A.vz *= 0.1; if (hit === 2) asRing(b, A.boss ? 7.5 : 3.4, A.boss ? 22 : 7); } return;
  }
  if (A.st === 'spin') { A.vx += ((p.x - b.x) / (Math.hypot(p.x - b.x, p.z - b.z) || 1) * 8.5 - A.vx) * k; A.vz += ((p.z - b.z) / (Math.hypot(p.x - b.x, p.z - b.z) || 1) * 8.5 - A.vz) * k; A.vy = Math.max(-6, Math.min(6, (ty - y) * 2.5)); asStep(b, dt); for (const s in players) { const q = players[s]; if (q.asNear && q.health > 0 && Math.hypot(q.x - b.x, q.z - b.z) < 3.6 && Math.abs(q.y - 0.6 - b.y) < 2) asHurt(s, b, 12, 9, false); } if (now - A.t > 2300) { A.st = 'down'; A.t = now; A.cd = now + 2200; } return; }
  if (A.st === 'down') { A.vx *= 0.8; A.vz *= 0.8; A.vy -= 24 * dt; asStep(b, dt); if (now - A.t > (A.boss ? 1300 : 1000)) { A.st = ok ? 'up' : 'idle'; A.t = now; A.vy = 8; A.cd = now + (A.boss ? 900 : 2200) + Math.random() * 1600; } }
}
const asV = new Map();   // 人の速さ（急降下の、ねらいの先読みに使う）
let asLast = Date.now(), asSlow = 0;
if (AS_ON) setInterval(() => {   // 0.1秒ごと
  const now = Date.now(), dt = Math.min(0.2, Math.max(0.03, (now - asLast) / 1000)); asLast = now;
  if (now - asSlow > 450) {
    asSlow = now; let act = 0; const on = AS.ph === 'stay';
    asAim.forEach((t, k) => { if (now - t > 60000) asAim.delete(k); }); for (const s in players) { const p = players[s], lt = p.lookSid ? players[p.lookSid] : null; p.asNear = AS.ph !== 'away' && (asNearP(p) || !!(lt && asNearP(lt))); if (p.asNear) act++; if (!p.asNear) asV.delete(s); } AS.act = on && act > 0;
    if (on && AS.key) { const K = AS.key, h = K.by ? players[K.by] : null; if (K.by) { if (h && h.health > 0 && asIn(h, 4)) { K.x = h.x; K.y = h.y - 1; K.z = h.z; K.off = 0; } else if (!h || !(h.health > 0) || (K.off = (K.off || 0) + 1) > 12) { const nm = h ? h.name : 'だれか'; if (!asIn(K, 2)) { K.x = -38; K.y = AS_Y + SK.D[3] + 0.9; K.z = 0; } K.by = ''; K.off = 0; K.free = now + 1500; AS.dirty = true; asSay(nm + ' が「船長の鍵」を落とした！'); } } else if (now > K.free && !AS.vault) for (const s in players) { const p = players[s]; if (p.health > 0 && !p.invis && Math.hypot(p.x - K.x, p.y - 1 - K.y, p.z - K.z) < 2.4) { K.by = s; AS.dirty = true; asSay(p.name + ' が「船長の鍵」を手に入れた！（倒すと、うばえる）'); break; } } }
  }
  if (!AS.act) return; for (const s in players) { const p = players[s]; if (!p.asNear) continue; const v = asV.get(s); if (v) { const x = (p.x - v[3]) / dt, y = (p.y - v[4]) / dt, z = (p.z - v[5]) / dt; if (Math.hypot(x, y, z) < 90) { v[0] += (x - v[0]) * 0.4; v[1] += (y - v[1]) * 0.4; v[2] += (z - v[2]) * 0.4; } v[3] = p.x; v[4] = p.y; v[5] = p.z; } else asV.set(s, [0, 0, 0, p.x, p.y, p.z]); }
  const L = []; for (const b of bots) { if (!b.as || !(b.health > 0)) continue; if (!b.as.cg) { try { asBot(b, now, dt); } catch (e) { console.error('[空賊]', e && e.message); } if (!Number.isFinite(b.x + b.y + b.z)) { b.x = b.as.hx; b.y = AS_Y + b.as.hy; b.z = b.as.hz; b.as.vx = b.as.vy = b.as.vz = 0; } } const A = b.as; L.push([b.id, round2(b.x), round2(b.y), round2(b.z), round2(A.yaw || 0), AS_ST.indexOf(A.st), Math.max(1, Math.round(b.health / A.max * 100)), A.cg ? 0 : round2(A.vy)]); }
  const js = JSON.stringify(L); if (js === AS.lastB && now - (AS.lastBt || 0) < 3000) return; AS.lastB = js; AS.lastBt = now; asNear('asB', L);
}, 100);
const AS_ST = ['idle', 'up', 'aim', 'dive', 'down', 'stun', 'spin', 'cg', 'dead'];
// ---------- 使う・開ける・買う ----------
function asUse(sid, d) {
  const p = players[sid]; if (!AS_ON || !p || !d || typeof d !== 'object' || !(p.health > 0)) return; const now = Date.now(), no = (t) => io.to(sid).emit('asFx', { k: 'no', t: t }), at = (q, r) => Math.hypot(p.x - q[0], p.y - 1 - (AS_Y + q[1]), p.z - q[2]) < r; if (!fxRate(p, 'asUse', 5, 10)) return; const k = String(d.k || '');
  if (k === 'info') { asTell(sid); asGears(sid, 0); return; }
  if (AS.ph !== 'stay') { no('飛行船は、いま とまっていません'); return; }
  if (k === 'c') {   // 宝箱
    const i = d.i | 0, c = SK.ch[i]; if (!c || AS.ch[i] || !at(c, 4.6)) return; if ((i === 10 || i === 11 || i === 12) && !AS.sec) return; if (now - (p.asChAt || 0) < 700) return; p.asChAt = now;
    const g = c[4], r = Math.random(), e = g >= 2 ? 0 : g ? 0.07 : 0.2, t = g >= 2 ? 0 : g ? 0.05 : 0.09, res = r < e ? 2 : r < e + t ? 3 : 1; AS.ch[i] = res; AS.dirty = true; asNear('asFx', { k: 'ch', i: i, r: res, s: sid });
    if (res === 2) { no('空っぽだった…'); return; } if (res === 3) { if (Math.random() < 0.5) { io.to(sid).emit('asHit', { d: 9, x: 0, z: 0, f: 0, v: 2, n: 'わな', r: 0 }); no('わなだ！ 蒸気がふき出した！'); } else { no('わなだ！ けいほうが鳴って、空賊が集まってくる！'); asNear('asFx', { k: 'alarm', i: i }); for (const b of bots) if (b.as && !b.as.cg && b.health > 0 && b.as.st === 'idle' && Math.hypot(b.x - p.x, b.z - p.z) < 45) { b.as.look = 0; b.as.cd = now + 400; } } return; }
    asGears(sid, g >= 2 ? asI(5, 7) : g ? asI(2, 4) : asI(1, 2), 'chest'); asDrop(asLoot(g), c[0] + Math.sin(c[3]) * 1.1, AS_Y + c[1] + 0.35, c[2] + Math.cos(c[3]) * 1.1, ''); asPlane(sid, g >= 2 ? 0.25 : g ? 0.05 : 0.012); return;
  }
  if (k === 'w') { const i = d.i | 0, v = SK.valve[i]; if (!v || AS.sec || !at(v, 4.6)) return; AS.val[i] = now; asNear('asFx', { k: 'vl', i: i }); if (AS.val.every((t) => t && now - t < AS_VALVE_MS)) { AS.sec = 1; asNear('asFx', { k: 'sec' }); asSay(p.name + ' が3つのバルブを回して、隠し倉庫のとびらが開いた！'); } AS.dirty = true; return; }
  if (k === 'v') { if (AS.vault || !at([-46.4, SK.D[3] + 1, 0], 5)) return; if (!AS.key || AS.key.by !== sid) { no(AS.key ? '「船長の鍵」が必要です' : '船長をたおして、鍵を手に入れよう'); return; } AS.vault = 1; AS.key = null; AS.dirty = true; asNear('asFx', { k: 'vt' }); asSay(p.name + ' が宝物庫を開けた！（1人1つまで）'); return; }
  if (k === 'p') { const i = d.i | 0, q = AS.ped[i], s = SK.ped[i]; if (!q || !AS.vault || q.got || !at(s, 4.4)) return; const me = vhKey(p); if (AS.ped.some((e) => e.got === me)) { no('宝物庫の宝は、1人1つまでです'); return; } q.got = me; AS.dirty = true; asNear('asFx', { k: 'pd', i: i }); if (q.k === 'plane') { if (!asPlane(sid, 1)) asGears(sid, 40, 'chest'); } else asGive(sid, q.k === 'sky_wing' ? 'i' : 'w', q.k, 1); asGears(sid, 6, 'chest'); return; }
  if (k === 's') {   // 金庫
    const me = vhKey(p); if (!at(SK.safe, 5)) return; if (AS.safe.indexOf(me) >= 0) { no('もう中身を受け取りました'); return; } if (AS.safe.length >= 3) { no('金庫は、もう空っぽです'); return; } if (now < (AS.lock.get(me) || 0)) { no('少し待ってから、もう一度どうぞ'); return; }
    if (String(d.c || '') !== AS.code) { AS.lock.set(me, now + 3000); io.to(sid).emit('asFx', { k: 'sf', ok: 0 }); return; } AS.safe.push(me); AS.dirty = true; io.to(sid).emit('asFx', { k: 'sf', ok: 1 }); asNear('asFx', { k: 'sfo', s: sid }); const n = AS.safe.length; asGears(sid, [10, 7, 5][n - 1], 'chest'); if (n === 1) { asGive(sid, 'w', asPick(AS_GUNS)[0], 1); asPlane(sid, 0.2); } else asGive(sid, 'i', asPick(AS_ITEMS)[0], 2); asSay(p.name + ' が、船長室の金庫を開けた！' + (n < 3 ? '（あと' + (3 - n) + '人まで）' : '')); return;
  }
  if (k === 'b') {   // 歯車の店
    const id = String(d.i || ''), pr = Object.prototype.hasOwnProperty.call(AS_SHOP, id) ? AS_SHOP[id] : 0; if (!pr || !at([SK.shop[0], SK.shop[1] + 1, SK.shop[2]], 6)) return; if (asWallet(p) < pr) { no('歯車が足りません（あと' + (pr - asWallet(p)) + 'こ）'); return; } asGears(sid, -pr, 'buy'); asGive(sid, /^sky_(balloon|cloud|tank|ale|signal|wing|boots)$|^medkit$/.test(id) ? 'i' : 'w', id, 1); return;
  }
  if (k === 'g') {   // 飛行機ガラポン
    if (!at([SK.gara[0], SK.gara[1] + 1, SK.gara[2]], 6)) return; if (asWallet(p) < AS_GARA) { no('歯車が足りません（1回 ' + AS_GARA + 'こ）'); return; } if (now - (p.asGaAt || 0) < 2500) return; p.asGaAt = now; asGears(sid, -AS_GARA, 'buy'); const r = Math.random(), n = r < 0.13 ? 1 : r < 0.33 ? 2 : r < 0.7 ? 3 : 4; asNear('asFx', { k: 'ga', n: n, s: sid });
    setTimeout(() => { if (!players[sid]) return; if (n === 1) { if (!asPlane(sid, 1)) asGears(sid, 30, 'chest'); } else if (n === 2) asGive(sid, 'w', asPick(AS_GUNS)[0], 1); else if (n === 3) asGive(sid, 'i', asPick(AS_ITEMS)[0], 2); else asGears(sid, 3, 'chest'); }, 1900); return;
  }
  if (k === 'sg') { const q = vh3([d.x, d.y, d.z], 900); if (!q || Math.hypot(q[0] - p.x, q[1] - p.y, q[2] - p.z) > 240) { no('遠すぎて届きませんでした'); return; } if (!fxRate(p, 'asSg', 0.12, 1)) return; p.lastAct = now; io.to(GAME_ROOM).emit('asFx', { k: 'sg', p: q, s: sid, r: Math.floor(Math.random() * 1e6) }); }
}
function asGive(sid, k, id, n) { io.to(sid).emit('asGive', { k: k, id: id, n: n }); }
function asSky(sid, d) {   // 雲のびん・風船など（どこでも使える物）
  const p = players[sid]; if (!p || !d || typeof d !== 'object' || !(p.health > 0)) return;
  if (d.k === 'cl') { const q = vh3([d.x, d.y, d.z], 900); if (!q || Math.hypot(q[0] - p.x, q[1] - p.y, q[2] - p.z) > 9 || !fxRate(p, 'asCl', 0.5, 3)) return; io.to(GAME_ROOM).emit('asFx', { k: 'cl', i: ++AS.cloud, p: q, ms: 12000 }); }
  else if (d.k === 'bl') { if (fxRate(p, 'asBl', 0.5, 3)) socket_to(sid, 'asFx', { k: 'bl', s: sid, ms: Math.round(num(d.ms, 0, 12000, 9000)) }); }
  else if (d.k === 'an') { const q = vh3(d.p, 900); if (q && fxRate(p, 'asAn', 1, 3)) socket_to(sid, 'asFx', { k: 'an', s: sid, p: q }); }
}
function socket_to(sid, ev, d) { for (const s in players) if (s !== sid) io.to(s).emit(ev, d); }

// ==========================================
// 🔌 ★ver.71：急に落ちた人を、combat 死にしない
//   ・自分で抜けた（✕終了・ページを閉じた）→ 今までどおり、戦闘中なら持ち物がその場に落ちる
//   ・回線が切れた・サーバーに切られた → 落とさない。10分のうちに同じ画面でつなぎ直せば、同じ場所・同じ体力・戦闘中の残り時間も続きから
//   ・画面ごと閉じてしまった時は、戻ってきた時に、その時の持ち物の一覧を渡す（保存チェストに足りない物だけ返る）
//   ・わざと回線を切って逃げるのをくり返す人は、1時間に3回まで。4回目からは、1分もどらなければ今までどおり落ちる
// ==========================================
const OUT = { pg: new Map(), back: new Map(), gone: new Map(), cuts: new Map() }, OUT_MS = 600000, OUT_MAX = 3, OUT_WAIT = 60000;   // pg：接続 → 画面の番号　back：アカウント → 落ちた時のようす　gone：抜けた接続 → 時刻　cuts：アカウント → 戦闘中に切れた時刻
const outCap = (m, n) => { while (m.size > n) m.delete(m.keys().next().value); };
function outPg(d) { const s = String((d && d.pg) || ''); return /^[a-f0-9]{24}$/.test(s) ? s : ''; }
function outSame(k, pg) {   // 同じ画面からのつなぎ直しなら、その時の名前
  if (!pg) return null; const b = OUT.back.get(k); if (b && b.pg === pg && Date.now() - b.at < OUT_MS) return { n: b.name };
  for (const s in players) { const o = OUT.pg.get(s); if (players[s].id === k && o && o.pg === pg) return { n: players[s].nickReal || players[s].name }; } return null;
}
function outBusy(k, pg) { for (const s in players) { const p = players[s], o = OUT.pg.get(s); if (p.id === k && o && o.pg !== pg && Date.now() - (p.lastUpdateT || p.cbJoin || 0) < 6000) return true; } return false; }   // ほかの画面で、いま遊んでいる
function outDup(sid) {   // ほかの端末から入ったので、この接続を切る。戦闘中に何回もくり返す人は、抜けたのと同じ（1 を返す）
  const p = players[sid], o = OUT.pg.get(sid), now = Date.now(); if (!p || !(p.cbUntil - 1000 > now) || !cbOn() || now - (p.cbJoin || 0) < CB_GRACE_MS) return 0;
  const k = String(p.id), c = (OUT.cuts.get(k) || []).filter((t) => now - t < 3600000); c.push(now); OUT.cuts.delete(k); OUT.cuts.set(k, c); outCap(OUT.cuts, 300); if (c.length <= OUT_MAX) return 0; if (o) o.bye = now; return 1;
}
function outKeep(sid, reason) {   // 落ちた人を預かったら true（false なら、自分で抜けた）
  const p = players[sid], o = OUT.pg.get(sid), now = Date.now(); OUT.pg.delete(sid); if (!p) return true; OUT.gone.set(sid, now); outCap(OUT.gone, 400);
  const r = String(reason || ''); if (r === 'client namespace disconnect' || (o && o.bye && now - o.bye < 15000)) return false;
  const k = String(p.id), left = p.cbUntil - 1000 > now && cbOn() && !duelActive(sid) ? p.cbUntil - now : 0;
  const b = { at: now, pg: o ? o.pg : '', name: p.nickReal || p.name, pub: p.name, join: p.cbJoin || now, x: p.x, y: p.y, z: p.z, hp: p.health, left: left, inv: left && Array.isArray(p.cbInv) ? p.cbInv.slice() : null };
  if (left && !/^(server|forced)/.test(r)) {
    const c = (OUT.cuts.get(k) || []).filter((t) => now - t < 3600000); c.push(now); OUT.cuts.delete(k); OUT.cuts.set(k, c); outCap(OUT.cuts, 300);
    if (c.length > OUT_MAX && now - b.join >= CB_GRACE_MS && (IS_MAIN || WCFG.dropOnDeath)) setTimeout(() => {   // 何回もくり返す人：もどらなければ、抜けたのと同じ
      if (OUT.back.get(k) !== b || !b.inv) return; const L = b.inv; b.inv = null; b.left = 0; if (L.length) fxDropsAt(L, b.x, b.y - 0.15, b.z, 'death', sid, false); io.to(GAME_ROOM).emit('fxCbLog', { name: b.pub, n: L.length });
    }, OUT_WAIT);
  }
  OUT.back.delete(k); OUT.back.set(k, b); outCap(OUT.back, 300);
  if (left && !Object.keys(players).some((x) => x !== sid && players[x].id === p.id)) { io.to(GAME_ROOM).emit('fxCbOut', { name: p.name }); console.log('[戦闘中に切断] ' + p.name + '（' + r + '）持ち物は預かりました'); }
  return true;
}
function outBack(k, sid, pg) {   // もどってきた
  const b = OUT.back.get(k), p = players[sid], now = Date.now(); if (!b || !p) return; OUT.back.delete(k); if (now - b.at > OUT_MS) return;
  if (pg && b.pg === pg) { p.cbJoin = b.join; p.x = b.x; p.y = b.y; p.z = b.z; p.health = b.hp; if (b.left > 0) { p.cbUntil = now + b.left; p.cbInv = b.inv; p.cbSent = now; io.to(sid).emit('fxCombat', { ms: b.left, inv: 1 }); } }   // 同じ画面：続きから
  else if (b.inv && b.inv.length) io.to(sid).emit('fxCbBack', { list: b.inv });
}
function outMinus(p, list) {   // 自分で落とした物は、預かる一覧からすぐに消す（増やせないように）
  if (!p.cbInv || !p.cbInv.length) return;
  list.slice(0, 200).forEach((d) => { if (!d) return; const i = p.cbInv.findIndex((q) => q.id === String(d.id || '') && (q.k === 'i') === (String(d.k || '') === 'i')); if (i < 0) return; const q = p.cbInv[i]; if (q.k === 'i' && q.n > (d.n | 0)) p.cbInv[i] = Object.assign({}, q, { n: q.n - Math.max(1, d.n | 0) }); else p.cbInv.splice(i, 1); });
}

// ==========================================
// ⚔️ ★ver.51：戦闘中（Combat）
//   ほかのプレイヤー（と pro の偽物）に攻撃された・攻撃した → 15秒の「戦闘中」。15秒のうちにまた攻撃されたら、15秒からやり直し
//   戦闘中に抜けると、持ち物がその場に落ちる（入ってすぐの5分の保護中・決闘中・PvP なしの個人サーバーは落ちない）
//   ふつうの Bot・ボス・pro でない偽物の攻撃は、数えない。持ち物は、戦闘中だけクライアントから教えてもらう（fxCbInv）
// ==========================================
const CB_MS = 15000, CB_GRACE_MS = 300 * 1000;
function cbOn() { return IS_MAIN || !!WCFG.pvp; }
function cbTag(sid) {
  const p = players[sid]; if (!p || !cbOn()) return; { const d76 = duelActive(sid); if (d76 && !d76.o.bet) return; }   // ★ver.76：練習の決闘では「戦闘中」にしない
  const now = Date.now(), was = p.cbUntil > now;
  p.cbUntil = now + CB_MS;
  if (!was || now - (p.cbSent || 0) >= 700) { p.cbSent = now; io.to(sid).emit('fxCombat', { ms: CB_MS, inv: was ? 0 : 1 }); }
}
function cbClear(sid) { const p = players[sid]; if (!p || !(p.cbUntil > 0)) return; p.cbUntil = 0; p.cbInv = null; io.to(sid).emit('fxCombat', { ms: 0 }); }
function cbInvClean(list) {   // クライアントから来た持ち物の一覧を点検（落とせない物・守るアイテムは入れない）
  const out = [];
  for (let i = 0; i < list.length && out.length < 80; i++) {
    const d = list[i]; if (!d || typeof d !== 'object') continue;
    const k = String(d.k || ''), id = String(d.id || '');
    if (!/^[wia]$/.test(k) || !FX_DROP_ID_RE.test(id) || !uidOk(id) || FX_DROP_DENY_RE.test(id) || FX_PROT_RE.test(id)) continue;
    out.push({ k: k, id: id, n: Math.round(num(d.n, 1, 999, 1)), am: Math.round(num(d.am, 0, 9999, 0)), at: d.at === 'omni' ? 'omni' : '' });
  }
  return out;
}
function fxDropsAt(items, cx, cy, cz, src, sid, rare) {   // サーバーが落とし物を出す（まわりに、うずまきに並べる）
  const recs = [], now = Date.now();
  items.forEach((it) => { let n = Math.max(1, it.n | 0); do { const m = Math.min(99, n); n -= m; recs.push({ did: 0, k: it.k, id: it.id, n: m, am: it.am | 0, at: it.at === 'omni' ? 'omni' : '', s: sid || '', src: src, rare: rare ? 1 : 0, born: now, wl: it.wl | 0 }); } while (n > 0 && recs.length < 120); });
  if (!recs.length) return;
  recs.forEach((r, i) => { const a = i * 2.399963, rad = Math.min(2.6, 0.7 + 0.3 * Math.sqrt(i + 1)); r.x = Math.round((cx + Math.cos(a) * rad) * 100) / 100; r.y = Math.round(cy * 100) / 100; r.z = Math.round((cz + Math.sin(a) * rad) * 100) / 100; });
  fxDropMakeRoom(recs.length);
  const pub = recs.map((r) => { r.did = ++fxDropSeq; fxDrops.set(r.did, r); return fxDropPublic(r); });
  io.to(GAME_ROOM).emit('fxDropAdd', { list: pub });
}
function cbOnLeave(sid) {   // ★ver.71：自分で抜けた時だけ（回線切れ・kick は、上の outKeep が預かる）
  const p = players[sid]; if (!p || !cbOn()) return;
  if (!(p.cbUntil - 1000 > Date.now())) return;   // 画面の数字が 0 になっていたら、もう戦闘中ではない（通信の遅れの分、1秒おまけ）
  { const d76 = duelActive(sid); if ((d76 && !d76.o.bet) || (!IS_MAIN && !WCFG.dropOnDeath)) return; }   // ★ver.76：真剣勝負の途中で抜けたら、落とす
  if (Date.now() - (p.cbJoin || 0) < CB_GRACE_MS) return;   // 入ってすぐの保護（やられた時と同じ）
  const list = Array.isArray(p.cbInv) ? p.cbInv : []; list.forEach((it) => { if (it.k === 'w') it.wl = msStageOf(p, it.id); });   // ★ver.68：⭐
  if (list.length) fxDropsAt(list, p.x, p.y - 0.15, p.z, 'death', sid, false);
  io.to(GAME_ROOM).emit('fxCbLog', { name: p.name, n: list.length });
  console.log('[戦闘中に退出] ' + p.name + '（' + list.length + ' 種類を落とした）');
}

// ==========================================
// ⛏️ ★ver.52：鉱山（マップの西の壁のまん中から道。ショップの人・鉱石はクライアントが作る）
//   ・鉱山の中は PvP なし（戦闘中の人は別。Bot・偽物もねらわない）。置く物は置けない
//   ・つるはしの強化（Lv・エンチャント）は、アカウントごとにサーバーが覚える（GAS の「サーバー保存」の mine）
//   ・魔導書：魔法の見た目を まわりの人にも送る（fxSpell → fxSpellFx）。Owner の /grimoire（とても強い魔導書）
// ==========================================
const MINE_ON = IS_MAIN;
const MINE = { road: 5, x1: -WORLD_HALF - 36, x0: -WORLD_HALF - 36 - 210, z0: -100, z1: 100 };   // 道は x＝壁〜x1、囲いは x0〜x1・z0〜z1（★クライアントはこの数字で作ります）
function minePubInfo() { return { v: 1, on: MINE_ON, wallX: -WORLD_HALF, road: MINE.road, x0: MINE.x0, x1: MINE.x1, z0: MINE.z0, z1: MINE.z1 }; }
function mineIn(x, z) {   // 鉱山（道と囲い。壁の分も少し入れる）
  if (GD_ON && gdIn(x, z)) return true;   // ★ver.58：地面採掘ゾーンも、鉱山と同じあつかい（PvPなし・置く物は置けない）
  if (!MINE_ON || !Number.isFinite(x) || !Number.isFinite(z)) return false;
  if (x > -WORLD_HALF + 1.5) return false;
  if (x >= MINE.x1 - 2 && Math.abs(z) <= MINE.road + 1.5) return true;
  return x > MINE.x0 - 3 && x < MINE.x1 + 3 && z > MINE.z0 - 3 && z < MINE.z1 + 3;
}
function mineSafe(p) { return !!p && !(p.y >= NETHER_Y) && mineIn(p.x, p.z) && !(p.cbUntil > Date.now()); }   // 鉱山の中で、戦闘中ではない人（攻撃できない・されない）

// ---------- つるはしの強化（アカウントごと） ----------
const MINE_MAX = { lv: 10, ef: 5, fo: 3, ey: 3 };
const MINE_REQ = { ef: [2, 3, 5, 7, 9], fo: [3, 5, 8], ey: [2, 4, 7] };   // エンチャントの Lv を上げるのに必要な「つるはし Lv」（クライアントと同じ）
const mineProf = new Map();   // アカウントのかぎ（ハッシュ）→ { lv, ef, fo, ey, at }
const MINEP = { loaded: false, dirty: false, t: null, saving: false };
function mineKey(p) {
  const base = p && p.id ? 'i:' + String(p.id).trim() : 'n:' + String((p && (p.nickReal || p.name)) || '').trim().toLowerCase();
  return crypto.createHash('sha256').update('fx84mine|' + TRADE_SECRET + '|' + base).digest('hex').slice(0, 24);
}
function mineClean(o) {
  const n = (v, a, b) => { v = Math.floor(Number(v)); return Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : a; };
  const r = { lv: n(o && o.lv, 1, MINE_MAX.lv), ef: n(o && o.ef, 0, MINE_MAX.ef), fo: n(o && o.fo, 0, MINE_MAX.fo), ey: n(o && o.ey, 0, MINE_MAX.ey), at: n(o && o.at, 0, 9e15) };
  ['ef', 'fo', 'ey'].forEach((k) => { while (r[k] > 0 && r.lv < MINE_REQ[k][r[k] - 1]) r[k]--; });   // つるはしの Lv が足りないエンチャントは下げる
  return r;
}
function mineGetOf(p) { return mineProf.get(p.mineK || (p.mineK = mineKey(p))) || null; }
function minePub(p, extra) { const k = p.mineK || (p.mineK = mineKey(p)), m = mineProf.get(k); return Object.assign({ p: m ? { lv: m.lv, ef: m.ef, fo: m.fo, ey: m.ey } : { lv: 1, ef: 0, fo: 0, ey: 0 }, fresh: !m, on: MINE_ON, info: minePubInfo() }, extra || {}); }
function mineUpgrade(p, k, to) {   // '' ＝ OK ／ 文 ＝ できない理由
  if (!MINE_ON) return 'このサーバーには鉱山がありません';
  if (!Object.prototype.hasOwnProperty.call(MINE_MAX, k)) return '変な強化です';
  const key = p.mineK || (p.mineK = mineKey(p));
  const m = mineProf.get(key) || { lv: 1, ef: 0, fo: 0, ey: 0, at: 0 };
  if (to !== m[k] + 1) return 'いまの強さとちがいます（画面を開き直してください）';
  if (to > MINE_MAX[k]) return 'これ以上は強くできません';
  if (k !== 'lv' && m.lv < MINE_REQ[k][to - 1]) return 'つるはしを Lv.' + MINE_REQ[k][to - 1] + ' まで強化してから';
  m[k] = to; m.at = Date.now(); mineProf.set(key, m);
  mineSaveSoon();
  return '';
}
function mineRestore(json) {   // 起動した時：保存してあった強化を読む（もう覚えている分とは、大きい方を使う）
  let o = {};
  try { o = JSON.parse(json || '{}') || {}; } catch (e) { o = {}; }
  let n = 0;
  Object.keys(o).forEach((k) => {
    if (!/^[0-9a-f]{24}$/.test(k)) return;
    const s = mineClean(o[k]), cur = mineProf.get(k);
    if (cur) { ['lv', 'ef', 'fo', 'ey', 'at'].forEach((f) => { cur[f] = Math.max(cur[f] | 0, s[f]); }); } else mineProf.set(k, s);
    n++;
  });
  MINEP.loaded = true;
  return n;
}
function mineDump() { const o = {}; mineProf.forEach((m, k) => { o[k] = { lv: m.lv, ef: m.ef, fo: m.fo, ey: m.ey, at: m.at || 0 }; }); return JSON.stringify(o); }
function mineSaveSoon() { if (!IS_MAIN) return; MINEP.dirty = true; if (!MINEP.t) MINEP.t = setTimeout(() => { MINEP.t = null; mineFlush().catch(() => {}); }, 15000); }
async function mineFlush() {
  if (!MINEP.dirty || !IS_MAIN) return true;
  if (!SAVE.ready || !MINEP.loaded || MINEP.saving) { if (!MINEP.t) MINEP.t = setTimeout(() => { MINEP.t = null; mineFlush().catch(() => {}); }, 30000); return false; }   // 読みこめるまでは保存しない（空っぽで上書きしないため）
  MINEP.saving = true; MINEP.dirty = false;
  let ok = false;
  try { ok = await srvSet('mine', mineDump()); } catch (e) { ok = false; }
  MINEP.saving = false;
  if (!ok) { MINEP.dirty = true; if (!MINEP.t) MINEP.t = setTimeout(() => { MINEP.t = null; mineFlush().catch(() => {}); }, 60000); }
  return ok;
}

// ==========================================
// ⛏️💎 ★ver.58：地面採掘ゾーン（マップの東の壁・まん中より北から道。試練の塔とは重ならない）
//   ・地面の高さ（0.5m の網・深さ cm）と、埋まっている物（3日ごとに作り直す）はサーバーが持つ
//   ・掘る力（つるはしの Lv・効率）はサーバーの鉱山の記録から。1回で掘る量もサーバーが決める
//   ・埋まっている物は「見えてきた物」だけクライアントに教える（透視のズル対策）
//   ・手に入れた物は アイテムID に中身と「しるし（HMAC）」が入っている。売った・みがいた・割った物は使用済みに（2回売れない）
//   ・KP に換える時は GAS（fpsMineSell）。1日の上限は GAS の MINE_KP_DAILY
// ==========================================
const GD_ON = IS_MAIN;
const GD = (() => { const x0 = WORLD_HALF + 36, zr = -45; return { wallX: WORLD_HALF, zr: zr, road: 5, x0: x0, x1: x0 + 110, z0: -112, z1: 20, ax0: x0 + 34, az0: zr - 28, N: 112, cs: 0.5, dmax: 16, st: [x0 + 16, zr + 20] }; })();
const GD_CYCLE_MS = 3 * 86400000;   // 3日でリセット
const GD_COUNT = 4500;              // 埋まっている物の数
const GD_REACH = 7.5, GD_ST_R = 9.5, GD_KP_PER_FK = 10;
const GD_PICK_SP = [1, 1, 1.2, 1.4, 1.65, 1.9, 2.2, 2.5, 2.85, 3.2, 3.6], GD_BR = 0.85;
//  [分類, 名前, アイコン, 色, 色2, 基本の値段(FK), 出はじめる深さ(m), 出やすさ, 小さい半径, 大きい半径, 形]  ★クライアント（fx89）と同じ
const GD_TY = {
  s1: ['st', '石ころ', '', '', '', 0.12, 0, 30, 0.12, 0.40], s2: ['st', '花崗岩', '', '', '', 0.16, 0, 14, 0.14, 0.45], s3: ['st', '玄武岩', '', '', '', 0.16, 2, 12, 0.14, 0.45], s4: ['st', '砂岩', '', '', '', 0.12, 0, 12, 0.12, 0.40],
  s5: ['st', '火打石', '', '', '', 0.30, 1, 7, 0.10, 0.28], s6: ['st', '黒曜石', '', '', '', 1.6, 6, 3, 0.12, 0.32],
  o1: ['or', '石炭', '', '', '', 0.5, 0, 12, 0.15, 0.40], o2: ['or', '銅鉱石', '', '', '', 0.9, 0, 9, 0.15, 0.40], o3: ['or', '鉄鉱石', '', '', '', 1.2, 1, 8, 0.15, 0.42], o4: ['or', '銀鉱石', '', '', '', 2.4, 3, 5, 0.14, 0.38],
  o5: ['or', '金鉱石', '', '', '', 4.5, 5, 3.5, 0.14, 0.38], o6: ['or', 'プラチナ鉱石', '', '', '', 7, 8, 1.8, 0.13, 0.34], o7: ['or', 'ラピスラズリ', '', '', '', 3, 3, 3, 0.12, 0.34], o8: ['or', 'マラカイト', '', '', '', 3.5, 4, 2.5, 0.12, 0.34],
  o9: ['or', 'ミスリル鉱石', '', '', '', 14, 11, 0.7, 0.12, 0.30],
  g1: ['gm', '水晶', '', '', '', 1.2, 0, 6, 0.05, 0.16], g2: ['gm', 'アメジスト', '', '', '', 2.2, 2, 4, 0.05, 0.15], g3: ['gm', 'シトリン', '', '', '', 2.4, 2, 3.5, 0.05, 0.15], g4: ['gm', 'ガーネット', '', '', '', 3, 3, 3, 0.04, 0.12],
  g5: ['gm', 'ペリドット', '', '', '', 3.4, 3, 2.6, 0.04, 0.12], g6: ['gm', 'トパーズ', '', '', '', 4, 5, 2.2, 0.04, 0.13], g7: ['gm', 'アクアマリン', '', '', '', 4.5, 5, 2, 0.04, 0.13], g8: ['gm', 'トルマリン', '', '', '', 5, 6, 1.7, 0.04, 0.13],
  g9: ['gm', 'ヒスイ', '', '', '', 5, 5, 1.6, 0.06, 0.16], ga: ['gm', 'オパール', '', '', '', 7, 7, 1.2, 0.05, 0.13], gb: ['gm', 'ムーンストーン', '', '', '', 4, 4, 1.8, 0.05, 0.13], gc: ['gm', 'ルビー', '', '', '', 9, 8, 1.1, 0.035, 0.11],
  gd: ['gm', 'サファイア', '', '', '', 9, 8, 1.1, 0.035, 0.11], ge: ['gm', 'エメラルド', '', '', '', 10, 9, 0.9, 0.035, 0.11], gf: ['gm', 'タンザナイト', '', '', '', 11, 10, 0.7, 0.035, 0.10], gg: ['gm', 'ダイヤモンド', '', '', '', 16, 11, 0.55, 0.03, 0.09],
  gh: ['gm', 'アレキサンドライト', '', '', '', 22, 12, 0.25, 0.03, 0.08], gi: ['gm', 'ペイナイト', '', '', '', 40, 14, 0.08, 0.03, 0.07],
  e1: ['ge', 'まるい石（ジオード）', '', '', '', 0, 2, 2.4, 0.14, 0.34], e2: ['ge', 'こぶだらけの石（ジオード）', '', '', '', 0, 6, 1.0, 0.18, 0.42],
  f1: ['fo', 'アンモナイトの化石', '', '', '', 3, 2, 1.6, 0.12, 0.30], f2: ['fo', '三葉虫の化石', '', '', '', 3.5, 3, 1.3, 0.10, 0.24], f3: ['fo', '魚の化石', '', '', '', 4, 3, 1.1, 0.14, 0.32],
  f4: ['fo', '恐竜の歯の化石', '', '', '', 7, 6, 0.6, 0.08, 0.20], f5: ['fo', '琥珀（虫入り）', '', '', '', 8, 4, 0.7, 0.06, 0.16],
  k1: ['k', '割れたジオード', '', '', '', 0, 99, 0, 0.14, 0.42]
};
const GD_CRY = { c1: ['水晶', 1.5], c2: ['スモーキークォーツ', 1.8], c3: ['アメジスト', 2.8], c4: ['シトリン', 3], c5: ['セレスタイト', 3.6], c6: ['めのう', 3.2], c7: ['ホタル石', 4.2], c8: ['虹色の結晶', 10] };
const GD_RREF = { st: 0.25, or: 0.25, gm: 0.1, ge: 0.3, fo: 0.22, k: 0.3 };
const GD_ID_RE = /^fx89_([a-z0-9]{2})([a-z0-9]{2})(\d{2})([0-9a])([a-z0-9]{2})(\d)_([a-z0-9]{5})([a-z0-9]{5})$/;
const gdPolishOk = (t) => { const T = GD_TY[t]; return !!T && (T[0] === 'gm' || T[0] === 'fo' || T[0] === 'k' || t === 's6' || t === 'o7' || t === 'o8'); };
const gdCrackOk = (t) => { const T = GD_TY[t]; return !!T && (T[0] === 'ge' || (T[0] === 'st' && t !== 's6')); };
const GDS = { cyc: -1, dep: null, objs: [], grid: new Map(), rev: null, tak: null, spent: new Set(), ops: 0, dirty: false, spDirty: false, t: null, loaded: false, saving: false, pend: null };
const gdCyc = () => Math.floor(Date.now() / GD_CYCLE_MS);
const gdNext = () => (gdCyc() + 1) * GD_CYCLE_MS - Date.now();
const gdR2 = (n) => Math.round(n * 100) / 100;
function gdIn(x, z) {   // 道と囲い（壁の分も少し入れる）
  if (!GD_ON || !Number.isFinite(x) || !Number.isFinite(z)) return false;
  if (x > GD.wallX - 1.5 && x <= GD.x0 + 1 && Math.abs(z - GD.zr) <= GD.road + 1.5) return true;
  return x > GD.x0 - 3 && x < GD.x1 + 3 && z > GD.z0 - 3 && z < GD.z1 + 3;
}
function gdInArea(x, z) { const S = GD.N * GD.cs; return x >= GD.ax0 && x <= GD.ax0 + S && z >= GD.az0 && z <= GD.az0 + S; }
function gdProf(p) { const m = p ? mineGetOf(p) : null; return { lv: m ? m.lv : 1, ef: m ? m.ef : 0 }; }
function gdInfo(p) { gdEnsure(); return { v: 1, on: GD_ON, wallX: GD.wallX, zr: GD.zr, road: GD.road, x0: GD.x0, x1: GD.x1, z0: GD.z0, z1: GD.z1, ax0: GD.ax0, az0: GD.az0, N: GD.N, cs: GD.cs, dmax: GD.dmax, st: GD.st, cyc: GDS.cyc, next: gdNext(), prof: gdProf(p) }; }
function gdRng(seed) { let a = seed >>> 0 || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function gdGridKey(x, z) { return Math.floor(x / 2) + ',' + Math.floor(z / 2); }
function gdNear(x, z, R, fn) { const a = Math.floor((x - R - 0.5) / 2), b = Math.floor((x + R + 0.5) / 2), c = Math.floor((z - R - 0.5) / 2), e = Math.floor((z + R + 0.5) / 2); for (let i = a; i <= b; i++) for (let j = c; j <= e; j++) { const L = GDS.grid.get(i + ',' + j); if (L) for (const o of L) if (Math.hypot(o.x - x, o.z - z) <= R + o.r) fn(o); } }
function gdPick(depth, R) {
  const dd = depth / GD.dmax; let tot = 0; const W = [];
  for (const k in GD_TY) { const T = GD_TY[k]; if (T[0] === 'k' || depth < T[6]) continue; let w = T[7] * (1 + (depth - T[6]) / (GD.dmax - T[6] + 0.5)); if (T[0] === 'st') w *= (1.6 - dd); W.push([k, w]); tot += w; }
  let x = R() * tot; for (const e of W) { if ((x -= e[1]) <= 0) return e[0]; } return 's1';
}
function gdGen(cyc) {   // その回（3日）の地面と、埋まっている物
  const h = crypto.createHash('sha256').update('gd|' + TRADE_SECRET + '|' + cyc).digest(), R = gdRng(h.readUInt32LE(0));
  const Vn = GD.N + 1, S = GD.N * GD.cs;
  GDS.dep = new Uint16Array(Vn * Vn); GDS.objs = []; GDS.grid = new Map(); GDS.ops = 0;
  for (let tries = 0; GDS.objs.length < GD_COUNT && tries < GD_COUNT * 4; tries++) {
    const depth = 0.25 + Math.pow(R(), 0.85) * (GD.dmax - 0.9), t = gdPick(depth, R), T = GD_TY[t];
    const r = Math.round((T[8] + (T[9] - T[8]) * Math.pow(R(), 1.6 - Math.min(0.6, depth * 0.035))) * 1000) / 1000;
    const x = gdR2(GD.ax0 + 1 + R() * (S - 2)), z = gdR2(GD.az0 + 1 + R() * (S - 2)), y = gdR2(-Math.max(depth, r + 0.15));
    if (y - r < -GD.dmax + 0.05) continue;
    let hit = false; gdNear(x, z, r + 0.05, (o) => { if (!hit && Math.hypot(o.x - x, o.y - y, o.z - z) < o.r + r + 0.05) hit = true; }); if (hit) continue;
    const q = Math.max(0, Math.min(99, Math.round(30 + depth * 3 + (R() + R() + R() - 1.5) * 30)));
    const o = { i: GDS.objs.length, t: t, x: x, y: y, z: z, r: r, q: q, d: Math.min(9, Math.floor(depth / 1.6)) };
    GDS.objs.push(o); const gk = gdGridKey(x, z); if (!GDS.grid.has(gk)) GDS.grid.set(gk, []); GDS.grid.get(gk).push(o);
  }
  GDS.rev = new Uint8Array(GDS.objs.length); GDS.tak = new Uint8Array(GDS.objs.length); GDS.cyc = cyc;
  if (GDS.pend && GDS.pend.cyc === cyc) { gdApplySaved(GDS.pend); GDS.pend = null; }
  console.log('[⛏️地面採掘] ' + cyc + ' 回目の地面を作りました（埋まっている物 ' + GDS.objs.length + ' 個）');
}
function gdEnsure() {
  if (!GD_ON) return;
  const c = gdCyc(); if (GDS.cyc === c && GDS.dep) return;
  const first = GDS.cyc < 0; gdGen(c);
  if (!first) { io.to(GAME_ROOM).emit('fxGdReset', { cyc: c, next: gdNext() }); GDS.dirty = true; gdSaveSoon(); }
}
function gdDepNear(x, z) { const i = Math.round((x - GD.ax0) / GD.cs), j = Math.round((z - GD.az0) / GD.cs); if (i < 0 || j < 0 || i > GD.N || j > GD.N) return 0; return GDS.dep[j * (GD.N + 1) + i]; }
function gdH(x, z) {   // ★クライアントと同じ
  const N = GD.N, Vn = N + 1, fx = (x - GD.ax0) / GD.cs, fz = (z - GD.az0) / GD.cs, d = GDS.dep; if (!(fx >= 0 && fz >= 0 && fx <= N && fz <= N)) return 0;
  const i = Math.min(N - 1, Math.floor(fx)), j = Math.min(N - 1, Math.floor(fz)), u = fx - i, v = fz - j;
  const a = d[j * Vn + i], b = d[j * Vn + i + 1], c = d[(j + 1) * Vn + i], e = d[(j + 1) * Vn + i + 1];
  return -((a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + e * u) * v) / 100;
}
function gdAmt(lv, ef, dcm) { const sp = GD_PICK_SP[Math.max(1, Math.min(10, lv | 0))] * (1 + 0.2 * Math.max(0, Math.min(5, ef | 0))), dm = dcm / 100, hard = 1 + 0.24 * dm + 0.012 * dm * dm; return Math.round(30 * Math.sqrt(sp) / hard * 10) / 10; }
function gdBrush(x, z, a) {   // ★クライアントと同じ
  const N = GD.N, Vn = N + 1, cs = GD.cs, dmax = Math.round(GD.dmax * 100), d = GDS.dep;
  const i0 = Math.max(1, Math.ceil((x - GD_BR - GD.ax0) / cs)), i1 = Math.min(N - 1, Math.floor((x + GD_BR - GD.ax0) / cs)), j0 = Math.max(1, Math.ceil((z - GD_BR - GD.az0) / cs)), j1 = Math.min(N - 1, Math.floor((z + GD_BR - GD.az0) / cs));
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const dx = GD.ax0 + i * cs - x, dz = GD.az0 + j * cs - z, q = Math.sqrt(dx * dx + dz * dz) / GD_BR; if (q >= 1) continue; const k = j * Vn + i; d[k] = Math.min(dmax, Math.round(d[k] + a * (1 - q * q))); }
}
function gdExpo(o) { const r = o.r, k = r * 0.7, S = (gdH(o.x, o.z) + gdH(o.x + k, o.z) + gdH(o.x - k, o.z) + gdH(o.x, o.z + k) + gdH(o.x, o.z - k)) / 5; return Math.max(0, Math.min(1, (o.y + r - S) / (2 * r))); }
const gdObjPub = (o) => ({ i: o.i, t: o.t, x: o.x, y: o.y, z: o.z, r: o.r });
function gdReveal(x, z) {   // 掘ったまわりで「見えてきた物」を、みんなに知らせる
  const out = [];
  gdNear(x, z, GD_BR + 0.6, (o) => {
    if (GDS.rev[o.i] || GDS.tak[o.i]) return;
    const k = o.r * 0.7, S = Math.min(gdH(o.x, o.z), gdH(o.x + k, o.z), gdH(o.x - k, o.z), gdH(o.x, o.z + k), gdH(o.x, o.z - k));
    if (o.y + o.r > S - 0.18) { GDS.rev[o.i] = 1; out.push(gdObjPub(o)); }
  });
  if (out.length) io.to(GAME_ROOM).emit('fxGdObj', { list: out });
}
function gdRle(a) { const out = []; let v = a[0], n = 0; for (let i = 0; i < a.length; i++) { if (a[i] === v) n++; else { out.push(v, n); v = a[i]; n = 1; } } out.push(v, n); return out; }
function gdState(p) { gdEnsure(); const objs = []; GDS.objs.forEach((o) => { if (GDS.rev[o.i] && !GDS.tak[o.i]) objs.push(gdObjPub(o)); }); return { cyc: GDS.cyc, dep: gdRle(GDS.dep), objs: objs, prof: gdProf(p) }; }
function gdPatch(x, z) { const N = GD.N, Vn = N + 1, ci = Math.round((x - GD.ax0) / GD.cs), cj = Math.round((z - GD.az0) / GD.cs), i0 = Math.max(0, ci - 12), j0 = Math.max(0, cj - 12), i1 = Math.min(N, ci + 12), j1 = Math.min(N, cj + 12), w = i1 - i0 + 1, h = j1 - j0 + 1, d = []; if (w <= 0 || h <= 0) return null; for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) d.push(GDS.dep[j * Vn + i]); return { i0: i0, j0: j0, w: w, h: h, d: d }; }
// ---- アイテムID（中身＋しるし） ----
const gdB36 = (n, len) => { let s = Math.max(0, Math.floor(n)).toString(36); while (s.length < len) s = '0' + s; return s.slice(-len); };
const gdSig = (body, uid) => gdB36(crypto.createHmac('sha256', TRADE_SECRET).update('fx89|' + body + uid).digest().readUIntBE(0, 3), 5);
function gdUid() { let u = ''; do { u = gdB36(crypto.randomBytes(4).readUInt32BE(0) % 60466176, 5); } while (GDS.spent.has(u)); return u; }
function gdMakeId(o) {
  const body = o.t + gdB36(Math.round(o.r * 1000), 2) + String(Math.max(0, Math.min(99, o.q | 0))).padStart(2, '0') + gdB36(Math.max(0, Math.min(10, o.p | 0)), 1) + (o.c || '00') + String(Math.max(0, Math.min(9, o.d | 0)));
  const uid = gdUid(); return 'fx89_' + body + '_' + uid + gdSig(body, uid);
}
function gdParse(id) {
  const m = GD_ID_RE.exec(String(id || '')); if (!m || !GD_TY[m[1]]) return null;
  if (gdSig(m[1] + m[2] + m[3] + m[4] + m[5] + m[6], m[7]) !== m[8]) return null;
  return { id: String(id), t: m[1], r: parseInt(m[2], 36) / 1000, q: parseInt(m[3], 10), p: parseInt(m[4], 36), c: m[5] === '00' ? '' : m[5], d: parseInt(m[6], 10), uid: m[7] };
}
function gdValue(o) {   // FK（小数）★クライアントと同じ
  const T = GD_TY[o.t]; if (!T) return 0;
  const base = T[0] === 'k' ? ((GD_CRY[o.c] && GD_CRY[o.c][1]) || 1) : T[5];
  return Math.max(0, base * Math.pow(o.r / GD_RREF[T[0]], 2) * (0.4 + o.q / 100 * 1.2) * (gdPolishOk(o.t) ? 1 + 0.16 * o.p : 1));
}
function gdPolish(o) {   // みがく：きれいになる（欠けることも）
  if (Math.random() >= 0.03 + 0.035 * o.p) return { res: 'ok', neu: Object.assign({}, o, { p: o.p + 1 }) };
  const T = GD_TY[o.t], r = Math.round(o.r * (0.6 + Math.random() * 0.2) * 1000) / 1000, q = Math.max(0, o.q - Math.round(4 + Math.random() * 8));
  if (r < T[8] * 0.6) return { res: 'break', neu: null };
  return { res: 'chip', neu: Object.assign({}, o, { r: r, q: q, p: Math.max(0, o.p - 1) }) };
}
function gdCrack(o) {   // 割る：ジオードは必ず結晶。ただの石は、たまに結晶入り（深い物ほど）
  const T = GD_TY[o.t], h = crypto.createHmac('sha256', TRADE_SECRET).update('crack|' + o.uid).digest(), u = (k) => h.readUInt16BE(k) / 65535;
  if (T[0] === 'st' && u(0) >= 0.04 + o.d * 0.012) return { res: 'stone', neu: null };
  const W = [['c1', 30], ['c2', 18], ['c3', 16 + o.d * 1.2], ['c4', 12 + o.d], ['c5', 6 + o.d * 0.8], ['c6', 8], ['c7', 4 + o.d * 0.6], ['c8', 0.6 + o.d * 0.25]];
  if (o.t === 'e2') W.forEach((w) => { if (/c[5-8]/.test(w[0])) w[1] *= 1.8; });
  let tot = 0; W.forEach((w) => { tot += w[1]; }); let x = u(2) * tot, c = 'c1'; for (const w of W) { if ((x -= w[1]) <= 0) { c = w[0]; break; } }
  const q = Math.max(0, Math.min(99, Math.round(25 + o.d * 4 + u(4) * 45 + (o.t === 'e2' ? 10 : 0) - (T[0] === 'st' ? 8 : 0))));
  return { res: 'geode', neu: { t: 'k1', r: o.r, q: q, p: 0, c: c, d: o.d } };
}
// ---- 保存（GAS の「サーバー保存」：gdig＝今の回の地面、gdsp＝使用済みのID） ----
function gdDump() { const rv = [], tk = []; for (let i = 0; i < GDS.objs.length; i++) { if (GDS.rev[i]) rv.push(i); if (GDS.tak[i]) tk.push(i); } return JSON.stringify({ v: 1, cyc: GDS.cyc, dep: gdRle(GDS.dep), rv: rv, tk: tk }); }
function gdApplySaved(o) {   // 今の地面と合わせる（深い方・取った方を使う）
  const a = GDS.dep, R = Array.isArray(o.dep) ? o.dep : []; let k = 0;
  for (let i = 0; i + 1 < R.length && k < a.length; i += 2) { const v = R[i] | 0, n = R[i + 1] | 0; for (let j = 0; j < n && k < a.length; j++, k++) if (v > a[k]) a[k] = v; }
  (Array.isArray(o.rv) ? o.rv : []).forEach((i) => { if (i >= 0 && i < GDS.rev.length) GDS.rev[i] = 1; });
  (Array.isArray(o.tk) ? o.tk : []).forEach((i) => { if (i >= 0 && i < GDS.tak.length) GDS.tak[i] = 1; });
}
function gdRestore(json, sp) {
  String(sp || '').split(',').forEach((u) => { if (/^[a-z0-9]{5}$/.test(u)) GDS.spent.add(u); });
  let o = null; try { o = JSON.parse(json || 'null'); } catch (e) { o = null; }
  GDS.loaded = true;
  if (!o || typeof o !== 'object') return 0;
  if (o.cyc === GDS.cyc && GDS.dep) { gdApplySaved(o); if (Object.keys(players).length) io.to(GAME_ROOM).emit('fxGdReset', { cyc: GDS.cyc, next: gdNext() }); }
  else if (o.cyc > GDS.cyc) GDS.pend = o;
  return (o.tk || []).length;
}
function gdSaveSoon() { if (!IS_MAIN) return; GDS.dirty = true; if (!GDS.t) GDS.t = setTimeout(() => { GDS.t = null; gdFlush().catch(() => {}); }, 25000); }
async function gdFlush() {
  if ((!GDS.dirty && !GDS.spDirty) || !IS_MAIN) return true;
  if (!SAVE.ready || !GDS.loaded || GDS.saving) { if (!GDS.t) GDS.t = setTimeout(() => { GDS.t = null; gdFlush().catch(() => {}); }, 30000); return false; }
  GDS.saving = true; const d1 = GDS.dirty, d2 = GDS.spDirty; GDS.dirty = false; GDS.spDirty = false;
  let ok = true;
  try { if (d1) ok = await srvSet('gdig', gdDump()); if (ok && d2) ok = await srvSet('gdsp', Array.from(GDS.spent).join(',')); } catch (e) { ok = false; }
  GDS.saving = false;
  if (!ok) { GDS.dirty = GDS.dirty || d1; GDS.spDirty = GDS.spDirty || d2; if (!GDS.t) GDS.t = setTimeout(() => { GDS.t = null; gdFlush().catch(() => {}); }, 60000); }
  return ok;
}
if (GD_ON) { gdEnsure(); setInterval(() => { try { gdEnsure(); } catch (e) { console.warn('[⛏️地面採掘]', e && e.message); } }, 60000); }

// ---------- 魔導書 ----------
const GM_TYPE_RE = /^(fire|frost|thunder|heal|ward|gale|blink|mine|star|seal|holy)$/;
const GM_ULT_RE = /^(star|seal|holy)$/;   // とても強い魔導書（いまは Owner の /grimoire だけ）
function gmNum(v, a, b) { v = Number(v); return Number.isFinite(v) ? Math.max(a, Math.min(b, v)) : 0; }

// ==========================================
// 🧰 ★ver.49：置けるチェスト（ブロックの種類 'chest'）。中身はサーバーだけが持つ。だれでも開けられる（人の土地は設定しだい）
//   壊れた時（つるはし・爆発）は、中身がその場に「落とし物」として出る（やられた時と同じ。だれでも拾える）
//   ※ブロックと同じく、サーバーの記憶だけ（再起動すると消える）。誰もいなくなった時も、買った土地の中なら残る
// ==========================================
const BOX_KIND = 'chest', BOX_SLOTS = 27, BOX_REACH = 8;
// ==========================================
// ★ver.57：ドア・カーテン・レバー・ピストン・南京錠・フィル（Owner）
//   ・ドア：下の段 b_dr(o)_x/z・上の段 b_dr(o)t_x/z（o＝開いている）。だれでも開け閉めできる（南京錠が付いていたら、合う鍵の人だけ）
//   ・カーテン：b_ct(o)_色_x/z。つながっている同じ色のカーテンを、まとめて開け閉め
//   ・レバー：b_lever（オフ）／b_lever1（オン）。となり（または、となりのブロックのとなり）のピストンを動かす
//   ・ピストン：b_ps_向き（ちぢんでいる）／b_psx_向き（のびている）＋ 頭 b_ph_向き。のびる時、前のブロックを12個まで押す。
//     ちぢむ時は、頭にくっついているブロック1個だけを引く（ねばるピストン）。押されたブロックの奥は、押されるだけ（引かれない）
//   ・南京錠：ドアの下の段の key → 6けたの番号（土地の中の分は保存する）
// ==========================================
const MECH = { locks: new Map() };
const PIS_D = { px: [1, 0, 0], nx: [-1, 0, 0], py: [0, 1, 0], ny: [0, -1, 0], pz: [0, 0, 1], nz: [0, 0, -1] };
const PIS_PUSH_MAX = 12, FILL_MAX = 4096;
const N6 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
function mkDoor(k) { const m = /^b_dr(o?)(t?)_([xz])$/.exec(String(k || '')); return m ? { open: !!m[1], top: !!m[2], ax: m[3] } : null; }
function doorKind(open, top, ax) { return 'b_dr' + (open ? 'o' : '') + (top ? 't' : '') + '_' + ax; }
function mkCur(k) { const m = /^b_ct(o?)_([a-z])_([xz])$/.exec(String(k || '')); return m ? { open: !!m[1], c: m[2], ax: m[3] } : null; }
function mkPis(k) { const m = /^b_p(s|sx|h)_(px|nx|py|ny|pz|nz)$/.exec(String(k || '')); return m ? { t: m[1], d: m[2], v: PIS_D[m[2]] } : null; }
const isLeverOn = (b) => !!b && b.kind === 'b_lever1';
function mechOut() { return { rm: [], add: [], lk: [], land: false }; }
function mechTouch(out, x, z) { if (MN_ON && mnCell(x, MN_KEEP_Y, z)) MN.resync = true; if (LAND_ON && (landAt(x + 0.5, z + 0.5) || mnCell(x, MN_KEEP_Y, z))) out.land = true; }   // ★ver.79：月の範囲の x・z なら保存（高さは見ない）
function mechFlush(out) {   // まとめて、みんなに知らせる（消す → 足す の順）
  if (out.rm.length) io.emit('fxBlockRemove', { keys: out.rm, fx: false });
  const last = new Map(); out.add.forEach((b) => last.set(fxKeyOf(b.x, b.y, b.z), b));
  last.forEach((b, k) => { if (fxBlocks.get(k) === b) io.emit('fxBlockAdd', { x: b.x, y: b.y, z: b.z, kind: b.kind, by: b.ownerName }); });
  out.lk.forEach((e) => io.emit('fxLockSet', { key: e[0], on: !!e[1] }));
  if (out.land) saveDirty();
}
function mechCellOk(x, y, z, land, any) {   // ピストン・フィルでブロックが入ってよい升目か
  if (y > FX_BLOCK_MAX_Y || y < -64) return false;
  const inPlot = landInPlot(x + 0.5, z + 0.5);
  if (landOnRoad(x + 0.5, z + 0.5)) return false;
  if (!inPlot && (x < -FX_BLOCK_HALF || x + 1 > FX_BLOCK_HALF || z < -FX_BLOCK_HALF || z + 1 > FX_BLOCK_HALF)) return false;
  if (!any && pzAt(x, y, z) !== land) return false;   // ちがう土地・部屋には押し出さない
  if (y < 0 && !(DIG_ON && digAirAt(x, y, z))) return false;
  if (Math.abs(x + 0.5 - ONLINE_TOWER.x) < 14 && Math.abs(z + 0.5 - ONLINE_TOWER.z) < 14 && y > FX_TOWER_TOP_Y - 6) return false;
  return true;
}
function pisMovable(b) { return !!b && b.kind !== BOX_KIND && b.kind !== 'b_obsid' && !/^b_p(sx|h)_/.test(b.kind) && !/^b_dr[fs]_/.test(b.kind); }   // ★ver.58：額縁も動かない（★ver.59：看板も）
// ==========================================
// 🖼️ ★ver.58：額縁（ブロックの種類 b_drf_向き）。中身はサーバーが持つ。だれでも取り出せる（人の土地は設定しだい）
//   神器・飛行機などの特別な物は、飾った本人と Owner だけが取り出せる・壊せる（トレードできない物の抜け道にならないように）
//   額縁が無くなると、中身はその場に「落とし物」として出る（特別な物は、飾った本人に返す）
// ==========================================
const FRAME_RE = /^b_drf_(px|nx|py|ny|pz|nz)$/;
const FRAME_LOCK_RE = /^(item_)?(banrod|godrifle|kami_[a-z0-9_]*|cool_[a-z0-9_]*|nuke[0-9]*|stab|railgun|pro(?:nuke|stab|railgun|remote|meteor|rod|blackhole|sweep|freeze|thunder|carpet|tsunami|quake|volcano|stars|tornado)|pro[dx]_[a-z]+|aa_[a-z]+|lapaix|fakelapaix|gm_(star|seal|holy)(_[1-5])?|plane_kit|plane_bomb|heli_kit|heli_missile|plane_kit_(jet|stunt|heavy)|heli_kit_(scout|gunship|rescue))$/;
const FRAMES = new Map();   // 'x,y,z' → { k, id, am, at, r, by, byName, lock }
function framePub(key, f) { return [key, f.k, f.id, f.r | 0, f.lock ? 1 : 0, f.wl | 0]; }
function frameList() { const out = []; FRAMES.forEach((f, key) => { const b = fxBlocks.get(key); if (b && FRAME_RE.test(b.kind)) out.push(framePub(key, f)); else FRAMES.delete(key); }); return out; }
function frameInLand(key) { const q = fxParseKey(key); return !!(LAND_ON && q && keepAt(q[0], q[1], q[2])); }
function frameSet(key, f) {
  if (f) FRAMES.set(key, f); else FRAMES.delete(key);
  io.to(GAME_ROOM).emit('fxFrameSet', f ? { key: key, k: f.k, id: f.id, r: f.r | 0, lock: f.lock ? 1 : 0, wl: f.wl | 0 } : { key: key, k: '', id: '' });
  if (frameInLand(key)) saveDirty();
}
function frameCan(f, p, sid) { return !f || !f.lock || f.by === fxOwnerKey(p, sid) || !!p.owner; }
function frameSpill(key, b) {   // 額縁が無くなった（壊れた・消えた）
  const f = FRAMES.get(key); if (!f) return;
  FRAMES.delete(key); io.to(GAME_ROOM).emit('fxFrameSet', { key: key, k: '', id: '' });
  if (frameInLand(key)) saveDirty();
  if (f.lock) {
    for (const sid in players) { const q = players[sid]; if (q && fxOwnerKey(q, sid) === f.by) { io.to(sid).emit('fxFrameRes', { ok: true, op: 'take', key: key, k: f.k, id: f.id, am: f.am | 0, at: f.at || '', back: 1 }); return; } }
    console.log('[額縁] 飾った人がいないので、特別な物は消えました：' + f.id + '（' + (f.byName || '？') + '）'); return;
  }
  fxDropsAt([{ k: f.k, id: f.id, n: 1, am: f.am | 0, at: f.at || '' }], b.x + 0.5, b.y + 0.3, b.z + 0.5, 'trash', '', false);
}
function framesDump() { const F = []; FRAMES.forEach((f, key) => { if (frameInLand(key)) F.push([key, f.k, f.id, f.am | 0, f.at || '', f.r | 0, f.by, f.byName || '', f.lock ? 1 : 0, f.wl | 0]); }); return F; }
function framesRestore(F) {
  let n = 0;
  (Array.isArray(F) ? F : []).forEach((e) => {
    if (!Array.isArray(e) || e.length < 3) return;
    const key = String(e[0]), b = fxBlocks.get(key), k = e[1] === 'w' ? 'w' : 'i', id = String(e[2] || '');
    if (!b || !FRAME_RE.test(b.kind) || !FX_DROP_ID_RE.test(id) || FRAMES.has(key) || !frameInLand(key)) return;
    FRAMES.set(key, { k: k, id: id, am: Math.max(0, Number(e[3]) | 0), at: String(e[4] || '').slice(0, 60), r: (Number(e[5]) | 0) & 7, by: String(e[6] || ''), byName: String(e[7] || '').slice(0, 24), lock: !!e[8], wl: Math.max(0, Math.min(5, Number(e[9]) | 0)) }); n++;
  });
  if (n && Object.keys(players).length) io.to(GAME_ROOM).emit('fxFrameList', { list: frameList() });
  return n;
}

// ==========================================
// 🎣 ★ver.58：釣り竿（引っかけた相手を引っぱる。サーバーが位置から力を決める）・🧨 TNT（置いた人のクライアントが動かして、爆発させる）
// ==========================================
// ==========================================
// 🪧 ★ver.59：看板（ブロックの種類 b_drs_向き）。文字はサーバーが持つ（土地の中の看板は保存される）
//   書きかえられるのは：置いた本人・その土地で建築できる人・Owner。ミュート中の人は書けない
// ==========================================
const SIGN_RE = /^b_drs_(px|nx|pz|nz|py|ny)$/;
const SIGN_LINES = 4, SIGN_CHARS = 14;
const SIGNS = new Map();   // 'x,y,z' → { t: [行], c: '#rrggbb', r: 向き0〜7, b: 板0〜2, by, byName, at }
function signClean(t) { return (Array.isArray(t) ? t : []).slice(0, SIGN_LINES).map((s) => String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f\u2028\u2029]/g, '').slice(0, SIGN_CHARS)); }
function signPub(key, g) { return [key, g.t, g.c, g.r | 0, g.b | 0]; }
function signList() { const out = []; SIGNS.forEach((g, key) => { const b = fxBlocks.get(key); if (b && SIGN_RE.test(b.kind)) out.push(signPub(key, g)); else SIGNS.delete(key); }); return out; }
function signInLand(key) { const q = fxParseKey(key); return !!(LAND_ON && q && keepAt(q[0], q[1], q[2])); }
function signDrop(key) { if (!SIGNS.has(key)) return; SIGNS.delete(key); io.to(GAME_ROOM).emit('fxSignSet', { key: key, del: 1 }); if (signInLand(key)) saveDirty(); }
function signsDump() { const S = []; SIGNS.forEach((g, key) => { if (signInLand(key)) S.push([key, g.t, g.c, g.r | 0, g.b | 0, g.by || '', g.byName || '']); }); return S; }
function signsRestore(S) {
  let n = 0;
  (Array.isArray(S) ? S : []).forEach((e) => {
    if (!Array.isArray(e) || e.length < 3) return;
    const key = String(e[0]), b = fxBlocks.get(key);
    if (!b || !SIGN_RE.test(b.kind) || SIGNS.has(key) || !signInLand(key)) return;
    SIGNS.set(key, { t: signClean(e[1]), c: /^#[0-9a-f]{6}$/.test(String(e[2] || '')) ? String(e[2]) : '#111111', r: (Number(e[3]) | 0) & 7, b: Math.max(0, Math.min(2, Number(e[4]) | 0)), by: String(e[5] || ''), byName: String(e[6] || '').slice(0, 24), at: 0 }); n++;
  });
  if (n && Object.keys(players).length) io.to(GAME_ROOM).emit('fxSignList', { list: signList() });
  return n;
}
// 🎨 ★ver.59：偽物プレイヤーの体の色（本物と同じように、選んでいる人もいる）
const FK_BCOLS = ['#dd3333', '#2ecc71', '#f1c40f', '#e67e22', '#9b59b6', '#ff6fb5', '#1abc9c', '#00c8ff', '#1f2f6b', '#ecf0f1', '#7f8c8d', '#8b5a2b', '#222222'];
function fkBcol(f) { if (f.bcol === undefined) f.bcol = Math.random() < 0.3 ? FK_BCOLS[Math.floor(Math.random() * FK_BCOLS.length)] : ''; return f.bcol; }

const ROD_REACH = 36;
const TNTS = new Map();   // id → { id, sid, x, y, z, vx, vy, vz, at }
let tntSeq = 0;
function tntPub(t) { return { id: t.id, sid: t.sid, x: t.x, y: t.y, z: t.z, age: Date.now() - t.at }; }
setInterval(() => { const now = Date.now(); TNTS.forEach((t, id) => { if (now - t.at > 9000) { TNTS.delete(id); io.to(GAME_ROOM).emit('fxTnt', { op: 'gone', id: id }); } }); }, 2000);
function rodPos(h) {
  if (h.k === 'p') return players[h.id] || (FKM && FKM.has(h.id) ? FKM.target(h.id) : null);
  if (h.k === 'b') { const b = bots.find((x) => String(x.id) === h.id); return b && b.health > 0 && !b.as && !b.mn ? b : null; }
  if (h.k === 'pet') return fxPetLast.get(h.id) || null;
  if (h.k === 't') return TNTS.get(h.id) || null;
  return null;
}
function rodPvpOk(sid, a, tsid, t) {   // 攻撃できない場所・相手は、引っぱれない
  if (!IS_MAIN && !WCFG.pvp) return false;
  if (duelActive(sid) !== duelActive(tsid)) return false;
  if (LAND_ON && lands.size) { const La = landAt(a.x, a.z), Lt = landAt(t.x, t.z); if ((La && !La.set.pvp) || (Lt && !Lt.set.pvp)) return false; }
  if (fxInSafeTower(a) || fxInSafeTower(t)) return false;
  if (mineSafe(a) || mineSafe(t)) return false;
  return true;
}
// ==========================================
// 🧤 ★ver.61：キャリーグローブ（人をつかんで頭の上に乗せる → 下ろす・投げる）
//   fxCarry：grab{t} → up{a,b,lk}（lk＝動けない時間ms）／drop{x,y,z} → down／throw{q,yaw,pitch,m} → throw{vx,vy,vz,m}／off（乗せられた人が降りる）／no（乗せられない時）
//   攻撃できない場所（PvP なしの土地など）では、相手に ask を送って、yes が来た時だけ運べる（動けない時間なし）
//   動けない間は、その人の攻撃をサーバーも受け付けない。位置は、運んでいる人に合わせる
// ==========================================
const CR_LOCK_MS = 4000;          // 動けない時間
const CR_CD_MS = 12000;           // つかんだあと、次につかめるまで
const CR_IMMUNE_MS = 8000;        // はなされた人が、しばらくつかまれない時間
const CR_REACH = 7;               // つかめる距離(m)。ゲームでは 4.6m（通信の遅れの分を多めに）
const CR_FLY_LOCK_MS = 2000;      // 投げたあとも動けない時間（の上限）
const CR_VMIN = 14, CR_VMAX = 58; // 投げる速さ(m/秒)。ゲームの THROW_MIN・THROW_MAX と同じに
const CR_HEAD = 1.3;              // 運ぶ人の体の中心 → 乗る人の体の中心
const CRB = new Map(), CRA = new Map(), CRX = new Map();   // のせられた人→{a,b,st,lk,at}／のせている人→のせられた人／人→{cd,im,ask}
const crX = (sid) => { let x = CRX.get(sid); if (!x) { if (CRX.size > 400) CRX.forEach((v, k) => { if (!players[k] && !(FKM && FKM.has(k))) CRX.delete(k); }); CRX.set(sid, x = { cd: 0, im: 0, ask: null }); } return x; };
const crPos = (sid) => players[sid] || (FKM && FKM.has(sid) ? FKM.target(sid) : null);
function crLocked(sid) { const c = CRB.get(sid); return !!c && Date.now() < c.lk; }
function crSend(c, o) { io.to(GAME_ROOM).emit('fxCarry', Object.assign({ a: c.a, b: c.b }, o)); }
// ---- 🛩️⏳ ★ver.65：戦闘機・戦車／AFK ZONE（このワールドの分） ----
const vhLast = new Map(), vhBuck = new Map();   // sid → いま出している機体／sid → 武器ごとの1秒の合計
const vhRide = (sid) => { const v = vhLast.get(sid); return !!(v && v.pay.f & 1); };
function vhHit(sid, wid, dmg) {   // 乗っている人の、その機体の武器だけ。上限をこえた分は切る（0＝だめ）
  const W = VHW[wid], v = vhLast.get(sid), now = Date.now(); if (!W || !v || now - v.rideAt > 12000 || !(dmg > 0)) return 0;
  const tank = VH_KIND[v.pay.i] === 'tank'; if (/^jet_/.test(wid) === tank || (/^(tank_|vh_ram)/.test(wid) && !tank)) return 0;
  let b = vhBuck.get(sid); if (!b) vhBuck.set(sid, b = {}); const q = b[wid] || (b[wid] = { at: now, left: W.sec }); q.left = Math.min(W.sec, q.left + (now - q.at) / 1000 * W.sec); q.at = now;
  const g = Math.min(dmg, W.one, q.left); if (g < 1) return 0; q.left -= g; return g;
}
function vhGoneOf(sid, boom) { if (!vhLast.has(sid)) return false; vhLast.delete(sid); vhBuck.delete(sid); io.to(GAME_ROOM).emit('vhGone', { sid: sid, boom: boom ? 1 : 0 }); return true; }
function vhDraw(sid, src) {   // 箱を開けた → 抽選
  const p = players[sid]; if (!p || !IS_MAIN || !VH.loaded && GAS_URL || !fxRate(p, 'vhDraw', 0.12, 4)) return; const key = vhKey(p); if (!key) return;
  const r = vhRec(key, true), rate = src === 'rare' ? Math.min(VH_PITY_MAX, VH_RATE.rare + r.ms * VH_PITY) : VH_RATE[src] || 0;
  if (Math.random() >= rate) { if (src === 'rare') { r.ms++; VH.dirty = true; } return; }
  r.ms = 0; const id = vhPick(r); if (!id) return; vhGive(sid, id, src);
}
function vhGive(sid, id, src, by) {
  const p = players[sid]; if (!p) return []; const L = vhGain(vhKey(p), p.nickReal || p.name, id); if (!L.length) return L;
  io.to(sid).emit('fxVh', { op: 'got', L: L, src: src, by: by || '', g: vhView(vhRec(vhKey(p))) });
  L.forEach((q) => { console.log('[格納庫] ' + p.name + ' : ' + VH_NAME[q.id] + ' ★' + q.lv + '（' + src + '）'); if (!by && !p.invis && q.nw) dgAnn((VH_KIND[q.id] === 'tank' ? '戦車' : '戦闘機') + '「' + (q.hid ? '？？？' : VH_NAME[q.id]) + '」を ' + p.name + ' が手に入れた！'); });
  return L;
}
const AFKS = new Map(); let afkN = -1;   // sid → { uid, key, sec, paid, at, sent }
const afkIn = (x, z) => AFKZ.on && IS_MAIN && Math.abs(x - AFKZ.x) <= AFKZ.h && Math.abs(z - AFKZ.z) <= AFKZ.h;
function afkPay(sid, s) { const a = Math.floor(s.paid), b = Math.floor(s.sec); if (b - a < 5) return; s.paid = b; afkPush({ uid: s.uid, key: s.key + ':' + a, from: a, to: b, tell: (o) => io.to(sid).emit('fxAfk', o) }); }
function afkOut(sid) { const s = AFKS.get(sid); if (!s) return; AFKS.delete(sid); afkPay(sid, s); io.to(sid).emit('fxAfk', { op: 'out', sec: Math.floor(s.sec) }); }
if (IS_MAIN) setInterval(() => {   // 1秒ごと：枠の中にいる人の時間を数える
  const now = Date.now();
  for (const sid in players) {
    const p = players[sid], uid = String(p.id || ''), ok = p.health > 0 && uid && !p.invis && afkIn(p.x, p.z) && p.y < AFKZ.top && p.y > -3 && now - (p.lastUpdateT || 0) < 30000 && !crRiding(sid) && !duelActive(sid);
    let s = AFKS.get(sid); if (!ok) { if (s) afkOut(sid); continue; }
    if (!s) { let dup = false; AFKS.forEach((q) => { if (q.uid === uid) dup = true; }); if (dup) continue; AFKS.set(sid, s = { uid: uid, key: Date.now().toString(36) + Math.random().toString(36).slice(2, 8), sec: 0, paid: 0, at: now, sent: now }); io.to(sid).emit('fxAfk', { op: 'in', sec: 0 }); continue; }
    s.sec = Math.min(AFKZ.max, s.sec + Math.max(0, Math.min(3, (now - s.at) / 1000))); s.at = now;
    if (s.sec - s.paid >= AFKZ.unit || (s.sec >= AFKZ.max && s.paid < AFKZ.max)) afkPay(sid, s);
    if (now - s.sent > 15000) { s.sent = now; io.to(sid).emit('fxAfk', { op: 'sec', sec: Math.floor(s.sec) }); }
  }
  AFKS.forEach((s, sid) => { if (!players[sid]) { AFKS.delete(sid); afkPay(sid, s); } });
  if (AFKS.size !== afkN) { afkN = AFKS.size; io.to(GAME_ROOM).emit('fxAfk', { op: 'n', n: afkN }); }
}, 1000);

function crRiding(sid) {   // 飛行機・ヘリ・車・トロッコに乗っている
  if (fxPlaneSids.has(sid) || vhRide(sid)) return true;   // ★ver.65
  for (const h of fxHeli.values()) if (h.seats && h.seats.indexOf(sid) >= 0) return true;
  for (const p2 of fxCarSeat.values()) if (p2 === sid) return true;
  for (const c of fxCarts.values()) if (c.rider === sid) return true;
  return false;
}
function crFollow(c) { const p = players[c.a], q = players[c.b]; if (p && q) { q.x = p.x; q.z = p.z; q.y = p.y + (p.isGliding ? 0.95 : p.crouching ? 0.92 : CR_HEAD); q.isGliding = false; q.isParachuting = false; q.crouching = false; q.pr = 0; } }
function crStart(a, b, ms) {
  const now = Date.now(), c = { a: a, b: b, st: 'up', lk: ms > 0 ? now + ms : 0, at: now };
  CRB.set(b, c); CRA.set(a, b); crX(a).cd = now + (ms > 0 ? CR_CD_MS : 2000); crX(b).ask = null;
  if (FKM && FKM.has(b)) FKM.carry(b, a, c.lk); else crFollow(c);
  crSend(c, { op: 'up', lk: ms });
}
function crRelease(c, st) {   // 頭の上からはなれる（st＝'lock'・'fly' なら、動けない時間の残りがある間だけ覚えておく）
  const now = Date.now(); CRA.delete(c.a); crX(c.b).im = now + (c.ok ? 0 : CR_IMMUNE_MS);
  if (st && c.lk > now) { c.st = st; } else { CRB.delete(c.b); c.lk = 0; }
}
function crEnd(c, why) { if (c.st === 'up') { crRelease(c); if (FKM && FKM.has(c.b)) FKM.uncarry(c.b, { op: 'end' }); crSend(c, { op: 'end', why: why || '' }); } else { CRB.delete(c.b); } }
function crGone(sid, why) { const v = CRA.get(sid); if (v) { const c = CRB.get(v); if (c) crEnd(c, why); CRA.delete(sid); } const c2 = CRB.get(sid); if (c2) crEnd(c2, why); }   // やられた・抜けた
function crOff(sid) { const c = CRB.get(sid); if (!c || c.st !== 'up' || Date.now() < c.lk - 200) return false; crRelease(c); if (FKM && FKM.has(sid)) FKM.uncarry(sid, { op: 'off' }); crSend(c, { op: 'off' }); return true; }
function crMoved(sid, x0, y0, z0) {   // 運んでいる人が動いた → 乗っている人もついていく。ワープ・煉獄に行ったら、はなれる
  const b = CRA.get(sid), c = b && CRB.get(b); if (!c) return; const p = players[sid];
  if (p.y >= NETHER_Y || Math.hypot(p.x - x0, p.y - y0, p.z - z0) > 45) { crEnd(c, 'warp'); return; }
  crFollow(c);
}
setInterval(() => {
  const now = Date.now();
  CRB.forEach((c, b) => { if (c.st !== 'up') { if (now >= c.lk) CRB.delete(b); return; } const p = players[c.a], q = crPos(b); if (!p || !q || !(p.health > 0) || !(q.health > 0)) crEnd(c, 'dead'); else if (LAND_ON && lands.size && players[b]) { const L = landAt(p.x, p.z); if (L && !landMay(L, players[b], 'enter', p.x, p.y - 1.2, p.z)) crEnd(c, 'land'); } });
}, 400);

// ==========================================
// ☄️ ★ver.61：/proorbital（PRO nuke・stab・railgun）。Owner だけが出せる・あげられる。撃った時だけ、決まった強さまでのダメージを通す
// ==========================================
const PRO61 = Object.assign(Object.create(null), {   // one＝1回の上限・all＝1発で1人に入る合計の上限・r＝届く距離(m)・ms＝撃ってから終わるまで
  pronuke: { one: 650, all: 650, r: 78, ms: 9000 }, prostab: { one: 160, all: 830, r: 15, ms: 6000 }, prorailgun: { one: 400, all: 1200, r: 15, ms: 6000 },
  // ★ver.62
  prometeor: { one: 190, all: 420, r: 50, ms: 9000 }, prorod: { one: 610, all: 610, r: 40, ms: 6000 }, problackhole: { one: 310, all: 800, r: 48, ms: 9500 }, prosweep: { one: 195, all: 430, r: 62, ms: 8000 },
  profreeze: { one: 225, all: 225, r: 26, ms: 5000 }, prothunder: { one: 145, all: 480, r: 46, ms: 14500 }, procarpet: { one: 120, all: 520, r: 74, ms: 9000 }, protsunami: { one: 55, all: 260, r: 96, ms: 10500 },
  // ★ver.67：🌀 領域（prod_）と、新しい軌道兵器（prox_）
  prod_sen: { one: 60, all: 200, r: 40, ms: 15000 }, prod_hoshi: { one: 45, all: 470, r: 40, ms: 17000 }, prod_toki: { one: 40, all: 300, r: 40, ms: 18000 }, prod_kori: { one: 50, all: 650, r: 40, ms: 17000 }, prod_yoen: { one: 45, all: 580, r: 40, ms: 17000 }, prod_umi: { one: 10, all: 180, r: 40, ms: 18000 }, prod_yami: { one: 18, all: 150, r: 40, ms: 17000 }, prod_masu: { one: 50, all: 440, r: 40, ms: 18500 }, prod_sai: { one: 65, all: 130, r: 40, ms: 16500 }, prod_hana: { one: 1, all: 1, r: 40, ms: 20000 },
  prox_ryu: { one: 175, all: 320, r: 40, ms: 10000 }, prox_tsuki: { one: 490, all: 490, r: 60, ms: 9000 }, prox_ken: { one: 175, all: 480, r: 45, ms: 9000 }, prox_roku: { one: 255, all: 560, r: 50, ms: 8000 }, prox_kobu: { one: 175, all: 520, r: 50, ms: 9000 }, prox_santa: { one: 8, all: 30, r: 60, ms: 13000 },
  // ★ver.66：🎯 対空（/proair）。r＝ねらった所から、当たる相手までの距離（追いかける物は広い）
  aa_sam: { one: 210, all: 210, r: 460, ms: 12000, set: 'air' }, aa_swarm: { one: 48, all: 330, r: 460, ms: 10000, set: 'air' }, aa_ciws: { one: 26, all: 460, r: 160, ms: 24500, set: 'air' }, aa_flak: { one: 40, all: 300, r: 260, ms: 12000, set: 'air' },
  aa_gravity: { one: 24, all: 260, r: 40, ms: 12000, set: 'air' }, aa_chain: { one: 90, all: 150, r: 130, ms: 9000, set: 'air' }, aa_sky: { one: 205, all: 410, r: 520, ms: 12000, set: 'air' }, aa_gale: { one: 20, all: 64, r: 75, ms: 9000, set: 'air' },
  proquake: { one: 125, all: 350, r: 62, ms: 9500 }, provolcano: { one: 245, all: 700, r: 52, ms: 15000 }, prostars: { one: 265, all: 560, r: 58, ms: 11000 }, protornado: { one: 20, all: 330, r: 72, ms: 14500 }
});
const FX_QUIET = Object.assign(Object.create(null), { usp: 1, vss: 1 });   // 消音の銃
const PRO_KEEP_MS = 26000, PRO_REMOTE_USES = 5, PRO_AIR = Object.keys(PRO61).filter((k) => PRO61[k].set === 'air'), PRO_ORB = Object.keys(PRO61).filter((k) => !PRO61[k].set);   // 爆撃を覚えておく時間／軌道リモコンを人にあげた時に使える回数
const proHave = new Map(), proShots = new Map();   // sid → { 武器: 数 }／sid → [{ w, x, z, at, hit: Map }]
function proGive(sid, w) { const h = proHave.get(sid) || {}; h[w] = Math.max(h[w] | 0, Math.min(20, (h[w] | 0) + 1)); proHave.set(sid, h); }
function proTake(sid, p, w, d) {   // 撃ってよいか（持っている数を減らす）。よければ、その爆撃を覚える
  const x = Number(d.aimX), z = Number(d.aimZ), y = Number(d.aimY); if (![x, y, z].every(Number.isFinite) || Math.hypot(x - p.x, z - p.z) > 900) return false;
  const h = proHave.get(sid), L = (proShots.get(sid) || []).filter((q) => Date.now() - q.at < PRO_KEEP_MS); if (L.length >= 32) return false;
  const rk = PRO61[w].set === 'air' ? 'aa_remote' : 'proremote'; if (h && h[w] > 0) h[w]--; else if (!p.owner) { if (h && h[rk] > 0) h[rk]--; else return false; }   // ★ver.62：軌道リモコンをもらった人は、残りの回数だけ
  L.push({ w: w, x: x, y: y, z: z, at: Date.now(), hit: new Map() }); proShots.set(sid, L); if (w.startsWith('prod_')) domOpen(sid, w.slice(5), x, y, z); return true;   // ★ver.67：🌀
}
function proHit(sid, tsid, t, w, dmg) {   // 本当にその爆撃の中にいる人だけ・1回と合計の上限まで
  const K = PRO61[w], now = Date.now(); if (!(dmg > 0)) return 0;
  for (const q of (proShots.get(sid) || [])) {
    if (q.w !== w || now - q.at > K.ms || Math.hypot(t.x - q.x, t.z - q.z) > K.r) continue;
    const used = q.hit.get(tsid) || 0, v = Math.min(dmg, K.one, K.all - used); if (v > 0) { q.hit.set(tsid, used + v); return v; }
  }
  return 0;
}
// ---- ★ver.67：🌀 領域（/proorbital の prod_〇〇）。中にいる人は出られない・中と外では撃ち合えない。場所や時間の計算は、ゲームの fx99 と同じ ----
const DOM_R = 26, DOM_W = 1250, DOMS = [], DOM_SEC = { sen: 11, hoshi: 13, toki: 14, kori: 13, yoen: 13, umi: 14, yami: 13, masu: 14.5, sai: 12.5, hana: 16 };   // 半径(m)・閉じるまで(ms)・続く秒
function domRng(s) { let a = (s >>> 0) || 1; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function domOpen(sid, k, x, y, z) {
  const gy = FKM ? FKM.hill(x, z) : null, now = Date.now(), q = { k: k, sid: sid, x: x, z: z, y: y > 300 ? y : typeof gy === 'number' ? Math.max(0, gy) : Math.max(0, Math.min(y, 30)), t1: now + DOM_W, t2: now + DOM_W + DOM_SEC[k] * 1000, on: false, end: false, in: new Set() };
  const R = domRng((Math.round(Math.round(x * 100) / 100 * 10) * 73856093) ^ (Math.round(Math.round(z * 100) / 100 * 10) * 83492791)), T2 = Math.PI * 2;
  if (k === 'toki') { q.a0 = R() * T2; q.a1 = q.a0 + 2.4; q.dir = R() < 0.5 ? 1 : -1; }
  else if (k === 'yoen') { const P = [[0, 0]]; for (let i = 0; i < 9; i++) { let px = 0, pz = 0; for (let j = 0; j < 14; j++) { const a = R() * T2, r = 5 + 16 * Math.sqrt(R()); px = Math.cos(a) * r; pz = Math.sin(a) * r; if (P.every((o) => Math.hypot(o[0] - px, o[1] - pz) > 5.4)) break; } P.push([px, pz]); } q.rk = P.map((o, i) => { const w = i ? 2.5 + R() * 1.1 : 4.2, rx = x + o[0], rz = z + o[1], h = FKM ? FKM.hill(rx, rz) : 0; R(); return { x: rx, z: rz, w: w / 2, y: (y > 300 ? y : Math.max(0, h || 0)) + 0.95 }; }); }
  else if (k === 'umi') { q.bb = []; for (let i = 0; i < Math.ceil(DOM_SEC.umi / 4.3); i++) { const L = [], b0 = R() * T2; for (let j = 0; j < 3; j++) { const b = b0 + j * 2.094 + (R() - 0.5) * 0.8, r = 6 + R() * 13; L.push({ x: x + Math.cos(b) * r, z: z + Math.sin(b) * r }); } q.bb.push(L); } }
  else if (k === 'masu') { q.st = []; let t = 1.1; const mx = (a, b, u) => a + (b - a) * u; for (let i = 0; i < 9; i++) { const w = mx(1.05, 0.76, i / 8), gp = mx(0.72, 0.5, i / 8), pt = i === 0 ? 0 : i === 8 ? 5 : Math.floor(R() * 5); if (t + w > DOM_SEC.masu - 0.3) break; q.st.push({ a: t, b: t + w, pt: pt, k: pt === 4 ? Math.floor(R() * 7) : pt === 5 ? Math.floor(R() * 3) : R() < 0.5 ? 0 : 1 }); t += w + gp; } }
  DOMS.push(q); while (DOMS.length > 4) DOMS.shift();
}
const domLive = (q, now) => q.on && !q.end && now < q.t2, domDist = (q, x, foot, z) => Math.hypot(x - q.x, Math.max(0, foot - q.y), z - q.z);
function domTick(now) {   // 閉じる（重なっている古い領域は、こわれる）・終わったら片づける
  for (let i = DOMS.length - 1; i >= 0; i--) { const q = DOMS[i]; if (q.end || now >= q.t2) { DOMS.splice(i, 1); continue; } if (!q.on && now >= q.t1) { q.on = true; for (const o of DOMS) if (o !== q && o.t1 < q.t1 && Math.hypot(o.x - q.x, o.z - q.z) < DOM_R * 2 - 3) o.end = true; } }
}
function domEndBy(sid) { for (const q of DOMS) if (q.sid === sid) q.end = true; }   // 使った人が倒れた・抜けた
function domIn(x, foot, z, now) { for (let i = DOMS.length - 1; i >= 0; i--) if (domLive(DOMS[i], now) && domDist(DOMS[i], x, foot, z) < DOM_R) return DOMS[i]; return null; }
function domSplit(a, b) {   // 片方だけが中にいる（壁ごし）。a・b の y は、体のまん中（足もと＋0.85）
  if (!DOMS.length || !a || !b) return false; const now = Date.now(); domTick(now); for (const q of DOMS) if (domLive(q, now) && (domDist(q, a.x, a.y - 0.85, a.z) < DOM_R) !== (domDist(q, b.x, b.y - 0.85, b.z) < DOM_R)) return true; return false;
}
function domPeace(p) { if (!DOMS.length || !p) return false; const now = Date.now(); domTick(now); const q = domIn(p.x, p.y - 0.85, p.z, now); return !!q && q.k === 'hana'; }   // 桜の領域：だれも傷つかない
function domKeep(id, o, t, flat) {   // 中に入った者は、外に出られない（flat＝Bot：地面の高さだけ）
  for (const q of DOMS) {
    if (!domLive(q, t)) continue; const foot = flat ? q.y : o.y - 1.7, d = domDist(q, o.x, foot, o.z), L = DOM_R - 0.9; if (!q.in.has(id)) { if (d < L) q.in.add(id); continue; }
    if (d > DOM_R + 14) { q.in.delete(id); continue; } if (d <= L) continue; const k = L / d; o.x = q.x + (o.x - q.x) * k; o.z = q.z + (o.z - q.z) * k; if (!flat && foot > q.y) { o.y = q.y + (foot - q.y) * k + 1.7; if (o.vy > 0) o.vy = 0; }
  }
}
function domClock(s) { const n = Math.floor(s / 4.4), p = s - n * 4.4; return { on: s > 1 && p > 3.3, r: n * 3.3 + Math.min(p, 3.3) }; }   // 時計の領域：4.4秒ごとに、1.1秒だけ時が止まる
function domDanger(o, i, j) { const m = (a, n) => ((a % n) + n) % n, k = o.k, p = o.pt; return p === 0 ? m(i + j, 2) === k : p === 1 ? m(i, 2) === k : p === 2 ? m(j, 2) === k : p === 3 ? m(Math.max(Math.abs(i), Math.abs(j)), 2) === k : p === 4 ? m(i * 3 + j * 5 + k, 7) > 1 : m(i + k, 3) !== 0 || m(j, 3) !== 0; }   // マス目の領域：爆発するマス
// ---- ⭐ ★ver.68：使い込み度（数えるのはメインワールドだけ。段の見た目・能力は、どのワールドでも） ----
function msStageOf(p, w) { if (!p || !msOk(w)) return 0; const r = MS.m.get(landKey(p)); return Math.max(r ? msStage(msLv(r.w[w] || 0)) : 0, (p.lent && p.lent[w]) | 0); }
function msShow(p) { const now = Date.now(); if (p.wlW !== p.weaponId || !(now - (p.wlAt || 0) < 700)) { p.wlW = p.weaponId; p.wlAt = now; p.wl = msStageOf(p, p.weaponId); } return p.wl | 0; }
function msLend(p, w, s) { if (!p || !(s > 0) || !msOk(w)) return; const L = p.lent || (p.lent = {}); if (Object.keys(L).length < 60) L[w] = Math.max(L[w] | 0, Math.min(5, s | 0)); }   // 拾った武器：手ばなすまで、前の持ち主の段で使える
function msHello(sid) {
  const p = players[sid], key = p && landKey(p); if (!key) return; Promise.resolve(msLoad(key)).then(() => { const q = players[sid]; if (!q || landKey(q) !== key) return; const w = {}, r = msRec(key); Object.keys(r.w).forEach((k) => { w[k] = Math.round(r.w[k]); }); io.to(sid).emit('fxMast', { op: 'all', w: w, lent: q.lent || {}, on: IS_MAIN ? 1 : 0, ok: r.ok ? 1 : 0 }); });
}
function msGain(sid, w, x) {
  const p = players[sid]; if (!IS_MAIN || !p || !(x > 0) || !msOk(w) || !landKey(p) || !fxBucket(p, 'msx', 300, 4.5, x)) return;
  const key = landKey(p), a = msRec(key).w[w] || 0, la = msLv(a), b = msAdd(key, w, x), lb = msLv(b), now = Date.now(); if (b === a) return;
  if (lb !== la || now - (p.msAt || 0) > 900) { p.msAt = now; p.msP = ''; io.to(sid).emit('fxMast', { op: 'up', w: w, x: Math.round(b * 10) / 10 }); } else p.msP = w;
  if (msStage(lb) > msStage(la)) { p.wlAt = 0; io.to(GAME_ROOM).emit('fxMastUp', { id: sid, name: p.name, w: w, l: lb }); console.log('[⭐使い込み度] ' + p.name + '：' + w + ' が Lv' + lb); }
}
function msShot(sid, w) {   // 撃つ・振る：かかった時間の分だけ（連射の速さで差が出ない）。20秒当てていない時は少しだけ、10分当てていなければ 0
  const p = players[sid]; if (!IS_MAIN || !p || !msOk(w) || fxInSafeTower(p)) return; const now = Date.now(), dt = p.msS && p.msS.w === w ? Math.min(1500, now - p.msS.at) : 250, h = now - (p.msH || 0); p.msS = { w: w, at: now }; msGain(sid, w, dt / 500 * (h < 20000 ? 1 : h < 600000 ? 0.15 : 0));
}
function msHit(sid, w, dmg) { const p = players[sid]; if (!IS_MAIN || !p || !(dmg > 0) || !msOk(w)) return; p.msH = Date.now(); msGain(sid, w, Math.min(60, dmg * 0.25)); }
setInterval(() => { for (const sid in players) { const p = players[sid]; if (p.msP) { const w = p.msP; p.msP = ''; p.msAt = Date.now(); const r = MS.m.get(landKey(p)); if (r) io.to(sid).emit('fxMast', { op: 'up', w: w, x: Math.round((r.w[w] || 0) * 10) / 10 }); } } }, 1500);
if (IS_MAIN) setInterval(() => { for (const sid in players) { const k = landKey(players[sid]), r = k && MS.m.get(k); if (r) { r.at = Date.now(); if (!r.ok && !r.ld && MS.mode) msHello(sid); } } if (!MA.listed && GAS_URL && MA.why) maList().catch(() => {}); }, 90000);

const cbTime = (p) => Math.max(0, ((p && p.cbUntil) || 0) - Date.now());   // 戦闘中の残り(ms)
// ---- ★ver.66：⚔️ /promelee の武器（もらった人と Owner だけ。サーバーが動いている間、入り直しても使える） ----
const PM66 = ['jigen', 'gouka', 'void', 'claw', 'twin', 'reaper', 'raijin', 'giga'], pmOwn = new Map(), pmRe = /^kami_pm_([a-z]+)$/;
// ---- ★ver.90：🎁 /ownergive（Owner だけ）。渡してよい物は「Owner の画面から教わった台帳（fxWeaponIds）に、その名前ぴったりである物」だけ。台帳に何も足さない ----
const OG_NO = /^(?:plane_gun|jet_(?:gun|laser|rocket|bomb)|tank_(?:gun|mg)|vh_ram|pet_(?:peck|shot|skill|arms)|trap_[a-z]+|item_fx19_b_(?:pane_z|pane_lb_z|drt?_[xz]|drot?_[xz]|cto?_[a-z]_[xz]|psx?_[np][xyz]|ph_[np][xyz]|lever1|dr[fs]_[np][xyz]))$/;   // 手に持つ物ではない物（攻撃だけの名前・ドアやピストンの途中の形）
const OG_SELF = new Set(['banrod', 'item_fx87_fill']);   // Owner しか使えない道具：Owner にだけ渡せる
const OGQ = new Map(), OG_WHY = new Set(['full', 'have', 'max', 'dead', 'off', 'none', 'err']), ogHas = (o, k) => Object.prototype.hasOwnProperty.call(o, k);   // 返事を待っている物：合言葉 → { job, sid, id, n, k }
function ogKind(id) {   // → { k 渡し方, max 1回の数の上限, t 種類 }。渡せない物は null
  let m; if (!/^[a-z0-9_]{1,40}$/.test(id) || OG_NO.test(id)) return null;
  if (id === 'amu_keep') return { k: 'm', max: 3 }; if (id === 'omni_core') return { k: 'w', max: 1 }; if (id === 'lock') return { k: 'l', max: 10 };   // 南京錠：番号は、いつもサーバーが新しく作る
  if ((m = /^gem_([a-z0-9]{2})$/.exec(id))) return ogHas(GD_TY, m[1]) ? { k: 'g', max: 20, t: m[1] } : null;   // 宝石：しるし（署名）つきの物を、サーバーが新しく作る
  if ((m = /^vh_([a-z0-9]{2,8})$/.exec(id))) return ogHas(VH_KIND, m[1]) ? { k: 'v', max: 5, t: m[1] } : null;
  if (BX_ANY.test(id)) return /^item_(?:pbox[123]|astand_[0-5]{4})$/.test(id) ? { k: 'i', max: 20 } : null;   // 中身の入ったチェストは渡せない（増えてしまうため）
  if (UID_ANY.test(id)) return id.startsWith('item_') && UID_MAP_RE.test(id) && uidOk(id) ? { k: 'i', max: 64 } : null; if (/^(?:item_)?fx89_/.test(id)) return null;
  if (!fxWeaponIds || !fxWeaponIds.has(id) || fxWeaponIds.has('item_' + id)) return null;
  if (id.startsWith('item_')) return { k: 'i', max: 999 }; if (/^armor_[1-9]_(?:helmet|chest|legs|boots)$/.test(id)) return { k: 'a', max: 20 }; if (id === 'proremote' || id === 'aa_remote') return { k: 'r', max: 99 };
  return PRO61[id] ? { k: 'p', max: 99 } : { k: 'w', max: 999 };
}
function ogGem(t) { const T = GD_TY[t], lo = T[8], hi = T[9], C = Object.keys(GD_CRY); return gdMakeId({ t: t, r: lo + (hi - lo) * (0.55 + crypto.randomInt(0, 36) / 100), q: 75 + crypto.randomInt(0, 25), p: 0, c: T[0] === 'k' ? C[crypto.randomInt(0, C.length)] : '', d: 0 }); }
function ogEnd(job) { if (job.end) return; job.end = true; clearTimeout(job.tm); job.tk.forEach((tk) => { const q = OGQ.get(tk); if (!q) return; OGQ.delete(tk); ogBack(q, q.n); job.bad.push([q.nm, 'wait', 0]); }); io.to(job.from).emit('fxOwnGive', { op: 'res', id: job.id, n: job.n, to: job.to, all: job.all ? 1 : 0, me: job.me ? 1 : 0, ok: job.ok, bad: job.bad.slice(0, 60) }); }
function ogBack(q, n) { if (q.k !== 'p' || !(n > 0)) return; const h = proHave.get(q.sid); if (h) h[q.id] = Math.max(0, (h[q.id] | 0) - n); }   // 手に入らなかった兵器の回数は、もどす
function ogAck(sid, d) {   // もらった人の画面から。自分あての合言葉だけ・1回だけ
  const tk = String(d.tk || ''), q = OGQ.get(tk); if (!q || q.sid !== sid) return; OGQ.delete(tk); const job = q.job, g = Math.max(0, Math.min(q.n, Math.floor(Number(d.g)) || 0)), w = OG_WHY.has(d.why) ? d.why : 'err'; job.tk.delete(tk);
  if (g > 0) job.ok++; if (g < q.n && !(g > 0 && !d.why)) job.bad.push([q.nm, w, g]); ogBack(q, q.n - g); if (!job.tk.size && job.sent) ogEnd(job);
}
function pmOk(p, wid) { const m = pmRe.exec(wid); if (!m) return true; if (!p) return false; if (p.owner) return true; const S = pmOwn.get(String(p.id || p.name || '')); return !!(S && S.has(m[1])); }
function airClean(a) { if (!Array.isArray(a) || a.length !== 5 || !a.every((n) => Number.isFinite(n))) return null; const c = (v, l, h) => Math.max(l, Math.min(h, v)), k = a[0] | 0; if (k < 1 || k > 4) return null; return k === 2 ? [2, c(a[1], -700, 700), c(a[2], -60, 400), c(a[3], -700, 700), c(a[4], 0, 4000)] : [k, c(a[1], -40, 40), c(a[2], -40, 12), c(a[3], -40, 40), c(a[4], 0, 4000)]; }
function rodYank(from, to, pull, kd) {   // マイクラと同じ考え：遠いほど強い（だいたい 1.1 倍の距離まで飛ぶ。走り・ジャンプ中は 1.35 倍）
  const dx = to.x - from.x, dz = to.z - from.z, dy = (Number(to.y) || 0) - (Number(from.y) || 0), dh = Math.hypot(dx, dz), d = Math.min(ROD_REACH, Math.hypot(dh, dy));
  const k = (pull.air || pull.dash) ? 1.35 : 1.12;
  const vy = Math.min(15, 5.5 + 0.95 * Math.sqrt(d) + Math.max(-3, Math.min(6, dy * 0.35)) + (pull.air ? 1.5 : 0));
  const T = 2 * vy / 22, f = 1 - Math.exp(-kd * T), vh = Math.min(42, kd * dh * k / Math.max(0.15, f));
  const ux = dh > 0.01 ? dx / dh : 0, uz = dh > 0.01 ? dz / dh : 0, r2 = (n) => Math.round(n * 100) / 100;
  return { vx: r2(Math.max(-45, Math.min(45, ux * vh + pull.vx * 0.6))), vy: r2(vy), vz: r2(Math.max(-45, Math.min(45, uz * vh + pull.vz * 0.6))) };
}

// ==========================================
// 💥 ★ver.58：nuke（Lv3/5/10/20）と飛行機の爆弾の「250 より大きいダメージ」
//   クライアントが「爆撃した」と知らせる（fxBlast）→ サーバーが確かめる（nuke：その nuke を撃った直後だけ／爆弾：飛行機に乗っている時だけ）
//   250 より大きいヒットは、その爆撃のはんいの中の相手に、1回の爆撃につき（nuke 2回・爆弾 1回）まで
// ==========================================
const BLAST_NUKE_DMG = { 3: 80, 5: 300, 10: 500, 20: 800 };   // ★クライアント（fx88）と同じ
const BLAST_NUKE_R = { 1: 10, 3: 33, 5: 100, 10: 220, 20: 330, 67: 5 };
const BLAST_PLB_DMG = 300;
function fxBlastFor(a, tsid, t, wid) {   // 確かめられた爆撃のダメージの上限（だめなら 0）
  const B = a && a.blasts; if (!B || !B.length) return 0;
  const now = Date.now(), nuke = /^nuke[0-9]*$/.test(wid), lv = nuke ? (parseInt(wid.slice(4), 10) || 2) : 0;
  for (let i = B.length - 1; i >= 0; i--) {
    const b = B[i]; if (now > b.until) continue;
    if (nuke ? (b.k !== 'nuke' || b.lv !== lv) : b.k !== 'plb') continue;
    if (Math.hypot(t.x - b.x, t.z - b.z) > b.R) continue;
    if (b.k === 'plb' && Math.abs((Number(t.y) || 0) - b.y) > 30) continue;
    const n = b.hit.get(tsid) | 0; if (n >= (b.k === 'plb' ? 1 : 2)) continue;
    b.hit.set(tsid, n + 1);
    return b.k === 'plb' ? BLAST_PLB_DMG : (BLAST_NUKE_DMG[lv] || 250);
  }
  return 0;
}

function pisPowered(x, y, z) {   // となり、または、となりのブロックのとなりに、オンのレバーがある
  for (const a of N6) {
    const b1 = fxBlocks.get(fxKeyOf(x + a[0], y + a[1], z + a[2])); if (!b1) continue;
    if (isLeverOn(b1)) return true;
    if (b1.kind === 'b_lever' || mkPis(b1.kind)) continue;
    for (const c of N6) if (isLeverOn(fxBlocks.get(fxKeyOf(b1.x + c[0], b1.y + c[1], b1.z + c[2])))) return true;
  }
  return false;
}
function mechMove(b, nx, ny, nz, out) {   // ブロック1個を動かす（持ち主はそのまま）
  const ok = fxKeyOf(b.x, b.y, b.z), nk = fxKeyOf(nx, ny, nz);
  mechTouch(out, b.x, b.z); mechTouch(out, nx, nz);
  if (fxBlocks.get(ok) === b) fxBlocks.delete(ok);
  out.rm.push(ok);
  b.x = nx; b.y = ny; b.z = nz; fxBlocks.set(nk, b); out.add.push(b);
  if (MECH.locks.has(ok)) { const v = MECH.locks.get(ok); MECH.locks.delete(ok); MECH.locks.set(nk, v); out.lk.push([ok, false], [nk, true]); }
}
function pisUpdate(x, y, z, out) {
  const b = fxBlocks.get(fxKeyOf(x, y, z)), P = b && mkPis(b.kind); if (!P || P.t === 'h') return;
  const want = pisPowered(x, y, z), ext = P.t === 'sx', v = P.v, land = pzAt(x, y, z);
  const hx = x + v[0], hy = y + v[1], hz = z + v[2], hk = fxKeyOf(hx, hy, hz);
  if (want && !ext) {   // のびる
    const chain = []; let cx = hx, cy = hy, cz = hz;
    for (;;) { const nb = fxBlocks.get(fxKeyOf(cx, cy, cz)); if (!nb) break; if (!pisMovable(nb) || chain.length >= PIS_PUSH_MAX) return; chain.push(nb); cx += v[0]; cy += v[1]; cz += v[2]; }
    if (!mechCellOk(cx, cy, cz, land, false) || !mechCellOk(hx, hy, hz, land, false)) return;
    for (let i = chain.length - 1; i >= 0; i--) { const c = chain[i]; mechMove(c, c.x + v[0], c.y + v[1], c.z + v[2], out); }
    const head = { x: hx, y: hy, z: hz, kind: 'b_ph_' + P.d, owner: b.owner, ownerName: b.ownerName };
    fxBlocks.set(hk, head); fxBlockOwned[b.owner] = (fxBlockOwned[b.owner] || 0) + 1; out.add.push(head);
    b.kind = 'b_psx_' + P.d; out.add.push(b); mechTouch(out, x, z);
  } else if (!want && ext) {   // ちぢむ（頭にくっついているブロックを1個だけ引く）
    const hb = fxBlocks.get(hk);
    if (hb && hb.kind === 'b_ph_' + P.d) { fxBlocks.delete(hk); out.rm.push(hk); const n = (fxBlockOwned[hb.owner] || 1) - 1; if (n > 0) fxBlockOwned[hb.owner] = n; else delete fxBlockOwned[hb.owner]; }
    b.kind = 'b_ps_' + P.d; out.add.push(b); mechTouch(out, x, z);
    const sb = fxBlocks.get(fxKeyOf(hx + v[0], hy + v[1], hz + v[2]));
    if (sb && pisMovable(sb) && !fxBlocks.has(hk) && mechCellOk(hx, hy, hz, land, false) && pzAt(sb.x, sb.y, sb.z) === land) mechMove(sb, hx, hy, hz, out);
  }
}
function pisAround(x, y, z, out) {   // レバーのまわりのピストンを動かす
  for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) for (let dz = -2; dz <= 2; dz++) {
    if (Math.abs(dx) + Math.abs(dy) + Math.abs(dz) > 3) continue;
    const b = fxBlocks.get(fxKeyOf(x + dx, y + dy, z + dz)); if (b && mkPis(b.kind)) pisUpdate(b.x, b.y, b.z, out);
  }
}
function mechAfterPlace(b) {   // 置いた後：ピストンは、もうレバーがオンなら、すぐのびる
  if (!b || !mkPis(b.kind)) return;
  const out = mechOut(); pisUpdate(b.x, b.y, b.z, out); mechFlush(out);
}
function mechAfterBreak(b, sock) {   // 壊した後：ドアのもう半分・南京錠・ピストンの頭・オンのレバー
  if (!b) return;
  const out = mechOut(), dr = mkDoor(b.kind), P = mkPis(b.kind);
  if (dr) {
    const ly = dr.top ? b.y - 1 : b.y, lk = fxKeyOf(b.x, ly, b.z), ok = fxKeyOf(b.x, dr.top ? b.y - 1 : b.y + 1, b.z), ob = fxBlocks.get(ok), om = ob && mkDoor(ob.kind);
    if (om && om.ax === dr.ax && om.top !== dr.top) { fxBlockRemoveKey(ok); out.rm.push(ok); mechTouch(out, b.x, b.z); }
    if (MECH.locks.has(lk)) { const num = MECH.locks.get(lk); MECH.locks.delete(lk); out.lk.push([lk, false]); mechTouch(out, b.x, b.z); if (sock) sock.emit('fxLockDrop', { num: num }); }
  } else if (P && P.t === 'sx') {
    const hk = fxKeyOf(b.x + P.v[0], b.y + P.v[1], b.z + P.v[2]), hb = fxBlocks.get(hk);
    if (hb && hb.kind === 'b_ph_' + P.d) { fxBlockRemoveKey(hk); out.rm.push(hk); mechTouch(out, b.x, b.z); }
  } else if (P && P.t === 'h') {   // 頭だけ壊した → ピストンはちぢんだ形にもどる
    const bk = fxKeyOf(b.x - P.v[0], b.y - P.v[1], b.z - P.v[2]), bb = fxBlocks.get(bk);
    if (bb && bb.kind === 'b_psx_' + P.d) { bb.kind = 'b_ps_' + P.d; out.add.push(bb); mechTouch(out, bb.x, bb.z); }
  } else if (b.kind === 'b_lever1') pisAround(b.x, b.y, b.z, out);
  mechFlush(out);
}
function mechLocksOf(fn) { const o = []; MECH.locks.forEach((num, key) => { if (!fn || fn(key)) o.push([key, num]); }); return o; }

// ==========================================
// 🛡️ ★ver.77：防具たて（ワールドに置いた物）・🎒 持ち運びチェスト（このワールドの分）
//   ・防具たての中身は、頭・胴・脚・足の等級4けた（0＝なし 1〜4 5＝プリズム）。置いた物は、土地の中でも外でも保存する（メインワールド）。サーバーが止まっても消えない
//   ・土地の外に置きっぱなしで7日たつと、置いた人の手持ちに返す。下のブロックが無くなったら、その場に落ちる
// ==========================================
const STANDS = new Map(), stBack = new Map(), ST_MAX = 600, ST_PER = 40, ST_REACH = 8, ST_KEEP = 7 * 86400000; let stSeq = 0, stChk = false;   // stBack：持ち主 → 返す物
const stPub = (s) => [s.id, s.x, s.y, s.z, s.r, s.a, s.on];
function stSave() { if (IS_MAIN) { BG.stDirty = true; bgSoon(4000); } }
function stSend(s) { s.at = Date.now(); io.to(GAME_ROOM).emit('fxStand', { op: 'set', s: stPub(s) }); stSave(); }
function stDel(s) { STANDS.delete(s.id); io.to(GAME_ROOM).emit('fxStand', { op: 'del', id: s.id }); stSave(); }
function stWhyNot(p, x, y, z) {   // 置けない理由（置けるなら ''）
  if (!IS_MAIN && !WCFG.blocks) return 'このサーバーでは置けません'; if (p.y >= NETHER_Y || y > FX_BLOCK_MAX_Y + 1 || y < -64) return 'ここには置けません'; if (landOnRoad(x, z)) return '道には置けません';
  if (AFKZ.on && IS_MAIN && Math.abs(x - AFKZ.x) < AFKZ.h + 3 && Math.abs(z - AFKZ.z) < AFKZ.h + 3) return 'AFK ZONE の中と、すぐ外には置けません';
  if (!landInPlot(x, z) && (Math.abs(x) > FX_BLOCK_HALF || Math.abs(z) > FX_BLOCK_HALF)) return 'マップの端には置けません'; { const L = landAt(x, z); if (L && !landMay(L, p, 'build', x, y + 0.1, z)) return landWho(L, x, y + 0.1, z) + '（置けません）'; }
  if (Math.abs(x - ONLINE_TOWER.x) < 14 && Math.abs(z - ONLINE_TOWER.z) < 14 && y > FX_TOWER_TOP_Y - 6) return '塔のまわりの高い所には置けません'; if (!fxNear(p, x, y + 1, z, ST_REACH)) return '遠すぎます。近づいてください';
  if (y < -0.06 && !(DIG_ON && digAirAt(Math.floor(x), Math.floor(y + 0.02), Math.floor(z)))) return '地面より下には置けません';
  for (const s of STANDS.values()) if (Math.hypot(s.x - x, s.z - z) < 0.7 && Math.abs(s.y - y) < 1.8) return 'そこには、もう防具たてがあります'; return '';
}
function stFall(x, y, z) {   // 下のブロックが無くなった：その場に落ちる（着ていた防具はそのまま）
  STANDS.forEach((s) => { if (Math.floor(s.x) !== x || Math.floor(s.z) !== z || Math.abs(s.y - y) > 0.08) return; let g = y - 1; while (!fxBlocks.has(fxKeyOf(x, g, z)) && (g >= 0 || (DIG_ON && digAirAt(x, g, z))) && g > -70) g--; stDel(s); fxDropsAt([{ k: 'i', id: 'astand_' + s.a, n: 1 }], s.x, g + 1, s.z, 'crate', '', false); });
}
const stOn = (x, y, z) => fxBlocks.has(fxKeyOf(Math.floor(x), Math.round(y) - 1, Math.floor(z)));   // 下に、置いたブロックがある
function stGive(s) { const L = stBack.get(s.ok) || []; if (L.length >= 80) return; L.push('astand_' + s.a); stBack.set(s.ok, L); stDel(s); }   // 持ち主の手持ちへ返す（次に入った時・いる人には、すぐ）
function stLost() { STANDS.forEach((s) => { if ((s.b && !stOn(s.x, s.y, s.z)) || (s.y < -0.06 && !(DIG_ON && digAirAt(Math.floor(s.x), Math.floor(s.y + 0.02), Math.floor(s.z))))) stGive(s); }); }   // 地形が元にもどって、下のブロックや穴が無くなった物
if (IS_MAIN) {
  BG.stDump = () => JSON.stringify({ v: 1, s: Array.from(STANDS.values()).map((s) => [s.x, s.y, s.z, s.r, s.a, s.ok, s.on, s.at, s.b ? 1 : 0]), b: Array.from(stBack.entries()) });
  BG.onStand = (json) => {
    let d = null; try { d = JSON.parse(json || '{}'); } catch (e) { d = {}; } let n = 0;
    ((d && d.s) || []).forEach((e) => { if (!Array.isArray(e) || !e.slice(0, 3).every(Number.isFinite) || !/^[0-5]{4}$/.test(String(e[4]))) return; const s = { id: ++stSeq, x: e[0], y: e[1], z: e[2], r: (e[3] | 0) & 7, a: String(e[4]), ok: String(e[5] || ''), on: String(e[6] || '？').slice(0, 24), at: Number(e[7]) || Date.now(), b: e[8] ? 1 : 0 }; STANDS.set(s.id, s); n++; });
    ((d && d.b) || []).forEach((e) => { if (Array.isArray(e) && Array.isArray(e[1])) stBack.set(String(e[0]), e[1].map(String).filter((x) => AS2_RE.test(x)).slice(0, 80)); });
    if (n) { console.log('[🛡️] 防具たて ' + n + ' 個をもどしました'); io.to(GAME_ROOM).emit('fxStand', { op: 'list', list: Array.from(STANDS.values()).map(stPub) }); }
  };
  if (BG.ready) BG.onStand(BG.stand);
  setInterval(() => { if (!stChk && BG.ready && SAVE.ready) { stChk = true; stLost(); } STANDS.forEach((s) => { const y = Math.round(s.y); if (s.y < 0.06 && Math.abs(s.y - y) < 0.06 && DIG_ON && digAirAt(Math.floor(s.x), y - 1, Math.floor(s.z)) && !fxBlocks.has(fxKeyOf(Math.floor(s.x), y - 1, Math.floor(s.z)))) stFall(Math.floor(s.x), y, Math.floor(s.z)); }); }, 2500);   // 下の地面を掘られた
  setInterval(() => { const now = Date.now(); STANDS.forEach((s) => { if (now - s.at < ST_KEEP || landAt(s.x, s.z)) return; stGive(s); }); }, 600000);
}
const bgHere = (id) => { for (const r of fxDrops.values()) if (r.id === id) return true; for (const x of fxBoxes.values()) if (x.items.some((it) => it.id === id)) return true; return false; };   // いま、地面かチェストの中にある（だれの手元にも無い）
const bgMe = (p, sid) => bgWho(fxOwnerKey(p, sid) + (IS_MAIN ? '' : '|' + WCFG.id));   // ワールドがちがえば、べつの人（個人サーバーの物を、メインへ持ち出せない）
function bgOf(id, p, sid) { const b = BG.m.get(id); return b && (!b.o || b.o === bgMe(p, sid)) ? b : null; }   // その人の物だけ
function bgFix(id, p, sid) {   // その人が手放す時：本当に持っている物なら、そのまま。ちがえば、からっぽの物にする
  const m = BG_RE.exec(id); if (!m) return id; const k = id.replace(/^item_/, ''), b = bgOf(k, p, sid); return b && b.it.length && !bgHere(k) ? id : id.slice(0, id.indexOf('pbox')) + 'pbox' + m[1];
}
function bgOwn(id, p, sid) { const m = BG_RE.exec(id), b = m && BG.m.get(id.replace(/^item_/, '')); if (b) { b.o = bgMe(p, sid); b.t = Date.now(); bgTouch(id.replace(/^item_/, '')); } }   // 持ち主が変わった

const BOX_DENY_RE = /^(item_)?(craft_table|star_book|gm_(star|seal|holy)_[1-5])$/;   // アカウントごとのアイテムは入れない
const fxBoxes = new Map();         // ブロックのキー → { items: [{k,id,n,am,at}], view: Set(見ている人) }
function boxPub(key, x) { return { key: key, items: x.items.map((it) => ({ k: it.k, id: bgMask(it.id), n: it.n, am: it.am, at: it.at })), max: BOX_SLOTS }; }
function boxTell(key, x) { x.view.forEach((sid) => { if (players[sid]) io.to(sid).emit('fxBoxView', boxPub(key, x)); else x.view.delete(sid); }); const b = fxBlocks.get(key); if (b && LAND_ON && keepAt(b.x, b.y, b.z)) saveDirty(); }
function boxItemClean(it) {
  if (!it || typeof it !== 'object') return null;
  const k = String(it.k || ''), id = String(it.id || '');
  if (!/^[wia]$/.test(k) || !FX_DROP_ID_RE.test(id) || !uidOk(id) || FX_DROP_DENY_RE.test(id) || FX_PROT_RE.test(id) || BOX_DENY_RE.test(id)) return null;
  return { k: k, id: id, n: k === 'i' ? Math.round(num(it.n, 1, 999, 1)) : 1, am: Math.round(num(it.am, 0, 9999, 0)), at: it.at === 'omni' ? 'omni' : '' };
}
function boxLockOff(key) {   // ★ver.79：こわれたチェストの南京錠は、その場に落ちる
  const num = MECH.locks.get(key); if (!num) return; MECH.locks.delete(key); io.emit('fxLockSet', { key: key, on: false }); let x = fxBoxes.get(key); if (!x) { x = { items: [], view: new Set() }; fxBoxes.set(key, x); } x.items.push({ k: 'i', id: 'fx87_lk' + num, n: 1, am: 0, at: '' });
}
function boxSpill(key) {   // チェストが無くなる：中身をその場に落とし物として出す
  const x = fxBoxes.get(key);
  fxBoxes.delete(key);
  if (!x) return;
  x.view.forEach((sid) => io.to(sid).emit('fxBoxGone', { key: key }));
  const c = fxParseKey(key);
  if (!c || !x.items.length) return;
  const recs = [], now = Date.now();
  x.items.forEach((it) => { let n = it.n; do { const m = Math.min(99, n); n -= m; recs.push({ did: 0, k: it.k, id: it.id, n: m, am: it.am, at: it.at, s: '', src: 'death', rare: 0, born: now }); } while (n > 0 && recs.length < 120); });
  recs.forEach((r, i) => { const a = i * 2.399963, rad = Math.min(2.4, 0.6 + 0.28 * Math.sqrt(i + 1)); r.x = Math.round((c[0] + 0.5 + Math.cos(a) * rad) * 100) / 100; r.y = c[1]; r.z = Math.round((c[2] + 0.5 + Math.sin(a) * rad) * 100) / 100; });
  fxDropMakeRoom(recs.length);
  const pub = recs.map((r) => { r.did = ++fxDropSeq; fxDrops.set(r.did, r); return fxDropPublic(r); });
  io.to(GAME_ROOM).emit('fxDropAdd', { list: pub });
}

// ==========================================
// 🌙 月の地図（server.js と main.js の fx110 で、まったく同じ物を使う。形・当たり判定・空気の計算が、両方でぴったり合う）
// ==========================================
function mnPlan() {
  const X = -400, Z = -300, H = 165, Y = 700, N = 166, W = H * 2, HY = 96, Y0 = Y - 20;   // 月の中心・半分の広さ・地面の基準の高さ／高さは2mごとの点／空気の計算は1mの升目
  const hs = (x, z, s) => { let h = Math.imul(x, 374761393) ^ Math.imul(z, 668265263) ^ Math.imul(s, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
  const ns = (x, z, s) => { const i = Math.floor(x), j = Math.floor(z), f = x - i, g = z - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), a = hs(i, j, s), b = hs(i + 1, j, s), c = hs(i, j + 1, s), d = hs(i + 1, j + 1, s); return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v; };
  const ss = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); }, qd = (u, v) => Math.cbrt(Math.abs(u) ** 3 + Math.abs(v) ** 3);
  const M = { X, Z, H, Y, N, W, HY, Y0, LIM: 154, site: [0, -254] };   // site：地球のロケット発射場
  // 場所（中心からの u,v・平らな所の半径・高さ・なじませる幅）
  const P = M.P = { base: [0, 0, 31, 0, 13], pad: [42, 40, 13, 0, 9], plain: [-24, 92, 22, 1, 12], village: [-98, 62, 19, -4, 7], golem: [88, 82, 25, -7, 8], apollo: [84, -30, 12, 1, 12], ufo: [-98, -84, 13, -2, 9], ice: [-26, -112, 13, -8, 7], stone: [124, 18, 5, 3, 8], rig: [22, 124, 11, 1, 10] };
  const big = [[-98, 62, 34, 6, 3.5], [88, 82, 40, 9, 5], [-98, -84, 24, 4, 2.5], [-26, -112, 25, 10, 4], [60, -98, 21, 6, 3], [-64, -30, 13, 4, 2], [122, -70, 15, 4.5, 2.5], [-130, 0, 17, 5, 3], [50, 6, 7, 2, 1], [-52, 128, 12, 4, 2]], C = big.slice();
  for (let i = 0; i < 90; i++) { const u = (hs(i, 1, 7) - .5) * 290, v = (hs(i, 2, 7) - .5) * 290, r = 2.6 + hs(i, 3, 7) ** 2.4 * 9; C.push([u, v, r, r * .3, r * .13]); }
  const g0 = (u, v) => {
    let h = (ns(u / 52 + 9, v / 52 + 9, 1) - .5) * 7 + (ns(u / 19, v / 19, 2) - .5) * 2.6 + (ns(u / 7, v / 7, 3) - .5) * .7;
    for (let i = 0; i < C.length; i++) { const c = C[i], d = Math.hypot(u - c[0], v - c[1]), r = c[2]; if (d > r * 1.9) continue; const q = d / r; if (q < 1) h += -c[3] * (1 - q * q) * (1 + .25 * q); h += c[4] * Math.exp(-(((q - 1.02) / (q < 1 ? .16 : .34)) ** 2)); }
    const m = ss(118, 157, qd(u, v)); if (m > 0) h += m * m * (13 + 25 * ns(u / 26, v / 26, 4) + 9 * ns(u / 9, v / 9, 5));
    for (const k in P) { const f = P[k], d = Math.hypot(u - f[0], v - f[1]); if (d < f[2] + f[4]) { const t = 1 - ss(f[2], f[2] + f[4], d); h = t >= 1 ? f[3] : h * (1 - t) + f[3] * t; } } return Math.round(h * 64) / 64;
  };
  const G = M.h = new Float32Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) G[j * N + i] = Y + g0(i * 2 - H, j * 2 - H);
  M.gh = (x, z) => {   // 地面の高さ
    let a = (x - X + H) / 2, b = (z - Z + H) / 2; a = a < 0 ? 0 : a > N - 1.001 ? N - 1.001 : a; b = b < 0 ? 0 : b > N - 1.001 ? N - 1.001 : b; const i = a | 0, j = b | 0, f = a - i, g = b - j, k = j * N + i, p = G[k], s = G[k + N + 1];
    return f >= g ? p + (G[k + 1] - p) * f + (s - G[k + 1]) * g : p + (s - G[k + N]) * f + (G[k + N] - p) * g;
  };
  M.in = (x, y, z, m) => { m = m || 0; return x > X - H - m && x < X + H + m && z > Z - H - m && z < Z + H + m && y > Y - 30 - m && y < Y + 170 + m; };
  M.q = (x, z) => qd(x - X, z - Z);
  // ---------- 建物の箱 [x0,x1,y0,y1,z0,z1,種類]（種類 0＝ふつう 1＝ガラス） ----------
  const S = M.S = [], bx = (u0, u1, y0, y1, v0, v1, k) => { S.push([X + u0, X + u1, Y + y0, Y + y1, Z + v0, Z + v1, k || 0]); };
  const disc = (cu, cv, ro, ri, y0, y1, st, k, gap) => {   // 円い かべ（1段）。gap＝あける所 [u0,u1,v0,v1]
    for (let v = -Math.ceil(ro); v < ro; v += st) { const m = Math.max(Math.abs(v), Math.abs(v + st)) > ro ? Math.min(Math.abs(v), Math.abs(v + st)) : (Math.abs(v) + Math.abs(v + st)) / 2, o = Math.sqrt(Math.max(0, ro * ro - m * m)), i = m < ri ? Math.sqrt(ri * ri - m * m) : 0; if (o < .3) continue; (i > .2 ? [[-o, -i], [i, o]] : [[-o, o]]).forEach((q) => { let L = [[q[0], q[1]]]; (gap || []).forEach((g) => { if (v + st <= g[2] || v >= g[3]) return; const n = []; L.forEach((e) => { if (e[1] <= g[0] || e[0] >= g[1]) { n.push(e); return; } if (e[0] < g[0]) n.push([e[0], g[0]]); if (e[1] > g[1]) n.push([g[1], e[1]]); }); L = n; }); L.forEach((e) => { if (e[1] - e[0] > .05) bx(cu + e[0], cu + e[1], y0, y1, cv + v, cv + v + st, k); }); }); }
  };
  // 基地：まん中のドーム（半径12）＋南のエアロック＋西の居住棟＋東の工作室
  const GP = [[-1.6, 1.6, 9, 14], [-14, -9, -1.6, 1.6], [9, 14, -1.6, 1.6]]; M.dome = { r: 12, top: 9.6, wall: 1.2 }; disc(0, 0, 12, 11.3, -1, 1.2, 1, 0, GP); disc(0, 0, 12, 11.3, 1.2, 3.4, 1, 1, GP);
  M.domeR = (y) => 12 * Math.sqrt(Math.max(0, 1 - ((y - 1.2) / 8.6) ** 2)); for (let y = 3.4; y < 9.4; y += 1.5) disc(0, 0, M.domeR(y + .4), Math.max(0, M.domeR(y + 1.5) - .6), y, y + 1.5, 2, 1);
  bx(-1.6, 1.6, 3.4, 3.9, 9.5, 12, 0); bx(-12, -9.5, 3.4, 3.9, -1.6, 1.6, 0); bx(9.5, 12, 3.4, 3.9, -1.6, 1.6, 0);
  const room = (u0, u1, v0, v1, h, holes) => {   // 四角い部屋（かべの厚さ .4）
    [[u0 - .4, u1 + .4, v0 - .4, v0], [u0 - .4, u1 + .4, v1, v1 + .4], [u0 - .4, u0, v0, v1], [u1, u1 + .4, v0, v1]].forEach((q) => { let L = [q]; (holes || []).forEach((g) => { const n = []; L.forEach((e) => { if (e[1] <= g[0] || e[0] >= g[1] || e[3] <= g[2] || e[2] >= g[3]) { n.push(e); return; } if (e[1] - e[0] > e[3] - e[2]) { if (e[0] < g[0]) n.push([e[0], g[0], e[2], e[3]]); if (e[1] > g[1]) n.push([g[1], e[1], e[2], e[3]]); } else { if (e[2] < g[2]) n.push([e[0], e[1], e[2], g[2]]); if (e[3] > g[3]) n.push([e[0], e[1], g[3], e[3]]); } bx(Math.max(e[0], g[0]), Math.min(e[1], g[1]), 3.4, h, Math.max(e[2], g[2]), Math.min(e[3], g[3]), 0); }); L = n; }); L.forEach((e) => bx(e[0], e[1], -1, h, e[2], e[3], 0)); }); bx(u0 - .4, u1 + .4, h, h + .4, v0 - .4, v1 + .4, 0);
  };
  const cor = (u0, u1, v0, v1, w) => { if (w) { bx(u0, u1, -1, 3.4, v0 - .4, v0, 0); bx(u0, u1, -1, 3.4, v1, v1 + .4, 0); bx(u0, u1, 3.4, 3.8, v0 - .4, v1 + .4, 0); } else { bx(u0 - .4, u0, -1, 3.4, v0, v1, 0); bx(u1, u1 + .4, -1, 3.4, v0, v1, 0); bx(u0 - .4, u1 + .4, 3.4, 3.8, v0, v1, 0); } };
  cor(-1.6, 1.6, 11.8, 18, 0); cor(-15, -11.8, -1.6, 1.6, 1); cor(11.8, 15, -1.6, 1.6, 1); room(-26, -15.4, -5, 5, 4.6, [[-15.5, -14.9, -1.6, 1.6]]); room(15.4, 26, -5, 5, 4.6, [[14.9, 15.5, -1.6, 1.6]]);
  M.air = [[-11.4, 11.4, -1, 9.4, -11.4, 11.4], [-1.6, 1.6, -1, 3.4, 11, 17.4], [-26, -11, -1, 4.6, -5, 5], [11, 26, -1, 4.6, -5, 5]].map((q) => [X + q[0], X + q[1], Y + q[2], Y + q[3], Z + q[4], Z + q[5]]);
  M.inAir = (x, y, z) => { for (let i = 0; i < 4; i++) { const a = M.air[i]; if (x > a[0] && x < a[1] && y > a[2] && y < a[3] && z > a[4] && z < a[5]) return i || Math.hypot(x - X, z - Z) < 11.5; } return false; };
  // 基地の中の物
  M.shop = [X - 24.4, Z, 2.2]; M.lab = [X + 24.4, Z, 2.2]; bx(-24.4, -23.4, 0, 1.1, -3, 3); bx(-26, -25.2, 0, 3.2, -4.6, 4.6); bx(24, 26, 0, 1.05, -4.6, 4.6); bx(16, 19, 0, 1, -5, -3.9); bx(-20, -16.4, 0, .6, 3.4, 5); bx(-7.5, -4.5, 0, .5, -8.5, -6.8); bx(4.5, 7.5, 0, .5, -8.5, -6.8); bx(-2, 2, 0, .8, -2, 2);
  // 着陸場のロケット（帰り）・タワー
  const at = (k, f) => { const q = P[k]; f((u0, u1, y0, y1, v0, v1, g) => bx(q[0] + u0, q[0] + u1, q[3] + y0, q[3] + y1, q[1] + v0, q[1] + v1, g)); };
  at('pad', (b) => { b(-1.9, 1.9, 2.4, 17, -1.9, 1.9); [[-3.4, -3.4], [2.6, -3.4], [-3.4, 2.6], [2.6, 2.6]].forEach((q) => b(q[0], q[0] + .8, -.5, 3, q[1], q[1] + .8)); b(-7.4, -5, -.5, 12, 5, 7.4); });
  // うさぎの村
  M.hut = [[-9, -9, 3.6], [8, -10, 3.2], [12, 3, 3.4], [-12.5, 4, 3.4], [2, 12.5, 3.2]]; at('village', (b) => { M.hut.forEach((q) => { const r = q[2]; b(q[0] - r * .95, q[0] + r * .95, -1, r * .55, q[1] - r * .45, q[1] + r * .45); b(q[0] - r * .7, q[0] + r * .7, -1, r * .55, q[1] - r * .8, q[1] + r * .8); b(q[0] - r * .7, q[0] + r * .7, r * .55, r * .92, q[1] - r * .5, q[1] + r * .5); }); b(-1, 1, 0, 1.15, -1, 1); b(-4.8, -3.2, 0, 1.1, 5.4, 6.4); b(4.4, 6.8, 0, 1.1, -4.2, -3.2); });
  // 月面車と、昔の着陸船
  at('apollo', (b) => { b(-2.6, 2.6, 1.1, 3.2, -2.6, 2.6); b(-1.5, 1.5, 3.2, 5.4, -1.5, 1.5); [[-3.8, 0], [3.4, 0], [0, -3.8], [0, 3.4]].forEach((q) => b(q[0], q[0] + .4, -.5, 1.4, q[1], q[1] + .4)); b(5.4, 8.6, .4, 1.1, 4.2, 6); });
  // 落ちたUFO・石板・ヘリウムの採掘機・ゴーレムの広場の石柱
  at('ufo', (b) => { b(-6.4, 6.4, -.5, 1.6, -3, 3); b(-3, 3, -.5, 1.6, -6.4, 6.4); b(-5, 5, -.5, 1.6, -5, 5); b(-3.4, 3.4, 1.6, 3.2, -3.4, 3.4); });
  at('stone', (b) => { b(-1.1, 1.1, -.5, 5, -.35, .35); b(-2, 2, -.5, .5, -1.4, 1.4); });
  at('rig', (b) => { [[-3, -3], [2.4, -3], [-3, 2.4], [2.4, 2.4]].forEach((q) => b(q[0], q[0] + .6, -.5, 9, q[1], q[1] + .6)); b(-3, 3, 3.6, 4, -3, 3); b(-.7, .7, -.5, 13, -.7, .7); b(5.6, 9.4, 0, 3.4, -4, -.2); b(5.6, 9.4, 0, 3.4, 1, 4.8); b(-9, -6, 0, 2.2, -2, 2.4); });
  M.pil = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 6.2832 + .3, r = 22.5, h = 3 + hs(i, 5, 5) * 5; M.pil.push([Math.cos(a) * r, Math.sin(a) * r, h]); } at('golem', (b) => { M.pil.forEach((q) => b(q[0] - .9, q[0] + .9, -1, q[2], q[1] - .9, q[1] + .9)); });
  // ---------- 置いてある物・敵の場所 ----------
  const spot = (u, v) => [X + u, M.gh(X + u, Z + v), Z + v], free = (u, v, m) => { if (qd(u, v) > 134) return false; for (const k in P) { const f = P[k]; if (Math.hypot(u - f[0], v - f[1]) < f[2] + m) return false; } return true; };
  M.node = []; const nd = (t, u, v) => { if (M.node.every((q) => Math.hypot(q[1] - X - u, q[3] - Z - v) > 5)) M.node.push([t].concat(spot(u, v))); }; for (let i = 0, k = 0; k < 34 && i < 400; i++) { const u = (hs(i, 11, 3) - .5) * 270, v = (hs(i, 12, 3) - .5) * 270; if (!free(u, v, 5)) continue; nd(k % 34 < 15 ? 'i' : k < 24 ? 's' : k < 30 ? 'm' : 'h', u, v); k++; }
  for (let i = 0; i < 10; i++) { const a = i * 2.4, r = 4 + (i % 4) * 2.7; nd('c', P.ice[0] + Math.cos(a) * r, P.ice[1] + Math.sin(a) * r); } for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + .5; nd('h', P.rig[0] + Math.cos(a) * 14, P.rig[1] + Math.sin(a) * 14); } for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28 + .8; nd('m', P.golem[0] + Math.cos(a) * 26, P.golem[1] + Math.sin(a) * 26); }
  M.ch = [[9, 0, 'pad'], [-15.5, -4, 'village'], [0, -19, 'golem'], [-6, 7.5, 'apollo'], [8.5, -6, 'ufo'], [9, 5, 'ice'], [4.5, 3.5, 'stone'], [-6, -8, 'rig']].map((q) => spot(P[q[2]][0] + q[0], P[q[2]][1] + q[1])).concat([spot(60, -98), spot(122, -70), spot(-130, 0), spot(-52, 128)]);
  M.bot = [['r', -98, 66], ['r', -103, 58], ['r', -92, 57], ['r', -90, 68], ['r', -106, 69], ['r', -97, 50], ['d', 22, 112], ['d', 36, 122], ['d', 84, -40], ['d', 70, -24], ['d', 60, -92], ['g', -92, -74], ['g', -108, -78], ['g', -88, -90], ['g', -104, -96], ['G', 88, 82]].map((q) => [q[0]].concat(spot(q[1], q[2])));
  M.no = (x, z) => { const u = x - X, v = z - Z; return Math.hypot(u, v) < 30 ? '基地の中と、すぐ外には置けません' : Math.hypot(u - P.pad[0], v - P.pad[1]) < 12 ? '着陸場には置けません' : Math.hypot(u - P.village[0], v - P.village[1]) < 15 ? 'うさぎの村の中には置けません' : qd(u, v) > M.LIM ? '月の端には置けません' : ''; };   // 置けない所

  // ---------- 空気の計算（1mの升目）：部屋に穴があいていないか ----------
  M.cell = (x, y, z) => x >= X - H && x < X + H && z >= Z - H && z < Z + H && y >= Y0 && y < Y0 + HY;
  M.grid = () => {
    const A = W * W, bit = new Uint32Array(Math.ceil(A * HY / 32)), seen = new Uint32Array(bit.length), top = new Int16Array(A).fill(-1), gy = new Int16Array(A), Q = new Int32Array(9000), g = { rev: 0 };
    const ix = (x, y, z) => (x - X + H) + (z - Z + H) * W + (y - Y0) * A, has = (i) => (bit[i >>> 5] >>> (i & 31)) & 1; for (let z = 0; z < W; z++) for (let x = 0; x < W; x++) gy[z * W + x] = Math.floor(M.gh(X - H + x + .5, Z - H + z + .5) - .5) + 1 - Y0;
    g.set = (x, y, z, on) => { if (!M.cell(x, y, z)) return; const i = ix(x, y, z), c = i % A, h = y - Y0; if (on) { bit[i >>> 5] |= 1 << (i & 31); if (h > top[c]) top[c] = h; } else { bit[i >>> 5] &= ~(1 << (i & 31)); if (h === top[c]) { let q = h - 1; while (q >= 0 && !has(c + q * A)) q--; top[c] = q; } } g.rev++; };
    g.wipe = () => { bit.fill(0); top.fill(-1); M.S.forEach((b) => { for (let x = Math.floor(b[0]); x < b[1]; x++) for (let z = Math.floor(b[4]); z < b[5]; z++) for (let y = Math.floor(b[2]); y < b[3]; y++) if (x + .5 > b[0] && x + .5 < b[1] && z + .5 > b[4] && z + .5 < b[5] && y + .5 > b[2] && y + .5 < b[3]) g.set(x, y, z, true); }); }; g.wipe();
    g.blk = (x, y, z) => M.cell(x, y, z) && !!has(ix(x, y, z));   // ブロックか建物（地面はふくまない）
    g.solid = (x, y, z) => { if (!M.cell(x, y, z)) return false; const i = ix(x, y, z), c = i % A; return y - Y0 < gy[c] || !!has(i); };
    g.flood = (x, y, z, max) => {   // → { st: 'out'外 'leak'穴あり 'big'広すぎる 'seal'とじている, n, hole:[x,y,z], cells }
      if (!M.cell(x, y, z)) return { st: 'out', n: 0 }; const s = ix(x, y, z), sc = s % A; if (y - Y0 > top[sc] || y - Y0 < gy[sc]) return { st: 'out', n: 1, hole: [x, y, z] }; max = Math.min(max || 9000, 9000); let a = 0, n = 1, st = 'seal', hole = null; Q[0] = s; seen[s >>> 5] |= 1 << (s & 31);
      while (a < n) {
        const i = Q[a++], c = i % A, h = (i - c) / A, cx = c % W, cz = (c - cx) / W; if (h > top[c]) { st = 'leak'; hole = [cx + X - H, h + Y0, cz + Z - H]; break; }
        for (let k = 0; k < 6; k++) { if ((k === 0 && cx === 0) || (k === 1 && cx === W - 1) || (k === 2 && cz === 0) || (k === 3 && cz === W - 1) || (k === 4 && h === 0) || (k === 5 && h === HY - 1)) continue; const j = i + (k === 0 ? -1 : k === 1 ? 1 : k === 2 ? -W : k === 3 ? W : k === 4 ? -A : A); if ((seen[j >>> 5] >>> (j & 31)) & 1 || has(j)) continue; const q = j % A; if ((j - q) / A < gy[q]) continue; if (n >= max) { st = 'big'; break; } seen[j >>> 5] |= 1 << (j & 31); Q[n++] = j; } if (st === 'big') break;
      }
      const cells = Q.slice(0, n); for (let i = 0; i < n; i++) seen[Q[i] >>> 5] = 0; return { st: st, n: n, hole: hole, cells: cells };
    };
    g.key = (i) => { const c = i % A, cx = c % W; return (cx + X - H) + ',' + ((i - c) / A + Y0) + ',' + ((c - cx) / W + Z - H); }; g.ix = ix; return g;
  };
  M.leaky = /^(b_mn_air|b_water|b_lever1?|b_sign\w*|b_fr\w*|b_sg\w*)$/;   // 空気が通りぬける物（これが置いてある所は、穴とおなじ）
  // 地球の見える向き・太陽の向き（空気ブロックは、地球の方を見て つるはしで殴る）
  const nm = (a) => { const l = Math.hypot(a[0], a[1], a[2]); return a.map((q) => q / l); }; M.earth = nm([.34, .54, -.77]); M.sun = nm([-.74, .44, .5]);
  return M;
}
// ==========================================
// 🌙 ★ver.79：月（メインワールドだけ。main.js の fx110 が必要）
//   ・ロケット（みんなで乗れる）・鉱石・宝箱・月のBot・空気ブロック・旗を、サーバーがまとめて管理する
//   ・空気ブロック：外なら10秒で消える／とじた部屋なら ずっと残る（1個で部屋全体）／穴があいた部屋では10秒に1個ずつ減る
//   ・月に置いたブロック・チェストは、買った土地と同じように保存する（サーバーが止まっても残る）
// ==========================================
const MN_ON = IS_MAIN, MP = MN_ON ? mnPlan() : null, MG = MN_ON ? MP.grid() : null, MN_KEEP_Y = 701;
const MN_AIR_MS = 10000, MN_AIR_PER = 60, MN_AIR_MAX = 500, MN_BLOCK_PER = 5000, MN_BLOCK_MAX = 24000;   // 空気が消えるまで・1人の空気ブロックの数・全員の数・1人のブロックの数・月全体の数
const MN_NODE_MS = 300000, MN_CHEST_MS = 15 * 60000, MN_BOSS_MS = 12 * 60000, MN_BACK_MS = 40000;          // 鉱石・宝箱・ボス・Bot が、また出てくるまで
const MN = { act: 0, air: new Map(), dirty: false, resync: true, cnt: new Map(), n: 0, node: MN_ON ? MP.node.map(() => 0) : [], ch: MN_ON ? MP.ch.map(() => 0) : [], rk: { e: { st: 'idle', t: 0, r: [] }, m: { st: 'idle', t: 0, r: [] } }, fl: [], flDirty: false, info: true, infoAt: 0, boss: null, leak: new Map(), last: '' };
const mnCell = (x, y, z) => MN_ON && MP.cell(x, y, z), mnHere = (p) => MN_ON && !!p && MP.in(p.x, p.y, p.z, 0), mnI = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), mnR = (a, b) => a + Math.random() * (b - a);
const mnPick = (L) => { let s = 0; L.forEach((q) => { s += q[1]; }); let x = Math.random() * s; for (const q of L) { x -= q[1]; if (x <= 0) return q[0]; } return L[0][0]; };
function mnTell(ev, d) { for (const s in players) if (players[s].mnOn) io.to(s).emit(ev, d); }
function mnSay(t) { io.to(GAME_ROOM).emit('mnFx', { k: 'say', t: t }); }
// ---------- ブロック（置いた・こわれた） ----------
const mnAirIn = (kind) => MP.leaky.test(kind);
function mnTouch(b, on) {
  if (MN.resync) { MN.dirty = true; return; } const k = fxKeyOf(b.x, b.y, b.z), own = String(b.owner || ''); if (!mnAirIn(b.kind)) MG.set(b.x, b.y, b.z, on);
  if (b.kind === 'b_mn_air') { if (on) MN.air.set(k, { x: b.x, y: b.y, z: b.z, own: own, at: Date.now(), st: '' }); else MN.air.delete(k); } const c = (MN.cnt.get(own) || 0) + (on ? 1 : -1); if (c > 0) MN.cnt.set(own, c); else MN.cnt.delete(own); MN.n += on ? 1 : -1; MN.dirty = true;
}
function mnResync() {   // 全部読み直す（起動した時・ピストンで動いた時）
  MN.resync = false; const old = MN.air; MN.air = new Map(); MN.cnt.clear(); MN.n = 0; MG.wipe(); fxBlocks.forEach((b, k) => { if (!MP.cell(b.x, b.y, b.z)) return; MN.n++; const o = String(b.owner || ''); MN.cnt.set(o, (MN.cnt.get(o) || 0) + 1); if (!mnAirIn(b.kind)) MG.set(b.x, b.y, b.z, true); if (b.kind === 'b_mn_air') MN.air.set(k, old.get(k) || { x: b.x, y: b.y, z: b.z, own: o, at: Date.now(), st: '' }); }); MN.dirty = true;
}
function mnPlaceWhy(p, sid, x, y, z, kind) {
  const no = MP.no(x + 0.5, z + 0.5); if (no) return no; if (y + 1 <= MP.gh(x + 0.5, z + 0.5) + 0.02) return '地面の中には置けません'; if (y > MP.Y + 70) return 'これより高くは置けません'; if (!fxNear(p, x + 0.5, y + 0.5, z + 0.5, FX_BLOCK_REACH)) return '遠すぎます。近づいてください'; if (fxBlocks.has(fxKeyOf(x, y, z))) return 'そこには、もうブロックがあります';
  if (MG.blk(x, y, z)) return '建物と重なっています'; const o = fxOwnerKey(p, sid); if ((MN.cnt.get(o) || 0) >= MN_BLOCK_PER) return '月に置けるブロックは、1人 ' + MN_BLOCK_PER + '個までです'; if (MN.n >= MN_BLOCK_MAX) return '月のブロックが、いっぱいです';
  if (kind === 'b_mn_air') { let n = 0; MN.air.forEach((a) => { if (a.own === o) n++; }); if (n >= MN_AIR_PER) return '空気ブロックは、1人 ' + MN_AIR_PER + '個までです'; if (MN.air.size >= MN_AIR_MAX) return '空気ブロックが、いっぱいです'; }
  return fxBodyHits(x, y, z, sid) && kind !== 'b_mn_air' ? '誰かの体と重なる場所には置けません' : '';
}
// ---------- 空気 ----------
function mnAirCalc(now) {   // 部屋ごとに調べる
  MN.dirty = false; const done = new Set();
  MN.air.forEach((a, k) => {
    if (done.has(k)) return; const r = MG.flood(a.x, a.y, a.z), st = r.st === 'seal' ? 'seal' : r.st === 'out' ? 'out' : 'leak', set = (o, key) => { done.add(key); if (o.st !== st) { if (o.st === 'seal' || !o.st) o.at = o.st ? now : o.at; o.st = st; } o.hole = st === 'leak' ? (r.hole || [a.x, a.y, a.z]).join() : ''; };
    set(a, k); if (r.cells && r.n > 1) { const idx = new Set(r.cells); MN.air.forEach((o, key) => { if (!done.has(key) && idx.has(MG.ix(o.x, o.y, o.z))) set(o, key); }); }
  });
}
function mnAirTick(now) {
  if (!MN.air.size) return; const gone = [], rooms = new Map(); MN.air.forEach((a, k) => { if (a.st === 'out') { if (now - a.at >= MN_AIR_MS) gone.push(k); } else if (a.st === 'leak') { const g = rooms.get(a.hole); if (!g || a.at < g.a.at) rooms.set(a.hole, { a: a, k: k }); } });
  rooms.forEach((g, hole) => { const t = Math.max(g.a.at, MN.leak.get(hole) || 0); if (now - t >= MN_AIR_MS) { gone.push(g.k); MN.leak.set(hole, now); } }); if (MN.leak.size > 200) MN.leak.clear(); if (!gone.length) return;
  gone.forEach((k) => fxBlockRemoveKey(k)); io.emit('fxBlockRemove', { keys: gone, fx: false }); mnTell('mnFx', { k: 'air', keys: gone });
}
// ---------- 様子を送る ----------
function mnPub() { const now = Date.now(), rk = (q) => ({ st: q.st, ms: Math.max(0, q.t - now), r: q.r.slice() }); return { v: 1, nd: MN.node.map((t) => t > now ? 0 : 1).join(''), ch: MN.ch.map((t) => t > now ? 0 : 1).join(''), rk: { e: rk(MN.rk.e), m: rk(MN.rk.m) }, fl: MN.fl.map((f) => f.slice(0, 7)), n: MN.act, bs: MN.boss && MN.boss.health > 0 ? 1 : 0 }; }
function mnInfo(sid) { const d = mnPub(); if (sid) io.to(sid).emit('mnInfo', d); else io.to(GAME_ROOM).emit('mnInfo', d); }
function mnGive(sid, L, why) { if (players[sid] && L.length) io.to(sid).emit('mnGive', { L: L, w: why || '' }); }
const mnIt = (id, n) => ({ k: 'i', id: id, n: n, am: 0, at: '' }), mnWp = (id) => ({ k: 'w', id: id, n: 1, am: 0, at: '' }), MN_GUNS = [['mn_usagi', 3], ['mn_laser', 4], ['mn_grav', 3], ['mn_blade', 2.4], ['mn_meteor', 2]];
// ---------- 旗（1人1本。残る） ----------
function mnFlag(p, sid, d) {
  const x = num(d.x, -1000, 1000, 0), z = num(d.z, -1000, 1000, 0), y = MP.gh(x, z); if (!mnHere(p) || Math.hypot(p.x - x, p.z - z) > 8 || MP.q(x, z) > MP.LIM) return '月の地面に立ててください'; if (Math.hypot(x - MP.X, z - MP.Z) < 14) return '基地の中には立てられません';
  const me = fxOwnerKey(p, sid); MN.fl = MN.fl.filter((f) => f[7] !== me); while (MN.fl.length >= 80) MN.fl.shift(); MN.fl.push([round2(x), round2(y), round2(z), round2(num(d.r, -7, 7, 0)), String(p.name || '').slice(0, 20), /^#[0-9a-f]{6}$/.test(String(d.c)) ? String(d.c) : '#3f7bd8', Date.now(), me]); MN.flDirty = true; MN.info = true; mnTell('mnFx', { k: 'flag', x: round2(x), y: round2(y), z: round2(z), n: p.name }); return '';
}
async function mnFlush() { if (!MN.flDirty || !SAVE.ready) return true; MN.flDirty = false; const ok = await srvSet('moon', JSON.stringify({ v: 1, f: MN.fl })).catch(() => false); if (!ok) MN.flDirty = true; return ok; }
function mnRestore(json) { let d = null; try { d = JSON.parse(json || '{}'); } catch (e) {} if (d && Array.isArray(d.f)) MN.fl = d.f.filter((f) => Array.isArray(f) && f.length >= 8 && MP.in(+f[0], +f[1], +f[2], 0)).slice(-80); MN.resync = true; MN.info = true; }
// ---------- Bot ----------
const MN_KIND = { r: { hp: 120, h: 0.9, sp: 7.4, n: '月うさぎ', w: 'mn_usagi' }, d: { hp: 90, h: 0, sp: 9, n: 'さびた探査機', w: 'mn_laser' }, g: { hp: 170, h: 0.95, sp: 6.2, n: '宇宙人', w: 'mn_grav' }, G: { hp: 2600, h: 2.7, sp: 5.2, n: '月の巨人', w: 'mace' } }, MN_ST = ['idle', 'go', 'aim', 'hit', 'stun', 'sleep', 'wake', 'air', 'roll', 'throw', 'pound'];
function mnBotNew(i) { const h = MP.bot[i], K = MN_KIND[h[0]], b = { id: 'mn_' + h[0] + i, x: h[1], y: h[2] + K.h, vy: 0, z: h[3], targetX: h[1], targetZ: h[3], health: K.hp, weaponId: K.w, lastShot: 0, stunnedUntil: 0, slowUntil: 0, mn: { k: h[0], i: i, hx: h[1], hy: h[2], hz: h[3], max: K.hp, st: h[0] === 'G' ? 'sleep' : 'idle', t: Date.now(), vx: 0, vy: 0, vz: 0, yaw: Math.random() * 6.28, sid: '', cd: 0, look: 0, a: Math.random() * 6.28, d: Math.random() < 0.5 ? -1 : 1, hitAt: {}, by: {}, n: 0, angry: 0, tx: h[1], tz: h[3], next: 0 } }; bots.push(b); if (h[0] === 'G') MN.boss = b; return b; }
function mnFloor(x, z, f) { const h = MP.gh(x, z), X = Math.floor(x), Z = Math.floor(z); for (let y = Math.floor(f + 1.15), i = 0; i < 9 && y >= h - 0.6; y--, i++) if (MG.blk(X, y, Z)) return y + 1; return h; }
function mnWall(x, z, f, tall) { const X = Math.floor(x), Z = Math.floor(z), y = Math.floor(f + 0.6); if (MP.q(x, z) > MP.LIM - 2) return true; for (let i = 0; i < (tall ? 4 : 2); i++) if (MG.blk(X, y + i, Z)) return true; return false; }
function mnLine(ax, ay, az, bx, by, bz) {   // 間に、地面・建物・ブロックがないか
  const l = Math.hypot(bx - ax, by - ay, bz - az), n = Math.ceil(l / 0.7); for (let i = 1; i < n; i++) { const t = i / n, x = ax + (bx - ax) * t, y = ay + (by - ay) * t, z = az + (bz - az) * t; if (y < MP.gh(x, z) - 0.1 || MG.blk(Math.floor(x), Math.floor(y), Math.floor(z))) return false; } return true;
}
function mnStep(b, dt, G) {   // 地面のある動き。着地したら true
  const A = b.mn, K = MN_KIND[A.k], big = A.k === 'G', r = big ? 1.5 : 0.4; let f = b.y - K.h; const x = b.x + A.vx * dt, z = b.z + A.vz * dt, sx = Math.sign(A.vx) * r, sz = Math.sign(A.vz) * r; let hit = 0;
  if (mnWall(x + sx, b.z, f, big)) { hit |= 1; A.vx = 0; } else b.x = x; if (mnWall(b.x, z + sz, f, big)) { hit |= 2; A.vz = 0; } else b.z = z; const g = mnFloor(b.x, b.z, f); A.vy -= G * dt; f += A.vy * dt; let land = false; if (f <= g || (A.vy <= 0 && f < g + 0.25 && A.gnd)) { land = !A.gnd || A.vy < -1; f = g; A.vy = 0; A.gnd = true; } else A.gnd = false; b.y = f + K.h; A.hit = hit; return land;
}
function mnHurt(sid, b, dmg, f, up, x, z) {
  const p = players[sid], A = b.mn, now = Date.now(); if (!p || !(p.health > 0) || now - (A.hitAt[sid] || 0) < 400) return false; A.hitAt[sid] = now; let dx = p.x - (x === undefined ? b.x : x), dz = p.z - (z === undefined ? b.z : z); const l = Math.hypot(dx, dz) || 1; io.to(sid).emit('mnHit', { d: Math.round(dmg), x: round2(dx / l), z: round2(dz / l), f: f, v: up ? 1 : 0, n: MN_KIND[A.k].n }); return true;
}
function mnTarget(b, R) { const A = b.mn; let best = '', bd = R; for (const s in players) { const p = players[s]; if (!p.mnOn || !(p.health > 0) || p.invis || duelActive(s) || MP.inAir(p.x, p.y - 0.5, p.z)) continue; const d = Math.hypot(p.x - b.x, p.y - b.y, p.z - b.z) - (s === A.sid ? 6 : 0); if (d < bd) { bd = d; best = s; } } return best; }
function mnDead(b) {
  const A = b.mn, sid = A.killer, p = players[sid], g = MP.gh(b.x, b.z) + 0.3, drop = (L) => { if (L.length) fxDropsAt(L, b.x, g, b.z, 'crate', '', false); }, L = []; A.sid = ''; const back = A.k === 'G' ? MN_BOSS_MS : MN_BACK_MS + mnR(0, 20000); A.n++;
  if (A.k === 'r') { if (Math.random() < 0.7) L.push(mnIt('mn_mochi', mnI(1, 2))); if (Math.random() < 0.35) L.push(mnIt('mn_shard', mnI(1, 3))); if (Math.random() < 0.05) L.push(mnWp('mn_usagi')); }
  else if (A.k === 'd') { L.push(mnIt('mn_iron', mnI(1, 2))); if (Math.random() < 0.6) L.push(mnIt('mn_shard', mnI(1, 3))); if (Math.random() < 0.3) L.push(mnIt('mn_he3', 1)); if (Math.random() < 0.05) L.push(mnWp('mn_laser')); }
  else if (A.k === 'g') { L.push(mnIt('mn_shard', mnI(2, 5))); if (Math.random() < 0.3) L.push(mnIt('mn_he3', 1)); if (Math.random() < 0.18) L.push(mnIt('mn_gem', 1)); if (Math.random() < 0.06) L.push(mnWp('mn_grav')); if (Math.random() < 0.03) L.push(mnIt('mn_suit', 1)); }
  else { const all = Object.keys(A.by).reduce((s, k) => s + A.by[k], 0) || 1; Object.keys(A.by).forEach((s) => { const k = A.by[s] / all; if (players[s] && k > 0.06) mnGive(s, [mnIt('mn_shard', Math.round(18 + 30 * k)), mnIt('mn_gem', k > 0.3 ? 4 : 2)], '巨人をたおした'); }); L.push(mnWp(mnPick(MN_GUNS)), mnIt('mn_gem', 3)); if (Math.random() < 0.35) L.push(mnIt('mn_jet', 1)); MN.info = true; mnSay('月の巨人が ' + (p ? p.name : 'だれか') + ' にたおされた！'); }
  drop(L); if (A.k !== 'G') mnTell('mnFx', { k: 'dead', i: b.id, x: round2(b.x), y: round2(b.y), z: round2(b.z) }); setTimeout(() => { const K = MN_KIND[A.k]; b.health = A.max = K.hp; b.x = A.hx; b.y = A.hy + K.h; b.z = A.hz; b.stunnedUntil = b.slowUntil = 0; Object.assign(A, { st: A.k === 'G' ? 'sleep' : 'idle', t: Date.now(), vx: 0, vy: 0, vz: 0, sid: '', cd: 0, by: {}, killer: '', angry: 0 }); if (A.k === 'G') MN.info = true; }, back);
}
function mnClamp(b) { const A = b.mn, x = A.px === undefined ? b.x : A.px, z = A.pz === undefined ? b.z : A.pz, dx = b.x - x, dz = b.z - z, l = Math.hypot(dx, dz), k = A.k === 'G' ? 0.4 : 3; b.x = x; b.z = z; if (l > 0.01 && A.st !== 'sleep') { const m = Math.min(l, 5) / l * k; A.vx += dx * m; A.vz += dz * m; if (A.k !== 'G') { A.vy = Math.max(A.vy, 2.4); A.gnd = false; A.kb = Date.now() + 260; } } }   // ノックバック
function mnAngry(b, sid) {   // なぐられた
  const A = b.mn, now = Date.now(); A.sid = sid; A.angry = now + 26000; if (A.k === 'r') { let n = 0; bots.forEach((o) => { if (o.mn && o.mn.k === 'r' && o.health > 0 && o.mn.angry > now) n++; }); bots.forEach((o) => { if (n < 3 && o.mn && o !== b && o.mn.k === 'r' && o.health > 0 && Math.hypot(o.x - b.x, o.z - b.z) < 20 && !(o.mn.angry > now)) { n++; o.mn.sid = sid; o.mn.angry = now + 22000; o.mn.cd = now + mnR(600, 2200); } }); }   // 近くの なかまも、2匹まで おこる
  if (A.k === 'G' && A.st === 'sleep') { A.st = 'wake'; A.t = now; const n = Math.max(1, MN.act); A.max = Math.min(7000, MN_KIND.G.hp + 900 * (n - 1)); b.health = Math.max(b.health, A.max - 200); mnTell('mnFx', { k: 'roar', i: b.id }); } if (A.k === 'g' && now > (A.bl || 0)) { A.bl = now + 6000; const a = Math.random() * 6.28, R = mnR(6, 10), x = b.x + Math.cos(a) * R, z = b.z + Math.sin(a) * R, y = MP.gh(x, z); if (!mnWall(x, z, y, false)) { mnTell('mnFx', { k: 'blink', i: b.id, x: round2(b.x), y: round2(b.y), z: round2(b.z), a: round2(x), b: round2(y + 0.95), c: round2(z) }); b.x = x; b.z = z; b.y = y + 0.95; A.vx = A.vz = 0; } }
}
const mnMove = (A, x, z, sp, k) => { const l = Math.hypot(x, z) || 1, s = Math.min(sp, l * 2.5); A.vx += (x / l * s - A.vx) * k; A.vz += (z / l * s - A.vz) * k; if (l > 0.3) A.yaw = Math.atan2(-x, -z); };
function mnBeam(b, now, dmg) {   // ねらった所へ光線（ためている間に動けば、よけられる）
  const A = b.mn, L = A.lock; if (!L) return; const ox = b.x, oy = b.y + 0.3, oz = b.z, d = [L[0] - ox, L[1] - oy, L[2] - oz], l = Math.hypot(d[0], d[1], d[2]) || 1, u = d.map((q) => q / l), R = 44; let end = R; for (let s = 1; s < R; s += 0.8) { const x = ox + u[0] * s, y = oy + u[1] * s, z = oz + u[2] * s; if (y < MP.gh(x, z) || MG.blk(Math.floor(x), Math.floor(y), Math.floor(z))) { end = s; break; } }
  for (const s in players) { const p = players[s]; if (!p.mnOn || !(p.health > 0) || p.invis) continue; const q = [p.x - ox, p.y - 0.6 - oy, p.z - oz], t = q[0] * u[0] + q[1] * u[1] + q[2] * u[2]; if (t < 0 || t > end + 0.5) continue; if (Math.hypot(q[0] - u[0] * t, (q[1] - u[1] * t) * 0.6, q[2] - u[2] * t) < 0.75) mnHurt(s, b, dmg, 2, false); }
  mnTell('mnFx', { k: 'beam', i: b.id, x: round2(ox + u[0] * end), y: round2(oy + u[1] * end), z: round2(oz + u[2] * end), g: A.k === 'g' ? 1 : 0 });
}
function mnRing(b, R, dmg) { const f = b.y - MN_KIND.G.h; mnTell('mnFx', { k: 'slam', x: round2(b.x), y: round2(f), z: round2(b.z), r: R }); setTimeout(() => { for (const s in players) { const p = players[s]; if (!p.mnOn || !(p.health > 0)) continue; const d = Math.hypot(p.x - b.x, p.z - b.z), h = p.y - 1.7 - MP.gh(p.x, p.z); if (d < R && h < 1.3) mnHurt(s, b, dmg * (1 - d / R * 0.5), 12, true); } }, 260); }
function mnBot(b, now, dt) {
  const A = b.mn, K = MN_KIND[A.k], k = 1 - Math.pow(0.004, dt), sl = now < (b.slowUntil || 0) ? 0.45 : 1; if (now < (b.stunnedUntil || 0) && A.k !== 'G') { A.vx *= 0.7; A.vz *= 0.7; if (A.k === 'd') { A.vy = Math.max(-5, A.vy - 9 * dt); b.y = Math.max(MP.gh(b.x, b.z) + 0.6, b.y + A.vy * dt); } else mnStep(b, dt, 9); A.st = 'stun'; A.px = b.x; A.pz = b.z; return; } if (A.st === 'stun') { A.st = 'go'; A.t = now; A.cd = now + 700; }
  if (now > A.look) { A.look = now + 350; if (A.k === 'r') { if (A.sid && !(A.angry > now)) A.sid = ''; } else if (A.k === 'G') { if (A.st !== 'sleep') A.sid = mnTarget(b, 60); } else A.sid = mnTarget(b, A.angry > now ? 52 : A.k === 'd' ? 32 : 28); }
  let p = A.sid ? players[A.sid] : null; if (p && (!p.mnOn || !(p.health > 0) || p.invis || Math.hypot(p.x - A.hx, p.z - A.hz) > (A.k === 'G' ? 48 : 62) || MP.inAir(p.x, p.y - 0.5, p.z))) { p = null; A.sid = ''; } const dx = p ? p.x - b.x : 0, dz = p ? p.z - b.z : 0, hd = Math.hypot(dx, dz), dy = p ? p.y - 0.8 - b.y : 0;
  if (A.k === 'd') {   // 探査機：うかんで、まわりながら光線
    const g = MP.gh(b.x, b.z); let tx, tz, ty = g + 4.6 + Math.sin(now / 900 + A.i) * 0.6; if (p) { A.a += dt * 0.55 * A.d; tx = p.x + Math.cos(A.a) * 13; tz = p.z + Math.sin(A.a) * 13; ty = Math.max(ty, p.y + 2.5); } else { A.a += dt * 0.28 * A.d; tx = A.hx + Math.cos(A.a) * 9; tz = A.hz + Math.sin(A.a) * 9; }
    const still = A.st === 'aim'; mnMove(A, tx - b.x, tz - b.z, (still ? 2 : p ? K.sp : 3.5) * sl, k); A.vy += (Math.max(-6, Math.min(6, (ty - b.y) * 1.6)) - A.vy) * k; const x = b.x + A.vx * dt, z = b.z + A.vz * dt; if (mnWall(x, z, b.y - 0.6, false)) { A.d *= -1; A.vx *= -0.4; A.vz *= -0.4; A.vy = 4; } else { b.x = x; b.z = z; } b.y = Math.max(g + 1.6, b.y + A.vy * dt); if (p) A.yaw = Math.atan2(-dx, -dz);
    if (A.st === 'aim') { if (!p) A.st = 'idle'; else if (now - A.t < 520) A.lock = [p.x, p.y - 0.6, p.z]; else if (now - A.t > 860) { mnBeam(b, now, 11); A.st = 'go'; A.cd = now + mnR(1700, 2800); } } else { A.st = p ? 'go' : 'idle'; if (p && now > A.cd && hd < 30 && mnLine(b.x, b.y, b.z, p.x, p.y - 0.4, p.z)) { A.st = 'aim'; A.t = now; mnTell('mnFx', { k: 'aim', i: b.id }); } } A.px = b.x; A.pz = b.z; return;
  }
  if (A.k === 'g') {   // 宇宙人：間合いをとって光線銃。なぐられると、ワープする
    if (A.st === 'aim') { A.vx *= 0.6; A.vz *= 0.6; if (p) A.yaw = Math.atan2(-dx, -dz); if (!p) A.st = 'idle'; else if (now - A.t < 420) A.lock = [p.x, p.y - 0.6, p.z]; else if (now - A.t > 700) { mnBeam(b, now, 14); A.st = 'go'; A.cd = now + mnR(1500, 2600); } }
    else if (p) { A.st = 'go'; const s = hd > 17 ? 1 : hd < 9 ? -1 : 0, l = hd || 1; if (now > A.next) { A.next = now + mnR(900, 2200); if (Math.random() < 0.5) A.d *= -1; } mnMove(A, (dx / l * s + -dz / l * A.d * 0.8) * 9, (dz / l * s + dx / l * A.d * 0.8) * 9, K.sp * sl, k); A.yaw = Math.atan2(-dx, -dz); if (now > A.cd && hd < 27 && mnLine(b.x, b.y + 0.3, b.z, p.x, p.y - 0.4, p.z)) { A.st = 'aim'; A.t = now; mnTell('mnFx', { k: 'aim', i: b.id }); } }
    else { if (now > A.next) { A.next = now + mnR(2500, 6000); A.tx = A.hx + mnR(-7, 7); A.tz = A.hz + mnR(-7, 7); } const x = A.tx - b.x, z = A.tz - b.z; A.st = Math.hypot(x, z) > 0.8 ? 'go' : 'idle'; if (A.st === 'go') mnMove(A, x, z, 2.2, k); else { A.vx *= 0.6; A.vz *= 0.6; } } mnStep(b, dt, 7); if (A.hit && A.gnd) { A.vy = 4.6; A.gnd = false; } A.px = b.x; A.pz = b.z; return;
  }
  if (A.k === 'r') {   // うさぎ：ぴょんぴょん はねる。なぐられた時だけ、きねで たたかう
    if (A.st === 'hit') { A.vx *= 0.6; A.vz *= 0.6; if (p) A.yaw = Math.atan2(-dx, -dz); if (now - A.t > 330 && !A.did) { A.did = 1; if (p && hd < 3.2 && Math.abs(dy) < 2.4) mnHurt(A.sid, b, 13, 9, true); mnTell('mnFx', { k: 'bonk', i: b.id }); } if (now - A.t > 620) { A.st = 'go'; A.cd = now + mnR(700, 1500); } mnStep(b, dt, 11); }
    else if (p) { A.st = 'go'; if (hd < 2.5 && Math.abs(dy) < 2.2 && now > A.cd) { A.st = 'hit'; A.t = now; A.did = 0; } else if (A.gnd) { const q = Math.max(0.01, hd), vy = A.hit ? 6.6 : hd > 6 ? 4.4 : 2.6, s = hd > 2 ? Math.min(K.sp * sl, (hd - 1.6) * 5.5 / vy) : hd < 1.1 ? -2.4 : 0; A.vx = dx / q * s; A.vz = dz / q * s; A.yaw = Math.atan2(-dx, -dz); A.vy = vy; A.gnd = false; } else if (hd < 1.5) { A.vx *= 0.7; A.vz *= 0.7; } mnStep(b, dt, 11); }
    else if (A.i < 2 && Math.hypot(b.x - MP.X - MP.P.village[0], b.z - MP.Z - MP.P.village[1]) < 3.4) { A.st = 'pound'; A.vx = A.vz = 0; A.yaw = Math.atan2(b.x - (MP.X + MP.P.village[0]), b.z - (MP.Z + MP.P.village[1])); mnStep(b, dt, 11); }   // もちつき
    else { if (now > A.next) { A.next = now + mnR(1800, 5200); if (A.i < 2) { const s = A.i ? 1 : -1; A.tx = MP.X + MP.P.village[0] + 2.1 * s; A.tz = MP.Z + MP.P.village[1]; } else { A.tx = A.hx + mnR(-6, 6); A.tz = A.hz + mnR(-6, 6); } } const x = A.tx - b.x, z = A.tz - b.z, l = Math.hypot(x, z); if (A.gnd) { if (l > 0.7) { A.st = 'go'; const s = Math.min(3.4, l * 1.6); A.vx = x / l * s; A.vz = z / l * s; A.yaw = Math.atan2(-x, -z); A.vy = A.hit ? 6.2 : 2.7; A.gnd = false; } else { A.st = 'idle'; A.vx = A.vz = 0; } } mnStep(b, dt, 11); } A.px = b.x; A.pz = b.z; return;
  }
  // ---- 巨人 ----
  const ph = b.health / A.max, fast = ph < 0.45 ? 0.72 : 1;
  if (A.st === 'sleep') { A.vx = A.vz = 0; for (const s in players) { const q = players[s]; if (q.mnOn && q.health > 0 && !q.invis && Math.hypot(q.x - b.x, q.z - b.z) < 17 && Math.abs(q.y - b.y) < 12) { mnAngry(b, s); mnSay('月の巨人が目をさました！'); break; } } mnStep(b, dt, 14); A.px = b.x; A.pz = b.z; return; }
  if (A.st === 'wake') { if (now - A.t > 2200) { A.st = 'go'; A.cd = now + 700; } mnStep(b, dt, 14); A.px = b.x; A.pz = b.z; return; }
  if (!p) { const x = A.hx - b.x, z = A.hz - b.z; if (Math.hypot(x, z) > 2) { A.st = 'go'; mnMove(A, x, z, K.sp, k); } else { A.st = 'idle'; A.vx *= 0.6; A.vz *= 0.6; if (now - (A.alone || (A.alone = now)) > 20000) { A.st = 'sleep'; A.alone = 0; b.health = A.max = K.hp; A.by = {}; } } mnStep(b, dt, 14); A.px = b.x; A.pz = b.z; return; } A.alone = 0;
  if (A.st === 'aim') { A.vx *= 0.5; A.vz *= 0.5; A.yaw = Math.atan2(-dx, -dz); if (now - A.t > 620 * fast) { A.st = 'air'; A.t = now; A.vy = 11; A.gnd = false; const T = 2 * 11 / 14; A.vx = dx / T * 0.85; A.vz = dz / T * 0.85; } mnStep(b, dt, 14); }   // ふみつけ：とび上がる → 着地で衝撃波（ジャンプでよける）
  else if (A.st === 'air') { if (mnStep(b, dt, 14) || now - A.t > 3500) { A.vx = A.vz = 0; mnRing(b, 13, 30); A.st = 'hit'; A.t = now; A.cd = now + 1700 * fast; } }
  else if (A.st === 'throw') { A.vx *= 0.5; A.vz *= 0.5; A.yaw = Math.atan2(-dx, -dz); if (!A.did && now - A.t > 700 * fast) { A.did = 1; const n = ph < 0.45 ? 3 : 1; for (let i = 0; i < n; i++) { const x = p.x + (i ? mnR(-7, 7) : 0), z = p.z + (i ? mnR(-7, 7) : 0), y = mnFloor(x, z, p.y), ms = 1500 + i * 260; mnTell('mnFx', { k: 'rock', i: b.id, x: round2(x), y: round2(y), z: round2(z), ms: ms }); setTimeout(() => { for (const s in players) { const q = players[s]; if (q.mnOn && q.health > 0 && Math.hypot(q.x - x, q.y - 1 - y, q.z - z) < 4.6) mnHurt(s, b, 30 * (1 - Math.hypot(q.x - x, q.z - z) / 9), 9, true, x, z); } }, ms); } } if (now - A.t > 1250 * fast) { A.st = 'go'; A.cd = now + 1200 * fast; } mnStep(b, dt, 14); }
  else if (A.st === 'roll') { if (now - A.t < 700) { A.vx *= 0.5; A.vz *= 0.5; A.yaw = Math.atan2(-dx, -dz); A.dir = [dx / (hd || 1), dz / (hd || 1)]; } else { A.vx = A.dir[0] * 17; A.vz = A.dir[1] * 17; for (const s in players) { const q = players[s]; if (q.mnOn && q.health > 0 && Math.hypot(q.x - b.x, q.z - b.z) < 3 && Math.abs(q.y - b.y) < 3) mnHurt(s, b, 28, 14, true); } if (Math.hypot(b.x - A.hx, b.z - A.hz) > 30 && (b.x - A.hx) * A.dir[0] + (b.z - A.hz) * A.dir[1] > 0) A.t = 0; } mnStep(b, dt, 14); if (now - A.t > 2100 || (A.hit && now - A.t > 760)) { if (A.hit) mnTell('mnFx', { k: 'slam', x: round2(b.x), y: round2(b.y - K.h), z: round2(b.z), r: 6 }); A.st = 'hit'; A.t = now; A.vx = A.vz = 0; A.cd = now + (A.hit ? 2600 : 1500) * fast; } }
  else { if (A.st === 'hit' && now - A.t < 700) { A.vx *= 0.5; A.vz *= 0.5; } else { A.st = 'go'; mnMove(A, dx, dz, hd > 4 ? K.sp * sl : 0.5, k); } if (now > A.cd && A.gnd) { const r = Math.random(); A.did = 0; A.t = now; A.st = hd > 20 ? (r < 0.65 ? 'throw' : 'roll') : hd < 11 ? (r < 0.6 ? 'aim' : r < 0.8 ? 'throw' : 'roll') : (r < 0.35 ? 'aim' : r < 0.7 ? 'throw' : 'roll'); mnTell('mnFx', { k: 'act', i: b.id, a: A.st }); } mnStep(b, dt, 14); }
  A.px = b.x; A.pz = b.z;
}
// ---------- くり返し ----------
let mnLast = Date.now(), mnSlow = 0, mnBt = 0;
if (MN_ON) setInterval(() => {
  const now = Date.now(), dt = Math.min(0.2, Math.max(0.03, (now - mnLast) / 1000)); mnLast = now;
  if (now - mnSlow > 450) {
    mnSlow = now; let n = 0; for (const s in players) { const p = players[s], lt = p.lookSid ? players[p.lookSid] : null; const on = mnHere(p); if (on) n++; p.mnOn = on || (!!lt && mnHere(lt)); } if (n !== MN.act) { MN.act = n; MN.info = true; } if (n && !bots.some((b) => b.mn)) MP.bot.forEach((q, i) => mnBotNew(i));
    if (MN.resync) mnResync(); if (MN.dirty) mnAirCalc(now); mnAirTick(now); if (MN.dirty) mnAirCalc(now);
    ['e', 'm'].forEach((at) => { const q = MN.rk[at]; if (q.st === 'count') { const r = q.r.filter((s) => players[s] && players[s].health > 0); if (r.length !== q.r.length) { q.r = r; MN.info = true; } if (!q.r.length) { q.st = 'idle'; MN.info = true; } else if (now >= q.t) { q.st = 'fly'; q.t = now + 14000; io.to(GAME_ROOM).emit('mnFx', { k: 'go', at: at, r: q.r }); MN.info = true; } } else if (q.st === 'fly' && now >= q.t) { q.st = 'idle'; q.r = []; MN.info = true; } });
    const key = MN.node.map((t) => t > now ? 0 : 1).join('') + MN.ch.map((t) => t > now ? 0 : 1).join(''); if (key !== MN.last) { MN.last = key; MN.info = true; } if (MN.info || now - MN.infoAt > 60000) { MN.info = false; MN.infoAt = now; if (Object.keys(players).length) mnInfo(); }
  }
  if (!MN.act) return; const L = []; for (const b of bots) { if (!b.mn || !(b.health > 0)) continue; try { mnBot(b, now, dt); } catch (e) { if (!MN.err) { MN.err = 1; console.error('[🌙 Bot]', e && e.stack); } } const A = b.mn; if (!Number.isFinite(b.x + b.y + b.z)) { b.x = A.hx; b.y = A.hy + 1; b.z = A.hz; A.vx = A.vy = A.vz = 0; } L.push([b.id, round2(b.x), round2(b.y), round2(b.z), round2(A.yaw), MN_ST.indexOf(A.st), Math.max(1, Math.round(b.health / A.max * 100))]); } if (now - mnBt > 95) { mnBt = now; mnTell('mnB', L); }
}, 100);
if (MN_ON) setInterval(() => { mnFlush().catch(() => {}); }, 60000);
// ---------- 使う ----------
function mnUse(socket, d) {
  const sid = socket.id, p = players[sid]; if (!MN_ON || !p || !d || typeof d !== 'object') return; const now = Date.now(), k = String(d.k || ''), no = (t) => socket.emit('mnFx', { k: 'no', t: t, f: k }); if (!fxRate(p, 'mnUse', 6, 14)) return;
  if (k === 'info') { mnInfo(sid); return; } if (k === 'suit') { p.sp = num(d.v, 0, 7, 0) | 0; return; } if (!(p.health > 0)) return;
  if (k === 'board') {
    const at = d.at === 'm' ? 'm' : 'e', q = MN.rk[at], c = at === 'e' ? MP.site : [MP.X + MP.P.pad[0], MP.Z + MP.P.pad[1]]; if (q.r.indexOf(sid) >= 0) return; if (Math.hypot(p.x - c[0], p.z - c[1]) > 15 || (at === 'm') !== mnHere(p)) return no('ロケットの近くで乗ってください'); if (cbTime(p) > 0) return no('戦闘中は、ロケットに乗れません（あと' + Math.ceil(cbTime(p) / 1000) + '秒）'); if (duelActive(sid)) return no('決闘中は乗れません'); if (q.st === 'fly') return no('ロケットは飛んでいます。もどるまで、少し待ってください'); if (q.r.length >= 12) return no('満員です');
    q.r.push(sid); if (q.st === 'idle') { q.st = 'count'; q.t = now + 8000; } MN.info = true; mnSlow = 0; return;
  }
  if (k === 'leave') { ['e', 'm'].forEach((at) => { const q = MN.rk[at], i = q.r.indexOf(sid); if (i >= 0 && q.st === 'count') { q.r.splice(i, 1); MN.info = true; } }); return; }
  if (k === 'back') { if (!mnHere(p)) return no('月にいる時に使えます'); if (cbTime(p) > 0) return no('戦闘中は、もどれません（あと' + Math.ceil(cbTime(p) / 1000) + '秒）'); socket.emit('mnFx', { k: 'back' }); return; }
  if (!mnHere(p)) return;
  if (k === 'node') {   // 鉱石をほる
    const i = d.i | 0, q = MP.node[i]; if (!q || MN.node[i] > now || Math.hypot(p.x - q[1], p.y - 1 - q[2], p.z - q[3]) > 8) return; if (now - (p.mnNd || 0) < 500) return; p.mnNd = now; MN.node[i] = now + MN_NODE_MS + mnR(0, 120000); mnTell('mnFx', { k: 'node', i: i, s: sid }); mnSlow = 0;
    const T = { i: ['mn_iron', 1, 3], s: ['mn_shard', 2, 5], m: ['mn_gem', 1, 2], h: ['mn_he3', 1, 2], c: ['mn_ice', 2, 4] }[q[0]], L = [mnIt(T[0], mnI(T[1], T[2]))]; if (q[0] !== 's' && Math.random() < 0.3) L.push(mnIt('mn_shard', 1)); mnGive(sid, L); return;
  }
  if (k === 'chest') {
    const i = d.i | 0, q = MP.ch[i]; if (!q || MN.ch[i] > now || Math.hypot(p.x - q[0], p.y - 1 - q[1], p.z - q[2]) > 6 || now - (p.mnCh || 0) < 800) return; p.mnCh = now; MN.ch[i] = now + MN_CHEST_MS + mnR(0, 5 * 60000); mnTell('mnFx', { k: 'chest', i: i, s: sid }); mnSlow = 0; const good = i === 2 || i === 4 || i === 6, L = [mnIt('mn_shard', good ? mnI(5, 9) : mnI(2, 5)), mnIt(mnPick([['mn_tank', 4], ['mn_mochi', 4], ['mn_iron', 4], ['mn_he3', 2], ['mn_gem', good ? 4 : 1.5], ['medkit', 3]]), mnI(1, 2))];
    if (Math.random() < (good ? 0.3 : 0.08)) L.push(mnWp(mnPick(MN_GUNS))); if (Math.random() < (good ? 0.12 : 0.04)) L.push(mnIt(mnPick([['mn_suit', 3], ['mn_jet', 1]]), 1)); fxDropsAt(L, q[0], q[1] + 0.9, q[2], 'crate', '', good); return;
  }
  if (k === 'flag') { const w = mnFlag(p, sid, d); if (w) return no(w); socket.emit('mnFx', { k: 'flagok' }); }
}
async function mnCmd(socket, d, owner) {
  const p = players[socket.id]; if (!MN_ON || !p || !fxRate(p, 'mnCmd', 0.5, 3)) return; if (!(await owner())) { socket.emit('mnFx', { k: 'no', t: 'このコマンドは Owner だけが使えます' }); return; } const op = String((d && d.op) || '');
  if (op === 'go') socket.emit('mnFx', { k: 'warp' }); else if (op === 'boss') { const b = MN.boss; if (b && !(b.health > 0)) { b.health = b.mn.max; b.x = b.mn.hx; b.z = b.mn.hz; b.mn.st = 'sleep'; } socket.emit('mnFx', { k: 'no', t: '月の巨人を出しました' }); }
  else if (op === 'clear') { const ks = []; fxBlocks.forEach((b, k) => { if (MP.cell(b.x, b.y, b.z)) ks.push(k); }); ks.forEach((k) => fxBlockRemoveKey(k)); if (ks.length) io.emit('fxBlockRemove', { keys: ks, fx: false }); MN.fl = []; MN.flDirty = true; MN.info = true; socket.emit('mnFx', { k: 'no', t: '月のブロック ' + ks.length + '個と、旗を消しました' }); }
}
// ==========================================
// 🏷️ ★ver.79：ショップチェスト（main.js の fx110・GAS の gas_shop.gs が必要）
//   ・チェストに1種類だけ入れて、つるはしを持ってしゃがみながら「使う」→ 1個のねだんと、KP か CP かを決める → だれでも買える
//   ・お金は GAS がシートの上で動かす（買う人から引いて、売り手に足す）。売り手がいない時でも、ちゃんと増える
//   ・1回の買い物に番号を付けるので、通信が切れて送り直しても、二重に払うことはない
//   ・品物は先にチェストから取りおき → 払えたら わたす／だめなら もどす。買った人が落ちていたら、次に入った時にわたす
//   ・土地の外に置いたショップチェストは、ふつうのチェストと同じで、だれでもこわせる（中身はその場に落ちる）
// ==========================================
const SHOPS = new Map();   // チェストのキー → { ok 持ち主のID, on 名前, k, id 売り物, price 1個のねだん, cur 'kp'|'cp', at, n 売れた数 }
const SHS = { mail: new Map(), log: new Map(), dirty: false, t: null, busy: new Set(), ready: false };   // mail：あとでわたす物 log：いない間に売れた物（どちらも 持ち主のID → 配列）
const SH_MAX = { kp: 100000000, cp: 1000000 }, SH_PER = 40, SH_BUY = 999;
const shMe = (p, sid) => landKey(p) || String(sid);
const shStock = (key) => { const x = fxBoxes.get(key); return x ? x.items.reduce((a, it) => a + (it.n | 0), 0) : 0; };
const shMask = (id) => bgMask(id).replace(/^(fx87_(?:lk|ky))\d{6}$/, '$1000000');   // かぎの番号は、買うまで見せない
const shPub = (key, s) => [key, s.k, shMask(s.id), s.price, s.cur, shStock(key), s.on];
function shKind(key) {   // チェストの中身が1種類だけか → { k, id, n } か、理由の文字
  const x = fxBoxes.get(key), a = x && x.items[0]; if (!a) return 'チェストが空です。売る物を1種類だけ入れてください';
  return x.items.every((it) => it.k === a.k && it.id === a.id) ? { k: a.k, id: a.id, n: shStock(key) } : 'ショップにできるのは、1種類だけ入っているチェストです（いま ' + new Set(x.items.map((it) => it.k + it.id)).size + '種類）';
}
function shTell(key) { const s = SHOPS.get(key); if (s) io.to(GAME_ROOM).emit('fxShop', { op: 'set', s: shPub(key, s) }); }
const shSoonT = new Map(); function shSoon(key) { if (shSoonT.has(key)) return; shSoonT.set(key, setTimeout(() => { shSoonT.delete(key); shTell(key); }, 250)); }   // 在庫の数の知らせ（まとめて）
function shGone(key) { if (!SHOPS.delete(key)) return; io.to(GAME_ROOM).emit('fxShop', { op: 'del', key: key }); shSave(); }
function shMay(p, sid, b) { const L = landAt(b.x + 0.5, b.z + 0.5), me = shMe(p, sid); if (L && !landMay(L, p, 'build', b.x, b.y, b.z)) return false; return String(b.owner || '').trim().toLowerCase() === me || (!!L && (landRole(L, p) === 2 || roomRole(roomAt(L, b.x, b.y, b.z), p) === 2)); }   // ショップにできる人：置いた人・土地の持ち主・部屋の管理者（★ver.80）
function shSave() { if (!IS_MAIN) return; SHS.dirty = true; if (!SHS.t) SHS.t = setTimeout(() => { SHS.t = null; shFlush().catch(() => {}); }, 8000); }
function shDump() {
  const s = []; SHOPS.forEach((v, key) => { const q = fxParseKey(key); if (q && (landAt(q[0] + 0.5, q[2] + 0.5) || (typeof mnCell === 'function' && mnCell(q[0], q[1], q[2])))) s.push([key, v.ok, v.on, v.k, v.id, v.price, v.cur, v.at, v.n | 0]); });
  return JSON.stringify({ v: 1, s: s, m: Array.from(SHS.mail.entries()), l: Array.from(SHS.log.entries()).slice(-400) });
}
async function shFlush() {
  if (!SHS.dirty || !IS_MAIN) return true; if (!SAVE.ready) { if (!SHS.t) SHS.t = setTimeout(() => { SHS.t = null; shFlush().catch(() => {}); }, 30000); return false; }
  SHS.dirty = false; const ok = await srvSet('shops', shDump()).catch(() => false); if (!ok) { SHS.dirty = true; if (!SHS.t) SHS.t = setTimeout(() => { SHS.t = null; shFlush().catch(() => {}); }, 60000); } return ok;
}
function shRestore(json) {
  let d = null; try { d = JSON.parse(json || '{}'); } catch (e) { d = {}; } d = d || {}; let n = 0; uidScan(json);
  (Array.isArray(d.s) ? d.s : []).forEach((e) => {
    if (!Array.isArray(e) || SHOPS.has(String(e[0]))) return; const key = String(e[0]), b = fxBlocks.get(key), price = Math.floor(Number(e[5])), cur = e[6] === 'cp' ? 'cp' : 'kp'; if (!b || b.kind !== BOX_KIND || !(price >= 1 && price <= SH_MAX[cur])) return;
    SHOPS.set(key, { ok: String(e[1] || ''), on: String(e[2] || '？').slice(0, 24), k: String(e[3]), id: String(e[4]), price: price, cur: cur, at: Number(e[7]) || Date.now(), n: e[8] | 0 }); n++;
  });
  const cp = (src, dst, max) => (Array.isArray(src) ? src : []).forEach((e) => { if (Array.isArray(e) && Array.isArray(e[1]) && e[1].length) dst.set(String(e[0]), (dst.get(String(e[0])) || []).concat(e[1]).slice(-max)); }); cp(d.m, SHS.mail, 60); cp(d.l, SHS.log, 40);
  SHS.ready = true; if (n) io.to(GAME_ROOM).emit('fxShop', { op: 'list', list: shList() }); Object.keys(players).forEach((s) => shHello(s)); return n;
}
function shList() { const o = []; SHOPS.forEach((s, key) => { if (!fxBlocks.has(key)) { SHOPS.delete(key); return; } o.push(shPub(key, s)); }); return o; }
function shHello(sid) {   // 入った人へ：あずかっている品物・いない間に売れた物
  const p = players[sid]; if (!p || !IS_MAIN) return; const me = shMe(p, sid), M = SHS.mail.get(me), L = SHS.log.get(me);
  if (M && M.length) { SHS.mail.delete(me); shHand(sid, p, M); io.to(sid).emit('fxShop', { op: 'mail', items: M }); shSave(); } if (L && L.length) { SHS.log.delete(me); io.to(sid).emit('fxShop', { op: 'news', list: L }); shSave(); }
}
function shHand(sid, p, items) { items.forEach((it) => { if (BG_RE.test(it.id)) bgOwn(it.id, p, sid); if (it.k === 'w' && it.wl) { msLend(p, it.id, it.wl); p.wlAt = 0; } }); }   // 品物が、その人の物になる
function shTake(x, n) {   // チェストから n 個取りおく
  const out = []; for (let i = x.items.length - 1; i >= 0 && n > 0; i--) { const it = x.items[i], m = Math.min(n, it.n | 0); n -= m; out.push(Object.assign({}, it, { n: m })); it.n -= m; if (it.n <= 0) x.items.splice(i, 1); }
  const same = {}; return out.filter((it) => { if (it.k !== 'i') return true; if (same[it.id]) { same[it.id].n += it.n; return false; } same[it.id] = it; return true; });
}
function shBack(key, s, items) {   // 払えなかった：チェストへもどす（こわれていたら、売り手にあずける）
  const x = fxBoxes.get(key), b = fxBlocks.get(key); if (x && b && b.kind === BOX_KIND) { items.forEach((it) => { const q = it.k === 'i' && x.items.find((o) => o.k === 'i' && o.id === it.id && o.n + it.n <= 999); if (q) q.n += it.n; else x.items.push(it); }); boxTell(key, x); shTell(key); }
  else { SHS.mail.set(s.ok, (SHS.mail.get(s.ok) || []).concat(items).slice(-60)); const sid = Object.keys(players).find((q) => shMe(players[q], q) === s.ok); if (sid) shHello(sid); shSave(); }
}
async function shPay(q) {   // GAS で払う → { ok, why, … }。返事が来ない時は、払えたかどうかを確かめて、まだなら その番号を取り消す
  const wait = (ms) => new Promise((r) => setTimeout(r, ms)), post = (o) => fxGasPost(Object.assign({ action: 'fpsShopBuy', secret: TRADE_SECRET }, q, o || {}), 22000).catch(() => null);
  for (let i = 0; i < 4; i++) { if (i) await wait(900 * i); const j = await post(); if (j && j.status !== 'busy') return j.status === 'success' && j.done ? Object.assign({ ok: true }, j) : { ok: false, why: String(j.msg || j.message || '払えませんでした（GAS に gas_shop.gs を貼ってください）').slice(0, 90), kp: j.bkp, cp: j.bcp }; }
  for (let i = 0; i < 8; i++) { await wait(4000 * (i + 1)); const j = await post({ check: 1 }); if (j && j.status === 'success') return j.done ? Object.assign({ ok: true, late: 1 }, j) : { ok: false, why: 'KP のサーバー（GAS）が混んでいて、買えませんでした（お金は減っていません）' }; }
  console.warn('[🏷️ ショップ] 返事が来ないまま：' + q.tx); return { ok: false, why: 'KP のサーバー（GAS）から返事がありません。もしお金が減っていたら、Owner に番号 ' + q.tx.slice(0, 8) + ' を伝えてください' };
}
async function shBuy(socket, p, key, s, d, res) {
  const sid = socket.id, me = shMe(p, sid), n = Math.floor(Number(d.n)), x = fxBoxes.get(key); if (!GAS_URL) return res({ ok: false, why: 'GAS につながっていないので、買い物ができません' });
  if (!landKey(p)) return res({ ok: false, why: 'KP に登録した人だけが買えます' }); if (s.ok === me) return res({ ok: false, why: '自分のお店です' }); if (!(n >= 1 && n <= SH_BUY)) return res({ ok: false, why: '個数が正しくありません' });
  if (Math.floor(Number(d.price)) !== s.price || d.cur !== s.cur) return res({ ok: false, why: 'ねだんが変わりました。もう一度確かめてください', again: 1 }); if (shStock(key) < n) return res({ ok: false, why: shStock(key) ? '在庫が足りません（のこり ' + shStock(key) + '個）' : '売り切れです', again: 1 });
  if (SHS.busy.has(me)) return res({ ok: false, why: '前の買い物の返事を待っています' }); SHS.busy.add(me);
  const it = { k: s.k, id: s.id }, cost = s.price * n, items = shTake(x, n), by = String(p.name || 'プレイヤー').slice(0, 24), own = s.ok, cur = s.cur; boxTell(key, x); shTell(key);
  let r; try { r = await shPay({ tx: crypto.randomBytes(12).toString('hex'), uid: p.id, sid: own, cur: cur, amount: cost, n: n, item: String(d.nm || s.id).slice(0, 40) }); } catch (e) { r = { ok: false, why: '買えませんでした' }; } finally { SHS.busy.delete(me); }
  const here = players[sid] === p;
  if (!r.ok) { shBack(key, s, items); if (here) res({ ok: false, why: r.why, kp: r.kp, cp: r.cp, again: 1 }); return; }
  s.n = (s.n | 0) + n; if (here) { shHand(sid, p, items); res({ ok: true, items: items, n: n, cost: cost, cur: cur, kp: r.bkp, cp: r.bcp, key: key }); } else SHS.mail.set(me, (SHS.mail.get(me) || []).concat(items).slice(-60));
  const os = Object.keys(players).find((q) => shMe(players[q], q) === own), e = { k: it.k, id: shMask(it.id), n: n, a: cost, cur: cur, by: by, at: Date.now(), left: shStock(key) };
  if (os) io.to(os).emit('fxShop', Object.assign({ op: 'sold', kp: r.skp, cp: r.scp }, e)); else { const L = SHS.log.get(own) || [], q = L.find((o) => o.id === e.id && o.cur === cur); if (q) { q.n += n; q.a += cost; q.at = e.at; q.left = e.left; q.by = by; } else L.push(e); SHS.log.set(own, L.slice(-40)); }
  shSave(); if (SHOPS.has(key)) shTell(key);
}
function shOn(socket, d) {
  const sid = socket.id, p = players[sid]; if (!p || !d || typeof d !== 'object') return; const op = String(d.op || ''), res = (o) => socket.emit('fxShop', Object.assign({ op: 'res', f: op }, o)), no = (why) => res({ ok: false, why: why });
  if (op === 'hello') { if (!fxRate(p, 'shHello', 0.3, 4)) return; socket.emit('fxShop', { op: 'list', list: shList() }); shHello(sid); return; }
  if (!IS_MAIN) return no('ショップは、メインのワールドで使えます'); if (!fxRate(p, 'shop', 4, 8)) return no('少しゆっくり おしてください'); const c = fxCell(d); if (!c) return;
  const key = fxKeyOf(c[0], c[1], c[2]), b = fxBlocks.get(key); if (!b || b.kind !== BOX_KIND) { shGone(key); return no('チェストがありません'); } if (!(p.health > 0) || p.y >= NETHER_Y || !fxNear(p, c[0] + 0.5, c[1] + 0.5, c[2] + 0.5, BOX_REACH)) return no('遠すぎます。近づいてください');
  const s = SHOPS.get(key), me = shMe(p, sid), mine = !!s && s.ok === me, may = mine || (!s && shMay(p, sid, b)) || (!!s && !!landAt(b.x + 0.5, b.z + 0.5) && landRole(landAt(b.x + 0.5, b.z + 0.5), p) === 2);
  if (op === 'view') { const it = s ? null : shKind(key); return res({ ok: true, key: key, s: s ? shPub(key, s) : null, mine: mine, may: may, it: it && typeof it === 'object' ? { k: it.k, id: shMask(it.id), n: it.n } : null, why: typeof it === 'string' ? it : '', sold: mine ? s.n | 0 : 0 }); }
  if (op === 'buy') { if (!s) return no('このチェストは、もうお店ではありません'); shBuy(socket, p, key, s, d, res).catch((e) => { console.error('[🏷️ ショップ]', e && e.message); no('買えませんでした'); }); return; }
  if (!may) return no(s ? s.on + ' さんのお店です' : 'ショップにできるのは、このチェストを置いた人か、土地の持ち主だけです');
  if (op === 'off') { if (!s) return; shGone(key); return res({ ok: true, off: 1, key: key }); }
  if (op === 'set') {
    if (!landKey(p)) return no('KP に登録した人だけが、お店を出せます'); const cur = d.cur === 'cp' ? 'cp' : 'kp', price = Math.floor(Number(d.price)); if (!(price >= 1 && price <= SH_MAX[cur])) return no('ねだんは 1〜' + SH_MAX[cur].toLocaleString('en-US') + ' ' + cur.toUpperCase() + ' にしてください');
    if (s && !mine) return no(s.on + ' さんのお店です'); let it = shKind(key); if (typeof it === 'string') { if (s && !shStock(key)) it = { k: s.k, id: s.id }; else return no(it); }
    if (!s) { let n = 0; SHOPS.forEach((q) => { if (q.ok === me) n++; }); if (n >= SH_PER) return no('お店は1人 ' + SH_PER + 'こまでです'); }
    SHOPS.set(key, { ok: me, on: String(p.name || 'プレイヤー').slice(0, 24), k: it.k, id: it.id, price: price, cur: cur, at: Date.now(), n: s ? s.n | 0 : 0 }); shTell(key); shSave(); const x = fxBoxes.get(key); if (x) x.view.forEach((v) => { if (v !== sid) { x.view.delete(v); io.to(v).emit('fxBoxNo', { key: key, why: 'このチェストは、お店になりました', back: null }); } }); return res({ ok: true, set: 1, key: key });
  }
}

// ---------- ★線路とトロッコ（クライアントの fxrail と組み合わせて使います） ----------
const FXR_MAX_RAILS = 3000, FXR_MAX_RAILS_PER = 400, FXR_MAX_CARTS = 30, FXR_MAX_CARTS_PER = 3;
const fxRails = new Map();        // 'x,y,z' → { x, y, z, ax, owner }
const fxRailOwned = {};           // 持ち主ID → いま置いている線路の数
const fxCarts = new Map();        // id → { id, x, y, z, dx, dz, sp, rider, owner }
let fxCartSeq = 0;
function fxCartInfo(c) { return { id: c.id, x: c.x, y: c.y, z: c.z, dx: c.dx, dz: c.dz, sp: c.sp, rider: c.rider }; }
function fxrSnapshot() {
  const list = [], carts = [];
  fxRails.forEach((r) => { list.push([r.x, r.y, r.z, r.ax]); });
  fxCarts.forEach((c) => { carts.push(fxCartInfo(c)); });
  return { v: 2, list: list, carts: carts };
}
function fxrResetAll() { fxRails.clear(); fxCarts.clear(); for (const k of Object.keys(fxRailOwned)) delete fxRailOwned[k]; }
function fxrSupported(x, y, z) {   // 線路の下が、地面かブロックか（掘って空気になった所は×）
  const by = y - 1;
  if (by >= 0) return fxBlocks.has(fxKeyOf(x, by, z));
  return !(DIG_ON && digAirAt(x, by, z));
}
function fxrCartCell(x, y, z) {   // トロッコがいる線路の升目のキー（線路の上でなければ null）
  const cx = Math.floor(x), cz = Math.floor(z), y0 = Math.floor(y + 1e-4);
  const k0 = fxKeyOf(cx, y0, cz); if (fxRails.has(k0)) return k0;
  const k1 = fxKeyOf(cx, y0 - 1, cz); if (fxRails.has(k1)) return k1;
  return null;
}
function fxrCartsAt(key) { const out = []; fxCarts.forEach((c) => { if (!c.rider && fxrCartCell(c.x, c.y, c.z) === key) out.push(c); }); return out; }
function fxrCartKill(c) { fxCarts.delete(c.id); io.to(GAME_ROOM).emit('fxrCartGone', { id: c.id }); }
function fxrDropRail(key, killed) {   // 線路を1本消す（持ち主の数も減らす）。上にいた空きのトロッコも消える（killed に入れて返す）。消せたら true
  const r = fxRails.get(key); if (!r) return false;
  const on = fxrCartsAt(key);   // 線路があるうちに調べる
  fxRails.delete(key);
  const n = (fxRailOwned[r.owner] || 1) - 1; if (n > 0) fxRailOwned[r.owner] = n; else delete fxRailOwned[r.owner];
  io.to(GAME_ROOM).emit('fxrRemove', { key: key });
  on.forEach((c) => { fxrCartKill(c); if (killed) killed.push(c); });
  return true;
}
function fxrFreeRider(sid) {   // この人が乗っているトロッコを空きにする。線路の外に出ていたら片づけて、片づけた台数を返す
  let lost = 0;
  fxCarts.forEach((c) => {
    if (c.rider !== sid) return;
    c.rider = null; c.sp = 0;
    if (!fxrCartCell(c.x, c.y, c.z)) { fxrCartKill(c); lost++; return; }
    io.to(GAME_ROOM).emit('fxrCartRider', { id: c.id, rider: null });
  });
  return lost;
}

// ---------- ★ver.19：プレイヤー同士のトレード（/trade）＋ BAN杖で Bot をBAN ----------
// 流れ：申請(invite) → 承認で画面が開く(open) → 両方が承認すると5秒のカウントダウン → 差し出す物を両方の手元から外す(locking)
//       → KP があれば GAS で一度に入れ替える(paying) → 双方に受け取りを知らせる(done)。どこかで失敗したら、外した物は元に戻します

const TRD_INVITE_MS = 60000, TRD_COUNTDOWN_MS = 5000, TRD_LOCK_TIMEOUT_MS = 8000, TRD_MAX_ITEMS = 16, TRD_KP_MAX = 1000000000;
const trades = new Map();    // 取引の番号 → 取引
const tradeOf = new Map();   // socket.id → 取引の番号（1人につき同時に1つだけ）
let trdSeq = 0;
function trdCleanItem(e) {
  if (!e || typeof e !== 'object') return null;
  const k = e.k; if (k !== 'w' && k !== 'i' && k !== 'a') return null;
  const id = String(e.id || ''); if (!/^[A-Za-z0-9_\-]{1,64}$/.test(id) || id === 'banrod' || !uidOk(id)) return null;
  const at = String(e.at || '');
  return { k: k, id: id, n: k === 'i' ? Math.max(1, Math.min(9999, Math.floor(Number(e.n)) || 1)) : 1, am: k === 'w' ? Math.max(0, Math.min(99999, Math.floor(Number(e.am)) || 0)) : 0, at: (k === 'w' && /^[A-Za-z0-9_\-]{1,40}$/.test(at)) ? at : '' };
}
function trdCleanOffer(items, kp) {
  const out = [], seen = {};
  (Array.isArray(items) ? items : []).forEach((x) => { const c = trdCleanItem(x); if (!c || out.length >= TRD_MAX_ITEMS) return; const key = c.k + ':' + c.id; if (seen[key]) return; seen[key] = 1; out.push(c); });
  return { items: out, kp: Math.max(0, Math.min(TRD_KP_MAX, Math.floor(Number(kp)) || 0)) };
}
function trdOther(tr, sid) { return sid === tr.a ? tr.b : tr.a; }
function trdName(sid) { return players[sid] ? players[sid].name : '相手'; }
const bgOffer = (o) => ({ kp: o.kp, items: o.items.map((it) => (BG_RE.test(it.id) ? Object.assign({}, it, { id: bgMask(it.id), bn: (BG.m.get(it.id) || { it: [] }).it.length }) : it)) });   // ★ver.77：相手には、番号を見せない（中身の数だけ）
function trdView(tr, sid) {
  const o = trdOther(tr, sid);
  return { tid: tr.id, mine: tr.offer[sid], theirs: bgOffer(tr.offer[o]), okMe: !!tr.ok[sid], okPeer: !!tr.ok[o], cdMs: tr.cdAt ? Math.max(0, tr.cdAt - Date.now()) : 0 };
}
function trdPush(tr) { [tr.a, tr.b].forEach((sid) => { io.to(sid).emit('trdUpdate', trdView(tr, sid)); }); }
function trdClear(tr) { clearTimeout(tr.cdTimer); clearTimeout(tr.lockTimer); clearTimeout(tr.inviteTimer); tr.cdTimer = tr.lockTimer = tr.inviteTimer = null; tr.cdAt = 0; }
function trdDrop(tr) { trdClear(tr); tr.dead = true; trades.delete(tr.id); if (tradeOf.get(tr.a) === tr.id) tradeOf.delete(tr.a); if (tradeOf.get(tr.b) === tr.id) tradeOf.delete(tr.b); }
function trdEnd(tr, msgFor) {   // 取引を終わらせる。msgFor = { sid: 'その人に出す文章' }。差し出す物を外していた人には、元に戻す知らせも送る
  if (tr.dead) return;
  const locked = (tr.phase === 'locking' || tr.phase === 'paying') ? tr.lockedOk : {};
  trdDrop(tr);
  [tr.a, tr.b].forEach((sid) => {
    if (locked[sid] === true) io.to(sid).emit('trdRollback', { tid: tr.id });
    io.to(sid).emit('trdEnd', { tid: tr.id, msg: (msgFor && msgFor[sid]) || '' });
  });
}
function trdStartCountdown(tr) {
  trdClear(tr);
  tr.cdAt = Date.now() + TRD_COUNTDOWN_MS;
  tr.cdTimer = setTimeout(() => { tr.cdTimer = null; if (!tr.dead && tr.phase === 'open' && tr.ok[tr.a] && tr.ok[tr.b]) trdStartLock(tr); }, TRD_COUNTDOWN_MS);
}
function trdStartLock(tr) {
  tr.phase = 'locking'; tr.cdAt = 0; tr.lockedOk = {};
  [tr.a, tr.b].forEach((sid) => { io.to(sid).emit('trdLock', { tid: tr.id, give: tr.offer[sid].items, get: bgOffer(tr.offer[trdOther(tr, sid)]).items }); });
  tr.lockTimer = setTimeout(() => { tr.lockTimer = null; const m = 'トレードの準備に時間がかかりすぎたので、取りやめました'; trdEnd(tr, { [tr.a]: m, [tr.b]: m }); }, TRD_LOCK_TIMEOUT_MS);
}
async function trdFinish(tr) {
  tr.phase = 'paying'; clearTimeout(tr.lockTimer); tr.lockTimer = null;
  const a = tr.a, b = tr.b, oa = tr.offer[a], ob = tr.offer[b];
  let pa = null, pb = null;
  if (oa.kp > 0 || ob.kp > 0) {
    const A = players[a], B = players[b];
    const fail = (m) => trdEnd(tr, { [a]: m, [b]: m });
    if (!TRADE_SECRET) { fail('このサーバーは、KP のトレードにまだ対応していません（TRADE_SECRET が未設定です）'); return; }
    if (!A || !B || !A.id || !B.id) { fail('相手がいなくなったので、取りやめました'); return; }
    const j = await fxGasPost({ action: 'fpsTradeKp', secret: TRADE_SECRET, aId: A.id, bId: B.id, aGive: oa.kp, bGive: ob.kp });
    if (!j || j.status !== 'success') { fail('KP の受け渡しに失敗したので、取りやめました：' + ((j && j.msg) || 'GAS につながりません')); return; }
    pa = Number(j.aPoint); pb = Number(j.bPoint);
  }
  if (tr.dead) return;
  trdDrop(tr); [[a, b, ob.items], [b, a, oa.items]].forEach((q) => (q[2] || []).forEach((it) => { if (!BG_RE.test(it.id)) return; it.n = 1; it.id = bgFix(it.id, players[q[1]], q[1]); if (players[q[0]]) bgOwn(it.id, players[q[0]], q[0]); }));   // ★ver.77：中身ごと、相手の物になる
  [[a, b, ob.items], [b, a, oa.items]].forEach((q) => (q[2] || []).forEach((it) => { if (it.k === 'w') { msLend(players[q[0]], it.id, msStageOf(players[q[1]], it.id)); if (players[q[1]] && players[q[1]].lent) delete players[q[1]].lent[it.id]; } }));   // ★ver.68：⭐
  io.to(a).emit('trdDone', { tid: tr.id, get: ob.items, kpGet: ob.kp, kpGive: oa.kp, point: pa });
  io.to(b).emit('trdDone', { tid: tr.id, get: oa.items, kpGet: oa.kp, kpGive: ob.kp, point: pb });
  console.log('トレード成立:', trdName(a), '⇄', trdName(b), '／', oa.items.length + '品+' + oa.kp + 'KP', '⇄', ob.items.length + '品+' + ob.kp + 'KP');
}
function trdLeft(sid) {   // 誰かが抜けた
  const tid = tradeOf.get(sid), tr = tid && trades.get(tid);
  if (!tr || tr.dead) return;
  if (tr.phase === 'paying') { tr.gone = tr.gone || {}; tr.gone[sid] = true; return; }   // 受け渡しの最中。残った人には、結果が届く
  const o = trdOther(tr, sid), nm = trdName(sid);
  trdEnd(tr, { [o]: nm + ' が退出したので、トレードは取りやめになりました' });
}

// 🔑 公開ID：KP_GAS.gs と同じ計算（鍵は、起動した時に GAS からもらう）
const PIDK = { k: '', at: 0, p: null };
function chatKey() {
  if (PIDK.k) return Promise.resolve(); if (PIDK.p && Date.now() - PIDK.at < 20000) return PIDK.p; PIDK.at = Date.now();
  return (PIDK.p = fetch(GAS_URL, { method: 'POST', body: JSON.stringify({ action: 'srvPidKey', secret: TRADE_SECRET }) }).then((r) => r.json()).then((j) => { if (j && j.key) PIDK.k = String(j.key); else console.warn('[KP Chat] 鍵をもらえません：GAS が古いか、合言葉がちがいます'); }).catch(() => {}));
}
const pidMac = (t) => require('crypto').createHmac('sha256', PIDK.k).update(String(t), 'utf8').digest(), pidXor = (b, iv) => { const o = Buffer.alloc(b.length); for (let n = 0; n * 32 < b.length; n++) { const m = pidMac('k|' + iv + '|' + n); for (let i = n * 32; i < Math.min(b.length, n * 32 + 32); i++) o[i] = b[i] ^ m[i % 32]; } return o; };
function pidEnc(id) { const t = String(id).trim().toLowerCase(), u = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(t), b = u ? Buffer.from(t.replace(/-/g, ''), 'hex') : Buffer.from(t, 'utf8'), iv = pidMac('v|' + t).subarray(0, 8).toString('hex'); return '~' + (u ? 'a' : 'b') + iv + pidXor(b, iv).toString('hex'); }
function pidDec(p) { const m = /^~([ab])([0-9a-f]{16})((?:[0-9a-f]{2}){1,200})$/.exec(String(p || '')); if (!m || !PIDK.k) return ''; const b = pidXor(Buffer.from(m[3], 'hex'), m[2]), h = b.toString('hex'), t = m[1] === 'a' ? [h.slice(0, 8), h.slice(8, 12), h.slice(12, 16), h.slice(16, 20), h.slice(20)].join('-') : b.toString('utf8'); return pidMac('v|' + t).subarray(0, 8).toString('hex') === m[2] ? t : ''; }
function chatId(v) { v = String(v || '').trim(); return v[0] === '~' ? pidDec(v) : ''; }
function chatOk(a, rc) { return !!PIDK.k && Math.abs(Date.now() - Number(rc.at)) < 120000 && pidMac(a.join('|')).toString('hex').slice(0, 32) === String(rc.s); }

const FX_PRE_JOIN_OK = { join: 1, disconnect: 1, fxOwnerAsk: 1, chatJoin: 1, dmMessage: 1, groupMessage: 1, fxChestSync: 1, fxNChestSync: 1, fxPlacedSync: 1, fxBlockSync: 1, fxrSync: 1, };   // 本人確認の前でも使えるもの（チャット専用の接続・読むだけの同期）

// ---------- 🚁 ★ver.23：ヘリコプター（4人乗り）。席：0＝操縦席（置いた人）／1＝助手席／2・3＝後部座席 ----------
const fxHeli = new Map();     // 持ち主の socket.id → { pay: 最後の状態, seats: [操縦席の人, 助手席の人, 後部左, 後部右]（空き＝''） }
const fxHeliOf = new Map();   // 同乗している人の socket.id → 持ち主の socket.id
function hlSeatsOut(osid, h) { io.to(GAME_ROOM).emit('hlSeats', { owner: osid, seats: h.seats.slice() }); }   // 席の状態を、全員に知らせる
function hlPayload(osid, h) { return h.pay ? Object.assign({}, h.pay, { sid: osid, seats: h.seats.slice() }) : null; }
function hlKickAll(osid, h, boom) {   // 同乗者を全員降ろす（操縦する人が降りた時）
  for (let i = 1; i < 4; i++) { const r = h.seats[i]; if (r) { fxHeliOf.delete(r); io.to(r).emit('hlKick', { owner: osid, boom: boom ? 1 : 0 }); h.seats[i] = ''; } }
}
function hlRiderLeft(sid) {   // 同乗者が降りた・抜けた
  const osid = fxHeliOf.get(sid); if (!osid) return;
  fxHeliOf.delete(sid); const h = fxHeli.get(osid); if (!h) return;
  const i = h.seats.indexOf(sid); if (i > 0) h.seats[i] = '';
  hlSeatsOut(osid, h);
}
function hlOwnerGone(osid, boom) {   // ヘリが壊れた・片づけた・持ち主が抜けた
  const h = fxHeli.get(osid); if (!h) return;
  fxHeli.delete(osid); for (let i = 1; i < 4; i++) { if (h.seats[i]) fxHeliOf.delete(h.seats[i]); }
  io.to(GAME_ROOM).emit('hlGone', { sid: osid, boom: boom ? 1 : 0 });   // 同乗者はこれを受け取って、脱出します
}
function hlLeft(sid) { hlRiderLeft(sid); hlOwnerGone(sid, 0); }   // 退出した（disconnect から呼ぶ）

// ★ver.27：この世界の「BAN杖用の窓口」（ほかの世界のOwnerが、この世界の人をBANする時に使う）
const myBanRef = {
  id: IS_MAIN ? 'main' : WCFG.id, name: IS_MAIN ? 'メインワールド' : WCFG.name, players: players,
  room: function (ev, pl) { io.to(GAME_ROOM).emit(ev, pl); },
  to: function (sid, ev, pl) { io.to(sid).emit(ev, pl); },
  pub: function () { return publicPlayers(); },
  disc: function (sid) { const s = io.sockets.sockets.get(sid); if (s) s.disconnect(true); }
};
io.on('connection', (socket) => {
  const on = function (ev, fn) {
    socket.on(ev, guard(ev, function () {
      if (!FX_PRE_JOIN_OK[ev] && !players[socket.id]) return;   // ★ゲームに入っていない（本人確認が済んでいない）接続は、何もできない
      if (SL_NO[ev] && players[socket.id] && players[socket.id].slp) return;   // ★ver.76：みんなから見えない間は、攻撃できない
      return fn.apply(this, arguments);
    }));
  };

  // 「新しいサーバーです」と知らせる（クライアントは、これが届いた時だけ、新しい機能を使います）
  socket.emit('fxServerInfo', { v: SERVER_VERSION, nChests: FX_NCHEST_COUNT, blocks: true, blockMax: 0, restoreMs: FX_MAP_RESTORE_MS, drops: true, dig: DIG_ON, digV: 2, digHalf: DIG_HALF, digRestoreMs: DIG_RESTORE_MS, x100: 1, xm: IS_MAIN ? 1 : 0, bag: 1, sv79: 1, room: 1 });   // blocks＝ブロック対応／drops＝ドロップアイテム対応
  socket.emit('fxWorldInfo', pubInfo());

    async function fxOwnerRefresh(fresh) {   // いまこの接続の人が Owner かを、GASで確かめて、本人に知らせる（Admin かどうかも一緒に覚える）
    const p = players[socket.id];
    if (!p) return false;
    const info = await fxIdentity(p.id, fresh);
    const q = players[socket.id];
    if (!q) return false;
    const owner = !!(info && info.owner), admin = !!(info && info.admin);
    q.owner = owner; q.admin = admin; q.stf = info ? info.stf | 0 : 0; q.pk = info ? info.pk | 0 : q.pk | 0; if (info) { q.hid = !!info.hid; q.mark = info.mark; q.as = info.as || ''; }
    if (!owner && q.invis) { q.invis = false; socket.emit('fxInvis', { ok: true, on: false }); }   // ★ver.32：Owner でなければ、透明化は強制的に解除
    socket.emit('fxOwner', { owner: owner, admin: admin, stf: q.stf, pk: q.pk });
    return owner;
  }
  async function fxBanAuthorityRefresh(fresh) {   // ★BAN杖・透明化用：Owner または Admin か、GASで確かめる
    const p = players[socket.id];
    if (!p) return false;
    const info = await fxIdentity(p.id, fresh);
    const q = players[socket.id];
    if (!q) return false;
    const owner = !!(info && info.owner), admin = !!(info && info.admin);
    q.owner = owner; q.admin = admin; q.stf = info ? info.stf | 0 : 0; q.pk = info ? info.pk | 0 : q.pk | 0; if (info) { q.hid = !!info.hid; q.mark = info.mark; q.as = info.as || ''; }
    if (!owner && q.invis) { q.invis = false; socket.emit('fxInvis', { ok: true, on: false }); }   // ★ver.32：Owner でなければ、透明化は強制的に解除
    socket.emit('fxOwner', { owner: owner, admin: admin, stf: q.stf, pk: q.pk });
    return owner || admin;
  }
  // ★ver.31：/invis・/tpa を速くする。いつも GAS（Google の返事待ち）に聞くのをやめて、
  //   「10分以内に確かめた Owner／Admin」なら、すぐ通す。そのあと裏で GAS に最新を聞き、資格がなくなっていたら取り消す
  //   （GAS に聞けなかった時は何も変えない）。記憶がない・古い・Ownerでない時は、今までどおり GAS に聞く
  const FX_FAST_OK_MS = 10 * 60 * 1000, FX_FAST_BG_MS = 15000;
  async function fxOwnerFast(needAdmin) {
    const p = players[socket.id];
    if (!p) return false;
    const c = fxOwnerCache.get(String(p.id)), now = Date.now();
    const okNow = !!(c && c.info && (now - c.at) < FX_FAST_OK_MS && (c.info.owner || (needAdmin && c.info.admin)));
    if (!okNow) return needAdmin ? fxBanAuthorityRefresh(true) : fxOwnerRefresh(true);
    if (!(p.fxBgAt > now - FX_FAST_BG_MS)) {
      p.fxBgAt = now;
      fxIdentity(p.id, true).then((info) => {
        if (!info) return;
        const q = players[socket.id]; if (!q) return;
        const owner = !!info.owner, admin = !!info.admin;
        q.owner = owner; q.admin = admin; q.stf = info ? info.stf | 0 : 0; q.pk = info ? info.pk | 0 : q.pk | 0; if (info) { q.hid = !!info.hid; q.mark = info.mark; q.as = info.as || ''; }
        socket.emit('fxOwner', { owner: owner, admin: admin, stf: q.stf, pk: q.pk });
        if (!owner && q.invis) { q.invis = false; socket.emit('fxInvis', { ok: true, on: false }); }
      }).catch(() => {});
    }
    return true;
  }
  function fxWeaponBlock(p, wid, tag) {   // ★ver.32：台帳にない名前の武器なら true（＝止める）。★ver.33：不正アイテムの疑いがある人の、飛行機・ヘリの武器も止める
    if (!p) return false;
    wid = String(wid == null ? '' : wid).slice(0, 40);
    if (!wid) return false;
    if (p.fxItemFlagUntil > Date.now() && FX_ITEMFLAG_WEAPONS.has(wid) && !p.owner) {
      fxCheatLog(p, 'ダメージ無効（不正アイテム）', wid + '／' + tag, WCFG.name);
      return true;
    }
    if (BX_ANY.test(wid)) { if (BX_OK.test(wid)) return false; if (fxRate(p, 'uidFake', 0.02, 2)) fxCheatLog(p, '作り物のアイテム', wid + '／' + tag, WCFG.name); return true; }   // ★ver.77
    if (UID_ANY.test(wid)) {   // ★ver.68：🔢 番号つきの物は、台帳にある番号だけ。「〇〇.好きな文字」は、いつも止めて記録する
      if (uidOk(wid)) return false; if (!UID_LOCK_RE.test(wid) && !UID_MAP_RE.test(wid) && fxRate(p, 'uidFake', 0.02, 2)) fxCheatLog(p, '作り物のアイテム', wid + '／' + tag, WCFG.name); return true;
    }
    if (!FX_WEAPON_GUARD || !fxWeaponIds) return false;
    if (fxWeaponIds.has(wid) || FX_WEAPON_EXTRA.has(wid) || FX_HIT_ORBITAL_RE.test(wid) || FX_FX84_RE.test(wid)) return false;
    const now = Date.now(), m = p.fxWBad || (p.fxWBad = {});
    if (!(m[wid] > now - 60000) && Object.keys(m).length < 50) {
      m[wid] = now;
      console.warn('[不明な武器] ' + p.name + ' が、台帳にない「' + wid + '」を使いました（' + tag + '）');
      fxCheatLog(p, '台帳にない武器', wid + '／' + tag, WCFG.name);
      for (const sid in players) { const o = players[sid]; if (o && o.owner) io.to(sid).emit('fxWeaponAlert', { name: p.name, wid: wid }); }
    }
    return true;
  }
  on('fxWeaponReg', async (d) => {   // ★Owner の画面から、ほんとうにある武器・アイテムの名前を教えてもらう（Owner だけ）
    const me = players[socket.id];
    if (!me || !d || !Array.isArray(d.ids) || !fxRate(me, 'wreg', 0.2, 3)) return;
    if (!(await fxOwnerFast(false))) return;
    const add = d.ids.slice(0, 3000).map((x) => String(x == null ? '' : x).slice(0, 40)).filter((x) => x && !/\s/.test(x));
    const set = new Set(fxWeaponIds || []); add.forEach((x) => set.add(x));
    if (set.size < 20) return;   // あまりに少ない時は、おかしいので使わない（全部止めてしまわないため）
    const before = fxWeaponIds ? fxWeaponIds.size : 0;
    fxWeaponIds = set;
    if (set.size !== before) console.log('[武器台帳] ' + me.name + ' から受け取りました：' + set.size + ' 種類（+' + (set.size - before) + '）');
  });
  on('fxOwnerAsk', () => { fxOwnerRefresh(false).catch(() => {}); });
  // ★ver.35：街（fx72）の建物の箱を受け取る。Owner はいつでも。ほかの人は「まだ無い時」だけ（真ん中をふさぐ箱は受け取らない）
  let fxCitySent = 0;
  on('fxCityAsk', () => { socket.emit('fxCityNeed', { need: !fxCity }); });
  on('fxCityReg', async (d) => {
    const me = players[socket.id];
    if (!d || !Array.isArray(d.b) || d.b.length < 1 || d.b.length > 4000 || ++fxCitySent > 4) return;
    const owner = await fxOwnerFast(false).catch(() => false);
    if (!owner && fxCity) return;
    const n = fxCitySet(d.b, !owner); if (n > 0) hwFix();   // ★ver.76
    console.log('[街] ' + ((me && me.name) || socket.id) + (owner ? '（Owner）' : '') + ' から建物の箱：' + (n < 0 ? '受け取りませんでした（真ん中をふさぐ箱あり）' : n + ' 個'));
  });

  on('fxSkin', (d) => {   // ★ver.47：マイクラのスキン（64×64 の PNG）。みんなに配る（空なら、外した）
    const me = players[socket.id];
    if (!me || !d || !fxRate(me, 'skin', 0.2, 3)) return;
    const png = typeof d.png === 'string' ? d.png : '';
    if (png && (png.length > 60000 || !/^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(png))) return;
    me.skin = png; me.skinSlim = !!d.slim;
    socket.to(GAME_ROOM).emit('fxSkinOf', { id: socket.id, png: png, slim: me.skinSlim });
  });
  on('fxGasStat', () => {   // ★ver.47：Owner だけ：GAS の返事の記録（/gas）
    const me = players[socket.id];
    if (!me || !me.owner || !fxRate(me, 'gasStat', 0.5, 2)) return;
    const now = Date.now();
    socket.emit('fxGasStatR', { list: fxGasLog.slice(-14).map((e) => ({ a: e.a, ms: e.ms, ok: e.ok, why: e.why, ago: Math.round((now - e.at) / 1000) })), n: fxGasLog.length, bad: fxGasLog.filter((e) => !e.ok).length, slow: fxGasLog.filter((e) => e.ms > 3000).length });
  });

  let joining = false, joinTries = 0;
  on('join', (d) => {
    if (players[socket.id] || joining) return;
    if (++joinTries > 8) return;   // 何度も入りなおそうとする接続は無視
    const rawId = (d && typeof d.deviceId === 'string') ? d.deviceId.trim() : '';
    const rawName = String((d && d.name) || '').trim();
    const deny = (why, msg) => { joining = false; socket.emit('fxJoinDenied', { why: why, msg: msg }); };
    if (rawId.length < 8 || rawId.length > 80 || rawId === socket.id) { deny('noid', 'アカウント情報の読み込みが終わっていません。少し待ってから、もう一度入ってください'); return; }
    if (!rawName) { deny('noname', '名前の読み込みが終わっていません。少し待ってから、もう一度入ってください'); return; }

        if (!IS_MAIN) {
      if (Object.keys(players).filter((s) => players[s].id !== rawId).length >= WCFG.maxPlayers) { deny('full', 'このサーバーは満員です（' + WCFG.maxPlayers + '人）'); return; }
      if (WCFG.pass && String((d && d.pass) || '') !== WCFG.pass) { deny('pass', '合言葉が違います'); return; }
    }
    
    const ipk0 = ipKey(ipOf(socket.request));
    if (ipBanned(ipk0)) { if (IP_DEBUG_LOG) console.log('[IPBAN 入室拒否] key=' + ipk0.slice(0, 8)); deny('banned', 'このネットワークからは入れません（IP BAN）'); return; }   // ★つなぎ口のチェックをすり抜けても、ここで止める
    if (IP_DEBUG_LOG) console.log('[入室確認] ' + rawName.slice(0, 12) + ' key=' + ipk0.slice(0, 8));
    const tb = fxTempBan.get(rawId);
    if (tb && tb > Date.now()) { deny('banned', '不正の疑いで、しばらく入れません（あと約' + Math.ceil((tb - Date.now()) / 60000) + '分）'); return; }
    const pg71 = outPg(d), re71 = !!(d && d.re), same71 = outSame(rawId, pg71);   // ★ver.71：同じ画面からのつなぎ直しは、さっき本人確認がすんでいる
    joining = true;
    (async () => {
      let name = rawName.slice(0, 24);
      let info = null;
      const tk = GAS_URL ? (fxTokCheck(d && d.tok, rawId) || same71) : null;   // ★ver.47：入場パスがあれば、GAS を待たずに入る（確認は、入ったあとに裏で）
      if (tk) name = tk.n.slice(0, 24);
      else if (GAS_URL) {
        const slow = setTimeout(() => { try { socket.emit('fxJoinWait', { msg: '本人確認に時間がかかっています（Google の返事待ち）…' }); } catch (e) {} }, 4000);
        try { info = await fxIdentity(rawId, false); } finally { clearTimeout(slow); }
        if (!socket.connected) { joining = false; return; }
        if (!info) { deny('busy', '本人確認のサーバーにつながりません'); return; }
      }
      if (info && info.verified) {
        if (!info.exists) { deny('unregistered', 'このアカウントは登録されていません。トップ画面で登録してから入ってください'); return; }
        if (info.banned) { deny('banned', 'このアカウントは利用が制限されています' + (info.banReason ? '（' + info.banReason + '）' : '')); return; }
        if (!info.name) { deny('noname', 'アカウントの名前を確認できません'); return; }
        name = info.name.slice(0, 24);   // ★名前は、登録されている名前を使う（画面から送られた名前は使わない）
      } else if (FX_BAD_NAMES.indexOf(name.toLowerCase()) >= 0) { deny('noname', '名前が読み込まれていません'); return; }
      { const k = KICKED.get(rawId); if (k > Date.now()) { deny('busy', '運営に退出させられました。あと ' + muteLeft(k - Date.now()) + 'たつと入れます'); return; } }   // ★ver.87：入場パスで入る人も、ここで止める
      if (players[socket.id] || !socket.connected) { joining = false; return; }
      joining = false;
      if (re71 && outBusy(rawId, pg71)) { deny('dup', 'ほかの端末（タブ）で同じアカウントが遊んでいるので、こちらはつなぎ直しませんでした'); return; }   // ★ver.71：置きっぱなしの画面が、遊んでいるほうを追い出さない
      const dups = Object.keys(players).filter((s) => players[s].id === rawId && s !== socket.id);   // ★同じアカウントで前から入っている接続（あとで切る）
      players[socket.id] = {
        id: rawId,
        ipk: ipKey(ipOf(socket.request)),
        name: name,
        x: ONLINE_TOWER.x, y: SPAWN_Y, z: ONLINE_TOWER.z, yaw: 0, pitch: 0,
        weaponId: 'pistol', health: 100, armor: '0,0,0,0', costume: '', bcol: '', crouching: false,
        velX: 0, velZ: 0, lastUpdateT: 0, lastGodHitAt: 0, cbJoin: Date.now()
      };
      nickBack(players[socket.id], rawId, players, socket.id);   // ★ver.78
      if (players[socket.id].nickReal) setTimeout(() => { const q = players[socket.id]; if (q && q.nickReal) socket.emit('fxNickRes', { ok: true, msg: '🪪 いまも、ほかの人からは「' + q.name + '」に見えています（/nickoff で元にもどる）', name: q.name, nick: true, back: 1 }); }, 900);
      invSeen(rawId, ipKey(ipOf(socket.request)));   // ★ver.73：🎟️ 招待コード用の回線の印
      console.log('参加:', name);
            OUT.pg.set(socket.id, { pg: pg71, bye: 0 });   // ★ver.71
      dups.forEach((s) => { const o71 = OUT.pg.get(s); if (!(o71 && pg71 && o71.pg === pg71)) io.to(s).emit('youWereKicked', { why: 'dup', drop: outDup(s), msg: '同じアカウントで、ほかの端末（タブ）から入ったので、こちらは終わりました' }); const old = io.sockets.sockets.get(s); if (old) old.disconnect(true); });   // ★前にいた人を、新しい人を入れたあとで切る
      socket.join(GAME_ROOM); CK.delete(socket.id); ckOf(socket.id); outBack(rawId, socket.id, pg71);   // ★ver.71：🔌 落ちた時の続き
      if (tk) {   // ★ver.47：パスで入った人は、裏で GAS に確かめる（登録が消えた・BAN なら、ここで切る）
        fxIdentity(rawId, false).then((inf) => {
          const q = players[socket.id];
          if (!q || q.id !== rawId || !inf || !inf.verified || inf.stale) return;
          if (!inf.exists || inf.banned) {
            fxTokRevoked.add(rawId);
            socket.emit('fxJoinDenied', { why: inf.banned ? 'banned' : 'unregistered', msg: inf.banned ? 'このアカウントは利用が制限されています' + (inf.banReason ? '（' + inf.banReason + '）' : '') : 'このアカウントは登録されていません。トップ画面で登録してから入ってください' });
            setTimeout(() => { try { socket.disconnect(true); } catch (e) {} }, 400);
            return;
          }
          if (inf.name && !q.nickReal && inf.name.slice(0, 24) !== q.name) q.name = inf.name.slice(0, 24);   // ★ver.51：/nick 中は変えない
          const nt = fxTokMake(rawId, q.nickReal || q.name); if (nt) socket.emit('fxIdTok', { tok: nt });   // パスを新しくする（3日）
        }).catch(() => {});
      } else if (info && info.verified && info.exists && !info.banned && !info.stale) { const nt = fxTokMake(rawId, name); if (nt) socket.emit('fxIdTok', { tok: nt }); }
      for (const s2 in players) { const o2 = players[s2]; if (s2 !== socket.id && o2 && o2.skin) socket.emit('fxSkinOf', { id: s2, png: o2.skin, slim: !!o2.skinSlim }); }   // ★ver.47：入っている人のスキン
      fxOwnerRefresh(false).catch(() => {});   // さっきの確認の記憶を使うので、GASにはもう聞かない
      socket.emit('crateUpdate', onlineCrates);
      if (DG) { socket.emit('fxDgInfo', dgInfoPub()); socket.emit('fxDgState', dgStatePub()); }   // ★ver.51：試練の塔の形・宝箱
      socket.emit('fxMineInfo', minePubInfo());   // ★ver.52：鉱山の形
      if (AFKZ.on && IS_MAIN) socket.emit('fxAfk', { op: 'info', x: AFKZ.x, z: AFKZ.z, h: AFKZ.h, n: AFKS.size });   // ★ver.65
      vhLast.forEach((v, s) => { if (s !== socket.id && players[s]) socket.emit('vhRemote', v.pay); });
      try { tmHello(TMWREF, socket.id); } catch (e) { console.error('[team]', e); }   // ★ver.64
      msHello(socket.id);   // ★ver.68：⭐
      if (LAND_ON) landSendTo(socket.id);   // ★ver.49：土地
      socket.emit('playersUpdate', publicPlayers());
      socket.emit('botsUpdate', publicBots());
      if (AS_ON) setTimeout(() => { if (players[socket.id]) { asTell(socket.id); asGears(socket.id, 0); } }, 1500);   // ★ver.75：🐋
      if (fxDrops.size) socket.emit('fxDropList', { list: Array.from(fxDrops.values()).map(fxDropPublic) });
      fxPlaneLast.forEach((pay, psid) => { if (psid !== socket.id && players[psid]) socket.emit('plRemote', pay); });
      fxPetLast.forEach((pay, psid) => { if (psid !== socket.id && players[psid]) socket.emit('petRemote', pay); });   // ★ver.38：ペットも
      fxCarLast.forEach((pay, psid) => { if (psid !== socket.id && players[psid]) socket.emit('carRemote', pay); });   // ★ver.36：車も   // ★いま出ている飛行機（止まっているものも）を、入ってきた人に教える
      { const now61 = Date.now(), L61 = []; CRB.forEach((c, b) => { if (b !== socket.id && c.a !== socket.id) L61.push([c.a, b, c.st, Math.max(0, c.lk - now61)]); }); if (L61.length) socket.emit('fxCarry', { op: 'list', list: L61 }); }   // ★ver.61：🧤 いま運ばれている人
      fxHeli.forEach((h, osid) => { if (osid !== socket.id && players[osid]) { const pl = hlPayload(osid, h); if (pl) socket.emit('hlRemote', pl); } });   // ★いま出ているヘリ（席のようすつき）を、入ってきた人に教える
    })().catch((e) => { console.error('[join]', e && e.message); deny('busy', '本人確認でエラーが出ました'); });
  });

        socket.emit('fxrList', fxrSnapshot());

  let vq84 = { t: 0, x: 0, z: 0 }, ct84 = null;
  on('updateState', (d) => {
    const p = players[socket.id];
    if (!p || !d) return;
    if (p.banLock && Date.now() < p.banLock) { p.pitch = num(d.pitch, -1.6, 1.6, 0); return; }   // ★演出中は位置は変えない。見上げる向きだけは、ほかの人にも見せる   // ★BANの演出中の人は、動かせない（位置を変えない）
    const cr61 = CRB.get(socket.id);
    if (cr61 && cr61.st === 'up' && players[cr61.a]) { const a61 = players[cr61.a]; d = Object.assign({}, d, { x: a61.x, y: a61.y + (a61.isGliding ? 0.95 : a61.crouching ? 0.92 : CR_HEAD), z: a61.z, crouching: false, isGliding: false, isParachuting: false, ad: cr61.lk > Date.now() ? 0 : d.ad }); }   // ★ver.61：🧤 乗せられている間は、運んでいる人の頭の上
    const x = Number(d.x), y = Number(d.y), z = Number(d.z), yaw = Number(d.yaw);
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z) || !Number.isFinite(yaw)) return;   // おかしな数字は無視
    const now = Date.now(), x61 = p.x, y61 = p.y, z61 = p.z;
    if (p.lastUpdateT) {
      const e84 = now - vq84.t; if (e84 >= 80) { if (e84 < 1500) { p.velX = (x - vq84.x) / e84 * 1000; p.velZ = (z - vq84.z) / e84 * 1000; } vq84 = { t: now, x: x, z: z }; }   // ★ver.84：届く間隔が短くても、速さがぶれないように
    } else vq84 = { t: now, x: x, z: z };
    { const c = Number(d.ct); let ts = now; if (c > 0 && c < 1e12) { const o = now - c; ct84 = ct84 === null || Math.abs(o - ct84) > 1500 ? o : Math.min(o, ct84 + 0.5); ts = Math.max(now - 150, Math.min(now, c + ct84)); } NVT.set(socket.id, Math.round(ts)); }   // ★ver.84：送った時刻。回線のぶれで、動きがガタつかないように
    p.lastUpdateT = now; if (p.slp) slWake(socket.id);   // ★ver.76
    p.x = x; p.y = y; p.z = z; p.yaw = yaw; ckPos(socket.id, x, y, z, now);   // ★ver.72：少し前までの場所
    p.pitch = num(d.pitch, -1.6, 1.6, 0);            // ★上下の向き（頭・武器が上を向く）
    p.crouching = !!d.crouching;                      // ★しゃがみ（他の人の画面でもしゃがむ）
    p.pr = (d.pr && p.crouching) ? 1 : 0;              // ★ver.60：🫳 伏せ（他の人の画面でも伏せた姿）
    p.ad = d.ad ? 1 : 0;                              // ★ver.61：🔭 ズーム中（他の人の画面でも、両手で顔の前にかまえる）
    p.weaponId = String(d.weaponId || 'pistol').slice(0, 30);
    if (BX_ANY.test(p.weaponId)) p.weaponId = bgMask(p.weaponId);   // ★ver.77：中身の番号は、ほかの人に見せない
    if (fxWeaponBlock(p, p.weaponId, 'updateState')) p.weaponId = 'pistol';   // ★ver.32：台帳にない武器は、ほかの人には見せない
    p.health = num(d.health, -1000, 1000, p.health);
    p.isGliding = !!d.isGliding; p.isParachuting = !!d.isParachuting;
    p.roll = p.isGliding ? num(d.roll, -1.6, 1.6, 0) : 0;   // ★エリトラで傾いている角度（他の人の画面でも体が傾く）
    p.hs = d.hs ? 1 : 0;                              // ★ホームボタンのシールド中（他の人の画面でも、まわりにバリアが見える）
    { const a68 = Number(d.ac); p.ac = Number.isInteger(a68) && a68 > 0 && a68 < 256 ? a68 : 0; } msShow(p);   // ★ver.68：🤸 アクロバットの動き（見た目だけ）・⭐ 武器の段
    if (CRA.has(socket.id)) crMoved(socket.id, x61, y61, z61);   // ★ver.61：🧤
  });

  on('netv', (d) => {   // ★ver.84：📡 新しい受け取り方ができる画面（d＝描画範囲(m)・sc＝のぞいている）
    if (!d || typeof d !== 'object' || !players[socket.id]) return; let V = NV.get(socket.id); if (!V) NV.set(socket.id, V = { d: 544, sc: 0, p: new Map(), b: new Map(), hot: new Map(), hz: 10, hzAt: 0 });
    V.d = num(d.d, 60, 6000, 544); V.sc = d.sc ? 1 : 0;
  });
  let shotWinAt = 0, shotWinN = 0;
  on('shotFired', (d) => {
    if (!d || typeof d !== 'object') return;
    const t = Date.now();
    if (t - shotWinAt >= 1000) { shotWinAt = t; shotWinN = 0; }
    if (++shotWinN > FX_SHOT_MAX_PER_SEC) return;   // 連打しすぎ
    if (Object.keys(d).length > 40) return;         // 項目が多すぎるものは、変な知らせ
    const pa = players[socket.id]; if (pa) pa.lastAct = t;
    if (pa && fxWeaponBlock(pa, d.weaponId, 'shotFired')) return;   // ★ver.32
    if (crLocked(socket.id)) return;   // ★ver.61：🧤 動けない間は撃てない
    if (PRO61[String(d.weaponId || '')] && (!pa || !proTake(socket.id, pa, String(d.weaponId), d))) return;   // ★ver.61：☄️ もらった人・Owner だけ
    if (!pmOk(pa, String(d.weaponId || ''))) return;   // ★ver.66
    if (pa) ckShot(socket.id, pa, d, t);   // ★ver.72：撃った記録
    if (pa) msShot(socket.id, String(d.weaponId || ''));   // ★ver.68：⭐
    if (pa) { const sw = String(d.weaponId || ''); if (PRO61[sw] || !FX_MELEE_RE.test(sw) || FX_FAR_KAMI_RE.test(sw)) pa.farAt = t; }   // ★ver.48
    if (pa && /^nuke[0-9]*$/.test(String(d.weaponId || ''))) pa.nukeShot = { at: t, w: String(d.weaponId) };   // ★ver.58：nuke を撃った（大きいダメージの確認に使う）
    socket.to(GAME_ROOM).emit('remoteShotFired', Object.assign({}, d, { id: socket.id }));
    { const qt = FX_QUIET[String(d.weaponId || '')] && Math.random() < 0.85; if (!qt) { botHear(d); if (FKM) FKM.heard(d); } }   // ★ver.62：消音の銃は、ほとんど聞こえない   // ★ver.44：偽物にも銃声が聞こえる   // ★撃った人のID（神器の「撃つ動き」を、その人の人形に出すため）
  });

  on('hitPlayer', (d) => {
        if (!IS_MAIN && !WCFG.pvp) return;   // ★個人サーバー：PvPなし
    const attacker = players[socket.id];
    if (!attacker || !d || typeof d !== 'object') return;
    if (fxWeaponBlock(attacker, d.weaponId, 'hitPlayer')) return;   // ★ver.32
    if (crLocked(socket.id)) return;   // ★ver.61：🧤 動けない間は攻撃できない
    if (!pmOk(attacker, String(d.weaponId || ''))) return;   // ★ver.66
    if (FX_GM_ULT_HIT_RE.test(String(d.weaponId || '')) && !attacker.gmUlt) return;   // ★ver.52
    const tsid = String(d.targetId || '');
    const target = players[tsid] || (FKM ? FKM.target(tsid) : null);   // ★ver.43：偽物プレイヤーにも当たる
    if (tsid === socket.id || (!target && Date.now() - (OUT.gone.get(tsid) || 0) < 15000)) return;   // ★ver.71：自分・抜けたばかりの人への当たりは、数えない（効果もない）
    if (!target) { ckBad(socket.id, attacker, 'ghost', String(d.weaponId || '')); return; }
    { const d76 = duelActive(socket.id); if (d76 !== duelActive(tsid) || (d76 && d76.phase !== 'fight')) return; }   // 決闘場の中と外では、ダメージを出せない。★ver.76：ラウンドの間も
    if (players[tsid] && !duelActive(socket.id) && tmAlly(attacker, target)) { if (fxRate(attacker, 'tmFF', 0.4, 1)) socket.emit('fxTeamFF', { id: tsid }); return; }   // ★ver.64：👥 味方
    if (DOMS.length && (domPeace(attacker) || domPeace(target) || (!d.viaTurret && !PRO61[String(d.weaponId || '')] && domSplit(attacker, target)))) return;   // ★ver.67：🌀
    if (LAND_ON && lands.size) { const La = landAt(attacker.x, attacker.z), Lt = target.y < NETHER_Y ? landAt(target.x, target.z) : null; if ((La && !La.set.pvp) || (Lt && !Lt.set.pvp)) return; }   // ★ver.49：「中での攻撃なし」の土地
    if (!(attacker.health > 0) || fxInSafeTower(attacker)) return;   // やられている人・出現の塔の上の人は、ダメージを出せない
    if (mineSafe(attacker) || mineSafe(target)) return;   // ★ver.52：鉱山の中（戦闘中ではない人）は、攻撃できない・されない
    const now = Date.now();
    let ok75 = 0;   // ★ver.75：撃った弾の記録と合っている当たり
    const viaT = !!d.viaTurret && fxHasArmedTurret(socket.id);   // ★本当に「銃つきの台座」を持っている人の、台座の弾だけ
    { const w72 = String(d.weaponId || '').slice(0, 30), c72 = ckOf(socket.id), no72 = () => { ckBad(socket.id, attacker, 'noact', w72, -1, target.name); };   // ★ver.72：🛡️ その当たりを出せる攻撃を、本当にしていたか
      if (viaT) c72.tu = now; else if (d.viaTurret) { if (now - c72.tu > 30000) { no72(); return; } }   // 台座がこわれたすぐ後の弾は通す
      else if (/^pet_/.test(w72)) { if (!fxPetLast.has(socket.id)) { no72(); return; } }
      else if (!PRO61[w72] && !VHW[w72]) {
        const r72 = ckHit(socket.id, attacker, tsid, target, d, w72, now); if (!r72) return; if (typeof r72 === 'string') ok75 = 1; if (typeof r72 === 'string' && r72 !== w72) d = Object.assign({}, d, { weaponId: r72 });   // 飛んでいる間に持ちかえた → 撃った銃の当たりとして数える
        const m72 = ckCap(String(d.weaponId || ''), Number(d.damage)); if (m72) { ckBad(socket.id, attacker, 'big', String(d.weaponId || '') + ' ' + Math.round(Number(d.damage)), -1, target.name); d = Object.assign({}, d, { damage: m72 }); }
      } }
    const orbital = FX_HIT_ORBITAL_RE.test(String(d.weaponId || '').slice(0, 30));
    const wid58 = String(d.weaponId || '').slice(0, 30), bigW = /^nuke[0-9]*$/.test(wid58) || wid58 === 'plane_bomb';   // ★ver.58：nuke と飛行機の爆弾は、確かめられた爆撃の時だけ 250 より大きく
    let cap58 = /^pet_/.test(wid58) ? 90 : (bigW ? 250 : 550), big58 = false;
    if (bigW && Number(d.damage) > 250) { const c58 = fxBlastFor(attacker, tsid, target, wid58); if (c58 > 250) { cap58 = c58; big58 = true; } }
    const pro61 = PRO61[wid58] ? proHit(socket.id, tsid, target, wid58, Number(d.damage)) : -1;   // ★ver.61：☄️ PRO の爆撃は、撃った場所・時間・上限をサーバーが確かめる
    if (pro61 === 0) return;
    let vh65 = 0; if (VHW[wid58]) { vh65 = vhHit(socket.id, wid58, Number(d.damage)); if (!(vh65 > 0)) return; }   // ★ver.65：🛩️
    const dmg = pro61 > 0 ? pro61 : vh65 > 0 ? vh65 : num(d.damage, 0, cap58, 0);   // ★ver.38：ペットの攻撃は 90 まで
    { const c75 = ckOf(socket.id); if (c75.w75 === wid58 && now - (c75.t75 || 0) < 2500) ok75 = 1; }   // ★ver.75：いま本当に撃っている武器の当たり
    if (pro61 < 0 && !fxBucket(attacker, 'hitN', 90, 60, 1)) { if (!ok75) ckBad(socket.id, attacker, 'num', wid58, -1, target.name); return; }   // ★ver.75：全方位コアなどで、本当に撃った弾がたくさん当たっただけの時は、こえた分が効かないだけ（切断の点は足さない）
    if (pro61 < 0 && dmg > 0 && !big58 && !(orbital ? fxBucket(attacker, 'dmgO', 4000, 150, dmg) : fxBucket(attacker, 'dmgN', 1200, 650, dmg))) { if (!ok75) ckBad(socket.id, attacker, 'sum', wid58, -1, target.name); return; }
    const s68 = viaT || pro61 >= 0 || vh65 ? 0 : msStageOf(attacker, wid58); if (!viaT && dmg > 0 && target.health > 0) msHit(socket.id, wid58, dmg);   // ★ver.68：⭐ 使い込んだ武器は、少しだけ強い
    const payload = { damage: s68 ? round2(dmg * (1 + MS_DMG * s68)) : dmg, attackerName: attacker.name + (viaT ? 'のタレット' : ''), attackerId: socket.id };
    if (vhLast.has(tsid)) payload.w = wid58;   // ★ver.65：乗り物に乗っている人にだけ、武器の種類も（装甲の計算）
    if (typeof d.kbX === 'number' && typeof d.kbZ === 'number') {
      payload.kbX = num(d.kbX, -1.5, 1.5, 0); payload.kbZ = num(d.kbZ, -1.5, 1.5, 0);
      payload.kbForce = num(d.kbForce, 0, pro61 > 0 ? 80 : 30, 6); payload.kbVertical = !!d.kbVertical;   // ★ver.62：軌道兵器は、高く打ち上げられる
    }
    if ((d.mk === 1 || d.mk === 2) && payload.kbForce <= 12 && !viaT && (FX_MELEE_RE.test(wid58) || wid58 in CK_MELEE) && Math.hypot(attacker.x - target.x, attacker.z - target.z) < 9) payload.mk = d.mk;   // ★ver.82：近接（1＝地面から・2＝空中から）。なぐる人が空中（2）の時だけ、斜め下へ飛ぶ
    if (d.stunMs) payload.stunMs = num(d.stunMs, 0, 6000, 0);
    if (d.air && pro61 > 0 && PRO61[wid58].set === 'air') { const a66 = airClean(d.air); if (a66) payload.air = a66; }   // ★ver.66：翼をこわす・地面へ引く・押しつける・吹き飛ばす
    if (d.weaponId === 'godrifle') {   // ★ゴッドライフル：防具無視（pierce）と鈍足（slowMs）
      const nowG = Date.now();
      if (nowG - (attacker.lastGodHitAt || 0) >= FX_GOD_MIN_GAP_MS) {
        attacker.lastGodHitAt = nowG;
        if (d.pierce === true) payload.pierce = true;
        const slow = num(d.slowMs, 0, FX_SLOW_MAX_MS, 0);
        if (slow > 0) payload.slowMs = slow;
      }
    }
    if (FX_SHIELD_MUL[d.weaponId]) { payload.shieldMul = FX_SHIELD_MUL[d.weaponId]; if (players[tsid]) players[tsid].brkFrom = { sid: socket.id, at: now }; }   // ★ver.48：天沼矛
    if (FX_GUARD_BREAK[d.weaponId]) payload.guardBreak = 1;
    if (FKM && FKM.has(tsid) && dmg > 0 && FKM.isPro(tsid) && !viaT) cbTag(socket.id);   // ★ver.51：pro の偽物をなぐった → 戦闘中
    const yk66 = d.yk && pmRe.test(wid58) && fxRate(attacker, 'pmyk', 5, 14); if (yk66) payload.air = [5, attacker.x, attacker.y, attacker.z, 0];   // ★ver.66：引きよせる（目の前で止まる）
    nvHot(socket.id, tsid);   // ★ver.84
    if (FKM && FKM.has(tsid)) { FKM.hitBy(tsid, payload, socket.id, attacker.name, String(d.weaponId || '').slice(0, 30)); if (payload.air) FKM.airHit(tsid, payload.air); socket.to(GAME_ROOM).emit('playerHitFlash', { targetId: tsid }); return; }   // ★ver.43：偽物プレイヤー（体力はサーバーが持つ）
    if (dmg > 0 && !fxInSafeTower(target) && target.health > 0) { cbTag(tsid); if (!viaT) cbTag(socket.id); }   // ★ver.51：⚔️ 戦闘中（なぐった人・なぐられた人。台座の弾は、なぐられた人だけ）
    target.lastHitBy = { sid: socket.id, at: now, w: String(d.weaponId || '').slice(0, 30) };   // 「だれに倒されたか」の確認に使う（★どの武器かも覚える：キログ用）
    if (dmg > 0) dlHit(socket.id, dmg, target);   // ★ver.76
    io.to(tsid).emit('youWereHit', payload);
    const fl72 = () => { socket.to(GAME_ROOM).emit('playerHitFlash', { targetId: tsid }); }; if (target.weaponId === 'shield') gdWait(tsid, socket.id, now, fl72); else fl72();   // ★ver.72：🛡️ 盾を持っている人は、防いだかどうかの返事を待つ
  });
  on('fxGd', (d) => {   // ★ver.72：🛡️ 盾を持っている人から：防いだ／当たった（r）・盾が割れた（brk）
    const p = players[socket.id]; if (!p || !d || typeof d !== 'object') return; const now = Date.now(), q = GDQ.get(socket.id);
    if (d.op === 'r') {
      if (!q || !fxRate(p, 'gdr', 60, 120)) return; const by = String(d.by || ''), i = q.findIndex((e) => e.by === by); if (i < 0) return; const e = q.splice(i, 1)[0]; if (now - e.at > 4000) return;
      io.to(by).emit('fxGd', { id: socket.id, b: d.b ? 1 : 0 }); if (e.done) return; e.done = true; if (d.b) { if (fxRate(p, 'gdfx', 6, 8)) socket.to(GAME_ROOM).emit('fxGdFx', { id: socket.id, by: by }); } else e.flash();
    } else if (d.op === 'brk') {
      if (p.weaponId !== 'shield' || !fxRate(p, 'gdbrk', 0.12, 1)) return; const by = String(d.by || ''), lh = p.lastHitBy; io.to(GAME_ROOM).emit('fxShieldBrk', { id: socket.id, by: lh && lh.sid === by && now - lh.at < 4000 ? by : '', s: 0, g: 1, ms: Math.round(num(d.ms, 1000, 60000, 12000)) });
    }
  });
  if (FKM) FKM.bind(socket, on);   // ★ver.43：/fakeplayer の知らせ（Owner だけ）
  on('fxShieldBrk', (d) => {   // ★ver.48：天沼矛でシールド（s）・盾のガード（g）が割れた（割られた本人から）→ みんなに割れる演出・割った人に知らせ
    const p = players[socket.id], sb = d && d.s ? 1 : 0, gb = d && d.g ? 1 : 0;
    if (!p || !(sb || gb) || !p.brkFrom || Date.now() - p.brkFrom.at > 3000 || !fxRate(p, 'sbrk', 1, 3)) return;   // 割った人は、サーバーが覚えている人だけ
    const by = p.brkFrom.sid; p.brkFrom = null;
    io.to(GAME_ROOM).emit('fxShieldBrk', { id: socket.id, by: by, s: sb, g: gb });
  });

  on('playerDied', (d) => {
    const victim = players[socket.id];
    if (!victim || !fxRate(victim, 'died', 0.3, 2)) return;   // 連続で「やられた」と送るのを防ぐ
    domEndBy(socket.id);   // ★ver.67：🌀 使った人が倒れたら、領域もこわれる
    let killerId = (d && d.killerId) ? String(d.killerId) : null;
    const lh = victim.lastHitBy;
    if (killerId && (killerId === socket.id || !players[killerId] || !lh || lh.sid !== killerId || Date.now() - lh.at > 15000)) killerId = null;   // ★自分で自分を「倒した」ことにしてKPを増やす不正を防ぐ
    const fkK = (!killerId && FKM) ? FKM.killer(socket.id, d && d.killerId) : null;   // ★ver.43：偽物プレイヤーに倒された
    const killerName = killerId ? players[killerId].name : fkK ? fkK.name : ((d && d.killerName) ? String(d.killerName).slice(0, 30) : null);
    const killWeapon = (killerId && lh && lh.sid === killerId) ? String(lh.w || '') : (fkK ? fkK.w : '');   // ★倒した武器（キログ用）
    victim.lastDeath = { at: Date.now(), killerId: killerId, weaponId: String(victim.weaponId || ''), used: false };
    victim.lastHitBy = null;
    io.emit('killFeed', { victimId: socket.id, victimName: victim.name, killerId: killerId || (fkK ? fkK.pid : null), killerName: killerName, weaponId: killWeapon });
    if (killerId) tmKill(players[killerId], victim);   // ★ver.64：👥 チームのキル
    if (fkK && FKM) FKM.scored(fkK.pid);   // ★ver.44：偽物が倒した → ときどき GG など
    duelOnDeath(socket.id);
    crGone(socket.id, 'dead');   // ★ver.61：🧤
    cbClear(socket.id); victim.dgS = 0;   // ★ver.51：やられたら、戦闘中・塔の進み具合はおしまい
  });

  on('weaponStolen', (d) => {   // 倒した人から「武器を受け取れた」の知らせ → 倒された人の手持ちから、その武器を消させる
    if (!d || !d.victimId) return;
    const victim = players[d.victimId], ld = victim && victim.lastDeath;
    if (!ld || ld.used || ld.killerId !== socket.id) return;        // その人を倒した本人だけ
    if (Date.now() - ld.at > FX_STEAL_WINDOW_MS) return;             // 倒してから時間がたちすぎ
    const wid = String(d.weaponId || '').slice(0, 30);
    if (!wid || wid !== ld.weaponId) return;                         // 倒された時に持っていた武器だけ
    ld.used = true;                                                  // 1回の死亡につき1回だけ
    msLend(players[socket.id], wid, msStageOf(victim, wid));   // ★ver.68：⭐
    const thief = players[socket.id];
    io.to(d.victimId).emit('weaponTaken', { weaponId: wid, thiefName: thief ? thief.name : '誰か' });
  });

  on('fxDropSpawn', (d) => {   // ★落とし物を出す（やられた時・ゴミ箱・箱をこわした時）
        if (!IS_MAIN && !WCFG.dropOnDeath && d && d.src === 'death') return;   // ★個人サーバー：死んでも落とさない
    const p = players[socket.id];
    if (!p || !d || !Array.isArray(d.list) || !fxRate(p, 'dropSpawn', 3, 8)) return;
    const src = (d.src === 'death' || d.src === 'crate') ? d.src : 'trash';
    const recs = []; outMinus(p, d.list);   // ★ver.71：落とした物は、預かる一覧からすぐ消す
    for (let i = 0; i < d.list.length && i < FX_DROP_PER_EVENT; i++) { if (!fxProtDropOk(socket, p, d.list[i], src)) continue; const r = fxDropClean(d.list[i], src, socket.id); if (r) { if (BG_RE.test(r.id)) { r.id = bgFix(r.id, p, socket.id); r.n = 1; } if (r.k === 'w') { r.wl = msStageOf(p, r.id); if (p.lent) delete p.lent[r.id]; } recs.push(r); } }   // ★ver.68：⭐
    if (!recs.length) return;
    fxDropMakeRoom(recs.length);
    const pub = recs.map((r) => { r.did = ++fxDropSeq; fxDrops.set(r.did, r); return fxDropPublic(r); });
    io.to(GAME_ROOM).emit('fxDropAdd', { list: pub });
  });
  // ==========================================
  // ★ver.68：🔢 番号つきアイテム・🖼️ マップアート・⭐ 使い込み度・🛩️ 機体をしまう
  // ==========================================
  on('fxUid', async (d) => {   // 「この番号の物は本物？」→ 本物なら中身（名前・大きさ）を返す。にせものは、画面から消してもらう
    const p = players[socket.id]; if (!p || !d || !Array.isArray(d.ids) || !fxRate(p, 'uid', 1, 6)) return; const ids = Array.from(new Set(d.ids.slice(0, 80).map((x) => String(x || '').replace(/^item_/, '').slice(0, 40)))).filter((x) => UID_ANY.test(x));
    for (let i = 0; i < 24 && IS_MAIN && GAS_URL && (!UID.ready || (!MA.listed && !MA.why)); i++) await new Promise((r) => setTimeout(r, 500)); const q = players[socket.id]; if (!q) return;   // 起動したばかりの時は、台帳が読めるまで待つ
    const ok = [], bad = [], key = landKey(q), blk = uidBlocked(q);
    ids.forEach((id) => { let m = UID_LOCK_RE.exec(id); if (m) { if (blk) return; if (uidOk(id) || (d.own && uidClaim(q, key, m[2]))) ok.push([id, 0]); else { bad.push(id); if (!d.own || !q.uOnce) { if (d.own) q.uOnce = 1; uidMiss(q, id, '持ち物'); } } return; } m = UID_MAP_RE.exec(id); const a = m && MA.items.get(m[1]); if (a) ok.push([id, maMeta(a)]); else if (!m || MA.listed) bad.push(id); else ok.push([id, [m[1], 1, 1, 'マップアート', '？', 0]]); });
    socket.emit('fxUid', { op: 'info', ok: ok, bad: bad });
  });
  on('fxLockNew', () => {   // 南京錠と鍵のセットを買う：番号はサーバーが決める
    const p = players[socket.id]; if (!p || !fxRate(p, 'lockNew', 0.5, 3)) return; const n = uidBlocked(p) ? '' : uidNew(); socket.emit('fxLockNew', { num: n });
  });
  on('fxMapAsk', async (d) => {
    const p = players[socket.id]; if (!p || !d || typeof d !== 'object' || !fxRate(p, 'mapAsk', 0.5, 4)) return; const q = Math.floor(Number(d.q)) || 0, no = (why) => socket.emit('fxMapGo', { ok: false, q: q, why: why });
    if (muteOf(p)) return no('ミュート中なので、作れません'); if (FXF.on === 'off' && !p.owner) return no('いまは、画像が止められています'); if (FXF.on === 'admin' && !(await fxOwnerFast(true))) return no('いまは、Owner と Admin だけが作れます'); if (!players[socket.id]) return;
    const r = maAsk(landKey(p) || socket.id, p, d); socket.emit('fxMapGo', Object.assign({ q: q }, r));
  });
  on('fxMapKeep', (d) => { const p = players[socket.id]; if (!p || !d || !Array.isArray(d.ids) || !fxRate(p, 'mapKeep', 0.5, 4)) return; d.ids.slice(0, 40).forEach((x) => { const m = UID_MAP_RE.exec(String(x || '')); if (m) maKeep(m[1]); }); if (d.ids.some((x) => { const m = UID_MAP_RE.exec(String(x || '')), a = m && MA.items.get(m[1]); return a && a.full; }) && fxRate(p, 'mapFull', 0.02, 1)) socket.emit('fxMapMsg', { why: 'full' }); if (MA.why && p.owner && fxRate(p, 'mapWhy', 0.01, 1)) socket.emit('fxMapMsg', { why: MA.why }); });
  on('fxMapDel', async (d) => {   // Owner・Admin：絵を消す
    const p = players[socket.id], m = MA.items.get(String((d && d.id) || '')); if (!p || !m || !fxRate(p, 'mapDel', 1, 4)) return; const me = landKey(p) && m.k === landKey(p); if (!me && !(await fxOwnerFast(true))) return; await maDel(m.id); io.emit('fxMapGone', { id: m.id }); FRAMES.forEach((f, key) => { if (f.id === 'mapart_' + m.id) frameSet(key, null); }); console.log('[🖼️マップアート] ' + p.name + ' が「' + m.nm + '」（' + m.by + '）を消した'); socket.emit('fxMapMsg', { t: '「' + m.nm + '」を消しました' });
  });
  on('fxMapRep', (d) => {   // 通報：3人で、かくす
    const p = players[socket.id], m = MA.items.get(String((d && d.id) || '')); if (!p || !m || m.hide || !fxRate(p, 'mapRep', 0.2, 3)) return; const k = landKey(p) || socket.id; if (m.k === k || m.rep.has(k)) return; m.rep.add(k); const n = m.rep.size; console.warn('[マップアート 通報] 「' + m.nm + '」（' + m.by + '）' + n + '人目：' + p.name);
    for (const sid in players) { const o = players[sid]; if (o && (o.owner || o.admin)) io.to(sid).emit('fxMapMsg', { t: 'マップアートの通報：「' + m.nm + '」（作った人：' + m.by + '）' + n + '人目' + (n >= 3 ? '。自動でかくしました' : '') + '。額縁を見て「絵の情報」から消せます' }); } if (n >= 3) { m.hide = true; io.emit('fxMapGone', { id: m.id, hide: 1 }); }
  });
  on('fxMast', () => { const p = players[socket.id]; if (p && fxRate(p, 'mast', 0.3, 3)) msHello(socket.id); });
  on('fxKit', (d) => {   // 🛩️ 組み立てた飛行機・ヘリを、手持ちにもどす（back）・アイテムとして落とす（drop）
    const p = players[socket.id], op = String((d && d.op) || ''), id = String((d && d.id) || ''); if (!p || !/^(plane_kit|heli_kit)(_[a-z]{3,8})?$/.test(id) || !FX_PROT_RE.test(id) || !fxRate(p, 'kit', 0.5, 5)) return; const K = p.kits || (p.kits = {}), no = (why) => socket.emit('fxKit', { ok: false, op: op, id: id, why: why }), now = Date.now();
    if (op === 'use') { K[id] = (now - (K.at || 0) < 1500 ? K[id] | 0 : 1); if (!K[id]) K[id] = 1; K.at = now; return; }
    if (op !== 'back' && op !== 'drop') return; if (!K[id]) return no('コマンドで出した機体は、アイテムにできません'); if (cbTime(p) > 0) return no('戦闘中は、しまえません（あと ' + Math.ceil(cbTime(p) / 1000) + '秒）'); if (!(p.health > 0)) return no('');
    const x = Number(d.x), y = Number(d.y), z = Number(d.z); if (![x, y, z].every(Number.isFinite) || Math.hypot(p.x - x, p.z - z) > 14) return no('遠すぎます。機体のそばで、もう一度'); const pn = id[0] === 'p', v = { jet: 1, stunt: 2, heavy: 3, scout: 1, gunship: 2, rescue: 3 }[id.split('_')[2]] | 0, H = pn ? null : fxHeli.get(socket.id), S = pn ? fxPlaneLast.get(socket.id) : H && H.pay;   // サーバーが見ている機体と、合っているか
    if (!S || (S.v | 0) !== v || Math.hypot(S.x - x, S.z - z) > 14) return no('機体が見つかりません。少し待ってから、もう一度'); if (pn ? S.rd : H.seats.some(Boolean)) return no('だれかが乗っています');
    K[id] = 0; if (pn) { fxPlaneLast.delete(socket.id); if (fxPlaneSids.delete(socket.id)) socket.to(GAME_ROOM).emit('plGone', { sid: socket.id, boom: 0 }); } socket.emit('fxKit', { ok: true, op: op, id: id }); console.log('[🛩️] ' + p.name + ' が ' + id + ' を' + (op === 'back' ? 'しまった' : '落とした'));
    if (op === 'drop') { fxDropMakeRoom(1); const r = { did: ++fxDropSeq, k: 'i', id: id, n: 1, am: 0, at: '', x: round2(x), y: round2(y), z: round2(z), s: socket.id, src: 'trash', rare: 1, born: now }; fxDrops.set(r.did, r); io.to(GAME_ROOM).emit('fxDropAdd', { list: [fxDropPublic(r)] }); }
  });
  on('fxDropPick', (d) => {   // ★拾う（先に届いた1人だけが拾える）
    const p = players[socket.id];
    const did = d && d.did;
    if (!p || !Number.isInteger(did) || !fxRate(p, 'dropPick', 10, 14)) return;
    const r = fxDrops.get(did);
    if (!r) return;
    if (Math.hypot(p.x - r.x, p.z - r.z) > FX_DROP_PICK_REACH || Math.abs(p.y - r.y) > FX_DROP_PICK_REACH + 4) return;   // 遠すぎる
    if (FX_PROT_RE.test(String(r.id || ''))) p.gotProt = { id: String(r.id).replace(/^item_/, ''), at: Date.now(), used: false };   // ★守るアイテムを拾った：入りきらなくて足元に戻す時だけ、すぐ落とせるように覚える
    fxDrops.delete(did); if (BG_RE.test(r.id)) bgOwn(r.id, p, socket.id);   // ★ver.77：拾った人の物になる
    io.to(GAME_ROOM).emit('fxDropGone', { ids: [did] });
    if (r.k === 'w' && r.wl) { msLend(p, r.id, r.wl); p.wlAt = 0; }   // ★ver.68：⭐
    socket.emit('fxDropGot', { did: did, k: r.k, id: r.id, n: r.n, am: r.am, at: r.at, wl: r.wl | 0, s: r.s === socket.id ? 1 : 0 });
    if (r.src === 'death' && r.k === 'w' && r.s !== socket.id && players[r.s]) {   // 倒された人が落とした武器を、ほかの人が拾った → 落とした人に知らせる
      io.to(r.s).emit('weaponTaken', { weaponId: r.id, thiefName: p.name, fx21: true });
    }
  });

  // ==========================================
  // 🎒 ★ver.77：持ち運びチェスト（中身を見る・入れる・出す・落とす・合体する）
  // ==========================================
  on('fxBag', (d) => {
    const p = players[socket.id]; if (!p || !d || typeof d !== 'object') return; const op = String(d.op || ''), id = String(d.id || '').replace(/^item_/, '').slice(0, 24), q = Math.floor(Number(d.q)) || 0, now = Date.now(), m = BG_RE.exec(id), g = /^pbox([123])$/.exec(id), who = bgMe(p, socket.id);
    const fail = (why) => socket.emit('fxBag', { op: 'no', of: op, id: id, q: q, why: why }), done = (o) => socket.emit('fxBag', bgLog(who, q, o)), of = (k) => bgOf(k, p, socket.id);
    if (op === 'see') {   // 持っている物の、中身の数（なくなっていたら 0）
      if (!BG.ready || !Array.isArray(d.ids) || !fxRate(p, 'bagSee', 1, 5)) return; const L = []; d.ids.slice(0, 90).forEach((x) => { x = String(x || '').replace(/^item_/, ''); if (!BG_RE.test(x)) return; const b = of(x), n = b ? b.it.length : 0; if (b && now - b.t > 86400000) { b.t = now; BG.dirty.add(bgShard(x)); bgSoon(60000); } L.push([x, n, n ? bgRow(b.it[n - 1]) : 0]); }); socket.emit('fxBag', { op: 'see', list: L }); return;
    }
    if (op === 'del') { if (fxRate(p, 'bagDel', 2, 10) && of(id) && !bgHere(id)) bgDel(id); return; }
    if (op === 'chk') { if (!fxRate(p, 'bagChk', 4, 20)) return; const o = BG.log.get(who + '|' + q); socket.emit('fxBag', o || { op: 'no', of: 'chk', q: q, id: id, why: '' }); return; }   // 通信が切れた時：あの操作は、とどいていた？
    if (!fxRate(p, 'bag', 14, 40)) return fail('少しゆっくり'); if (!BG.ready) return fail('サーバーが記録を読みこんでいます。少し待ってから、もう一度'); if (!(p.health > 0)) return fail('いまは使えません'); if (op !== 'get' && duelActive(socket.id)) return fail('決闘の間は使えません');
    if (op === 'mix') {   // 4つを1つに：中身が入っている物は、新しいほうへ中身を移す
      const lv = d.lv === 3 ? 3 : 2, ids = Array.from(new Set((Array.isArray(d.ids) ? d.ids : []).slice(0, 4).map((x) => String(x || '').replace(/^item_/, '')))).filter((x) => { const k = BG_RE.exec(x); return k && (k[1] | 0) === lv - 1; }), it = [];
      if (ids.some(bgHere)) return fail('いま持っていない物がまざっています'); ids.forEach((x) => { const b = of(x); if (b) b.it.forEach((o) => { const s = o.k === 'i' ? it.find((e) => e.k === 'i' && e.id === o.id && e.n + o.n <= 999) : null; if (s) s.n += o.n; else it.push(Object.assign({}, o)); }); });
      if (it.length > BG.cap[lv]) return fail('中身が入りきりません（合わせて ' + it.length + ' 個。入るのは ' + BG.cap[lv] + ' 個）'); const nid = it.length ? bgMake(lv, it, who) : 'pbox' + lv; ids.forEach((x) => { if (of(x)) bgDel(x); }); return done({ op: 'mixed', q: q, id: nid, ids: ids, it: it.map(bgRow), cap: BG.cap[lv] });
    }
    if (!m && !(g && op === 'put')) return fail('それは持ち運びチェストではありません'); if (m && bgHere(id)) return fail('それは、いま手元にありません');
    const view = (k, ex) => { const b = of(k), z = BG_RE.exec(k); return Object.assign({ op: 'view', q: q, id: k, cap: BG.cap[z ? z[1] | 0 : 1], it: b ? b.it.map(bgRow) : [] }, ex || {}); };
    if (op === 'get') { const b = of(id); if (b) b.t = now; socket.emit('fxBag', view(id, { of: 'get' })); return; }
    if (op === 'put') {
      const it = boxItemClean(d.it), lv = (m || g)[1] | 0; if (!it || /^(?:item_)?pbox/.test(it.id)) return fail(it ? '持ち運びチェストの中に、持ち運びチェストは入りません' : 'それは入れられません'); let b = m ? of(id) : null, nid = id;
      const s = b && it.k === 'i' ? b.it.findIndex((o) => o.k === 'i' && o.id === it.id && o.n + it.n <= 999) : -1; if (s < 0 && b && b.it.length >= BG.cap[lv]) return fail('いっぱいです（' + BG.cap[lv] + '個まで）');
      if (it.k === 'w') { it.wl = msStageOf(p, it.id); if (p.lent) delete p.lent[it.id]; } if (!b) { nid = bgMake(lv, [], who); b = BG.m.get(nid); }
      if (s >= 0) { const o = b.it.splice(s, 1)[0]; o.n += it.n; b.it.push(o); } else b.it.push(it); b.t = now; bgTouch(nid); outMinus(p, [it]); return done(view(nid, { of: 'put', from: id }));
    }
    const b = of(id); if (!b || !b.it.length) return socket.emit('fxBag', view(id, { of: op }));
    if (op === 'take') {
      const i = Math.floor(Number(d.i)), it = b.it[i]; if (!it || it.id !== String(d.iid || '')) { fail('もうありません'); socket.emit('fxBag', view(id, { of: 'get', q: 0 })); return; } const n = it.k === 'i' ? Math.max(1, Math.min(it.n, Math.floor(Number(d.n)) || it.n)) : 1, o = Object.assign({}, it, { n: n }); if (n < it.n) it.n -= n; else b.it.splice(i, 1);
      if (o.k === 'w' && o.wl) { msLend(p, o.id, o.wl); p.wlAt = 0; } b.t = now; const r = view(id, { of: 'take', got: bgRow(o) }); if (!b.it.length) bgDel(id); else bgTouch(id); return done(r);
    }
    if (op === 'pop') {   // Q：いちばん新しく入れた物を、足元に落とす
      const x = Number(d.x), y = Number(d.y), z = Number(d.z); if (![x, y, z].every(Number.isFinite) || Math.hypot(x - p.x, z - p.z) > 5 || Math.abs(y - p.y) > 8) return fail('ここには落とせません'); const it = b.it.pop(), L = [], jit = () => round2((Math.random() - 0.5) * 0.6); let n = it.n;
      do { const k = Math.min(99, n); n -= k; L.push({ did: 0, k: it.k, id: it.id, n: k, am: it.am | 0, at: it.at || '', x: round2(x + (L.length ? jit() : 0)), y: round2(y), z: round2(z + (L.length ? jit() : 0)), s: socket.id, src: 'trash', rare: 0, born: now, wl: it.wl | 0 }); } while (n > 0);
      fxDropMakeRoom(L.length); const pub = L.map((r) => { r.did = ++fxDropSeq; fxDrops.set(r.did, r); return fxDropPublic(r); }); io.to(GAME_ROOM).emit('fxDropAdd', { list: pub }); b.t = now; const r = view(id, { of: 'pop', out: bgRow(it) }); if (!b.it.length) bgDel(id); else bgTouch(id); return done(r);
    }
  });
  // ==========================================
  // 🛡️ ★ver.77：防具たて（置く・部位ごとに取る／着せる・全部入れかえ・向き・こわす）
  // ==========================================
  on('fxStand', (d) => {
    const p = players[socket.id]; if (!p || !d || typeof d !== 'object') return; const op = String(d.op || ''), q = Math.floor(Number(d.q)) || 0, no = (why) => socket.emit('fxStand', { op: 'no', of: op, q: q, why: why }), who = bgMe(p, socket.id), ok = (ex) => socket.emit('fxStand', bgLog(who, q, Object.assign({ op: 'ok', of: op, q: q }, ex || {})));
    if (op === 'hello') { if (!fxRate(p, 'stHello', 0.3, 4)) return; socket.emit('fxStand', { op: 'list', list: Array.from(STANDS.values()).map(stPub) }); const k = landKey(p), L = IS_MAIN && k ? stBack.get(k) : null; if (L && L.length) { stBack.delete(k); stSave(); socket.emit('fxStand', { op: 'back', list: L }); } return; }
    if (op === 'chk') { if (!fxRate(p, 'bagChk', 4, 20)) return; const o = BG.log.get(who + '|' + q); socket.emit('fxStand', o || { op: 'no', of: 'chk', q: q, why: '' }); return; }
    if (!fxRate(p, 'stand', 7, 16)) return no('少しゆっくり'); if (!(p.health > 0) || duelActive(socket.id)) return no('いまは使えません'); if (IS_MAIN && !BG.ready) return no('サーバーが記録を読みこんでいます。少し待ってから、もう一度');
    const pr = (a) => /5/.test(a) && !p.owner;   // プリズムは Owner だけ
    if (op === 'put') {
      const x = round2(Number(d.x)), y = round2(Number(d.y)), z = round2(Number(d.z)), a = String(d.a || ''); if (![x, y, z].every(Number.isFinite) || !/^[0-5]{4}$/.test(a) || pr(a)) return no('置けません'); const why = stWhyNot(p, x, y, z); if (why) return no(why); const k = landKey(p) || socket.id; let n = 0; STANDS.forEach((s) => { if (s.ok === k) n++; });
      if (n >= ST_PER) return no('防具たては、1人 ' + ST_PER + ' 個まで置けます'); if (STANDS.size >= ST_MAX) return no('防具たてが多すぎて、もう置けません'); const s = { id: ++stSeq, x: x, y: y, z: z, r: (d.r | 0) & 7, a: a, ok: k, on: String(p.name || '？').slice(0, 24), at: Date.now(), b: stOn(x, y, z) ? 1 : 0 }; STANDS.set(s.id, s); stSend(s); return ok();
    }
    const s = STANDS.get(Math.floor(Number(d.id))); if (!s) return no('もうありません'); if (p.y >= NETHER_Y || !fxNear(p, s.x, s.y + 1, s.z, ST_REACH)) return no('遠すぎます。近づいてください'); const L = landAt(s.x, s.z), i = Math.floor(Number(d.i));
    const set = (k, t) => { s.a = s.a.slice(0, k) + t + s.a.slice(k + 1); };
    if (op === 'take' || op === 'wear' || op === 'swap') { if (L && !landMay(L, p, 'chest', s.x, s.y + 0.1, s.z)) return no(landWho(L, s.x, s.y + 0.1, s.z) + '（さわれません）'); }
    else if (L && !landMay(L, p, 'build', s.x, s.y + 0.1, s.z)) return no(landWho(L, s.x, s.y + 0.1, s.z) + '（こわせません）');
    if (op === 'take') { if (!(i >= 0 && i < 4)) return no(''); const t = s.a[i]; if (t === '0') return no('もうありません'); if (pr(t)) return no('この防具は、Owner だけが取れます'); set(i, '0'); stSend(s); return ok({ i: i, t: t | 0 }); }
    if (op === 'wear') { const t = String(d.t); if (!(i >= 0 && i < 4) || !/^[1-5]$/.test(t) || pr(t) || pr(s.a[i])) return no('着せられません'); const o = s.a[i] | 0; set(i, t); stSend(s); return ok({ i: i, t: o }); }
    if (op === 'swap') { const a = String(d.a || ''); if (!/^[0-5]{4}$/.test(a) || pr(a) || pr(s.a)) return no('入れかえられません'); const o = s.a; s.a = a; stSend(s); return ok({ a: o }); }
    if (op === 'rot') { s.r = (s.r + 1) & 7; stSend(s); return ok(); }
    if (op === 'brk') { if (pr(s.a)) return no('プリズムの防具がのっているので、Owner だけがこわせます'); const a = s.a; stDel(s); return ok({ a: a }); }
  });

  // ---- ★ver.49：土地 ----
  on('fxLandSync', () => { if (LAND_ON && players[socket.id]) landSendTo(socket.id); });
  on('fxLandBuy', (d) => {
    const p = players[socket.id];
    const res = (ok, msg, ex) => socket.emit('fxLandRes', Object.assign({ act: 'buy', ok: ok, msg: msg }, ex || {}));
    if (!p || !d) return;
    if (!LAND_ON) { res(false, 'このワールドでは土地を買えません'); return; }
    if (!landReady) { res(false, landWhy || '土地の記録を読みこみ中です。少しまってから、もう一度'); landLoad().catch(() => {}); return; }
    if (!fxRate(p, 'land', 0.5, 3)) { res(false, '少しまってから、もう一度'); return; }
    let x0 = Math.floor(num(d.x0, -9999, 9999, 0)), x1 = Math.floor(num(d.x1, -9999, 9999, 0)), z0 = Math.floor(num(d.z0, -9999, 9999, 0)), z1 = Math.floor(num(d.z1, -9999, 9999, 0));
    if (x1 < x0) { const t = x0; x0 = x1; x1 = t; } if (z1 < z0) { const t = z0; z0 = z1; z1 = t; }
    const w = x1 - x0, dd = z1 - z0, days = Math.round(Number(d.days));
    if (x0 < LAND.x0 || x1 > LAND.x1 || z0 < LAND.z0 || z1 > LAND.z1) { res(false, '土地エリアの中だけ買えます'); return; }
    if (w < LAND_MIN_SIDE || dd < LAND_MIN_SIDE) { res(false, '1辺は ' + LAND_MIN_SIDE + 'm 以上にしてください'); return; }
    if (w > LAND_MAX_SIDE || dd > LAND_MAX_SIDE) { res(false, '1辺は ' + LAND_MAX_SIDE + 'm までです'); return; }
    const price = landPrice(w, dd, days);
    if (price < 0) { res(false, '期間がおかしいです'); return; }
    const k = landKey(p); let mine = 0; lands.forEach((l) => { if (l.ok === k) mine++; });
    if (mine >= LAND_MAX_PER) { res(false, '土地は1人 ' + LAND_MAX_PER + ' つまでです'); return; }
    const ov = landOverlap(x0, z0, x1, z1, '');
    if (ov) { res(false, ov.on + ' の土地と重なっています'); return; }
    const land = { id: 'L' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36), ok: k, on: String(p.name || '？').slice(0, 24), x0: x0, z0: z0, x1: x1, z1: z1, until: Date.now() + days * LAND_DAY_MS, nm: landName(d.nm, String(p.name || '') + 'の土地'), set: landSet(null), fr: [] };
    const hold = { x0: x0, z0: z0, x1: x1, z1: z1 }; landHold.push(hold);
    const unhold = () => { const i = landHold.indexOf(hold); if (i >= 0) landHold.splice(i, 1); };
    fxGasPost({ action: 'fpsLandBuy', secret: TRADE_SECRET, mode: 'new', uid: p.id, price: price, land: landRow(land) }, 20000).then((j) => {
      unhold();
      if (!j) { res(false, 'GAS から返事がありませんでした。少しして /land で確かめてください'); landReady = false; landLoad().catch(() => {}); return; }
      if (j.status !== 'success') { res(false, String(j.msg || '買えませんでした（KP は減っていません）').slice(0, 120)); return; }
      lands.set(land.id, land); landBroadcast();
      res(true, '🏠 「' + land.nm + '」を買いました！（' + price + ' KP・' + days + '日）', { kp: typeof j.kp === 'number' ? j.kp : undefined, id: land.id });
    }).catch(() => { unhold(); res(false, 'GAS につながりませんでした'); });
  });
  on('fxRoom', (d) => rmOn(socket, d));   // ★ver.80：🔑 土地の中の部屋
  on('fxLandExtend', (d) => {
    const p = players[socket.id], l = d && lands.get(String(d.id || ''));
    const res = (ok, msg, ex) => socket.emit('fxLandRes', Object.assign({ act: 'extend', ok: ok, msg: msg }, ex || {}));
    if (!p) return;
    if (!l || landRole(l, p) !== 2) { res(false, 'あなたの土地ではありません'); return; }
    if (!fxRate(p, 'land', 0.5, 3)) { res(false, '少しまってから、もう一度'); return; }
    const days = Math.round(Number(d.days)), price = landPrice(l.x1 - l.x0, l.z1 - l.z0, days);
    if (price < 0) { res(false, '期間がおかしいです'); return; }
    const until = Math.max(l.until, Date.now()) + days * LAND_DAY_MS;
    if (until > Date.now() + LAND_MAX_DAYS * LAND_DAY_MS) { res(false, '今から ' + LAND_MAX_DAYS + ' 日先までしか延ばせません'); return; }
    fxGasPost({ action: 'fpsLandBuy', secret: TRADE_SECRET, mode: 'extend', uid: p.id, price: price, land: Object.assign(landRow(l), { until: until }) }, 20000).then((j) => {
      if (!j) { res(false, 'GAS から返事がありませんでした。少しして /land で確かめてください'); landReady = false; landLoad().catch(() => {}); return; }
      if (j.status !== 'success') { res(false, String(j.msg || '延長できませんでした（KP は減っていません）').slice(0, 120)); return; }
      if (lands.get(l.id) === l) l.until = until; else { l.until = until; lands.set(l.id, l); }
      landBroadcast();
      res(true, '⏳ 「' + l.nm + '」を ' + days + '日 延長しました（' + price + ' KP）', { kp: typeof j.kp === 'number' ? j.kp : undefined, id: l.id });
    }).catch(() => res(false, 'GAS につながりませんでした'));
  });
  on('fxLandSet', (d) => {   // 名前・設定・許可する人（KP はいらない）。手放す（del）
    const p = players[socket.id], l = d && lands.get(String(d.id || ''));
    if (!p || !l || landRole(l, p) !== 2 || !fxRate(p, 'landset', 1, 4)) { socket.emit('fxLandRes', { act: 'set', ok: false, msg: 'あなたの土地ではありません' }); return; }
    if (d.del) {
      lands.delete(l.id); if (ROOMS.delete(l.id)) rmDirty(); landBroadcast();
      fxGasPost({ action: 'fpsLandSet', secret: TRADE_SECRET, uid: p.id, landId: l.id, del: true }, 15000).catch(() => {});
      socket.emit('fxLandRes', { act: 'del', ok: true, msg: '「' + l.nm + '」を手放しました' });
      return;
    }
    l.nm = landName(d.nm, l.nm); l.set = landSet(d.set); l.fr = landFr(d.fr);
    landBroadcast();
    fxGasPost({ action: 'fpsLandSet', secret: TRADE_SECRET, uid: p.id, landId: l.id, nm: l.nm, set: l.set, fr: l.fr }, 15000).catch(() => {});
    socket.emit('fxLandRes', { act: 'set', ok: true, msg: '✅ 「' + l.nm + '」の設定を保存しました', id: l.id });
  });

  on('fxShop', (d) => shOn(socket, d));   // ★ver.79：🏷️ ショップチェスト
  // ---- ★ver.49：置けるチェスト ----
  const boxNo = (key, why, back) => socket.emit('fxBoxNo', { key: key, why: why, back: back || null });
  const boxCheck = (p, key) => {   // 開けていい？（いいなら fxBoxes の中身、だめなら理由の文字）
    const c = fxParseKey(key), b = c && fxBlocks.get(key);
    if (!b || b.kind !== BOX_KIND) return 'チェストがありません';
    if (p.y >= NETHER_Y || !fxNear(p, c[0] + 0.5, c[1] + 0.5, c[2] + 0.5, BOX_REACH)) return '遠すぎます。近づいてください';
    const L = landAt(c[0] + 0.5, c[2] + 0.5);
    if (L && !landMay(L, p, 'chest', c[0], c[1], c[2])) return landWho(L, c[0], c[1], c[2]) + '（チェストを開けられません）';
    { const s = SHOPS.get(key); if (s && s.ok !== shMe(p, socket.id) && !(L && landRole(L, p) === 2)) return s.on + ' さんのお店です（中身は取れません）'; }   // ★ver.79：🏷️
    let x = fxBoxes.get(key); if (!x) { x = { items: [], view: new Set() }; fxBoxes.set(key, x); }
    return x;
  };
  on('fxBoxOpen', (d) => {
    const p = players[socket.id], c = fxCell(d);
    if (!p || !c || !fxRate(p, 'boxop', 6, 12)) return;
    const key = fxKeyOf(c[0], c[1], c[2]), x = boxCheck(p, key);
    if (typeof x === 'string') { boxNo(key, x); return; }
    const num = MECH.locks.get(key);   // ★ver.79：🔒 南京錠のチェストは、合う鍵を持っている人だけ
    if (num) { const keys = Array.isArray(d.keys) ? d.keys.slice(0, 60).map(String) : [], bad = UID.ready ? keys.find((k) => !UID.reg.has(k)) : undefined;
      if (uidBlocked(p)) { boxNo(key, '番号のちがうかぎを使いすぎました。しばらくしてから、もう一度'); return; } if (bad !== undefined) uidMiss(p, bad, 'チェスト');
      if (keys.indexOf(num) < 0) { x.view.delete(socket.id); socket.emit('fxBoxNo', { key: key, why: '南京錠がかかっています（合う鍵を持っていません）', back: null, locked: true }); return; } }
    x.view.add(socket.id);
    socket.emit('fxBoxView', boxPub(key, x));
  });
  on('fxBoxClose', (d) => { const x = fxBoxes.get(String((d && d.key) || '')); if (x) x.view.delete(socket.id); });
  on('fxBoxPut', (d) => {
    const p = players[socket.id], key = String((d && d.key) || ''), back = d && d.it;
    if (!p || !fxRate(p, 'boxmv', 8, 16)) { boxNo(key, '少しゆっくり', back); return; }
    const x = boxCheck(p, key);
    if (typeof x === 'string') { boxNo(key, x, back); return; }
    if (MECH.locks.has(key) && !x.view.has(socket.id)) { boxNo(key, '南京錠がかかっています', back); return; }   // ★ver.79
    const it = boxItemClean(back);
    if (!it) { boxNo(key, 'それはチェストに入れられません', back); return; }
    { const s = SHOPS.get(key); if (s && (s.k !== it.k || s.id !== it.id)) { boxNo(key, 'お店のチェストには、売っている物だけ入れられます', back); return; } }   // ★ver.79：🏷️ 在庫を足す
    if (BG_RE.test(it.id)) { if (bgHere(it.id)) { boxNo(key, 'それは、いま手元にありません', null); return; } it.id = bgFix(it.id, p, socket.id); it.n = 1; }   // ★ver.77
    if (it.k === 'w') { it.wl = msStageOf(p, it.id); if (p.lent) delete p.lent[it.id]; } else { const m68 = UID_MAP_RE.exec(it.id), q68 = m68 && fxParseKey(key); if (q68 && LAND_ON && landAt(q68[0] + 0.5, q68[2] + 0.5)) maKeep(m68[1]); }   // ★ver.68：⭐🖼️
    const same = it.k === 'i' ? x.items.find((o) => o.k === 'i' && o.id === it.id && o.n + it.n <= 999) : null;
    if (SHOPS.has(key)) shSoon(key);
    if (same) same.n += it.n;
    else { if (x.items.length >= BOX_SLOTS) { boxNo(key, 'チェストがいっぱいです', back); return; } x.items.push(it); }
    x.view.add(socket.id);
    boxTell(key, x);
  });
  on('fxBoxTake', (d) => {
    const p = players[socket.id], key = String((d && d.key) || '');
    if (!p || !fxRate(p, 'boxmv', 8, 16)) return;
    const x = boxCheck(p, key);
    if (typeof x === 'string') { boxNo(key, x); return; }
    if (MECH.locks.has(key) && !x.view.has(socket.id)) { boxNo(key, '南京錠がかかっています'); return; }   // ★ver.79
    if (SHOPS.has(key)) shSoon(key);
    const i = Math.floor(Number(d && d.i)), it = x.items[i];
    if (!it || (d.id && bgMask(it.id) !== bgMask(String(d.id)))) { boxNo(key, 'もうありません（だれかが先に取りました）'); socket.emit('fxBoxView', boxPub(key, x)); return; }
    x.items.splice(i, 1); if (BG_RE.test(it.id)) bgOwn(it.id, p, socket.id); if (it.k === 'w' && it.wl) { msLend(p, it.id, it.wl); p.wlAt = 0; }   // ★ver.68：⭐
    socket.emit('fxBoxGot', { key: key, it: { k: it.k, id: it.id, n: it.n, am: it.am, at: it.at, wl: it.wl | 0 } });
    boxTell(key, x);
  });

  on('hitBot', (d) => {
    if (!d) return;
    const me = players[socket.id];
    if (!me || !(me.health > 0) || fxInSafeTower(me) || mineSafe(me) || !fxBucket(me, 'hitB', 40, 30, 1)) return;   // ★ver.52：鉱山の中からは Bot も撃てない
    if (fxWeaponBlock(me, d.weaponId, 'hitBot')) return;   // ★ver.32
    if (crLocked(socket.id)) return;   // ★ver.61
    if (!pmOk(me, String(d.weaponId || ''))) return;   // ★ver.66
    if (PRO61[String(d.weaponId || '')] && !(proShots.get(socket.id) || []).some((q) => q.w === String(d.weaponId) && Date.now() - q.at < PRO61[q.w].ms + 500)) return;   // ★ver.61
    if (FX_GM_ULT_HIT_RE.test(String(d.weaponId || '')) && !me.gmUlt) return;   // ★ver.52
    const bot = bots.find(b => b.id === d.botId);
    if (!bot || bot.health <= 0) return;
    if (DOMS.length) { const b67 = { x: bot.x, y: bot.y > 500 ? bot.y + 0.85 : bot.y + 0.85 + ((FKM && FKM.hill(bot.x, bot.z)) || 0), z: bot.z }; if (domPeace(me) || domPeace(b67) || (!PRO61[String(d.weaponId || '')] && domSplit(me, b67))) return; }   // ★ver.67：🌀
    if (!ckBot(socket.id, me, bot, String(d.weaponId || '').slice(0, 30), Date.now())) return; nvHot(socket.id, bot.id, true);   // ★ver.72
const wb65 = String(d.weaponId || ''); let dmgIn = num(d.damage, 0, 550, 0); const hpBefore = bot.health;
    if (VHW[wb65]) { const v65 = vhLast.get(socket.id); if (!v65 || Date.now() - v65.rideAt > 12000) return; dmgIn = Math.min(dmgIn, VHW[wb65].one); }   // ★ver.65
    { const s68 = msStageOf(me, wb65); if (s68) dmgIn *= 1 + MS_DMG * s68; msHit(socket.id, wb65, Math.min(dmgIn, hpBefore)); }   // ★ver.68：⭐
    bot.health -= dmgIn; if (bot.as) { const A75 = bot.as; (A75.by = A75.by || {})[socket.id] = (A75.by[socket.id] || 0) + Math.min(dmgIn, hpBefore); if (!A75.cg && !A75.sid && me.asNear) { A75.sid = socket.id; A75.look = 0; } }
    if (bot.mn) { const A79 = bot.mn; A79.by[socket.id] = (A79.by[socket.id] || 0) + Math.min(dmgIn, hpBefore); if (bot.health > 0) mnAngry(bot, socket.id); }   // ★ver.79：🌙
    if (bot.boss) { bot.dmgBy[socket.id] = (bot.dmgBy[socket.id] || 0) + Math.min(dmgIn, hpBefore); bot.lastHitSid = socket.id; }
    if (d.stunMs && !bot.boss) bot.stunnedUntil = Date.now() + num(d.stunMs, 0, 6000, 0);
    const slowB = num(d.slowMs, 0, FX_SLOW_MAX_MS, 0);   // ★ゴッドライフルで撃たれたBotは、しばらく鈍足
    if (slowB > 0 && !bot.boss) bot.slowUntil = Math.max(bot.slowUntil || 0, Date.now() + slowB);
    botHurt(bot, socket.id, me);   // ★ver.70
    socket.to(GAME_ROOM).emit('botHitFlash', { botId: bot.id }); // 本人は既にローカルで点滅済みなので、他の人にだけ知らせる
    if (bot.health <= 0) {
      const attacker = players[socket.id];
      if (bot.as) bot.as.killer = socket.id;   // ★ver.75
      if (bot.mn) bot.mn.killer = socket.id;   // ★ver.79
      if (bot.dg) bot.dg.killer = attacker ? attacker.name : '';   // ★ver.51
      if (!(bot.as && bot.as.cg)) io.emit('botKilled', { botId: bot.id, killerId: socket.id, killerName: attacker ? attacker.name : '???' });   // ★ver.75：つり荷は、Bot をたおした数に入れない
      respawnBotLater(bot);
    } else if (!bot.boss && typeof d.kbX === 'number' && typeof d.kbZ === 'number') {
      const f = num(d.kbForce, 0, BOT_KB_MAX, 2);
      bot.x += num(d.kbX, -1.5, 1.5, 0) * f;
      bot.z += num(d.kbZ, -1.5, 1.5, 0) * f;
      clampBotToWorld(bot);
      if (d.kbVertical) bot.vy = Math.max(bot.vy, Math.min(BOT_UP_MAX, BOT_UP_BASE + f * BOT_UP_RATIO));   // ★上にも吹き飛ぶ
    }
  });

  on('breakCrate', (d) => {
    const crate = d && onlineCrates.find(c => c.id === d.crateId);
    if (!crate || !crate.alive) return;
    crate.alive = false;
    { const bp = players[socket.id]; if (bp) bp.crateAt = Date.now(); if (bp && crate.isRare && Math.hypot(bp.x - crate.x, bp.z - crate.z) < 90) vhDraw(socket.id, 'rare'); }   // ★ver.65：レアな箱 → 戦闘機・戦車の抽選   // ★箱をこわした：すぐあとの「箱の落とし物」に、守るアイテムを出していい（1回だけ）
    io.emit('crateUpdate', onlineCrates);
    if (crate.hw) { vhDraw(socket.id, 'hawaii'); setTimeout(() => { const q = hwSpot(); crate.x = q.x; crate.z = q.z; crate.alive = true; io.emit('crateUpdate', onlineCrates); }, HW_MS); return; }   // ★ver.76：🌺
    if (crate.dg) { setTimeout(() => { crate.alive = true; io.emit('crateUpdate', onlineCrates); }, DG_CRATE_MS); return; }   // ★ver.51：試練の塔の箱は、同じ場所に戻る
    setTimeout(() => {
      const H = FIELD_HALF;
      let x, z;
      do { x = (Math.random() - 0.5) * H * 1.7; z = (Math.random() - 0.5) * H * 1.7; } while (Math.hypot(x - ONLINE_TOWER.x, z - ONLINE_TOWER.z) < 20);
      crate.x = x; crate.z = z; crate.alive = true;
      io.emit('crateUpdate', onlineCrates);
    }, 30000);
  });

  on('kickPlayer', (d) => {   // /kick 名前 理由 時間（★ver.87：Mod から。/staff の「退出」と同じ所を通る）
    const low = String((d && d.targetName) || '').trim().toLowerCase().slice(0, 24); if (!low) return; const sid = Object.keys(players).find((s) => String(players[s].name || '').toLowerCase() === low), f = !sid && FKM ? FKM.byName(low) : null;
    if (d.quiet) {
      (async () => {
        const me0 = players[socket.id]; if (!me0 || !fxRate(me0, 'stf', 1, 6)) return; const lv = await stfNeed(2), me = players[socket.id], no = (m) => socket.emit('stf', { op: 'kick', ok: false, msg: m }); if (!me) return; if (!lv) { no('Mod から使えます'); return; }
        const t = sid && players[sid]; if (sid === socket.id || (!t && !f)) { no('その人は、いまここにいません'); return; } if (!t) { FKM.kick(f.pid); } else { if (lv < 4 && (t.nickReal || t.hid) || (!t.nickReal && (t.stf | 0) >= lv)) { no(t.nickReal || t.hid ? 'うまくできませんでした。少し待ってから、もう一度どうぞ' : '自分と同じか、上のランクの人にはできません'); return; } io.to(sid).emit('youWereKicked', { why: 'owner', quiet: 1, msg: '' }); const s = io.sockets.sockets.get(sid); setTimeout(() => { if (s) s.disconnect(true); }, 400); }
        stfLog(me.nickReal || me.name, lv, '1回弾いた', t ? t.name : f.name, '');
      })().catch((e) => console.error('[kick]', e && e.message)); return;
    }
    stfDo({ op: 'kick', id: sid || (f && f.pid) || '-', text: String((d && d.reason) || '') || '運営の判断', ms: d && d.ms }).catch((e) => console.error('[kick]', e && e.message));
  });

  // ---- ★飛行機の同期：位置・向きなどを、ほかの人にそのまま中継する（数字は範囲内に直す）。最後の状態は、あとから入った人のために覚えておく ----
  let plLastAt = 0;
  // ---- ★ver.24：/hp（Owner だけ）と、不正入手の報告 ----
  on('fxShield', (d) => {   // 自分のシールドの量（/hp で見るため。ほかの人には配りません）
    const p = players[socket.id]; if (!p || !d || typeof d !== 'object' || !fxRate(p, 'shd', 5, 10)) return;
    p.shd = Math.round(num(d.v, 0, 500, 0));
  });
  on('fxReloadReq', (d) => {   // ★ver.54：Owner だけ：/reload 名前 → その人のサイトを再読み込みさせる
    const me = players[socket.id]; if (!me || !fxRate(me, 'reload', 1, 4)) return;
    const name = String((d && d.name) || '').trim().slice(0, 40).toLowerCase();
    (async () => {
      if (!(await fxOwnerRefresh(false))) { socket.emit('fxReloadRes', { ok: false, why: 'Owner だけが使えます' }); return; }
      if (!name) { socket.emit('fxReloadRes', { ok: false, why: '名前がありません（/reload 名前）' }); return; }
      const sids = Object.keys(players).filter((s) => String(players[s].name || '').toLowerCase() === name);
      if (!sids.length) { socket.emit('fxReloadRes', { ok: false, why: 'その名前の人はいません' }); return; }
      sids.forEach((sid) => io.to(sid).emit('fxReloadNow', {}));
      console.log('[reload] ' + me.name + ' → ' + players[sids[0]].name);
      socket.emit('fxReloadRes', { ok: true, name: players[sids[0]].name });
    })().catch((e) => console.error('[reload]', e && e.message));
  });
  on('fxHpAsk', (d) => {   // ★Owner だけ：その人の体力＋シールドを、聞いた本人にだけ返す
    const me = players[socket.id]; if (!me || !fxRate(me, 'hpask', 2, 4)) return;
    const name = String((d && d.name) || '').trim().slice(0, 40).toLowerCase();
    (async () => {
      if (!(await fxOwnerRefresh(false))) { socket.emit('fxHpInfo', { ok: false, why: 'Owner だけが使えます' }); return; }
      if (!name) { socket.emit('fxHpInfo', { ok: false, why: '名前がありません' }); return; }
      const sid = Object.keys(players).find((s) => String(players[s].name || '').toLowerCase() === name);
      if (!sid) { socket.emit('fxHpInfo', { ok: false, why: 'その名前の人はいません' }); return; }
      const t = players[sid];
      socket.emit('fxHpInfo', { ok: true, name: t.name, health: Math.max(0, Math.round(Number(t.health) || 0)), shield: Math.max(0, Math.round(Number(t.shd) || 0)) });
    })().catch((e) => console.error('[hp]', e && e.message));
  });
  on('fxItemCheat', (d) => {   // クライアントが「不正な入手を見つけた」と報告してきた：ログ＋シートに残す。★ver.33：「強い疑い（ext）」の人は、飛行機・ヘリの武器でダメージを出せなくする
    const p = players[socket.id]; if (!p || !d || typeof d !== 'object' || !fxRate(p, 'itemcheat', 0.5, 4)) return;
    const id = String(d.id || '').slice(0, 32), n = Math.round(Number(d.n)) || 0, tot = Math.round(Number(d.total)) || 0;
    console.warn('[不正？] ' + p.name + ' : 不正なアイテム入手の報告: ' + id + ' ×' + n);
    if (p.owner) return;   // Owner の試し用の入手は、記録しない
    const strong = d.ext === true;
    fxCheatLog(p, strong ? '不正アイテム入手（強い疑い）' : '不正アイテム入手（疑い）', id + ' +' + n + (tot ? '（合計' + tot + '）' : '') + (d.fn ? '／' + String(d.fn).slice(0, 80) : ''), WCFG.name);
    if (strong) p.fxItemFlagUntil = Date.now() + FX_ITEMFLAG_MS;
  });
  on('plState', (d) => {
    if (!d || typeof d !== 'object' || !players[socket.id]) return;
    const now = Date.now(); if (now - plLastAt < 50) return; plLastAt = now;
    fxPlaneSids.add(socket.id);
    const pay = { sid: socket.id, x: fxNum(d.x, 1000), y: fxNum(d.y, 1000), z: fxNum(d.z, 1000), yaw: fxNum(d.yaw, 7), pitch: fxNum(d.pitch, 7), roll: fxNum(d.roll, 7), thr: fxNum(d.thr, 1), eng: d.eng ? 1 : 0, lt: d.lt ? 1 : 0, bm: Math.max(0, Math.min(10, Math.floor(Number(d.bm) || 0))), rd: d.rd ? 1 : 0 };
    pay.v = Math.max(0, Math.min(3, Math.floor(Number(d.v) || 0)));   // ★ver.36：亜種（0=ふつう 1〜3）
    fxPlaneLast.set(socket.id, pay);   // ★覚えておく（止まっている飛行機を、あとから入った人にも見せるため）
    { const pp = players[socket.id]; if (pp) pp.plAt = Date.now(); }   // ★ver.58：飛行機に乗っている（爆弾の確認）
    socket.to(GAME_ROOM).emit('plRemote', pay);
  });
  // ---- 🛩️⏳ ★ver.65 ----
  on('fxAfkAsk', () => { if (AFKZ.on && IS_MAIN) socket.emit('fxAfk', { op: 'info', x: AFKZ.x, z: AFKZ.z, h: AFKZ.h, n: AFKS.size }); });
  on('fxVh', async (d) => {
    const p = players[socket.id]; if (!p || !d || typeof d !== 'object' || !fxRate(p, 'vh', 4, 12)) return;
    const op = String(d.op || ''), id = String(d.id || ''), key = vhKey(p), r = vhRec(key), now = Date.now(), me = (o) => socket.emit('fxVh', Object.assign({ op: 'me', g: vhView(vhRec(key)), owner: p.owner ? 1 : 0, ready: VH.loaded || !GAS_URL ? 1 : 0 }, o || {}));
    if (op === 'hi') { me(); vhLast.forEach((v, s) => { if (s !== socket.id && players[s]) socket.emit('vhRemote', v.pay); }); return; }
    if (op === 'call') {   // 呼び出す
      const no = (why, cd) => socket.emit('fxVh', { op: 'call', id: id, ok: 0, why: why, cd: cd || 0 });
      if (!r || !r.o[id]) return no('その機体は、まだ持っていません'); if (!(p.health > 0)) return no('今は呼べません'); if (p.y >= NETHER_Y || duelActive(socket.id) || mineIn(p.x, p.z) || (DG && dgInB(p.x, p.z, 0))) return no('ここでは呼べません');
      if (fxInSafeTower(p)) return no('塔から降りて、外に出てから呼んでください'); if (p.cbUntil > now) return no('戦闘中は呼べません（あと ' + Math.ceil((p.cbUntil - now) / 1000) + ' 秒）');
      const cd = Math.max(0, (r.cd[id] || 0) - now); if (cd > 0) return no('整備中です（あと ' + Math.ceil(cd / 1000) + ' 秒）', cd); socket.emit('fxVh', { op: 'call', id: id, ok: 1, air: d.air ? 1 : 0 }); return;
    }
    if (op === 'cfg') { if (!r || !r.o[id]) return; const c = r.c[id] || (r.c[id] = vhCfg(null)), n = vhCfg(d); c.p = n.p; if (!n.g || c.u.indexOf('g' + n.g) >= 0) c.g = n.g; if (!n.m || c.u.indexOf('m' + n.m) >= 0) c.m = n.m; vhDirty(); const v = vhLast.get(socket.id); if (v && v.pay.i === id) { v.pay.p = c.p; v.pay.g = c.g; v.pay.m = c.m; } me(); return; }
    if (op === 'mod') { if (!r || !r.o[id] || !/^[gm][1-9]$/.test(String(d.v || ''))) return; const c = r.c[id] || (r.c[id] = vhCfg(null)), v = String(d.v); if (c.u.indexOf(v) < 0) c.u.push(v); if (v[0] === 'g') c.g = +v[1]; else c.m = +v[1]; vhDirty(); me({ mod: v }); return; }
    if (op === 'give' || op === 'take') {   // ⛧ Owner だけ
      if (!(await fxOwnerFast(false))) return; const say = (t, ok) => socket.emit('fxVh', { op: 'msg', text: t, ok: ok ? 1 : 0 }), to = String(d.to || '').trim(), lo = to.toLowerCase(), all = id === 'all'; if (!all && !VH_KIND[id]) return say('その名前の機体はありません');
      const sid = !to || to === '@s' ? socket.id : Object.keys(players).find((s) => String(players[s].name).toLowerCase() === lo);
      if (!sid) { if (FKM && FKM.byName(to)) return say(to + ' に「' + (all ? '全部の機体' : VH_NAME[id]) + '」をあげました', 1); return say('「' + to.slice(0, 24) + '」という人は、いま このワールドにいません'); }
      const q = players[sid], L = all ? VH_ALL : [id], nm = sid === socket.id ? '自分' : q.name;
      if (op === 'take') { const t = vhRec(vhKey(q)); L.forEach((k) => { if (t) { delete t.o[k]; delete t.c[k]; } }); vhDirty(); const v = vhLast.get(sid); if (v && L.indexOf(v.pay.i) >= 0) { vhGoneOf(sid, false); io.to(sid).emit('fxVh', { op: 'lost' }); } io.to(sid).emit('fxVh', { op: 'me', g: vhView(t), owner: q.owner ? 1 : 0, ready: 1 }); return say(nm + ' の「' + (all ? '全部の機体' : VH_NAME[id]) + '」を取り上げました', 1); }
      let n = 0; if (all) { const t = vhRec(vhKey(q), true); t.nm = String(q.nickReal || q.name).slice(0, 24); VH_ALL.forEach((k) => { if (!t.o[k]) { t.o[k] = 1; t.c[k] = t.c[k] || vhCfg(null); n++; } }); vhDirty(); io.to(sid).emit('fxVh', { op: 'me', g: vhView(t), owner: q.owner ? 1 : 0, ready: 1, all: n }); }
      else n = vhGive(sid, id, 'owner', asOf(p, p.name)).length;
      console.log('[格納庫] Owner ' + p.name + ' → ' + q.name + ' : ' + id); say(n ? nm + ' に「' + (all ? '全部の機体' : VH_NAME[id]) + '」をあげました' : nm + ' は、もう ★5 まで持っています', n); return;
    }
  });
  let vhAt = 0;
  on('vhState', (d) => {
    const p = players[socket.id]; if (!p || !Array.isArray(d) || d.length < 14) return; const now = Date.now(); if (now - vhAt < 45) return; vhAt = now;
    const id = String(d[0]), r = vhRec(vhKey(p)); if (!VH_KIND[id] || !r || !r.o[id] || (r.cd[id] || 0) > now + 500) return;
    const old = vhLast.get(socket.id), c = r.c[id] || {}, f = Math.floor(fxNum(d[9], 4095)) & 4095, n2 = (v, m) => Math.round(fxNum(v, m) * 100) / 100, n3 = (v, m) => Math.round(fxNum(v, m) * 1000) / 1000;
    const pay = { sid: socket.id, i: id, a: [n2(d[1], 1200), n2(d[2], 1200), n2(d[3], 1200), n3(d[4], 7), n3(d[5], 7), n3(d[6], 7)], s: n2(d[7], 200), th: n2(d[8], 2), f: f, hp: Math.max(0, Math.min(100, Math.round(fxNum(d[10], 100)))), t: [n3(d[11], 7), n3(d[12], 2)], ms: Math.max(0, Math.min(12, Math.floor(fxNum(d[13], 12)))), p: c.p | 0, g: c.g | 0, m: c.m | 0, lv: r.o[id] | 0 };
    if (old && old.pay.i !== id) io.to(GAME_ROOM).emit('vhGone', { sid: socket.id, boom: 0 });
    vhLast.set(socket.id, { pay: pay, at: now, rideAt: f & 1 ? now : (old ? old.rideAt : 0) }); socket.to(GAME_ROOM).emit('vhRemote', pay);
  });
  on('vhGone', (d) => {
    const p = players[socket.id], v = vhLast.get(socket.id); if (!p || !v) return; const boom = !!(d && d.boom), now = Date.now(), cr66 = boom && +d.boom === 2, r = vhRec(vhKey(p)), lh = p.lastHitBy; if (r) r.cd[v.pay.i] = now + (cr66 ? 30000 : boom ? VH_DOWN_CD : VH_BACK_CD);   // ★ver.66：墜落は30秒
    vhGoneOf(socket.id, boom); if (!boom) return;
    const by = lh && now - lh.at < 12000 && lh.sid !== socket.id ? players[lh.sid] : null; if (by) { const br = vhRec(vhKey(by), true); br.k++; vhDirty(); const bv = vhLast.get(lh.sid); io.to(GAME_ROOM).emit('fxVh', { op: 'down', v: p.name, vi: v.pay.i, b: by.name, bs: lh.sid, bi: bv && bv.pay.f & 1 ? bv.pay.i : '', w: String(lh.w || ''), k: br.k }); }
  });
  on('vhFx', (d) => {   // 撃った・ミサイル・フレア・特技など（見た目と、ねらわれた人への知らせ）
    const p = players[socket.id], v = vhLast.get(socket.id); if (!p || !v || !d || typeof d !== 'object' || Date.now() - v.rideAt > 12000 || !fxRate(p, 'vhfx', 24, 40)) return;
    const k = String(d.k || ''), now = Date.now(); if (!/^(g|m|x|b|s|f|sm|sp|lk|st|bm)$/.test(k)) return;
    const o = { k: k, sid: socket.id }, tg = typeof d.tg === 'string' ? d.tg.slice(0, 40) : ''; if (d.o) { o.o = vh3(d.o); if (!o.o) return; } if (d.d) { o.d = vh3(d.d, 400); if (!o.d) return; }
    ['q', 'n', 'w', 'r', 'sp', 'on', 'ms'].forEach((n) => { if (d[n] != null) o[n] = Math.round(fxNum(d[n], 100000) * 100) / 100; }); if (typeof d.s === 'string') o.s = d.s.replace(/[^a-z0-9_]/g, '').slice(0, 12); if (tg) o.tg = tg;
    if (/^(g|m|b|s|sp)$/.test(k)) { p.lastAct = now; p.farAt = now; if (FKM && o.o && (k !== 'g' || Math.random() < 0.3)) FKM.heard({ originX: o.o[0], originY: o.o[1], originZ: o.o[2] }); }
    if (k === 'lk' || k === 'st') { const t = tg && players[tg]; if (!t || !vhLast.has(tg)) return; if (k === 'st') { const lh = t.lastHitBy; if (!lh || lh.sid !== socket.id || now - lh.at > 2500) return; o.ms = Math.max(0, Math.min(4000, o.ms || 0)); } io.to(tg).emit('vhFx', o); return; }
    socket.to(GAME_ROOM).emit('vhFx', o);
  });
  let carLastAt = 0;
  on('carState', (d) => {   // ★ver.36：車（見た目と位置だけ。ダメージはない）
    if (!d || typeof d !== 'object' || !players[socket.id]) return;
    const now = Date.now(); if (now - carLastAt < 50) return; carLastAt = now;
    const pay = { sid: socket.id, x: fxNum(d.x, 1000), y: fxNum(d.y, 1000), z: fxNum(d.z, 1000), yaw: fxNum(d.yaw, 7), pitch: fxNum(d.pitch, 1), sp: Math.max(-60, Math.min(60, Number(d.sp) || 0)), k: Math.max(0, Math.min(2, Math.floor(Number(d.k) || 0))), rd: d.rd ? 1 : 0, lt: d.lt ? 1 : 0, hn: d.hn ? 1 : 0, ps: fxCarSeat.get(socket.id) || '' };
    fxCarLast.set(socket.id, pay);
    socket.to(GAME_ROOM).emit('carRemote', pay);
  });
  on('carGone', () => { const ps = fxCarSeat.get(socket.id); if (ps) { fxCarSeat.delete(socket.id); io.to(ps).emit('carKick', {}); } if (fxCarLast.delete(socket.id)) socket.to(GAME_ROOM).emit('carGone', { sid: socket.id }); });
  // ★ver.37：助手席に乗る・降りる
  const carSeatOff = () => { for (const [o, ps] of fxCarSeat) if (ps === socket.id) { fxCarSeat.delete(o); io.to(o).emit('carPs', { ps: '' }); const car = fxCarLast.get(o); if (car) { car.ps = ''; io.to(GAME_ROOM).emit('carRemote', car); } } };
  on('carBoard', (d) => {
    const o = d && typeof d.o === 'string' ? d.o : '', me = players[socket.id], car = fxCarLast.get(o);
    if (!me || !car || o === socket.id) return socket.emit('carBoardRes', { ok: 0, o: o, msg: '乗れませんでした' });
    if (fxCarSeat.has(o) && fxCarSeat.get(o) !== socket.id) return socket.emit('carBoardRes', { ok: 0, o: o, msg: '助手席にはもう人が乗っています' });
    if (Number.isFinite(me.x) && Number.isFinite(me.z) && Math.hypot(me.x - car.x, me.z - car.z) > 9) return socket.emit('carBoardRes', { ok: 0, o: o, msg: '車から遠すぎます' });
    carSeatOff(); fxCarSeat.set(o, socket.id); car.ps = socket.id;
    socket.emit('carBoardRes', { ok: 1, o: o }); io.to(o).emit('carPs', { ps: socket.id }); io.to(GAME_ROOM).emit('carRemote', car);
  });
  on('carLeave', () => carSeatOff());
  // ★ver.38：ペット（見た目と位置だけを配る。ダメージは飼い主の hitPlayer / hitBot で、いつものチェックを通る）
  let petLastAt = 0;
  on('petState', (d) => {
    if (!d || typeof d !== 'object' || !players[socket.id]) return;
    const now = Date.now(); if (now - petLastAt < 80) return; petLastAt = now;
    const k = typeof d.k === 'string' && /^[a-z]{0,10}$/.test(d.k) ? d.k : '';
    const ps = Math.max(0, Math.min(3, Math.floor(Number(d.ps) || 0)));
    if (!k && !ps) { if (fxPetLast.delete(socket.id)) socket.to(GAME_ROOM).emit('petGone', { sid: socket.id }); return; }
    const pay = { sid: socket.id, k: k, x: fxNum(d.x, 1000), y: fxNum(d.y, 3000), z: fxNum(d.z, 1000), yaw: fxNum(d.yaw, 7),
      an: Math.max(0, Math.min(9, Math.floor(Number(d.an) || 0))), lv: Math.max(1, Math.min(100, Math.floor(Number(d.lv) || 1))), ev: d.ev ? 1 : 0,
      sz: Math.max(50, Math.min(200, Math.floor(Number(d.sz) || 100))), nm: String(d.nm == null ? '' : d.nm).replace(/[<>&"'\\\/\u0000-\u001f]/g, '').slice(0, 12),
      tg: d.tg ? 1 : 0, w: typeof d.w === 'string' && /^[a-z0-9_]{0,30}$/.test(d.w) ? d.w : '', ps: ps, rd: d.rd ? 1 : 0,
      a2: Math.max(0, Math.min(7, Math.floor(Number(d.a2) || 0))), em: Math.max(0, Math.min(63, Math.floor(Number(d.em) || 0))), es: Math.max(0, Math.min(255, Math.floor(Number(d.es) || 0))) };   // ★ver.40
    fxPetLast.set(socket.id, pay);
    socket.to(GAME_ROOM).emit('petRemote', pay);
  });
on('petGone', () => { if (fxPetLast.delete(socket.id)) socket.to(GAME_ROOM).emit('petGone', { sid: socket.id }); });
  // ★ver.39：ペットが、飼い主がたおれた時に落とした武器を拾う（ペットのそばにある、自分が落とした武器だけ。届けるのは飼い主の画面）
  on('petDropPick', (d) => {
    const p = players[socket.id], pet = fxPetLast.get(socket.id), did = d && d.did;
    if (!p || !pet || !pet.k || !Number.isInteger(did) || !fxRate(p, 'dropPick', 10, 14)) return;
    const r = fxDrops.get(did);
    if (!r || r.k !== 'w' || r.src !== 'death' || r.s !== socket.id) return;
    if (Math.hypot(pet.x - r.x, pet.z - r.z) > FX_DROP_PICK_REACH || Math.abs(pet.y - r.y) > FX_DROP_PICK_REACH + 4) return;   // ペットから遠すぎる
    fxDrops.delete(did);
    io.to(GAME_ROOM).emit('fxDropGone', { ids: [did] });
    socket.emit('petDropGot', { did: did, k: r.k, id: r.id, n: r.n, am: r.am, at: r.at });
  });

  on('plGone', (d) => {
    fxPlaneLast.delete(socket.id);
    if (!fxPlaneSids.delete(socket.id)) return;
    socket.to(GAME_ROOM).emit('plGone', { sid: socket.id, boom: d && d.boom ? 1 : 0 });
  });

  // ---- 🚁 ★ver.23：ヘリコプターの同期。位置は中継、席の割り当てはサーバーが決める ----
  let hlLastAt = 0;
  on('hlState', (d) => {
    if (!d || typeof d !== 'object' || !players[socket.id]) return;
    const now = Date.now(); if (now - hlLastAt < 50) return; hlLastAt = now;
    let h = fxHeli.get(socket.id);
    if (!h) { if (fxHeliOf.has(socket.id)) return; h = { pay: null, seats: ['', '', '', ''] }; fxHeli.set(socket.id, h); }
    h.pay = { x: fxNum(d.x, 1000), y: fxNum(d.y, 1000), z: fxNum(d.z, 1000), yaw: fxNum(d.yaw, 7), pitch: fxNum(d.pitch, 7), roll: fxNum(d.roll, 7),
      rot: Math.max(0, Math.min(1, Number(d.rot) || 0)), lt: d.lt ? 1 : 0, ms: Math.max(0, Math.min(10, Math.floor(Number(d.ms) || 0))), hp: Math.max(0, Math.min(100, Math.round(Number(d.hp) || 0))), gr: d.gr ? 1 : 0, v: Math.max(0, Math.min(3, Math.floor(Number(d.v) || 0))) };
    socket.to(GAME_ROOM).emit('hlRemote', hlPayload(socket.id, h));
  });
  on('hlBoard', (d) => {   // 乗りたい：自分のヘリなら操縦席、ほかの人のヘリなら、空いている席（助手席→後部左→後部右）
    const me = players[socket.id]; if (!me || !d || typeof d !== 'object') return;
    if (!fxRate(me, 'hlBoard', 2, 4)) return;
    const osid = String(d.owner || '');
    if (osid === socket.id) {
      if (fxHeliOf.has(socket.id)) return;
      let h = fxHeli.get(socket.id); if (!h) { h = { pay: null, seats: ['', '', '', ''] }; fxHeli.set(socket.id, h); }
      h.seats[0] = socket.id; hlSeatsOut(socket.id, h); return;
    }
    const no = (why) => socket.emit('hlSeat', { seat: -1, why: why });
    const h = fxHeli.get(osid);
    if (!h || !h.pay || !players[osid] || h.seats[0] !== osid) { no('操縦する人がいません'); return; }
    if (fxHeliOf.has(socket.id)) return;
    const mine = fxHeli.get(socket.id); if (mine && mine.seats[0] === socket.id) return;
    try { if (duelActive(socket.id) || duelActive(osid)) { no('決闘中は乗れません'); return; } } catch (e) {}
    if (!h.pay.gr) { no('飛んでいる間は乗れません'); return; }
    if (Math.hypot(me.x - h.pay.x, me.z - h.pay.z) > 22) { no('ヘリから遠すぎます'); return; }
    let i = 0; for (let k = 1; k < 4; k++) { if (!h.seats[k]) { i = k; break; } }
    if (!i) { no('満席です'); return; }
    h.seats[i] = socket.id; fxHeliOf.set(socket.id, osid);
    socket.emit('hlSeat', { owner: osid, seat: i }); hlSeatsOut(osid, h);
  });
  on('hlLeave', () => {   // 降りた（同乗者なら席を空ける／操縦する人なら、同乗者も全員降ろす）
    if (fxHeliOf.has(socket.id)) { hlRiderLeft(socket.id); return; }
    const h = fxHeli.get(socket.id); if (!h || h.seats[0] !== socket.id) return;
    h.seats[0] = ''; hlKickAll(socket.id, h, false); hlSeatsOut(socket.id, h);
  });
  on('hlDmg', (d) => {   // 同乗者が撃たれた → ダメージは機体が受ける（持ち主に教える）
    const osid = fxHeliOf.get(socket.id); if (!osid || !d || typeof d !== 'object') return;
    if (!fxRate(players[socket.id], 'hlDmg', 20, 30)) return;
    const dmg = Math.max(0, Math.min(250, Math.floor(Number(d.dmg) || 0))); if (!dmg) return;
    io.to(osid).emit('hlHit', { dmg: dmg });
  });
  on('hlGone', (d) => {   // ヘリが壊れた・片づけた
    if (!fxHeli.has(socket.id)) return;
    hlOwnerGone(socket.id, d && d.boom ? 1 : 0);
  });

  on('fxDeviceIdAsk', (d) => {   // ★Owner だけ：ユーザー名から DeviceID を調べる。答えは、聞いた本人にだけ返す（ほかの人には送らない）
    const me = players[socket.id];
    const name = String((d && d.targetName) || '').trim().slice(0, 40);
    if (!me || !name) return;
    const reply = (o) => socket.emit('fxDeviceIdResult', o);
    if (!fxRate(me, 'devid', 0.5, 3)) { reply({ ok: false, msg: '少しゆっくり使ってください' }); return; }
    (async () => {
      if (!(await fxOwnerRefresh(true))) { reply({ ok: false, msg: 'Owner だけが使えます' }); return; }   // 毎回、GASでほんとうに確かめる
      const low = name.toLowerCase();
      const sids = Object.keys(players).filter((s) => String(players[s].name).toLowerCase() === low);
      if (sids.length === 1) { const t = players[sids[0]]; reply({ ok: true, name: t.name, deviceId: String(t.id), online: true }); return; }   // オンラインの人は、サーバーの記憶から（GASに聞かない）
      if (sids.length > 1) { reply({ ok: false, msg: '同じ名前の人が複数います' }); return; }
      const mine = players[socket.id];
      if (!mine) return;
      const j = await fxGasPost({ action: 'fpsOwnerWhoIs', id: mine.id, targetName: name });   // オフラインの人は GAS に聞く（GAS側でもOwnerを確認）
      if (j && j.status === 'success' && j.targetId) reply({ ok: true, name: String(j.name || name), deviceId: String(j.targetId), online: false });
      else reply({ ok: false, msg: (j && j.msg) || 'GAS につながりません' });
    })().catch((e) => { console.error('[deviceid]', e && e.message); reply({ ok: false, msg: 'エラーが出ました' }); });
  });

// ---- 👻 Owner／Admin 専用：透明化の管理 ----
on('fxInvis', async (d) => {
  const p = players[socket.id];
  if (!p || !d) return;

  if (!(await fxOwnerFast(false))) {   // ★ver.32：Owner だけ（Admin は使えない）
    socket.emit('fxInvis', { ok: false, msg: 'Owner だけが使えます' });
    return;
  }

  const q = players[socket.id];
  if (!q) return;

  q.invis = !!d.on;

  socket.emit('fxInvis', { ok: true, on: q.invis });

  io.to(GAME_ROOM).emit('playersUpdate', publicPlayers());

  console.log('[透明化]', q.name, q.invis ? 'ON' : 'OFF');
});  
  // ---- ★BAN杖：Owner／Admin が相手をBAN（GAS に書きこんでから、演出を全員に配る） ----
  // ★ver.27：ほかのワールド（メイン⇄個人サーバー）にいる人も BAN できる。その人の世界の中で、いつもの演出をして、上にBANする人の残像（ghost）を出す
  // ★ver.86：運営だと見せない人が BAN する時は、ほかの人には「運営」とだけ出す
  const banSay = (W, same, ev, o) => { const me = players[socket.id]; if (!me || (!me.hid && !me.as)) { W.room(ev, o); return; } const m = Object.assign({}, o); if (m.ownerSid !== undefined && me.hid) m.ownerSid = ''; if (m.ownerName !== undefined) m.ownerName = asOf(me, m.ownerName); if (!same) { W.room(ev, m); socket.emit(ev, o); return; } socket.emit(ev, o); socket.to(GAME_ROOM).emit(ev, m); }, BSELF = { room: (ev, o) => io.to(GAME_ROOM).emit(ev, o) };
  on('fxBanRequest', (d) => {
    if (!d || !players[socket.id]) return;
    const reply = (ok, msg) => socket.emit('fxBanResult', { ok: ok, msg: msg });
    const now = Date.now();

    if (fxBanBusyUntil > now) {
      reply(false, '別のBANの演出中です。少し待ってください');
      return;
    }

    const me = players[socket.id];

    const lv = me.stf | 0;   // ★ver.85
    if (lv < 2) {
      reply(false, 'Mod から使えます');
      return;
    }
    if (lv === 2 && !(Number(d.minutes) >= 1 && Number(d.minutes) <= 10080)) {
      reply(false, 'Mod が止められるのは、7日までです');
      return;
    }

    // ★相手がいる世界（W）と、相手の socket.id。'W|ワールドID|socket.id' ならほかの世界の人、そうでなければこの世界の人
    let W = myBanRef, tsid = null, ghost = false;
    const rawT = String(d.targetId || '');
    if (rawT.indexOf('W|') === 0) {
      const seg = rawT.split('|');
      const ref = seg.length === 3 ? fxWorldRef(seg[1]) : null;
      if (ref && ref.players[seg[2]]) { W = ref; tsid = seg[2]; ghost = (ref !== myBanRef); }
    } else {
      tsid = (rawT && players[rawT]) ? rawT : null;
      if (!tsid) {
        const q = String(d.targetName || '').trim().toLowerCase();
        tsid = Object.keys(players).find(
          s => players[s].name.toLowerCase() === q
        ) || null;
      }
    }

    if (!tsid && FKM) {   // ★ver.85：/fakeplayer の人も、ふつうの人と同じ演出で いなくなる
      const fp = (FKM.person(rawT) && { pid: rawT }) || FKM.byName(String(d.targetName || '')), o = fp && publicPlayers()[fp.pid];
      if (o) { const mm = Math.max(0, Math.min(2628000, Math.floor(Number(d.minutes) || 0))); fxBanBusyUntil = now + FX_BAN_SHOW_MS + 5000; banSay(BSELF, true, 'fxBanStart', { ownerSid: socket.id, ownerName: me.name, targetSid: fp.pid, targetName: o.name, x: o.x, y: o.y, z: o.z, ms: FX_BAN_SHOW_MS, perm: mm === 0, ghost: 0 }); reply(true, '執行します：' + o.name); setTimeout(() => { banSay(BSELF, true, 'fxBanSlam', { ownerSid: socket.id, targetSid: fp.pid, x: o.x, y: o.y, z: o.z, ghost: 0 }); reply(true, 'BANしました：' + o.name + '（' + (mm ? mm + '分）' : '無期限）')); setTimeout(() => FKM.kick(fp.pid), 3600); }, FX_BAN_SHOW_MS); return; }
    }
    if (!tsid) {
      reply(false, 'その人は、もうオンラインにいません');
      return;
    }

    if (!ghost && tsid === socket.id) {
      reply(false, '自分はBANできません');
      return;
    }

    const t = W.players[tsid];
    if (lv < 4 && (t.stf | 0) >= lv) { reply(false, t.nickReal || t.hid ? 'うまくできませんでした。少し待ってから、もう一度どうぞ' : '自分と同じか、上のランクの人はBANできません'); return; }
    const where = ghost ? '〔' + W.name + '〕' : '';

    // ★BAN演出開始時点で、相手の透明化を解除（元の機能を維持）
    if (t.invis) {
      t.invis = false;

      W.to(tsid, 'fxInvis', {
        ok: true,
        on: false,
        auto: true
      });

      W.room('playersUpdate', W.pub());

      console.log('[透明化解除] BAN杖:', t.name);
    }

    // ★BAN杖を使った人（Owner／Admin）自身の透明化も、ここで自動で解除する（/invisoff と同じ）
    if (me.invis) {
      me.invis = false;

      socket.emit('fxInvis', {
        ok: true,
        on: false,
        auto: true
      });

      io.to(GAME_ROOM).emit('playersUpdate', publicPlayers());

      console.log('[透明化解除] BAN杖を使った:', me.name);
    }

    // ★アカウントBAN / IP BAN の選択
    const mode = d.mode === 'ip' && lv > 2 ? 'ip' : 'account';

    if (mode === 'ip' && (!t.ipk || (me.ipk && me.ipk === t.ipk))) {
      reply(
        false,
        me.ipk && me.ipk === t.ipk
          ? 'あなたと同じネットワークの人なので、IP BAN はできません'
          : 'IPが分からないので、IP BAN はできません'
      );
      return;
    }

    const reason = String(d.reason || '')
      .replace(/[\[\]()'"\r\n]/g, '')
      .trim()
      .slice(0, 60);

    const minutes = Math.max(
      0,
      Math.min(2628000, Math.floor(Number(d.minutes) || 0))
    );

    const tName = t.name;
    const tId = t.id;
    const tIpk = t.ipk;
    const pos = { x: t.x, y: t.y, z: t.z };

    fxBanBusyUntil = now + FX_BAN_SHOW_MS + 14000;
    t.banLock = now + FX_BAN_SHOW_MS + 20000;

    // ★本人確認とBANの書きこみは、演出と同時に、裏で進める
    const task = (async () => {
      await fxBanAuthorityRefresh(true); if (!(((players[socket.id] || {}).stf | 0) >= 2)) {
        return { ok: false, msg: 'Mod から使えます' };
      }

      const j = await fxGasPost({
        action: 'fpsOwnerBan',
        id: me.id,
        targetId: tId,
        reason: reason,
        minutes: minutes
      });

      if (!j || j.status !== 'success') {
        return {
          ok: false,
          msg: (j && j.msg) || 'GAS につながりません（GAS_URL を確かめてください）'
        };
      }

      return { ok: true };
    })().catch((e) => {
      console.error('[ban]', e && e.message);
      return { ok: false, msg: 'エラーが出ました' };
    });

    // ghost＝1 の時は、BANする人はこの世界にいない：受け取った側が、上に「残像」を出す
    banSay(W, !ghost, 'fxBanStart', {
      ownerSid: socket.id,
      ownerName: me.name,
      targetSid: tsid,
      targetName: tName,
      x: pos.x,
      y: pos.y,
      z: pos.z,
      ms: FX_BAN_SHOW_MS,
      perm: minutes === 0,
      ghost: ghost ? 1 : 0
    });

    reply(
      true,
      '執行します：' + tName + where + (mode === 'ip' ? '（IP BAN）' : '')
    );

    setTimeout(async () => {
      const r = await task;

      if (!r.ok) {
        const tt = W.players[tsid];
        if (tt) tt.banLock = 0;

        fxBanBusyUntil = 0;
        W.room('fxBanAbort', {});
        reply(false, r.msg);
        return;
      }

      fxOwnerCache.delete(String(tId).trim());

      // ★IP BANの場合は、そのIPをBANリストに追加
      if (mode === 'ip') {
        ipBanAdd(tIpk, minutes, reason, me, tName);
      }

      banSay(W, !ghost, 'fxBanSlam', {
        ownerSid: socket.id,
        targetSid: tsid,
        x: pos.x,
        y: pos.y,
        z: pos.z,
        ghost: ghost ? 1 : 0
      });

      reply(
        true,
        'BANしました：' + tName + where +
        (mode === 'ip' ? '（IP BAN・' : '（') +
        (minutes ? minutes + '分）' : '無期限）')
      );

      setTimeout(() => {
        W.to(tsid, 'fxBanKill', {});
      }, 600);

      setTimeout(() => {
        W.disc(tsid);

        // ★IP BANの場合、同じIPの接続も切断
        if (mode === 'ip') {
          ipKickAll(tIpk);
        }
      }, 3600);

    }, FX_BAN_SHOW_MS);
  });
  // ---- ★ver.27：Owner の BAN杖に、ほかのワールドにいる人の一覧を送る（メイン⇄個人サーバー） ----
  on('fxPWAsk', () => {
    const me = players[socket.id];
    if (!me || (!me.owner && !me.admin) || !fxRate(me, 'pwask', 1, 4)) return;
    socket.emit('fxPWList', { list: fxOtherWorldPlayers(myBanRef) });
  });

  // ---- ★BAN杖：Owner が Bot をBAN（演出はクライアントだけ。ここでは、Bot を死んだ扱いにするだけ） ----
  on('fxBanBot', (d) => {
    const me = players[socket.id];
    if (!me || !me.owner || !d || !fxRate(me, 'banBot', 2, 3)) return;
    const bot = bots.find(b => b.id === d.botId);
 if (!bot || bot.health <= 0 || bot.boss) return;
    bot.health = 0;
    io.emit('botKilled', { botId: bot.id, killerId: null, killerName: '⛧ BAN杖' });
    respawnBotLater(bot);
  });

  // ---- ★トレード（/trade） ----
  const trdGet = (d, phases) => { const tr = d && trades.get(String(d.tid)); if (!tr || tr.dead || (tr.a !== socket.id && tr.b !== socket.id)) return null; if (phases && phases.indexOf(tr.phase) < 0) return null; return tr; };
  on('trdRequest', (d) => {
    const me = players[socket.id]; if (!me || !d || !fxRate(me, 'trdReq', 1, 3)) return;
    const reply = (msg) => socket.emit('trdMsg', { msg: msg });
    const tsid = String(d.targetSid || ''), t = players[tsid] || (FKM ? FKM.person(tsid) : null);   // ★ver.45：偽物プレイヤーへの申請は、返事をしない人と同じに時間切れになる
    if (!t) { reply('その人は、もうオンラインにいません'); return; }
    if (tsid === socket.id) { reply('自分とはトレードできません'); return; }
    if (tradeOf.has(socket.id)) { reply('すでにトレード中（または申請中）です'); return; }
    if (tradeOf.has(tsid)) { reply(t.name + ' は、ほかのトレード中です'); return; }
    const tr = { id: 't' + (++trdSeq) + '_' + Math.random().toString(36).slice(2, 7), a: socket.id, b: tsid, phase: 'invite', offer: {}, ok: {}, lockedOk: {}, cdAt: 0, cdTimer: null, lockTimer: null, inviteTimer: null, dead: false };
    tr.offer[tr.a] = { items: [], kp: 0 }; tr.offer[tr.b] = { items: [], kp: 0 }; tr.ok[tr.a] = false; tr.ok[tr.b] = false;
    trades.set(tr.id, tr); tradeOf.set(tr.a, tr.id); tradeOf.set(tr.b, tr.id);
    tr.inviteTimer = setTimeout(() => { tr.inviteTimer = null; if (tr.phase === 'invite') trdEnd(tr, { [tr.a]: t.name + ' からの返事がなかったので、申請は取り消されました', [tr.b]: '' }); }, TRD_INVITE_MS);
    io.to(tsid).emit('trdInvite', { tid: tr.id, fromName: me.name });
    reply(t.name + ' にトレード申請を送りました（' + (TRD_INVITE_MS / 1000) + '秒以内に承認されると、画面が開きます）');
  });
  on('trdAccept', (d) => {
    const tr = trdGet(d, ['invite']); if (!tr || tr.b !== socket.id) { if (d) socket.emit('trdMsg', { msg: 'その申請は、もう無効です' }); return; }
    clearTimeout(tr.inviteTimer); tr.inviteTimer = null; tr.phase = 'open';
    io.to(tr.a).emit('trdOpen', { tid: tr.id, peerName: trdName(tr.b) });
    io.to(tr.b).emit('trdOpen', { tid: tr.id, peerName: trdName(tr.a) });
  });
  on('trdDecline', (d) => {
    const tr = trdGet(d, ['invite']); if (!tr || tr.b !== socket.id) return;
    trdEnd(tr, { [tr.a]: trdName(tr.b) + ' がトレードを断りました' });
  });
  on('trdOffer', (d) => {
    const me = players[socket.id]; const tr = trdGet(d, ['open']); if (!tr || !me || !fxRate(me, 'trdOff', 8, 14)) return;
    const next = trdCleanOffer(d.items, d.kp);
    if (!me.owner) next.items = next.items.filter((x) => !FX_RESTRICTED_RE.test(x.id));

    if (JSON.stringify(next) === JSON.stringify(tr.offer[socket.id])) return;   // ★内容が同じなら何もしない（「承認」を押す直前にも最新の内容が送られてくるので、ここで相手の承認を消さないように）
    tr.offer[socket.id] = next;
    tr.ok[tr.a] = false; tr.ok[tr.b] = false; trdClear(tr);   // 内容が変わったら、承認もカウントダウンもやり直し
    trdPush(tr);
  });
  on('trdOk', (d) => {
    const tr = trdGet(d, ['open']); if (!tr) return;
    tr.ok[socket.id] = !!d.ok;
    if (!tr.ok[socket.id]) { trdClear(tr); }
    else if (tr.ok[tr.a] && tr.ok[tr.b]) {
      const e = (o) => o.items.length === 0 && o.kp === 0;
      if (e(tr.offer[tr.a]) && e(tr.offer[tr.b])) { tr.ok[tr.a] = false; tr.ok[tr.b] = false; [tr.a, tr.b].forEach((s) => io.to(s).emit('trdMsg', { msg: 'ふたりとも何も出していないので、交換できません' })); }
      else trdStartCountdown(tr);
    }
    trdPush(tr);
  });
  on('trdCancel', (d) => {
    const tr = trdGet(d, ['invite', 'open', 'locking']); if (!tr) return;
    const o = trdOther(tr, socket.id), nm = trdName(socket.id);
    trdEnd(tr, { [o]: nm + ' がトレードを中止しました' });
  });
  on('trdLocked', (d) => {
    const tr = trdGet(d, ['locking']); if (!tr) return;
    if (!d.ok) { const nm = trdName(socket.id), o = trdOther(tr, socket.id), why = String(d.msg || '').slice(0, 80); tr.lockedOk[socket.id] = false; trdEnd(tr, { [socket.id]: 'トレードできませんでした：' + why, [o]: nm + ' 側でトレードできませんでした（' + why + '）' }); return; }
    tr.lockedOk[socket.id] = true;
    if (tr.lockedOk[tr.a] === true && tr.lockedOk[tr.b] === true) trdFinish(tr).catch((e) => { console.error('[trade]', e && e.message); trdEnd(tr, { [tr.a]: 'エラーでトレードを取りやめました', [tr.b]: 'エラーでトレードを取りやめました' }); });
  });

  on('grantOrbital', (d) => {
    const me = players[socket.id];
    if (!me || !me.owner) return;   // ★Ownerだけ
    const targetName = String((d && d.targetName) || '').trim().toLowerCase();
    const orbitalType = String((d && d.orbitalType) || '').trim();
    if (!isOrbitalType(orbitalType)) return;
    const targetSid = Object.keys(players).find(sid => players[sid].name.toLowerCase() === targetName);
    if (targetSid) io.to(targetSid).emit('orbitalGranted', { orbitalType: orbitalType, granterName: asOf(me, me.name) });
  });

  on('wingFw', () => {   // ★ver.82：🎆 ウィングで花火を使った音（鳴らすかどうかは、受け取った人の設定しだい）
    const p = players[socket.id]; if (!p || p.invis || !p.isGliding || !(p.health > 0) || !fxRate(p, 'wingFw', 1.2, 4)) return;
    socket.to(GAME_ROOM).emit('wingFw', { id: socket.id, x: round2(p.x), y: round2(p.y), z: round2(p.z) });
  });
  on('meleeSwing', (d) => {
    const pa = players[socket.id]; if (pa) pa.lastAct = Date.now();
    if (pa && fxWeaponBlock(pa, d && d.weaponId, 'meleeSwing')) return;   // ★ver.32
    if (crLocked(socket.id)) return;   // ★ver.61
    if (!pmOk(pa, String((d && d.weaponId) || ''))) return;   // ★ver.66
    if (pa) ckOf(socket.id).sw = Date.now();   // ★ver.72：振った記録
    socket.to(GAME_ROOM).emit('remoteMeleeSwing', { id: socket.id, weaponId: d && d.weaponId });
  });

  // ---- 防具の共有（"3,2,0,1" のような短い文字列。0＝なし、1〜3＝ランク、4＝ネザライト）----
  on('fxArmor', (d) => {
    const p = players[socket.id];
    const code = String((d && d.code) || '');
    if (!p || !/^[0-4],[0-4],[0-4],[0-4]$/.test(code)) return;
    p.armor = code;
  });

  // ---- コスチュームの共有（"wing_angel|aura_star|head_halo" のように「羽|キラキラ|頭」。からっぽは「なし」）----
  on('fxCostume', (d) => {
    const p = players[socket.id];
    const code = String((d && d.code) || '');
    if (!p || !fxRate(p, 'costume', 1, 4) || !/^[a-z0-9_]{0,24}\|[a-z0-9_]{0,24}\|[a-z0-9_]{0,24}$/.test(code)) return;
    p.costume = code;
  });

  // ---- ハワイの宝箱 ----
  on('fxChestSync', () => {
    socket.emit('fxChestState', { open: fxOpenChestIds() });
  });
  on('fxChestOpen', (d) => {
    const id = d && d.id;
    if (!players[socket.id] || !Number.isInteger(id) || id < 0 || id >= FX_CHEST_COUNT) return;
    const chest = fxChests[id];
    if (chest.open) { socket.emit('fxChestDenied', { id: id }); return; }   // 先に誰かが開けていた
    chest.open = true;
    chest.reopenAt = Date.now() + FX_CHEST_RESPAWN_MS;
    socket.emit('fxChestGranted', { id: id });                              // 開けた本人にだけ「中身をどうぞ」
    vhDraw(socket.id, 'hawaii');   // ★ver.65
    io.emit('fxChestState', { open: fxOpenChestIds() });                    // 全員に「開いた」と知らせる
  });

  // ---- ネザーの宝箱（ハワイの宝箱と同じしくみ。番号は 0〜FX_NCHEST_COUNT-1）----
  on('fxNChestSync', () => {
    socket.emit('fxNChestState', { open: fxNChestList() });
  });
  on('fxNChestOpen', (d) => {
    const id = d && d.id;
    const p = players[socket.id];
    if (!p || !Number.isInteger(id) || id < 0 || id >= FX_NCHEST_COUNT) return;
    const chest = fxNChests[id];
    if (p.y < NETHER_Y) { socket.emit('fxNChestDenied', { id: id, why: 'far' }); return; }   // ネザーにいない人は開けられない
    if (chest.open) { socket.emit('fxNChestDenied', { id: id, why: 'taken' }); return; }      // 先に誰かが開けていた
    chest.open = true;
    chest.reopenAt = Date.now() + (chest.rare ? FX_NCHEST_RARE_RESPAWN_MS : FX_NCHEST_RESPAWN_MS);
    socket.emit('fxNChestGranted', { id: id, rare: chest.rare });    // 開けた本人にだけ「中身をどうぞ」
    if (chest.rare) vhDraw(socket.id, 'nether');   // ★ver.65
    io.emit('fxNChestState', { open: fxNChestList() });              // 全員に「開いた」と知らせる
  });

  // ---- 設置物（銃台座・地雷）----
  on('fxPlacedSync', () => {
    socket.emit('fxPlacedList', { list: Object.values(fxPlaced).map(fxPlacedInfo) });
  });
  on('fxPlace', (d) => {
    const p = players[socket.id];
    if (!p || !d) return;
    const kind = d.kind === 'turret' ? 'turret' : (d.kind === 'mine' ? 'mine' : null);
    const x = Number(d.x), y = Number(d.y), z = Number(d.z);
    if (!kind || !Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z) || Math.abs(x) > WORLD_HALF + 10 || Math.abs(z) > WORLD_HALF + 10 || y < -5 || y > PLACE_MAX_Y) {
      socket.emit('fxPlaceDenied', { kind: kind || 'mine', reason: '場所が正しくありません' }); return;
    }
    if (DG && dgInB(x, z, 1)) { socket.emit('fxPlaceDenied', { kind: kind, reason: '⚔️ 試練の塔の中には置けません' }); return; }   // ★ver.51
    if (afkIn(x, z)) { socket.emit('fxPlaceDenied', { kind: kind, reason: 'AFK ZONE の中には置けません' }); return; }   // ★ver.65
    if (mineIn(x, z)) { socket.emit('fxPlaceDenied', { kind: kind, reason: '⛏️ 鉱山には置けません' }); return; }   // ★ver.52
    const lim = kind === 'turret' ? FX_MAX_TURRETS : FX_MAX_MINES;
    if (fxPlacedOwnedCount(socket.id, kind) >= lim) {
      socket.emit('fxPlaceDenied', { kind: kind, reason: (kind === 'turret' ? '銃台座は' : '地雷は') + lim + '個までです' }); return;
    }
    const o = { id: 'p' + (++fxPlacedSeq), kind: kind, ownerSid: socket.id, ownerName: String(p.name || 'プレイヤー').slice(0, 24), x: x, y: y, z: z, hp: kind === 'turret' ? FX_TURRET_HP : 1, gun: null };
    fxPlaced[o.id] = o;
    io.emit('fxPlacedAdd', { obj: fxPlacedInfo(o) });
  });
  on('fxMount', (d) => {   // 銃を付ける／外す（持ち主だけ）
    const o = d && fxPlaced[d.id];
    if (!o || o.ownerSid !== socket.id || o.kind !== 'turret') return;
    const gun = (d.gun === null || d.gun === undefined || d.gun === '') ? null : String(d.gun);
    if (gun !== null && !/^[a-z0-9_]{1,24}$/.test(gun)) return;
    o.gun = gun;
    io.emit('fxPlacedUpdate', { id: o.id, gun: o.gun });
  });
  on('fxRemove', (d) => {   // 撤去（持ち主だけ）
    const o = d && fxPlaced[d.id];
    if (!o || o.ownerSid !== socket.id) return;
    delete fxPlaced[o.id];
    io.emit('fxPlacedRemove', { id: o.id, reason: 'removed' });
  });
  on('fxHitPlaced', (d) => {   // 台座へのダメージ（持ち主以外）
    const o = d && fxPlaced[d.id];
    const me = players[socket.id];
    if (!o || !me || o.kind !== 'turret' || o.ownerSid === socket.id) return;
    const dmg = Math.min(FX_MAX_HIT_PER_SHOT, Math.max(0, Number(d.damage) || 0));
    if (dmg <= 0) return;
    o.hp -= dmg;
    if (o.hp <= 0) {
      delete fxPlaced[o.id];
      io.emit('fxPlacedRemove', { id: o.id, reason: 'destroyed', byId: socket.id, byName: me.name });
    } else {
      io.emit('fxPlacedHp', { id: o.id, hp: o.hp });
    }
  });
  on('fxMineTrigger', (d) => {   // 地雷が踏まれた（step）／持ち主のところにBotが来た（bot）／誘爆（chain）
    const o = d && fxPlaced[d.id];
    const me = players[socket.id];
    if (!o || o.kind !== 'mine' || !me) return;
    if (d.why === 'bot') { if (o.ownerSid !== socket.id) return; }
    else if (d.why === 'step') { if (o.ownerSid === socket.id || Math.hypot(me.x - o.x, me.z - o.z) > 7) return; if (players[o.ownerSid] && tmAlly(players[o.ownerSid], me)) return; }
    else if (d.why === 'chain') { if (Math.hypot(me.x - o.x, me.z - o.z) > 60) return; }
    else return;
    delete fxPlaced[o.id];
    const nowM = Date.now();   // 爆発に巻きこまれた人は「この地雷の持ち主に倒された」と覚えておく
    for (const s of Object.keys(players)) { const q = players[s]; if (Math.hypot(q.x - o.x, q.z - o.z) < 14) q.lastHitBy = { sid: o.ownerSid, at: nowM }; }
    io.emit('fxMineBoom', { id: o.id, x: o.x, y: o.y, z: o.z, ownerId: o.ownerSid, ownerName: o.ownerName, victimId: socket.id });
  });
  on('fxTAim', (d) => {   // 台座の頭の向き（他の人の画面で回して見せるため）
    const o = d && fxPlaced[d.id];
    if (!o || o.ownerSid !== socket.id || o.kind !== 'turret' || !Number.isFinite(d.yaw) || !Number.isFinite(d.pitch)) return;
    socket.to(GAME_ROOM).emit('fxTAimRelay', { id: o.id, yaw: d.yaw, pitch: d.pitch });
  });
  on('fxTBotHit', (d) => {   // タレット・地雷がBotに当たった（倒しても、誰にも報酬は出ません）
    if (!players[socket.id] || !d) return;
    const bot = bots.find(b => b.id === d.botId);
    if (!bot || bot.health <= 0) return;
    bot.health -= Math.min(80, Math.max(0, Number(d.damage) || 0));
    socket.to(GAME_ROOM).emit('botHitFlash', { botId: bot.id });
    if (bot.health <= 0) {
      io.emit('botKilled', { botId: bot.id, killerId: null, killerName: '🛠️ 設置物' });
      respawnBotLater(bot);
    }
  });

  // ---- ブロック（⑲）：置く・壊す・爆発で壊れる／マップの建物を壊す ----
  on('fxBlockSync', () => {   // いまの全部を教えて（参加した時・つなぎ直した時・食い違った時）
    socket.emit('fxBlockList', fxBlockSnapshot());
    socket.emit('fxLockList', { keys: Array.from(MECH.locks.keys()) });   // ★ver.57
    socket.emit('fxFrameList', { list: frameList() });   // ★ver.58
    socket.emit('fxSignList', { list: signList() });     // ★ver.59
  });
  on('fxBlockPlace', (d) => {
        if (!IS_MAIN && !WCFG.blocks) { const c0 = fxCell(d); if (c0) socket.emit('fxBlockDenied', { act: 'place', x: c0[0], y: c0[1], z: c0[2], reason: 'このサーバーではブロックを使えません' }); return; }
    const p = players[socket.id], c = fxCell(d);
    if (!p || !c) return;
    const deny = (why) => socket.emit('fxBlockDenied', { act: 'place', x: c[0], y: c[1], z: c[2], reason: why });
    const kind = (d && typeof d.kind === 'string') ? d.kind : '';   // 文字だけ受け付ける（数字などは種類として認めない）
    if (!FX_BLOCK_KIND_RE.test(kind)) { deny('ブロックの種類が正しくありません'); return; }
    if (!fxRate(p, 'place', 10, 14)) { deny('速すぎます。少しゆっくり置いてください'); return; }
    const why = fxPlaceWhyNot(p, socket.id, c[0], c[1], c[2], kind);
    if (why) { deny(why); return; }
    const b = fxBlockAddNow(socket.id, p, c[0], c[1], c[2], kind);
    io.emit('fxBlockAdd', { x: b.x, y: b.y, z: b.z, kind: b.kind, by: b.ownerName });   // 置いた本人にも届く（本人の画面の「予想」を確かなものにする）
    try { mechAfterPlace(b); } catch (e) { console.error('[mech]', e && e.message); }   // ★ver.57
  });
  on('fxBlockBreak', (d) => {   // つるはしで壊した
    const p = players[socket.id], c = fxCell(d);
    if (!p || !c || !fxRate(p, 'break', 12, 16)) return;
    const key = fxKeyOf(c[0], c[1], c[2]), b = fxBlocks.get(key);
    if (!b) return;   // もう無い（誰かが先に壊した）
    { const L = landAt(c[0] + 0.5, c[2] + 0.5); if (L && !landMay(L, p, 'build', c[0], c[1], c[2])) { socket.emit('fxBlockDenied', { act: 'break', x: c[0], y: c[1], z: c[2], kind: b.kind, reason: landWho(L, c[0], c[1], c[2]) + '（こわせません）' }); return; } }   // ★ver.49
    if (p.y >= NETHER_Y || !fxNear(p, c[0] + 0.5, c[1] + 0.5, c[2] + 0.5, FX_BLOCK_REACH)) {
      socket.emit('fxBlockDenied', { act: 'break', x: c[0], y: c[1], z: c[2], kind: b.kind, reason: '遠すぎます。近づいてください' });
      return;
    }
    if (FRAME_RE.test(b.kind) && !frameCan(FRAMES.get(key), p, socket.id)) { socket.emit('fxBlockDenied', { act: 'break', x: c[0], y: c[1], z: c[2], kind: b.kind, reason: '中の物を飾った人しか、この額縁は壊せません' }); return; }   // ★ver.58
    fxBlockRemoveKey(key);
    io.emit('fxBlockRemove', { keys: [key], fx: true });
    try { mechAfterBreak(b, socket); } catch (e) { console.error('[mech]', e && e.message); }   // ★ver.57
  });
  // ★ver.57：ドア・カーテン・レバーを使う（だれでも。南京錠のドアは、合う鍵の人だけ）
  on('fxUse', (d) => {
    const p = players[socket.id], c = fxCell(d);
    if (!p || !c || !fxRate(p, 'use', 6, 8)) return;
    const res = (ok, why, extra) => socket.emit('fxUseRes', Object.assign({ ok: !!ok, why: String(why || ''), x: c[0], y: c[1], z: c[2] }, extra || {}));
    if (p.y >= NETHER_Y || !fxNear(p, c[0] + 0.5, c[1] + 0.5, c[2] + 0.5, FX_BLOCK_REACH)) { res(false, '遠すぎます。近づいてください'); return; }
    const b = fxBlocks.get(fxKeyOf(c[0], c[1], c[2])); if (!b) { res(false, ''); return; }
    const out = mechOut(), dr = mkDoor(b.kind), cu = mkCur(b.kind);
    if (dr) {
      const ly = dr.top ? b.y - 1 : b.y, num = MECH.locks.get(fxKeyOf(b.x, ly, b.z));
      if (num) { const keys = Array.isArray(d.keys) ? d.keys.slice(0, 60).map(String) : [], bad68 = UID.ready ? keys.find((k) => !UID.reg.has(k)) : undefined;
        if (uidBlocked(p)) { res(false, '🔒 番号のちがうかぎを使いすぎました。しばらくしてから、もう一度', { locked: true }); return; } if (bad68 !== undefined) uidMiss(p, bad68, 'ドア');   // ★ver.68：🔢
        if (keys.indexOf(num) < 0) { res(false, '🔒 鍵がかかっています（合う鍵を持っていません）', { locked: true }); return; } }
      const open = !dr.open;
      [[ly, false], [ly + 1, true]].forEach((e) => { const bb = fxBlocks.get(fxKeyOf(b.x, e[0], b.z)), m = bb && mkDoor(bb.kind); if (m && m.ax === dr.ax && m.top === e[1]) { bb.kind = doorKind(open, e[1], dr.ax); out.add.push(bb); } });
      mechTouch(out, b.x, b.z); mechFlush(out); res(true, open ? 'open' : 'close', { door: true }); return;
    }
    if (cu) {   // つながっている同じ色・同じ向きのカーテンを、まとめて
      const open = !cu.open, seen = new Set([fxKeyOf(b.x, b.y, b.z)]), q = [b], list = [];
      const dirs = cu.ax === 'x' ? [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]] : [[0, 0, 1], [0, 0, -1], [0, 1, 0], [0, -1, 0]];
      while (q.length && list.length < 64) {
        const x = q.shift(); list.push(x);
        dirs.forEach((a) => { const k = fxKeyOf(x.x + a[0], x.y + a[1], x.z + a[2]); if (seen.has(k)) return; const bb = fxBlocks.get(k), m = bb && mkCur(bb.kind); if (m && m.c === cu.c && m.ax === cu.ax && m.open === cu.open) { seen.add(k); q.push(bb); } });
      }
      list.forEach((bb) => { bb.kind = 'b_ct' + (open ? 'o' : '') + '_' + cu.c + '_' + cu.ax; out.add.push(bb); mechTouch(out, bb.x, bb.z); });
      mechFlush(out); res(true, open ? 'open' : 'close'); return;
    }
    if (b.kind === 'b_lever' || b.kind === 'b_lever1') {
      b.kind = b.kind === 'b_lever' ? 'b_lever1' : 'b_lever'; out.add.push(b); mechTouch(out, b.x, b.z);
      pisAround(b.x, b.y, b.z, out); mechFlush(out); res(true, b.kind === 'b_lever1' ? 'on' : 'off'); return;
    }
    res(false, '');
  });
  // ★ver.57：南京錠を付ける（set）／鍵で外す（take）
  on('fxLock', (d) => {
    const p = players[socket.id], c = fxCell(d);
    if (!p || !c || !d || !fxRate(p, 'lock', 3, 5)) return;
    const op = d.op === 'take' ? 'take' : 'set', num = String(d.num || '');
    const res = (ok, why) => socket.emit('fxLockRes', { ok: !!ok, why: String(why || ''), op: op, num: num });
    if (!/^\d{6}$/.test(num) || uidBlocked(p)) { res(false, '番号が正しくありません'); return; }
    if (UID.ready && !UID.reg.has(num)) { uidMiss(p, num, op === 'set' ? '付ける' : '外す'); res(false, 'その番号の南京錠・かぎは、ありません'); return; }   // ★ver.68：🔢
    if (p.y >= NETHER_Y || !fxNear(p, c[0] + 0.5, c[1] + 0.5, c[2] + 0.5, FX_BLOCK_REACH)) { res(false, '遠すぎます。近づいてください'); return; }
    const b = fxBlocks.get(fxKeyOf(c[0], c[1], c[2])), dr = b && mkDoor(b.kind), box = !!b && b.kind === BOX_KIND, what = box ? 'このチェスト' : 'このドア';   // ★ver.79：チェストにも
    if (!dr && !box) { res(false, '南京錠は、ドアとチェストにだけ付けられます'); return; }
    const lk = fxKeyOf(b.x, dr && dr.top ? b.y - 1 : b.y, b.z), cur = MECH.locks.get(lk), L = landAt(b.x + 0.5, b.z + 0.5);
    if (op === 'set') {
      if (cur) { res(false, what + 'には、もう南京錠が付いています'); return; }
      if (box) { const s = SHOPS.get(lk), x = fxBoxes.get(lk); if (s && s.ok !== shMe(p, socket.id)) { res(false, s.on + ' さんのお店です'); return; } if (x) x.view.forEach((v) => { if (v !== socket.id) { x.view.delete(v); io.to(v).emit('fxBoxNo', { key: lk, why: 'チェストに南京錠が付きました', back: null }); } }); }
      if (L && !landMayLock(L, p, b.x, b.y, b.z)) { res(false, landWho(L, b.x, b.y, b.z) + '（付けられません）'); return; }
      MECH.locks.set(lk, num); io.emit('fxLockSet', { key: lk, on: true }); if (LAND_ON && keepAt(b.x, b.y, b.z)) saveDirty(); res(true, ''); return;
    }
    if (!cur) { res(false, what + 'には南京錠が付いていません'); return; }
    if (cur !== num) { res(false, '番号が合いません'); return; }
    MECH.locks.delete(lk); io.emit('fxLockSet', { key: lk, on: false }); if (LAND_ON && keepAt(b.x, b.y, b.z)) saveDirty(); res(true, '');
  });
  // ★ver.57：Owner だけ：フィルブロック（2つの角の間を、まとめてブロックでうめる）
  on('fxFill', (d) => {
    const p = players[socket.id];
    if (!p || !d || !fxRate(p, 'fill', 1, 3)) return;
    const res = (o) => socket.emit('fxFillRes', o);
    (async () => {
      if (!(await fxOwnerRefresh(false))) { res({ ok: false, why: 'Owner だけが使えます' }); return; }
      if (d.op === 'give') { res({ ok: true, give: true }); return; }
      const A = Array.isArray(d.a) ? fxCell({ x: d.a[0], y: d.a[1], z: d.a[2] }) : null, B = Array.isArray(d.b) ? fxCell({ x: d.b[0], y: d.b[1], z: d.b[2] }) : null;
      const kind = typeof d.kind === 'string' ? d.kind : '';
      if (!A || !B) { res({ ok: false, why: '角が正しくありません' }); return; }
      if (!FX_BLOCK_KIND_RE.test(kind) || kind === BOX_KIND || /^b_(dr|ps|ph|door|piston|lever)/.test(kind)) { res({ ok: false, why: 'そのブロックではうめられません' }); return; }
      const x0 = Math.min(A[0], B[0]), x1 = Math.max(A[0], B[0]), y0 = Math.min(A[1], B[1]), y1 = Math.max(A[1], B[1]), z0 = Math.min(A[2], B[2]), z1 = Math.max(A[2], B[2]);
      const vol = (x1 - x0 + 1) * (y1 - y0 + 1) * (z1 - z0 + 1);
      if (vol > FILL_MAX) { res({ ok: false, why: '大きすぎます（' + FILL_MAX + ' 個まで）' }); return; }
      const maxN = Math.max(0, Math.min(vol, Math.floor(Number(d.n) || 0))), add = [];
      for (let y = y0; y <= y1 && add.length < maxN; y++) for (let x = x0; x <= x1 && add.length < maxN; x++) for (let z = z0; z <= z1 && add.length < maxN; z++) {
        if (fxBlocks.has(fxKeyOf(x, y, z)) || !mechCellOk(x, y, z, null, true) || fxBodyHits(x, y, z, null)) continue;
        const b = fxBlockAddNow(socket.id, p, x, y, z, kind); add.push([b.x, b.y, b.z, b.kind, b.ownerName]);
      }
      for (let i = 0; i < add.length; i += 1500) io.emit('fxBlockMany', { add: add.slice(i, i + 1500) });
      console.log('[fill] ' + p.name + ' が ' + kind + ' を ' + add.length + ' 個');
      res({ ok: true, n: add.length, kind: kind });
    })().catch((e) => console.error('[fill]', e && e.message));
  });
  // ==========================================
  // ★ver.58：🖼️ 額縁・🎣 釣り竿・🧨 TNT・💥 爆撃の確認・⛏️💎 地面採掘ゾーン
  // ==========================================
  // ==========================================
  // ★ver.59：🎨 体の色・🪧 看板
  // ==========================================
  on('fxBodyCol', (d) => {   // マイクラのスキン（fxSkin）とは別
    const p = players[socket.id]; if (!p || !fxRate(p, 'bcol', 1, 4)) return;
    const c = String((d && d.c) || '').toLowerCase();
    if (c && !/^#[0-9a-f]{6}$/.test(c)) return;
    p.bcol = c;
  });
  on('fxSignSync', () => { socket.emit('fxSignList', { list: signList() }); });
  on('fxSign', (d) => {
    const p = players[socket.id], c = d && fxCell(d); if (!p || !c || !fxRate(p, 'sign', 1, 4)) return;
    const key = fxKeyOf(c[0], c[1], c[2]), b = fxBlocks.get(key);
    const res = (ok, why) => socket.emit('fxSignRes', { ok: ok, why: why || '', key: key });
    if (!b || !SIGN_RE.test(b.kind)) return res(false, '看板がありません');
    if (p.y >= NETHER_Y || !fxNear(p, c[0] + 0.5, c[1] + 0.5, c[2] + 0.5, FX_BLOCK_REACH + 2)) return res(false, '遠すぎます。近づいてください');
    if (muteOf(p)) return res(false, '🔇 ミュート中は、看板に書けません');
    const me = fxOwnerKey(p, socket.id), L = landAt(c[0] + 0.5, c[2] + 0.5);
    if (!(p.owner || b.owner === me || (L && landMay(L, p, 'build', c[0], c[1], c[2])))) return res(false, L ? landWho(L, c[0], c[1], c[2]) : 'これは ' + (b.ownerName || 'ほかの人') + ' さんの看板です');
    const g = { t: signClean(d.t), c: /^#[0-9a-f]{6}$/i.test(String(d.c || '')) ? String(d.c).toLowerCase() : '#111111', r: (Number(d.r) | 0) & 7, b: Math.max(0, Math.min(2, Number(d.b) | 0)), by: me, byName: String(p.name || '').slice(0, 24), at: Date.now() };
    SIGNS.set(key, g);
    io.to(GAME_ROOM).emit('fxSignSet', { key: key, t: g.t, c: g.c, r: g.r, b: g.b });
    if (signInLand(key)) saveDirty();
    console.log('[🪧看板] ' + p.name + '：' + JSON.stringify(g.t.filter((x) => x)) + '（' + key + '）');
    res(true, '');
  });
  on('fxFrameSync', () => { socket.emit('fxFrameList', { list: frameList() }); socket.emit('fxTnt', { op: 'list', list: Array.from(TNTS.values()).map(tntPub) }); });
  on('fxFrame', (d) => {
    const p = players[socket.id], c = d && fxCell(d); if (!p || !c || !fxRate(p, 'frame', 4, 6)) return;
    const key = fxKeyOf(c[0], c[1], c[2]), b = fxBlocks.get(key), op = String(d.op || '');
    const res = (ok, why, ex) => socket.emit('fxFrameRes', Object.assign({ ok: ok, why: why || '', op: op, key: key, x: c[0], y: c[1], z: c[2] }, ex || {}));
    if (!b || !FRAME_RE.test(b.kind)) return res(false, '額縁がありません');
    if (p.y >= NETHER_Y || !fxNear(p, c[0] + 0.5, c[1] + 0.5, c[2] + 0.5, FX_BLOCK_REACH + 1)) return res(false, '遠すぎます。近づいてください');
    const L = landAt(c[0] + 0.5, c[2] + 0.5); if (L && !landMay(L, p, 'build', c[0], c[1], c[2])) return res(false, landWho(L, c[0], c[1], c[2]));
    const f = FRAMES.get(key);
    if (op === 'put') {
      const k = d.k === 'w' ? 'w' : (d.k === 'i' ? 'i' : ''), id = String(d.id || '');
      if (f) return res(false, 'もう何か入っています');
      if (!k || !FX_DROP_ID_RE.test(id) || /^fx19_b_drf/.test(id)) return res(false, 'それは飾れません');
      if (k === 'w' && fxWeaponBlock(p, id, 'frame')) return res(false, 'それは飾れません');
      if (/^fx89_/.test(id) && !gdParse(id)) return res(false, 'その宝石は本物ではないみたいです');
      if (!uidOk(id)) return res(false, 'その番号の物は、ありません');   // ★ver.68：🔢
      if (BG_RE.test(id) || (AS2_RE.test(id) && !/0000$/.test(id))) return res(false, '中身が入っているので飾れません（空にしてから飾ってね）');   // ★ver.77
      const lock = FRAME_LOCK_RE.test(id);
      frameSet(key, { k: k, id: id, am: Math.max(0, Math.min(99999, Number(d.am) | 0)), at: String(d.at || '').slice(0, 60), r: 0, by: fxOwnerKey(p, socket.id), byName: String(p.name || '').slice(0, 24), lock: lock, wl: k === 'w' ? msStageOf(p, id) : 0 }); if (k === 'w' && p.lent) delete p.lent[id]; if (L) { const m68 = UID_MAP_RE.exec(id); if (m68) maKeep(m68[1]); }   // ★ver.68：🖼️ 土地に飾った絵は、ずっと残す
      console.log('[🖼️額縁] ' + p.name + ' が ' + id + ' を飾った（' + key + '）' + (lock ? '・本人だけ取り出せる' : ''));
      return res(true, '', { k: k, id: id });
    }
    if (op === 'take') {
      if (!f) return res(false, '空っぽです');
      if (!frameCan(f, p, socket.id)) return res(false, 'これは、飾った ' + (f.byName || '人') + ' さんしか取り出せません');
      frameSet(key, null);
      console.log('[🖼️額縁] ' + p.name + ' が ' + f.id + ' を取り出した（飾った人：' + (f.byName || '？') + '）');
      if (f.k === 'w') msLend(p, f.id, f.wl); return res(true, '', { k: f.k, id: f.id, am: f.am | 0, at: f.at || '', wl: f.wl | 0 });
    }
    if (op === 'rot') { if (f) { f.r = ((f.r | 0) + 1) & 7; frameSet(key, f); } return; }
  });
  on('fxCarry', (d) => {   // ★ver.61：🧤 キャリーグローブ
    const p = players[socket.id]; if (!p || !d || typeof d !== 'object' || !fxRate(p, 'carry', 6, 10)) return;
    const op = String(d.op || ''), now = Date.now(), me = socket.id, deny = (why, cd) => socket.emit('fxCarry', { op: 'deny', why: why, cd: cd > 0 ? Math.ceil(cd) : 0 });
    if (op === 'grab' || op === 'yes') {
      const a = op === 'yes' ? String(d.a || '') : me, b = op === 'yes' ? me : String(d.t || ''), pa = op === 'yes' ? players[a] : p, q = op === 'yes' ? p : crPos(b);
      if (op === 'yes') { const k = crX(me).ask; crX(me).ask = null; if (!k || k.a !== a || now - k.at > 12000 || !pa) return; }
      if (!pa || !q || a === b || !(pa.health > 0) || !(q.health > 0)) return deny('その人は つかめません');
      if (CRA.has(a)) return;
      if (CRB.has(a)) return deny('つかまれている間は使えません');
      if (CRB.has(b)) return deny('その人は、もう だれかに つかまれています');
      if (CRA.has(b)) return deny('その人は、いま だれかを 運んでいます');
      if (pa.y >= NETHER_Y || q.y >= NETHER_Y) return deny('煉獄では使えません');
      if (fxInSafeTower(pa) || fxInSafeTower(q)) return deny('塔の上では使えません');
      if (Math.hypot(q.x - pa.x, q.y - pa.y, q.z - pa.z) > (op === 'yes' ? 14 : CR_REACH)) return deny('遠すぎます');
      if (crRiding(a) || crRiding(b)) return deny('乗り物に乗っている人は つかめません');
      if (pa.banLock > now || q.banLock > now) return deny('今は つかめません');
      if (op === 'yes') { const c0 = Date.now(); crStart(a, b, 0); const c = CRB.get(b); if (c) c.ok = c0; return; }
      const X = crX(me); if (now < X.cd) return deny('あと ' + Math.ceil((X.cd - now) / 1000) + ' 秒で、また使えます', X.cd - now);
      const im = crX(b).im - now; if (im > 0) return deny('その人は、さっき つかまれたばかりです（あと ' + Math.ceil(im / 1000) + ' 秒）');
      p.lastAct = now; ckAct(socket.id, now);
      if (rodPvpOk(me, p, b, q)) {
        if (FKM && FKM.has(b)) { if (FKM.isPro(b)) cbTag(me); } else { cbTag(b); cbTag(me); }
        crStart(me, b, CR_LOCK_MS); return;
      }
      if (duelActive(me) !== duelActive(b)) return deny('ここでは使えません');
      const Y = crX(b); if (Y.ask && now - Y.ask.at < 6000) return deny('その人には、いま聞いているところです'); X.cd = now + 3000;
      Y.ask = { a: me, at: now }; if (players[b]) io.to(b).emit('fxCarry', { op: 'ask', a: me, name: String(p.name || '').slice(0, 24) }); socket.emit('fxCarry', { op: 'wait' }); return;
    }
    if (op === 'off') { crOff(me); return; }
    if (op === 'no') { const c = CRB.get(me); if (c && c.st === 'up' && now - c.at < 2500) { const A = c.a; crEnd(c, 'no'); crX(A).cd = now + 1500; crX(me).im = 0; io.to(A).emit('fxCarry', { op: 'deny', why: 'その人は、今は つかめません', cd: 1500 }); } return; }
    const b = CRA.get(me), c = b && CRB.get(b); if (!c || c.st !== 'up') return;
    if (op === 'drop') {
      let x = num(d.x, -6000, 6000, p.x), y = num(d.y, -300, 4000, p.y), z = num(d.z, -6000, 6000, p.z); if (Math.hypot(x - p.x, z - p.z) > 3.2 || Math.abs(y - p.y) > 4) { x = p.x; y = p.y; z = p.z; }
      crRelease(c, 'lock'); const lk = Math.max(0, c.lk - now), q = players[b]; if (q) { q.x = x; q.y = y; q.z = z; } else if (FKM) FKM.uncarry(b, { op: 'down', x: x, y: y, z: z, lk: c.lk });
      crSend(c, { op: 'down', x: round2(x), y: round2(y), z: round2(z), lk: lk });
    } else if (op === 'throw') {
      const q0 = num(d.q, 0, 1, 0), v = CR_VMIN + (CR_VMAX - CR_VMIN) * q0, yaw = Number(d.yaw), pit = num(d.pitch, -1.56, 1.56, 0); if (!Number.isFinite(yaw)) return; const cp = Math.cos(pit), m = (Number(d.m) | 0) & 3;
      const vx = -Math.sin(yaw) * cp * v + num(p.velX, -40, 40, 0) * 0.5, vy = Math.sin(pit) * v, vz = -Math.cos(yaw) * cp * v + num(p.velZ, -40, 40, 0) * 0.5;   // 走りながら・飛びながらだと、その分も速い
      c.lk = Math.min(c.lk, now + CR_FLY_LOCK_MS); crRelease(c, 'fly'); const lk = Math.max(0, c.lk - now), q = players[b]; p.lastAct = now; ckAct(socket.id, now);
      if (q) { if (!c.ok) q.lastHitBy = { sid: me, at: now, w: 'item_fx93_grab' }; } else if (FKM) FKM.uncarry(b, { op: 'throw', vx: vx, vy: vy, vz: vz, m: m, lk: c.lk, by: me, name: p.name });
      crSend(c, { op: 'throw', vx: round2(vx), vy: round2(vy), vz: round2(vz), m: m, lk: lk });
    }
  });
  on('fxProOrb', (d) => {   // ★ver.61：☄️ /proorbital（Owner だけ）
    const me = players[socket.id]; if (!me || !me.owner || !d || d.op !== 'give' || !fxRate(me, 'pro61', 3, 8)) return;
    const t61 = String(d.t || '').slice(0, 20), dom67 = t61 === 'domain', all = t61 === 'all' || dom67, w = all ? 'all' : t61 === 'remote' ? 'proremote' : PRO_ORB.includes('pro' + t61) ? 'pro' + t61 : '', to = String(d.to || '').trim(); if (!w || !to) return;   // ★ver.62：15種類・リモコン・全部
    const say = (t) => socket.emit('fxProOrb', { op: 'msg', text: t }), lo = to.toLowerCase(), sid = to === '@s' ? socket.id : Object.keys(players).find((s) => String(players[s].name).toLowerCase() === lo);
    if (!sid) { if (FKM && FKM.byName(to)) return say('☄️ ' + to + ' に渡しました'); return say('「' + to.slice(0, 24) + '」という人は、いま このワールドにいません'); }
    if (all) { const L = dom67 ? PRO_ORB.filter((k) => k.startsWith('prod_')) : PRO_ORB; L.forEach((k) => proGive(sid, k)); io.to(sid).emit('fxProOrb', { op: 'all', L: L, by: asOf(me, me.name), sid: socket.id }); }
    else { const own = !!players[sid].owner; if (w === 'proremote') { if (!own) { const hv = proHave.get(sid) || {}; hv.proremote = PRO_REMOTE_USES; proHave.set(sid, hv); } } else proGive(sid, w); io.to(sid).emit('fxProOrb', Object.assign({ op: 'got', w: w, by: asOf(me, me.name), sid: socket.id }, w === 'proremote' ? { uses: own ? 0 : PRO_REMOTE_USES } : {})); }
    say(sid === socket.id ? '☄️ 手に入れました（攻撃ボタンで発動）' : '☄️ ' + players[sid].name + ' に渡しました');
    console.log('[proorbital] ' + me.name + ' → ' + players[sid].name + ' : ' + w);
  });
  on('fxProSet', (d) => {   // ★ver.66：🎯⚔️ /proair・/promelee（Owner だけ）
    const me = players[socket.id]; if (!me || !me.owner || !d || d.op !== 'give' || !fxRate(me, 'pro66', 3, 8)) return;
    const air = d.set === 'air', t = String(d.t || '').slice(0, 20), to = String(d.to || '').trim(), all = t === 'all', L = air ? (all ? PRO_AIR : t === 'remote' ? ['aa_remote'] : PRO_AIR.includes('aa_' + t) ? ['aa_' + t] : []) : (all ? PM66 : PM66.includes(t) ? [t] : []).map((k) => 'kami_pm_' + k); if (!L.length || !to || (!air && d.set !== 'melee')) return;
    const say = (x) => socket.emit('fxProSet', { op: 'msg', text: x }), lo = to.toLowerCase(), sid = to === '@s' ? socket.id : Object.keys(players).find((s) => String(players[s].name).toLowerCase() === lo);
    if (!sid) { if (FKM && FKM.byName(to)) return say(to + ' に渡しました'); return say('「' + to.slice(0, 24) + '」という人は、いま このワールドにいません'); }
    const q = players[sid], own = !!q.owner; let uses = 0;
    if (air) { if (t === 'remote') { if (!own) { uses = PRO_REMOTE_USES; const hv = proHave.get(sid) || {}; hv.aa_remote = uses; proHave.set(sid, hv); } } else L.forEach((w) => proGive(sid, w)); }
    else if (!own) { const k = String(q.id || q.name || ''), S = pmOwn.get(k) || new Set(); L.forEach((w) => S.add(w.slice(8))); pmOwn.set(k, S); }
    io.to(sid).emit('fxProSet', { op: 'got', L: L, by: sid === socket.id ? '' : asOf(me, me.name), uses: uses }); if (sid !== socket.id) say(q.name + ' に渡しました');
    console.log('[' + (air ? 'proair' : 'promelee') + '] ' + me.name + ' → ' + q.name + ' : ' + L.join(','));
  });
  on('fxOwnGive', async (d) => {   // ★ver.90：🎁 /ownergive（Owner だけ）
    const me0 = players[socket.id]; if (!me0 || !d || typeof d !== 'object') return; if (d.op === 'ack') { if (fxRate(me0, 'ogack', 20, 60)) ogAck(socket.id, d); return; }
    if (d.op !== 'give' || !fxRate(me0, 'og', 4, 12)) return; const was = !!me0.owner; if (!was && !fxRate(me0, 'ogx', 0.05, 2)) return;   // Owner ではない人の連打で、GAS に何度も聞かない
    if (!(await fxOwnerFast(false))) { if (!was && players[socket.id]) fxCheatLog(players[socket.id], 'Owner専用の操作', 'ownergive', WCFG.name); return; }   // ほかの人には、何も返さない
    const me = players[socket.id]; if (!me) return; const say = (t) => socket.emit('fxOwnGive', { op: 'msg', text: t, ok: 0 }), id = String(d.id || ''), K = ogKind(id), n = d.n;
    if (!K) return say(fxWeaponIds ? 'それは渡せない物です（' + id.slice(0, 40) + '）' : 'アイテムの台帳を読みこみ中です。5秒くらい待ってから、もう1回やってください');
    if (typeof n !== 'number' || !Number.isInteger(n) || n < 1 || n > K.max) return say('数は 1〜' + K.max + ' で決めてください');
    const to = String(d.to || '').trim().slice(0, 40), lo = to.toLowerCase(), sid0 = String(d.sid || ''), all = !sid0 && to === '@a'; let T = [];
    if (sid0) { if (ogHas(players, sid0)) T = [sid0]; } else if (to === '@s') T = [socket.id]; else if (all) T = Object.keys(players); else if (to) { T = Object.keys(players).filter((s) => String(players[s].name || '').toLowerCase() === lo); if (T.length > 1) return say('同じ名前の人が2人以上います。画面から選んでください'); }
    const job = { from: socket.id, id: id, n: n, to: T.length === 1 && !all ? players[T[0]].name : to, all: all, me: !all && T[0] === socket.id, ok: 0, bad: [], tk: new Set(), sent: false, end: false, tm: null }, by = asOf(me, me.name);
    if (!T.length) { if (FKM && (sid0 ? FKM.person(sid0) : FKM.byName(to))) { job.ok = 1; if (sid0) job.to = FKM.person(sid0).name; return ogEnd(job); } return say(to && !sid0 ? '「' + to.slice(0, 24) + '」という人は、いま このワールドにいません' : 'その人は、もういません'); }
    T.forEach((sid) => {
      const q = players[sid], bad = (w) => job.bad.push([q.name, w, 0]); if (OG_SELF.has(id) && !q.owner) return bad('self');
      if (K.k === 'v') { let g = 0; for (let i = 0; i < n; i++) { if (!vhGive(sid, K.t, 'owner', by).length) break; g++; } if (g) job.ok++; if (g < n) job.bad.push([q.name, 'lv', g]); return; }   // 格納庫に残る物なので、いつでも渡せる
      if (!(q.health > 0)) return bad('dead'); if (duelActive(sid)) return bad('duel');
      if (K.k === 'r') { const h = proHave.get(sid) || {}; if (!q.owner) { h[id] = Math.min(99, (h[id] | 0) + n); proHave.set(sid, h); } io.to(sid).emit(id === 'proremote' ? 'fxProOrb' : 'fxProSet', { op: 'got', w: id, L: [id], by: sid === socket.id ? '' : by, sid: socket.id, uses: q.owner ? 0 : h[id] }); job.ok++; return; }
      const pm = pmRe.exec(id); if (pm && !q.owner) { const k = String(q.id || q.name || ''), S = pmOwn.get(k) || new Set(); S.add(pm[1]); pmOwn.set(k, S); }
      let m = n; if (K.k === 'p') { const h = proHave.get(sid) || {}; m = Math.max(0, Math.min(n, 99 - (h[id] | 0))); if (!m) return bad('max'); h[id] = (h[id] | 0) + m; proHave.set(sid, h); }
      const L = K.k === 'l' ? Array.from({ length: n }, uidNew).filter(Boolean) : K.k === 'g' ? Array.from({ length: n }, () => ogGem(K.t)) : undefined, tk = crypto.randomBytes(9).toString('hex');
      OGQ.set(tk, { job: job, sid: sid, id: id, n: m, k: K.k, nm: q.name }); job.tk.add(tk); io.to(sid).emit('fxOwnGive', { op: 'got', tk: tk, k: K.k, id: id, n: m, L: L, by: sid === socket.id ? '' : by });
    });
    console.log('[ownergive] ' + me.name + ' → ' + (all ? '全員（' + T.length + '）' : job.to) + ' : ' + id + ' ×' + n); job.sent = true; if (!job.tk.size) ogEnd(job); else job.tm = setTimeout(() => ogEnd(job), 5000);
  });
  on('fxRod', (d) => {
    const p = players[socket.id]; if (!p || !d || typeof d !== 'object' || !fxRate(p, 'rod', 6, 8)) return;
    const now = Date.now(), op = String(d.op || '');
    if (op === 'cast') {
      const x = num(d.x, -6000, 6000, NaN), y = num(d.y, -300, 4000, NaN), z = num(d.z, -6000, 6000, NaN);
      if (![x, y, z].every(Number.isFinite) || Math.hypot(x - p.x, y - p.y, z - p.z) > 5) return;
      p.rod = { at: now, hook: null }; p.lastAct = now; ckAct(socket.id, now);
      socket.to(GAME_ROOM).emit('fxRod', { op: 'cast', sid: socket.id, x: x, y: y, z: z, vx: num(d.vx, -60, 60, 0), vy: num(d.vy, -60, 60, 0), vz: num(d.vz, -60, 60, 0) });
    } else if (op === 'hook') {
      if (!p.rod || p.rod.hook || now - p.rod.at > 9000) return;
      const k = String(d.k || ''), id = String(d.id || '').slice(0, 40); if (!/^(p|b|pet|t)$/.test(k) || (k === 'p' && id === socket.id)) return;
      const q = rodPos({ k: k, id: id }); if (!q || Math.hypot(q.x - p.x, (Number(q.y) || 0) - p.y, q.z - p.z) > ROD_REACH + 3) return;
      p.rod.hook = { k: k, id: id, at: now };
      io.to(GAME_ROOM).emit('fxRod', { op: 'hook', sid: socket.id, k: k, id: id });
    } else if (op === 'reel') {
      const h = p.rod && p.rod.hook; p.rod = null;
      io.to(GAME_ROOM).emit('fxRod', { op: 'end', sid: socket.id });
      if (!h || now - h.at > 90000 || !(p.health > 0) || p.y >= NETHER_Y) return;
      const q = rodPos(h); if (!q || Math.hypot(q.x - p.x, (Number(q.y) || 0) - p.y, q.z - p.z) > ROD_REACH + 4) return;
      const pull = { vx: num(p.velX, -30, 30, 0), vz: num(p.velZ, -30, 30, 0), air: !!d.air, dash: !!d.dash };
      p.lastAct = now; ckAct(socket.id, now);
      if (h.k === 'p') {
        if (!rodPvpOk(socket.id, p, h.id, q)) return;
        const v = rodYank(q, p, pull, 1.2);
        if (FKM && FKM.has(h.id)) FKM.yank(h.id, v.vx, v.vy, v.vz); else io.to(h.id).emit('fxYank', { vx: v.vx, vy: v.vy, vz: v.vz, by: String(p.name || '').slice(0, 24) });
      } else if (h.k === 'b') {
        if (q.boss || mineSafe(p)) return;
        const dx = p.x - q.x, dz = p.z - q.z; q.x += dx * 0.8; q.z += dz * 0.8; try { clampBotToWorld(q); } catch (e) {} q.vy = Math.max(q.vy || 0, 8);
      } else if (h.k === 'pet') {
        if (h.id !== socket.id && !rodPvpOk(socket.id, p, h.id, q)) return;
        const v = rodYank(q, p, pull, 1.2); io.to(h.id).emit('fxYank', { pet: 1, vx: v.vx, vy: v.vy, vz: v.vz });
      } else if (h.k === 't') {
        const v = rodYank(q, p, pull, 0.4); q.vx = v.vx; q.vy = v.vy; q.vz = v.vz;
        io.to(GAME_ROOM).emit('fxTnt', { op: 'yank', id: q.id, vx: v.vx, vy: v.vy, vz: v.vz });
      }
    } else if (op === 'end') { p.rod = null; socket.to(GAME_ROOM).emit('fxRod', { op: 'end', sid: socket.id }); }
  });
  on('fxTnt', (d) => {
    const p = players[socket.id]; if (!p || !d || typeof d !== 'object') return;
    const op = String(d.op || ''), now = Date.now();
    if (op === 'place') {
      const deny = (why) => socket.emit('fxTnt', { op: 'deny', why: why });
      if (!fxRate(p, 'tnt', 3, 4)) return deny('置くのが速すぎます');
      const x = num(d.x, -6000, 6000, NaN), y = num(d.y, -300, 4000, NaN), z = num(d.z, -6000, 6000, NaN);
      if (![x, y, z].every(Number.isFinite)) return deny('置けません');
      if (p.y >= NETHER_Y) return deny('煉獄では使えません');
      if (Math.hypot(x - p.x, y - p.y, z - p.z) > 9) return deny('遠すぎます');
      if (mineIn(x, z)) return deny('鉱山・地面採掘ゾーンには置けません');
      if (Math.hypot(x - ONLINE_TOWER.x, z - ONLINE_TOWER.z) < 16 && y > FX_HIT_SAFE_Y - 8) return deny('塔の上には置けません');
      let n = 0; TNTS.forEach((t) => { if (t.sid === socket.id) n++; }); if (n >= 12) return deny('TNT は同時に 12 個まで');
      const t = { id: 't' + (++tntSeq), sid: socket.id, x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100, z: Math.round(z * 100) / 100, vx: 0, vy: 0, vz: 0, at: now };
      TNTS.set(t.id, t); p.lastAct = now; ckAct(socket.id, now);
      io.to(GAME_ROOM).emit('fxTnt', Object.assign({ op: 'add' }, tntPub(t)));
    } else if (op === 'st') {
      const t = TNTS.get(String(d.id || '')); if (!t || t.sid !== socket.id || !fxRate(p, 'tntSt', 60, 90)) return;
      const x = num(d.x, -6000, 6000, NaN), y = num(d.y, -300, 4000, NaN), z = num(d.z, -6000, 6000, NaN);
      if (![x, y, z].every(Number.isFinite) || Math.hypot(x - t.x, y - t.y, z - t.z) > 40) return;
      t.x = x; t.y = y; t.z = z; t.vx = num(d.vx, -50, 50, 0); t.vy = num(d.vy, -60, 30, 0); t.vz = num(d.vz, -50, 50, 0);
      socket.to(GAME_ROOM).emit('fxTnt', { op: 'st', id: t.id, x: x, y: y, z: z, vx: t.vx, vy: t.vy, vz: t.vz });
    } else if (op === 'boom') {
      const t = TNTS.get(String(d.id || '')); if (!t || t.sid !== socket.id || now - t.at < 3300) return;
      TNTS.delete(t.id); p.lastAct = now; ckAct(socket.id, now);
      let x = num(d.x, -6000, 6000, t.x), y = num(d.y, -300, 4000, t.y), z = num(d.z, -6000, 6000, t.z);
      if (Math.hypot(x - t.x, y - t.y, z - t.z) > 25) { x = t.x; y = t.y; z = t.z; }
      socket.to(GAME_ROOM).emit('fxTnt', { op: 'boom', id: t.id, x: x, y: y, z: z, sid: socket.id });
    }
  });
  on('fxBlast', (d) => {   // 💥 nuke・飛行機の爆弾を落とした（250 より大きいダメージを確かめるため）
    const p = players[socket.id]; if (!p || !d || typeof d !== 'object') return;
    const now = Date.now(), k = d.k === 'nuke' ? 'nuke' : (d.k === 'plb' ? 'plb' : ''); if (!k) return;
    const x = num(d.x, -6000, 6000, NaN), z = num(d.z, -6000, 6000, NaN); if (!Number.isFinite(x) || !Number.isFinite(z)) return;
    const B = p.blasts || (p.blasts = []); while (B.length && now > B[0].until) B.shift(); if (B.length > 30) return;
    if (k === 'nuke') {
      const lv = Math.floor(num(d.lv, 0, 999, 0)); if (!BLAST_NUKE_DMG[lv]) return;
      const ns = p.nukeShot; if (!ns || now - ns.at > 20000 || ns.w !== 'nuke' + lv) return;
      if (!fxRate(p, 'blastN', 0.25, 2)) return;
      p.nukeShot = null;   // 1発につき1回
      B.push({ k: k, lv: lv, x: x, z: z, y: 0, R: (BLAST_NUKE_R[lv] || 30) + 12, at: now, until: now + 30000, hit: new Map() });
    } else {
      const pl = fxPlaneLast.get(socket.id); if (!pl || now - (p.plAt || 0) > 4000 || Math.hypot(pl.x - x, pl.z - z) > 450) return;
      if (!fxRate(p, 'blastP', 2, 8)) return;
      B.push({ k: k, lv: 0, x: x, z: z, y: num(d.y, -300, 4000, 0), R: 17, at: now, until: now + 4000, hit: new Map() });
    }
  });
  // ---- ⛏️💎 地面採掘ゾーン ----
  on('fxGdHello', () => { const p = players[socket.id]; if (p && GD_ON && fxRate(p, 'gdHello', 1, 4)) socket.emit('fxGdInfo', gdInfo(p)); });
  on('fxGdSync', () => { const p = players[socket.id]; if (!p || !GD_ON || !fxRate(p, 'gdSync', 0.5, 3)) return; socket.emit('fxGdInfo', gdInfo(p)); socket.emit('fxGdState', gdState(p)); });
  on('fxGdReq', (d) => { const p = players[socket.id]; if (!p || !GD_ON || !d || !fxRate(p, 'gdReq', 0.7, 3)) return; const pt = gdPatch(num(d.x, -9000, 9000, p.x), num(d.z, -9000, 9000, p.z)); if (pt) socket.emit('fxGdPatch', pt); });
  on('fxGdDig', (d) => {
    const p = players[socket.id]; if (!p || !GD_ON || !d || typeof d !== 'object') return;
    gdEnsure();
    const x = Math.round(num(d.x, -9000, 9000, NaN) * 100) / 100, z = Math.round(num(d.z, -9000, 9000, NaN) * 100) / 100;
    if (!Number.isFinite(x) || !Number.isFinite(z) || !gdInArea(x, z) || p.y >= NETHER_Y || !gdIn(p.x, p.z)) return;
    if (Math.hypot(x - p.x, gdH(x, z) - p.y, z - p.z) > GD_REACH + 1.5) { socket.emit('fxGdPatch', gdPatch(x, z)); return; }
    if (!fxBucket(p, 'gdDig', 12, 8, 1)) { socket.emit('fxGdPatch', gdPatch(x, z)); return; }
    const dcm = gdDepNear(x, z); if (dcm >= Math.round(GD.dmax * 100) - 1) return;
    const m = gdProf(p), a = gdAmt(m.lv, m.ef, dcm);
    gdBrush(x, z, a); GDS.ops++; p.lastAct = Date.now();
    socket.to(GAME_ROOM).emit('fxGdOp', [x, z, a]);
    gdReveal(x, z); gdSaveSoon();
  });
  on('fxGdTake', (d) => {
    const p = players[socket.id]; if (!p || !GD_ON || !d || !fxRate(p, 'gdTake', 4, 6)) return;
    const i = Number(d.i) | 0, o = GDS.objs[i], deny = (why) => socket.emit('fxGdDeny', { why: why, i: i });
    if (!o || !GDS.rev[i]) return deny('見つかりません');
    if (GDS.tak[i]) { socket.emit('fxGdGone', { i: i }); return deny('もう だれかが取り出しました'); }
    if (Math.hypot(o.x - p.x, o.y - p.y, o.z - p.z) > GD_REACH + 2) return deny('遠すぎます。近づいてください');
    if (gdExpo(o) < 0.37) return deny('まわりを、もう少し掘ってください');
    GDS.tak[i] = 1;
    const id = gdMakeId({ t: o.t, r: o.r, q: o.q, p: 0, c: '', d: o.d });
    socket.emit('fxGdGot', { id: id, i: i }); io.to(GAME_ROOM).emit('fxGdGone', { i: i });
    gdSaveSoon();
    if (GD_TY[o.t][0] === 'gm' && GD_TY[o.t][5] >= 9) console.log('[⛏️地面採掘] ' + p.name + ' が ' + GD_TY[o.t][1] + ' を掘り出した（深さ ' + (-o.y).toFixed(1) + 'm）');
  });
  const gdStation = (p) => Math.hypot(p.x - GD.st[0], p.z - GD.st[1]) <= GD_ST_R && p.y < NETHER_Y;
  on('fxGdPolish', (d) => {
    const p = players[socket.id]; if (!p || !GD_ON || !d) return;
    const res = (ok, why, ex) => socket.emit('fxGdRes', Object.assign({ op: 'polish', ok: ok, why: why || '' }, ex || {}));
    if (!fxRate(p, 'gdPol', 3, 4)) return res(false, 'ゆっくりみがいてください');
    if (!gdStation(p)) return res(false, '研磨所の近くでみがけます');
    const o = gdParse(d.id); if (!o) return res(false, 'その宝石は本物ではないみたいです');
    if (GDS.spent.has(o.uid)) return res(false, 'それは、もう使った物です');
    if (!gdPolishOk(o.t)) return res(false, 'それは、みがけません');
    if (o.p >= 10) return res(false, 'これ以上きれいにできません');
    const r = gdPolish(o); GDS.spent.add(o.uid); GDS.spDirty = true; gdSaveSoon();
    res(true, '', { old: o.id, neu: r.neu ? gdMakeId(r.neu) : '', res: r.res });
  });
  on('fxGdCrack', (d) => {
    const p = players[socket.id]; if (!p || !GD_ON || !d) return;
    const res = (ok, why, ex) => socket.emit('fxGdRes', Object.assign({ op: 'crack', ok: ok, why: why || '' }, ex || {}));
    if (!fxRate(p, 'gdCrk', 2, 3)) return res(false, 'ゆっくり割ってください');
    if (!gdStation(p)) return res(false, '研磨所の近くで割れます');
    const o = gdParse(d.id); if (!o) return res(false, 'その石は本物ではないみたいです');
    if (GDS.spent.has(o.uid)) return res(false, 'それは、もう使った物です');
    if (!gdCrackOk(o.t)) return res(false, 'それは割れません');
    const r = gdCrack(o); GDS.spent.add(o.uid); GDS.spDirty = true; gdSaveSoon();
    if (r.neu && r.neu.c === 'c8') console.log('[⛏️地面採掘] ' + p.name + ' が 虹色の結晶のジオードを割った');
    res(true, '', { old: o.id, neu: r.neu ? gdMakeId(r.neu) : '', res: r.res });
  });
  on('fxGdSell', async (d) => {
    const p = players[socket.id]; if (!p || !GD_ON || !d || typeof d !== 'object') return;
    const res = (ok, why, ex) => socket.emit('fxGdRes', Object.assign({ op: 'sell', ok: ok, why: why || '' }, ex || {}));
    if (!fxRate(p, 'gdSell', 0.5, 2)) return res(false, '少し待ってから売ってください');
    if (!gdStation(p)) return res(false, '研磨所の近くで売れます');
    const cur = d.cur === 'kp' ? 'kp' : 'fk', ids = Array.isArray(d.ids) ? d.ids.slice(0, 60) : [], ok = [], uids = new Set();
    let total = 0;
    ids.forEach((id) => { const o = gdParse(id); if (!o || GDS.spent.has(o.uid) || uids.has(o.uid)) return; uids.add(o.uid); ok.push(o); total += gdValue(o); });
    if (!ok.length) return res(false, '売れる物がありません（もう売った物かも）');
    ok.forEach((o) => GDS.spent.add(o.uid)); GDS.spDirty = true; gdSaveSoon();
    if (cur === 'fk') { const fk = Math.floor(total + 1e-9); console.log('[⛏️地面採掘] ' + p.name + ' が ' + ok.length + ' 個を ' + fk + ' FK で売った'); return res(true, '', { ids: ok.map((o) => o.id), fk: fk, kp: 0 }); }
    const kp = Math.floor(total * GD_KP_PER_FK + 1e-9);
    if (!p.id) { ok.forEach((o) => GDS.spent.delete(o.uid)); return res(false, 'KP のアカウントがわかりません（入り直してください）'); }
    let j = null; try { j = await fxGasPost({ action: 'fpsMineSell', secret: TRADE_SECRET, uid: String(p.id), kp: kp, n: ok.length }, 25000); } catch (e) { j = null; }
    if (!j || j.status !== 'success') { ok.forEach((o) => GDS.spent.delete(o.uid)); return res(false, (j && j.msg) ? String(j.msg).slice(0, 80) : 'KP に換えられませんでした（GAS に gas_fx88_fx89.gs を貼ってね）。もう一度'); }
    const added = Math.max(0, Math.min(kp, Number(j.added) | 0)), left = Math.floor((kp - added) / GD_KP_PER_FK);
    console.log('[⛏️地面採掘] ' + p.name + ' が ' + ok.length + ' 個を ' + added + ' KP で売った' + (left ? '（上限で ' + left + ' FK）' : ''));
    res(true, '', { ids: ok.map((o) => o.id), kp: added, fk: left, point: typeof j.point === 'number' ? j.point : undefined, note: left ? '今日の KP の上限なので、残りは FK にしました' : '' });
  });
  on('fxMapBreak', (d) => {   // つるはしで、マップの建物・岩・壁を壊した（名前はクライアントが決めた物）
    const p = players[socket.id];
    if (!p || !d || !Array.isArray(d.keys) || p.y >= NETHER_Y || !fxRate(p, 'mapbreak', 8, 12)) return;
    const keys = [];
    d.keys.slice(0, 6).forEach((k) => {
      const q = fxMapKeyInfo(k);
      if (!q || Math.hypot(p.x - q.x, p.z - q.z) > FX_BLOCK_REACH + q.size / 2 + 2) return;   // 遠すぎる物は壊せない
      keys.push(k);
    });
    const fresh = fxMapBreakKeys(keys);
    if (fresh.length) io.emit('fxMapBroken', { keys: fresh, remain: FX_MAP_RESTORE_MS });
  });
  on('fxBlockBlast', (d) => {   // 爆発（TNT・ニューク・手榴弾など）で壊れた分を、まとめて受け取る
    const p = players[socket.id];
    if (!p || !d || p.y >= NETHER_Y || !fxRate(p, 'blast', 20, 40)) return;
    const gone = [], maps = [];
    (Array.isArray(d.blocks) ? d.blocks : []).slice(0, 400).forEach((k) => {
      const c = fxParseKey(k);
      if (!c) return;
      if (landAt(c[0] + 0.5, c[2] + 0.5)) return;   // ★ver.52：土地（買った敷地）の中のブロックは、爆発では壊れない（持ち主の爆発でも）
      const key = fxKeyOf(c[0], c[1], c[2]);
      { const fb = fxBlocks.get(key), ff = FRAMES.get(key); if (fb && ff && ff.lock && FRAME_RE.test(fb.kind)) return; }   // ★ver.58：特別な物が入った額縁は、爆発で壊れない
      if (fxBlockRemoveKey(key)) gone.push(key);
    });
    (Array.isArray(d.maps) ? d.maps : []).slice(0, 400).forEach((k) => { if (fxMapKeyInfo(k)) maps.push(k); });
    const fresh = fxMapBreakKeys(maps);
    if (gone.length) io.emit('fxBlockRemove', { keys: gone, fx: true });
    if (fresh.length) io.emit('fxMapBroken', { keys: fresh, remain: FX_MAP_RESTORE_MS });
  });

  // ---- ★ver.28：地面を、1ブロックずつ掘る ----
  on('fxDigSync', () => { if (DIG_ON) digSendAll(socket); });
  on('fxDigHit', (d) => {   // つるはしで掘った（升目 x,z の、上から l 層め（0＝草）のブロック1個）
    const p = players[socket.id];
    if (!DIG_ON || !p || !d || !Number.isInteger(d.x) || !Number.isInteger(d.z) || !Number.isInteger(d.l)) return;
    const ix = d.x, iz = d.z, L = d.l, deny = (why) => socket.emit('fxDigDenied', { x: ix, z: iz, l: L, reason: why });
    if (p.y >= NETHER_Y) { deny('ネザーでは掘れません'); return; }
    if (!fxRate(p, 'dig', 14, 18)) { deny('速すぎます。少しゆっくり掘ってください'); return; }
    if (L < 0 || L >= DIG_MAXD) { deny('これ以上は掘れません（岩盤）'); return; }
    if (afkIn(ix + 0.5, iz + 0.5)) { deny('AFK ZONE の床は掘れません'); return; }   // ★ver.65
    if (!(digInField(ix, iz) || digLandOk(p, ix, iz)) || digTower(ix, iz)) { deny(landInPlot(ix + 0.5, iz + 0.5) ? '自分の土地（建築OKの土地）だけ掘れます' : 'ここは掘れません'); return; }
    const key = digIdx(ix, iz), cur = digCols.get(key);
    if (digBitOf(cur, L)) { socket.emit('fxDigSet', { a: [ix, iz, cur.lo, cur.hi] }); return; }   // 先に誰かが掘っていた：本当の姿だけ教える
    if (!fxNear(p, ix + 0.5, -L - 0.5, iz + 0.5, DIG_REACH)) { deny('遠すぎます。近づいてください'); return; }
    if (L === 0 && fxBlocks.has(fxKeyOf(ix, 0, iz))) { deny('ここは掘れません（上にブロックがあります）'); return; }
    if (!cur && digCols.size >= DIG_MAX_COLS) { deny('掘られすぎています（しばらくすると元に戻ります）'); return; }
    let lo = cur ? cur.lo : 0, hi = cur ? cur.hi : 0;
    if (L < 32) lo = (lo | (1 << L)) >>> 0; else hi = (hi | (1 << (L - 32))) >>> 0;
    digCols.set(key, { lo: lo, hi: hi, t: Date.now() });
    if (LAND_ON && landInPlot(ix + 0.5, iz + 0.5)) saveDirty();   // ★ver.56：土地の穴は保存する
    digRailsOnTopOf(ix, iz, L);
    socket.emit('fxDigGot', { x: ix, z: iz, l: L, k: [DIG_KINDS[digKindIdx(ix, iz, L)]] });   // 掘った本人にだけ、手に入る物を知らせる（サーバーが決めた物だけ）
    io.emit('fxDigSet', { a: [ix, iz, lo, hi] });
  });
  on('fxDigBlast', (d) => {   // 爆発：穴があくだけ（アイテムは出ない）
    const p = players[socket.id];
    if (!DIG_ON || !p || !d || p.y >= NETHER_Y) return;
    const x = Number(d.x), y = Number(d.y), z = Number(d.z), r = Number(d.r);
    if (![x, y, z, r].every(Number.isFinite) || Math.abs(x) > DIG_HALF + 30 || Math.abs(z) > DIG_HALF + 30 || y < -100 || y > 400 || r < DIG_BLAST_MIN_R || r > 60) return;
    if (!fxRate(p, 'digblast', 4, 8) || Math.hypot(p.x - x, p.z - z) > 450) return;
    const out = [], now = Date.now();
    digBlastCells(x, y, z, Math.min(r, DIG_BLAST_R), DIG_BLAST_D, DIG_BLAST_COLS, (ix, iz, mlo, mhi) => {
      if (!digInGrid(ix, iz) || !digInField(ix, iz) || digTower(ix, iz) || afkIn(ix + 0.5, iz + 0.5)) return;
      const key = digIdx(ix, iz), cur = digCols.get(key), olo = cur ? cur.lo : 0, ohi = cur ? cur.hi : 0;
      const lo = (olo | mlo) >>> 0, hi = (ohi | mhi) >>> 0;
      if (lo === olo && hi === ohi) return;
      if (!cur && digCols.size >= DIG_MAX_COLS) return;
      digCols.set(key, { lo: lo, hi: hi, t: now });
      out.push(ix, iz, lo, hi);
      if (fxRails.size) { const gone = (lo & ~olo) >>> 0, goneH = (hi & ~ohi) >>> 0; for (let L = 0; L < DIG_BLAST_D; L++) { if ((L < 32 ? (gone >>> L) & 1 : (goneH >>> (L - 32)) & 1)) digRailsOnTopOf(ix, iz, L); } }
    });
    if (out.length) digBroadcast(out);
  });

  // ---- ★線路とトロッコ（ver.29：足場チェック・回収はサーバーが確かめてから渡す・トロッコの動きの検査） ----
  on('fxrSync', () => { socket.emit('fxrList', fxrSnapshot()); });
  on('fxrPlace', (d) => {
    const p = players[socket.id], c = fxCell(d);
    if (!p || !c) return;
    const deny = (why) => socket.emit('fxrDenied', { act: 'rail', x: c[0], y: c[1], z: c[2], reason: why });
    if (!fxRate(p, 'rail', 8, 12)) { deny('速すぎます。少しゆっくり置いてください'); return; }
    if (p.y >= NETHER_Y) { deny('ネザーでは使えません'); return; }
    if (c[0] < -FX_BLOCK_HALF || c[0] + 1 > FX_BLOCK_HALF || c[2] < -FX_BLOCK_HALF || c[2] + 1 > FX_BLOCK_HALF || (c[1] < 0 && !(DIG_ON && digAirAt(c[0], c[1], c[2]))) || c[1] > FX_BLOCK_MAX_Y) { deny('そこには置けません'); return; }
    if (!fxNear(p, c[0] + 0.5, c[1] + 0.5, c[2] + 0.5, FX_BLOCK_REACH)) { deny('遠すぎます。近づいてください'); return; }
    const key = fxKeyOf(c[0], c[1], c[2]);
    if (fxRails.has(key) || fxBlocks.has(key)) { deny('そこにはもう物があります'); return; }
    if (!fxrSupported(c[0], c[1], c[2])) { deny('線路は、地面かブロックの上に置いてください'); return; }
    const own = fxOwnerKey(p, socket.id);
    if (fxRails.size >= FXR_MAX_RAILS) { deny('線路は、みんなで合計 ' + FXR_MAX_RAILS + ' 本までです'); return; }
    if ((fxRailOwned[own] || 0) >= FXR_MAX_RAILS_PER) { deny('あなたが置いておける線路は ' + FXR_MAX_RAILS_PER + ' 本までです'); return; }
    const ax = d.ax === 'z' ? 'z' : 'x';
    fxRails.set(key, { x: c[0], y: c[1], z: c[2], ax: ax, owner: own });
    fxRailOwned[own] = (fxRailOwned[own] || 0) + 1;
    io.to(GAME_ROOM).emit('fxrAdd', { x: c[0], y: c[1], z: c[2], ax: ax });
  });
  on('fxrBreak', (d) => {   // 線路を回収：サーバーが消せた時だけ、本人に fxrGive（線路1本＋上にいた空きトロッコ）を送る
    const p = players[socket.id], c = fxCell(d);
    if (!p || !c || !fxRate(p, 'railb', 10, 14)) return;
    const key = fxKeyOf(c[0], c[1], c[2]);
    if (!fxRails.has(key) || !fxNear(p, c[0] + 0.5, c[1] + 0.5, c[2] + 0.5, FX_BLOCK_REACH)) return;
    const killed = [];
    if (!fxrDropRail(key, killed)) return;
    socket.emit('fxrGive', { k: 'rail' });
    killed.forEach(() => socket.emit('fxrGive', { k: 'cart' }));
  });
  on('fxrCartSpawn', (d) => {
    const p = players[socket.id], c = fxCell(d);
    if (!p || !c || !fxRate(p, 'cart', 2, 4)) return;
    const deny = (why) => socket.emit('fxrDenied', { act: 'cart', reason: why });
    if (!fxRails.has(fxKeyOf(c[0], c[1], c[2]))) { deny('線路の上に置いてください'); return; }
    if (!fxNear(p, c[0] + 0.5, c[1] + 0.5, c[2] + 0.5, FX_BLOCK_REACH)) { deny('遠すぎます。近づいてください'); return; }
    const own = fxOwnerKey(p, socket.id);
    let mine = 0; fxCarts.forEach((k) => { if (k.owner === own) mine++; });
    if (mine >= FXR_MAX_CARTS_PER) { deny('あなたが置いておけるトロッコは ' + FXR_MAX_CARTS_PER + ' 台までです'); return; }
    if (fxCarts.size >= FXR_MAX_CARTS) { deny('トロッコは、みんなで合計 ' + FXR_MAX_CARTS + ' 台までです'); return; }
    let dx = Math.sign(Number(d.dx) || 0), dz = Math.sign(Number(d.dz) || 0);
    if (Math.abs(dx) + Math.abs(dz) !== 1) { dx = 1; dz = 0; }
    const hh = Number(d.h), cx = c[0] + 0.5, cz = c[2] + 0.5, yy = c[1] + (Number.isFinite(hh) ? Math.max(0, Math.min(1, hh)) : 0);   // 坂の升目なら、真ん中の高さ
    let busy = false; fxCarts.forEach((k) => { if (Math.hypot(k.x - cx, k.z - cz) < 0.9 && Math.abs(k.y - yy) < 1.5) busy = true; });
    if (busy) { deny('そこには、もうトロッコがあります'); return; }
    const cart = { id: 'k' + (++fxCartSeq), x: cx, y: yy, z: cz, dx: dx, dz: dz, sp: 0, rider: null, owner: own, ts: Date.now() };
    fxCarts.set(cart.id, cart);
    io.to(GAME_ROOM).emit('fxrCartAdd', fxCartInfo(cart));
  });
  on('fxrCartBoard', (d) => {
    const p = players[socket.id], cart = d && fxCarts.get(String(d.id));
    if (!p || !cart || !fxRate(p, 'cartb', 2, 4)) return;
    const deny = (why) => socket.emit('fxrDenied', { act: 'board', reason: why });
    if (cart.rider && cart.rider !== socket.id && players[cart.rider]) { deny('誰かが乗っています'); return; }
    if (!fxNear(p, cart.x, cart.y + 0.5, cart.z, FX_BLOCK_REACH)) { deny('遠すぎます。近づいてください'); return; }
    if (!fxrCartCell(cart.x, cart.y, cart.z)) { deny('このトロッコは、線路の上にありません'); return; }
    const lost = fxrFreeRider(socket.id);
    for (let i = 0; i < lost; i++) socket.emit('fxrGive', { k: 'cart' });
    if (!fxCarts.has(cart.id)) return;
    cart.rider = socket.id; cart.sp = 0; cart.ts = Date.now();
    io.to(GAME_ROOM).emit('fxrCartRider', { id: cart.id, rider: socket.id });
    socket.emit('fxrBoarded', { id: cart.id });
  });
  on('fxrCartLeave', () => {   // 降りた時：トロッコが線路の外（線路が壊された所）なら、回収して本人に返す
    const lost = fxrFreeRider(socket.id);
    for (let i = 0; i < lost; i++) socket.emit('fxrGive', { k: 'cart' });
  });
  on('fxrCartState', (d) => {   // 乗っている人から、トロッコの位置。線路の上で、ありえる速さの時だけ受け取る
    const p = players[socket.id], cart = d && fxCarts.get(String(d.id));
    if (!p || !cart || cart.rider !== socket.id || !fxRate(p, 'cartS', 25, 40)) return;
    const x = fxNum(d.x, 400), y = fxNum(d.y, 400), z = fxNum(d.z, 400), now = Date.now();
    const dt = Math.min(30, Math.max(0.05, (now - (cart.ts || now)) / 1000));
    if (Math.hypot(x - cart.x, z - cart.z) + Math.abs(y - cart.y) > 36 * dt + 3) return;   // ワープのような動きは無視
    if (!fxrCartCell(x, y, z)) return;   // 線路の上でなければ無視
    cart.x = x; cart.y = y; cart.z = z; cart.ts = now; cart.sp = Math.max(0, Math.min(40, fxNum(d.sp, 60)));
    cart.dx = Math.sign(Number(d.dx) || 0); cart.dz = Math.sign(Number(d.dz) || 0);
    if (Math.abs(cart.dx) + Math.abs(cart.dz) !== 1) { cart.dx = 1; cart.dz = 0; }
    socket.to(GAME_ROOM).emit('fxrCartState', { id: cart.id, x: cart.x, y: cart.y, z: cart.z, dx: cart.dx, dz: cart.dz, sp: cart.sp });
  });
  on('fxrCartRemove', (d) => {   // トロッコを回収：サーバーが消せた時だけ、本人に fxrGive を送る
    const p = players[socket.id], cart = d && fxCarts.get(String(d.id));
    if (!p || !cart || !fxRate(p, 'cartr', 3, 6)) return;
    if (cart.rider && players[cart.rider]) { socket.emit('fxrDenied', { act: 'cartRm', reason: '誰かが乗っています' }); return; }
    if (!fxNear(p, cart.x, cart.y + 0.5, cart.z, FX_BLOCK_REACH)) { socket.emit('fxrDenied', { act: 'cartRm', reason: '遠すぎます。近づいてください' }); return; }
    fxrCartKill(cart);
    socket.emit('fxrGive', { k: 'cart' });
  });

  // ---- ★ver.30：/tpa（Owner専用：相手を自分のところへ呼ぶ。/tp の逆） ----
  on('fxTpa', async (d) => {
    const me = players[socket.id];
    if (!me || !fxRate(me, 'tpa', 1, 3)) return;
    const reply = (ok, msg) => socket.emit('fxTpaReply', { ok: !!ok, msg: String(msg).slice(0, 120) });
    if (!(await fxOwnerFast(false))) { reply(false, 'Owner だけが使えます'); return; }   // Admin は使えません（Owner だけ）
    const q = players[socket.id]; if (!q) return;
    const tid = String((d && d.pid) || ''), t = players[tid];
    if (!t || tid === socket.id || !t.name) { reply(false, 'その人は、いま見つかりません（別のワールドにいる人は呼べません）'); return; }
    io.to(tid).emit('fxTpaGo', { from: socket.id, name: String(asOf(q, q.name || 'Owner')).slice(0, 24), x: q.x, y: q.y, z: q.z });
    console.log('[tpa] ' + q.name + ' が ' + t.name + ' を呼んだ');
    reply(true, '🌀 ' + t.name + ' を呼んでいます…');
  });
  on('fxTpaRes', (d) => {   // 呼ばれた人からの「行きました／行けません」を、呼んだ Owner にだけ伝える
    const me = players[socket.id], to = String((d && d.to) || '');
    if (!me || !fxRate(me, 'tpares', 2, 4)) return;
    const o = players[to]; if (!o || !o.owner || to === socket.id) return;
    const ok = !!(d && d.ok);
    io.to(to).emit('fxTpaReply', { ok: ok, msg: ok ? ('✅ ' + String(me.name || '').slice(0, 24) + ' が来ました') : ('⚠️ ' + String(me.name || '').slice(0, 24) + ' は、今は呼べません（' + String((d && d.msg) || '').slice(0, 40) + '）') });
  });

  // ---- チャット ----
  on('chatMessage', (d) => {
    const p = players[socket.id];
    const raw62 = String((d && d.text) || ''), text = raw62.slice(0, raw62.indexOf('https://') >= 0 ? 300 : 200);   // ★ver.62：URLが途中で切れないように
    if (!p || !text.trim()) return;
    const no = (why) => socket.emit('fxChatNo', { why: why });
    const m = muteOf(p);   // ★ver.50：ミュート中（/tell はできる）
    if (m) { if (fxRate(p, 'muteMsg', 0.2, 2)) no('🔇 ミュート中です（あと ' + muteLeft(m.until - Date.now()) + (m.reason ? '・理由：' + m.reason : '') + '）。ほかの人には見えていません。/tell は使えます'); return; }
    const sp = chatSpam(p, text);
    if (sp === 'mute') {
      const rec = { name: String(p.name || '？').slice(0, 24), until: Date.now() + CHAT_AUTO_MUTE_MS, reason: '同じことを1分に' + CHAT_FLOOD_N + '回以上', by: 'じどう' };
      muteKeys(p).forEach((k) => mutes.set(k, rec)); muteSaveSoon();
      socket.emit('fxMuted', { on: true, until: rec.until, reason: rec.reason, now: Date.now() });
      console.log('[ミュート] ' + p.name + '：連投で10分');
      return;
    }
    if (sp === 'block') { if (fxRate(p, 'spamMsg', 0.3, 2)) no('🚫 同じ言葉が続いているので、ほかの人には見えていません（ちがうことを言うか、' + (CHAT_SAME_GAP_MS / 1000) + '秒あければ、また送れます）'); return; }
    if (!fxRate(p, 'chat', 0.05, 15)) return;
    socket.broadcast.emit('chatBroadcast', { name: p.name || '???', text: text });
  });
  // ---- 📎 ★ver.63：チャットの画像・ファイル ----
  const fxfKey = (p) => 'i:' + String(p.id || socket.id).trim().toLowerCase();
  const fxfState = (p) => { const c = FXF.cd.get(fxfKey(p)), lim = {}; for (const k in FXF_LIM) lim[k] = { max: FXF_LIM[k].max, cd: FXF_LIM[k].cd }; return { v: 63, on: FXF.on, wait: c ? Math.max(0, c.until - Date.now()) : 0, lim: lim, keep: FXF_KEEP_MS }; };
  on('fxFileHi', () => { const p = players[socket.id]; if (!p || !fxRate(p, 'fileHi', 0.5, 5)) return; socket.emit('fxFileSt', fxfState(p)); });
  on('fxFileAsk', async (d) => {
    const p = players[socket.id]; if (!p || !d || typeof d !== 'object' || !fxRate(p, 'fileAsk', 0.5, 4)) return;
    const q = Math.floor(Number(d.q)) || 0, no = (why, wait, perm) => socket.emit('fxFileGo', { ok: false, q: q, why: String(why).slice(0, 160), wait: wait || 0, perm: !!perm });
    const m = muteOf(p); if (m) { no('ミュート中なので、送れません（あと ' + muteLeft(m.until - Date.now()) + '）'); return; }
    if (FXF.on === 'off' && !p.owner) { no('いまは、画像・ファイルを送れません（Owner が止めています）'); return; }
    if (FXF.on === 'admin' && !(await fxOwnerFast(true))) { no('いまは、Owner と Admin だけが送れます'); return; }
    if (!players[socket.id]) return;
    const r = fxfAsk(fxfKey(p), d); if (!r.ok) { no(r.why, r.wait, r.perm); return; }
    const u = FXF.ups.get(r.up); u.by = String(p.name || '???').slice(0, 24); u.sid = socket.id; u.cast = (ev, x) => io.emit(ev, x);
    socket.emit('fxFileGo', { ok: true, q: q, up: r.up });
  });
  on('fxFileDel', async (d) => {   // 送った本人・Owner・Admin が消す
    const p = players[socket.id], id = String((d && d.id) || ''), it = FXF.items.get(id); if (!p || !it || !fxRate(p, 'fileDel', 1, 6)) return;
    const mine = it.key === fxfKey(p); if (!mine && !(await fxOwnerFast(true))) return;
    if (fxfDrop(id, mine ? 'self' : 'admin') && !mine) console.log('[ファイル] ' + p.name + ' が ' + it.by + ' の物を消した（' + it.name + '）');
  });
  on('fxFileRep', (d) => {   // 通報：3人ぶんたまったら自動で消す。Owner・Admin には、すぐ知らせる
    const p = players[socket.id], id = String((d && d.id) || ''), it = FXF.items.get(id); if (!p || !it || it.key === fxfKey(p) || !fxRate(p, 'fileRep', 0.2, 4) || it.rep.has(fxfKey(p))) return;
    it.rep.add(fxfKey(p)); const n = it.rep.size; console.warn('[ファイル 通報] ' + it.by + ' の ' + it.name + '（' + n + '人目：' + p.name + '）');
    for (const sid in players) { const o = players[sid]; if (o && (o.owner || o.admin)) io.to(sid).emit('fxFileRepd', { id: id, by: it.by, n: n, gone: n >= 3 }); }
    if (n >= 3) { fxfDrop(id, 'rep'); FXF.cd.set(it.key, { until: Date.now() + 10 * 60000 }); }
  });
  on('fxFileSet', async (d) => {   // Owner だけ：/media on ・ /media admin ・ /media off ・ /media clear
    const p = players[socket.id], op = String((d && d.op) || ''); if (!p || !fxRate(p, 'fileSet', 1, 4)) return;
    const say = (t) => socket.emit('fxFileSetRes', { msg: t, st: fxfState(p) }); if (!(await fxOwnerFast(false))) { say('Owner だけが使えます'); return; }
    if (op === 'clear') { const n = FXF.items.size; Array.from(FXF.items.keys()).forEach((k) => fxfDrop(k, 'admin')); say('画像・ファイルを ' + n + ' 個 消しました'); return; }
    if (op === 'on' || op === 'admin' || op === 'off') { FXF.on = op === 'on' ? 'all' : op; if (op === 'on') mutes.delete('x:file'); else mutes.set('x:file', { name: '（画像の設定）', until: Date.now() + 3650 * 86400000, reason: op, by: '' }); muteSaveSoon(); }
    say('画像・ファイル：' + (FXF.on === 'all' ? 'みんなが送れます' : FXF.on === 'admin' ? 'Owner と Admin だけが送れます' : 'だれも送れません（Owner だけOK）') + '　／　/media on・admin・off・clear');
  });
  // ---- 👥 ★ver.64：チーム ----
  on('fxTeam', async (d) => {
    const p = players[socket.id]; if (!p || !d || typeof d !== 'object') return;
    const a = String(d.a || '').slice(0, 12), q = Math.floor(Number(d.q)) || 0, res = (r) => socket.emit('fxTeamRes', Object.assign({ q: q, a: a }, r));
    if (a === 'ping') {   // 目印（仲間だけに見える）
      const t = tmTeam(tmKeyOf(p)), x = Number(d.x), y = Number(d.y), z = Number(d.z), k = tmInt(d.k, 5, 0); if (!t || !Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z) || Math.hypot(x - p.x, y - p.y, z - p.z) > 500 || !fxRate(p, 'tmPing', 0.8, 4)) return;
      const m = tmMem(t, tmKeyOf(p)); for (const s in players) if (tmMem(t, tmKeyOf(players[s]))) io.to(s).emit('fxTeamPing', { i: m.i, n: tmName(p), k: k, x: round2(x), y: round2(y), z: round2(z) });
      return;
    }
    if (a === 'chat') {   // チームだけのチャット（ほかのワールドの仲間にも届く）
      const t = tmTeam(tmKeyOf(p)), tx = tmText(d.t, 200); if (!t) return res({ ok: 0, msg: 'チームに入っていません' }); if (!tx) return;
      const m = muteOf(p); if (m) return res({ ok: 0, msg: 'ミュート中です（あと ' + muteLeft(m.until - Date.now()) + '）' }); if (!fxRate(p, 'tmChat', 1, 6)) return res({ ok: 0, msg: '少しゆっくり送ってください' });
      const on = tmOnline(), me = tmMem(t, tmKeyOf(p)); t.mem.forEach((x) => { const o = on.get(x.k); if (o) tmSend(o, 'fxTeamMsg', { n: tmName(p), t: tx, i: me.i, c: t.c, tag: t.tag }); });
      return;
    }
    if (!fxRate(p, 'team', 2, 12)) return res({ ok: 0, msg: '少し待ってから、もう一度押してください' });
    if (a === 'adm') { if (!(await fxOwnerFast(false))) return res({ ok: 0, msg: 'Owner だけが使えます' }); const r = tmAdm(d.id); console.log('[チーム] ' + p.name + ' が解散させた：' + r.msg); return res(r); }
    if (a === 'hi') { tmHello(TMWREF, socket.id, true); return; }
    const r = tmAct(TMWREF, socket.id, p, d); if (r.gone) socket.emit('fxTeamMe', { t: null }); res(r);
  });
  on('fxCbInv', (d) => {   // ★ver.51：戦闘中の持ち物（戦闘中に抜けた時に、その場に落とすため）
    const p = players[socket.id];
    if (!p || !d || !Array.isArray(d.list) || !fxRate(p, 'cbInv', 2, 4)) return;
    if (!(p.cbUntil > Date.now())) return;
    p.cbInv = cbInvClean(d.list); p.cbInv.forEach((it) => { if (BG_RE.test(it.id)) { it.id = bgFix(it.id, p, socket.id); it.n = 1; } });   // ★ver.77
  });
  on('fxNick', async (d) => {   // ★ver.51：Owner だけ：/nick 名前（ほかの人から見える名前を変える。/nickoff まで・長くて12時間）・/nickoff
    const me = players[socket.id];
    if (!me || !d || !fxRate(me, 'nick', 1, 5)) return;
    const reply = (ok, msg) => { tmBye(tmKeyOf(me)); return socket.emit('fxNickRes', { ok: !!ok, msg: String(msg).slice(0, 200), name: me.name, nick: !!me.nickReal }); };
    if (!(await fxOwnerFast(false))) { reply(false, 'Owner だけが使えます'); return; }
    if (d.off) {
      if (!me.nickReal) { reply(false, 'いまは /nick していません'); return; }
      me.name = me.nickReal; me.nickReal = ''; nickPut(me.id, '');
      reply(true, '🪪 名前を元にもどしました（' + me.name + '）'); return;
    }
    const nm = String(d.name || '').trim(), low = nm.toLowerCase();
    if (!/^[^\s<>&"'`\\\/\u0000-\u001f]{1,16}$/.test(nm)) { reply(false, '名前は 1〜16 文字（空白と < > & " \' / は使えません）'); return; }
    if (FX_BAD_NAMES.indexOf(low) >= 0) { reply(false, 'その名前は使えません'); return; }
    for (const sid in players) { if (sid !== socket.id && String(players[sid].name || '').toLowerCase() === low) { reply(false, 'その名前の人がいます'); return; } }
    if (FKM && FKM.byName(low)) { reply(false, 'その名前の人がいます'); return; }
    if (!me.nickReal) me.nickReal = me.name;
    if (low === String(me.nickReal).toLowerCase()) { me.name = me.nickReal; me.nickReal = ''; nickPut(me.id, ''); reply(true, '🪪 名前を元にもどしました（' + me.name + '）'); return; }
    me.name = nm; nickPut(me.id, nm);   // ★ver.78：つなぎ直しても、この名前のまま
    console.log('[nick] ' + me.nickReal + ' → ' + nm);
    reply(true, '🪪 ほかの人から見える名前を「' + nm + '」にしました（回線が切れても、入り直しても このまま。/nickoff で元にもどる）');
  });
  on('fxLook', async (d) => {   // ★ver.51：Owner だけ：/lookplayer 名前（その人の視点を見る。位置は、ふつうに配っているものを使う）
    const me = players[socket.id];
    if (!me || !d || !fxRate(me, 'look', 1, 4)) return;
    const reply = (o) => socket.emit('fxLookRes', o);
    if (!(await fxOwnerFast(false))) { reply({ ok: false, msg: 'Owner だけが使えます' }); return; }
    const low = String(d.name || '').trim().toLowerCase();
    if (!low) { reply({ ok: false, msg: '使い方：/lookplayer 名前' }); return; }
    let sid = null, name = '';
    for (const s in players) { if (String(players[s].name || '').toLowerCase() === low) { sid = s; name = players[s].name; break; } }
    if (!sid && FKM) { const f = FKM.byName(low); if (f) { sid = f.pid; name = f.name; } }
    if (!sid) {   // 名前の先だけでも、1人に決まれば OK
      const hit = []; for (const s in players) { const n = String(players[s].name || ''); if (n.toLowerCase().indexOf(low) === 0) hit.push([s, n]); }
      if (hit.length === 1) { sid = hit[0][0]; name = hit[0][1]; }
      else if (hit.length > 1) { reply({ ok: false, msg: '何人もいます：' + hit.slice(0, 6).map((h) => h[1]).join('、') }); return; }
    }
    if (!sid) { reply({ ok: false, msg: '「' + String(d.name).slice(0, 24) + '」という人はいません' }); return; }
    if (sid === socket.id) { reply({ ok: false, msg: '自分は監視できません' }); return; }
    if (players[sid] && players[sid].invis) { reply({ ok: false, msg: 'その人は、いま見えない状態です' }); return; }
    me.lookSid = sid;
    reply({ ok: true, sid: sid, name: name });
  });
  on('fxLookOff', () => { const me = players[socket.id]; if (me) me.lookSid = null; });
  on('fxDgChest', () => {   // ★ver.51：試練の塔の屋上の宝箱
    const p = players[socket.id];
    if (!DG || !p || !fxRate(p, 'dgChest', 1, 3)) return;
    const no = (msg) => socket.emit('fxDgRes', { ok: false, msg: msg });
    if (!(p.health > 0)) return;
    if (dgFloorOf(p) !== 3 || Math.hypot(p.x - DG.chest.x, p.z - DG.chest.z) > 4.5) { no('宝箱のそばで開けてください'); return; }
    if ((p.dgS | 0) < 4) { no('🔒 この宝箱は、1F から階段で上ってきた人だけが開けられます'); return; }
    const g = dgGuard();
    if (g && g.health > 0) { no('🗿 塔の番人がいる間は開きません（先に番人をたおそう）'); return; }
    const left = dgS.chestAt - Date.now();
    if (left > 0) { no('🏆 宝箱は空っぽです（あと ' + Math.ceil(left / 1000) + ' 秒で、また宝が入ります）'); return; }
    dgS.chestAt = Date.now() + DG_CHEST_MS;
    fxDropsAt(dgChestLoot(), DG.chest.x, DG.FY[3] + 0.7, DG.chest.z + 2.2, 'crate', socket.id, true);
    dgStateAll();
    socket.emit('fxDgRes', { ok: true, msg: '🏆 宝箱を開けた！ 宝が飛び出した' });
    dgAnn('🏆 ' + p.name + ' が 試練の塔の宝箱を開けた！'); vhDraw(socket.id, 'tower');   // ★ver.65
  });
  // ---------- ★ver.52：⛏️ 鉱山（つるはしの強化）・📖 魔導書 ----------
  on('fxMineGet', () => {   // つるはしの強さを聞く
    const me = players[socket.id];
    if (!me || !fxRate(me, 'mineGet', 0.5, 4)) return;
    socket.emit('fxMineProf', minePub(me));
  });
  on('fxMineUp', (d) => {   // つるはしの Lv・エンチャントを1つ上げる（FK の支払いはゲームの画面がする）
    const me = players[socket.id];
    if (!me || !d || !fxRate(me, 'mineUp', 1, 6)) return;
    const k = String(d.k || '').slice(0, 4), to = Math.floor(Number(d.to)) || 0;
    const why = mineUpgrade(me, k, to);
    socket.emit('fxMineProf', minePub(me, { up: 1, ok: !why, k: k, to: to, msg: why, rid: Math.floor(Number(d.rid)) || 0 }));
  });
  on('fxMineSync', (d) => {   // サーバーが覚えていない人だけ：この端末に残っていた強さを受け取る（サーバーの保存が消えた時のため）
    const me = players[socket.id];
    if (!me || !d || !d.p || !MINE_ON || !fxRate(me, 'mineSync', 0.2, 2)) return;
    const key = me.mineK || (me.mineK = mineKey(me));
    if (mineProf.has(key)) { socket.emit('fxMineProf', minePub(me)); return; }
    const m = mineClean(d.p); m.at = Date.now();
    mineProf.set(key, m); mineSaveSoon();
    socket.emit('fxMineProf', minePub(me));
  });
  on('fxSpell', (d) => {   // 魔法を使った：まわりの人に見た目だけ送る（ダメージは hitPlayer・hitBot で別に来る）
    const me = players[socket.id];
    if (!me || !d || typeof d !== 'object' || !(me.health > 0)) return;
    const t = String(d.t || '');
    if (!GM_TYPE_RE.test(t) || (GM_ULT_RE.test(t) && !me.gmUlt)) return;
    if (!fxRate(me, 'spell', 3, 8)) return;
    const now = Date.now(); me.lastAct = now; me.farAt = now; ckAct(socket.id, now);
    const out = { sid: socket.id, t: t, lv: Math.max(1, Math.min(5, Math.floor(gmNum(d.lv, 1, 5)))), x: gmNum(d.x, -3000, 3000), y: gmNum(d.y, -80, 2000), z: gmNum(d.z, -3000, 3000), tx: gmNum(d.tx, -3000, 3000), ty: gmNum(d.ty, -80, 2000), tz: gmNum(d.tz, -3000, 3000), ph: d.ph ? 1 : 0 };   // ph：1＝火の玉が当たった所
    for (const sid in players) {
      if (sid === socket.id) continue;
      const o = players[sid];
      if (!o || (Math.hypot(o.x - out.x, o.z - out.z) > 240 && Math.hypot(o.x - out.tx, o.z - out.tz) > 240)) continue;
      io.to(sid).emit('fxSpellFx', out);
    }
  });
  on('fxGrimoire', async (d) => {   // Owner だけ：/grimoire 種類 レベル（とても強い魔導書も）
    const me = players[socket.id];
    if (!me || !d || !fxRate(me, 'gmq', 1, 5)) return;
    const t = String(d.t || ''), lv = Math.max(1, Math.min(5, Math.floor(Number(d.lv)) || 1));
    const reply = (ok, msg) => socket.emit('fxGrimoireRes', { ok: !!ok, t: t, lv: lv, use: !!d.use, msg: String(msg || '').slice(0, 200) });
    if (!GM_TYPE_RE.test(t)) { reply(false, 'その魔導書はありません'); return; }
    if (!(await fxOwnerFast(false))) { reply(false, 'Owner だけが使えます'); return; }
    me.gmUlt = true;
    reply(true, '');
  });
  async function stfNeed(lv) {   // ★ver.85：運営のランクを GAS で確かめる（2分は覚えておく）。足りなければ 0
    const p = players[socket.id]; if (!p) return 0; const c = fxOwnerCache.get(String(p.id)); if (!(c && c.info && Date.now() - c.at < 120000)) await fxBanAuthorityRefresh(true);
    const q = players[socket.id], n = q ? q.stf | 0 : 0; return n >= lv ? n : 0;
  }
  const stfSync = async () => {   // ★ver.87：運営のランクと「見せない」を、GAS にもう一度聞く
    const p = players[socket.id]; if (!p) return false; fxOwnerCache.delete(String(p.id)); const f = await fxIdentity(p.id, true), q = players[socket.id]; if (!q || !f || f.stale || !f.verified) return false;
    const was = q.stf | 0; q.owner = f.owner; q.admin = f.admin; q.stf = f.stf | 0; q.pk = f.pk | 0; q.hid = !!f.hid; q.mark = f.mark; q.as = f.as || ''; if (was !== q.stf) { if (!q.owner && q.invis) { q.invis = false; socket.emit('fxInvis', { ok: true, on: false }); } socket.emit('fxOwner', { owner: f.owner, admin: f.admin, stf: q.stf, pk: q.pk }); } return true;
  }, stfT = setInterval(() => { const p = players[socket.id]; if (p && p.stf > 0) stfSync().catch(() => {}); }, 60000); socket.on('disconnect', () => clearInterval(stfT));
  const stfDo = async (d) => {   // ★ver.85：運営の道具（/staff）
    const me0 = players[socket.id]; if (!me0 || !d || typeof d !== 'object' || !fxRate(me0, 'stf', 1, 6)) return;
    const op = String(d.op || ''), say = (ok, msg, more) => socket.emit('stf', Object.assign({ op: op, ok: !!ok, msg: String(msg || '').slice(0, 200) }, more || {})), need = { list: 1, warn: 1, kick: 2, go: 2, mark: 1, as: 1 }[op]; if (!need) return; if (op === 'as') { await stfSync(); return; } if (op === 'mark') { const ok = await stfSync(); const q = players[socket.id]; if (q && q.stf > 0) say(ok, ok ? (q.hid ? '銃ゲーでも、ほかの人に運営だと見えなくなりました' : '銃ゲーでも、ほかの人に運営の印が見えるようになりました') : 'GAS が返事しないので、銃ゲーの印は まだ変わっていません。少し待つと変わります', { hid: q.hid ? 1 : 0 }); return; }   // スイッチを変えた時：すぐ確かめ直す
    const lv = await stfNeed(need), me = players[socket.id]; if (!me) return; if (!lv) { say(false, STF_NAME[need] + ' から使えます'); return; }
    if (op === 'list') {
      const now = Date.now(), P = publicPlayers(), L = Object.keys(P).filter((s) => s !== socket.id).map((s) => { const o = P[s], q = players[s], m = q ? muteOf(q) : muteByName(o.name); return { i: s, n: String(o.name || '').slice(0, 24), k: o.rk || 0, m: m ? m.until - now : 0, w: m ? m.reason || '' : '', x: q && !q.nickReal && !q.hid && (q.stf | 0) >= lv ? 1 : 0, d: Math.round(Math.hypot(o.x - me.x, o.z - me.z)) }; });
      say(true, '', { lv: lv, list: L.slice(0, 80) }); return;
    }
    const sid = String(d.id || ''), t = players[sid], f = !t && FKM ? FKM.person(sid) : null, name = t ? t.name : f ? f.name : ''; if (!name || sid === socket.id) { say(false, 'その人は、もういません'); return; }
    const why = String(d.text || '').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 120); if (op !== 'go' && t && !t.nickReal && (t.stf | 0) >= lv) { say(false, t.hid ? 'うまくできませんでした。少し待ってから、もう一度どうぞ' : '自分と同じか、上のランクの人にはできません'); return; }
    if (op === 'go') { const o = publicPlayers()[sid]; if (!o) { say(false, 'その人は、もういません'); return; } socket.emit('stfGo', { name: name, x: o.x, y: o.y, z: o.z }); stfLog(me.nickReal || me.name, lv, 'その人の所へ行った', name); return; }
    if (!why) { say(false, '理由を書いてください'); return; }
    if (op === 'warn') { if (t) io.to(sid).emit('stfWarn', { text: why, by: asOf(me, STF_NAME[lv]), as: me.as || '' }); stfLog(me.nickReal || me.name, lv, '注意', name, why); say(true, name + ' に注意を出しました'); return; }
    const kms = Math.round(num(d.ms, 10000, 365 * 86400000, 60000)); if (kms > 86400000) { say(false, '退出は1日までです。もっと長く止める時は、BAN を使ってください'); return; }
    if (t) { if (lv < 4 && t.nickReal) { say(false, 'うまくできませんでした。少し待ってから、もう一度どうぞ'); return; } KICKED.set(String(t.id), Date.now() + kms); if (KICKED.size > 500) KICKED.delete(KICKED.keys().next().value); io.to(sid).emit('youWereKicked', { why: 'owner', msg: (me.as || '運営') + 'に退出させられました（' + why + '）。' + muteLeft(kms) + 'たつと、また入れます' }); const s = io.sockets.sockets.get(sid); setTimeout(() => { if (s) s.disconnect(true); }, 150); } else FKM.kick(sid);
    stfLog(me.nickReal || me.name, lv, '退出', name, muteLeft(kms) + '：' + why); say(true, name + ' を退出させました（' + muteLeft(kms) + '）');
  };
  on('stf', stfDo);
  on('rkKit', async () => {   // ★ver.85：🎁 ランクの補給
    const p = players[socket.id]; if (!p || !fxRate(p, 'rkkit', 0.5, 3)) return; if (!p.pk) await fxBanAuthorityRefresh(true).catch(() => {}); const q = players[socket.id]; if (!q) return; const k = q.pk | 0, id = crypto.createHash('sha1').update('rk|' + q.id).digest('hex').slice(0, 16); rkkTurn();
    if (!RKK_L[k]) { socket.emit('rkKit', { ok: false, msg: 'ランクの補給は、ショップでランクを買った人が使えます' }); return; } if (RKK.s.has(id)) { socket.emit('rkKit', { ok: false, msg: 'きょうの補給は、もう受け取りました。また明日どうぞ' }); return; }
    RKK.s.add(id); if (IS_MAIN && SAVE.ready) { clearTimeout(RKK.t); RKK.t = setTimeout(() => { srvSet('rkkit', JSON.stringify({ d: RKK.d, s: Array.from(RKK.s).slice(-3000) })).catch(() => {}); }, 4000); } socket.emit('rkKit', { ok: true, k: k, items: RKK_L[k] });
  });
  on('fxMute', async (d) => {   // ★ver.50（★ver.85：Helper から使える）：/mute 名前 理由 時間 ・ /unmute 名前 ・ /mutelist
    const me = players[socket.id];
    if (!me || !d || !fxRate(me, 'mute', 1, 4)) return;
    const reply = (ok, msg, list) => socket.emit('fxMuteRes', { ok: !!ok, msg: String(msg).slice(0, 200), list: list || null });
    const lv = await stfNeed(1); if (!lv || !players[socket.id]) { reply(false, 'この命令は、運営の人だけが使えます'); return; }
    if (d.list) {
      const now = Date.now(), seen = new Set(), list = [];
      mutes.forEach((m, k) => { if (k !== 'x:file' && m.until > now && !seen.has(m)) { seen.add(m); list.push({ name: m.name, left: m.until - now, reason: m.reason || '', by: m.by || '' }); } });
      reply(true, list.length ? '🔇 ミュート中：' + list.length + ' 人' : '🔇 ミュート中の人はいません', list); return;
    }
    const name = String(d.name || '').trim().slice(0, 24), low = name.toLowerCase();
    if (!name) { reply(false, '名前を入れてください'); return; }
    let tsid = null; for (const sid in players) { if (String(players[sid].name || '').toLowerCase() === low) { tsid = sid; break; } }
    const t = tsid ? players[tsid] : null;
    if (t && tsid !== socket.id && !t.nickReal && (t.stf | 0) >= lv && lv < 4) { reply(false, t.hid ? 'うまくできませんでした。少し待ってから、もう一度どうぞ' : '自分と同じか、上のランクの人にはできません'); return; }
    if (d.off) { const m0 = (t && muteOf(t)) || muteByName(low); if (m0 && (m0.lv | 0) > lv) { reply(false, '上のランクの人がつけたミュートは、解除できません'); return; }
      let n = 0; const drop = (k) => { if (mutes.delete(k)) n++; };
      drop('n:' + low); if (t) muteKeys(t).forEach(drop);
      mutes.forEach((m, k) => { if (String(m.name || '').toLowerCase() === low) { mutes.delete(k); n++; } });
      if (tsid) io.to(tsid).emit('fxMuted', { on: false });
      muteSaveSoon();
      reply(n > 0, n > 0 ? '🔊 ' + name + ' のミュートを解除しました' : name + ' はミュートされていません'); return;
    }
    const ms = Math.min(STF_MUTE[lv], Math.round(num(d.ms, 10000, 365 * 86400000, 600000))), reason = String(d.reason || '').replace(/[<>\u0000-\u001f]/g, '').trim().slice(0, 60);
    const fk = (!t && FKM) ? FKM.byName(low) : null; if (!t && !fk && lv < 4) { reply(false, 'いま このワールドにいる人だけ、ミュートできます'); return; }
    const rec = { name: t ? String(t.name).slice(0, 24) : fk ? String(fk.name || name).slice(0, 24) : name, until: Date.now() + ms, reason: reason, by: String(me.name || 'Owner').slice(0, 24), lv: lv };
    (t ? muteKeys(t) : ['n:' + low]).forEach((k) => mutes.set(k, rec));
    if (fk) mutes.set('n:' + String(fk.name || '').toLowerCase(), rec);
    if (tsid) io.to(tsid).emit('fxMuted', { on: true, until: rec.until, reason: reason, now: Date.now(), owner: true });
    muteSaveSoon();
    if (lv < 4) stfLog(me.name, lv, 'ミュート', rec.name, muteLeft(ms) + (reason ? '：' + reason : ''));
    console.log('[ミュート] ' + me.name + ' が ' + rec.name + ' を ' + muteLeft(ms) + '（' + reason + '）');
    reply(true, '🔇 ' + rec.name + ' を ' + muteLeft(ms) + ' ミュートしました' + (Number(d.ms) > ms && lv < 4 ? '（' + STF_NAME[lv] + ' は ' + muteLeft(STF_MUTE[lv]) + ' までです）' : '') + (reason ? '（理由：' + reason + '）' : '') + (t || fk ? '' : '（いまはいない人なので、名前でミュート）'));
  });

  // ---- 🔎 デバッグ操作の記録（誰が使ったか）----
  on('fxTrap', (d) => {
    const me = players[socket.id];
    if (!me || !d || !fxRate(me, 'trap', 0.2, 5)) return;
    const cmd = String(d.cmd || '').slice(0, 40), kind = String(d.kind || '').slice(0, 12);
    console.warn('[罠] ' + me.name + ' が「' + cmd + '」を実行（' + kind + ' ／ ' + (IS_MAIN ? 'メイン' : WCFG.id) + '）');
    fxGasPost({ action: 'fpsTrapLog', secret: TRADE_SECRET, id: me.id, name: me.name, cmd: cmd, kind: kind, world: IS_MAIN ? 'main' : WCFG.id }).catch(() => {});
  });
  
  // ---- /tell（特定の人にだけ送るメッセージ） ----
  on('whisper', (d) => {
    const me = players[socket.id];
    if (!me || !d || !fxRate(me, 'whisper', 0.05, 15)) return;
    const raw62 = String(d.text || ''), text = raw62.slice(0, raw62.indexOf('https://') >= 0 ? 300 : 200);   // ★ver.62
    if (!text) return;
    const tn = String(d.targetName || '').trim().toLowerCase();
    let tsid = null;
    for (const sid in players) { if (sid !== socket.id && String(players[sid].name || '').toLowerCase() === tn) { tsid = sid; break; } }
    if (!tsid) {
      const fk = FKM ? FKM.byName(tn) : null;   // ★ver.45：偽物プレイヤー → ふつうに届いたことにして、出した Owner にだけ見せる
      if (fk) { FKM.tell(fk.pid, me.name, text); return; }
      socket.emit('whisperFail', { targetName: String(d.targetName || '').slice(0, 30) }); return;
    }
    io.to(tsid).emit('whisperRecv', { from: me.name, text: text });
  });

  // ---- ⚔️ 決闘（★ver.76：作り直し） ----
  on('dl', (d) => dlOn(socket.id, d));
  on('duelAsk', () => { const p = players[socket.id]; if (!p || !fxRate(p, 'duelAsk', 0.2, 3)) return; socket.emit('duelEnd', { reason: 'cancel' }); socket.emit('duelMsg', { text: '決闘が新しくなりました。ページを読みなおしてから、もう一度どうぞ' }); });   // 前の画面のままの人

  // ---- 懸賞金のおしらせ（お金のやりとりは GAS で行う。ここは「知らせを配る」だけ）----
  on('bountyEvent', (d) => {
    const p = players[socket.id];
    if (!p || !d || typeof d !== 'object' || !fxRate(p, 'bounty', 4, 8)) return;
    const type = d.type === 'claim' ? 'claim' : (d.type === 'place' ? 'place' : '');
    const target = String(d.target || '').slice(0, 30), amount = Math.floor(Number(d.amount)), total = Math.floor(Number(d.total) || 0);
    if (!type || !target || !(amount >= 0 && amount <= 100000)) return;
    socket.broadcast.emit('bountyEvent', { type: type, from: p.name, target: target, amount: amount, total: Math.max(0, Math.min(100000, total)) });
  });

  // 💬 KP Chat：相手へ送るIDは、かならず公開ID（~…）。送信者の名前・本文は、GAS が出した「送った証明（rc）」と合う時だけ配る
  on('chatJoin', (d) => {
    const pid = String((d && d.id) || '').trim().toLowerCase(); if (!pid || pid.length > 100 || pid[0] === '~') return;
    socket.data.chatId = pid; socket.join('chat:' + pid); chatKey();
  });
  on('dmMessage', async (d) => {
    const me = socket.data.chatId; if (!me || !d || !d.rc) return; await chatKey(); const to = chatId(d.targetId), text = String(d.text || '').trim().slice(0, 1000); if (!to || !chatOk(['dm', me, to, d.rc.nm, d.rc.at, text], d.rc)) return;
    io.to('chat:' + to).emit('dmMessage', { senderId: pidEnc(me), senderName: String(d.rc.nm), text: text });
  });
  on('groupMessage', async (d) => {
    const me = socket.data.chatId; if (!me || !d || !d.rc || !Array.isArray(d.memberIds)) return; await chatKey(); const text = String(d.text || '').trim().slice(0, 1000), gid = String(d.groupId || ''); if (!chatOk(['gm', me, gid, d.rc.nm, d.rc.at, text], d.rc)) return;
    const o = { groupId: gid, groupName: String(d.groupName || '').slice(0, 40), senderId: pidEnc(me), senderName: String(d.rc.nm), text: text }; Array.from(new Set(d.memberIds.slice(0, 60).map(chatId))).forEach((m) => { if (m && m !== me) io.to('chat:' + m).emit('groupMessage', o); });
  });

  if (AS_ON) {   // ★ver.75：🐋 大飛行船
    on('mnUse', (d) => mnUse(socket, d)); on('mnCmd', (d) => { mnCmd(socket, d, () => fxOwnerFast(false)).catch(() => {}); });   // ★ver.79：🌙
    on('asUse', (d) => asUse(socket.id, d)); on('asSky', (d) => asSky(socket.id, d));
    on('asCmd', async (d) => { const p = players[socket.id]; if (!p || !fxRate(p, 'asCmd', 0.5, 3)) return; if (!(await fxOwnerFast(false))) { socket.emit('asFx', { k: 'no', t: 'このコマンドは Owner だけが使えます' }); return; } const op = String((d && d.op) || ''); if (op === 'call') { if (AS.ph === 'away' || AS.ph === 'go') { asBotsOff(); asCome(15000); } else socket.emit('asFx', { k: 'no', t: 'もう来ています' }); } else if (op === 'go') { if (AS.ph === 'stay') asGo(); else if (AS.ph === 'come') asSet('away', 0); } });
  }
  on('fxBye', () => { const o = OUT.pg.get(socket.id); if (o) o.bye = Date.now(); });   // ★ver.71：ページを閉じた（自分で抜けた）
  on('disconnect', (reason) => {
    if (players[socket.id]) console.log('退出: ' + players[socket.id].name + '（' + String(reason || '') + '）');   // ★ver.71：抜けた理由も残す
    try { trdLeft(socket.id); } catch (e) { console.error('[trade]', e); }   // ★トレード中なら、取りやめにする
    NV.delete(socket.id); NVT.delete(socket.id); asV.delete(socket.id); CK.delete(socket.id); GDQ.delete(socket.id);   // ★ver.72
    fxPlaneLast.delete(socket.id);   // ★飛行機の記憶も消す
    try { vhGoneOf(socket.id, false); const sa = AFKS.get(socket.id); if (sa) { AFKS.delete(socket.id); afkPay(socket.id, sa); } } catch (e) { console.error('[vh]', e); }   // ★ver.65
    try { if (players[socket.id] && players[socket.id].rod) io.to(GAME_ROOM).emit('fxRod', { op: 'end', sid: socket.id }); TNTS.forEach((t, id) => { if (t.sid === socket.id) { TNTS.delete(id); io.to(GAME_ROOM).emit('fxTnt', { op: 'gone', id: id }); } }); } catch (e) {}   // ★ver.58
    try { crGone(socket.id, 'left'); CRX.delete(socket.id); proHave.delete(socket.id); proShots.delete(socket.id); domEndBy(socket.id); } catch (e) { console.error('[carry]', e); }   // ★ver.61：🧤
    try { hlLeft(socket.id); } catch (e) { console.error('[heli]', e); }   // ★ヘリに乗っていた／持っていたなら、後始末
    try { fxrFreeRider(socket.id); } catch (e) { console.error('[rail]', e); }   // ★乗っていたトロッコを空きにする
    if (fxPlaneSids.delete(socket.id)) io.to(GAME_ROOM).emit('plGone', { sid: socket.id, boom: 0 });
    if (fxPetLast.delete(socket.id)) io.to(GAME_ROOM).emit('petGone', { sid: socket.id });   // ★ver.38：ペットも消す
    if (fxCarLast.delete(socket.id)) io.to(GAME_ROOM).emit('carGone', { sid: socket.id });   // ★ver.36
    { const ps = fxCarSeat.get(socket.id); if (ps) { fxCarSeat.delete(socket.id); io.to(ps).emit('carKick', {}); } for (const [o, p2] of fxCarSeat) if (p2 === socket.id) { fxCarSeat.delete(o); io.to(o).emit('carPs', { ps: '' }); } }   // ★ver.37：助手席の後片付け
    try { if (!outKeep(socket.id, reason)) cbOnLeave(socket.id); } catch (e) { console.error('[combat]', e); }   // ★ver.51：戦闘中に抜けた → 持ち物がその場に落ちる（★ver.71：自分で抜けた時だけ）
    try { duelLeft(socket.id); } catch (e) { console.error('[duel]', e); }
    let tk64 = ''; try { tk64 = players[socket.id] ? tmKeyOf(players[socket.id]) : ''; } catch (e) {}   // ★ver.76：どこかで失敗しても、名簿からは必ず消す
    delete players[socket.id];
    if (tk64) { try { tmBye(tk64); } catch (e) { console.error('[team]', e); } }   // ★ver.64
    io.emit('playerLeft', { id: socket.id });
    if (Object.keys(players).length === 0) { fxBlocksResetAll(); fxDrops.clear(); fxPlaneLast.clear(); fxPlaneSids.clear(); vhLast.clear(); vhBuck.clear(); fxHeli.clear(); fxHeliOf.clear(); fxrResetAll();}   // ★誰もいなくなったら、ブロックも壊れた建物も、飛行機の記憶も、はじめに戻す
    for (const id of Object.keys(fxPlaced)) {
      if (fxPlaced[id].ownerSid === socket.id) { delete fxPlaced[id]; io.emit('fxPlacedRemove', { id: id, reason: 'left' }); }
    }
  });
});

// ==========================================
// ⏱️ 定期的な処理
// ==========================================
let lastPlayersJson = '', lastPlayersAt = 0, lastBotsJson = '', lastBotsAt = 0;
// ★ver.84：📡 距離で、送る回数を変える（1秒に何回か）。数字はここだけ変えればよい
//   人 ：250m まで 20 ／ そこから 10 ／ その人の描画範囲のはじ（設定で変わる）から 5 ／ ワールドの 2/3 より遠いと 2
//   Bot：400m まで 10（計算が1秒に10回なので、これが最高）／ そこから 5 ／ 描画範囲の外は 2
//   攻撃が届いた2人は、12秒の間、距離によらず 10 以上。のぞいている人には、のぞいた先の人も 10 以上
const NVS = { near: 250, edge: 0.85, far: WORLD_HALF * 2 * 2 / 3, bot: 400, hot: 12000, P: [20, 10, 5, 2], B: [10, 5, 2], min: 10 };
const NV = new Map(), NVT = new Map(), NVC = { p: { m: new Map(), n: 0 }, b: { m: new Map(), n: 0 } }, NV_POS = { x: 1, y: 1, z: 1, yaw: 1, pitch: 1 };
function nvHot(a, b, bot) { const t = Date.now() + NVS.hot, A = NV.get(a), B = bot ? null : NV.get(b); if (A) A.hot.set((bot ? 'b' : 'p') + b, t); if (B) B.hot.set('p' + a, t); }
function nvHz(k, d, V) { return k === 'p' ? (d < Math.min(NVS.near, V.d * NVS.edge) ? NVS.P[0] : d >= NVS.far ? NVS.P[3] : d < V.d * NVS.edge ? NVS.P[1] : NVS.P[2]) : (d < Math.min(NVS.bot, V.d) ? NVS.B[0] : d < V.d ? NVS.B[1] : NVS.B[2]); }
function nvState(C, id, o, age) {   // 位置いがいの項目は、変わった物だけを覚える
  let T = C.m.get(id); if (!T) C.m.set(id, T = { n: ++C.n, v: 1, r: null, df: null, row: null, q: '' });
  let df = null; const r = {}; for (const k in o) { if (NV_POS[k]) continue; const v = o[k] && typeof o[k] === 'object' ? JSON.parse(JSON.stringify(o[k])) : o[k]; r[k] = v; if (T.r && (v && typeof v === 'object' ? JSON.stringify(v) !== JSON.stringify(T.r[k]) : v !== T.r[k])) (df = df || {})[k] = v === undefined ? null : v; }
  if (T.r) for (const k in T.r) if (!(k in r)) (df = df || {})[k] = null; if (df) { T.v++; T.df = df; } T.r = r;
  T.row = o.yaw === undefined ? [T.n, o.x, o.y, o.z] : [T.n, o.x, o.y, o.z, o.yaw, o.pitch]; T.q = T.row.join(); if (age !== undefined) T.row.push(age); return T;   // 最後の数字＝何ミリ秒前の場所か
}
function nvOne(k, V, L, me, now, need, out) {   // 1人分：今送る番の物だけを、out に入れる
  const S = V[k], ay = me.yaw || 0, ap = me.pitch || 0, c = Math.cos(ap), ax = -Math.sin(ay) * c, az = -Math.cos(ay) * c, as = Math.sin(ap); let R = null, N = null, G = null;
  for (const e of L) {
    const dx = e.o.x - me.x, dy = e.o.y - me.y, dz = e.o.z - me.z, d = Math.hypot(dx, dy, dz), s = S.get(e.id); let hz = e.id === me.sid ? 2 : nvHz(k, d, V);
    if (hz < NVS.min) { const h = V.hot.get(k + e.id); if (h > now || (V.sc && e.id !== me.sid && d < V.d * 1.1 && (dx * ax + dy * as + dz * az) / (d || 1) > 0.94)) hz = NVS.min; }
    if (need && e.id !== me.sid && !(need.get(e.id) >= hz)) need.set(e.id, hz);
    if (!s) { S.set(e.id, { at: now, q: e.T.q, v: e.T.v }); (N = N || {})[e.id] = [e.T.r, 1, e.T.n]; (R = R || []).push(e.T.row); continue; }
    if (now - s.at < 1000 / hz - 20) continue; const mv = s.q !== e.T.q; if (!mv && s.v === e.T.v) continue;
    if (s.v !== e.T.v) { const one = s.v === e.T.v - 1 && e.T.df; (N = N || {})[e.id] = one ? [e.T.df] : [e.T.r, 1, e.T.n]; (R = R || []).push(e.T.row); } else R = (R = R || [], R.push(e.T.row), R); s.at = now; s.q = e.T.q; s.v = e.T.v;
  }
  if (S.size > L.length || (S.size === L.length && L.some((e) => !S.has(e.id)))) S.forEach((s, id) => { if (!L.ids.has(id)) { S.delete(id); (G = G || []).push(id); } });
  if (R) out[k] = R; if (N) out[k + 'n'] = N; if (G) out[k + 'g'] = G;
}
function nvList(k, src) { const C = NVC[k], L = []; L.ids = new Set(); for (const e of src) { L.ids.add(e[0]); L.push({ id: e[0], o: e[1], T: nvState(C, e[0], e[1], e[2]) }); } if (C.m.size > L.length) C.m.forEach((T, id) => { if (!L.ids.has(id)) C.m.delete(id); }); return L; }
function nvTick(now, pl) {
  const P = nvList('p', Object.keys(pl).map((k) => [k, pl[k], Math.max(0, Math.min(999, now - (players[k] ? NVT.get(k) || now : FKM && FKM.at ? FKM.at() : now)))])), B = nvList('b', publicBots().map((b) => [String(b.id), b])), need = new Map();
  NV.forEach((V, sid) => {
    const p = players[sid]; if (!p) { NV.delete(sid); return; } const w = p.lookSid && pl[p.lookSid], me = { sid: sid, x: w ? w.x : p.x, y: w ? w.y : p.y, z: w ? w.z : p.z, yaw: p.yaw, pitch: p.pitch }, out = {};   // 見ている相手がいる時は、その人の場所から数える
    nvOne('p', V, P, me, now, need, out); nvOne('b', V, B, me, now, null, out); for (const k in out) { out.t = now % 1e7; io.to(sid).emit('nv', out); break; } if (V.hot.size > 40) V.hot.forEach((t, k) => { if (t < now) V.hot.delete(k); });
  });
  NV.forEach((V, sid) => { const h = need.get(sid) >= 20 ? 20 : 10; if (h >= V.hz) V.hzAt = now; if (h !== V.hz && (h > V.hz || now - V.hzAt > 3000)) { V.hz = h; V.hzAt = now; io.to(sid).emit('netHz', { hz: h }); } });   // 近くにだれもいない時は、送る方も 10回でよい
}
let nvN = 0;
setInterval(() => {   // 0.05秒ごと。前の main.js の人には、今まで通り 0.1秒ごとに全員分（前回と同じ内容なら、3.5秒に1回だけ）
  const room = io.sockets.adapter.rooms.get(GAME_ROOM); nvN++;
  if (!room || room.size === 0) return;   // 誰もゲームに入っていなければ、何も送らない
  const now = Date.now(), pl = publicPlayers();
  if (NV.size) try { nvTick(now, pl); } catch (e) { console.error('[📡]', e); }
  if (nvN % 2) return; if (DG) dgSendBots(now);   // ★ver.51
  const old = NV.size ? Array.from(room).filter((s) => !NV.has(s)) : null; if (old && !old.length) return; const tell = (ev, v) => { if (old) old.forEach((s) => io.to(s).emit(ev, v)); else io.to(GAME_ROOM).emit(ev, v); };
  const ps = JSON.stringify(pl); if (ps !== lastPlayersJson || now - lastPlayersAt >= BCAST_KEEPALIVE_MS) { lastPlayersJson = ps; lastPlayersAt = now; tell('playersUpdate', pl); }
  const bl = publicBots(), bs = JSON.stringify(bl); if (bs !== lastBotsJson || now - lastBotsAt >= BCAST_KEEPALIVE_MS) { lastBotsJson = bs; lastBotsAt = now; tell('botsUpdate', bl); }
}, 50);

setInterval(() => {
  // ★落とし物の時間切れ（決闘場の落とし物は5分）
  if (fxDrops.size === 0) return;

  const now = Date.now();
  const gone = [];
  const redo = [];

  for (const [did, r] of fxDrops) {
    const duel = r.y > DL_LOW && r.y < DL_TOP;   // ★ver.76：空の上の決闘場

    if (now - r.born >= (duel ? DUEL_LOOT_MS : FX_DROP_LIFETIME_MS)) {
      gone.push(did);
    } else if (duel && now - (r.rb || r.born) >= 100 * 1000) {
      redo.push(did);
    }
  }

  const adds = [];

  for (const did of gone) {
    { const r77 = fxDrops.get(did), b77 = r77 && BG_RE.test(r77.id) && BG.m.get(r77.id); if (b77) { b77.t = now - BG.KEEP + 30 * 86400000; BG.dirty.add(bgShard(r77.id)); bgSoon(60000); } }   // ★ver.77：だれも拾わなかった物の中身は、30日で片づける
    fxDrops.delete(did);
  }

  for (const did of redo) {
    const r = fxDrops.get(did);
    if (!r) continue;

    fxDrops.delete(did);
    gone.push(did);

    r.did = ++fxDropSeq;
    r.rb = now;
    fxDrops.set(r.did, r);
    adds.push(fxDropPublic(r));
  }

  if (gone.length) {
    io.to(GAME_ROOM).emit('fxDropGone', { ids: gone });
  }

  if (adds.length) {
    io.to(GAME_ROOM).emit('fxDropAdd', { list: adds });
  }
}, 5000);
  
setInterval(() => {   // Botの上下の動き（吹き飛ばされたら、重力で落ちてくる）
  const dt = 0.05;
  for (const bot of bots) {
    if (bot.health <= 0) continue;
    if (bot.as || bot.mn) continue;   // ★ver.75：飛んでいる（★ver.79：月の Bot も、自分で動く）
    const rest = bot.dg ? DG.FY[bot.dg.f] + BOT_REST_Y : BOT_REST_Y;   // ★ver.51：ダンジョンの Bot は、その階の床
    if (bot.vy === 0 && bot.y <= rest) continue;
    bot.vy -= BOT_GRAV * dt;
    bot.y += bot.vy * dt;
    if (bot.y <= rest) { bot.y = rest; bot.vy = 0; }
  }
}, 50);

function botFireVolley(bot, gun, targetSid) {   // 1回ぶんの射撃（連射する武器は、間をあけて何発か）
  for (let k = 0; k < gun.n; k++) {
    const fire = () => {
      if (bot.health <= 0) return;                 // 撃っている途中でやられたら、そこでやめる
      const p = players[targetSid] || (FKM ? FKM.proxy(targetSid) : null);   // ★ver.44：偽物もねらう
      if (!p || p.health <= 0 || botTowerSafe(p)) return;
      botFireBullet(bot, gun, p, targetSid);
    };
    if (k === 0) fire(); else setTimeout(fire, k * gun.burstGap);
  }
}
function botFireBullet(bot, gun, p, targetSid) {   // 1発（ショットガンは、見た目の粒を何個か）
  const bulletSpeed = Math.round(gun.speed * BOT_BULLET_MUL);
  const hy70 = bot.hy || 0, dx0 = p.x - bot.x, dy0 = p.y - bot.y - hy70, dz0 = p.z - bot.z;   // ★ver.70：丘の高さ
  const dist = Math.sqrt(dx0 * dx0 + dy0 * dy0 + dz0 * dz0);
  const travelTime = dist / bulletSpeed;
  const leadX = p.x + (p.velX || 0) * travelTime * 0.9;
  const leadZ = p.z + (p.velZ || 0) * travelTime * 0.9;
  const originX = bot.x, originY = bot.y + 1.3 + hy70, originZ = bot.z;
  const tdx = leadX - originX, tdy = (p.y + 0.9) - originY, tdz = leadZ - originZ;
  const tlen = Math.sqrt(tdx * tdx + tdy * tdy + tdz * tdz) || 1;
  const aim = (spread) => {
    let ax = tdx / tlen + (Math.random() - 0.5) * spread, ay = tdy / tlen + (Math.random() - 0.5) * spread, az = tdz / tlen + (Math.random() - 0.5) * spread;
    const al = Math.sqrt(ax * ax + ay * ay + az * az) || 1;
    return { x: ax / al, y: ay / al, z: az / al };
  };
  const main = aim(gun.spread);
  const shotTo = (pay) => { if (bot.dg) { for (const s in players) if (players[s].dgNear) io.to(s).emit('remoteShotFired', pay); } else io.to(GAME_ROOM).emit('remoteShotFired', pay); };   // ★ver.51
  shotTo({ originX, originY, originZ, dirX: main.x, dirY: main.y, dirZ: main.z, weaponId: bot.weaponId });
  if (FKM && !bot.dg) FKM.heard({ originX, originY, originZ });   // ★ver.44
  const pellets = gun.pellets || 1;
  for (let k = 1; k < pellets; k++) {   // ショットガンの、見た目だけの粒
    const a2 = aim(gun.spread + 0.1);
    shotTo({ originX, originY, originZ, dirX: a2.x, dirY: a2.y, dirZ: a2.z, weaponId: bot.weaponId });
  }
  const bulletTravelMs = Math.min(1800, Math.max(60, travelTime * 1000));
  setTimeout(() => {
    const p2 = players[targetSid] || (FKM ? FKM.proxy(targetSid) : null);   // ★ver.44：偽物にも当たる
    if (!p2 || p2.health <= 0) return;
    if (DOMS.length && (domPeace(p2) || domSplit({ x: originX, y: originY - 0.4, z: originZ }, p2))) return;   // ★ver.67：🌀
    const travelSec = bulletTravelMs / 1000;
    const bulletX = originX + main.x * bulletSpeed * travelSec;
    const bulletY = originY + main.y * bulletSpeed * travelSec;
    const bulletZ = originZ + main.z * bulletSpeed * travelSec;
    const ddx = p2.x - bulletX, ddy = (p2.y - 0.8) - bulletY, ddz = p2.z - bulletZ;
    const hitDist = Math.sqrt(ddx * ddx + ddy * ddy + ddz * ddz);
    if (hitDist < 2.2 && !fxLineBlocked(originX, originY, originZ, p2.x, p2.y - 0.8, p2.z) && !(bot.dg && dgLineBlocked(originX, originY, originZ, p2.x, p2.y - 0.2, p2.z))) {   // ★弾が飛んでいる間にブロックが置かれたら、当たらない
      let damage = gun.dmg;
      if (pellets > 1) damage = gun.dmg * Math.round(pellets * Math.max(0, 1 - dist / gun.range));   // ショットガン：近いほど、粒がたくさん当たる
      damage = Math.round(damage);
      if (damage > 0) { if (FKM && FKM.has(targetSid)) FKM.botHit(targetSid, damage, bot); else io.to(targetSid).emit('youWereHit', { damage: damage, attackerName: bot.boss ? BOSS_NAME : '🤖 Bot', attackerId: null }); }   // ★ver.44
    }
  }, bulletTravelMs);
}

// ==========================================
// ★ver.70：🤖 ふつうの Bot の頭を作り直し（ボスとダンジョンの Bot は、前のまま）
//   持てる武器は3つまで（銃・予備のピストル・近接）。近いと近接に持ちかえる／弾が切れたらピストル、それも切れたら入れかえ
//   得意な距離を保って左右に動く／壁をよけて回りこむ／見失ったら最後に見た所をさがす／銃の音・撃たれた方を見る／弱ると1回だけ、にげる
// ==========================================
const botBrain = function (E) {   // 🤖 ふつうの Bot の頭（server.js と fx100 で、同じ物を使う）。E＝まわりの調べ方と、撃つ・切るなどの実行
  const RUN = 4.1, WALK = 2.1, SIDE = 2.5, SEE = 42;   // 走る・歩く・横に動く速さ(m/秒)、気づく距離(m)
  // 銃ごとの、得意な距離[近い, 遠い]・弾の数（何回撃てるか）・入れかえの時間・止まってねらう割合
  const GUN = { pistol: [8, 15, 8, 1500, 0.2], smg: [6, 13, 6, 1900, 0.1], rifle: [12, 22, 6, 2200, 0.25], shotgun: [3.6, 8, 4, 2600, 0.05], revolver: [9, 18, 5, 2300, 0.35], marksman: [20, 32, 4, 2500, 0.5], sniper: [22, 29, 3, 2800, 0.55] };
  const MEL = { knife: { reach: 2.4, gap: 1000, dmg: 9 }, katana: { reach: 2.8, gap: 1200, dmg: 11 }, mace: { reach: 2.7, gap: 1450, dmg: 13 } };
  const PI = Math.PI, R = function (a, b) { return a + Math.random() * (b - a); }, wr = function (a) { a = (a + PI) % (PI * 2); return a < 0 ? a + PI : a - PI; }, G = function (k) { return GUN[k] || GUN.pistol; };
  const fresh = function (b) {   // 持てるのは3つまで：銃・予備のピストル・近接
    const m = GUN[b.weaponId] ? b.weaponId : 'pistol', r = Math.random();
    return { kit: [m, m === 'pistol' || m === 'revolver' ? null : 'pistol', r < 0.55 ? 'knife' : r < 0.82 ? 'katana' : 'mace'], mag: {}, w: m, swT: 0, swAt: 0, re: null, reT: 0, foe: null, see: false, tAt: 0, goAt: 0, lx: 0, lz: 0, lAt: -1e9, wait: 0, lookY: 0, yaw: R(-3, 3), pitch: 0, wx: 0, wz: 0, vx: 0, vz: 0, side: Math.random() < 0.5 ? 1 : -1, sideAt: 0, pref: 0, hold: false, turn: 1, gx: null, gz: 0, gAt: 0, stk: 0, hurtAt: -1e9, hurtBy: null, hearAt: 0, fleeT: 0, fled: false, cov: null, fol: null, j: 1, bold: Math.random() < 0.55, rushAt: 0, rushT: 0, cut: 0, backT: 0, st: 0 };
  };
  const mag = function (q, k) { return q.mag[k] === undefined ? (q.mag[k] = G(k)[2]) : q.mag[k]; };
  const swap = function (b, q, w, now) { if (q.w === w) return; q.w = w; b.weaponId = w; q.swAt = now; q.swT = now + (MEL[w] ? 260 : 420); if (q.re && q.re !== w) q.re = null; };
  const load = function (b, q, k, now) { if (q.re === k) return; q.re = k; q.reT = now + G(k)[3] * R(0.95, 1.15); E.act(b, 'r'); };
  const free = function (b, x, z) { return !E.blocked(x, z, b) && (!E.avoid(x, z) || E.avoid(b.x, b.z)); };
  const steer = function (b, q, a, len, gd, now) {   // 進みたい向き a から、通れる向きをさがす。gd＝行きたい所までの距離（0＝ただの横歩き）
    if (E.blocked(b.x, b.z, b)) { q.fol = null; return a; } const ok = function (t, l) { const x = Math.sin(t), z = Math.cos(t); return free(b, b.x + x * 0.5, b.z + z * 0.5) && free(b, b.x + x * l, b.z + z * l); };
    const F = q.fol; if (F && gd) {   // 壁ぞいに回りこんでいる途中：壁を片側に見ながら進む
      if (now - F.t > F.max) { q.fol = null; q.turn = -F.s; } else if (gd < F.d - 0.6 && ok(a, len * 1.6)) q.fol = null; else { for (let i = 0; i < 13; i++) { const t = F.h - F.s * 0.6 + F.s * 0.3 * i; if (ok(t, 0.95)) { F.h = t; return t; } } q.fol = null; return null; }
    }
    if (ok(a, len)) return a; for (let i = 1; i < 9; i++) for (let k = 0; k < 2; k++) { const sg = k ? -q.turn : q.turn, t = a + sg * 0.34 * i; if (!ok(t, len)) continue; if (gd && i > 1) q.fol = { s: sg, h: t, d: gd, t: now, max: R(7000, 11000) }; if (k && i > 1) q.turn = sg; return t; } return null;
  };
  const cover = function (b, f) {   // 相手から見えない所（近い順）
    const a0 = R(0, PI * 2); for (let r = 4; r <= 10; r += 3) for (let i = 0; i < 10; i++) { const a = a0 + i * PI / 5, x = b.x + Math.sin(a) * r, z = b.z + Math.cos(a) * r; if (Math.hypot(x - f.x, z - f.z) > 4 && free(b, x, z) && !E.clear(x, b.y + 1 + (b.hy || 0), z, f.x, f.y + 0.6, f.z)) return { x: x, z: z }; } return null;
  };

  const think = function (b, now, foes) {   // 考える（0.1秒ごと）
    const q = b.q || (b.q = fresh(b)), hy = b.hy || 0; if (q.re && now >= q.reT) { q.mag[q.re] = G(q.re)[2]; q.re = null; }
    // ---- だれをねらうか ----
    if (now >= q.tAt) {
      q.tAt = now + R(180, 300); let best = null, bs = 1e9; const hot = now - q.hurtAt < 5000;
      for (let i = 0; i < foes.length; i++) {
        const f = foes[i], dx = f.x - b.x, dy = f.y - b.y - hy, dz = f.z - b.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz); if (d > SEE) continue; const same = f.id === q.foe, hit = hot && f.id === q.hurtBy;
        if (!same && !hit && d > 9 && Math.abs(wr(Math.atan2(-dx, -dz) - q.yaw)) > 1.8) continue;   // 後ろの人には、近くないと気づかない
        const s = d - (same ? 7 : 0) - (hit ? 12 : 0); if (s >= bs || !E.clear(b.x, b.y + 1 + hy, b.z, f.x, f.y + 0.6, f.z)) continue; best = f; bs = s;
      }
      if (best) { if (!q.see || q.foe !== best.id) q.goAt = now + R(380, 750); q.see = true; q.foe = best.id; } else q.see = false;
    }
    let foe = null; if (q.see) for (let i = 0; i < foes.length; i++) if (foes[i].id === q.foe) foe = foes[i]; if (!foe) q.see = false;
    let mx = 0, mz = 0, sp = 0, gd = 0, face = q.yaw, pit = 0, rate = 4.5; q.st = q.re ? 2 : 0;
    if (foe) {
      const dx = foe.x - b.x, dz = foe.z - b.z, d = Math.hypot(dx, dz) || 0.01, dy = foe.y - b.y - hy, ux = dx / d, uz = dz / d, near = Math.abs(dy) < 1.9, main = q.kit[0], sub = q.kit[1], mel = q.kit[2]; q.lx = foe.x; q.lz = foe.z; q.lAt = now; face = Math.atan2(-dx, -dz); pit = Math.max(-0.9, Math.min(0.9, Math.atan2(dy, d))); rate = 7;
      // ---- 武器をえらぶ：近いと近接、弾が切れたらピストル、それも切れたら入れかえ ----
      if (!q.rushAt) q.rushAt = now + R(3000, 9000); if (now > q.rushAt) { q.rushAt = now + R(8000, 15000); if (near && d < 14 && d > 3 && b.health > 40 && Math.random() < (q.bold ? 0.75 : 0.35)) q.rushT = now + 3600; }   // ときどき、近接で つっこむ
      let w = main; const back = now < q.backT; if (near && !back && (d < 3.4 || now < q.rushT)) w = mel; else if (q.w === mel && near && !back && d < 6 && now - q.swAt < 4500) w = mel; else if (mag(q, main) > 0) w = main; else if (sub && mag(q, sub) > 0 && d > 4) w = sub; else if (near && d < 7.5 && q.bold) w = mel;
      if (w !== q.w && now - q.swAt > 700) swap(b, q, w, now); const me = MEL[q.w], g = me ? null : G(q.w); if (g && !q.re && mag(q, q.w) <= 0) { load(b, q, q.w, now); q.cov = cover(b, foe); }
      if (!q.re) q.st = 1;
      // ---- 動き：得意な距離を保って、左右に動く ----
      if (now >= q.sideAt) { q.side = Math.random() < 0.5 ? -1 : 1; q.pref = me ? 0 : R(g[0], g[1]); q.hold = !me && Math.random() < g[4]; q.sideAt = now + R(600, 1900) * (q.hold ? 0.6 : 1); }
      let rad = 0, sd = q.side; sp = SIDE; if (me) { rad = d > 1.7 ? 1 : d < 1.1 ? -0.4 : 0; sd *= d > 4 ? 0.3 : 0.45; sp = d > 2.4 ? RUN * 1.05 : SIDE; } else if (d > g[1]) { rad = 1; sd *= 0.5; sp = RUN; gd = d; } else if (d < g[0]) { rad = -0.9; sd *= 0.7; sp = SIDE * 1.1; } else if (q.hold) sp = 0; else if (Math.abs(d - q.pref) > 1.5) rad = d > q.pref ? 0.75 : -0.6;
      if (b.health < 34 && !q.fled) { q.fled = true; if (Math.random() < 0.7) { q.fleeT = now + 4000; q.cov = cover(b, foe); } }   // 弱ったら、1回だけ にげる
      if (now < q.fleeT || (q.re && q.cov)) { const c = q.cov; if (c && Math.hypot(c.x - b.x, c.z - b.z) > 0.8) { mx = c.x - b.x; mz = c.z - b.z; gd = Math.hypot(mx, mz); } else { mx = -ux - uz * q.side * 0.5; mz = -uz + ux * q.side * 0.5; } sp = RUN; if (!q.re) face = Math.atan2(-mx, -mz); } else { mx = ux * rad - uz * sd; mz = uz * rad + ux * sd; q.cov = q.re ? q.cov : null; }
      // ---- 攻撃 ----
      const off = Math.abs(wr(Math.atan2(-dx, -dz) - q.yaw));
      if (me) { if (near && d < me.reach && off < 0.7 && now >= q.swT && now - b.lastShot > me.gap) { b.lastShot = now; E.melee(b, foe, me); if (++q.cut >= 3 && Math.random() < 0.6) { q.cut = 0; q.rushT = 0; q.backT = now + R(2400, 4000); } }   // 何回か切ったら、いったん はなれる
      }
      else if (!q.re && off < 0.35 && now >= q.swT && now >= q.goAt && Math.sqrt(d * d + dy * dy) <= E.range(q.w) && now - b.lastShot > E.gap(q.w) * q.j) { b.lastShot = now; q.j = R(1.1, 1.5); q.mag[q.w]--; E.fire(b, foe, q.w); }
    } else {
      const tidy = function () { if (q.re) return; for (let i = 0; i < 2; i++) { const k = q.kit[i]; if (k && mag(q, k) < G(k)[2]) { swap(b, q, k, now); load(b, q, k, now); return; } } if (now - q.lAt > 2500) swap(b, q, q.kit[0], now); };
      if (now - q.lAt < 9000) {   // 見失った：最後に見た所・音のした所へ行って、見回す
        const dx = q.lx - b.x, dz = q.lz - b.z, d = Math.hypot(dx, dz); if (now - q.lAt > 900) tidy();
        if (now < q.wait) { face = q.lookY + Math.sin(now / 480) * 1.1; } else if (d > 1.8) { mx = dx; mz = dz; gd = d; sp = RUN * 0.85; face = Math.atan2(-dx, -dz); q.lookY = face; } else { q.wait = now + R(1500, 2600); q.lAt = now - 9000 + (q.wait - now); }
      } else {   // 見回り
        tidy(); q.foe = null; if (now < q.wait) face = q.lookY + Math.sin(now / 900) * 0.8;
        else { const d = q.gx === null ? 0 : Math.hypot(q.gx - b.x, q.gz - b.z); if (d < 1.4 || now > q.gAt) { const s = E.spot(b); if (q.gx !== null && Math.random() < 0.6) q.wait = now + R(700, 3000); q.gx = s.x; q.gz = s.z; q.gAt = now + 25000; q.lookY = q.yaw; } else { mx = q.gx - b.x; mz = q.gz - b.z; gd = d; sp = WALK; face = Math.atan2(-mx, -mz); } }
      }
    }
    // ---- 仲間と重ならない・壁をよける ----
    const M = E.mates(b); for (let i = 0; i < M.length; i++) { const x = b.x - M[i].x, z = b.z - M[i].z, d = Math.hypot(x, z); if (d < 2.4 && d > 0.01) { const l = Math.hypot(mx, mz) || 1; mx = mx / l + x / d * 0.9; mz = mz / l + z / d * 0.9; if (!sp) sp = WALK * 0.7; } }
    if (sp > 0 && (mx || mz)) { if (!gd) q.fol = null; const t = steer(b, q, Math.atan2(mx, mz), foe ? 1.2 : 1.6, gd, now); if (t === null) { q.wx = q.wz = 0; } else { q.wx = Math.sin(t) * sp; q.wz = Math.cos(t) * sp; if (!foe && now >= q.wait) face = Math.atan2(-q.wx, -q.wz); } } else q.wx = q.wz = 0;
    q.face = face; q.rate = rate; q.pw = pit;
  };
  const move = function (b, dt, now, slow) {   // 動く
    const q = b.q; if (!q) return; const k = Math.min(1, dt * 7), ox = b.x, oz = b.z; q.vx += (q.wx - q.vx) * k; q.vz += (q.wz - q.vz) * k; const e = wr((q.face || 0) - q.yaw), m = (q.rate || 4) * dt; q.yaw = wr(q.yaw + Math.max(-m, Math.min(m, e))); q.pitch += ((q.pw || 0) - q.pitch) * Math.min(1, dt * 8);
    const want = Math.hypot(q.vx, q.vz) * slow; if (want < 0.05) { q.stk = 0; return; } const r = E.move(b, b.x + q.vx * slow * dt, b.z + q.vz * slow * dt); b.x = r.x; b.z = r.z;
    if (Math.hypot(b.x - ox, b.z - oz) < want * dt * 0.3) q.stk += dt; else q.stk = Math.max(0, q.stk - dt); if (q.stk > 0.6) { q.stk = 0; q.turn = -q.turn; q.side = -q.side; q.sideAt = now + 900; q.gAt = 0; q.cov = null; q.fol = null; }   // ひっかかったら、向きを変える
  };
  const hear = function (b, x, z, now) { const q = b.q; if (!q || q.see || now < q.hearAt || Math.hypot(x - b.x, z - b.z) > 36) return; q.hearAt = now + 3000; if (Math.random() < 0.35) return; q.lx = x + R(-4, 4); q.lz = z + R(-4, 4); q.lAt = now; q.wait = now + R(250, 900); q.lookY = Math.atan2(b.x - x, b.z - z); };   // 銃の音
  const hurt = function (b, id, x, z, now) { const q = b.q; if (!q) return; q.hurtBy = id; q.hurtAt = now; q.tAt = 0; if (Math.random() < 0.45) { q.side = -q.side; q.hold = false; q.sideAt = now + R(500, 1200); } if (!q.see && x !== undefined) { q.lx = x; q.lz = z; q.lAt = now; q.wait = 0; } };   // 撃たれた
  return { think: think, move: move, hear: hear, hurt: hurt, fresh: fresh, MEL: MEL, GUN: GUN };
};
const botFoe = (sid) => players[sid] || (FKM ? FKM.proxy(sid) : null);
const BOT_ENV = {
  blocked: (x, z, b) => { for (const o of STATIC_OBSTACLES) if (x > o.x - o.hx && x < o.x + o.hx && z > o.z - o.hz && z < o.z + o.hz) return true; return fxBotBlocked(x, z, b.y); },
  avoid: (x, z) => { const l = WORLD_HALF - 4; return Math.abs(x) > l || Math.abs(z) > l || Math.hypot(x - ONLINE_TOWER.x, z - ONLINE_TOWER.z) < 12 || mineIn(x, z); },   // 出現の塔の下・鉱山には入らない
  clear: (ax, ay, az, bx, by, bz) => !fxLineBlocked(ax, ay, az, bx, by, bz),
  range: (k) => (BOT_GUNS[k] || BOT_GUNS.pistol).range,
  gap: (k) => (BOT_GUNS[k] || BOT_GUNS.pistol).gap,
  move: (b, x, z) => resolveBotMove(b.x, b.z, x, z, b.y),
  mates: (b) => bots.filter((o) => o !== b && !o.boss && !o.dg && !o.as && !o.mn && o.health > 0),
  spot: (b) => {   // 次に見回る所（半分くらいは、近くにいる人のほうへ）
    let n = null, nd = 160; if (Math.random() < 0.45) for (const sid in players) { const p = players[sid]; if (!(p.health > 0) || p.invis || p.y > 60 || botTowerSafe(p)) continue; const d = Math.hypot(p.x - b.x, p.z - b.z); if (d < nd) { nd = d; n = p; } }
    const c = n || b, l = FIELD_HALF * 0.92; for (let i = 0; i < 12; i++) { const a = Math.random() * 6.2832, r = n ? 14 + Math.random() * 18 : 16 + Math.random() * 34, x = Math.max(-l, Math.min(l, c.x + Math.cos(a) * r)), z = Math.max(-l, Math.min(l, c.z + Math.sin(a) * r)); if (!BOT_ENV.blocked(x, z, b) && !BOT_ENV.avoid(x, z)) return { x: x, z: z }; }
    return randomSpot();
  },
  act: (b, a) => { io.to(GAME_ROOM).emit('fxBotAct', { id: b.id, a: a }); },   // 見た目の知らせ（m＝近接をふる r＝弾の入れかえ）
  fire: (b, f, k) => { botFireVolley(b, BOT_GUNS[k] || BOT_GUNS.pistol, f.id); },
  melee: (b, f, m) => {
    BOT_ENV.act(b, 'm'); setTimeout(() => {   // ふりかぶってから当たる。その間に離れれば、当たらない
      if (!(b.health > 0) || (b.stunnedUntil && Date.now() < b.stunnedUntil)) return; const p = botFoe(f.id); if (!p || !(p.health > 0) || botTowerSafe(p)) return;
      const hy = b.hy || 0, dx = p.x - b.x, dz = p.z - b.z, d = Math.hypot(dx, dz) || 0.01; if (d > m.reach + 0.6 || Math.abs(p.y - b.y - hy) > 2.3 || fxLineBlocked(b.x, b.y + 0.6 + hy, b.z, p.x, p.y + 0.4, p.z)) return;
      if (DOMS.length && (domPeace(p) || domSplit({ x: b.x, y: b.y + 0.85, z: b.z }, p))) return;
      if (FKM && FKM.has(f.id)) FKM.botHit(f.id, m.dmg, b); else io.to(f.id).emit('youWereHit', { damage: m.dmg, attackerName: '🤖 Bot', attackerId: null, kbX: round2(dx / d), kbZ: round2(dz / d), kbForce: 2.5 });
    }, 170);
  }
};
const BRAIN = botBrain(BOT_ENV);
const botPlain = (b) => !b.boss && !b.dg && !b.as && !b.mn && b.health > 0;
function botHear(d) { const x = Number(d && d.originX), z = Number(d && d.originZ); if (!Number.isFinite(x) || !Number.isFinite(z)) return; const now = Date.now(); for (const b of bots) if (botPlain(b)) BRAIN.hear(b, x, z, now); }
function botHurt(b, id, p) { if (p && botPlain(b)) BRAIN.hurt(b, id, p.x, p.z, Date.now()); }
setInterval(() => {
  let any = false; for (const s in players) { any = true; break; } if (!any) return;   // だれもいない時は、考えない
  const now = Date.now(), foes = []; for (const sid in players) { const p = players[sid]; if (p.health > 0 && !p.invis && !botTowerSafe(p) && !duelActive(sid)) foes.push({ id: sid, x: p.x, y: p.y, z: p.z, p: p }); }
  if (FKM) for (const [sid, p] of FKM.botTargets()) if (p.health > 0 && !botTowerSafe(p)) foes.push({ id: sid, x: p.x, y: p.y, z: p.z, p: p });
  for (const bot of bots) {
    if (!botPlain(bot)) continue;
    if (DOMS.length && bot.y < 500) { domKeep('b' + bot.id, bot, now, true); const q = domIn(bot.x, 0, bot.z, now); if (q && q.k === 'toki' && domClock((now - q.t1) / 1000).on) continue; }   // 🌀 外に出られない・時が止まる
    if (bot.stunnedUntil && now < bot.stunnedUntil) { if (bot.q) bot.q.vx = bot.q.vz = 0; continue; }
    bot.hy = (FKM && FKM.hill(bot.x, bot.z)) || 0; const F = DOMS.length ? foes.filter((f) => !domSplit({ x: bot.x, y: bot.y + 0.85, z: bot.z }, f.p)) : foes;
    BRAIN.think(bot, now, F); BRAIN.move(bot, 0.1, now, bot.slowUntil && now < bot.slowUntil ? BOT_SLOW_MUL : 1);
  }
}, 100);

setInterval(() => {   // ボス・ダンジョンの Bot のAI（0.2秒ごと）
  const now = Date.now(); if (DOMS.length) domTick(now);
  for (const bot of bots) {
    if (bot.health <= 0 || bot.as || bot.mn || (!bot.boss && !bot.dg)) continue;   // ★ver.70：ふつうの Bot は、上の新しい頭で動く
    if (DOMS.length && !bot.dg && bot.y < 500) { domKeep('b' + bot.id, bot, now, true); const q67 = domIn(bot.x, 0, bot.z, now); if (q67 && q67.k === 'toki' && domClock((now - q67.t1) / 1000).on) continue; }   // ★ver.67：🌀 外に出られない・時が止まる
    if (bot.stunnedUntil && now < bot.stunnedUntil) continue;
    const slowK = (bot.slowUntil && now < bot.slowUntil) ? BOT_SLOW_MUL : 1;   // ★鈍足中は、動きが 0.4 倍
    if (bot.dg) { if (dgS.active) dgBotTick(bot, now, slowK); continue; }   // ★ver.51：ダンジョンの Bot（近くにだれもいない時は止まっている）

    let nearest = null, nearestDist = Infinity, nearestSid = null;
    for (const sid of Object.keys(players)) {
      const p = players[sid];
      const dx = p.x - bot.x, dy = p.y - bot.y, dz = p.z - bot.z;
      const d = Math.sqrt(dx*dx + dy*dy + dz*dz);
      if (d < nearestDist) { nearestDist = d; nearest = p; nearestSid = sid; }
    }
    if (FKM && !bot.boss) for (const [sid, p] of FKM.botTargets()) {   // ★ver.44：ふつうの Bot は、偽物もねらう
      const dx = p.x - bot.x, dy = p.y - bot.y, dz = p.z - bot.z, d = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (d < nearestDist) { nearestDist = d; nearest = p; nearestSid = sid; }
    }

    if (nearest && nearestDist < 40 && !botTowerSafe(nearest) && !(DOMS.length && domSplit({ x: bot.x, y: bot.y + 0.85, z: bot.z }, nearest))) {
      const dx = nearest.x - bot.x, dz = nearest.z - bot.z;
      const horizLen = Math.hypot(dx, dz) || 1;
      if (horizLen > 8) {
        const moved = resolveBotMove(bot.x, bot.z, bot.x + (dx / horizLen) * 0.5 * slowK, bot.z + (dz / horizLen) * 0.5 * slowK, bot.y);
        bot.x = moved.x; bot.z = moved.z;
      }

  const gun = bot.boss ? BOSS_GUN : (BOT_GUNS[bot.weaponId] || BOT_GUNS.pistol);// ★持っている武器ごとに、撃つ間隔・連射・ダメージ・届く距離が違う
      if (now - bot.lastShot > gun.gap && nearestDist <= gun.range && !fxLineBlocked(bot.x, bot.y + 1.3, bot.z, nearest.x, nearest.y + 0.9, nearest.z)) {   // ★ブロックの壁の向こうからは撃ってこない
        bot.lastShot = now;
        botFireVolley(bot, gun, nearestSid);
      }
    } else {
      if (Math.hypot(bot.targetX - bot.x, bot.targetZ - bot.z) < 1) {
        const p = randomSpot(); bot.targetX = p.x; bot.targetZ = p.z;
      }
      const dx = bot.targetX - bot.x, dz = bot.targetZ - bot.z;
      const len = Math.hypot(dx, dz) || 1;
      const moved = resolveBotMove(bot.x, bot.z, bot.x + (dx / len) * 0.2 * slowK, bot.z + (dz / len) * 0.2 * slowK, bot.y);
      bot.x = moved.x; bot.z = moved.z;
    }
  }
}, 200);

// ===== ⚔️ ★ver.76：決闘（/duel を作り直し） =====
//   ・会場は、空の上の別の場所に6つ（形は、2人のゲームの画面が作る）。同時に6組まで戦える
//   ・ラウンド制。時間・得点・勝ち負けは、ここが決める。戦っていない時（準備・ラウンドの間）は、ダメージが通らない
//   ・ふつうは持ち物が減らない練習試合。「真剣勝負」だけ、負けた人が持ち物を落とす
const DL_SLOT = [[-240, -240], [0, -240], [240, -240], [-240, 240], [0, 240], [240, 240]], DL_LOW = 560, DL_TOP = 760;   // 会場のまん中（x, z）と、落とし物を「決闘場の物」とみなす高さ
const DL_MAPS = ['shrine', 'harbor', 'dojo', 'roof', 'snow'], DL_KITS = ['assault', 'shotgun', 'sniper', 'pistol', 'blade'];
const DL_T = { inv: 45000, load: 30000, count: 3600, round: 110000, gap: 4300, last: 2700, over: 45000, loot: 180000, quiet: 9000 };   // 申し込み・読みこみ・はじまる前・1ラウンド・間・最後・結果・拾う時間・返事がない時間（ms）
const DUEL_LOOT_MS = DL_T.loot + 20000;
const duels = new Map(), duelOf = new Map(), dlRec = new Map(), dlNo = new Map();   // 番号 → 決闘 ／ 人 → 決闘 ／ 2人の対戦成績 ／ 断られた後の待ち時間
let duelSeq = 0;
const dlSend = (sid, op, o) => { if (players[sid]) io.to(sid).emit('dl', Object.assign({ op: op }, o || {})); }, dlBoth = (d, op, f) => [d.a, d.b].forEach((s, i) => dlSend(s, op, typeof f === 'function' ? f(i) : f));
const dlName = (d, i) => { const p = players[i ? d.b : d.a]; return p ? p.name : i ? d.bn : d.an; }, dlMy = (L, i) => (i ? [L[1], L[0]] : L.slice());
function duelOther(d, sid) { return d.a === sid ? d.b : d.a; }
function duelActive(sid) { const x = duelOf.get(sid); return x && x.phase !== 'inv' ? x : null; }   // 決闘場にいるなら、その決闘
function duelFree(d, sid) { if (duelOf.get(sid) === d) { duelOf.delete(sid); io.to(sid).emit('duelEnd', { reason: 'cancel' }); if (players[sid]) cbClear(sid); } }   // duelEnd：チームの画面（味方に当たるか）用の合図
function duelClear(d) { clearTimeout(d.tm); duels.delete(d.id); duelFree(d, d.a); duelFree(d, d.b); d.phase = 'done'; }
function dlWhy(sid, me) {   // いま決闘できない理由（なければ ''）
  const p = players[sid]; if (!p || !(p.health > 0)) return me ? 'やられている間は、決闘できません' : 'その人は、やられています'; const w = cbTime(p) > 0 ? '戦闘中' : p.y >= NETHER_Y ? '煉獄にいる間' : DG && dgInB(p.x, p.z, 0) ? '試練の塔にいる間' : vhRide(sid) || CRA.has(sid) || CRB.has(sid) ? '乗り物に乗っている間' : ''; return !w ? '' : me ? w + 'は、決闘できません' : 'その人は、いま決闘できません';
}
function dlAsk(sid, d) {
  const me = players[sid], no = (t) => { dlSend(sid, 'off', { t: t }); }; if (!IS_MAIN && !WCFG.pvp) return no('このサーバーは、PvP がオフです'); if (duelOf.has(sid)) return no('いま、決闘中（または申し込み中）です');
  const to = String(d.to || ''), nm = to.trim().toLowerCase(); let t = players[to] && to !== sid ? to : ''; if (!t) for (const s in players) if (s !== sid && String(players[s].name || '').toLowerCase() === nm) { t = s; break; }
  let T = t ? players[t] : null; if (!t && FKM) { const f = FKM.has(to) ? FKM.target(to) : FKM.byName(nm); if (f) { t = FKM.has(to) ? to : f.pid; T = f; } } if (!t || !T) return no('その人は、いまオンラインにいません');   // 偽物プレイヤーは、返事をしない人と同じ
  let w = dlWhy(sid, true); if (w) return no(w); if (players[t]) { w = dlWhy(t, false); if (w) return no(w); } if (duelOf.has(t)) return no(T.name + ' は、ほかの決闘中（または申し込み中）です');
  const nk = sid + '|' + t; if ((dlNo.get(nk) || 0) > Date.now()) return no('断られたばかりです。少し待ってから、もう一度どうぞ');
  const n = Math.floor(Number(d.n)), o = { map: DL_MAPS.includes(d.map) ? d.map : 'auto', kit: DL_KITS.includes(d.kit) || d.kit === 'own' ? d.kit : 'random', n: n >= 1 && n <= 3 ? n : 2, bet: d.bet && (IS_MAIN || WCFG.dropOnDeath) ? 1 : 0 }; if (o.bet) o.kit = 'own';   // 真剣勝負は、自分の持ち物で戦う
 
  const du = { id: ++duelSeq, a: sid, b: t, an: me.name, bn: T.name, o: o, phase: 'inv', slot: -1, tm: null }; duels.set(du.id, du); duelOf.set(sid, du); duelOf.set(t, du);
  du.tm = setTimeout(() => { dlSend(du.a, 'off', { t: du.bn + ' から返事がなかったので、申し込みは取り消されました' }); dlSend(du.b, 'off', {}); duelClear(du); }, DL_T.inv);
  dlSend(t, 'inv', { from: me.name, o: o, ms: DL_T.inv }); dlSend(sid, 'asked', { to: T.name, o: o, ms: DL_T.inv });
}
function dlYes(d) {
  const w = dlWhy(d.a, true) || dlWhy(d.b, true); if (w) { dlBoth(d, 'off', { t: '始められませんでした（どちらかが、' + w + '）' }); duelClear(d); return; }
  const used = new Set(); duels.forEach((x) => { if (x !== d && x.slot >= 0) used.add(x.slot); }); d.slot = DL_SLOT.findIndex((q, i) => !used.has(i)); if (d.slot < 0) { dlBoth(d, 'off', { t: 'いま、決闘場がいっぱいです。少し待ってから、もう一度どうぞ' }); duelClear(d); return; }
  clearTimeout(d.tm); d.mp = d.o.map === 'auto' ? DL_MAPS[Math.floor(Math.random() * DL_MAPS.length)] : d.o.map; d.phase = 'load'; dlZero(d); [d.a, d.b].forEach((s) => { cbClear(s); io.to(s).emit('duelStart', { v: 2 }); });
  dlBoth(d, 'start', (i) => ({ side: i, opp: [i ? d.a : d.b, dlName(d, 1 - i)], map: d.mp, o: d.o, slot: d.slot, x: DL_SLOT[d.slot][0], z: DL_SLOT[d.slot][1] })); d.tm = setTimeout(() => { if (d.phase === 'load') dlBye(d, '会場の準備ができませんでした'); }, DL_T.load);
}
function dlZero(d) { d.r = 0; d.w = [0, 0]; d.rs = []; d.dmg = [0, 0]; d.hit = [0, 0]; d.rdy = [0, 0]; d.again = [0, 0]; d.dn = ['', '']; d.k = ''; }
function dlRound(d) {
  clearTimeout(d.tm); d.phase = 'count'; d.r++; d.dn = ['', '']; if (d.o.kit === 'random') { const L = DL_KITS.filter((x) => x !== d.k); d.k = L[Math.floor(Math.random() * L.length)]; } else d.k = d.o.kit;
  dlBoth(d, 'round', (i) => ({ r: d.r, ms: DL_T.count, kit: d.k, w: dlMy(d.w, i) }));
  d.tm = setTimeout(() => { d.phase = 'fight'; d.at = Date.now(); dlBoth(d, 'go', { ms: DL_T.round }); d.tm = setTimeout(() => { const a = players[d.a], b = players[d.b], x = ((a && a.health) || 0) - ((b && b.health) || 0); dlEnd(d, Math.abs(x) < 1 ? -1 : x > 0 ? 0 : 1, 'time'); }, DL_T.round); }, DL_T.count);
}
function dlDown(sid, why) {   // たおれた・場外に出た。ほとんど同時なら、引き分け
  const d = duelOf.get(sid); if (!d || d.phase !== 'fight') return; const i = d.a === sid ? 0 : 1; if (d.dn[i]) return; d.dn[i] = why; if (!d.dn[1 - i]) setTimeout(() => { if (d.phase === 'fight') dlEnd(d, d.dn[0] && d.dn[1] ? -1 : d.dn[0] ? 1 : 0, d.dn[0] || d.dn[1]); }, 280);
}
function dlEnd(d, win, why) {
  clearTimeout(d.tm); d.phase = 'gap'; if (win >= 0) d.w[win]++; d.rs.push([win, Date.now() - d.at, why]); dlBoth(d, 'end', (i) => ({ r: d.r, win: win < 0 ? 0 : win === i ? 1 : -1, why: why, w: dlMy(d.w, i) }));
  const fin = Math.max(d.w[0], d.w[1]) >= d.o.n || d.r >= d.o.n * 2 + 2; d.tm = setTimeout(() => { if (fin) dlOver(d, d.w[0] === d.w[1] ? -1 : d.w[0] > d.w[1] ? 0 : 1, ''); else dlRound(d); }, fin ? DL_T.last : DL_T.gap);
}
function dlOver(d, win, why) {   // 試合の終わり。why：quit 降参 ／ left 抜けた ／ quiet 返事がない
  if (d.phase === 'over' || d.phase === 'loot' || d.phase === 'done') return; clearTimeout(d.tm); d.phase = 'over'; d.again = [0, 0]; const a = players[d.a], b = players[d.b], L = win < 0 ? -1 : 1 - win;
  let R = [0, 0]; if (a && b) { const k = [String(a.id), String(b.id)].sort(), key = k.join('|'), q = dlRec.get(key) || [0, 0], f = k[0] === String(a.id) ? 0 : 1; if (win >= 0) q[win === 0 ? f : 1 - f]++; dlRec.delete(key); dlRec.set(key, q); while (dlRec.size > 2000) dlRec.delete(dlRec.keys().next().value); R = f ? [q[1], q[0]] : q.slice(); }
  const bet = d.o.bet && win >= 0 && why !== 'quiet'; dlBoth(d, 'over', (i) => ({ win: win < 0 ? 0 : win === i ? 1 : -1, why: why, w: dlMy(d.w, i), rs: d.rs.map((q) => [q[0] < 0 ? 0 : q[0] === i ? 1 : -1, q[1], q[2]]), dmg: dlMy(d.dmg, i).map(Math.round), hit: dlMy(d.hit, i), rec: dlMy(R, i), bet: bet ? 1 : 0, ms: bet ? DL_T.loot : DL_T.over }));
  if (win >= 0) io.to(GAME_ROOM).emit('dlNews', { a: dlName(d, win), b: dlName(d, L), w: [d.w[win], d.w[L]], m: d.mp, q: why });
  if (bet) { d.phase = 'loot'; const s = L ? d.b : d.a; dlSend(s, 'die', { by: L ? d.a : d.b, n: dlName(d, win) }); setTimeout(() => duelFree(d, s), 4000); d.tm = setTimeout(() => dlBye(d, ''), DL_T.loot); } else d.tm = setTimeout(() => dlBye(d, ''), DL_T.over);
  if (why === 'quiet') { const s = L ? d.b : d.a; dlSend(s, 'bye', { t: '返事がとぎれたので、決闘は終わりました' }); duelFree(d, s); }
}
function dlBye(d, t) { [d.a, d.b].forEach((s) => { if (duelOf.get(s) === d) dlSend(s, 'bye', { t: t || '' }); }); duelClear(d); }
function dlLeave(sid) {   // 結果を見たあと、もどる
  const d = duelOf.get(sid); if (!d) return; const o = duelOther(d, sid); dlSend(sid, 'bye', {}); duelFree(d, sid); if (duelOf.get(o) === d) dlSend(o, 'gone', { t: '相手は、元の場所にもどりました' }); else duelClear(d);
}
function dlHit(sid, dmg, tg) { const d = duelOf.get(sid); if (!d || d.phase !== 'fight') return; const i = d.a === sid ? 0 : 1; d.hit[i]++; d.dmg[i] += Math.min(dmg, Math.max(0, tg.health || 0)); }
function duelOnDeath(sid) { const d = duelOf.get(sid); if (!d || d.phase === 'inv') return; if (d.phase === 'loot') duelFree(d, sid); else dlDown(sid, 'down'); }   // 本当にたおれた（真剣勝負の負け）
function duelLeft(sid) {   // 退出した（disconnect から呼ぶ）
  const d = duelOf.get(sid); if (!d) return; const o = duelOther(d, sid), i = d.a === sid ? 0 : 1;
  if (d.phase === 'inv') { dlSend(o, 'off', { t: i ? '相手が退出したので、申し込みは取り消されました' : '' }); duelClear(d); return; }
  if (d.phase === 'load') { duelOf.delete(sid); dlBye(d, '相手が退出したので、元の場所にもどりました'); return; }
  if (d.phase !== 'over' && d.phase !== 'loot') { const w = d.w.slice(); dlOver(d, 1 - i, 'left'); void w; } duelOf.delete(sid); if (duelOf.get(o) === d) dlSend(o, 'gone', { t: '相手は、退出しました' }); else duelClear(d);
}
function dlOn(sid, d) {   // 画面からの知らせ
  const me = players[sid]; if (!me || !d || typeof d !== 'object' || !fxRate(me, 'dl', 4, 14)) return; const op = String(d.op || ''), du = duelOf.get(sid), i = du && du.a === sid ? 0 : 1; if (op === 'ask') { if (fxRate(me, 'dlAsk', 0.25, 4)) dlAsk(sid, d); else dlSend(sid, 'off', { t: '少し待ってから、もう一度どうぞ' }); return; } if (!du) return;
  if (op === 'yes') { if (du.phase === 'inv' && i === 1) dlYes(du); } else if (op === 'no') { if (du.phase !== 'inv') return; if (i === 1) { dlNo.set(du.a + '|' + du.b, Date.now() + 20000); while (dlNo.size > 500) dlNo.delete(dlNo.keys().next().value); } dlSend(duelOther(du, sid), 'off', { t: i === 1 ? me.name + ' に断られました' : '申し込みは取り消されました' }); dlSend(sid, 'off', { t: i === 1 ? '' : '申し込みを取り消しました' }); duelClear(du); }
  else if (op === 'ready') { if (du.phase !== 'load') return; du.rdy[i] = 1; if (du.rdy[0] && du.rdy[1]) dlRound(du); } else if (op === 'down') dlDown(sid, d.w === 'out' ? 'out' : 'down');
  else if (op === 'again') { if (du.phase !== 'over' || duelOf.get(duelOther(du, sid)) !== du) return; du.again[i] = 1; if (du.again[0] && du.again[1]) { clearTimeout(du.tm); const mp = du.mp; dlZero(du); if (du.o.map === 'auto') { const L = DL_MAPS.filter((x) => x !== mp); du.mp = L[Math.floor(Math.random() * L.length)]; } du.phase = 'load'; dlBoth(du, 're', { map: du.mp }); du.tm = setTimeout(() => { if (du.phase === 'load') dlBye(du, '会場の準備ができませんでした'); }, DL_T.load); } else dlSend(duelOther(du, sid), 'again', {}); }
  else if (op === 'quit') { if (du.phase === 'inv') { dlOn(sid, { op: 'no' }); return; } if (du.phase === 'over' || du.phase === 'loot') { dlLeave(sid); return; } if (du.phase === 'load') { dlBye(du, '取りやめになりました'); return; } dlOver(du, 1 - i, 'quit'); }
}
if (IS_MAIN || WCFG.pvp) setInterval(() => {   // 急に画面が止まった人・体力が 0 のままの人
  if (!duels.size) return; const now = Date.now(); duels.forEach((d) => { if (d.phase !== 'count' && d.phase !== 'fight' && d.phase !== 'gap') return; [d.a, d.b].forEach((s, i) => { const p = players[s]; if (!p || d.phase === 'over') return; if (now - (p.lastUpdateT || 0) > DL_T.quiet) dlOver(d, 1 - i, 'quiet'); else if (d.phase === 'fight' && now - d.at > 1500 && !(p.health > 0)) dlDown(s, 'down'); }); });
}, 1000);

// ===== 👻 ★ver.76：残像をなくす =====
//   アプリごと消す・電源を切る・電波が切れる と、つながったままに見える時間があり（長いと45秒）、その間、体や乗り物が残っていた
//   ・位置の知らせが SL_HIDE とだえたら、みんなの画面から消す（戦闘中は、戦闘が終わってから）。知らせがもどったら、また出す
//   ・見えない間は、攻撃もできない ・つながりが無いのに名簿に残っている人は、すぐ片づける
const SL_HIDE = 7000, SL_NO = { hitPlayer: 1, hitBot: 1, shotFired: 1, vhFx: 1, vhState: 1, breakCrate: 1, fxDropPick: 1, fxDropSpawn: 1, asUse: 1 };
const slTo = (sid, ev, o) => { for (const s in players) if (s !== sid) io.to(s).emit(ev, o); };
function slSleep(sid, now) {
  const p = players[sid]; p.slp = now; lastPlayersJson = ''; if (vhLast.has(sid)) slTo(sid, 'vhGone', { sid: sid, boom: 0 }); if (fxPlaneSids.has(sid)) slTo(sid, 'plGone', { sid: sid, boom: 0 }); if (fxPetLast.has(sid)) slTo(sid, 'petGone', { sid: sid }); if (fxCarLast.has(sid)) slTo(sid, 'carGone', { sid: sid }); slTo(sid, 'playerLeft', { id: sid });
}
function slWake(sid) {
  const p = players[sid]; if (!p || !p.slp) return; p.slp = 0; lastPlayersJson = ''; const v = vhLast.get(sid), a = fxPlaneLast.get(sid), b = fxPetLast.get(sid), c = fxCarLast.get(sid); setTimeout(() => { if (!players[sid] || players[sid].slp) return; if (p.skin) slTo(sid, 'fxSkinOf', { id: sid, png: p.skin, slim: !!p.skinSlim }); if (v && vhLast.has(sid)) slTo(sid, 'vhRemote', v.pay); if (a && fxPlaneLast.has(sid)) slTo(sid, 'plRemote', a); if (b && fxPetLast.has(sid)) slTo(sid, 'petRemote', b); if (c && fxCarLast.has(sid)) slTo(sid, 'carRemote', c); }, 250);
}
function slDrop(sid) {   // つながりが無いのに残っている人
  console.log('[残像] ' + players[sid].name + ' を片づけました'); [() => vhGoneOf(sid, false), () => crGone(sid, 'left'), () => domEndBy(sid), () => hlLeft(sid), () => fxrFreeRider(sid), () => duelLeft(sid), () => trdLeft(sid), () => { const k = tmKeyOf(players[sid]); delete players[sid]; if (k) tmBye(k); }].forEach((f) => { try { f(); } catch (e) { console.error('[残像]', e && e.message); } });
  delete players[sid]; [fxPlaneLast, fxPlaneSids, fxPetLast, fxCarLast, asV, CK, GDQ, CRX, proHave, proShots].forEach((m) => { try { m.delete(sid); } catch (e) {} }); ['plGone', 'petGone', 'carGone', 'vhGone'].forEach((ev) => io.to(GAME_ROOM).emit(ev, { sid: sid, boom: 0 })); io.emit('playerLeft', { id: sid });
}
setInterval(() => {
  const now = Date.now(); for (const sid of Object.keys(players)) {
    const p = players[sid], s = io.sockets.sockets.get(sid); if (!s || s.connected === false) { if (!p.slz) p.slz = now; else if (now - p.slz > 2500) slDrop(sid); continue; } p.slz = 0;
    if (!p.slp && now - (p.lastUpdateT || p.cbJoin || now) > (p.lastUpdateT ? SL_HIDE : 25000) && !(p.cbUntil > now) && !duelActive(sid)) slSleep(sid, now);
  }
}, 1000);

// ==========================================
//  ★ver.34 の追加①：🎨 スプレー（銃ゲー）※ワールドの中（createWorld の最後）に入れる
//   ・fxSprayAdd（描く）→ 全員に fxSprayAdd。15分で消える（fxSprayDel）
//   ・1人6個まで（古いものから消える）・全部で250個まで・3秒に1回くらいまで・自分の近く（10m）だけ
// ==========================================
const FX_SPRAY_LIFE_MS = 15 * 60 * 1000, FX_SPRAY_MAX = 250, FX_SPRAY_PER = 6;
const fxSprays = new Map();
let fxSprayN = 0;
function fxSprayPub(s) { return { id: s.id, x: s.x, y: s.y, z: s.z, nx: s.nx, ny: s.ny, nz: s.nz, ux: s.ux, uy: s.uy, uz: s.uz, sz: s.sz, d: s.d, n: s.n, cn: s.cn, left: Math.max(0, FX_SPRAY_LIFE_MS - (Date.now() - s.at)) }; }
function fxSprayDel(sid) { if (fxSprays.delete(sid)) io.to(GAME_ROOM).emit('fxSprayDel', { id: sid }); }
setInterval(() => { const now = Date.now(); fxSprays.forEach((s, k) => { if (now - s.at >= FX_SPRAY_LIFE_MS) fxSprayDel(k); }); }, 20000);
function fxUnit3(x, y, z) { x = Number(x); y = Number(y); z = Number(z); if (![x, y, z].every(Number.isFinite)) return null; const l = Math.hypot(x, y, z); if (l < 0.5 || l > 1.5) return null; return [Math.round(x / l * 1000) / 1000, Math.round(y / l * 1000) / 1000, Math.round(z / l * 1000) / 1000]; }
io.on('connection', (socket) => {
  socket.on('fxSprayReq', guard('fxSprayReq', () => {
    socket.fxSprReqN = (socket.fxSprReqN || 0) + 1; if (socket.fxSprReqN > 30) return;
    socket.emit('fxSprayList', { list: Array.from(fxSprays.values()).map(fxSprayPub) });
  }));
  socket.on('fxSprayAdd', guard('fxSprayAdd', (d) => {
    const p = players[socket.id];
    if (!p || !d || typeof d !== 'object') return;
    const cn = String(d.cn || '').slice(0, 24);
    const deny = (msg) => socket.emit('fxSprayDenied', { cn: cn, msg: msg });
    if (!fxRate(p, 'spray', 0.3, 2)) { deny('スプレーは少し待ってから使ってください'); return; }
    const x = Number(d.x), y = Number(d.y), z = Number(d.z);
    if (![x, y, z].every(Number.isFinite)) return;
    if (!fxNear(p, x, y, z, 10)) { deny('遠すぎて描けません'); return; }
    const n = fxUnit3(d.nx, d.ny, d.nz), u = fxUnit3(d.ux, d.uy, d.uz);
    if (!n || !u) return;
    const dd = (d.d && typeof d.d === 'object') ? d.d : {};
    let des;
    if (dd.k === 'p') { const ps = String(dd.p || ''); if (!/^[0-9a-f]{256}$/.test(ps) || /^0+$/.test(ps)) { deny('ドット絵が空です'); return; } des = { k: 'p', p: ps }; }
    else des = { k: 's', s: Math.round(num(dd.s, 0, 12, 0)), c: Math.round(num(dd.c, 0, 9, 0)) };
    const r3 = (v) => Math.round(v * 1000) / 1000;
    const s = { id: 'sp' + Date.now().toString(36) + (++fxSprayN).toString(36), x: r3(x), y: r3(y), z: r3(z), nx: n[0], ny: n[1], nz: n[2], ux: u[0], uy: u[1], uz: u[2], sz: Math.round(num(d.sz, 0, 2, 1)), d: des, n: String(p.name || '').slice(0, 16), cn: cn, at: Date.now(), owner: String(p.id) };
    const mine = Array.from(fxSprays.values()).filter((q) => q.owner === s.owner);
    while (mine.length >= FX_SPRAY_PER) fxSprayDel(mine.shift().id);
    while (fxSprays.size >= FX_SPRAY_MAX) fxSprayDel(fxSprays.keys().next().value);
    fxSprays.set(s.id, s);
    io.to(GAME_ROOM).emit('fxSprayAdd', fxSprayPub(s));
  }));
});


    return {
    destroy: function () { TM.W.delete(TMWREF); _iv.forEach(function (h) { clearInterval(h); }); },   // このワールドの定期処理を止める
    count: function () { return Object.keys(players).length; },
    banRef: function () { return myBanRef; }   // ★ver.27
  };
}   // ← createWorld ここまで

// ==========================================
// 🏗️ ★ver.22：ワールド管理（メインワールド＋個人サーバー）
//   ・メインワールド＝今までどおり（通常の接続口）／ 個人サーバー＝接続口 /w/<id> ごとに、別の createWorld を動かす
//   ・個人サーバーの一覧・設定は GAS（シート「個人サーバー」）が持っている。起動時と、設定が変わった時に読み込む
//   ・GET /worlds … 一覧（人数つき）／ POST /world/boot … 作った・設定を変えた・削除した、の知らせ（持ち主だけ）
// ==========================================
// ---------- ★ver.27：ワールドをまたいだ BAN杖（メイン⇄個人サーバー） ----------
//   各ワールドが banRef（その世界の players と、演出を配る道具）を持っている。BAN杖のOwnerは、ほかのワールドの人を一覧に出して、その世界の中でBANの演出ができる
function fxWorldRef(wid) {
  const inst = wid === 'main' ? mainWorld : (worlds.get(wid) || {}).inst;
  return inst && typeof inst.banRef === 'function' ? inst.banRef() : null;
}
function fxOtherWorldPlayers(except) {   // except（Ownerのいる世界）以外の、ぜんぶの世界にいる人
  const out = [];
  const add = (ref) => {
    if (!ref || ref === except) return;
    for (const sid of Object.keys(ref.players)) {
      const p = ref.players[sid];
      if (!p || p.invis || !p.name || out.length >= 60) continue;
      out.push({ pid: 'W|' + ref.id + '|' + sid, name: String(p.name).slice(0, 24), world: String(ref.name).slice(0, 16) });
    }
  };
  add(fxWorldRef('main'));
  worlds.forEach((w) => { try { add(w.inst.banRef()); } catch (e) {} });
  return out;
}

const WORLD_MAX = 40;                   // 同時に動かせる個人サーバーの数
const WORLD_BOOT_GAP_MS = 8000;         // 同じサーバーの再起動は、この間隔(ms)あける（いたずら対策）
const worlds = new Map();               // id → { cfg, inst, nsp }
const worldBootAt = new Map();
const mainWorld = createWorld(io, { main: true, id: 'main', name: 'メインワールド' });

function wNorm(c) {   // GAS から来た設定を、安全な範囲に直す
  const n = function (v, lo, hi, d) { v = Number(v); return Number.isFinite(v) ? Math.max(lo, Math.min(hi, Math.round(v))) : d; };
  c = c || {};
  return {
    id: String(c.id || ''), name: String(c.name || 'サーバー').replace(/[<>]/g, '').slice(0, 16),
    ownerId: String(c.ownerId || ''), ownerName: String(c.ownerName || '').slice(0, 24), pass: String(c.pass || '').slice(0, 12),
    dropOnDeath: c.dropOnDeath !== false, pvp: c.pvp !== false, blocks: c.blocks !== false,
    botCount: n(c.botCount, 0, 6, 2), half: n(c.half, 50, 150, 100),
    spawnMode: ['tower', 'ground', 'sky'].indexOf(c.spawnMode) >= 0 ? c.spawnMode : 'tower', spawnY: n(c.spawnY, 40, 200, 100), maxPlayers: n(c.maxPlayers, 2, 12, 8)
  };
}
function nspShim(nsp) {   // 通常の io と同じ使い方ができるようにする
  return {
    to: function (r) { return nsp.to(r); },
    emit: function () { return nsp.emit.apply(nsp, arguments); },
    on: function (ev, fn) { return nsp.on(ev, fn); },
    sockets: { adapter: nsp.adapter, sockets: nsp.sockets }
  };
}
function worldStop(id, msg) {
  const w = worlds.get(id); if (!w) return;
  try { w.inst.destroy(); } catch (e) {}
  try { w.nsp.emit('fxWorldClosed', { msg: msg || 'サーバーが閉じられました' }); } catch (e) {}
  const olds = []; try { w.nsp.sockets.forEach(function (s) { olds.push(s); }); } catch (e) {}
  setTimeout(function () { olds.forEach(function (s) { try { s.disconnect(true); } catch (e) {} }); }, 400);
  try { w.nsp.removeAllListeners('connection'); } catch (e) {}
  worlds.delete(id);
  console.log('[world] 停止:', w.cfg.name, '(' + id + ')');
}
function worldStart(cfg, msg) {
  if (!/^[a-z0-9]{6,12}$/.test(cfg.id)) return false;
  if (worlds.has(cfg.id)) worldStop(cfg.id, msg || '設定が変わったので、サーバーが再起動します。もう一度入ってください');
  else if (worlds.size >= WORLD_MAX) { console.warn('[world] 個人サーバーが多すぎます（' + WORLD_MAX + '）'); return false; }
  const nsp = io.of('/w/' + cfg.id);
  try { nsp.removeAllListeners('connection'); } catch (e) {}
  const inst = createWorld(nspShim(nsp), cfg);
  worlds.set(cfg.id, { cfg: cfg, inst: inst, nsp: nsp });
  console.log('[world] 起動:', cfg.name, '(' + cfg.id + ')');
  return true;
}
async function worldsLoadAll(first) {   // GAS から全部読む（起動時／10分ごと。すでに動いているものは、そのまま）
  const j = await fxGasPost({ action: 'fpsWorldListSrv', secret: TRADE_SECRET });
  if (!j || j.status !== 'success' || !Array.isArray(j.worlds)) { console.warn('[world] 一覧を読めませんでした'); return; }
  j.worlds.forEach(function (c) { const cfg = wNorm(c); if (cfg.id && !worlds.has(cfg.id)) worldStart(cfg); });
}

app.use(function (req, res, next) {   // このサイトからの呼び出しだけ許す
  const o = req.headers.origin;
  if (originOk(o)) { res.setHeader('Access-Control-Allow-Origin', o); res.setHeader('Vary', 'Origin'); res.setHeader('Access-Control-Allow-Headers', 'Content-Type'); res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS'); }
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
app.post('/fxmap/:up', maPost); app.get('/fxmap/:id', maGet);   // ★ver.68：🖼️ マップアート
app.post('/fxfile/:up', fxfPost); app.get('/fxfile/:id/:part', fxfGet);   // ★ver.63：画像・ファイル
app.use(express.json({ limit: '4kb' }));
app.get('/worlds', function (req, res) {
  const list = [{ id: 'main', name: 'メインワールド', main: 1, players: mainWorld.count() + fkTotal(), max: 0 }];
  const others = [];
  worlds.forEach(function (w) { const c = w.cfg; others.push({ id: c.id, name: c.name, owner: c.ownerName, players: w.inst.count(), max: c.maxPlayers, lock: c.pass ? 1 : 0, half: c.half, spawn: c.spawnMode, spawnY: c.spawnY, pvp: c.pvp ? 1 : 0, blocks: c.blocks ? 1 : 0, drop: c.dropOnDeath ? 1 : 0, bots: c.botCount }); });
  others.sort(function (a, b) { return b.players - a.players; });
  res.json({ v: 22, worlds: list.concat(others) });
});
app.post('/world/boot', async function (req, res) {   // 作った／設定を変えた／削除した：持ち主から「GAS を読みなおして」と言われる
  try {
    if (!originOk(req.headers.origin)) return res.status(403).json({ ok: false, msg: 'forbidden' });
    const b = req.body || {}, wid = String(b.worldId || ''), oid = String(b.id || '').trim().toLowerCase();
    if (!/^[a-z0-9]{6,12}$/.test(wid) || oid.length < 8) return res.json({ ok: false, msg: 'bad' });
    const t = Date.now();
    if (t - (worldBootAt.get(wid) || 0) < WORLD_BOOT_GAP_MS) return res.json({ ok: false, msg: '少し待ってから、もう一度どうぞ' });
    worldBootAt.set(wid, t);
    const j = await fxGasPost({ action: 'fpsWorldGetSrv', secret: TRADE_SECRET, worldId: wid });
    if (!j || j.status !== 'success') return res.json({ ok: false, msg: 'GAS につながりません' });
    if (j.world) {
      const cfg = wNorm(j.world);
      if (cfg.ownerId.trim().toLowerCase() !== oid) return res.json({ ok: false, msg: '持ち主ではありません' });
      return res.json({ ok: worldStart(cfg), msg: '' });
    }
    const w = worlds.get(wid);   // GAS に無い＝削除された
    if (w && String(w.cfg.ownerId).trim().toLowerCase() !== oid) return res.json({ ok: false, msg: '持ち主ではありません' });
    if (w) worldStop(wid, 'このサーバーは削除されました');
    res.json({ ok: true, deleted: true });
  } catch (e) { console.error('[world/boot]', e && e.message); res.json({ ok: false, msg: 'エラーが出ました' }); }
});
// ============================================================
// 🎟️ ★ver.73：招待コード（KP の画面 → ここ → GAS の invMy／invUse／invPlay。gas_invite.gs が必要）
//   ・招待した人の回線：招待の画面を開いた時と、銃ゲーに入った時の印を GAS に覚えてもらう → 同じ印の人は、そのコードを使えない
//   ・招待された人が遊んだ分は、ここで数える（1分に1回だけ。5分たまったら GAS へ）
// ============================================================
const INV = { ip: new Map(), use: new Map(), play: new Map(), seen: new Map(), who: new Map() };
const invRate = (m, k, n, ms) => { const t = Date.now(); let r = m.get(k); if (!r || t - r.at > ms) { r = { at: t, n: 0 }; m.set(k, r); } return ++r.n <= n; };
const invMark = (s) => crypto.createHash('sha256').update((process.env.IPBAN_SALT || TRADE_SECRET || 'kp') + '|inv|' + s).digest('hex').slice(0, 32);
const invKey = (id) => String(id || '').trim().toLowerCase();
function invSeen(id, ipk) { const k = invKey(id); if (!k || !ipk) return; let s = INV.seen.get(k); if (!s) { if (INV.seen.size > 3000) INV.seen.delete(INV.seen.keys().next().value); s = new Set(); INV.seen.set(k, s); } s.delete(ipk); s.add(ipk); if (s.size > 12) s.delete(s.values().next().value); }
const INV_OUT = ['status', 'why', 'msg', 'code', 'until', 'left', 'now', 'need', 'host', 'guest', 'days', 'max', 'newDays', 'list', 'got', 'mk', 'can', 'from', 'point', 'give', 'by', 'm', 'end', 'same', 'paid'];   // 画面に返してよい物だけ
app.post('/invite', async function (req, res) {
  const no = (why, msg, c) => res.status(c || 200).json({ status: 'error', why: why, msg: msg });
  try {
    if (!originOk(req.headers.origin)) return no('origin', 'forbidden', 403);
    const b = req.body || {}, op = String(b.op || ''), id = String(b.id || '').trim(), raw = ipOf(req), ipk = ipKey(raw), dev = /^[a-z0-9]{16,64}$/.test(String(b.dev || '')) ? invMark(String(b.dev)) : '', t = Date.now();
    if (!/^(my|make|use|play|who)$/.test(op) || id.length < 8 || id.length > 100) return no('bad', 'KP を開き直してから、もう一度ためしてください');
    if (!raw || ipBanned(ipk)) return no('ip', 'この回線からは使えません');
    if (!invRate(INV.ip, ipk, 40, 60000)) return no('busy', '送信が多すぎます。1分ほど待ってください');
    const gas = async (o) => {
      const j = await fxGasPost(Object.assign({ secret: TRADE_SECRET, id: id, dev: dev }, o), 28000); if (!j) return { status: 'error', why: 'busy', msg: '混み合っています。少し待ってから、もう一度ためしてください' };
      if (j.need === undefined && !j.why) { console.warn('[招待] GAS の返事がちがいます。gas_invite.gs を貼って、新しいバージョンでデプロイしてください'); return { status: 'error', why: 'none0', msg: '招待コードは、まだ準備中です' }; }
      const r = {}; INV_OUT.forEach((k) => { if (j[k] !== undefined) r[k] = j[k]; }); return r;
    };
    if (op === 'who') {   // だれの招待券か（名前だけ。10分覚える）
      const c = String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12), w = INV.who.get(c); if (c.length !== 8) return no('none', 'そのコードはありません'); if (w && t - w.at < 600000) return res.json(w.j);
      const j = await gas({ action: 'invWho', code: c }); if (j.why !== 'busy') { if (INV.who.size > 500) INV.who.delete(INV.who.keys().next().value); INV.who.set(c, { at: t, j: j }); } return res.json(j);
    }
    if (op === 'play') {
      const k = invKey(id); let r = INV.play.get(k); if (!r) { if (INV.play.size > 5000) INV.play.delete(INV.play.keys().next().value); r = { n: 0, at: 0, end: 0, ips: new Set(), busy: false }; INV.play.set(k, r); }
      if (r.end) return res.json({ status: 'success', end: 1 }); if (r.busy || t - r.at < 55000) return res.json({ status: 'success', wait: 1 });
      r.at = t; r.n++; r.ips.add(ipk); if (r.n < 5) return res.json({ status: 'success', n: r.n });
      r.busy = true; let j; try { j = await gas({ action: 'invPlay', add: Math.min(10, r.n), ip: Array.from(r.ips).slice(0, 8).join(',') }); } finally { r.busy = false; }
      if (j.status === 'success') { r.n = 0; r.ips.clear(); if (j.end) r.end = 1; } else if (j.why !== 'busy') r.end = 1; return res.json(j);
    }
    if (op === 'use') { if (!invRate(INV.use, ipk, 8, 600000)) return no('busy', 'まちがいが続いたので、10分ほど待ってください'); INV.play.delete(invKey(id)); INV.who.delete(String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '')); return res.json(await gas({ action: 'invUse', code: String(b.code || '').slice(0, 20), ip: ipk })); }
    invSeen(id, ipk); return res.json(await gas({ action: 'invMy', make: op === 'make' ? 1 : 0, ip: ipk, more: Array.from(INV.seen.get(invKey(id)) || []).join(',') }));
  } catch (e) { console.error('[招待]', e && e.message); try { no('busy', 'エラーが出ました。少し待ってから、もう一度どうぞ'); } catch (x) {} }
});
setInterval(() => { const t = Date.now(); INV.ip.forEach((r, k) => { if (t - r.at > 120000) INV.ip.delete(k); }); INV.use.forEach((r, k) => { if (t - r.at > 1200000) INV.use.delete(k); }); INV.play.forEach((r, k) => { if (t - r.at > 3600000 && !r.busy) INV.play.delete(k); }); }, 600000);

setTimeout(function () { worldsLoadAll(true).catch(function (e) { console.error('[world]', e && e.message); }); }, 2000);
setInterval(function () { worldsLoadAll(false).catch(function () {}); }, 10 * 60 * 1000);

function ipKickAll(key) {   // そのIPのつなぎ（メイン＋個人サーバー）を、すべて切る
  const kick = (m) => { try { m.forEach((s) => { if (s.request && ipKey(ipOf(s.request)) === key) { try { s.emit('youWereKicked', { why: 'ban', msg: 'このネットワークからは入れません' }); } catch (e) {} setTimeout(() => { try { s.disconnect(true); } catch (e) {} }, 100); } }); } catch (e) {} };
  kick(io.sockets.sockets);
  worlds.forEach((w) => kick(w.nsp.sockets));
}
function ipBanAdd(key, minutes, reason, me, name) {
  if (!key) return;
  const until = minutes > 0 ? Date.now() + minutes * 60000 : 0;
  const rec = { until: until, at: Date.now(), saved: false };   // saved: GAS のシートに書けたか（書けるまでは、メモリの BAN を消さない）
  ipBans.set(key, rec);
  console.log('[IPBAN登録] key=' + key.slice(0, 8) + ' ' + (minutes > 0 ? minutes + '分' : 'ずっと') + ' 名前=' + name);
  const send = (n) => {
    fxGasPost({ action: 'fpsIpBanAdd', secret: TRADE_SECRET, id: me.id, key: key, until: until, reason: reason, name: name }).then((j) => {
      if (j && (j.status === 'success' || j.ok === true)) { rec.saved = true; return; }
      console.error('[IPBAN保存失敗] GASの返事=' + JSON.stringify(j || null).slice(0, 200) + '（GAS に fpsIpBanAdd がありますか？）');
      rec.saved = false;
    }).catch((e) => {
      console.error('[IPBAN保存失敗]', e && e.message);
      if (n < 3) setTimeout(() => send(n + 1), 20000);
    });
  };
  send(1);
}
async function ipBansLoad() {   // GAS に記録されている IP BAN を読み込む（起動時と5分ごと。シートから行を消せば、解除される）
  const j = await fxGasPost({ action: 'fpsIpBanList', secret: TRADE_SECRET });
  if (!j || j.status !== 'success' || !Array.isArray(j.list)) { if (IP_DEBUG_LOG) console.warn('[IPBAN一覧] GASから読めませんでした（GAS に fpsIpBanList がありますか？）'); return; }
  const seen = {};
  j.list.forEach((r) => {
    if (!r || !/^[0-9a-f]{32}$/.test(String(r.key))) return;
    seen[r.key] = 1;
    if (!ipBans.has(r.key)) {
      const u = Number(r.until) || 0;
      ipBans.set(r.key, { until: u, at: 0 });
      if (!u || u > Date.now()) ipKickAll(r.key);   // ★あとから読み込んだ BAN でも、いま入っている人は切る
    }
  });
  ipBans.forEach((v, k) => { if (!seen[k] && v.saved !== false && Date.now() - v.at > 2 * 60 * 1000) ipBans.delete(k); });   // シートから消された（＝解除）。ただし、まだシートに書けていない BAN は残す
  if (IP_DEBUG_LOG) console.log('[IPBAN一覧] シート=' + j.list.length + '件 / メモリ=' + ipBans.size + '件');
}
setTimeout(() => { ipBansLoad().catch(() => {}); }, 3000);
setInterval(() => { ipBansLoad().catch(() => {}); }, 5 * 60 * 1000);

// どこかで想定外のエラーが起きても、サーバー全体は止めない（Render のログに出るだけ）
process.on('uncaughtException', (e) => { console.error('[想定外のエラー]', e && e.message); });
process.on('unhandledRejection', (e) => { console.error('[想定外のエラー]', e && e.message ? e.message : e); });

// ==========================================
//  ★ver.34 の追加②：⚔️ 剣ゲー「白刃」（名前空間 /sword）
//   ・当たり判定・体力・スタミナ・パリィ・撃破は、ぜんぶサーバーが決める（クライアントは「振った」と言うだけ）
//   ・4分の試合 → 12秒の結果発表 → 次の試合、をくり返す
//   ・試合の終わりに、2人以上いれば GAS（swdResult）へ成績を送り、KP を配る
// ==========================================
// ---- 剣ゲーの武器の数字（クライアントとサーバーで同じものを使う）----
//  d=ダメージ r=届く距離(m) a=当たる角度(度) rad=まわり全部に当たる半径 kb=ふっとばし up=打ち上げ
//  g=次の攻撃までの最短(ms) t=全体の長さ(ms) hit=当たる瞬間(ms) sw=ふり方 lg=前へ踏みこむ速さ ch=ため時間(ms)
const SW_W = {
  katana: { n: '刀', mv: 1.0, l: [
    { d: 11, r: 2.7, a: 110, kb: 4, up: 1.5, g: 230, t: 340, hit: 120, sw: 'r', lg: 3 },
    { d: 11, r: 2.7, a: 110, kb: 4, up: 1.5, g: 230, t: 340, hit: 115, sw: 'l', lg: 3 },
    { d: 17, r: 3.1, a: 50, kb: 9, up: 3, g: 300, t: 500, hit: 170, sw: 't', lg: 7 }],
    h: { d: 28, r: 3.4, a: 120, kb: 11, up: 4, g: 700, t: 520, hit: 170, sw: 'iai', lg: 17, ch: 450, nm: '居合い斬り' } },
  odachi: { n: '大剣', mv: 0.9, l: [
    { d: 19, r: 3.2, a: 150, kb: 7, up: 2, g: 420, t: 640, hit: 290, sw: 'r', lg: 2.5 },
    { d: 24, r: 3.3, a: 70, kb: 10, up: 5, g: 480, t: 740, hit: 330, sw: 'v', lg: 3 }],
    h: { d: 34, r: 3.7, a: 360, kb: 13, up: 5, g: 900, t: 820, hit: 340, sw: 'spin', lg: 0, ch: 650, nm: '大回転斬り' } },
  sousou: { n: '双剣', mv: 1.1, l: [
    { d: 7, r: 2.3, a: 110, kb: 2, up: 1, g: 140, t: 220, hit: 70, sw: 'r', lg: 2.5 },
    { d: 7, r: 2.3, a: 110, kb: 2, up: 1, g: 140, t: 220, hit: 70, sw: 'l', lg: 2.5 },
    { d: 8, r: 2.3, a: 110, kb: 2, up: 1, g: 140, t: 230, hit: 75, sw: 'r', lg: 2.5 },
    { d: 8, r: 2.3, a: 110, kb: 2, up: 1, g: 140, t: 230, hit: 75, sw: 'l', lg: 2.5 },
    { d: 12, r: 2.6, a: 90, kb: 7, up: 7, g: 200, t: 400, hit: 120, sw: 'up', lg: 3 }],
    h: { d: 22, r: 2.9, a: 110, kb: 7, up: 3, g: 650, t: 430, hit: 150, sw: 'x', lg: 22, ch: 350, nm: '疾風斬り' } },
  yari: { n: '槍', mv: 0.97, l: [
    { d: 12, r: 3.9, a: 36, kb: 5, up: 1, g: 260, t: 390, hit: 150, sw: 't', lg: 3 },
    { d: 12, r: 3.9, a: 36, kb: 5, up: 1, g: 260, t: 390, hit: 150, sw: 't', lg: 3 },
    { d: 16, r: 3.5, a: 160, kb: 9, up: 3, g: 340, t: 580, hit: 230, sw: 'r', lg: 1 }],
    h: { d: 27, r: 4.5, a: 34, kb: 14, up: 3, g: 800, t: 620, hit: 210, sw: 't', lg: 24, ch: 500, nm: '突進突き' } },
  tsuchi: { n: '大槌', mv: 0.88, l: [
    { d: 18, r: 2.9, a: 130, kb: 8, up: 4, g: 450, t: 660, hit: 300, sw: 'r', lg: 2 },
    { d: 25, r: 3.0, a: 70, kb: 6, up: 10, g: 500, t: 780, hit: 340, sw: 'v', lg: 2 }],
    h: { d: 32, r: 0, rad: 4.3, a: 360, kb: 12, up: 11, g: 1000, t: 900, hit: 520, sw: 'slam', lg: 7, jump: 9, ch: 550, nm: '地割り' } }
};
const SW_AIR = { d: 13, r: 2.8, a: 130, kb: 5, up: -3, g: 300, t: 380, hit: 120, sw: 'v', lg: 0 };
const SW_DIVE = { d: 20, r: 0, rad: 3.5, a: 360, kb: 9, up: 7, g: 400, t: 420, hit: 0, sw: 'dive', lg: 0 };
const SW_SPAWNS = [[0, 0, -17], [0, 0, 17], [17, 0, 0], [-17, 0, 0], [27, 5, 27], [-27, 5, -27], [27, 5, -27], [-27, 5, 27]];
// 剣ゲー用の小さな道具（guard・num・fxRate はワールドの中にあるので、ここ専用に用意）
function swGuard(name, fn) { return function () { try { return fn.apply(this, arguments); } catch (e) { console.error('[剣ゲー エラー] ' + name + ':', e && e.message); } }; }
function swNum(v, lo, hi, d) { v = Number(v); if (!Number.isFinite(v)) return d; return Math.max(lo, Math.min(hi, v)); }
function swClean(t) { return String(t == null ? '' : t).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, '').replace(/\s+/g, ' ').trim().slice(0, 80); }   // ★ver.35：チャットの文字をきれいに
function swRate(p, name, perSec, burst) { const now = Date.now(); if (!p.rate) p.rate = {}; const r = p.rate[name] || (p.rate[name] = { t: burst, at: now }); r.t = Math.min(burst, r.t + (now - r.at) / 1000 * perSec); r.at = now; if (r.t < 1) return false; r.t -= 1; return true; }

const SWN = io.of('/sword');
const swP = {};
const SW_MAX = 12, SW_MATCH_MS = 4 * 60 * 1000, SW_RESULT_MS = 12000, SW_RESPAWN_MS = 2600, SW_SPAWN_GOD_MS = 1500, SW_FALL_Y = -22;
const swM = { phase: 'wait', endAt: 0, resultUntil: 0, no: 0 };
const SW_FX_OK = new Set(['l0', 'l1', 'l2', 'l3', 'l4', 'h', 'air', 'dive', 'ch', 'chx']);
function swR2(v) { return Math.round(v * 100) / 100; }
function swRoster() { return Object.keys(swP).map((s) => { const p = swP[s]; return { s: s, n: p.name, w: p.w, c: p.c, k: p.kills, d: p.deaths }; }); }
function swMatchPub() { return { ph: swM.phase, left: Math.max(0, (swM.phase === 'play' ? swM.endAt : swM.resultUntil) - Date.now()), no: swM.no }; }
function swMove(w, k) { const W = SW_W[w] || SW_W.katana; if (k === 'h') return W.h; if (k === 'air') return SW_AIR; if (k === 'dive') return SW_DIVE; const m = /^l([0-4])$/.exec(k); return m ? (W.l[+m[1]] || null) : null; }
function swPickSpawn() {
  let best = SW_SPAWNS[0], bd = -1;
  for (const sp of SW_SPAWNS) { let md = 1e9; for (const s in swP) { const q = swP[s]; if (!q.alive) continue; md = Math.min(md, Math.hypot(q.x - sp[0], q.y - sp[1], q.z - sp[2])); } md += Math.random() * 6; if (md > bd) { bd = md; best = sp; } }
  return best;
}
function swSpawn(sid) {
  const p = swP[sid]; if (!p) return;
  const sp = swPickSpawn(), now = Date.now();
  p.x = sp[0]; p.y = sp[1] + 0.02; p.z = sp[2]; p.hp = 100; p.st = 100; p.alive = true; p.godUntil = now + SW_SPAWN_GOD_MS; p.stunUntil = 0; p.g = 0; p.lastBy = ''; p.lastT = 0; p.moveFreeUntil = now + 1500; p.stAt = now;
  SWN.emit('swSpawn', { s: sid, x: p.x, y: p.y, z: p.z, hp: 100 });
}
function swKill(tid, kid, how) {
  const t = swP[tid]; if (!t || !t.alive) return;
  t.alive = false; t.hp = 0; t.deadAt = Date.now(); t.deaths++; t.streak = 0; t.g = 0;
  const k = kid && kid !== tid ? swP[kid] : null;
  if (k) {
    k.kills++; k.streak = (k.streak || 0) + 1; k.best = Math.max(k.best || 0, k.streak);
    const vk = String(t.id); k.vic = k.vic || {}; k.vic[vk] = (k.vic[vk] || 0) + 1; if (k.vic[vk] <= 3) k.kk = (k.kk || 0) + 1;   // 同じ相手からのKPは1試合3回まで
    if (k.alive) k.hp = Math.min(100, k.hp + 25);
  }
  SWN.emit('swKill', { k: k ? kid : '', v: tid, kn: k ? k.name : '', vn: t.name, how: how, ks: k ? k.streak : 0 });
  SWN.emit('swRoster', { list: swRoster() });
}
function swFell(sid) { const p = swP[sid]; if (!p || !p.alive) return; const now = Date.now(); const by = (p.lastBy && swP[p.lastBy] && now - p.lastT < 8000) ? p.lastBy : ''; swKill(sid, by, 'リングアウト'); }
function swApplyHit(aid, tid, mv, k, dx, dz, dist, now, yaw) {
  const a = swP[aid], t = swP[tid];
  if (now < (t.ifrUntil || 0) || now < (t.godUntil || 0)) { SWN.emit('swHit', { a: aid, t: tid, d: 0, hp: Math.round(t.hp), gd: 4, k: k }); return; }
  const heavy = k === 'h' || k === 'dive';
  let gd = 0, dmg = mv.d, kb = mv.kb, up = mv.up;
  if (t.g && now >= (t.gBrokenUntil || 0) && now >= (t.stunUntil || 0)) {
    const tfx = -Math.sin(t.yaw), tfz = -Math.cos(t.yaw), front = dist < 0.05 || ((-dx) * tfx + (-dz) * tfz) / dist > -0.17;
    if (front) {
      if (now - (t.gAt || 0) <= 230) { gd = 2; dmg = 0; kb = 0; up = 0; a.stunUntil = now + 900; }
      else {
        gd = 1; t.st -= mv.d * (heavy ? 3 : 2); t.stUseAt = now; dmg = Math.round(mv.d * (heavy ? 0.55 : 0.25)); kb *= 0.35; up = 0;
        if (t.st <= 0) { t.st = 0; gd = 3; t.gBrokenUntil = now + 1500; t.stunUntil = now + 1000; t.g = 0; dmg = Math.round(mv.d * 0.8); kb = mv.kb * 0.6; }
      }
    }
  }
  let kx, kz; if (dist > 0.05) { kx = dx / dist * kb; kz = dz / dist * kb; } else { kx = -Math.sin(yaw) * kb; kz = -Math.cos(yaw) * kb; }
  if (gd === 0) t.stunUntil = Math.max(t.stunUntil || 0, now + (mv.d >= 20 ? 420 : 240));
  if (dmg > 0 || kb > 0) { t.lastBy = aid; t.lastT = now; }
  t.hp = Math.max(0, t.hp - dmg);
  t.moveFreeUntil = now + 1600;   // ふっとばされている間は、速く動いても止めない
  if (dmg > 0) a.dmgDone = (a.dmgDone || 0) + dmg;
  SWN.emit('swHit', { a: aid, t: tid, d: dmg, hp: Math.round(t.hp), kx: swR2(kx), ky: swR2(up), kz: swR2(kz), gd: gd, k: k });
  if (t.hp <= 0) swKill(tid, aid, k === 'h' ? '必殺' : '斬');
}
function swStartMatch(reset) {
  const now = Date.now();
  swM.phase = 'play'; swM.no++; swM.endAt = now + SW_MATCH_MS;
  if (reset) for (const s in swP) { const p = swP[s]; p.kills = 0; p.deaths = 0; p.kk = 0; p.streak = 0; p.best = 0; p.vic = {}; p.dmgDone = 0; swSpawn(s); }
  SWN.emit('swMatch', swMatchPub());
  SWN.emit('swRoster', { list: swRoster() });
}
function swEndMatch() {
  swM.phase = 'result'; swM.resultUntil = Date.now() + SW_RESULT_MS;
  const list = Object.keys(swP).map((s) => ({ s: s, p: swP[s] })).sort((A, B) => (B.p.kills - A.p.kills) || (A.p.deaths - B.p.deaths) || ((B.p.dmgDone || 0) - (A.p.dmgDone || 0)));
  const real = list.length;
  SWN.emit('swMatchEnd', { real: real, list: list.map((e, i) => ({ s: e.s, n: e.p.name, k: e.p.kills, d: e.p.deaths, best: e.p.best || 0, dmg: e.p.dmgDone || 0, place: i + 1 })) });
  SWN.emit('swMatch', swMatchPub());
  for (const s in swP) swP[s].g = 0;
  if (real < 2 || !GAS_URL || !TRADE_SECRET) return;
  const res = list.map((e, i) => ({ id: e.p.id, name: e.p.name, k: e.p.kills, kk: e.p.kk || 0, d: e.p.deaths, best: e.p.best || 0, place: i + 1 }));
  fxGasPost({ action: 'swdResult', secret: TRADE_SECRET, real: real, list: res }).then((j) => {
    if (!j || j.status !== 'success' || !j.kp) { console.warn('[剣ゲー] KP を配れませんでした', j && j.msg); return; }
    list.forEach((e) => { const key = String(e.p.id).trim().toLowerCase(), kp = j.kp[key]; if (kp == null) return; const sk = SWN.sockets.get(e.s); if (sk) sk.emit('swReward', { kp: kp, left: j.left ? j.left[key] : null }); });
  }).catch((e) => console.error('[剣ゲー GAS]', e && e.message));
}
function swLeave(sid) {
  if (!swP[sid]) return;
  const leftName = swP[sid].name;
  delete swP[sid];
  SWN.emit('swChat', { sys: true, t: '👋 ' + leftName + ' が出ました' });   // ★ver.35
  SWN.emit('swLeave', { s: sid });
  SWN.emit('swRoster', { list: swRoster() });
  if (!Object.keys(swP).length) swM.phase = 'wait';
}
setInterval(swGuard('swMatchTick', () => {
  const n = Object.keys(swP).length, now = Date.now();
  if (!n) { swM.phase = 'wait'; return; }
  if (swM.phase === 'wait') swStartMatch(true);
  else if (swM.phase === 'play' && now >= swM.endAt) swEndMatch();
  else if (swM.phase === 'result' && now >= swM.resultUntil) swStartMatch(true);
  const t = Date.now();
  for (const s in swP) { const p = swP[s]; if (p.alive && t - (p.stAt || t) > 30000) { const sk = SWN.sockets.get(s); if (sk) sk.disconnect(true); swLeave(s); } }
}), 1000);
let swLastSnap = Date.now();
setInterval(swGuard('swSnap', () => {
  const ids = Object.keys(swP); const now = Date.now(), dt = Math.min(0.5, (now - swLastSnap) / 1000); swLastSnap = now;
  if (!ids.length) return;
  const arr = [];
  for (const s of ids) {
    const p = swP[s];
    if (!p.g && now - (p.stUseAt || 0) > 500) p.st = Math.min(100, p.st + 26 * dt);
    if (p.st < 0) p.st = 0;
    arr.push([s, swR2(p.x), swR2(p.y), swR2(p.z), Math.round(p.yaw * 1000) / 1000, p.alive ? (p.g ? 3 : p.an) : 7, Math.round(p.hp), Math.round(p.st)]);
  }
  SWN.volatile.emit('swSnap', { p: arr });
}), 66);

SWN.on('connection', (socket) => {
  const on = (ev, fn) => socket.on(ev, swGuard('sw:' + ev, fn));
  let joining = false, tries = 0;
  on('swJoin', (d) => {
    if (swP[socket.id] || joining || ++tries > 6) return;
    const rawId = String((d && d.deviceId) || '').trim(), rawName = String((d && d.name) || '').trim();
    const deny = (msg) => { joining = false; socket.emit('swDenied', { msg: msg }); };
    if (rawId.length < 8 || rawId.length > 80) { deny('アカウント情報の読み込みが終わっていません。少し待ってから、もう一度入ってください'); return; }
    try { if (ipBanned(ipKey(ipOf(socket.request)))) { deny('このネットワークからは入れません'); return; } } catch (e) {}
    if (Object.keys(swP).length >= SW_MAX) { deny('満員です（' + SW_MAX + '人）。少し待ってから入ってください'); return; }
    joining = true;
    (async () => {
      let name = rawName.slice(0, 24) || 'ななし';
      if (GAS_URL) {
        const info = await fxIdentity(rawId, false);
        if (!socket.connected) { joining = false; return; }
        if (!info) { deny('本人確認のサーバーにつながりません'); return; }
        if (info.verified) {
          if (!info.exists) { deny('このアカウントは登録されていません。トップ画面で登録してから入ってください'); return; }
          if (info.banned) { deny('このアカウントは利用が制限されています'); return; }
          if (info.name) name = info.name.slice(0, 24);
        }
      }
      joining = false;
      if (swP[socket.id] || !socket.connected) return;
      Object.keys(swP).forEach((s) => { if (swP[s].id === rawId) { const old = SWN.sockets.get(s); swLeave(s); if (old) old.disconnect(true); } });
      swP[socket.id] = { id: rawId, name: name, w: SW_W[d.w] ? d.w : 'katana', c: Math.round(swNum(d.c, 0, 7, 0)), x: 0, y: 0, z: 0, yaw: 0, an: 0, hp: 100, st: 100, g: 0, gAt: 0, alive: false, kills: 0, deaths: 0, kk: 0, streak: 0, best: 0, vic: {}, dmgDone: 0, deadAt: 0, stAt: Date.now() };
      console.log('[剣ゲー] 参加:', name);
      if (swM.phase === 'wait') swStartMatch(false);
      socket.emit('swJoined', { s: socket.id, name: name, match: swMatchPub() });
      swSpawn(socket.id);
      SWN.emit('swRoster', { list: swRoster() });
      SWN.emit('swChat', { sys: true, t: '⚔️ ' + name + ' が入りました' });   // ★ver.35
    })().catch((e) => { console.error('[剣ゲー join]', e && e.message); deny('本人確認でエラーが出ました'); });
  });
  on('swSt', (d) => {
    const p = swP[socket.id]; if (!p || !d || !p.alive || !swRate(p, 'st', 30, 40)) return;
    const x = Number(d.x), y = Number(d.y), z = Number(d.z), yaw = Number(d.yaw);
    if (![x, y, z, yaw].every(Number.isFinite)) return;
    const now = Date.now(), dt = Math.min(1, Math.max(0.016, (now - (p.stAt || now)) / 1000)); p.stAt = now;
    if (Math.hypot(x - p.x, z - p.z) > 4 + 34 * dt && now > (p.moveFreeUntil || 0)) { socket.emit('swFix', { x: p.x, y: p.y, z: p.z }); return; }
    p.x = swNum(x, -90, 90, 0); p.y = swNum(y, -80, 60, 0); p.z = swNum(z, -90, 90, 0); p.yaw = swNum(yaw, -100, 100, 0); p.an = Math.round(swNum(d.an, 0, 6, 0));
    if (p.y < SW_FALL_Y) swFell(socket.id);
  });
  on('swG', (d) => { const p = swP[socket.id]; if (!p || !swRate(p, 'g', 12, 12)) return; const v = !!(d && d.on) && p.alive && Date.now() >= (p.gBrokenUntil || 0); if (v && !p.g) p.gAt = Date.now(); p.g = v ? 1 : 0; });
  on('swDodge', () => {
    const p = swP[socket.id]; if (!p || !p.alive || !swRate(p, 'dg', 4, 3)) return;
    const now = Date.now(); if (now < (p.stunUntil || 0) || now - (p.dgAt || 0) < 330 || p.st < 15) return;
    p.dgAt = now; p.st -= 22; p.stUseAt = now; p.ifrUntil = now + 320; p.g = 0; p.moveFreeUntil = Math.max(p.moveFreeUntil || 0, now + 600);
    socket.broadcast.emit('swFx', { s: socket.id, k: 'dodge', y: p.yaw });
  });
  on('swFx', (d) => { const p = swP[socket.id]; if (!p || !p.alive || !d || !SW_FX_OK.has(d.k) || !swRate(p, 'fx', 10, 10)) return; socket.broadcast.emit('swFx', { s: socket.id, k: d.k, y: swNum(d.y, -100, 100, p.yaw) }); });
  on('swAtk', (d) => {
    const p = swP[socket.id]; if (!p || !p.alive || !d || swM.phase !== 'play' || !swRate(p, 'atk', 8, 6)) return;
    const k = String(d.k || ''), mv = swMove(p.w, k); if (!mv) return;
    const now = Date.now();
    if (now < (p.stunUntil || 0) - 80) return;
    if (now - (p.atkAt || 0) < (mv.g || 200) * 0.55) return;   // 通信のゆれを考えて、少しゆるめ
    if (k === 'h') { if (p.st < 15) return; p.st -= 20; p.stUseAt = now; }
    p.atkAt = now; p.g = 0;
    if (k === 'h' || mv.lg > 10) p.moveFreeUntil = Math.max(p.moveFreeUntil || 0, now + 900);
    let ax = Number(d.x), ay = Number(d.y), az = Number(d.z);
    if (![ax, ay, az].every(Number.isFinite) || Math.hypot(ax - p.x, az - p.z) > 4 || Math.abs(ay - p.y) > 4) { ax = p.x; ay = p.y; az = p.z; }
    const yaw = Number.isFinite(Number(d.yaw)) ? Number(d.yaw) : p.yaw;
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    for (const sid of Object.keys(swP)) {
      if (sid === socket.id) continue;
      const t = swP[sid]; if (!t || !t.alive) continue;
      const dx = t.x - ax, dz = t.z - az, dy = t.y - ay, dist = Math.hypot(dx, dz);
      if (mv.rad) { if (dist > mv.rad + 0.5 || dy < -1.4 || dy > 2.6) continue; }
      else {
        if (dist > mv.r + 0.6 || Math.abs(dy) > 2.0) continue;
        if (mv.a < 360 && dist > 0.4) { const c = (dx * fx + dz * fz) / dist, ang = Math.acos(Math.max(-1, Math.min(1, c))) * 57.2958; if (ang > mv.a / 2 + Math.atan2(0.5, dist) * 57.2958 + 8) continue; }
      }
      swApplyHit(socket.id, sid, mv, k, dx, dz, dist, now, yaw);
      if (!swP[socket.id] || !p.alive) break;
    }
  });
  on('swFell', () => swFell(socket.id));
  on('swRespawn', (d) => {
    const p = swP[socket.id]; if (!p || p.alive || !swRate(p, 'rsp', 2, 3)) return;
    if (Date.now() - (p.deadAt || 0) < SW_RESPAWN_MS) return;
    if (d && SW_W[d.w]) p.w = d.w;
    swSpawn(socket.id);
    SWN.emit('swRoster', { list: swRoster() });
  });
  on('swChat', (d) => {   // ★ver.35：チャット（1秒に0.7回まで・まとめて3回まで・80文字まで）
    const p = swP[socket.id]; if (!p || !d || typeof d.t !== 'string' || !swRate(p, 'chat', 0.7, 3)) return;
    const t = swClean(d.t); if (!t) return;
    SWN.emit('swChat', { s: socket.id, n: p.name, c: p.c, t: t });
  });
  socket.on('disconnect', () => { try { swLeave(socket.id); } catch (e) {} });
});
console.log('★ver.36：車・飛行機とヘリの亜種・剣ゲーのチャット・街の建物（Bot）を読み込みました');



// ==========================================
// 🫥 ver.41：擬態かくれんぼ（/hide）。本人確認は 剣ゲーと同じ（GAS の fpsOwnerCheck）
//   ・名前登録がすんでいない人・BAN された人は入れない。名前は GAS の登録名を使う（DeviceID はだれにも送らない）
//   ・ラウンド：待つ → 2人そろう → 8秒 → かくれる 30秒（鬼は目かくし。かくれる側の位置を鬼に送らない）→ さがす 3分 → 結果
// ==========================================
const KKN = io.of('/hide');
const KK = { P: new Map(), ph: 'wait', until: 0, round: 0, stage: 'house', hints: [], res: null };
const KK_T = { count: 8, hide: 30, seek: 180, end: 8 }, KK_DMG = 25, KK_MISS = 5, KK_MAX = 16;
const kkRnd = (a, b) => a + Math.random() * (b - a), kkClamp = (v, a, b) => Math.max(a, Math.min(b, v));
const KK_STAGES = {   // ステージ（あと3つは、ここに足していく）
  house: {
    hider: () => ({ x: kkRnd(-2.5, 2.5), y: 0.05, z: kkRnd(7.5, 11.5), r: 0 }),   // 玄関
    seeker: (i) => ({ x: -3 + (i % 4) * 2, y: 0.05, z: 24, r: 0 }),               // 庭（家の前）
    free: () => ({ x: kkRnd(-4, 4), y: 0.05, z: kkRnd(20, 26), r: 0 }),
  },
};
const kkSt = () => KK_STAGES[KK.stage];
function kkCounts() { let h = 0, s = 0; for (const p of KK.P.values()) { if (p.role === 'h' && p.alive) h++; if (p.role === 's' && p.alive) s++; } return { h, s }; }
function kkPh() { const roles = {}; for (const p of KK.P.values()) roles[p.sid] = p.role; return { ph: KK.ph, left: KK.until ? Math.max(0, KK.until - Date.now()) : 0, round: KK.round, stage: KK.stage, roles, cnt: kkCounts(), res: KK.ph === 'end' ? KK.res : null }; }
function kkSet(ph, sec) { KK.ph = ph; KK.until = sec ? Date.now() + sec * 1000 : 0; KKN.emit('ph', kkPh()); }
function kkRoster() { KKN.emit('roster', [...KK.P.values()].map((p) => [p.sid, p.n])); }
function kkSpawn(p, sp) { Object.assign(p, sp); KKN.to(p.sid).emit('spawn', sp); }
function kkStartRound() {
  const list = [...KK.P.values()]; if (list.length < 2) return kkSet('wait');
  KK.round++; KK.res = null;
  const ns = list.length <= 4 ? 1 : list.length <= 8 ? 2 : 3;
  list.sort((a, b) => (a.sc - b.sc) || (Math.random() - 0.5));   // 鬼をやった回数が少ない人から鬼になる
  list.forEach((p, i) => {
    p.role = i < ns ? 's' : 'h'; p.alive = true; p.hp = 100; p.pr = ''; p.sz = [0.6, 0.6, 0.6];
    if (p.role === 's') p.sc++;
    kkSpawn(p, p.role === 's' ? kkSt().seeker(i) : kkSt().hider());
  });
  kkSet('hide', KK_T.hide);
}
function kkEndRound(win, why) { KK.res = { win, why, surv: [...KK.P.values()].filter((p) => p.role === 'h' && p.alive).map((p) => [p.n, p.pr]) }; kkSet('end', KK_T.end); }
function kkCheckEnd() {
  if (KK.ph !== 'hide' && KK.ph !== 'seek') return false;
  const c = kkCounts();
  if (c.h === 0) { kkEndRound('s', KK.ph === 'hide' ? 'gone' : 'found'); return true; }
  if (c.s === 0) { kkEndRound('h', 'seekers'); return true; }
  return false;
}
setInterval(() => {
  const now = Date.now(), n = KK.P.size;
  if (KK.ph === 'wait') { if (n >= 2) kkSet('count', KK_T.count); }
  else if (KK.ph === 'count') { if (n < 2) kkSet('wait'); else if (now >= KK.until) kkStartRound(); }
  else if (KK.ph === 'hide') { if (!kkCheckEnd() && now >= KK.until) { KK.hints = [60, 30]; kkSet('seek', KK_T.seek); } }
  else if (KK.ph === 'seek') {
    if (!kkCheckEnd()) {
      const left = (KK.until - now) / 1000;
      if (KK.hints.length && left <= KK.hints[0]) { KK.hints.shift(); KKN.emit('hint', { ids: [...KK.P.values()].filter((p) => p.role === 'h' && p.alive).map((p) => p.sid) }); }
      if (now >= KK.until) kkEndRound('h', 'time');
    }
  }
  else if (KK.ph === 'end' && now >= KK.until) {
    for (const p of KK.P.values()) { p.role = 'f'; p.alive = true; p.hp = 100; p.pr = ''; }
    if (n >= 2) kkSet('count', KK_T.count); else kkSet('wait');
  }
}, 250);
setInterval(() => {   // 位置を配る（1秒に10回）。目かくし中の鬼には、かくれる側を送らない
  if (!KK.P.size) return;
  const list = [...KK.P.values()];
  for (const rcv of list) {
    const out = [];
    for (const p of list) {
      if (p.sid === rcv.sid || p.role === 'x' || !p.alive) continue;
      if (p.role === 'h' && KK.ph === 'hide' && rcv.role === 's') continue;
      out.push([p.sid, +p.x.toFixed(2), +p.y.toFixed(2), +p.z.toFixed(2), +p.r.toFixed(2), p.role === 'h' ? p.pr : '']);
    }
    KKN.to(rcv.sid).emit('snap', out);
  }
}, 100);
const kkArr3 = (a) => Array.isArray(a) && a.length === 3 && a.every((v) => Number.isFinite(+v)) ? a.map(Number) : null;
KKN.on('connection', (socket) => {
  let joining = false, tries = 0;
  const p = { sid: socket.id, did: '', n: 'ななし', x: 0, y: 0.05, z: 24, r: 0, pr: '', sz: [0.6, 0.6, 0.6], role: 'f', alive: true, hp: 100, sc: 0, shotAt: 0, joined: false };
  socket.on('hj', (d) => {
    if (p.joined || joining || ++tries > 6) return;
    const rawId = String((d && d.deviceId) || '').trim();
    const deny = (msg) => { joining = false; socket.emit('denied', { msg }); };
    if (rawId.length < 8 || rawId.length > 80) { deny('アカウント情報の読み込みが終わっていません。少し待ってから、もう一度入ってください'); return; }
    try { if (ipBanned(ipKey(ipOf(socket.request)))) { deny('このネットワークからは入れません'); return; } } catch (e) {}
    if (KK.P.size >= KK_MAX) { deny('満員です（' + KK_MAX + '人）。少し待ってから入ってください'); return; }
    joining = true;
    (async () => {
      let name = String((d && d.name) || '').trim().slice(0, 24) || 'ななし';
      if (GAS_URL) {
        const info = await fxIdentity(rawId, false);
        if (!socket.connected) { joining = false; return; }
        if (!info) { deny('本人確認のサーバーにつながりません'); return; }
        if (info.verified) {
          if (!info.exists) { deny('このアカウントは登録されていません。トップ画面で名前登録してから入ってください'); return; }
          if (info.banned) { deny('このアカウントは利用が制限されています'); return; }
          if (info.name) name = info.name.slice(0, 24);
        }
      }
      joining = false;
      if (p.joined || !socket.connected) return;
      for (const q of [...KK.P.values()]) if (q.did === rawId) { const old = KKN.sockets.get(q.sid); KK.P.delete(q.sid); if (old) old.disconnect(true); }   // 同じアカウントの古い接続は出す
      p.did = rawId; p.n = name; p.joined = true; KK.P.set(socket.id, p);
      if (KK.ph === 'hide') { p.role = 'h'; kkSpawn(p, kkSt().hider()); }        // かくれる時間なら、かくれる側で参加
      else if (KK.ph === 'seek') { p.role = 'x'; kkSpawn(p, kkSt().free()); }    // さがす時間なら、次のラウンドまで観戦
      else kkSpawn(p, kkSt().free());
      socket.emit('welcome', Object.assign({ id: socket.id, name }, kkPh()));
      kkRoster(); KKN.emit('ph', kkPh());
    })();
  });
  socket.on('st', (d) => {
    if (!p.joined || !d) return;
    if (p.role === 'x' || (!p.alive && (KK.ph === 'hide' || KK.ph === 'seek'))) return;
    if (p.role === 's' && KK.ph === 'hide') return;   // 目かくし中は動けない
    const q = kkArr3(d.p); if (!q) return;
    p.x = kkClamp(q[0], -31, 31); p.y = kkClamp(q[1], -2, 16); p.z = kkClamp(q[2], -23, 31); p.r = Number.isFinite(+d.r) ? +d.r : 0;
    if (p.role === 'h' && typeof d.pr === 'string' && /^[a-z0-9]{1,14}$/.test(d.pr) && (KK.ph === 'hide' || !p.pr)) {   // 化ける物は、かくれる時間だけ変えられる
      p.pr = d.pr; const z = kkArr3(d.sz); if (z) p.sz = z.map((v) => kkClamp(v, 0.05, 2.6));
    }
  });
  socket.on('shot', (d) => {
    const now = Date.now();
    if (!p.joined || !d || KK.ph !== 'seek' || p.role !== 's' || !p.alive || now - p.shotAt < 250) return; p.shotAt = now;
    const o = kkArr3(d.o), v = kkArr3(d.d); if (!o || !v) return;
    const L = Math.hypot(v[0], v[1], v[2]); if (L < 0.5) return; const dir = v.map((a) => a / L);
    if (Math.hypot(o[0] - p.x, o[1] - (p.y + 1.55), o[2] - p.z) > 3) return;
    let t = kkClamp(+d.t || 80, 0, 80), victim = null;
    const h = typeof d.hit === 'string' ? KK.P.get(d.hit) : null;
    if (h && h.role === 'h' && h.alive) {   // 当たったか、サーバーでも確かめる
      const c = [h.x, h.y + h.sz[1] / 2, h.z], tol = Math.max(h.sz[0], h.sz[1], h.sz[2]) / 2 + 0.6;
      const w = [c[0] - o[0], c[1] - o[1], c[2] - o[2]], tc = w[0] * dir[0] + w[1] * dir[1] + w[2] * dir[2];
      if (tc > 0 && tc < 82 && Math.hypot(w[0] - dir[0] * tc, w[1] - dir[1] * tc, w[2] - dir[2] * tc) <= tol) { victim = h; t = tc; }
    }
    KKN.emit('fx', { id: p.sid, o, e: [o[0] + dir[0] * t, o[1] + dir[1] * t, o[2] + dir[2] * t] });
    if (victim) {
      victim.hp -= KK_DMG; KKN.emit('hit', { to: victim.sid, hp: victim.hp, by: p.sid });
      if (victim.hp <= 0) { victim.alive = false; KKN.emit('dead', { id: victim.sid, by: p.sid, pr: victim.pr, cnt: kkCounts() }); kkCheckEnd(); }
    } else if (d.f) {   // 家具を撃った → 鬼にダメージ
      p.hp -= KK_MISS; KKN.emit('hit', { to: p.sid, hp: p.hp, self: 1 });
      if (p.hp <= 0) { p.alive = false; KKN.emit('dead', { id: p.sid, self: 1, cnt: kkCounts() }); kkCheckEnd(); }
    }
  });
  socket.on('chat', (t) => { if (!p.joined) return; t = String(t || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 60); if (t) KKN.emit('chat', { n: p.n, t }); });
  socket.on('disconnect', () => { if (KK.P.get(socket.id) !== p) return; KK.P.delete(socket.id); kkRoster(); KKN.emit('ph', kkPh()); kkCheckEnd(); });
});
// 🫥 かくれんぼ（/hide）ここまで
// ↑↑↑ ここまで ↑↑↑

// ★ver.43：偽物プレイヤーの人数（/worlds で使う）。偽物の本体は createWorld の中（メインワールドだけ）
function fkTotal() { try { return globalThis.__FKM ? globalThis.__FKM.count() : 0; } catch (e) { return 0; } }
// 銃ゲー↑


// ============================================================
// 🎲 ★ver.74：サイコロ対戦（名前空間 /dice）
//   ・出目・順番・時間切れ・勝ち負けは、ぜんぶサーバーが決める（画面は「ふる」と言うだけ）
//   ・KP の受けわたしは、銃ゲーのトレードと同じ GAS の fpsTradeKp を使う（GAS は変えなくてよい）
//       始まる前：2人の KP を「同じ額どうしで交換」して、2人とも足りるかを確かめる（KP は増えも減りもしない）
//       終わった後：負けた人 → 勝った人へ、かけた額だけわたす（途中でサーバーが止まっても、だれの KP も減らない）
//   ・DeviceID は、ほかの人には送らない（かわりに、使い捨ての番号を使う）
// ============================================================
const DC_ROLLS = 3;               // 1人がふる回数
const DC_EXTRA = 5;               // 同点の時の延長戦の回数（0 にすると、同点はすぐ引き分け）
const DC_TURN_MS = 20000;         // 自分の番の持ち時間。すぎると 0点で、相手の番になる
const DC_TURN2_MS = 8000;         // 前の番も時間切れだった人の持ち時間
const DC_GONE_MS = 25000;         // 回線が切れてから、負けになるまで（この間にもどれば続きから）
const DC_BET_MAX = 1000000000;    // かけられる KP の上限（トレードと同じ）
const DC_ROLL_MS = 1900, DC_SKIP_MS = 1100, DC_READY_MS = 2400, DC_OVER_MS = 60000, DC_BAD_MS = 10 * 60000;
const DCN = io.of('/dice');
const DC = { P: new Map(), M: new Map(), bad: new Map(), seq: 0, lobT: null };   // P：人（DeviceID ごと） M：対戦中 bad：KP をわたせなかった人
const dcGuard = (name, fn) => function () { try { const r = fn.apply(this, arguments); if (r && r.catch) r.catch((e) => console.error('[サイコロ] ' + name + ':', e && e.message)); return r; } catch (e) { console.error('[サイコロ] ' + name + ':', e && e.message); } };
const dcWait = (ms) => new Promise((r) => setTimeout(r, ms));
const dcBet = (v) => { v = Number(v); return Number.isInteger(v) && v >= 1 && v <= DC_BET_MAX ? v : 0; };
const dcSum = (a) => a.reduce((s, v) => s + v, 0);
const dcSend = (p, ev, d) => { const s = p && p.sid && DCN.sockets.get(p.sid); if (s) s.emit(ev, d); };
function dcRate(o, name, perSec, burst) { const now = Date.now(), R = o.rate || (o.rate = {}), r = R[name] || (R[name] = { t: burst, at: now }); r.t = Math.min(burst, r.t + (now - r.at) / 1000 * perSec); r.at = now; if (r.t < 1) return false; r.t -= 1; return true; }

// ---------- 待っている人の一覧 ----------
function dcWaiting() { return Array.from(DC.P.values()).filter((p) => p.waitAt && !p.m && p.sid).sort((a, b) => a.waitAt - b.waitAt); }
function dcLobby(to) {   // to がある時は、その人だけに
  const w = dcWaiting(), list = w.slice(0, 40).map((p) => ({ i: p.pid, n: p.name, b: p.bet }));
  let on = 0; DC.P.forEach((p) => { if (p.sid) on++; });
  (to ? [to] : Array.from(DC.P.values())).forEach((p) => { if (p.sid && !p.m) dcSend(p, 'lob', { on: on, w: list.filter((r) => r.i !== p.pid), me: p.waitAt ? p.bet : 0 }); });
}
function dcDirty() { if (!DC.lobT) DC.lobT = setTimeout(() => { DC.lobT = null; dcGuard('lobby', dcLobby)(); }, 200); }

// ---------- 対戦 ----------
function dcView(m, i) {   // 画面に送る、今の様子（いつも全部を送るので、つなぎ直しても ずれない）
  const now = Date.now(), side = (k) => ({ n: m.s[k].name, r: m.r[k], off: m.left[k] ? 2 : m.s[k].sid ? 0 : 1, gone: !m.left[k] && !m.s[k].sid && m.s[k].goneAt ? Math.max(0, m.s[k].goneAt + DC_GONE_MS - now) : 0 });
  const R = m.res, live = m.ph === 'play' || m.ph === 'roll';
  return {
    id: m.id, v: m.v, ph: m.ph, bet: m.bet, left: Math.max(0, m.until - now), lim: m.lim, base: DC_ROLLS,
    turn: live ? (m.turn === i ? 1 : 2) : 0, first: m.ph === 'ready' ? (i === 0 ? 1 : 2) : 0,
    me: side(i), op: side(1 - i), last: m.last ? { w: m.last.w === i ? 1 : 2, v: m.last.v, k: m.last.k } : null,
    res: R ? { win: R.win < 0 ? 0 : R.win === i ? 1 : 2, why: R.why, kp: R.kp, amt: R.amt, msg: R.msg || '', pt: m.pt[i] } : null,
    ag: [m.again[i] ? 1 : 0, m.again[1 - i] ? 1 : 0]
  };
}
function dcPush(m) { m.v++; m.s.forEach((p, i) => { if (p.m === m) dcSend(p, 'm', dcView(m, i)); }); }
function dcArm(m, ms, fn) { clearTimeout(m.timer); m.until = Date.now() + ms; m.lim = ms; m.timer = setTimeout(dcGuard('timer', fn), ms); }
function dcKp(a, b, ga, gb) {   // a → b へ ga、b → a へ gb
  if (!GAS_URL || !TRADE_SECRET) return Promise.resolve({ status: 'error', msg: 'サーバーの TRADE_SECRET が未設定です' });
  return fxGasPost({ action: 'fpsTradeKp', secret: TRADE_SECRET, aId: a.id, bId: b.id, aGive: ga, bGive: gb }, 25000);
}
const dcOkay = (j) => !!(j && j.status === 'success');
const dcPt = (v) => { v = Number(v); return Number.isFinite(v) ? v : null; };

function dcStart(a, b, bet) {
  a.waitAt = b.waitAt = 0; a.bet = b.bet = bet;
  const m = { id: ++DC.seq, v: 0, s: crypto.randomInt(2) ? [a, b] : [b, a], bet: bet, ph: 'check', until: 0, lim: 0, r: [[], []], turn: 0, slow: [0, 0], last: null, k: 0, res: null, again: [false, false], left: [false, false], pt: [null, null], timer: null };
  a.m = b.m = m; DC.M.set(m.id, m); dcPush(m); dcDirty(); dcGuard('check', dcCheck)(m);
}
async function dcCheck(m) {   // 2人とも、かけた分の KP を持っているか
  const j = await dcKp(m.s[0], m.s[1], m.bet, m.bet);
  if (m.ph !== 'check') return;   // 確かめている間に、どちらかがやめた
  if (!dcOkay(j)) { dcCancel(m, j ? '始められませんでした：' + String(j.msg || j.message || 'KP が足りません').slice(0, 80) : 'KP を確かめられませんでした。少し待ってから、もう一度どうぞ'); return; }
  m.pt = [dcPt(j.aPoint), dcPt(j.bPoint)]; m.ph = 'ready'; dcArm(m, DC_READY_MS, () => dcTurn(m, 0)); dcPush(m);
}
function dcTurn(m, i) { m.ph = 'play'; m.turn = i; dcArm(m, m.slow[i] ? DC_TURN2_MS : DC_TURN_MS, () => dcRoll(m, i, true)); dcPush(m); }
function dcRoll(m, i, late) {
  if (m.ph !== 'play' || m.turn !== i) return;
  const v = late ? 0 : crypto.randomInt(1, 7);
  m.slow[i] = late ? 1 : 0; m.r[i].push(v); m.last = { w: i, v: v, k: ++m.k }; m.ph = 'roll';
  dcArm(m, late ? DC_SKIP_MS : DC_ROLL_MS, () => dcNext(m)); dcPush(m);
}
function dcNext(m) {
  const a = m.r[0].length, b = m.r[1].length; if (a > b) return dcTurn(m, 1);
  if (a < DC_ROLLS) return dcTurn(m, 0);
  const x = dcSum(m.r[0]), y = dcSum(m.r[1]); if (x !== y) return dcOver(m, x > y ? 0 : 1, '');
  if (a >= DC_ROLLS + DC_EXTRA || (m.slow[0] && m.slow[1])) return dcOver(m, -1, '');   // 2人とも置きっぱなしの時も、引き分けで終わる
  dcTurn(m, 0);
}
function dcOver(m, win, why) {   // win：-1 引き分け／0・1 勝った人　why：'quit' やめた・'gone' 回線切れ
  if (m.ph === 'over') return;
  m.ph = 'over'; m.res = { win: win, why: why, kp: win < 0 ? 'none' : 'pay', amt: win < 0 ? 0 : m.bet, msg: '' };
  dcArm(m, DC_OVER_MS, () => dcClose(m)); dcPush(m); dcDirty(); if (win >= 0) dcGuard('pay', dcPay)(m);
}
async function dcPay(m) {   // 負けた人 → 勝った人
  const w = m.res.win, W = m.s[w], L = m.s[1 - w], W0 = m.pt[w], L0 = m.pt[1 - w], tag = L.name + ' → ' + W.name + ' ' + m.bet + 'KP';
  const pay = async (n) => {   // 返事が来なかった時は、もう一度送る前に「もうわたっていないか」を確かめる（二重に取らないため）
    let j = await dcKp(L, W, n, 0), sent = 1;
    for (let t = 1; !j && t <= 5; t++) {
      await dcWait(3000 * t); const q = await dcKp(L, W, 1, 1); if (!q) continue;   // 1KP ずつ交換すると、今の KP が分かる
      if (dcOkay(q) ? (L0 - dcPt(q.aPoint)) + (dcPt(q.bPoint) - W0) >= n : L0 - n < 1) return dcOkay(q) ? q : { status: 'success' };
      if (++sent > 3) return q; j = await dcKp(L, W, n, 0);
    }
    return j;
  };
  let j = await pay(m.bet), amt = m.bet;
  if (j && !dcOkay(j)) {   // 対戦中に使ってしまって足りない時：残っている分だけわたす
    const q = await dcKp(L, W, 1, 1), rest = dcOkay(q) ? Math.floor(dcPt(q.aPoint) || 0) : 0;
    if (rest > 0 && rest < m.bet) { j = await dcKp(L, W, rest, 0); amt = rest; }
    if (!dcOkay(q) || rest < m.bet) DC.bad.set(L.key, Date.now() + DC_BAD_MS);   // しばらく遊べない（かけるだけかけて、KP を逃がすのを防ぐ）
  }
  const R = m.res;
  if (dcOkay(j)) { R.kp = 'done'; R.amt = amt; m.pt[1 - w] = dcPt(j.aPoint); m.pt[w] = dcPt(j.bPoint); if (amt < m.bet) R.msg = L.name + ' の KP が足りなかったので、残りの ' + amt.toLocaleString('en-US') + ' KP だけ動きました'; console.log('[🎲サイコロ] ' + tag + (amt < m.bet ? '（' + amt + 'KP だけ）' : '')); }
  else { R.kp = 'fail'; R.amt = 0; R.msg = j ? 'KP をわたせませんでした（' + String(j.msg || j.message || '').slice(0, 60) + '）' : 'KP をわたせたか、確かめられませんでした。運営に知らせてください'; console.error('[🎲サイコロ] KP をわたせませんでした：' + tag + ' ' + JSON.stringify(j || null).slice(0, 160)); }
  if (DC.M.get(m.id) === m) { dcArm(m, DC_OVER_MS, () => dcClose(m)); dcPush(m); }
}
function dcEnd(m, msg, by) {   // by：自分でやめた人（お知らせは相手だけに）
  clearTimeout(m.timer); m.ph = 'end'; DC.M.delete(m.id); m.s.forEach((p) => { if (p.m === m) { p.m = null; if (msg != null) dcSend(p, 'home', { msg: p === by ? '' : msg }); } }); dcDirty(); }
function dcCancel(m, msg, by) { dcEnd(m, msg, by); }   // KP は動かさずに終わる
function dcClose(m) { if (m.res && m.res.kp === 'pay') { dcArm(m, 15000, () => dcClose(m)); return; } dcEnd(m, ''); }
function dcLeave(p) {   // 結果の画面から出る
  const m = p.m, i = m ? m.s.indexOf(p) : -1; if (!m || m.ph !== 'over') return;
  m.left[i] = true; p.m = null; if (m.left[0] && m.left[1]) { clearTimeout(m.timer); DC.M.delete(m.id); } else dcPush(m); dcLobby(p); dcDirty();
}
function dcQuit(p) {   // 閉じる・やめる
  const m = p.m; if (!m) { if (p.waitAt) { p.waitAt = 0; dcDirty(); } return; }
  if (m.ph === 'over') return dcLeave(p);
  if (m.ph === 'check' || m.ph === 'ready') return dcCancel(m, p.name + ' がやめたので、始まりませんでした', p);
  dcLose(p, 'quit');
}
function dcLose(p, why) { const m = p.m, i = m.s.indexOf(p); m.left[i] = true; p.m = null; dcOver(m, 1 - i, why); dcLobby(p); }   // 途中でぬけた人は、負けにして入口へもどす

// ---------- つないだ人 ----------
DCN.on('connection', (socket) => {
  let p = null, joining = false, tries = 0; const raw = {};
  const on = (ev, fn) => socket.on(ev, dcGuard(ev, fn)), mine = () => p && p.sid === socket.id;
  const err = (msg) => socket.emit('err', { msg: msg });
  on('dj', async (d) => {
    if (joining || mine() || ++tries > 8) return;
    const id = String((d && d.deviceId) || '').trim(), key = id.toLowerCase(), deny = (why, msg) => { joining = false; socket.emit('denied', { why: why, msg: msg }); setTimeout(() => socket.disconnect(true), 300); };
    if (id.length < 8 || id.length > 100) return deny('id', 'アカウントの読み込みが終わっていません。少し待ってから、もう一度どうぞ');
    if (ipBanned(ipKey(ipOf(socket.request)))) return deny('banned', 'このネットワークからは遊べません');
    if (DC.P.size > 800) return deny('full', '混み合っています。少し待ってから、もう一度どうぞ');
    joining = true;
    const bad = (i) => !i || !i.verified ? null : !i.exists ? 'トップ画面で名前を登録してから遊べます' : i.banned ? 'このアカウントは利用が制限されています' : !i.name ? 'アカウントの名前を確認できません' : null;
    const old = DC.P.get(key), tk = fxTokCheck(d.tok, id); let name = tk ? tk.n.slice(0, 24) : old ? old.name : '';   // 入場パスがあれば GAS を待たない（確認は裏で）
    if (!name) {
      const i = GAS_URL ? await fxIdentity(id, false) : { verified: true, exists: true, name: String((d && d.name) || '').slice(0, 24) }; if (!socket.connected) return;
      if (!i || !i.verified) return deny('busy', '本人確認のサーバーが混み合っています。少し待ってから、もう一度どうぞ');
      const b = bad(i); if (b) return deny('banned', b);
      name = i.name.slice(0, 24); const nt = i.stale ? '' : fxTokMake(id, name); if (nt) socket.emit('tok', { tok: nt });
    } else if (GAS_URL) fxIdentity(id, false).then((i) => { const b = bad(i); if (!b) return; fxTokRevoked.add(id); const q = DC.P.get(key); if (q && q.sid === socket.id) { if (q.m && q.m.ph !== 'over') dcQuit(q); deny('banned', b); } }).catch(() => {});
    joining = false; if (!socket.connected) return;
    p = DC.P.get(key);
    if (p) { const s = p.sid && p.sid !== socket.id && DCN.sockets.get(p.sid); p.sid = socket.id; p.name = name; p.goneAt = 0; if (s) { s.emit('denied', { why: 'dup', msg: 'ほかの画面でサイコロを開いたので、こちらは止まりました' }); setTimeout(() => s.disconnect(true), 300); } }
    else { p = { key: key, id: id, name: name, pid: crypto.randomBytes(6).toString('hex'), sid: socket.id, bet: 0, waitAt: 0, m: null, goneAt: 0 }; DC.P.set(key, p); }
    socket.emit('hello', { n: p.name, in: p.m ? 1 : 0 }); if (p.m) dcPush(p.m); else dcLobby(p); dcDirty();
  });
  const okBet = (b) => { const t = DC.bad.get(p.key) || 0; if (t > Date.now()) { err('前の対戦で KP をわたせなかったので、あと ' + Math.ceil((t - Date.now()) / 60000) + '分は遊べません'); return false; } if (!b) { err('かける KP は、1 からの数字で入れてください'); return false; } return true; };
  on('open', (d) => {   // この額で相手をさがす（同じ額の人がいれば、すぐ始まる）
    if (!mine() || p.m || !dcRate(p, 'open', 1, 4)) return; const b = dcBet(d && d.b); if (!okBet(b)) return;
    const q = dcWaiting().find((x) => x !== p && x.bet === b); if (q) return dcStart(q, p, b);
    p.bet = b; p.waitAt = Date.now(); dcLobby(p); dcDirty();
  });
  on('take', (d) => {   // 待っている人に、いどむ
    if (!mine() || p.m || !d || !dcRate(p, 'open', 1, 4)) return; const b = dcBet(d.b), q = dcWaiting().find((x) => x.pid === String(d.i || '') && x !== p); if (!okBet(b)) return;
    if (!q || q.bet !== b) { err('もう相手が決まったか、やめたみたいです'); dcLobby(p); return; } dcStart(q, p, b);
  });
  on('stop', () => { if (mine() && !p.m && p.waitAt) { p.waitAt = 0; dcLobby(p); dcDirty(); } });
  on('roll', (d) => { const m = mine() && p.m; if (!m || !d || !dcRate(p, 'roll', 4, 6)) return; const i = m.s.indexOf(p); if (d.id === m.id && d.n === m.r[i].length) dcRoll(m, i, false); });   // n：何回目か（同じ「ふる」が2回届いても、1回だけ）
  on('again', () => {
    const m = mine() && p.m; if (!m || m.ph !== 'over' || m.res.kp === 'pay') return; const i = m.s.indexOf(p); if (!okBet(m.bet)) return; m.again[i] = true;
    if (m.left[1 - i] || !m.s[1 - i].sid) { dcPush(m); return; }
    if (m.again[1 - i]) { const s = m.s; clearTimeout(m.timer); m.ph = 'end'; DC.M.delete(m.id); dcStart(s[0], s[1], m.bet); } else dcPush(m);
  });
  on('quit', () => { if (mine()) dcQuit(p); });
  on('hi', (d, cb) => { if (typeof cb === 'function' && dcRate(raw, 'hi', 2, 6)) { cb(1); if (mine() && p.m) dcPush(p.m); } });   // 画面にもどった時の、つながりの確認
  socket.on('disconnect', dcGuard('disconnect', () => { if (!mine()) return; p.sid = null; p.goneAt = Date.now(); if (p.m) dcPush(p.m); dcDirty(); }));
});
setInterval(dcGuard('sweep', () => {   // 回線が切れたままの人
  const now = Date.now(); DC.bad.forEach((t, k) => { if (t < now) DC.bad.delete(k); });
  DC.P.forEach((p, k) => {
    if (p.sid || !p.goneAt) return; const t = now - p.goneAt, m = p.m;
    if (!m) { if (p.waitAt && t > 8000) { p.waitAt = 0; dcDirty(); } if (t > 10000) DC.P.delete(k); return; }
    if (m.ph === 'over') { if (t > 10000) dcLeave(p); return; }
    if (t < DC_GONE_MS) return; const i = m.s.indexOf(p);
    if (m.ph === 'check' || m.ph === 'ready' || !m.s[1 - i].sid) dcCancel(m, '通信が切れたので、引き分けにしました（KP は減っていません）'); else dcLose(p, 'gone');
  });
}), 1000);
app.get('/dice/stat', (req, res) => { let n = 0; DC.M.forEach((m) => { if (m.ph !== 'over') n += 2; }); res.json({ w: dcWaiting().length, p: n }); });   // KP の画面に出す人数
console.log('★ver.74：🎲 サイコロ対戦を読み込みました');
// 🎲 サイコロ対戦（/dice）ここまで


const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log('KP銃ゲー オンラインサーバー（ver.24・ヘリ／/hp／ボス／/tell／/duel／トレード／Bot BAN／飛行機つき）起動しました。ポート: ' + PORT));
