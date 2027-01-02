// 本件由 tools/assemble.py 生成·勿手改：首屏 JS 分片（进这一页那一刻才取），源＝js/ 那些拆分件
var _momentComposer = { mode: 'publish', momentId: null, commentId: null, imgs: [], sticker: '', video: '', vposter: '', vdur: 0 };
var MM_DRAFT_KEY = 'ordinal-mm-draft';
var MM_DRAFT_TTL = 7 * 864e5;
function _mmSaveDraft() {
try {
const text = ($('#momentModalInput') && $('#momentModalInput').value) || '';
const c = _momentComposer || {};
if (c.mode !== 'publish') return;
const nImgs = (c.imgs || []).length + (c.video ? 1 : 0);
if (!text.trim() && !nImgs) { try { localStorage.removeItem(MM_DRAFT_KEY); } catch (e) {} return; }
localStorage.setItem(MM_DRAFT_KEY, JSON.stringify({ text, nImgs, ts: Date.now() }));
} catch (e) {}
}
function _mmLoadDraft() {
try {
const raw = localStorage.getItem(MM_DRAFT_KEY);
if (!raw) return null;
const d = JSON.parse(raw);
if (!d || typeof d.text !== 'string') return null;
if (Date.now() - (Number(d.ts) || 0) > MM_DRAFT_TTL) { localStorage.removeItem(MM_DRAFT_KEY); return null; }
return d;
} catch (e) { return null; }
}
function _mmClearDraft() { try { localStorage.removeItem(MM_DRAFT_KEY); } catch (e) {} }
function _mmDraftAutoBind() {
if (window.__mmDraftAutoBound) return;
window.__mmDraftAutoBound = true;
window.addEventListener('pagehide', _mmSaveDraft);
document.addEventListener('visibilitychange', function () { if (document.hidden) _mmSaveDraft(); });
}
_mmDraftAutoBind();
var _mmCmtDraft = null;
var _mmCmtRvSeq = 0, _mmCmtRvRaf = 0;
var _mmCmtStkItems = [];
var _mmFilter = 'all';
var _mmBucket = 'all';
var _mmQuery = '';
var _mmQueryExact = false;
var _mmQueryField = 'all';
var _mmQueryTime = 'all';
var _mmQueryFrom = '';
var _mmQueryTo = '';
var _mmQueryAuthor = 'all';
var _mmClosedBuckets = {};
var _mmClosedYears = {};
var _mmSearchDeb = null;
var _mmLastTopId = '';
var _mmLastSig = '';
var _mmNewIds = [];
var _mmCmtOpen = {};
var _mmShown = {};
var _mmStkFor = null;
var _mmStkCur = '';
var _mmStkItems = [];
var _mmPick = null;
var MM_FIRST = 8;
var MM_PAGE = 12;
var _mmRows = {};
var MM_CMT_PREVIEW = 2;
var MM_MAX_IMGS = 9;
var MM_NOTICE_MAX = 100;
var MM_POSTC_OK_CATS = ['主字卡', '帮写字卡', 'TA心里话'];
var _mmSeenIds = null;
var _mmLikePop = '';
function _mmCfg(cid) {
const base = Object.assign({}, (defaults && defaults.momentsSettings) || {});
Object.assign(base, (data && data.momentsSettings) || {});
const one = cid && data && data.momentsBy && data.momentsBy[cid];
return (one && typeof one === 'object') ? Object.assign(base, one) : base;
}
function _mmSet(cid, patch) {
if (!data.momentsBy) data.momentsBy = {};
const cur = (data.momentsBy[cid] && typeof data.momentsBy[cid] === 'object') ? data.momentsBy[cid] : {};
const next = Object.assign({}, cur);
Object.keys(patch).forEach(k => { if (patch[k] === null) delete next[k]; else next[k] = patch[k]; });
if (Object.keys(next).length) data.momentsBy[cid] = next; else delete data.momentsBy[cid];
save();
}
function _mmBh(cid) { return (data.chatSettings && data.chatSettings[cid]) || data.behavior; }
function _mmPeople() { return (data.contacts || []).filter(c => c && c.id && c.kind !== 'group'); }
function _mmWallOverride(who) {
if (!who || who === 'me') return { cover: data.momentsCover || '', avatar: data.momentsAvatar || '', name: data.momentsName || '' };
return Object.assign({ cover: '', avatar: '', name: '' }, (data.momentWalls || {})[who] || {});
}
function _mmChatFace(who) {
if (!who || who === 'me') {
const cid = (data && data.activeChat) || '';
let nm = (data.me && data.me.name) || '';
let av = (data.me && data.me.avatar) || '';
if ((!nm || nm === '我') && cid && typeof chatMyName === 'function') nm = chatMyName(cid) || '';
if (!av && cid && typeof chatMyAvatar === 'function') av = chatMyAvatar(cid) || '';
return { name: nm || '我', avatar: av || '' };
}
const c = (data.contacts || []).find(x => x && x.id === who);
if (c) return { name: fixedNameOf(c), avatar: chatAvatarOf(c) };
return { name: (data.profile && data.profile.name) ? data.profile.name : TA_FALLBACK_NAME, avatar: '' };
}
function _mmWallOf(who) {
const o = _mmWallOverride(who), f = _mmChatFace(who);
return { cover: o.cover, avatar: o.avatar || f.avatar, name: o.name || f.name };
}
function _mmViewWho() { return _mmFilter === 'me' || _mmFilter === 'all' ? 'me' : _mmFilter; }
function _mmViewWall() { return _mmWallOf(_mmViewWho()); }
function _mmWallSet(who, patch) {
if (!who || who === 'me') {
Object.keys(patch || {}).forEach(k => {
const v = patch[k];
if (k === 'cover') data.momentsCover = v || '';
else if (k === 'avatar') data.momentsAvatar = v || '';
else if (k === 'name') data.momentsName = String(v || '').trim();
});
save();
return;
}
if (!data.momentWalls) data.momentWalls = {};
const cur = (data.momentWalls[who] && typeof data.momentWalls[who] === 'object') ? data.momentWalls[who] : {};
const next = Object.assign({}, cur);
Object.keys(patch).forEach(k => { if (patch[k]) next[k] = patch[k]; else delete next[k]; });
if (Object.keys(next).length) data.momentWalls[who] = next; else delete data.momentWalls[who];
save();
}
function _mmFaceRepaint() { _momentsKey = ''; renderMoments(); }
function momentPool(category, cid) {
const cats = Array.isArray(category) ? category : [category];
if (!cats.length) return [];
const want = new Set(cats);
return (data.groups || []).filter(g => want.has(String((g && g.category) || '主字卡')) && groupUsableFor(g, cid)).reduce((a, g) => a.concat((g.cards || []).filter(c => !cardIsOff(g, c) && cardText(c))), []).map(cardText);
}
function _mmPostCatsRaw(cid) {
const one = cid && data && data.momentsPostCats && data.momentsPostCats[cid];
if (Array.isArray(one) && one.length) return one.slice();
const def = data && data.momentsPostCatsDefault;
if (Array.isArray(def) && def.length) return def.slice();
return ['主字卡'];
}
function _mmPostCategories(cid) {
const known = (typeof CARD_CATEGORIES !== 'undefined' && Array.isArray(CARD_CATEGORIES)) ? CARD_CATEGORIES : ['主字卡'];
const valid = _mmPostCatsRaw(cid).filter(c => typeof c === 'string' && known.includes(c));
const live = valid.filter(c => momentPool(c, cid).length);
if (live.length) return live;
const fallback = MM_POSTC_OK_CATS.filter(c => momentPool(c, cid).length);
return fallback.length ? fallback : ['主字卡'];
}
function _mmSetPostCats(cid, cats) {
if (!data.momentsPostCats) data.momentsPostCats = {};
const arr = (Array.isArray(cats) ? cats : []).filter(c => typeof c === 'string' && c);
if (cid) {
if (arr.length) data.momentsPostCats[cid] = arr; else delete data.momentsPostCats[cid];
} else {
if (arr.length) data.momentsPostCatsDefault = arr; else delete data.momentsPostCatsDefault;
}
save();
}
function momentRand(min, max) { return min + Math.random() * (max - min); }
function momentPick(arr) { return arr.length ? arr[Math.floor(Math.random() * arr.length)] : ''; }
function momentName(author) { return _mmWallOf(author).name; }
function momentAvatar(author) { return _mmWallOf(author).avatar; }
function _mmAgo(ts) {
if (typeof ts !== 'number' || !isFinite(ts)) return '';
const d = Date.now() - ts;
if (d < 0) return '刚刚';
if (d < 6e4) return '刚刚';
if (d < 36e5) return Math.floor(d / 6e4) + ' 分钟前';
if (d < 864e5) return Math.floor(d / 36e5) + ' 小时前';
if (d < 1728e5) return '昨天';
if (d < 6048e5) return Math.floor(d / 864e5) + ' 天前';
const dt = new Date(ts);
return (dt.getMonth() + 1) + ' 月 ' + dt.getDate() + ' 日';
}
function _mmBucketKey(ts) {
if (typeof ts !== 'number' || !isFinite(ts)) return 'older';
const now = new Date(), d = new Date(ts);
const day = 864e5;
const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
if (ts >= startOfToday) return 'today';
if (ts >= startOfToday - day) return 'yesterday';
if (Date.now() - ts < 7 * day) return 'week';
return 'm:' + d.getFullYear() + '-' + d.getMonth();
}
function _mmBucketLabel(key, ts) {
if (key === 'today') return '今天';
if (key === 'yesterday') return '昨天';
if (key === 'week') return '本周';
if (key === 'older') return '更早';
const d = new Date(ts);
return d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月';
}
function _mmBucketYear(key, ts) {
const m = /^m:(\d{4})-/.exec(String(key || ''));
if (m) return +m[1];
return new Date(ts || Date.now()).getFullYear();
}
function _mmYearClosed(year) {
const k = String(year);
return Object.prototype.hasOwnProperty.call(_mmClosedYears, k) ? !!_mmClosedYears[k] : false;
}
function _mmYearToggle(btn) {
const year = btn && btn.dataset && btn.dataset.mmy;
if (!year) return false;
const wrap = btn.closest('.mm-year');
const body = wrap ? wrap.querySelector('.mm-year-body') : null;
const nextClosed = !_mmClosedYears[year];
_mmClosedYears[year] = nextClosed;
if (wrap) wrap.classList.toggle('is-off', nextClosed);
if (body) body.hidden = nextClosed;
btn.classList.toggle('off', nextClosed);
btn.setAttribute('aria-expanded', nextClosed ? 'false' : 'true');
return true;
}
function _mmBucketClosed(key, idx, autoFold, forceOpen) {
if (forceOpen) return false;
if (Object.prototype.hasOwnProperty.call(_mmClosedBuckets, key)) return !!_mmClosedBuckets[key];
return !!(autoFold && idx > 0);
}
function _mmBucketToggle(root, btn) {
const key = btn && btn.dataset && btn.dataset.mmbh;
if (!key) return false;
const bucket = btn.closest('.mm-bucket');
const body = bucket ? bucket.querySelector('.mm-bucket-body') : null;
const nextClosed = !(bucket && bucket.classList.contains('is-off'));
_mmClosedBuckets[key] = nextClosed;
if (bucket) bucket.classList.toggle('is-off', nextClosed);
if (body) body.hidden = nextClosed;
btn.classList.toggle('off', nextClosed);
btn.setAttribute('aria-expanded', nextClosed ? 'false' : 'true');
return true;
}
function _mmSearchMatch(m, terms, field) {
if (!terms || !terms.length) return true;
const txt = String((m && m.text) || '').toLowerCase();
const shotTx = (m && m.shot && Array.isArray(m.shot.msgs)) ? m.shot.msgs.map(x => String((x && x.text) || '')).join('\n').toLowerCase() : '';
const cmt = ((m && m.comments) || []).map(c => String((c && c.text) || '')).join('\n').toLowerCase();
const who = [momentName(m && m.author), String((m && m.author) || '')].join(' ').toLowerCase();
let hay;
if (field === 'text') hay = txt + (shotTx ? '\n' + shotTx : '');
else if (field === 'comment') hay = cmt;
else if (field === 'author') hay = who;
else hay = txt + (shotTx ? '\n' + shotTx : '') + '\n' + cmt + '\n' + who;
return typeof _srchHit === 'function' ? _srchHit(hay, terms) : terms.every(t => hay.indexOf(t) >= 0);
}
function _mmSearchHl(raw) {
const s = String(raw == null ? '' : raw);
const rawQ = String(_mmQuery || '').trim();
if (!rawQ) return escapeHTML(s);
const terms = typeof _srchTermsOf === 'function' ? _srchTermsOf(_mmQuery, _mmQueryExact) : [rawQ.toLowerCase()];
return typeof _srchHlHtml === 'function' ? _srchHlHtml(s, terms, 'mm-hl') : escapeHTML(s);
}
function composeMomentText(cid) {
const s = _mmCfg(cid);
const base = momentPool(_mmPostCategories(cid), cid);
if (!base.length) return null;
const minN = Math.max(1, Number(s.minCardsInMoment) || 4);
const maxN = Math.max(minN, Number(s.maxCardsInMoment) || 15);
const n = Math.floor(momentRand(minN, maxN + 1));
const parts = [];
for (let i = 0; i < n; i++) parts.push(base[Math.floor(Math.random() * base.length)]);
let text = pyJoinCards(parts, _mmBh(cid));
if (Math.random() * 100 < (Number(s.useKaomojiProb) || 0)) { const k = momentPick(momentPool('颜文字', cid)); if (k) text += ' ' + k; }
if (Math.random() * 100 < (Number(s.useEmojiProb) || 0)) { const e = momentPick(momentPool('emoji', cid)); if (e) text += ' ' + e; }
const imgs = [];
const ps = partnerStickers(cid);
if (Math.random() * 100 < (Number(s.useStickerProb) || 0) && ps.length) imgs.push(momentPick(ps));
const pis = partnerImages(cid);
if (Math.random() * 100 < (Number(s.useImageProb) || 0) && pis.length) imgs.push(momentPick(pis));
return { text, imgs };
}
var MM_SHOT_MAX_MSGS = 6, MM_SHOT_MAX_SYS = 4, MM_SHOT_MIN_MS = 4000, MM_SHOT_MAX_MS = 18000;
function _mmMomentPointer(cid, m) {
if (!m || typeof _deliverToChat !== 'function') return;
try { _deliverToChat({ id: nextId(), from: 'system', text: momentName(cid) + ' 发了一条朋友圈 · 点开看', moment: m.id }, cid); } catch (e) {}
}
function _mmShotClip(v, max) {
let s = typeof v === 'string' ? v : (v == null ? '' : String(v));
if (typeof screenSafeText === 'function') s = screenSafeText(s);
return s.trim().slice(0, max || 300);
}
function _mmShotVal(v, depth) {
if (v == null) return undefined;
if (typeof v === 'string') return v.length <= 500 && v.indexOf('data:') !== 0 ? v : undefined;
if (typeof v === 'number') return isFinite(v) ? v : undefined;
if (typeof v === 'boolean') return v;
if (Array.isArray(v)) {
if (depth <= 0) return undefined;
const out = [];
for (let i = 0; i < v.length && out.length < 20; i++) {
const x = _mmShotVal(v[i], depth - 1);
if (x !== undefined) out.push(x);
}
return out;
}
if (typeof v === 'object') {
if (depth <= 0) return undefined;
const o = {};
const ks = Object.keys(v).slice(0, 40);
for (let i = 0; i < ks.length; i++) {
const k = ks[i];
if (k === 'innerHTML' || k === 'outerHTML') continue;
const x = _mmShotVal(v[k], depth - 1);
if (x !== undefined) o[k] = x;
}
return Object.keys(o).length ? o : undefined;
}
return undefined;
}
function _mmShotDvSnap(m) {
const dv = (m && m.dv) || {};
try {
if (typeof dvReading === 'function') {
const rd = dvReading(dv);
const rows = (rd.rows || []).slice(0, 12).map(r => ({
cn: _mmShotClip(r.cn, 40), rev: !!r.rev, deck: r.deck === 'tarot' ? 'tarot' : 'lenormand',
art: typeof r.art === 'string' ? r.art.slice(0, 160) : ''
}));
let says = [];
const synth = (rd.tail || []).find(t => t && t.head === 'TA 在表达什么');
if (synth && Array.isArray(synth.items)) {
if (typeof _dvSayOf === 'function') says = _dvSayOf(synth.items);
else {
const mm = /^定调的是「[^」]*」——(.*)$/.exec(String(synth.items[1] || ''));
if (mm && mm[1]) says.push(mm[1]);
if (synth.items.length > 2) says.push(synth.items[2]);
}
}
const deckName = (rd.deck && rd.deck.name) || '';
const sp = rd.sp || {};
const sub = deckName + ' · ' + (sp.name || '') + (sp.n ? '' : (' · ' + rows.length + '张' + (rd.groups && rd.groups.length > 1 ? ' · ' + rd.groups.length + '轮' : '')));
const rtags = (rd.grouped && Array.isArray(rd.groups))
? rd.groups.map((g, gi) => '第' + (gi + 1) + '轮' + (g.info ? ' · ' + g.info : '')).join(' ／ ') : '';
return {
q: _mmShotClip(dv.q, 120), sub: _mmShotClip(sub, 80), rtags: _mmShotClip(rtags, 160), rows,
tone: _mmShotClip(rd.tone || '', 40),
says: says.slice(0, 4).map(x => _mmShotClip(x, 160)).filter(Boolean)
};
}
} catch (e) {}
const cards = Array.isArray(dv.cards) ? dv.cards.slice(0, 12) : [];
return { q: _mmShotClip(dv.q, 120), sub: ('占卜 · ' + cards.length + '张'), rtags: '', rows: [], tone: '', says: [] };
}
function _mmShotDealSnap(m) {
const d = (m && m.deal) || {};
let cards = [];
if (Array.isArray(d.cards) && d.cards.length) cards = d.cards.slice(0, 24);
else if (Array.isArray(d.rounds)) d.rounds.forEach(r => { if (r && Array.isArray(r.cards)) r.cards.forEach(c => { if (c) cards.push(c); }); });
if (!cards.length) cards = [{ cat: d.cat || '主字卡', text: d.text || '' }];
const out = cards.slice(0, 24).map(c => {
const o = { cat: _mmShotClip((c && c.cat) || '主字卡', 20), text: _mmShotClip((c && c.text) || '', 300) };
if (c && typeof c.img === 'string' && c.img && c.img.length <= 2000 && c.img.indexOf('data:') !== 0) o.img = c.img;
return o;
});
const cats = [];
out.forEach(c => { if (c.cat && cats.indexOf(c.cat) < 0) cats.push(c.cat); });
const rounds = Array.isArray(d.rounds) ? d.rounds.filter(r => r && Array.isArray(r.cards) && r.cards.length) : null;
let hd;
if (rounds && rounds.length > 1) hd = '第 ' + rounds[0].round + '–' + rounds[rounds.length - 1].round + ' 轮 · ' + out.length + ' 张 · ' + cats.join('·');
else if (d.round) hd = '第 ' + d.round + ' 轮 · ' + out.length + ' 张 · ' + cats.join('·');
else hd = out.length > 1 ? (out.length + ' 张 · ' + cats.join('·')) : (cats[0] || '主字卡');
let says = [];
if (Array.isArray(d.says)) says = d.says.slice(0, 12);
else {
if (Array.isArray(d.preSays)) says = says.concat(d.preSays);
if (Array.isArray(d.rounds)) d.rounds.forEach(r => { if (r && Array.isArray(r.says)) says = says.concat(r.says); });
}
return {
title: _mmShotClip(d.title || '', 40), hd: _mmShotClip(hd, 80), multi: !!(rounds && rounds.length > 1),
cards: out, says: says.slice(0, 12).map(x => _mmShotClip(x, 200)).filter(Boolean)
};
}
function _mmShotSnapItem(cid, m) {
if (!m || typeof m !== 'object' || Array.isArray(m)) return null;
const from = m.from === 'me' ? 'me' : (m.from === 'system' ? 'system' : (m.from === 'partner' ? 'ta' : ''));
if (!from) return null;
const it = { from: from, time: typeof m.time === 'string' ? m.time.slice(0, 5) : '' };
if (m.id != null) it.mid = String(m.id).slice(0, 60);
if (m.co) {
const v = (typeof plInviteOf === 'function') ? plInviteOf(m.co) : null;
const invitedByMe = !!(v && v.manual);
it.from = invitedByMe ? 'me' : 'ta';
it.kind = 'co';
let title = '一起听', sub = '这条邀请已经不在了', mood = '';
if (v) {
let t = null;
try { t = (typeof plById === 'function') ? plById(v.trackId) : null; } catch (e) {}
title = t ? ('一起听《' + String(t.name || '') + '》') : (v.trackId ? '一起听' : '一起听 · 不限歌');
sub = (typeof _coStateText === 'function') ? _coStateText(v) : (v.status === 'yes' ? '一起听了' : '等你回话 · 点开');
if (typeof v.mood === 'string' && v.mood) mood = v.mood;
}
it.co = { title: _mmShotClip(title, 60), sub: _mmShotClip(sub, 60), mood: _mmShotClip(mood, 120) };
return it;
}
if (from === 'system') {
const tx = _mmShotClip(typeof m.text === 'string' ? m.text : (typeof msgTextOf === 'function' ? msgTextOf(m.text) : ''), 300);
if (!tx) return null;
it.kind = 'system'; it.text = tx;
return it;
}
if (m.recalled) {
it.kind = 'recalled';
it.text = (from === 'me' ? '对方' : '你') + '撤回了一条消息';
return it;
}
if (m.quote && m.quote !== '[表情包]' && !(typeof imageSrcOf === 'function' && imageSrcOf(m.quote))) {
it.quote = _mmShotClip(m.quote, 240);
}
const badgeParts = [];
if (from !== 'me') {
if (m.asBadge) badgeParts.push(String(m.asBadgeMark || '主动'));
if (m.src === 'cjian') badgeParts.push(typeof cjLineLabel === 'function' ? cjLineLabel(m.cjLine) : '世界感知');
else if (m.src === 'impress') badgeParts.push('印象');
if (m.bx) badgeParts.push('帮写');
}
if (badgeParts.length) it.badge = _mmShotClip(badgeParts.join(' · '), 80);
try {
if (typeof _emoLiveIdx === 'function') {
const gone = Array.isArray(m.emoRetracted) ? m.emoRetracted : [];
const arr = _emoLiveIdx(m).filter(o => !o || gone.indexOf(o.i) < 0)
.map(o => o && o.x && typeof o.x.t === 'string' ? o.x.t.trim() : '').filter(Boolean).slice(0, 8);
if (arr.length) it.emo = arr.map(t => _mmShotClip(t, 40));
}
} catch (e) {}
if (m.taAsk) {
it.kind = 'taAsk'; it.text = _mmShotClip(typeof msgTextOf === 'function' ? msgTextOf(m.text) : m.text, 300);
const o = _mmShotVal(m.taAsk, 4); if (o) it.taAsk = o;
return it;
}
if (m.ask) {
it.kind = 'ask'; it.text = _mmShotClip(typeof msgTextOf === 'function' ? msgTextOf(m.text) : m.text, 300);
const o = _mmShotVal(m.ask, 5); if (o) it.ask = o;
return it;
}
if (m.dv) {
it.kind = 'dv'; it.text = _mmShotClip(typeof msgTextOf === 'function' ? msgTextOf(m.text) : m.text, 200);
it.dv = _mmShotDvSnap(m);
return it;
}
if (m.deal) {
it.kind = 'deal'; it.text = _mmShotClip(typeof msgTextOf === 'function' ? msgTextOf(m.text) : m.text, 200);
it.deal = _mmShotDealSnap(m);
return it;
}
if (m.wcard) { it.kind = 'wcard'; const o = _mmShotVal(m.wcard, 4); if (o) it.wcard = o; else return null; return it; }
if (m.lyr) { it.kind = 'lyr'; const o = _mmShotVal(m.lyr, 4); if (o) it.lyr = o; else return null; return it; }
if (m.fav) { it.kind = 'fav'; const o = _mmShotVal(m.fav, 4); if (o) it.fav = o; else return null; return it; }
if (m.cal) { it.kind = 'cal'; const o = _mmShotVal(m.cal, 4); if (o) it.cal = o; else return null; return it; }
if (m.wishBack) { it.kind = 'wishBack'; const o = _mmShotVal(m.wishBack, 4); if (o) it.wishBack = o; else return null; return it; }
if (m.game) { it.kind = 'game'; const o = _mmShotVal(m.game, 4); if (o) it.game = o; else return null; return it; }
if (m.voice || m.tts) {
it.kind = 'voice'; it.text = _mmShotClip(typeof msgTextOf === 'function' ? msgTextOf(m.text) : m.text, 300);
if (typeof m.dur === 'number' && isFinite(m.dur)) it.dur = Math.round(m.dur);
if (m.tts) it.tts = 1;
return it;
}
if (m.video) {
it.kind = 'video'; it.text = _mmShotClip(typeof msgTextOf === 'function' ? msgTextOf(m.text) : m.text, 200);
if (typeof m.video === 'string' && m.video.length <= 500) it.video = m.video;
return it;
}
if (m.sticker || (typeof imageSrcOf === 'function' && imageSrcOf(m.text))) {
it.kind = 'sticker'; it.imgKind = m.imgKind === 'image' ? 'image' : 'sticker';
it.text = _mmShotClip(typeof msgTextOf === 'function' ? msgTextOf(m.text) : m.text, 200);
if (typeof m.sticker === 'string' && m.sticker && m.sticker.length <= 400 && m.sticker.indexOf('data:') !== 0) it.src = m.sticker;
return it;
}
const rawTx = typeof msgLiveText === 'function' ? msgLiveText(m) : (typeof m.text === 'string' ? m.text : (typeof msgTextOf === 'function' ? msgTextOf(m.text) : ''));
const tx = _mmShotClip(rawTx, 500);
if (Array.isArray(m.cardParts) && m.cardParts.length) it.parts = m.cardParts.slice(0, 24).map(p => _mmShotClip(p, 120)).filter(Boolean);
if (m.emojiBig) it.emojiBig = 1; else if (m.emojiOnly) it.emojiOnly = 1;
if (!tx && !(it.parts && it.parts.length)) {
const fb = (typeof _msgLineText === 'function') ? _mmShotClip(_msgLineText(m), 300) : '';
if (!fb) return null;
it.text = fb;
} else it.text = tx;
it.kind = 'text';
return it;
}
function _mmShotBubbleStyle(el) {
if (!el) return null;
try {
const cs = getComputedStyle(el);
const out = {};
if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent') out.bg = cs.backgroundColor;
if (cs.color) out.fg = cs.color;
if (cs.borderRadius) out.radius = cs.borderRadius;
if (cs.padding) out.pad = cs.padding;
if (cs.fontSize) out.fs = cs.fontSize;
if (cs.fontWeight) out.fw = cs.fontWeight;
if (cs.fontFamily) out.ff = cs.fontFamily;
if (cs.lineHeight) out.lh = cs.lineHeight;
if (cs.borderTopWidth && parseFloat(cs.borderTopWidth) > 0) out.bd = cs.borderTopWidth + ' ' + cs.borderTopStyle + ' ' + cs.borderTopColor;
return Object.keys(out).length ? out : null;
} catch (e) { return null; }
}
function _mmShotLookSnap(cid) {
const look = {};
try {
const list = document.querySelectorAll('#messageList .message');
let mineEl = null, peerEl = null;
const skip = ['sticker-message', 'voice-message', 'dv-card', 'dl-card', 'ask-card', 'taask-card', 'cjw-card', 'lc-card', 'favc-card', 'cal-card', 'wishb-card', 'cl-card', 'recalled'];
for (let i = list.length - 1; i >= 0; i--) {
const msg = list[i];
const b = msg.querySelector('.bubble-wrap > .bubble');
if (!b) continue;
let isCard = false;
skip.forEach(k => { if (b.classList.contains(k)) isCard = true; });
if (isCard) continue;
const isMine = msg.classList.contains('mine');
if (isMine && !mineEl) mineEl = b;
if (!isMine && !peerEl) peerEl = b;
if (mineEl && peerEl) break;
}
if (mineEl) look.me = _mmShotBubbleStyle(mineEl);
if (peerEl) look.ta = _mmShotBubbleStyle(peerEl);
const chip = document.getElementById('cjChip');
if (chip && !chip.hidden) {
const cs = getComputedStyle(chip);
const t = (chip.textContent || '').trim();
if (t && cs.display !== 'none' && cs.visibility !== 'hidden') look.status = t.slice(0, 40);
}
const ca = (data.chatAppearance && data.chatAppearance[cid]) || {};
if (typeof ca.chatBg === 'string' && ca.chatBg) {
if (ca.chatBg.length <= 20000) look.bg = ca.chatBg;
look.hasBg = 1;
}
if (typeof ca.bgVeil === 'number' && isFinite(ca.bgVeil)) look.bgVeil = ca.bgVeil;
const area = document.getElementById('messageList');
if (area) {
const cs = getComputedStyle(area);
if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') look.bgColor = cs.backgroundColor;
}
} catch (e) {}
return look;
}
function _mmShotIsContentMsg(m) {
if (!m || typeof m !== 'object') return false;
if (m.co) return true;
return m.from === 'me' || m.from === 'partner';
}
function _mmShotThumbOf(src) {
if (typeof src !== 'string' || !src) return Promise.resolve('');
if (/^data:image\//i.test(src)) {
if (src.length <= 60000) return Promise.resolve(src);
if (typeof msgThumbMake === 'function') {
try {
return Promise.resolve(msgThumbMake(src, 320)).then(t => (t && t.length <= 60000) ? t : '').catch(() => '');
} catch (e) { return Promise.resolve(''); }
}
return Promise.resolve('');
}
if (/^https?:\/\//i.test(src)) return Promise.resolve(src.length <= 500 ? src : '');
if (/^(img\/|assets\/)/i.test(src)) return Promise.resolve(src.slice(0, 500));
return Promise.resolve('');
}
function _mmShotEnrich(cid, shot) {
if (!shot || !Array.isArray(shot.msgs) || shot._enriched) return;
shot._enriched = 1;
const jobs = [];
const addJob = (src, set) => {
if (typeof src !== 'string' || !src) return;
jobs.push(_mmShotThumbOf(src).then(t => { if (t) set(t); }).catch(() => {}));
};
const applyAsk = (dst, srcAsk) => {
if (!dst || !srcAsk || typeof dst !== 'object' || typeof srcAsk !== 'object') return;
const oi = Array.isArray(srcAsk.optImgs) ? srcAsk.optImgs : null;
if (oi) {
const arr = Array.isArray(dst.optImgs) ? dst.optImgs.slice() : [];
let any = false;
for (let i = 0; i < oi.length && i < 30; i++) {
const src = oi[i];
if (typeof src !== 'string' || !src) continue;
arr[i] = arr[i] || '';
const idx = i;
addJob(src, t => { arr[idx] = t; any = true; });
any = true;
}
if (any) dst.optImgs = arr;
}
const im = Array.isArray(srcAsk.imgs) ? srcAsk.imgs : null;
if (im && im.length) {
const out = [];
im.slice(0, 6).forEach(src => {
if (typeof src !== 'string' || !src) return;
const idx = out.length;
out.push('');
addJob(src, t => { out[idx] = t; });
});
if (out.length) dst.imgs = out;
}
};
shot.msgs.forEach(it => {
if (!it || typeof it !== 'object') return;
const live = _mmShotLiveMsg(cid, it);
if (it.kind === 'sticker' || it.kind === 'image') {
const srcs = [];
if (live && typeof msgImgsOf === 'function') {
try {
(msgImgsOf(live) || []).forEach(x => {
if (x && x.src) srcs.push(x.src);
else if (x && x.tok && typeof imkTokGet === 'function') { const u = imkTokGet(x.tok); if (u) srcs.push(u); }
});
} catch (e) {}
}
if (!srcs.length && typeof it.src === 'string' && it.src) srcs.push(it.src);
if (!srcs.length) return;
if (srcs.length === 1) addJob(srcs[0], t => { it.img = t; });
else {
it.imgs = srcs.slice(0, 9).map(() => '');
srcs.slice(0, 9).forEach((src, i) => addJob(src, t => { it.imgs[i] = t; }));
}
} else if (it.kind === 'ask') {
const liveAsk = live && live.ask;
if (!liveAsk || !it.ask || typeof it.ask !== 'object') return;
applyAsk(it.ask, liveAsk);
if (it.ask.kind === 'batch' && Array.isArray(it.ask.items)) {
const liveItems = Array.isArray(liveAsk.items) ? liveAsk.items : [];
it.ask.items.forEach((itm, i) => applyAsk(itm, liveItems[i]));
}
} else if (it.kind === 'deal') {
const liveCards = live && live.deal && Array.isArray(live.deal.cards) ? live.deal.cards : [];
const snapCards = it.deal && Array.isArray(it.deal.cards) ? it.deal.cards : [];
snapCards.forEach((c, i) => {
const src = liveCards[i] && liveCards[i].img;
if (typeof src === 'string' && src) addJob(src, t => { c.img = t; });
});
} else if (it.kind === 'fav') {
const liveFav = live && live.fav;
if (!liveFav) return;
const face = (typeof favFaceOf === 'function') ? favFaceOf(liveFav) : ((liveFav.items && liveFav.items[0]) || liveFav);
const srcs = face && Array.isArray(face.imgs) ? face.imgs.filter(x => typeof x === 'string' && x).slice(0, 4) : [];
if (!srcs.length) return;
const dst = (it.fav && Array.isArray(it.fav.items) && it.fav.items[0]) ? it.fav.items[0] : it.fav;
if (!dst || typeof dst !== 'object') return;
dst.imgs = srcs.map(() => '');
srcs.forEach((src, i) => addJob(src, t => { dst.imgs[i] = t; }));
}
});
if (!jobs.length) return;
Promise.all(jobs).then(() => {
try { if (typeof save === 'function') save(); } catch (e) {}
try {
if (document.body && document.body.dataset.view === 'moments' && typeof renderMoments === 'function') {
_momentsKey = ''; renderMoments();
}
} catch (e) {}
}).catch(() => {});
}
function _mmShotCapture(cid, stream) {
const arr = Array.isArray(stream) ? stream : ((data.chats && data.chats[cid] && data.chats[cid].msgs) || []);
const idx = [];
let contentN = 0, sysN = 0;
for (let i = arr.length - 1; i >= 0 && contentN < MM_SHOT_MAX_MSGS; i--) {
const m = arr[i];
if (!m || typeof m !== 'object') continue;
if (_mmShotIsContentMsg(m)) {
if (!_mmShotSnapItem(cid, m)) continue;
idx.push(i); contentN++;
} else if (m.from === 'system') {
if (sysN >= MM_SHOT_MAX_SYS) continue;
if (!_mmShotSnapItem(cid, m)) continue;
idx.push(i); sysN++;
}
}
if (!contentN) {
idx.length = 0;
for (let i = arr.length - 1; i >= 0 && idx.length < MM_SHOT_MAX_MSGS; i--) {
const m = arr[i];
if (!m || m.from !== 'system' || _mmShotIsContentMsg(m)) continue;
if (!_mmShotSnapItem(cid, m)) continue;
idx.push(i);
}
}
idx.sort((a, b) => a - b);
const out = [];
for (let k = 0; k < idx.length; k++) {
const it = _mmShotSnapItem(cid, arr[idx[k]]);
if (it) out.push(it);
}
if (!out.length) return null;
return {
v: 2, cid: cid, at: Date.now(), date: new Date().toLocaleDateString('zh-CN'),
time: typeof time === 'function' ? time() : '', look: _mmShotLookSnap(cid), msgs: out
};
}
function _mmShotTodayCount(cid) {
const key = new Date().toLocaleDateString('zh-CN');
return (data.moments || []).filter(m => m && m.author === cid && m.date === key && m.shot && !m.test).length;
}
function _mmShotLastAt(cid) {
let last = 0;
(data.moments || []).forEach(m => { if (m && m.author === cid && m.shot && !m.test) { const t = _mmTs(m); if (t > last) last = t; } });
return last;
}
var MM_SHOT_CAP_GROUP = '截图配文';
function _mmShotCapSysPool(cid) {
const gs = (data.groups || []).filter(g => g && g.preset && String(g.name || '') === MM_SHOT_CAP_GROUP);
if (!gs.length || !gs.some(g => groupUsableFor(g, cid))) return [];
const arr = (typeof presetSayList === 'function') ? (presetSayList(MM_SHOT_CAP_GROUP) || []) : [];
return arr.map(t => String(t || '').trim()).filter(Boolean);
}
function _mmShotCapOwnPool(cid) {
const out = [];
const cat = (typeof SHOT_CAPTION_CATEGORY !== 'undefined') ? SHOT_CAPTION_CATEGORY : MM_SHOT_CAP_GROUP;
(data.groups || []).forEach(g => {
if (!g || g.preset || g.system) return;
if (String(g.category || '主字卡') !== cat) return;
if (!groupUsableFor(g, cid)) return;
(g.cards || []).forEach(c => {
if (cardIsOff(g, c)) return;
const t = cardText(c);
if (t && !voiceCardParts(t)) out.push(String(t).trim());
});
});
return out.filter(Boolean);
}
function _mmShotCapChatPool(cid) {
return momentPool(_mmPostCategories(cid), cid).map(t => String(t || '').trim()).filter(Boolean);
}
function composeShotCaption(cid) {
const s = _mmCfg(cid);
const pools = [];
if (s.shotCapSysOn !== false) pools.push(_mmShotCapSysPool(cid));
if (s.shotCapOwnOn === true) pools.push(_mmShotCapOwnPool(cid));
if (s.shotCapChatOn !== false) pools.push(_mmShotCapChatPool(cid));
const live = pools.filter(p => p && p.length);
let text = '';
if (live.length) {
const minN = Math.max(1, Math.floor(Number(s.shotCapMin) || 1));
const maxN = Math.max(minN, Math.min(9, Math.floor(Number(s.shotCapMax) || 3)));
const target = minN + Math.floor(Math.random() * (maxN - minN + 1));
const parts = [];
const order = live.map((p, i) => i);
for (let i = order.length - 1; i > 0; i--) {
const j = Math.floor(Math.random() * (i + 1));
const tmp = order[i]; order[i] = order[j]; order[j] = tmp;
}
for (let k = 0; k < order.length && parts.length < target; k++) {
const pool = live[order[k]];
const cand = pool.filter(t => t && parts.indexOf(t) < 0);
if (!cand.length) continue;
parts.push(cand[Math.floor(Math.random() * cand.length)]);
}
const all = [];
live.forEach(p => p.forEach(t => { if (t && all.indexOf(t) < 0) all.push(t); }));
while (parts.length < target) {
const cand = all.filter(t => parts.indexOf(t) < 0);
if (!cand.length) break;
parts.push(cand[Math.floor(Math.random() * cand.length)]);
}
if (parts.length) text = pyJoinCards(parts, _mmBh(cid));
}
if (Math.random() * 100 < (Number(s.useKaomojiProb) || 0)) { const k = momentPick(momentPool('颜文字', cid)); if (k) text += ' ' + k; }
if (Math.random() * 100 < (Number(s.useEmojiProb) || 0)) { const e = momentPick(momentPool('emoji', cid)); if (e) text += ' ' + e; }
return text;
}
function mmMaybeShotAfterSend(cid, msg, stream) {
if (!cid || !msg || msg.from !== 'me') return false;
if (typeof featOff === 'function' && featOff('moments')) return false;
const c = (data.contacts || []).find(x => x && x.id === cid && x.kind !== 'group');
if (!c) return false;
const txt = typeof msg.text === 'string' ? msg.text.trim() : '';
if (!txt) return false;
const s = _mmCfg(cid);
if (s.shotEnabled === false) return false;
const prob = Math.max(0, Math.min(100, Number(s.shotChatProb) || 0));
if (prob <= 0 || Math.random() * 100 >= prob) return false;
const dailyMax = Math.max(0, Math.floor(Number(s.shotDailyMax) || 0));
if (dailyMax > 0 && _mmShotTodayCount(cid) >= dailyMax) return false;
const cool = Math.max(0, Number(s.shotCooldownMin) || 0) * 60000;
if (cool > 0) { const last = _mmShotLastAt(cid); if (last && Date.now() - last < cool) return false; }
const shot = _mmShotCapture(cid, stream);
if (!shot) return false;
const caption = composeShotCaption(cid);
const delay = MM_SHOT_MIN_MS + Math.random() * (MM_SHOT_MAX_MS - MM_SHOT_MIN_MS);
_queueMomentReaction('shot', delay, null, null, caption, cid, { shot: shot });
_mmShotEnrich(cid, shot);
try { setTimeout(() => { try { flushMomentReactions(); } catch (e) {} }, delay + 120); } catch (e) {}
return true;
}
function composeComment(cid) {
const s = _mmCfg(cid);
const base = momentPool(_mmPostCategories(cid), cid);
let text = '';
if (base.length) {
const multi = Math.random() * 100 < (Number(s.multiCardProbability) || 60);
const n = multi ? Math.max(1, Math.floor(momentRand(1, Math.max(2, Number(s.maxCardsInComment) || 4) + 1))) : 1;
const parts = [];
for (let i = 0; i < n; i++) parts.push(base[Math.floor(Math.random() * base.length)]);
text = pyJoinCards(parts, _mmBh(cid));
}
if (!text) text = momentPick(presetSayList('评论的话'));
const c = { text };
const ps = partnerStickers(cid);
if (Math.random() * 100 < (Number(s.useStickerInComment) || 0) && ps.length) c.sticker = momentPick(ps);
if (!c.sticker && Math.random() * 100 < (Number(s.useImageInComment) || 0)) {
const pis = partnerImages(cid);
if (pis.length) c.sticker = momentPick(pis);
}
if (Math.random() * 100 < (Number(s.useKaomojiInComment) || 0)) {
const km = momentPick(momentPool('颜文字', cid)); if (km) c.text += ' ' + km;
}
if (Math.random() * 100 < (Number(s.useEmojiInComment) || 0)) {
const em = momentPick(momentPool('emoji', cid)); if (em) c.text += ' ' + em;
}
return c;
}
function todayCountMoments(cid) {
const key = new Date().toLocaleDateString('zh-CN');
return (data.moments || []).filter(m => m.author === cid && m.date === key && !m.shot && !m.test).length;
}
function nextMomentTimestamp(cid) {
const s = _mmCfg(cid);
const minW = Math.max(1, Number(s.minPublishIntervalMin) || 90);
const maxW = Math.max(minW, Number(s.maxPublishIntervalMin) || 480);
return Date.now() + momentRand(minW, maxW) * 60000;
}
function _mmTomorrowAt() {
const next = new Date();
next.setDate(next.getDate() + 1);
next.setHours(8 + Math.floor(Math.random() * 4), Math.floor(Math.random() * 60), 0, 0);
return next.getTime();
}
function addMoment(author, content) {
if (!Array.isArray(data.moments)) data.moments = [];
const now = Date.now();
const m = {
id: nextId(),
author,
text: content.text || '',
imgs: (content.imgs || []).filter(v => typeof v === 'string' && v).slice(0, MM_MAX_IMGS),
video: typeof content.video === 'string' && content.video ? content.video : '',
vposter: typeof content.vposter === 'string' && content.vposter ? content.vposter : '',
vdur: Number(content.vdur) || 0,
ts: now,
time: time(),
date: new Date(now).toLocaleDateString('zh-CN'),
likes: [],
comments: []
};
if (m.video) m.imgs = [];
if (content && content.shot && typeof content.shot === 'object' && Array.isArray(content.shot.msgs) && content.shot.msgs.length) m.shot = content.shot;
if (content && content.test === true) m.test = true;
data.moments.push(m);
_mmThumbLate(m);
if (m.author === 'me') {
const at = mainChatId();
const p = Number(_mmCfg(at).taCollectProb) || 0;
if (p > 0 && typeof maybeCollectByTa === 'function') maybeCollectByTa({ kind: 'feed', text: m.text || '', imgs: m.imgs.slice(), fby: 'me' }, p, at);
}
if (m.author !== 'me' && typeof avlibFeed === 'function' && typeof AV_HEAT_MOMENT !== 'undefined') avlibFeed(m.author, AV_HEAT_MOMENT, 'moment');
return m;
}
function maybeMomentTick() {
if (typeof featOff === 'function' && featOff('moments')) return;
if (!isSchedulerLeader()) return;
flushMomentReactions();
if (!data._nextMomentAtBy || typeof data._nextMomentAtBy !== 'object') data._nextMomentAtBy = {};
const people = _mmPeople();
const now = Date.now();
let touched = false;
for (const c of people) {
const cid = c.id;
const s = _mmCfg(cid);
if (typeof data._nextMomentAtBy[cid] !== 'number') { data._nextMomentAtBy[cid] = now + momentRand(120, 600) * 1000; touched = true; continue; }
const at = data._nextMomentAtBy[cid];
if (now < at) continue;
if (now - at > _SCHED_GRACE_MS) {
const fresh = (now - at) < 24 * 3600 * 1000 && !nightOn(at);
data._nextMomentAtBy[cid] = fresh ? now + momentRand(15, 70) * 1000 : nextMomentTimestamp(cid);
touched = true; continue;
}
data._nextMomentAtBy[cid] = now + 10 * 60000;
touched = true;
if (s.postEnabled === false) { data._nextMomentAtBy[cid] = nextMomentTimestamp(cid); continue; }
if (typeof nightOn === 'function' && nightOn()) { data._nextMomentAtBy[cid] = nextMomentTimestamp(cid); continue; }
const daily = Math.max(0, Number(s.dailyMaxMoments) || 0);
if (daily > todayCountMoments(cid) && Math.random() * 100 < Math.max(0, Number(s.publishProbability) || 0)) {
const content = composeMomentText(cid);
if (content) {
const m = addMoment(cid, content);
_mmMomentPointer(cid, m);
try { renderMoments(); } catch (e) {}
try { notifyMomentActivity('post', Object.assign({ momentId: m.id }, content), cid); } catch (e) {}
}
}
if (daily <= todayCountMoments(cid)) {
data._nextMomentAtBy[cid] = _mmTomorrowAt();
} else {
data._nextMomentAtBy[cid] = nextMomentTimestamp(cid);
const cooldown = Math.max(0, Number(s.publishCooldownMin) || 0) * 60000;
if (data._nextMomentAtBy[cid] - Date.now() < cooldown) data._nextMomentAtBy[cid] = Date.now() + cooldown;
}
}
if (touched) save();
}
var _momentOn = false;
function startMomentsScheduler() {
if (_momentOn) return;
_momentOn = true;
maybeMomentTick();
hb30Add(maybeMomentTick);
}
function pauseMomentsScheduler() {
_momentOn = false;
hb30Del(maybeMomentTick);
}
function resumeMomentsScheduler() {
maybeMomentTick();
startMomentsScheduler();
}
(function _mmSchReconcile() {
const go = () => { if (window.__mmSchPaused) pauseMomentsScheduler(); else startMomentsScheduler(); };
if (typeof data !== 'undefined' && data) { go(); return; }
document.addEventListener('ordinal-data-ready', go, { once: true });
})();
var _momentPopupTimer = null;
var _momentPopupMomentId = '';
var _momentPopupNoticeId = '';
function addMomentNotice(kind, by, momentId) {
if (!Array.isArray(data.momentNotices)) data.momentNotices = [];
const rec = { id: nextId(), kind, by: by || 'partner', at: Date.now(), momentId: momentId || null, seen: false };
data.momentNotices.push(rec);
while (data.momentNotices.length > MM_NOTICE_MAX) data.momentNotices.shift();
save();
return rec;
}
function momentNoticesUnread() { return (data.momentNotices || []).filter(n => n && !n.seen).length; }
function momentsUnreadTotal() { return momentNoticesUnread(); }
function markNoticesSeen() {
let changed = false;
(data.momentNotices || []).forEach(n => { if (n && !n.seen) { n.seen = true; changed = true; } });
if (changed) { save(); renderMomentNotices(); }
}
var _MOMENT_NOTIFY_MAP = { post: '发了一条新朋友圈', like: '赞了你的朋友圈', comment: '评论了你的朋友圈', reply: '回复了你的评论', returnlike: '回赞了你', commentlike: '赞了你的评论', resticker: '在配图上贴了一张贴纸', sticker: '在配图上贴了一张贴纸' };
function _momentNoticeText(n) {
const who = momentName(n.by);
const act = _MOMENT_NOTIFY_MAP[n.kind] || '有了新动静';
const m = n.momentId != null ? _findMoment(n.momentId) : null;
const say = m ? String(m.text || '').slice(0, 30) : '';
return who + ' ' + act + (say ? '：' + say : '');
}
function _findMoment(id) { return (data.moments || []).find(m => String(m.id) === String(id)); }
function notifyMomentActivity(type, content, cid) {
const by = cid || mainChatId();
updateHomeIndex();
const s = _mmCfg(by);
const notice = addMomentNotice(type, by, content && content.momentId ? content.momentId : null);
if (s.momentPopup !== false && typeof bgNotifyCheck === 'function') {
const act = _MOMENT_NOTIFY_MAP[type] || '有了新动静';
const say = content && content.text ? screenSafeText(String(content.text)) : '';
bgNotifyCheck(momentName(by) + act + (say ? '：' + say.slice(0, 40) : ''), Date.now(), {
name: momentName(by), kind: 'feed', cid: by, src: 'moment',
momentId: content && content.momentId ? String(content.momentId) : ''
});
}
if (s.momentPopup === false) return;
if (typeof deskPopSrcOn === 'function' && !deskPopSrcOn('moment')) return;
const popup = $('#momentPopup');
if (!popup) return;
_momentPopupMomentId = content && content.momentId ? String(content.momentId) : '';
_momentPopupNoticeId = notice && notice.id ? String(notice.id) : '';
const avatar = $('#momentPopupAvatar');
if (avatar) {
const src = momentAvatar(by);
avatar.innerHTML = src ? '<img src="' + escapeHTML(src) + '" alt="">' : avatarHTML(src, momentName(by));
}
const name = $('#momentPopupName'); if (name) name.textContent = momentName(by);
const act = $('#momentPopupAction'); if (act) act.textContent = _MOMENT_NOTIFY_MAP[type] || '';
const preview = $('#momentPopupPreview');
const txt = content && content.text ? content.text : '';
if (preview) {
if (txt) { preview.hidden = false; preview.textContent = txt; }
else { preview.hidden = true; preview.textContent = ''; }
}
popup.hidden = false;
popup.classList.remove('moment-popup-hide');
clearTimeout(_momentPopupTimer);
_momentPopupTimer = setTimeout(() => { popup.classList.add('moment-popup-hide'); }, 4000);
if (document.body.dataset.view === 'moments') renderMomentNotices();
}
function hideMomentPopup() {
clearTimeout(_momentPopupTimer);
const popup = $('#momentPopup'); if (popup) { popup.classList.add('moment-popup-hide'); }
}
function _momentPopupJump() {
const mid = _momentPopupMomentId;
const nid = _momentPopupNoticeId;
_momentPopupMomentId = '';
_momentPopupNoticeId = '';
hideMomentPopup();
if (nid) {
const n = (data.momentNotices || []).find(x => x && String(x.id) === String(nid));
if (n && !n.seen) { n.seen = true; save(); }
}
if (typeof updateHomeIndex === 'function') { try { updateHomeIndex(); } catch (e0) {} }
try { showView('moments'); } catch (e1) {}
const go = () => {
try { if (mid && typeof openMomentById === 'function') openMomentById(mid); } catch (e2) {}
try { if (typeof renderMomentNotices === 'function') renderMomentNotices(); } catch (e3) {}
};
if (mid && typeof ensureChunk === 'function') {
try {
const p = ensureChunk('moments');
if (p && typeof p.then === 'function') { p.then(go, go); return; }
} catch (e4) {}
}
go();
}
function _mmToggleLike(momentId, who) {
const m = _findMoment(momentId);
if (!m) return false;
if (!Array.isArray(m.likes)) m.likes = [];
const had = m.likes.indexOf(who) >= 0;
m.likes = had ? m.likes.filter(a => a !== who) : m.likes.concat([who]);
save();
return !had;
}
function addLike(momentId, author) { if (_mmToggleLike(momentId, author)) renderMoments(); }
function _mmToggleCommentLike(momentId, commentId, who) {
const m = _findMoment(momentId);
if (!m) return false;
const c = (m.comments || []).find(x => String(x.id) === String(commentId));
if (!c) return false;
if (!Array.isArray(c.likes)) c.likes = [];
const had = c.likes.indexOf(who) >= 0;
c.likes = had ? c.likes.filter(a => a !== who) : c.likes.concat([who]);
save();
return !had;
}
function addComment(momentId, author, content, replyTo) {
const m = _findMoment(momentId);
if (!m) return null;
if (!Array.isArray(m.comments)) m.comments = [];
const c = { id: nextId(), author, text: content.text || '', sticker: content.sticker || '', ts: Date.now(), time: time(), replyTo: replyTo || null };
m.comments.push(c);
save();
renderMoments();
return c;
}
function _queueMomentReaction(kind, delayMs, momentId, commentId, text, author, extra) {
if (!Array.isArray(data._momentReactions)) data._momentReactions = [];
const item = { at: Date.now() + Math.max(0, delayMs), kind, momentId, commentId: commentId || null, text: typeof text === 'string' ? text : undefined, author: author || 'partner' };
if (extra && typeof extra === 'object') Object.keys(extra).forEach(k => { if (item[k] === undefined) item[k] = extra[k]; });
data._momentReactions.push(item);
if (data._momentReactions.length > 50) data._momentReactions.splice(0, data._momentReactions.length - 50);
save();
}
function flushMomentReactions() {
const q = data._momentReactions;
if (!Array.isArray(q) || !q.length) return;
const now = Date.now();
const due = q.filter(x => x && typeof x.at === 'number' && x.at <= now);
if (!due.length) return;
data._momentReactions = q.filter(x => !(x && typeof x.at === 'number' && x.at <= now));
for (const item of due) {
const who = item.author || 'partner';
if (item.kind === 'like') {
if (!_findMoment(item.momentId)) continue;
_mmToggleLike(item.momentId, who);
notifyMomentActivity('like', { momentId: item.momentId }, who);
} else if (item.kind === 'comment') {
if (!_findMoment(item.momentId)) continue;
const c = composeComment(who);
if (c.text || c.sticker) {
c.momentId = item.momentId;
addComment(item.momentId, who, c);
notifyMomentActivity('comment', c, who);
}
} else if (item.kind === 'reply') {
const m = _findMoment(item.momentId);
const cmt = m && (m.comments || []).some(c => String(c.id) === String(item.commentId));
if (!m || !cmt) continue;
const c = composeComment(who);
if (c.text || c.sticker) {
c.momentId = item.momentId;
addComment(item.momentId, who, c, item.commentId);
notifyMomentActivity('reply', c, who);
}
} else if (item.kind === 'returnlike') {
const mine = (data.moments || []).filter(mm => mm.author === 'me').reverse().find(mm => !(mm.likes || []).includes(who));
if (mine) {
_mmToggleLike(mine.id, who);
notifyMomentActivity('returnlike', { momentId: mine.id }, who);
}
} else if (item.kind === 'commentlike') {
const m = _findMoment(item.momentId);
const myC = m && (m.comments || []).filter(c => c.author === 'me' && !(Array.isArray(c.likes) && c.likes.includes(who)));
if (myC && myC.length) {
_mmToggleCommentLike(m.id, myC[myC.length - 1].id, who);
notifyMomentActivity('commentlike', { momentId: m.id, commentId: myC[myC.length - 1].id }, who);
} else {
const mine = (data.moments || []).filter(mm => mm.author === 'me').reverse().find(mm => !(mm.likes || []).includes(who));
if (mine) { _mmToggleLike(mine.id, who); notifyMomentActivity('returnlike', { momentId: mine.id }, who); }
}
} else if (item.kind === 'resticker' || item.kind === 'sticker') {
const m = _findMoment(item.momentId);
if (!m) continue;
if (!Array.isArray(m.stickers)) m.stickers = [];
const p = _mmTaStickerPick(who);
if (!p) continue;
const dress = Math.random() < 0.5;
const sv = dress ? Math.round((0.7 + Math.random() * 0.8) * 100) / 100 : 1;
const rv = dress ? Math.round((Math.random() * 44 - 22) * 10) / 10 : 0;
m.stickers.push({ src: p.src, emoji: p.emoji, x: 4 + Math.random() * 92, y: 6 + Math.random() * 88, s: sv, r: rv, by: who });
notifyMomentActivity(item.kind, { momentId: m.id }, who);
} else if (item.kind === 'shot') {
const c = (data.contacts || []).find(x => x && x.id === who && x.kind !== 'group');
if (!c || !item.shot || !Array.isArray(item.shot.msgs) || !item.shot.msgs.length) continue;
const content = { text: item.text || '', imgs: [], shot: item.shot };
const m = addMoment(who, content);
_mmMomentPointer(who, m);
try { notifyMomentActivity('post', Object.assign({ momentId: m.id }, content), who); } catch (e) {}
} else if (item.kind === 'selfnote') {
if (!_findMoment(item.momentId)) continue;
if (item.text) addComment(item.momentId, who, { text: item.text });
}
}
save();
if (document.body.dataset.view === 'moments') renderMoments();
}
function schedulePartnerReactions(momentId) {
_mmPeople().forEach(c => {
const s = _mmCfg(c.id);
const likeProb = Math.max(0, Math.min(100, Number(s.likeProbability) || 0));
if (Math.random() * 100 < likeProb) {
const d = momentRand(Math.max(1, Number(s.likeMinSec) || 2), Math.max(1, Number(s.likeMaxSec) || 120)) * 1000;
_queueMomentReaction('like', d, momentId, null, undefined, c.id);
}
const cmtProb = Math.max(0, Math.min(100, Number(s.taCommentOnMyPostProbability) || 0));
if (Math.random() * 100 < cmtProb) {
const d = momentRand(Math.max(1, Number(s.commentMinSec) || 2), Math.max(1, Number(s.commentMaxSec) || 120)) * 1000;
_queueMomentReaction('comment', d, momentId, null, undefined, c.id);
}
const stkProb = Math.max(0, Math.min(100, Number(s.taStickerProbability) || 0));
if (stkProb > 0 && Math.random() * 100 < stkProb && _mmStickerable(_findMoment(momentId))) {
const d = momentRand(Math.max(1, Number(s.taStickerMinSec) || 2), Math.max(1, Number(s.taStickerMaxSec) || 120)) * 1000;
_queueMomentReaction('sticker', d, momentId, null, undefined, c.id);
}
});
}
function scheduleCommentResponse(momentId) {
const m = _findMoment(momentId);
const who = m && m.author;
if (!who || who === 'me') return;
_mmQueueOne('comment', who, momentId, null, 'commentProbability', 'commentMinSec', 'commentMaxSec');
}
function scheduleReplyResponse(momentId, myReplyId, replyToCommentId) {
const m = _findMoment(momentId);
const target = m && (m.comments || []).find(c => String(c.id) === String(replyToCommentId));
const who = target && target.author;
if (!who || who === 'me') return;
_mmQueueOne('reply', who, momentId, myReplyId, 'replyProbability', 'replyMinSec', 'replyMaxSec');
}
function _mmQueueOne(kind, cid, momentId, commentId, probKey, minKey, maxKey) {
const s = _mmCfg(cid);
const prob = Math.max(0, Math.min(100, Number(s[probKey]) || 0));
if (Math.random() * 100 >= prob) return;
const d = momentRand(Math.max(1, Number(s[minKey]) || 2), Math.max(1, Number(s[maxKey]) || 120)) * 1000;
_queueMomentReaction(kind, d, momentId, commentId, undefined, cid);
}
function scheduleReturnLike(cid) {
const s = _mmCfg(cid);
const prob = Math.max(0, Math.min(100, Number(s.returnLikeProbability) || 0));
if (Math.random() * 100 < prob) {
const d = momentRand(Math.max(1, Number(s.likeMinSec) || 2), Math.max(1, Number(s.likeMaxSec) || 120)) * 1000;
_queueMomentReaction('returnlike', d, null, null, undefined, cid);
}
}
function scheduleCommentReturnLike(momentId, commentAuthor) {
const s = _mmCfg(commentAuthor);
const prob = Math.max(0, Math.min(100, Number(s.returnLikeProbability) || 0));
if (Math.random() * 100 < prob) {
const d = momentRand(Math.max(1, Number(s.likeMinSec) || 2), Math.max(1, Number(s.likeMaxSec) || 120)) * 1000;
_queueMomentReaction('commentlike', d, momentId, null, undefined, commentAuthor);
}
}
function scheduleStickerReply(momentId) {
const m = _findMoment(momentId);
const who = m && m.author;
if (!who || who === 'me') return;
_mmQueueOne('resticker', who, momentId, null, 'stickerReplyProbability', 'stickerReplyMinSec', 'stickerReplyMaxSec');
}
function scheduleTaSticker(momentId) {
const m = _findMoment(momentId);
if (!m || m.author !== 'me') return;
if (!_mmStickerable(m)) return;
_mmPeople().forEach(c => {
const s = _mmCfg(c.id);
const prob = Math.max(0, Math.min(100, Number(s.taStickerProbability) || 0));
if (Math.random() * 100 >= prob) return;
const d = momentRand(Math.max(1, Number(s.taStickerMinSec) || 2), Math.max(1, Number(s.taStickerMaxSec) || 120)) * 1000;
_queueMomentReaction('sticker', d, momentId, null, undefined, c.id);
});
}
function _mmStickerable(m) {
return !!(m && (_mmImgsOf(m).length || (typeof m.video === 'string' && m.video)));
}
function _mmTaStickerImgs(who) {
const out = partnerStickers(who).slice();
(data.stickerGroups || []).forEach(g => {
if (!g || g.off) return;
(g.imgs || []).forEach(s => { if (typeof s === 'string' && s) out.push(s); });
});
(data.stickerRecent || []).forEach(s => { if (typeof s === 'string' && s) out.push(s); });
return out;
}
function _mmTaStickerEmojis(who) {
const out = momentPool('emoji', who).slice();
((data.myText && data.myText.emoji) || []).forEach(g => {
((g && g.items) || []).forEach(t => { if (typeof t === 'string' && t) out.push(t); });
});
return out;
}
function _mmTaStickerPick(who) {
const imgs = _mmTaStickerImgs(who);
if (imgs.length) return { src: momentPick(imgs), emoji: '' };
const ems = _mmTaStickerEmojis(who);
if (ems.length) return { src: '', emoji: momentPick(ems) };
return null;
}
function _mmImgLayout() { return ['grid', 'two', 'full'].includes(data.momentsImgLayout) ? data.momentsImgLayout : 'grid'; }
function _mmImgFit() { return data.momentsImgFit === 'contain' ? 'contain' : 'cover'; }
function _mmImgApply() {
try {
document.body.dataset.mmImgLayout = _mmImgLayout();
document.body.dataset.mmImgFit = _mmImgFit();
} catch (e) {}
}
function _mmImgEcho() {
const lay = _mmImgLayout(), fit = _mmImgFit();
document.querySelectorAll('#mmSetSheet [data-mm-img-layout]').forEach(b => {
const on = b.dataset.mmImgLayout === lay;
b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
});
document.querySelectorAll('#mmSetSheet [data-mm-img-fit]').forEach(b => {
const on = b.dataset.mmImgFit === fit;
b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
});
}
function _mmCoverFit() { return data.momentsCoverFit === 'cover' ? 'cover' : 'contain'; }
function _mmCoverPos() { const n = Number(data.momentsCoverPosY); return isFinite(n) ? Math.max(0, Math.min(100, n)) : 50; }
function _mmCoverPaint(cover) {
const el = cover || $('#momentsCover'); if (!el) return;
const fit = _mmCoverFit();
el.dataset.coverFit = fit;
el.style.backgroundPosition = fit === 'cover' ? ('center ' + _mmCoverPos() + '%') : 'center';
}
function _mmCoverEcho() {
const fit = _mmCoverFit();
document.querySelectorAll('#mmSetSheet [data-mm-fit]').forEach(b => {
const on = b.dataset.mmFit === fit;
b.classList.toggle('on', on);
b.setAttribute('aria-pressed', on ? 'true' : 'false');
});
const row = $('#mmCoverPosRow'); if (row) row.hidden = fit !== 'cover';
const pos = $('#mmCoverPos'); if (pos) pos.value = String(_mmCoverPos());
const val = $('#mmCoverPosVal'); if (val) val.textContent = _mmCoverPos() + '%';
}
function renderMomentsCover() {
const cover = $('#momentsCover'); if (!cover) return;
const w = _mmViewWall();
const has = !!w.cover;
cover.hidden = false;
cover.classList.toggle('mm-cover-default', !has);
cover.style.backgroundImage = has ? `url("${escapeHTML(w.cover)}")` : '';
_mmCoverPaint(cover);
const hint = $('#mcHint'); if (hint) hint.hidden = has;
const av = $('#mcAvatarImg');
if (av) {
const src = w.avatar;
av.innerHTML = src ? `<img src="${escapeHTML(src)}" alt="头像">` : avatarHTML('', w.name);
}
const nm = $('#mcName'); if (nm) nm.textContent = w.name;
const bk = $('#mcBackBtn'); if (bk) bk.hidden = _mmFilter === 'all';
}
function _bindMomentsCoverUI() {
const _mmCoverHost = document.getElementById('momentsView');
if (!_mmCoverHost) return;
if (_mmCoverHost.dataset.mmCoverBound === '1') return;
_mmCoverHost.dataset.mmCoverBound = '1';
let _mmPickWho = null;
const armPick = (input, who) => { if (input) { _mmPickWho = who; input.click(); } };
const bindPick = (input, maxEdge, key) => {
if (!input) return;
input.addEventListener('change', async e => {
const f = e.target.files && e.target.files[0];
e.target.value = '';
if (!f) return;
const d = await fileData(f, maxEdge);
if (!d) return;
_mmWallSet(_mmPickWho || _mmScopeWho(), key === 'cover' ? { cover: d } : { avatar: d });
_mmPickWho = null;
await save();
_mmFaceRepaint();
renderMomentsSettings();
});
};
const scopeWho = () => _mmScopeWho();
bindPick($('#momentsCoverInput'), (typeof _bgUploadEdge === 'function' ? _bgUploadEdge() : 1440), 'cover');
bindPick($('#momentsAvatarInput'), 400, 'avatar');
const on = (sel, fn) => { const el = $(sel); if (el) el.addEventListener('click', fn); };
on('#mcSetCover', () => armPick($('#momentsCoverInput'), scopeWho()));
on('#mcSetAvatar', () => armPick($('#momentsAvatarInput'), scopeWho()));
on('#mcClearCover', () => { _mmWallSet(scopeWho(), { cover: '' }); _mmFaceRepaint(); renderMomentsSettings(); });
on('#mcClearAvatar', () => { _mmWallSet(scopeWho(), { avatar: '' }); _mmFaceRepaint(); renderMomentsSettings(); });
on('#mcAvatarBtn', () => armPick($('#momentsAvatarInput'), _mmViewWho()));
on('#mcBackBtn', () => { _mmFilter = 'all'; _momentsKey = ''; renderMoments(); });
const cov = $('#momentsCover');
if (cov) cov.addEventListener('click', e => {
if (e.target.closest('#mcAvatarBtn') || e.target.closest('#mcBackBtn')) return;
armPick($('#momentsCoverInput'), _mmViewWho());
});
const sheet = $('#mmSetSheet');
if (sheet) sheet.addEventListener('click', e => {
const b = e.target.closest('[data-mm-fit]');
if (!b) return;
data.momentsCoverFit = b.dataset.mmFit === 'cover' ? 'cover' : 'contain';
save();
renderMomentsCover();
_mmCoverEcho();
});
const posIn = $('#mmCoverPos');
if (posIn) {
posIn.addEventListener('input', () => {
const n = Number(posIn.value);
data.momentsCoverPosY = isFinite(n) ? Math.max(0, Math.min(100, Math.round(n))) : 50;
const val = $('#mmCoverPosVal'); if (val) val.textContent = data.momentsCoverPosY + '%';
renderMomentsCover();
});
posIn.addEventListener('change', () => { save(); _mmCoverEcho(); });
}
if (cov) {
let drag = null, swallowClick = 0, dragRaf = 0, dragPos = 50;
cov.addEventListener('touchstart', e => {
if (_mmCoverFit() !== 'cover') { drag = null; return; }
const t = e.touches[0];
drag = { x: t.clientX, y: t.clientY, p: _mmCoverPos(), t0: Date.now(), on: false, h: 0 };
}, { passive: true });
cov.addEventListener('touchmove', e => {
if (!drag) return;
const t = e.touches[0];
const dy = t.clientY - drag.y, dx = t.clientX - drag.x;
if (!drag.on) {
if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) { drag = null; return; }
if (Math.abs(dy) < 8 || Date.now() - drag.t0 < 450) return;
drag.on = true;
drag.h = cov.getBoundingClientRect().height || 1;
showToast('上下拖动，挑封面露出的位置');
}
if (e.cancelable) e.preventDefault();
dragPos = Math.max(0, Math.min(100, Math.round(drag.p - dy / drag.h * 100)));
if (dragRaf) return;
dragRaf = requestAnimationFrame(() => {
dragRaf = 0;
data.momentsCoverPosY = dragPos;
_mmCoverPaint(cov);
const val = $('#mmCoverPosVal'); if (val) val.textContent = dragPos + '%';
});
}, { passive: false });
const stopDrag = () => {
if (drag && drag.on) {
if (dragRaf) { cancelAnimationFrame(dragRaf); dragRaf = 0; }
data.momentsCoverPosY = dragPos;
save(); _mmCoverEcho(); swallowClick = Date.now() + 400;
}
drag = null;
};
cov.addEventListener('touchend', stopDrag, { passive: true });
cov.addEventListener('touchcancel', stopDrag, { passive: true });
cov.addEventListener('click', e => {
if (Date.now() < swallowClick) { e.preventDefault(); e.stopPropagation(); }
}, true);
}
}
_bindMomentsCoverUI();
var _momentsKey = '';
function _mmShotFmt(t) {
const s = screenSafeText(String(t == null ? '' : t));
return (typeof kaomojiHTML === 'function') ? kaomojiHTML(s) : escapeHTML(s);
}
function _mmShotStyleAttr(st) {
if (!st || typeof st !== 'object') return '';
const P = [];
if (st.bg) P.push('background:' + st.bg);
if (st.fg) P.push('color:' + st.fg);
if (st.radius) P.push('border-radius:' + st.radius);
if (st.pad) P.push('padding:' + st.pad);
if (st.fs) P.push('font-size:' + st.fs);
if (st.fw) P.push('font-weight:' + st.fw);
if (st.ff) P.push('font-family:' + st.ff);
if (st.lh) P.push('line-height:' + st.lh);
if (st.bd) P.push('border:' + st.bd);
return P.length ? (' style="' + escapeHTML(P.join(';')) + '"') : '';
}
function _mmShotClock(ts) {
const d = new Date(Number(ts) || 0);
if (!isFinite(d.getTime())) return '';
const p2 = n => (n < 10 ? '0' : '') + n;
return p2(d.getHours()) + ':' + p2(d.getMinutes());
}
function _mmShotQuoteHtml(it) {
if (!it || !it.quote) return '';
return `<div class="reply-quote"><span class="reply-lead">引用：</span>${escapeHTML(screenSafeText(String(it.quote)))}</div>`;
}
function _mmShotLiveMsg(cid, it) {
if (!it || !it.mid) return null;
const arr = (data.chats && data.chats[cid] && data.chats[cid].msgs) || [];
for (let i = arr.length - 1; i >= 0; i--) if (arr[i] && String(arr[i].id) === String(it.mid)) return arr[i];
return null;
}
function _mmShotImgList(cid, it) {
const out = [];
if (it && Array.isArray(it.imgs)) {
it.imgs.forEach(s => { if (typeof s === 'string' && s) out.push(s); });
}
if (!out.length && it && typeof it.img === 'string' && it.img) out.push(it.img);
const live = _mmShotLiveMsg(cid, it);
if (!out.length && live && typeof msgImgsOf === 'function') {
try {
(msgImgsOf(live) || []).forEach(x => { if (x && x.src) out.push(x.src); });
} catch (e) {}
}
if (!out.length && it && typeof it.src === 'string' && it.src) out.push(it.src);
return out;
}
function _mmShotDvCardHtml(it, fromMe, ctx) {
const d = it.dv || {};
const rows = Array.isArray(d.rows) ? d.rows : [];
const title = fromMe ? ((ctx.meName || '我') + ' 抽的牌') : '占卜';
const sub = d.sub || ('占卜 · ' + rows.length + '张');
const thumbs = rows.map(r => `<img src="${escapeHTML(String(r.art || ''))}" alt="${escapeHTML(String(r.cn || '牌'))}" loading="lazy" decoding="async"${r.rev ? ' class="rev"' : ''}${r.deck === 'tarot' ? ' data-deck="tarot"' : ''}>`).join('');
const names = rows.map(r => '<span class="dv-nm">' + escapeHTML(String(r.cn || '') + (r.rev ? '逆' : '')) + '</span>').join(' · ')
+ (d.tone ? '<span class="dv-tone-keep">定调 · ' + escapeHTML(d.tone) + '</span>' : '');
const says = Array.isArray(d.says) ? d.says : [];
const nCards = rows.length || 1;
const cw = Math.max(168, nCards * 48 + (nCards - 1) * 6 + 32);
return '<div class="bubble dv-card" style="--dv-cw:' + cw + 'px">'
+ '<div class="dv-card-hd"><b>' + escapeHTML(title) + '</b><span>' + escapeHTML(sub) + '</span></div>'
+ (d.q ? '<div class="dv-card-q">' + escapeHTML(String(d.q)) + '</div>' : '')
+ (d.rtags ? '<div class="dv-card-rts">' + escapeHTML(String(d.rtags)) + '</div>' : '')
+ (thumbs ? '<div class="dv-card-thumbs">' + thumbs + '</div>' : '')
+ (names ? '<div class="dv-card-names">' + names + '</div>' : '')
+ (says.length ? '<div class="dv-card-say">' + says.map(x => '<p>' + escapeHTML(String(x)) + '</p>').join('') + '</div>' : '')
+ '<div class="dv-card-btn">查看完整解析</div></div>';
}
function _mmShotDealCardHtml(it, fromMe) {
const d = it.deal || {};
const cards = Array.isArray(d.cards) ? d.cards : [];
const hand = cards.map(c => c && c.img
? '<div class="dl-mini dl-mini-img"><img class="dl-img" src="' + escapeHTML(String(c.img)) + '" alt="' + escapeHTML(String(c.cat || '图片')) + '"></div>'
: '<div class="dl-mini"><p class="dl-mtx">' + escapeHTML(screenSafeText(String((c && c.text) || ''))) + '</p></div>').join('');
const says = Array.isArray(d.says) ? d.says : [];
let title = d.title || (fromMe ? 'TA抽到的牌' : '你抽到的牌');
if (title === '你抽到的牌') title = 'TA抽到的牌';
else if (title === 'TA抽到的牌') title = '你抽到的牌';
return '<div class="bubble dl-card' + (d.multi ? ' is-multi' : '') + '">'
+ '<div class="dl-hd"><b>' + escapeHTML(String(title)) + '</b><span>' + escapeHTML(String(d.hd || '')) + '</span></div>'
+ '<div class="dl-hand' + (d.multi ? ' is-strip' : '') + '">' + hand + '</div>'
+ (says.length ? '<div class="dl-says">' + says.map(t => '<p class="dl-say"><i>你</i>' + escapeHTML(screenSafeText(String(t))) + '</p>').join('') + '</div>' : '')
+ '<button type="button" class="dl-all" tabindex="-1">全部纸牌</button></div>';
}
function _mmShotWcardHtml(it) {
const d = it.wcard || {};
const ta = Array.isArray(d.ta) ? d.ta : [];
const you = Array.isArray(d.you) ? d.you : [];
if (!ta.length && !you.length) return '';
const row = r => '<div class="cjw-row"><span class="cjw-k">' + escapeHTML(String((r && r.k) || '')) + '</span><span class="cjw-v">' + escapeHTML(String((r && r.v) || '')) + '</span></div>';
let html = '<div class="bubble cjw-card"><div class="cjw-hd"><span class="cjw-t">世界感知</span><span class="cjw-who">' + escapeHTML(String(d.who || '')) + '</span>'
+ '<span class="cjw-at">' + escapeHTML(_mmShotClock(d.at)) + '</span></div>'
+ '<div class="cjw-ta">' + ta.map(row).join('') + '</div>';
if (you.length) html += '<div class="cjw-you"><div class="cjw-shd"><b>你</b><i>TA 读到的你</i></div>' + you.map(row).join('') + '</div>';
if (d.say) html += '<div class="cjw-say"><p class="cjw-say-t">' + escapeHTML(String(d.say)) + '</p><p class="cjw-say-at">TA 读你时说的 · ' + escapeHTML(_mmShotClock(d.sayAt)) + '</p></div>';
return html + '</div>';
}
function _mmShotLyrHtml(it) {
const l = it.lyr || {};
const lines = Array.isArray(l.lines) ? l.lines : [];
const melody = l.mode === 'melody';
const seg = Array.isArray(l.seg) ? l.seg : null;
let body = '';
if (!melody && lines.length) {
body = '<div class="lc-quote">' + lines.map(x => '<div class="lc-line"><b>' + escapeHTML(screenSafeText(String((x && x.txt) || ''))) + '</b>'
+ (x && x.tr ? '<small>' + escapeHTML(screenSafeText(String(x.tr))) + '</small>' : '') + '</div>').join('') + '</div>';
} else if (seg) {
const dur = Number(l.dur) || 0;
const a = Number(seg[0]) || 0, b = Number(seg[1]) || 0;
const left = dur > 0 ? Math.max(0, Math.min(100, a / dur * 100)) : 0;
const wide = dur > 0 ? Math.max(6, Math.min(100 - left, (b - a) / dur * 100)) : 26;
body = '<div class="lc-seg"><span class="lc-seg-track"><i style="left:' + left.toFixed(1) + '%;width:' + wide.toFixed(1) + '%"></i></span><span class="lc-seg-t">' + _mmShotClock(a * 1000) + ' – ' + _mmShotClock(b * 1000) + '</span></div>';
}
const src = l.name ? '《' + escapeHTML(String(l.name)) + '》' + (l.artist ? ' · ' + escapeHTML(String(l.artist)) : '') : '';
return '<div class="bubble lc-card' + (melody ? ' lc-melody' : '') + '">'
+ '<div class="lc-hd"><span>' + (melody ? '这一段' : '摘一句') + '</span><span class="lc-at">听这一首 ›</span></div>'
+ body + (src ? '<div class="lc-src">' + src + '</div>' : '') + '</div>';
}
function _mmShotCalHtml(it) {
const d = it.cal || {};
let html = '<div class="bubble cal-card"><div class="calc-hd"><span class="calc-t">日历留言</span>'
+ (d.at ? '<span class="calc-at">' + escapeHTML(_mmShotClock(d.at)) + '</span>' : '') + '</div><div class="calc-bd">';
if (d.t) html += '<div class="calc-mood"><span class="calc-emj">' + escapeHTML(String(d.e || '')) + '</span><span class="calc-mword">今天的心情是「' + escapeHTML(String(d.t)) + '」</span></div>';
if (d.note) html += '<p class="calc-note">' + escapeHTML(String(d.note)) + '</p>';
(Array.isArray(d.cards) ? d.cards : []).forEach(c => { html += '<p class="calc-note calc-cardline">' + escapeHTML(String(c)) + '</p>'; });
return html + '</div></div>';
}
function _mmShotImageHtml(cid, it, fromMe, ctx) {
const imgs = _mmShotImgList(cid, it);
const isImg = it.imgKind === 'image';
if (!imgs.length) {
const ph = Object.assign({}, it, { text: (it.text && it.text !== '[表情包]') ? it.text : (isImg ? '[图片]' : '[表情包]') });
return _mmShotTextHtml(ph, fromMe, ctx);
}
const hasText = !!(it.text && it.text !== '[表情包]' && it.text !== '[图片]');
const alt = isImg ? '图片' : '表情包';
const imgHtml = imgs.length > 1
? '<div class="sticker-imgs">' + imgs.map(s => '<img src="' + escapeHTML(s) + '" alt="' + alt + '" loading="lazy" decoding="async">').join('') + '</div>'
: '<img src="' + escapeHTML(imgs[0]) + '" alt="' + alt + '" loading="lazy" decoding="async">';
return '<div class="bubble sticker-message' + (hasText ? ' has-text' : '') + (isImg ? ' sticker-photo' : '') + (imgs.length > 1 ? ' has-imgs' : '') + '">'
+ (hasText ? '<div class="sticker-text">' + _mmShotFmt(it.text) + '</div>' : '') + imgHtml + '</div>';
}
function _mmShotVoiceHtml(it, fromMe, ctx) {
const st = ctx.look ? (fromMe ? ctx.look.me : ctx.look.ta) : null;
const hasDur = typeof it.dur === 'number' && isFinite(it.dur);
const dur = hasDur ? ('<span class="voice-dur">' + Math.round(it.dur) + '"</span>') : '<span class="voice-dur voice-dur-none">语音</span>';
const cap = it.text ? '<div class="voice-cap">' + escapeHTML(screenSafeText(String(it.text))) + '</div>' : '';
return '<div class="bubble voice-message mm-shot-bub"' + _mmShotStyleAttr(st) + '><span class="voice-play"><span class="voice-tri" aria-hidden="true"></span>' + dur + '</span>' + cap + '</div>';
}
function _mmShotVideoHtml(it, fromMe, ctx) {
const st = ctx.look ? (fromMe ? ctx.look.me : ctx.look.ta) : null;
const cap = it.text ? '<div class="voice-cap">' + escapeHTML(screenSafeText(String(it.text))) + '</div>' : '';
if (it.video) return '<div class="bubble sticker-message video-message"><video class="chat-video" src="' + escapeHTML(String(it.video)) + '" muted playsinline preload="metadata"></video></div>';
return '<div class="bubble video-message mm-shot-bub"' + _mmShotStyleAttr(st) + '><span class="voice-play"><span class="voice-tri" aria-hidden="true"></span><span class="voice-dur voice-dur-none">视频</span></span>' + cap + '</div>';
}
function _mmShotCoCardHtml(it, ctx) {
const d = it.co || {};
const av = (src, name) => {
const t = escapeHTML(String(name || '我').trim().slice(0, 1) || '我');
if (src) return '<i class="cl-av"><img src="' + escapeHTML(src) + '" alt=""></i>';
return '<i class="cl-av">' + t + '</i>';
};
return '<div class="bubble cl-card"><span class="cl-avs">'
+ av(ctx.peerAvatar, ctx.peerName) + av(ctx.meAvatar, ctx.meName) + '</span>'
+ '<span class="cl-tx"><b>' + escapeHTML(String(d.title || '一起听')) + '</b><small>' + escapeHTML(String(d.sub || '')) + '</small>'
+ (d.mood ? '<small class="cl-mood">' + escapeHTML(String(d.mood)) + '</small>' : '') + '</span></div>';
}
function _mmShotTextHtml(it, fromMe, ctx) {
const st = ctx.look ? (fromMe ? ctx.look.me : ctx.look.ta) : null;
const style = _mmShotStyleAttr(st);
if (Array.isArray(it.parts) && it.parts.length) {
return '<div class="bubble ask-parts mm-shot-bub"' + style + '>' + it.parts.map(p => '<span class="ask-part">' + escapeHTML(screenSafeText(String(p))) + '</span>').join(' ') + '</div>';
}
const cls = 'bubble mm-shot-bub' + (it.emojiBig ? ' emoji-big' : (it.emojiOnly ? ' emoji-only' : ''));
return '<div class="' + cls + '"' + style + '>' + _mmShotFmt(it.text) + '</div>';
}
function _mmShotContentHtml(cid, it, ctx, fromMe) {
const k = it.kind || 'text';
const mock = { id: it.mid || '', from: fromMe ? 'me' : 'partner', text: it.text || '' };
try {
if (k === 'recalled') {
const st = ctx.look ? (fromMe ? ctx.look.me : ctx.look.ta) : null;
return '<div class="bubble recalled mm-shot-bub"' + _mmShotStyleAttr(st) + '>' + escapeHTML(it.text || '撤回了一条消息') + '</div>';
}
if (k === 'co') return _mmShotCoCardHtml(it, ctx);
if (k === 'dv') return _mmShotDvCardHtml(it, fromMe, ctx);
if (k === 'deal') return _mmShotDealCardHtml(it, fromMe);
if (k === 'ask' && typeof _askCardHTML === 'function') {
mock.ask = it.ask || {};
return _askCardHTML(mock, { name: ctx.peerName });
}
if (k === 'taAsk' && typeof _taAskCardHTML === 'function') {
mock.taAsk = it.taAsk || {};
return _taAskCardHTML(mock, { name: ctx.peerName });
}
if (k === 'wcard') { const h = _mmShotWcardHtml(it); return h || _mmShotTextHtml(it, fromMe, ctx); }
if (k === 'lyr') { const h = _mmShotLyrHtml(it); return h || _mmShotTextHtml(it, fromMe, ctx); }
if (k === 'cal') { const h = _mmShotCalHtml(it); return h || _mmShotTextHtml(it, fromMe, ctx); }
if (k === 'fav' && typeof _favChatCardHTML === 'function') {
mock.fav = it.fav || {};
const h = _favChatCardHTML(mock);
if (h) return h;
}
if (k === 'wishBack' && typeof _wishBackCardHTML === 'function') {
mock.wishBack = it.wishBack || {};
const h = _wishBackCardHTML(mock);
if (h) return h;
}
if (k === 'game' && typeof _gameCardHTML === 'function') {
mock.game = it.game || {};
const h = _gameCardHTML(mock);
if (h) return h;
}
if (k === 'sticker' || k === 'image') return _mmShotImageHtml(cid, it, fromMe, ctx);
if (k === 'voice') return _mmShotVoiceHtml(it, fromMe, ctx);
if (k === 'video') return _mmShotVideoHtml(it, fromMe, ctx);
} catch (e) {}
return _mmShotTextHtml(it, fromMe, ctx);
}
function _mmShotRowHtml(cid, it, ctx) {
if (!it || typeof it !== 'object') return '';
if (it.from === 'system' || it.kind === 'system') {
const t = screenSafeText(String(it.text || '')).trim();
if (!t) return '';
return '<div class="mm-shot-row mm-shot-sys"><span>' + escapeHTML(t) + '</span></div>';
}
const fromMe = it.from === 'me';
const side = fromMe ? 'is-left' : 'is-right';
const mineCls = fromMe ? '' : ' mine';
const avaSrc = fromMe ? ctx.meAvatar : ctx.peerAvatar;
const avaWho = fromMe ? ctx.meName : ctx.peerName;
const ini = (typeof firstChar === 'function') ? firstChar(avaWho) : String(avaWho || '').slice(0, 1);
const avaHtml = '<div class="mini-avatar mm-shot-ava' + mineCls + '">' + avatarHTML(avaSrc, ini) + '</div>';
const quote = _mmShotQuoteHtml(it);
const body = _mmShotContentHtml(cid, it, ctx, fromMe);
if (!body) return '';
const tags = [];
if (it.badge) tags.push('<span class="as-badge">' + escapeHTML(String(it.badge)) + '</span>');
if (Array.isArray(it.emo)) it.emo.slice(0, 6).forEach(t => tags.push('<span class="as-badge">' + escapeHTML(String(t)) + '</span>'));
const tagHtml = tags.length ? '<div class="mm-shot-tags">' + tags.join('') + '</div>' : '';
const meta = '<div class="message-meta mm-shot-meta"><span class="ft-time">' + escapeHTML(String(it.time || '')) + '</span><span class="mm-shot-read"> · ' + (fromMe ? '已读' : '已送达') + '</span></div>';
const wrap = '<div class="bubble-wrap' + ((it.kind === 'ask' || it.kind === 'taAsk') ? ' ask-wrap' : '') + '">' + quote + body + tagHtml + meta + '</div>';
const inner = fromMe ? (avaHtml + wrap) : (wrap + avaHtml);
return '<div class="message mm-shot-row ' + side + mineCls + (it.kind === 'co' ? ' message-co' : '') + '">' + inner + '</div>';
}
function _mmShotHtml(m) {
const sh = m && m.shot;
if (!sh || !Array.isArray(sh.msgs) || !sh.msgs.length) return '';
const cid = String(sh.cid || ((m.author && m.author !== 'me') ? m.author : '') || '');
const c = cid ? (data.contacts || []).find(x => x && x.id === cid) : null;
const peerName = c ? (fixedNameOf(c) || 'TA') : momentName(m.author);
const peerAvatar = c ? chatAvatarOf(c) : momentAvatar(m.author);
const meName = ((typeof chatMyName === 'function' && chatMyName(cid)) || (data.me && data.me.name) || '我');
const meAvatar = ((typeof chatMyAvatar === 'function' && chatMyAvatar(cid)) || (data.me && data.me.avatar) || '');
const look = (sh.look && typeof sh.look === 'object' && !Array.isArray(sh.look)) ? sh.look : {};
const ctx = { cid: cid, meName: meName, meAvatar: meAvatar, peerName: peerName, peerAvatar: peerAvatar, look: look };
const rows = sh.msgs.map(x => _mmShotRowHtml(cid, x, ctx)).join('');
const when = [sh.date || '', sh.time || ''].filter(Boolean).join(' ').trim();
let chatStyle = '';
try {
let bg = (typeof look.bg === 'string' && look.bg) ? look.bg : '';
if (!bg && typeof data !== 'undefined' && data && data.chatAppearance) {
const ca = data.chatAppearance[cid] || {};
if (typeof ca.chatBg === 'string' && ca.chatBg) bg = ca.chatBg;
}
if (bg) chatStyle = ' style="background-image:url(\'' + escapeHTML(String(bg).replace(/'/g, '%27')) + '\');background-size:cover;background-position:center"';
} catch (e) {}
const status = (typeof look.status === 'string' && look.status) ? look.status : '在线';
const icoPhone = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
const icoVid = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="14" height="12" rx="3"/><path d="m16 10.5 6-3.5v10l-6-3.5"/></svg>';
return '<div class="mm-shot" aria-label="与' + escapeHTML(meName) + '的聊天截图">'
+ '<div class="mm-shot-top"><span class="mm-shot-back" aria-hidden="true">‹</span>'
+ '<span class="mm-shot-pw"><b class="mm-shot-name">' + escapeHTML(meName) + '</b><span class="mm-shot-st">' + escapeHTML(status) + '</span></span>'
+ '<span class="mm-shot-tools" aria-hidden="true">' + icoPhone + icoVid + '</span></div>'
+ '<div class="mm-shot-chat"' + chatStyle + '>' + (when ? '<div class="mm-shot-date">' + escapeHTML(when) + '</div>' : '') + rows + '</div>'
+ '</div>';
}
function _mmMediaHtml(m, imgs) {
const stks = _mmStickersOf(m);
const cmtN = (m.comments || []).length;
const stkN = _mmStickersOf(m).length;
const picking = _mmPicking(m);
const vid = (typeof m.video === 'string') ? m.video : '';
if (!imgs.length && !vid && !stks.length && !picking) return '';
if (vid) {
const v = `<span class="mp-video"><video${videoAttrs(vid, m.vposter)} controls playsinline preload="metadata"></video></span>`;
return `<div class="mp-photos mm-has-video${picking ? ' mm-picking' : ''}">${v}${_mmStkHtml(stks)}</div>`;
}
const n = Math.min(imgs.length, MM_MAX_IMGS);
const _mth = _mmThumbsOf(m);
const cells = imgs.slice(0, n).map((src, i) => {
const th = _mth[i] || '';
if (typeof imkPtrOf === 'function' && imkPtrOf(src)) {
return `<span class="mp-cell"><img data-imk="${escapeHTML(src)}" data-lazy-img="true" alt="这张图还没取回来 · 点一下再试" decoding="async"></span>`;
}
return `<span class="mp-cell"><img src="${escapeHTML(th || src)}"${th ? ' data-full="' + escapeHTML(src) + '"' : ''} alt="图片" loading="lazy" decoding="async"></span>`;
}).join('');
const cls = imgs.length ? `mp-photos count-${Math.min(n, 3)}` : 'mp-photos mm-blank';
return `<div class="${cls}${picking ? ' mm-picking' : ''}">${cells}${_mmStkHtml(stks)}</div>`;
}
function _mmPicking(m) { return !!(_mmPick && String(_mmPick.id) === String(m.id)); }
function _mmStkHtml(list) {
return list.map((s, i) => {
const inner = s.src ? `<img src="${escapeHTML(s.src)}" alt="贴纸">` : `<b>${escapeHTML(s.emoji)}</b>`;
const sv = (typeof s.s === 'number' && isFinite(s.s)) ? s.s : 1;
const rv = (typeof s.r === 'number' && isFinite(s.r)) ? s.r : 0;
const tf = (sv !== 1 || rv !== 0) ? `;transform:translate(-50%,-50%) scale(${sv}) rotate(${rv}deg)` : '';
return s.by === 'me'
? `<button type="button" class="mm-stk" data-stk="${i}" style="left:${s.x}%;top:${s.y}%${tf}" aria-label="查看这张贴纸">${inner}</button>`
: `<span class="mm-stk" style="left:${s.x}%;top:${s.y}%${tf}">${inner}</span>`;
}).join('');
}
function _mmStkPool() {
const out = [];
const add = (n, items) => {
const seen = {};
const keep = items.filter(it => {
const k = it.emoji ? 'e' + it.emoji : it.src;
if (!k || seen[k]) return false;
seen[k] = 1;
return true;
});
if (keep.length) out.push({ n, items: keep });
};
add('最近', (data.stickerRecent || []).slice(0, 12).filter(v => typeof v === 'string' && v).map(src => ({ src })));
(data.stickerGroups || []).forEach(g => add('我的 · ' + (g.name || '未分组'), (g.imgs || []).filter(Boolean).map(src => ({ src }))));
add('我的', (data.stickers || []).filter(Boolean).map(src => ({ src })));
const isImg = g => g.category === '表情包' || g.category === '图片';
const owner = g => {
if (cardScope(g) === 'public') return '';
const c = (data.contacts || []).find(x => x && x.id === g.contactId);
return c ? (fixedNameOf(c) || '未命名') : '还没绑给谁';
};
const gs = {};
(data.groups || []).forEach(g => {
if (g.off || !isImg(g)) return;
const rows = (g.cards || []).filter(c => !cardIsOff(g, c)).map(cardImage).filter(Boolean).map(src => ({ src }));
const o = owner(g), k = (o ? o + ' · ' : '') + (g.name || '未分组');
if (rows.length) gs[k] = (gs[k] || []).concat(rows);
});
Object.keys(gs).forEach(k => add(k, gs[k]));
add('emoji 贴纸', (data.groups || []).filter(g => !g.off && g.category === 'emoji')
.reduce((a, g) => a.concat((g.cards || []).filter(c => !cardIsOff(g, c)).map(cardText).filter(Boolean)), [])
.map(t => ({ emoji: t })));
add('我的 emoji', ((data.myText && data.myText.emoji) || [])
.reduce((a, g) => a.concat((g && g.items) || []), []).filter(t => typeof t === 'string' && t).map(t => ({ emoji: t })));
return out;
}
function _mmStkUniq(items) {
const seen = {}, out = [];
(items || []).forEach(it => {
if (!it) return;
const k = it.emoji ? 'e' + it.emoji : it.src;
if (!k || seen[k]) return;
seen[k] = 1; out.push(it);
});
return out;
}
function _mmLikesLine(m) {
const likes = (m.likes || []);
if (!likes.length) return '';
const mine = likes.includes('me');
const others = likes.filter(a => a !== 'me');
const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.7-9.3-9A5.3 5.3 0 0112 6.4a5.3 5.3 0 019.3 5.6c-1.8 4.3-9.3 9-9.3 9z"/></svg>';
if (!mine) return `<div class="mp-likes">${heart}<span><b>${escapeHTML(_mmNameList(others))}</b> 赞了</span></div>`;
if (!others.length) return `<div class="mp-likes">${heart}<span>你赞了</span></div>`;
return `<div class="mp-likes">${heart}<span><b>你和${escapeHTML(_mmNameList(others))}</b> 赞了</span></div>`;
}
function _mmNameList(authors) {
const names = authors.map(a => momentName(a));
return names.length > 3 ? names.slice(0, 3).join('、') + ' 等其他人' : names.join('、');
}
function _mmCmtBarHtml(m, replyTo) {
const d = _mmCmtDraft;
if (!d || String(d.mid) !== String(m.id)) return '';
const ph = replyTo ? '回复 ' + momentName(replyTo.author) + '…' : '评论…';
const pv = d.sticker
? `<div class="mp-cmt-pv"><span class="mp-cmt-pvc"><img src="${escapeHTML(d.sticker)}" alt=""><button type="button" class="mp-cmt-pvx" data-cmt-rmstk aria-label="移除这张图">×</button></span></div>`
: '<div class="mp-cmt-pv" hidden></div>';
return `<div class="mp-cmt-bar" data-cmt-bar="${escapeHTML(String(m.id))}">
      ${pv}
      <div class="mp-cmt-row">
        <button type="button" class="mp-cmt-ico" data-cmt-sticker aria-label="表情包"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><circle cx="9" cy="9.5" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="9.5" r="1" fill="currentColor" stroke="none"/></svg></button>
        <button type="button" class="mp-cmt-ico" data-cmt-image aria-label="图片"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5-9 9"/></svg></button>
        <textarea class="mp-cmt-in" rows="1" maxlength="500" placeholder="${escapeHTML(ph)}">${escapeHTML(d.text || '')}</textarea>
        <button type="button" class="mp-cmt-send" data-cmt-send>发送</button>
        <button type="button" class="mp-cmt-x" data-cmt-close aria-label="取消">×</button>
      </div>
      <div class="mp-cmt-stk" hidden></div>
    </div>`;
}
function _mmCommentsLine(m) {
const cs = (m.comments || []);
const draft = _mmCmtDraft && String(_mmCmtDraft.mid) === String(m.id) ? _mmCmtDraft : null;
const topBar = draft && !draft.cid ? _mmCmtBarHtml(m, null) : '';
if (!cs.length && !topBar) return '';
const collapsed = !_mmCmtOpen[m.id] && cs.length > MM_CMT_PREVIEW;
const cut = collapsed ? cs.length - MM_CMT_PREVIEW : 0;
const rows = cs.slice(cut).map(c => {
const cid = escapeHTML(String(c.id));
const who = momentName(c.author);
const reply = c.replyTo ? (() => { const r = cs.find(x => String(x.id) === String(c.replyTo)); return r ? `<i>回复 ${escapeHTML(momentName(r.author))}</i>` : ''; })() : '';
const body = (c.sticker ? `<img class="mp-cimg" src="${escapeHTML(c.sticker)}" alt="表情包" loading="lazy" decoding="async">` : '') + _mmSearchHl(screenSafeText(c.text || ''));
const ago = _mmAgo(c.ts);
const when = (ago && ago !== '刚刚') ? `<span class="mp-cwhen">${escapeHTML(ago)}</span>` : '';
const cl = Array.isArray(c.likes) ? c.likes : [];
const cMine = cl.includes('me');
const cN = cl.length;
const likeHtml = (c.author === 'me')
? (cN ? `<span class="mp-clike-n">♪ ${cN}</span>` : '')
: `<button type="button" class="mp-clike${cMine ? ' on' : ''}" data-clike="${escapeHTML(String(m.id))}" data-clike-cid="${cid}" aria-label="${cMine ? '取消赞' : '赞这条评论'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.7-9.3-9A5.3 5.3 0 0112 6.4a5.3 5.3 0 019.3 5.6c-1.8 4.3-9.3 9-9.3 9z"/></svg>${cN ? ' ' + cN : ''}</button>`;
const row = `<div class="mp-cmt" data-cid="${cid}"><span class="mp-cwho">${escapeHTML(who)}</span>${reply}<span class="mp-ctx">${body}</span>${likeHtml}${when}<button type="button" class="mp-creply" data-comment-btn="${escapeHTML(String(m.id))}" aria-label="回复 ${escapeHTML(who)}">回复</button></div>`;
const bar = draft && draft.cid && String(draft.cid) === String(c.id) ? _mmCmtBarHtml(m, c) : '';
return row + bar;
}).join('');
const midEsc = escapeHTML(String(m.id));
const more = draft ? '' : (collapsed
? `<button type="button" class="mp-cmore" data-cmore="${midEsc}">查看全部 ${cs.length} 条评论</button>`
: (cut === 0 && cs.length > MM_CMT_PREVIEW ? `<button type="button" class="mp-cmore" data-cmore="${midEsc}">只看最近 ${MM_CMT_PREVIEW} 条</button>` : ''));
return `<div class="mp-comments">${rows}${more}${topBar}</div>`;
}
function _mmPostHtml(m) {
const name = momentName(m.author);
const liked = (m.likes || []).includes('me');
const imgs = _mmImgsOf(m);
const text = screenSafeText(m.text);
const cap = _mmSearchHl(text);
const cmtN = (m.comments || []).length;
const stkN = _mmStickersOf(m).length;
const picking = _mmPicking(m);
const midEsc = escapeHTML(String(m.id));
const acts = `<div class="mp-acts">
      <button type="button" class="mp-act${liked ? ' on' : ''}" data-like="${midEsc}" aria-label="${liked ? '取消赞' : '赞'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.7-9.3-9A5.3 5.3 0 0112 6.4a5.3 5.3 0 019.3 5.6c-1.8 4.3-9.3 9-9.3 9z"/></svg><span>赞</span></button>
      <button type="button" class="mp-act" data-comment-btn="${midEsc}" aria-label="评论"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15a4 4 0 01-4 4H8l-5 3V7a4 4 0 014-4h10a4 4 0 014 4v8z"/><circle cx="8.5" cy="10.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="10.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15.5" cy="10.5" r="1.2" fill="currentColor" stroke="none"/></svg><span>评论</span>${cmtN ? `<span class="mp-act-n">${cmtN}</span>` : ''}</button>
      <button type="button" class="mp-act${picking ? ' on' : ''}" data-sticker="${midEsc}" aria-label="贴纸"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0"/><circle cx="9" cy="9.5" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="9.5" r="1" fill="currentColor" stroke="none"/></svg><span>贴纸</span>${stkN ? `<span class="mp-act-n">${stkN}</span>` : ''}</button>
      <span class="mp-acts-end">
        ${m.author === 'me' ? `<button type="button" class="mp-act${m.pin === true ? ' on' : ''}" data-pin="${midEsc}" aria-label="${m.pin === true ? '取消置顶' : '置顶这条'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6l-1 6 4 3v2H6v-2l4-3z"/><path d="M12 14v7"/></svg><span>置顶</span></button>` : ''}
        ${m.author === 'me' ? `<button type="button" class="mp-act" data-edit="${midEsc}" aria-label="编辑这条动态"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M14 6l4 4"/></svg><span>编辑</span></button>` : ''}
        <button type="button" class="mp-act${_mmCollected(m) ? ' on' : ''}" data-collect="${midEsc}" aria-label="${_mmCollected(m) ? '取消收藏' : '收藏'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h11a1 1 0 011 1v16l-6.5-4-6.5 4v-16a1 1 0 011-1z"/></svg><span>收藏</span></button>
        <button type="button" class="mp-act mp-del" data-del="${midEsc}" aria-label="删除这条动态"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg></button>
      </span>
    </div>`;
return `<div class="moment-post" data-mid="${midEsc}">
      <div class="mp-top"><span class="mp-av" data-who="${escapeHTML(m.author)}" role="button" aria-label="看 ${escapeHTML(name)} 的全部">${avatarHTML(momentAvatar(m.author), name)}</span><span class="mp-nm"><b data-who="${escapeHTML(m.author)}">${escapeHTML(name)}</b><span class="mp-when">${escapeHTML(_mmAgo(_mmTs(m)))}</span></span></div>
      ${text ? `<div class="mp-cap"><span class="mp-cap-t">${cap}</span></div>` : ''}
      ${_mmShotHtml(m)}
      ${picking ? `<div class="mm-pick-bar"><span>点配图上的位置放下这张贴纸</span><button type="button" data-stk-cancel>取消</button></div>` : ''}
      ${_mmMediaHtml(m, imgs)}
      ${acts}
      ${_mmLikesLine(m)}
      ${_mmCommentsLine(m)}
    </div>`;
}
function _mmImgsOf(m) {
if (Array.isArray(m.imgs) && m.imgs.length) return m.imgs.filter(v => typeof v === 'string' && v);
const out = [];
if (m.image) out.push(m.image);
if (m.sticker) out.push(m.sticker);
return out;
}
function _mmThumbsOf(m) {
const arr = Array.isArray(m && m.thumbs) ? m.thumbs : [];
return arr.map(v => {
if (typeof v !== 'string' || !v) return '';
if (typeof imkPtrOf === 'function' && imkPtrOf(v)) return '';
return /^data:image\//i.test(v) ? v : '';
});
}
function _mmThumbLate(m) {
try {
if (!m || !Array.isArray(m.imgs) || !m.imgs.length || typeof msgThumbMake !== 'function') return;
const cur = _mmThumbsOf(m);
const jobs = m.imgs.map((src, i) => cur[i] ? null : msgThumbMake(src, CARD_THUMB_EDGE));
Promise.all(jobs).then(ts => {
let any = false;
const out = m.imgs.map((src, i) => {
const t = cur[i] || ts[i] || '';
if (t && !cur[i]) any = true;
return t;
});
if (!any) return;
m.thumbs = out;
try { save(); } catch (e) {}
}).catch(() => {});
} catch (e) {}
}
function _mmStickersOf(m) {
return (Array.isArray(m && m.stickers) ? m.stickers : []).filter(s => s && (s.src || s.emoji));
}
function _mmTs(m) {
if (typeof m.ts === 'number' && isFinite(m.ts)) return m.ts;
if (typeof m.date === 'string') { const t = localDateTimeMs(m.date, m.time || '12:00'); if (isFinite(t)) return t; }
return 0;
}
function _mmCollected(m) {
if (typeof feedCollected !== 'function') return false;
return feedCollected(m.id);
}
function _mmBucketHtml(key, rows, showAll, opts) {
const o = opts || {};
const shown = showAll ? rows.length : (_mmShown[key] || MM_FIRST);
const body = rows.slice(0, shown);
const more = (!showAll && rows.length > body.length)
? `<button type="button" class="mp-more-btn" data-more="${escapeHTML(key)}">显示更早的 ${rows.length - body.length} 条</button>` : '';
const closed = !showAll && !!o.closed;
const label = o.label || '';
const head = label ? `<button type="button" class="mm-bh${closed ? ' off' : ''}" data-mmbh="${escapeHTML(key)}" aria-expanded="${closed ? 'false' : 'true'}"><span class="mm-bh-t">${escapeHTML(label)}</span><span class="mm-bh-n">${rows.length} 条</span><span class="mm-bh-ar" aria-hidden="true">›</span></button>` : '';
return `<div class="mm-bucket${closed ? ' is-off' : ''}" data-mmb="${escapeHTML(key)}">${head}<div class="mm-bucket-body"${closed ? ' hidden' : ''}>${body.map(_mmPostHtml).join('')}${more}</div></div>`;
}
function _mmNewTipPaint() {
const tip = $('#mmNewTip');
const view = $('#momentsView');
if (!tip || !view) return;
const n = (_mmNewIds || []).length;
const scrolled = view.scrollTop > 120;
if (!n || !scrolled) { tip.hidden = true; return; }
tip.textContent = (n > 1 ? n + ' 条新动态' : '有新动态') + ' ↑';
tip.hidden = false;
}
function _mmNewTipJump() {
const view = $('#momentsView');
const tip = $('#mmNewTip');
if (tip) tip.hidden = true;
if (view) view.scrollTo({ top: 0, behavior: 'smooth' });
(_mmNewIds || []).forEach(id => {
const el = document.querySelector('#momentsList .moment-post[data-mid="' + CSS.escape(String(id)) + '"]');
if (el) {
el.classList.add('flash');
setTimeout(() => el.classList.remove('flash'), 1400);
}
});
_mmNewIds = [];
}
function renderMomentNotices() {
const box = $('#momentNotices');
if (!box) return;
const list = (data.momentNotices || []).slice().reverse();
const dot = $('#mmNoticeDot');
if (dot) { const n = momentNoticesUnread(); dot.hidden = n === 0; dot.textContent = n > 9 ? '9+' : String(n); }
if (!list.length) { box.innerHTML = '<div class="mn-empty">还没有人动过你的朋友圈</div>'; return; }
box.innerHTML = list.map(n => `<button type="button" class="mn-row${n.seen ? '' : ' new'}" data-jump="${escapeHTML(String(n.momentId || ''))}" data-nid="${escapeHTML(String(n.id))}">
      <span class="mn-av">${avatarHTML(momentAvatar(n.by), momentName(n.by))}</span>
      <span class="mn-tx"><b>${escapeHTML(momentName(n.by))}</b> ${escapeHTML(_MOMENT_NOTIFY_MAP[n.kind] || '有了新动静')}</span>
      <span class="mn-when">${escapeHTML(_mmAgo(n.at))}</span>
    </button>`).join('');
}
function _mmVoiceless() {
const people = _mmFilter !== 'all' ? _mmPeople().filter(c => c.id === _mmFilter) : _mmPeople();
return people.filter(c => !momentPool(_mmPostCategories(c.id), c.id).length);
}
function _mmSearchNote() {
const note = $('#mmSearchNote');
if (!note) return;
const raw = String(_mmQuery || '').trim();
const has = !!raw || _mmQueryTime !== 'all' || _mmQueryAuthor !== 'all';
if (!has) { note.textContent = '按正文、评论或作者找；空格分多个词＝都要命中，「整句」＝按原样匹配；可叠加时间和作者。'; return; }
const terms = typeof _srchTermsOf === 'function' ? _srchTermsOf(_mmQuery, _mmQueryExact) : (raw ? [raw.toLowerCase()] : []);
const n = (data.moments || []).filter(m => {
if (_mmFilter !== 'all' && String(m.author) !== String(_mmFilter)) return false;
if (_mmQueryAuthor !== 'all' && String(m.author) !== String(_mmQueryAuthor)) return false;
if (typeof _srchTimeHit === 'function' && !_srchTimeHit(_mmTs(m), _mmQueryTime, _mmQueryFrom, _mmQueryTo)) return false;
return terms.length ? _mmSearchMatch(m, terms, _mmQueryField) : true;
}).length;
note.textContent = n
? ('找到 ' + n + ' 条动态' + (raw ? '（含「' + raw + '」）' : '') + '。')
: ('没有符合条件的动态，换个词或放宽筛选试试。');
}
function _mmSearchAuthorsPaint() {
const box = $('#mmSearchAuthors');
if (!box) return;
const seen = {}, rows = [{ id: 'all', name: '全部' }];
(data.moments || []).forEach(m => {
const id = String((m && m.author) || 'me');
if (seen[id]) return;
seen[id] = 1;
rows.push({ id, name: momentName(id) || id });
});
if (!rows.some(x => x.id === String(_mmQueryAuthor))) _mmQueryAuthor = 'all';
box.innerHTML = '<span class="mm-sf-lb">人</span>' + rows.map(a =>
`<button type="button" class="mm-sf-chip${String(_mmQueryAuthor) === a.id ? ' on' : ''}" data-mm-sauthor="${escapeHTML(a.id)}">${escapeHTML(a.name)}</button>`).join('');
}
function _mmSearchSyncUI() {
const sheet = $('#mmSearchSheet');
if (!sheet) return;
const inp = $('#mmSearchInput');
if (inp && inp.value !== String(_mmQuery || '')) inp.value = String(_mmQuery || '');
const clr = $('#mmSearchClear'); if (clr) clr.hidden = !String(_mmQuery || '').trim();
sheet.querySelectorAll('[data-mm-sfield]').forEach(b => b.classList.toggle('on', (b.dataset.mmSfield || 'all') === _mmQueryField));
sheet.querySelectorAll('[data-mm-stime]').forEach(b => b.classList.toggle('on', (b.dataset.mmStime || 'all') === _mmQueryTime));
const ex = $('#mmSearchExact');
if (ex) { ex.classList.toggle('on', !!_mmQueryExact); ex.setAttribute('aria-pressed', _mmQueryExact ? 'true' : 'false'); }
const dts = $('#mmSearchDates'); if (dts) dts.hidden = _mmQueryTime !== 'custom';
const fr = $('#mmSearchFrom'); if (fr && fr.value !== String(_mmQueryFrom || '')) fr.value = String(_mmQueryFrom || '');
const to = $('#mmSearchTo'); if (to && to.value !== String(_mmQueryTo || '')) to.value = String(_mmQueryTo || '');
_mmSearchAuthorsPaint();
}
function _mmNoCardsWhy(c) {
const nm = fixedNameOf(c) || 'TA';
let all = 0, off = 0, unbound = 0, other = 0;
(data.groups || []).forEach(g => {
if (!g || String(g.category || '主字卡') !== '主字卡') return;
const n = (g.cards || []).filter(x => { const t = cardText(x); return !!t && !voiceCardParts(t); }).length;
if (!n) return;
all += n;
if (g.off) off += n;
else if (cardScope(g) === 'own' && !g.contactId) unbound += n;
else if (!groupUsableFor(g, c.id)) other += n;
});
if (all > 0 && all === off + unbound + other) {
return nm + ' 的「主字卡」有 ' + all + ' 张现在 TA 用不到'
+ (off ? '（' + off + ' 张被停用）' : '')
+ (unbound ? '（' + unbound + ' 张专属分组还没绑给谁）' : '')
+ (other ? '（' + other + ' 张绑给了别人或关掉了取卡）' : '')
+ '，暂时发不了朋友圈';
}
return '';
}
function renderMmQuiet() {
const row = $('#mmQuiet');
if (!row) return;
const gone = _mmVoiceless();
if (!gone.length) { row.hidden = true; row.innerHTML = ''; return; }
let msg;
if (gone.length === 1) msg = _mmNoCardsWhy(gone[0]) || (fixedNameOf(gone[0]) + ' 的「主字卡」还是空的，暂时发不了朋友圈');
else msg = gone.length + ' 个人的主字卡都用不到或为空，暂时发不了朋友圈';
row.hidden = false;
row.innerHTML = '<span class="mm-quiet-tz">' + escapeHTML(msg) + '</span>'
+ '<button type="button" class="mc-chip" data-mm-cards>去字卡库</button>';
}
function _mmGoCards() {
if (typeof _cfGoCards === 'function') { _cfGoCards('public', '主字卡', ''); return; }
showView('cards');
}
function openMomentById(id) {
_mmFilter = 'all'; _mmBucket = 'all';
_mmQuery = ''; _mmQueryExact = false; _mmQueryField = 'all';
_mmQueryTime = 'all'; _mmQueryFrom = ''; _mmQueryTo = ''; _mmQueryAuthor = 'all';
_mmRevealTo(id);
renderMoments();
const box = $('#momentsList');
const el = (id && box) ? box.querySelector('.moment-post[data-mid="' + CSS.escape(String(id)) + '"]') : null;
if (!el) { if (id) showToast('这条动态已经删掉了'); return false; }
el.scrollIntoView({ block: 'center' });
el.classList.add('flash');
setTimeout(() => el.classList.remove('flash'), 1400);
return true;
}
function _mmRevealTo(id) {
if (!id) return;
const rows = (data.moments || []).slice().sort((a, b) => _mmTs(b) - _mmTs(a));
const i = rows.findIndex(m => String(m.id) === String(id));
if (i < 0) return;
const key = _mmBucketKey(_mmTs(rows[i]));
_mmClosedBuckets[key] = false;
let n = 0;
for (let j = 0; j <= i; j++) if (_mmBucketKey(_mmTs(rows[j])) === key) n++;
if (n > (_mmShown[key] || 0)) _mmShown[key] = n;
}
function renderMoments() {
const root = $('#momentsList');
if (!root) return;
_mmImgApply();
renderMomentsCover();
renderMomentNotices();
let list = (data.moments || []).slice();
const owners = {};
list.forEach(m => { owners[m.author] = (owners[m.author] || 0) + 1; });
if (_mmFilter !== 'all' && _mmFilter !== 'me' && !_mmPeople().some(c => c && c.id === _mmFilter)) _mmFilter = 'all';
renderMmQuiet();
list = list.filter(m => _mmFilter === 'all' || m.author === _mmFilter);
const q = String(_mmQuery || '').trim().toLowerCase();
const _terms = typeof _srchTermsOf === 'function' ? _srchTermsOf(_mmQuery, _mmQueryExact) : (q ? [q] : []);
const searching = !!q;
if (searching) {
list = list.filter(m => _mmSearchMatch(m, _terms, _mmQueryField));
}
const _filteredSearch = searching || _mmQueryTime !== 'all' || _mmQueryAuthor !== 'all';
if (_mmQueryTime !== 'all') list = list.filter(m => typeof _srchTimeHit === 'function' ? _srchTimeHit(_mmTs(m), _mmQueryTime, _mmQueryFrom, _mmQueryTo) : true);
if (_mmQueryAuthor !== 'all') list = list.filter(m => String(m.author) === String(_mmQueryAuthor));
list.sort((a, b) => _mmTs(b) - _mmTs(a));
const _mmPinnedArr = list.filter(m => m.pin === true && m.author === 'me');
if (_mmPinnedArr.length) list = list.filter(m => !(m.pin === true && m.author === 'me'));
if (_mmPick && !_mmPinnedArr.some(m => String(m.id) === String(_mmPick.id))
&& !list.some(m => String(m.id) === String(_mmPick.id)
&& (_mmBucket === 'all' || _mmBucketKey(_mmTs(m)) === _mmBucket))) _mmPick = null;
const buckets = [];
const byKey = {};
list.forEach(m => {
const k = _mmBucketKey(_mmTs(m));
if (!byKey[k]) { byKey[k] = { key: k, ts: _mmTs(m), rows: [] }; buckets.push(byKey[k]); }
if (_mmTs(m) > byKey[k].ts) byKey[k].ts = _mmTs(m);
byKey[k].rows.push(m);
});
const keys = buckets.map(b => b.key);
buckets.forEach((b, i) => { b.idx = i; });
const _autoFold = buckets.length >= 5 || list.length >= 150;
if (_mmBucket !== 'all' && keys.indexOf(_mmBucket) < 0) _mmBucket = keys.length ? keys[0] : 'all';
const tlist = $('#mmTimeList');
if (tlist) {
if (!list.length) { tlist.hidden = true; tlist.innerHTML = ''; }
else {
const rows = [{ k: 'all', n: '全部', c: list.length }].concat(keys.map(k => ({ k, n: _mmBucketLabel(k, byKey[k].ts), c: byKey[k].rows.length })));
tlist.hidden = false;
tlist.innerHTML = rows.map(o =>
`<button type="button" class="mm-time-row${_mmBucket === o.k ? ' on' : ''}" data-bucket="${escapeHTML(o.k)}"><span class="mm-time-n">${escapeHTML(o.n)}</span><span class="mm-time-c">${o.c} 条</span></button>`).join('');
}
}
const shown = _filteredSearch ? buckets : buckets.filter(b => _mmBucket === 'all' || b.key === _mmBucket);
_mmRows = {};
buckets.forEach(b => { _mmRows[b.key] = b.rows; });
const keyRows = _mmPinnedArr.slice(0, 4);
for (const b of shown) { for (const m of b.rows) { if (keyRows.length >= 16) break; keyRows.push(m); } if (keyRows.length >= 16) break; }
const key = [list.length, _mmFilter, _mmBucket, q, _mmQueryField, _mmQueryExact ? 1 : 0, _mmQueryTime, _mmQueryFrom, _mmQueryTo, _mmQueryAuthor, JSON.stringify(_mmClosedBuckets), JSON.stringify(_mmClosedYears), JSON.stringify(_mmShown), JSON.stringify(_mmCmtOpen),
_mmPick ? _mmPick.id : '',
_mmCmtDraft ? _mmCmtDraft.mid + ':' + (_mmCmtDraft.cid || '') + ':' + (_mmCmtDraft.sticker ? 1 : 0) : '',
_mmPinnedArr.map(m => 'P' + m.id).join(','),
keyRows.map(m => m.id + ':' + (m.likes || []).length + ':' + (m.comments || []).length + ':' + _mmImgsOf(m).length + ':' + _mmStickersOf(m).length + ':' + (_mmCmtOpen[m.id] ? 1 : 0)).join(',')].join('|');
if (key === _momentsKey && root.children.length) return;
_momentsKey = key;
if (!list.length && !_mmPinnedArr.length) {
root.innerHTML = searching
? '<div class="moments-empty"><span class="moments-empty-ic"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.2"/><path d="M15.2 15.2l4.4 4.4"/></svg></span><p class="moments-empty-tz">没找到含「' + escapeHTML((_mmQuery || '').trim()) + '」的动态</p></div>'
: (_filteredSearch
? '<div class="moments-empty"><span class="moments-empty-ic"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.2"/><path d="M15.2 15.2l4.4 4.4"/></svg></span><p class="moments-empty-tz">当前筛选下没有动态<br>换个时间或作者看看</p></div>'
: (_mmFilter !== 'all' && _mmFilter !== 'me'
? '<div class="moments-empty"><span class="moments-empty-ic"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5-9 9"/></svg></span><p class="moments-empty-tz">这位还没有发过朋友圈</p></div>'
: '<div class="moments-empty"><span class="moments-empty-ic"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5-9 9"/></svg></span><p class="moments-empty-tz">还没有人发过朋友圈<br>点右上角「＋」发第一条</p></div>'));
return;
}
const pinHtml = _mmPinnedArr.length
? `<div class="mm-bucket mm-pin-bucket" data-mmb="pin">${_mmPinnedArr.map(_mmPostHtml).join('')}</div>` : '';
const _mmView = $('#momentsView');
const _mmPrevScroll = _mmView ? _mmView.scrollTop : 0;
const _forceOpen = _filteredSearch || _mmBucket !== 'all';
let _mmHtml = pinHtml, _yLast = null, _yBuf = [], _yYear = 0, _yCount = 0;
const _flushYear = () => {
if (!_yBuf.length) return;
const closed = _mmYearClosed(_yYear);
_mmHtml += '<div class="mm-year' + (closed ? ' is-off' : '') + '" data-mm-year="' + _yYear + '">'
+ '<button type="button" class="mm-yh' + (closed ? ' off' : '') + '" data-mmy="' + _yYear + '" aria-expanded="' + (closed ? 'false' : 'true') + '"><span class="mm-yh-t">' + _yYear + ' 年</span><span class="mm-yh-n">' + _yCount + ' 条</span><span class="mm-yh-ar" aria-hidden="true">›</span></button>'
+ '<div class="mm-year-body"' + (closed ? ' hidden' : '') + '>' + _yBuf.join('') + '</div></div>';
_yBuf = []; _yCount = 0;
};
shown.forEach(b => {
const yr = _mmBucketYear(b.key, b.ts);
if (yr !== _yLast) { _flushYear(); _yLast = yr; _yYear = yr; }
_yBuf.push(_mmBucketHtml(b.key, b.rows, searching, {
label: _mmBucketLabel(b.key, b.ts),
closed: _mmBucketClosed(b.key, b.idx, _autoFold, _forceOpen)
}));
_yCount += b.rows.length;
});
_flushYear();
root.innerHTML = _mmHtml;
try {
root.querySelectorAll('.mp-cell img[data-imk]').forEach(im => { if (typeof _imkImgPull === 'function') _imkImgPull(im); });
} catch (e) {}
if (typeof hydrateVideos === 'function') { try { hydrateVideos(root); } catch (e) {} }
if (_mmSeenIds) {
root.querySelectorAll('.moment-post').forEach(el => {
if (!_mmSeenIds.has(String(el.dataset.mid))) el.classList.add('mm-in');
});
}
const sigNow = [_mmFilter, _mmBucket, q, _mmQueryField, _mmQueryExact ? 1 : 0,
_mmQueryTime, _mmQueryFrom, _mmQueryTo, _mmQueryAuthor].join('|');
const topNow = list.length ? String(list[0].id) : '';
const sigSame = (sigNow === _mmLastSig);
let freshIds = [];
if (sigSame && _mmSeenIds && topNow && topNow !== _mmLastTopId) {
freshIds = list.filter(m => !_mmSeenIds.has(String(m.id))).map(m => String(m.id));
}
_mmLastSig = sigNow;
_mmLastTopId = topNow;
if (_mmView && _mmPrevScroll > 0 && sigSame && (!freshIds.length || _mmPrevScroll > 120)) {
try { _mmView.scrollTop = _mmPrevScroll; } catch (e) {}
}
_mmNewIds = freshIds;
_mmSeenIds = new Set(list.map(m => String(m.id)));
if (_mmLikePop) {
const likeBtn = root.querySelector('.moment-post[data-mid="' + CSS.escape(String(_mmLikePop)) + '"] .mp-act[data-like]');
if (likeBtn) {
likeBtn.classList.add('pop');
likeBtn.addEventListener('animationend', () => likeBtn.classList.remove('pop'), { once: true });
}
_mmLikePop = '';
}
_mmNewTipPaint();
}
function _mmMore(key) {
const rows = _mmRows[key] || [];
if (!rows.length) return;
const shown = _mmShown[key] || MM_FIRST;
if (shown >= rows.length) return;
const next = Math.min(rows.length, shown + MM_PAGE);
_mmShown[key] = next;
const wrap = document.querySelector('#momentsList .mm-bucket[data-mmb="' + CSS.escape(String(key)) + '"]');
if (!wrap) { _momentsKey = ''; renderMoments(); return; }
const bodyWrap = wrap.querySelector('.mm-bucket-body') || wrap;
const html = rows.slice(shown, next).map(_mmPostHtml).join('');
const oldBtn = bodyWrap.querySelector('.mp-more-btn');
if (html) { if (oldBtn) oldBtn.insertAdjacentHTML('beforebegin', html); else bodyWrap.insertAdjacentHTML('beforeend', html); }
const left = rows.length - next;
if (left > 0) {
const label = '显示更早的 ' + left + ' 条';
if (oldBtn) oldBtn.textContent = label;
else bodyWrap.insertAdjacentHTML('beforeend', '<button type="button" class="mp-more-btn" data-more="' + escapeHTML(String(key)) + '">' + label + '</button>');
} else if (oldBtn) oldBtn.remove();
if (typeof hydrateVideos === 'function' && html) { try { hydrateVideos(wrap); } catch (e) {} }
if (html) { try { wrap.querySelectorAll('.mp-cell img[data-imk]').forEach(im => { if (typeof _imkImgPull === 'function') _imkImgPull(im); }); } catch (e) {} }
}
function openMomentComposer(mode, momentId, commentId) {
const editing = mode === 'edit';
const src = editing ? _findMoment(momentId) : null;
if (editing && (!src || src.author !== 'me')) { showToast('这条已经不在了'); return; }
_momentComposer = {
mode, momentId: momentId || null, commentId: commentId || null,
imgs: editing ? _mmImgsOf(src).slice(0, MM_MAX_IMGS) : [],
sticker: '',
video: editing ? (src.video || '') : '',
vposter: editing ? (src.vposter || '') : '',
vdur: editing ? (Number(src.vdur) || 0) : 0
};
const mask = $('#momentModalMask'); if (!mask) return;
$('#momentModalTitle').textContent = editing ? '编辑这条' : (mode === 'publish' ? '发一条' : (mode === 'comment' ? '评论' : '回复'));
$('#momentModalSubmit').textContent = editing ? '保存' : (mode === 'publish' ? '发布' : '发送');
let draftTip = '';
if (editing) {
$('#momentModalInput').value = src.text || '';
} else if (mode === 'publish') {
const d = _mmLoadDraft();
$('#momentModalInput').value = d ? (d.text || '') : '';
if (d && d.nImgs) draftTip = '接着上次没发完的：还留着上次写的字，但那 ' + d.nImgs + ' 张图没带回来（图只活在那一次）。';
} else {
$('#momentModalInput').value = '';
}
const md = $('#momentModalDate');
if (md) {
const d = editing ? new Date(_mmTs(src) || Date.now()) : new Date();
md.textContent = (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日 · 星期' + '日一二三四五六'.charAt(d.getDay()) + (editing ? ' · 原发布' : '');
}
const mc0 = $('#momentModalCount');
if (mc0) { mc0.textContent = ($('#momentModalInput').value.length) + ' / 500'; mc0.hidden = true; }
const vbtn = $('#momentVideoBtn'); if (vbtn) vbtn.hidden = !(mode === 'publish' || editing);
_mmSyncPicker();
$('#momentStickerGrid').hidden = true;
mask.hidden = false;
$('#momentModalInput').focus();
if (draftTip) { try { showToast(draftTip, 4200); } catch (e) {} }
}
function closeMomentComposer() {
_mmSaveDraft();
const mask = $('#momentModalMask'); if (mask) mask.hidden = true;
const grid = $('#momentStickerGrid');
_mmGridToken++;
if (grid) { grid.innerHTML = ''; grid.hidden = true; }
_mmGridSrcs = [];
const pv = $('#momentPv'); if (pv) { pv.innerHTML = ''; pv.hidden = true; }
_momentComposer = { mode: 'publish', momentId: null, commentId: null, imgs: [], sticker: '', video: '', vposter: '', vdur: 0 };
}
function _mmCmtBarEl() {
if (!_mmCmtDraft) return null;
return document.querySelector('.mp-cmt-bar[data-cmt-bar="' + CSS.escape(String(_mmCmtDraft.mid)) + '"]');
}
function openMomentComment(momentId, commentId) {
const m = _findMoment(momentId);
if (!m) return;
const same = _mmCmtDraft && String(_mmCmtDraft.mid) === String(momentId) && String(_mmCmtDraft.cid || '') === String(commentId || '');
if (!same) {
_mmCmtDraft = { mid: momentId, cid: commentId || null, text: '', sticker: '' };
_mmCmtStkItems = [];
if (commentId) _mmCmtOpen[momentId] = true;
_momentsKey = '';
renderMoments();
}
const bar = _mmCmtBarEl();
const ta = bar && bar.querySelector('.mp-cmt-in');
if (ta) setTimeout(() => {
ta.focus();
_mmCmtRevealArm();
}, 40);
}
function _mmCmtRevealNow() {
if (!_mmCmtDraft) return;
const bar2 = _mmCmtBarEl(); if (!bar2) return;
const sc = document.getElementById('momentsView'); if (!sc) return;
const vv = window.visualViewport;
const bt = vv ? Math.round(vv.offsetTop || 0) : 0;
const bb = vv ? bt + Math.round(vv.height) : window.innerHeight;
const sr = sc.getBoundingClientRect();
const topLimit = Math.max(bt, sr.top) + 12;
const botLimit = Math.min(bb, sr.bottom) - 12;
const r = bar2.getBoundingClientRect();
if (r.bottom > botLimit) sc.scrollTop += Math.ceil(r.bottom - botLimit);
else if (r.top < topLimit) sc.scrollTop -= Math.ceil(topLimit - r.top);
}
function _mmCmtRevealArm() {
if (typeof requestAnimationFrame !== 'function') return;
const seq = ++_mmCmtRvSeq;
if (_mmCmtRvRaf) { cancelAnimationFrame(_mmCmtRvRaf); _mmCmtRvRaf = 0; }
const t0 = Date.now();
let lastKey = '', still = 0, fired = false;
const tick = () => {
_mmCmtRvRaf = 0;
if (seq !== _mmCmtRvSeq || !_mmCmtDraft) return;
const vv = window.visualViewport;
const h = vv ? Math.round(vv.height) : window.innerHeight;
const top = vv ? Math.round(vv.offsetTop || 0) : 0;
const key = h + ':' + top;
if (key === lastKey) still++; else { lastKey = key; still = 0; fired = false; }
if (still >= 4 && !fired) { fired = true; _mmCmtRevealNow(); }
if (Date.now() - t0 > 2200) return;
_mmCmtRvRaf = requestAnimationFrame(tick);
};
_mmCmtRvRaf = requestAnimationFrame(tick);
}
function _mmCmtRevealStop() {
_mmCmtRvSeq++;
if (_mmCmtRvRaf) { cancelAnimationFrame(_mmCmtRvRaf); _mmCmtRvRaf = 0; }
}
function closeMomentComment() {
if (!_mmCmtDraft) return;
_mmCmtRevealStop();
_mmCmtDraft = null;
_mmCmtStkItems = [];
_momentsKey = '';
renderMoments();
}
function _mmCmtSyncPv() {
const bar = _mmCmtBarEl(), d = _mmCmtDraft;
if (!bar || !d) return;
const pv = bar.querySelector('.mp-cmt-pv');
if (!pv) return;
if (!d.sticker) { pv.hidden = true; pv.innerHTML = ''; return; }
pv.innerHTML = `<span class="mp-cmt-pvc"><img src="${escapeHTML(d.sticker)}" alt=""><button type="button" class="mp-cmt-pvx" data-cmt-rmstk aria-label="移除这张图">×</button></span>`;
pv.hidden = false;
}
function _mmCmtToggleStickers() {
const bar = _mmCmtBarEl();
if (!bar) return;
const grid = bar.querySelector('.mp-cmt-stk');
if (!grid) return;
if (!grid.hidden) {
_mmGridToken++;
grid.innerHTML = '';
_mmCmtStkItems = [];
grid.hidden = true;
return;
}
const pool = _mmStkPool().filter(g => g.n !== '最近');
_mmCmtStkItems = _mmStkUniq(pool.reduce((a, g) => a.concat(g.items || []), []));
if (!_mmCmtStkItems.length) {
grid.innerHTML = '<span class="mp-cmt-stk-empty">还没有表情包，先到字卡库导入</span>';
grid.hidden = false;
return;
}
const token = ++_mmGridToken;
grid.innerHTML = '';
_mmGridFill(grid, _mmCmtStkItems.map((it, i) => it.emoji
? `<button type="button" class="mp-cmt-stk-cell mp-cmt-stk-word is-emoji" data-cmt-stk-pick="${i}">${escapeHTML(it.emoji)}</button>`
: `<button type="button" class="mp-cmt-stk-cell" data-cmt-stk-pick="${i}"><img src="${escapeHTML(it.src)}" alt="表情包" loading="lazy" decoding="async"></button>`), token);
grid.hidden = false;
}
function _mmCmtPickSticker(i) {
const it = _mmCmtStkItems[i], d = _mmCmtDraft;
if (!it || !d) return;
const bar = _mmCmtBarEl();
const ta = bar && bar.querySelector('.mp-cmt-in');
if (it.emoji) {
if (ta) { ta.value = (ta.value || '') + it.emoji; d.text = ta.value; ta.focus(); }
return;
}
d.sticker = it.src;
_mmCmtSyncPv();
const grid = bar && bar.querySelector('.mp-cmt-stk');
if (grid) { _mmGridToken++; grid.innerHTML = ''; grid.hidden = true; }
_mmCmtStkItems = [];
}
function _mmCmtRemoveSticker() {
if (!_mmCmtDraft) return;
_mmCmtDraft.sticker = '';
_mmCmtSyncPv();
}
function submitMomentComment() {
const d = _mmCmtDraft;
if (!d) return;
const bar = _mmCmtBarEl();
const ta = bar && bar.querySelector('.mp-cmt-in');
const text = (ta ? ta.value : (d.text || '')).trim();
if (!text && !d.sticker) {
showToast('写点什么或放一张图');
if (ta) ta.focus();
return;
}
const { mid, cid, sticker } = d;
_mmCmtDraft = null;
_mmCmtStkItems = [];
_momentsKey = '';
const added = addComment(mid, 'me', { text, sticker }, cid);
if (!added) { renderMoments(); return; }
if (cid) scheduleReplyResponse(mid, added.id, cid);
else scheduleCommentResponse(mid);
}
function _mmSyncPicker() {
const box = $('#momentPv');
if (!box) return;
if (_momentComposer.mode === 'comment' || _momentComposer.mode === 'reply') {
const cell = _momentComposer.sticker
? `<span class="mpv-cell"><img src="${escapeHTML(_momentComposer.sticker)}" alt=""><button type="button" class="mpv-x" data-rm-stk="1" aria-label="移除这张">×</button></span>` : '';
box.innerHTML = cell;
box.hidden = !cell;
return;
}
if (_momentComposer.video) {
const cell = `<span class="mpv-cell mpv-video"><video${videoAttrs(_momentComposer.video, _momentComposer.vposter)} controls muted playsinline preload="metadata"></video><button type="button" class="mpv-x" data-rm-v="1" aria-label="移除这段视频">×</button></span>`;
box.innerHTML = cell;
box.hidden = false;
return;
}
const items = _momentComposer.imgs.map((src, i) =>
`<span class="mpv-cell"><img src="${escapeHTML(src)}" alt=""><button type="button" class="mpv-x" data-rm="${i}" aria-label="移除这张">×</button></span>`).join('');
const add = _momentComposer.imgs.length < MM_MAX_IMGS
? `<button type="button" class="mpv-add" id="momentPvAdd" aria-label="添加图片"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></button>` : '';
box.innerHTML = items + add;
box.hidden = !items && !add;
}
var _mmGridToken = 0;
var MM_GRID_FIRST = 20, MM_GRID_STEP = 24;
function _mmGridFill(grid, cells, token) {
let i = 0;
const paint = n => {
const end = Math.min(cells.length, i + n);
let html = '';
for (; i < end; i++) html += cells[i];
if (html) grid.insertAdjacentHTML('beforeend', html);
};
paint(Math.min(cells.length, MM_GRID_FIRST));
if (i >= cells.length) return;
const next = () => {
if (token !== _mmGridToken || !grid.isConnected) return;
paint(MM_GRID_STEP);
if (i < cells.length) setTimeout(next, 0);
};
setTimeout(next, 16);
}
var _mmGridSrcs = [];
function buildMomentStickerGrid() {
const grid = $('#momentStickerGrid');
if (!grid) return;
const token = ++_mmGridToken;
_mmGridSrcs = _mmStkUniq(_mmStkPool().reduce((a, g) => a.concat(g.items || []), [])).map(it => it.src).filter(Boolean);
if (!_mmGridSrcs.length) {
grid.innerHTML = '<span class="empty">还没有表情包，先到字卡库导入</span>';
return;
}
grid.innerHTML = '';
_mmGridFill(grid, _mmGridSrcs.map((s, i) =>
`<img src="${escapeHTML(s)}" data-si="${i}" alt="表情包" loading="lazy" decoding="async">`), token);
}
function openMmStickerPanel(id) {
const m = _findMoment(id);
const sheet = $('#mmStkSheet');
if (!m || !sheet) return;
_mmCancelPick();
_mmStkFor = String(m.id);
_mmStkCur = '';
sheet.hidden = false;
renderMmStickerPanel();
}
function closeMmStickerPanel() {
const sheet = $('#mmStkSheet');
if (sheet) sheet.hidden = true;
const body = $('#mmStkBody'), chips = $('#mmStkScopes');
_mmGridToken++;
if (body) body.innerHTML = '';
if (chips) { chips.innerHTML = ''; chips.hidden = true; }
_mmStkFor = null;
_mmStkCur = '';
_mmStkItems = [];
}
function _mmStkPoolNow() {
return _mmStkPool();
}
function renderMmStickerPanel() {
const chips = $('#mmStkScopes'), body = $('#mmStkBody');
if (!body) return;
const token = ++_mmGridToken;
const keep = body.scrollTop;
const pool = _mmStkPoolNow();
if (!pool.length) {
_mmStkItems = [];
if (chips) { chips.innerHTML = ''; chips.hidden = true; }
body.innerHTML = '<span class="mm-stk-empty">还没有能贴的东西——先到字卡库的「表情包」或「图片」里存几张，或在表情包抽屉里建自己的一组</span>';
return;
}
const allItems = _mmStkUniq(pool.reduce((a, g) => a.concat(g.items || []), []));
const total = allItems.length;
const rows = pool.filter(g => !_mmStkCur || g.n === _mmStkCur);
_mmStkItems = _mmStkCur ? rows.reduce((a, g) => a.concat(g.items || []), []) : allItems;
if (chips) {
chips.hidden = pool.length < 2;
chips.innerHTML = [{ n: '', t: '全部 ' + total }]
.concat(pool.map(g => ({ n: g.n, t: g.n + ' ' + g.items.length })))
.map(o => `<button type="button" class="mm-ow${_mmStkCur === o.n ? ' on' : ''}" data-stk-g="${escapeHTML(o.n)}">${escapeHTML(o.t)}</button>`).join('');
}
body.innerHTML = '';
_mmGridFill(body, _mmStkItems.map((it, i) => it.emoji
? `<button type="button" class="mm-stk-cell mm-stk-word is-emoji" data-stk-pick="${i}">${escapeHTML(it.emoji)}</button>`
: `<button type="button" class="mm-stk-cell" data-stk-pick="${i}"><img src="${escapeHTML(it.src)}" alt="贴纸" loading="lazy" decoding="async"></button>`), token);
body.scrollTop = keep;
}
function _mmStartPick(i) {
const it = _mmStkItems[i], m = _mmStkFor ? _findMoment(_mmStkFor) : null;
if (!it || !m) return;
_mmPick = { id: m.id, src: it.src || '', emoji: it.emoji || '' };
closeMmStickerPanel();
_momentsKey = '';
renderMoments();
const el = document.querySelector('#momentsList .moment-post[data-mid="' + CSS.escape(String(m.id)) + '"] .mp-photos');
if (el) el.scrollIntoView({ block: 'center' });
}
function _mmCancelPick() {
if (!_mmPick) return;
_mmPick = null;
_momentsKey = '';
renderMoments();
}
function _mmPlacePick(x, y) {
const p = _mmPick;
if (!p) return;
const m = _findMoment(p.id);
_mmPick = null;
if (!m) { _momentsKey = ''; renderMoments(); return; }
if (!Array.isArray(m.stickers)) m.stickers = [];
m.stickers.push({ src: p.src, emoji: p.emoji, x, y, s: 1, r: 0, by: 'me' });
save();
scheduleStickerReply(p.id);
_momentsKey = '';
renderMoments();
}
function _mmRemoveSticker(id, i) {
const m = _findMoment(id);
const list = m ? _mmStickersOf(m) : [];
const s = list[i];
if (!s || s.by !== 'me') return;
const at = (m.stickers || []).indexOf(s);
if (at < 0) return;
openModal('撤回这张贴纸', '', () => {
const cur = _findMoment(id);
if (!cur || !Array.isArray(cur.stickers)) return;
const now = cur.stickers.indexOf(s);
if (now < 0) return;
cur.stickers.splice(now, 1);
save();
_momentsKey = '';
renderMoments();
}, { noInput: true, staticText: '只撕这一张贴纸，动态本身不动。', okText: '撤回', danger: true });
}
var _mmStkView = null;
function _mmStkViewClose() {
_mmStkView = null;
const mask = $('#mmStkViewMask'); if (mask) mask.hidden = true;
}
function openMmStickerView(mid, i) {
const m = _findMoment(mid);
const n = _mmStickersOf(m).length;
if (!m || !n) return;
_mmStkView = { mid, i: Math.max(0, Math.min(n - 1, i)) };
const mask = $('#mmStkViewMask'); if (!mask) return;
mask.hidden = false;
_mmStkViewPaint();
}
function _mmStkViewPaint() {
if (!_mmStkView) return;
const m = _findMoment(_mmStkView.mid);
const list = _mmStickersOf(m);
if (!list.length) { _mmStkViewClose(); return; }
if (_mmStkView.i >= list.length) _mmStkView.i = list.length - 1;
const s = list[_mmStkView.i];
const sv = (typeof s.s === 'number' && isFinite(s.s)) ? s.s : 1;
const rv = (typeof s.r === 'number' && isFinite(s.r)) ? s.r : 0;
const mine = s.by === 'me';
const stage = $('#mmStkViewStage');
if (stage) stage.innerHTML = s.src
? `<img src="${escapeHTML(s.src)}" alt="贴纸" style="transform:scale(${sv}) rotate(${rv}deg)">`
: `<b class="mm-stkv-word" style="transform:scale(${sv}) rotate(${rv}deg)">${escapeHTML(s.emoji)}</b>`;
const nav = $('#mmStkViewNav');
if (nav) {
nav.hidden = list.length < 2;
const nEl = $('#mmStkViewN'); if (nEl) nEl.textContent = (_mmStkView.i + 1) + ' / ' + list.length;
}
const dial = $('#mmStkViewDial'); if (dial) dial.hidden = !mine;
if (mine) {
const se = $('#mmStkViewS'); if (se) se.value = String(Math.round(sv * 100));
const re = $('#mmStkViewR'); if (re) re.value = String(Math.round(rv));
const svEl = $('#mmStkViewSV'); if (svEl) svEl.textContent = Math.round(sv * 100) + '%';
const rvEl = $('#mmStkViewRV'); if (rvEl) rvEl.textContent = Math.round(rv) + '°';
}
const del = $('#mmStkViewDel'); if (del) del.hidden = !mine;
const note = $('#mmStkViewNote');
if (note) note.textContent = mine
? '贴纸站在原位没动：拖动两枚滑杆现场改大小与转向，松手落账；被别的贴纸盖住的那张用上面那对 ‹ › 翻到。'
: '这张是 ' + momentName(s.by) + ' 贴的。被别的贴纸盖住、屏上点不到的那张，用上面那对 ‹ › 就能翻到。';
}
function _mmStkViewTurn(d) {
if (!_mmStkView) return;
const m = _findMoment(_mmStkView.mid);
const n = _mmStickersOf(m).length;
if (!n) return;
_mmStkView.i = (_mmStkView.i + d + n) % n;
_mmStkViewPaint();
}
function _mmStkViewDress(key, raw) {
if (!_mmStkView) return;
const m = _findMoment(_mmStkView.mid);
const s = _mmStickersOf(m)[_mmStkView.i];
if (!s || s.by !== 'me') return;
const v = Number(raw);
if (!isFinite(v)) return;
if (key === 's') s.s = Math.round(Math.min(2, Math.max(0.6, v / 100)) * 100) / 100;
else s.r = Math.round(Math.min(25, Math.max(-25, v)) * 10) / 10;
_mmStkViewPaint();
}
function _bindMmStkViewUI() {
const mask = $('#mmStkViewMask'); if (!mask) return;
mask.addEventListener('click', e => { if (e.target === mask) _mmStkViewClose(); });
$('#mmStkViewClose').onclick = _mmStkViewClose;
$('#mmStkViewPrev').onclick = () => _mmStkViewTurn(-1);
$('#mmStkViewNext').onclick = () => _mmStkViewTurn(1);
const se = $('#mmStkViewS'), re = $('#mmStkViewR');
if (se) {
se.addEventListener('input', () => _mmStkViewDress('s', se.value));
se.addEventListener('change', () => { save(); _momentsKey = ''; renderMoments(); });
}
if (re) {
re.addEventListener('input', () => _mmStkViewDress('r', re.value));
re.addEventListener('change', () => { save(); _momentsKey = ''; renderMoments(); });
}
$('#mmStkViewDel').onclick = () => {
if (!_mmStkView) return;
const mid = _mmStkView.mid, i = _mmStkView.i;
_mmStkViewClose();
_mmRemoveSticker(mid, i);
};
}
var _mmCmtToChatAt = 0;
function _mmCmtToChat(mid, cid) {
const now = Date.now();
if (now - _mmCmtToChatAt < 800) return;
_mmCmtToChatAt = now;
const m = _findMoment(mid);
const c = m && (m.comments || []).find(x => String(x.id) === String(cid));
if (!c || c.author === 'me') return;
const who = c.author;
const text = String(c.text || '').trim();
if (!text || !data.chats[who]) { showToast('这条是图片，带不进聊天框；文字的可以长按带走。'); return; }
openModal('去聊天里说', '', () => {
data.chats[who].draft = text.slice(0, 500);
if (data.activeChat === who) data.chatDraft = data.chats[who].draft;
save();
switchChat(who);
if (typeof syncChatDraftToInput === 'function') syncChatDraftToInput();
showToast('带到与 ' + momentName(who) + ' 的聊天了，话已放进输入框');
}, { noInput: true, staticText: '把这条评论带进与「' + momentName(who) + '」的聊天，到了那边接着说。', okText: '去聊天' });
}
function _bindMmCmtToChatUI(list) {
if (!list) return;
let pressT = null, pressPt = null;
const clearPress = () => { if (pressT) { clearTimeout(pressT); pressT = null; } };
list.addEventListener('pointerdown', e => {
const row = e.target.closest('.mp-cmt');
if (!row || e.target.closest('button')) return;
pressPt = { x: e.clientX, y: e.clientY };
clearPress();
pressT = setTimeout(() => {
pressT = null;
const card = row.closest('.moment-post');
if (card) _mmCmtToChat(card.dataset.mid, row.dataset.cid);
}, 550);
});
list.addEventListener('pointermove', e => {
if (!pressT || !pressPt) return;
if (Math.abs(e.clientX - pressPt.x) > 10 || Math.abs(e.clientY - pressPt.y) > 10) clearPress();
});
list.addEventListener('pointerup', clearPress);
list.addEventListener('pointercancel', clearPress);
list.addEventListener('pointerleave', clearPress);
list.addEventListener('contextmenu', e => {
const row = e.target.closest('.mp-cmt');
if (!row || e.target.closest('button')) return;
e.preventDefault();
const card = row.closest('.moment-post');
if (card) _mmCmtToChat(card.dataset.mid, row.dataset.cid);
});
}
function _bindMomentUI() {
if (!_bindMomentUI.outer) {
_bindMomentUI.outer = 1;
const stkSheet = $('#mmStkSheet');
if (stkSheet) stkSheet.addEventListener('click', e => {
if (e.target === stkSheet || e.target.closest('.fs-sheet-close')) { closeMmStickerPanel(); return; }
const g = e.target.closest('[data-stk-g]');
if (g) { _mmStkCur = g.dataset.stkG; renderMmStickerPanel(); return; }
const cell = e.target.closest('[data-stk-pick]');
if (cell) _mmStartPick(+cell.dataset.stkPick);
});
const nc = $('#mmNoticeClose');
if (nc) nc.onclick = () => { const sh = $('#mmNoticeSheet'); if (sh) sh.hidden = true; };
const ns = $('#mmNoticeSheet');
if (ns) ns.addEventListener('click', e => { if (e.target === ns) ns.hidden = true; });
const tsh = $('#mmTimeSheet');
if (tsh) tsh.addEventListener('click', e => {
if (e.target === tsh || e.target.closest('.fs-sheet-close')) { tsh.hidden = true; return; }
if (e.target.closest('#mmTimeExpand')) {
(data.moments || []).forEach(m => { _mmClosedBuckets[_mmBucketKey(_mmTs(m))] = false; });
_mmClosedYears = {};
_momentsKey = ''; renderMoments(); tsh.hidden = true; return;
}
if (e.target.closest('#mmTimeCollapse')) {
const _yrs = {};
(data.moments || []).forEach(m => { const k = _mmBucketKey(_mmTs(m)); _mmClosedBuckets[k] = true; _yrs[_mmBucketYear(k, _mmTs(m))] = true; });
_mmClosedYears = _yrs;
_momentsKey = ''; renderMoments(); tsh.hidden = true; return;
}
const row = e.target.closest('[data-bucket]');
if (row) { _mmBucket = row.dataset.bucket; tsh.hidden = true; _momentsKey = ''; renderMoments(); }
});
const ssh = $('#mmSearchSheet');
if (ssh) ssh.addEventListener('click', e => {
if (e.target === ssh || e.target.closest('.fs-sheet-close')) { ssh.hidden = true; return; }
if (e.target.closest('#mmSearchClear')) {
_mmQuery = ''; _mmQueryExact = false; _mmQueryField = 'all';
_mmQueryTime = 'all'; _mmQueryFrom = ''; _mmQueryTo = ''; _mmQueryAuthor = 'all';
const inp = $('#mmSearchInput'); if (inp) inp.value = '';
const clr = $('#mmSearchClear'); if (clr) clr.hidden = true;
ssh.hidden = true; _mmSearchSyncUI(); _momentsKey = ''; renderMoments();
_mmSearchNote();
return;
}
const fld = e.target.closest('[data-mm-sfield]');
if (fld) { _mmQueryField = fld.dataset.mmSfield || 'all'; _mmSearchSyncUI(); _momentsKey = ''; renderMoments(); _mmSearchNote(); return; }
const tm = e.target.closest('[data-mm-stime]');
if (tm) { _mmQueryTime = tm.dataset.mmStime || 'all'; _mmSearchSyncUI(); _momentsKey = ''; renderMoments(); _mmSearchNote(); return; }
const au = e.target.closest('[data-mm-sauthor]');
if (au) { _mmQueryAuthor = au.dataset.mmSauthor || 'all'; _mmSearchSyncUI(); _momentsKey = ''; renderMoments(); _mmSearchNote(); return; }
if (e.target.closest('#mmSearchExact')) {
_mmQueryExact = !_mmQueryExact; _mmSearchSyncUI(); _momentsKey = ''; renderMoments(); _mmSearchNote(); return;
}
if (e.target.closest('#mmSearchReset')) {
_mmQuery = ''; _mmQueryExact = false; _mmQueryField = 'all'; _mmQueryTime = 'all';
_mmQueryFrom = ''; _mmQueryTo = ''; _mmQueryAuthor = 'all';
const inp = $('#mmSearchInput'); if (inp) inp.value = '';
_mmSearchSyncUI(); _momentsKey = ''; renderMoments(); _mmSearchNote(); return;
}
});
const sinp = $('#mmSearchInput');
if (sinp) {
const _mmSearchKick = function () {
if (sinp.__mmComp) return;
_mmQuery = sinp.value;
const clr = $('#mmSearchClear'); if (clr) clr.hidden = !sinp.value.trim();
if (_mmSearchDeb) clearTimeout(_mmSearchDeb);
_mmSearchDeb = setTimeout(function () {
_mmSearchDeb = null;
_momentsKey = '';
renderMoments();
_mmSearchNote();
}, 160);
};
sinp.addEventListener('compositionstart', function () { sinp.__mmComp = true; });
sinp.addEventListener('compositionend', function () { sinp.__mmComp = false; _mmSearchKick(); });
sinp.addEventListener('input', function (e) {
if (sinp.__mmComp || (e && e.isComposing)) return;
_mmSearchKick();
});
}
['#mmSearchFrom', '#mmSearchTo'].forEach(sel => {
const el = $(sel);
if (!el) return;
el.addEventListener('change', () => {
_mmQueryFrom = ($('#mmSearchFrom') || {}).value || '';
_mmQueryTo = ($('#mmSearchTo') || {}).value || '';
_mmQueryTime = 'custom';
_mmSearchSyncUI(); _momentsKey = ''; renderMoments(); _mmSearchNote();
});
});
const nbox = $('#momentNotices');
if (nbox) nbox.addEventListener('click', e => {
const row = e.target.closest('[data-jump]');
if (!row) return;
const id = row.dataset.jump;
const n = (data.momentNotices || []).find(x => String(x.id) === String(row.dataset.nid));
if (n) { n.seen = true; save(); }
if (n && momentNoticesUnread() === 0) updateHomeIndex();
const sheet = $('#mmNoticeSheet'); if (sheet) sheet.hidden = true;
openMomentById(id);
renderMomentNotices();
});
}
const host = $('#momentsView');
if (!host) return;
if (host.dataset.mmUiBound === '1') return;
host.dataset.mmUiBound = '1';
const fab = $('#newMoment'); if (fab) fab.onclick = () => openMomentComposer('publish');
const close = $('#momentModalClose'); if (close) close.onclick = closeMomentComposer;
const mi = $('#momentModalInput');
const mc = $('#momentModalCount');
if (mi) mi.oninput = () => { if (mc) { mc.textContent = mi.value.length + ' / 500'; mc.hidden = mi.value.length < 400; } };
const mask = $('#momentModalMask');
if (mask) mask.onclick = e => { if (e.target === mask) closeMomentComposer(); };
const sbtn = $('#momentStickerBtn');
if (sbtn) sbtn.onclick = () => {
const g = $('#momentStickerGrid'); if (!g) return;
if (!g.hidden) {
_mmGridToken++; g.innerHTML = ''; _mmGridSrcs = []; g.hidden = true;
return;
}
buildMomentStickerGrid(); g.hidden = false;
};
const grid = $('#momentStickerGrid');
if (grid) grid.onclick = e => {
const img = e.target.closest('img[data-si]');
if (!img) return;
const src = _mmGridSrcs[+img.dataset.si];
if (!src) return;
if (_momentComposer.mode === 'comment' || _momentComposer.mode === 'reply') {
_momentComposer.sticker = src;
_mmSyncPicker();
_mmGridToken++; grid.innerHTML = ''; _mmGridSrcs = []; grid.hidden = true;
return;
}
if (_momentComposer.imgs.length >= MM_MAX_IMGS) { showToast('最多 ' + MM_MAX_IMGS + ' 张'); return; }
_momentComposer.imgs.push(src);
_mmSyncPicker();
_mmGridToken++; grid.innerHTML = ''; _mmGridSrcs = []; grid.hidden = true;
};
const ibtn = $('#momentImageBtn');
if (ibtn) ibtn.onclick = () => $('#momentImageInput') && $('#momentImageInput').click();
const iin = $('#momentImageInput');
if (iin) iin.onchange = async e => {
const files = Array.from(e.target.files || []);
e.target.value = '';
if (!files.length) return;
if (_momentComposer.mode === 'comment' || _momentComposer.mode === 'reply') {
const img = await fileData(files[0], 800, 0.86);
if (img) { _momentComposer.sticker = img; _mmSyncPicker(); }
if (files.length > 1) showToast('评论只放一张图，多出的没加进来');
return;
}
let dropped = 0;
for (const f of files) {
if (_momentComposer.imgs.length >= MM_MAX_IMGS) { dropped++; continue; }
const img = await fileData(f, 800, 0.86);
if (img) _momentComposer.imgs.push(img);
}
if (dropped) showToast('最多 ' + MM_MAX_IMGS + ' 张，多出的没加进来');
if (files.length && _momentComposer.imgs.length) { _momentComposer.video = ''; _momentComposer.vposter = ''; _momentComposer.vdur = 0; }
_mmSyncPicker();
};
const cin = $('#momentCommentImageInput');
if (cin) cin.onchange = async e => {
const f = (e.target.files || [])[0];
e.target.value = '';
const d = _mmCmtDraft;
if (!f || !d) return;
const img = await fileData(f, 800, 0.86);
if (img && _mmCmtDraft === d) { d.sticker = img; _mmCmtSyncPv(); }
};
const vbtn = $('#momentVideoBtn');
if (vbtn) vbtn.onclick = () => $('#momentVideoInput') && $('#momentVideoInput').click();
const vin = $('#momentVideoInput');
if (vin) vin.onchange = async e => {
const f = (e.target.files || [])[0];
e.target.value = '';
if (!f) return;
if (!(_momentComposer.mode === 'publish' || _momentComposer.mode === 'edit')) return;
const v = await videoData(f);
if (!v) return;
_momentComposer.video = v.src;
_momentComposer.vposter = v.poster || '';
_momentComposer.vdur = v.dur || 0;
if (_momentComposer.imgs.length) _momentComposer.imgs = [];
_mmSyncPicker();
};
const submit = $('#momentModalSubmit');
if (submit) submit.onclick = async () => {
const text = $('#momentModalInput').value.trim();
const { mode, momentId, commentId, imgs, sticker, video, vposter, vdur } = _momentComposer;
if (!text && !imgs.length && !sticker && !video) { showToast('写点什么或放一张图'); return; }
if (mode === 'publish') {
const m = addMoment('me', { text, imgs, video, vposter, vdur });
await save();
_mmClearDraft();
const mi = $('#momentModalInput'); if (mi) mi.value = '';
closeMomentComposer();
_mmFilter = 'all'; _mmBucket = 'all';
renderMoments();
schedulePartnerReactions(m.id);
} else if (mode === 'edit') {
const m = _findMoment(momentId);
if (!m) { showToast('这条已经不在了'); closeMomentComposer(); _momentsKey = ''; renderMoments(); return; }
const oldVid = m.video || '';
m.text = text;
m.imgs = imgs.slice();
m.thumbs = [];
m.video = video || '';
m.vposter = vposter || '';
m.vdur = Number(vdur) || 0;
if (m.video) m.imgs = [];
await save();
_mmThumbLate(m);
if (oldVid && oldVid !== m.video && typeof videoDrop === 'function') videoDrop(oldVid);
closeMomentComposer();
_momentsKey = '';
renderMoments();
showToast('已保存');
return;
} else if (mode === 'comment') {
addComment(momentId, 'me', { text, sticker });
closeMomentComposer();
scheduleCommentResponse(momentId);
} else {
const my = addComment(momentId, 'me', { text, sticker }, commentId);
closeMomentComposer();
if (my) scheduleReplyResponse(momentId, my.id, commentId);
}
};
const list = host;
if (list) list.addEventListener('click', e => {
const yh = e.target.closest('[data-mmy]');
if (yh) { _mmYearToggle(yh); return; }
const bh = e.target.closest('[data-mmbh]');
if (bh) { _mmBucketToggle(host, bh); return; }
const cbarSend = e.target.closest('[data-cmt-send]');
if (cbarSend) { submitMomentComment(); return; }
const cbarClose = e.target.closest('[data-cmt-close]');
if (cbarClose) { closeMomentComment(); return; }
const cbarStk = e.target.closest('[data-cmt-sticker]');
if (cbarStk) { _mmCmtToggleStickers(); return; }
const cbarImg = e.target.closest('[data-cmt-image]');
if (cbarImg) { const inp = $('#momentCommentImageInput'); if (inp) inp.click(); return; }
const cbarRm = e.target.closest('[data-cmt-rmstk]');
if (cbarRm) { _mmCmtRemoveSticker(); return; }
const cbarPick = e.target.closest('[data-cmt-stk-pick]');
if (cbarPick) { _mmCmtPickSticker(+cbarPick.dataset.cmtStkPick); return; }
const cmore = e.target.closest('[data-cmore]');
if (cmore) { _mmCmtOpen[cmore.dataset.cmore] = !_mmCmtOpen[cmore.dataset.cmore]; _momentsKey = ''; renderMoments(); return; }
const more = e.target.closest('[data-more]');
if (more) { _mmMore(more.dataset.more); return; }
const who = e.target.closest('[data-who]');
if (who) {
const w = who.dataset.who;
if (!w) return;
const next = (w === _mmFilter) ? 'all' : w;
_mmFilter = next;
_momentsKey = '';
renderMoments();
return;
}
const goCards = e.target.closest('[data-mm-cards]');
if (goCards) { _mmGoCards(); return; }
const likeBtn = e.target.closest('[data-like]');
if (likeBtn) {
const m = _findMoment(likeBtn.dataset.like);
if (!m) return;
const on = _mmToggleLike(m.id, 'me');
if (on) _mmLikePop = String(m.id);
if (on && m.author !== 'me') scheduleReturnLike(m.author);
_momentsKey = '';
renderMoments();
return;
}
const colBtn = e.target.closest('[data-collect]');
if (colBtn) {
const m = _findMoment(colBtn.dataset.collect);
if (m && typeof collectFeed === 'function') collectFeed(m);
_momentsKey = '';
renderMoments();
return;
}
const pinBtn = e.target.closest('[data-pin]');
if (pinBtn) {
const m = _findMoment(pinBtn.dataset.pin);
if (!m || m.author !== 'me') return;
const next = !(m.pin === true);
(data.moments || []).forEach(x => { if (x && x.author === 'me') x.pin = false; });
if (next) m.pin = true; else delete m.pin;
save();
_momentsKey = '';
renderMoments();
return;
}
const clikeBtn = e.target.closest('[data-clike]');
if (clikeBtn) {
const on = _mmToggleCommentLike(clikeBtn.dataset.clike, clikeBtn.dataset.clikeCid, 'me');
if (on) {
const mm = _findMoment(clikeBtn.dataset.clike);
const cc = mm && (mm.comments || []).find(x => String(x.id) === String(clikeBtn.dataset.clikeCid));
if (mm && cc && cc.author !== 'me') scheduleCommentReturnLike(mm.id, cc.author);
}
_momentsKey = '';
renderMoments();
return;
}
const editBtn = e.target.closest('[data-edit]');
if (editBtn) { openMomentComposer('edit', editBtn.dataset.edit); return; }
const delBtn = e.target.closest('[data-del]');
if (delBtn) {
const id = delBtn.dataset.del;
openModal('删除这条朋友圈', '', () => {
const gone = _findMoment(id);
if (gone && gone.video) videoDrop(gone.video);
data.moments = (data.moments || []).filter(x => String(x.id) !== String(id));
data.momentNotices = (data.momentNotices || []).filter(n => String(n.momentId) !== String(id));
save();
_momentsKey = '';
renderMoments();
}, { noInput: true, staticText: '删除后找不回来。', okText: '删除', danger: true });
return;
}
const cb = e.target.closest('[data-comment-btn]');
if (cb) {
const cid = e.target.closest('.mp-cmt');
const card = cb.closest('.moment-post');
const m = card ? _findMoment(card.dataset.mid) : null;
if (cid && m) {
const cm = (m.comments || []).find(x => String(x.id) === String(cid.dataset.cid));
if (cm) { openMomentComment(m.id, cm.id); return; }
}
openMomentComment(m ? m.id : cb.dataset.commentBtn, null);
return;
}
const cancel = e.target.closest('[data-stk-cancel]');
if (cancel) { _mmCancelPick(); return; }
const sbtn = e.target.closest('[data-sticker]');
if (sbtn) { openMmStickerPanel(sbtn.dataset.sticker); return; }
if (_mmPick) {
const ph = e.target.closest('.mp-photos');
if (ph) {
const r = ph.getBoundingClientRect();
if (r.width > 0 && r.height > 0) {
const x = Math.min(90, Math.max(4, (e.clientX - r.left) / r.width * 100));
const y = Math.min(90, Math.max(6, (e.clientY - r.top) / r.height * 100));
_mmPlacePick(Math.round(x * 10) / 10, Math.round(y * 10) / 10);
}
return;
}
}
const stkBtn = e.target.closest('[data-stk]');
if (stkBtn) {
const card = stkBtn.closest('.moment-post');
if (card) openMmStickerView(card.dataset.mid, +stkBtn.dataset.stk);
return;
}
const photo = e.target.closest('.mp-cell');
if (photo) {
const img = photo.querySelector('img');
if (img) {
if (img.getAttribute('data-imk')) {
if (typeof retryChatImg === 'function') retryChatImg(img);
return;
}
const card = photo.closest('.moment-post');
const m = card ? _findMoment(card.dataset.mid) : null;
const src = img.getAttribute('data-full') || img.getAttribute('src');
const group = m ? _mmImgsOf(m).slice(0, MM_MAX_IMGS) : null;
const i = group ? group.indexOf(src) : -1;
openLightbox(src, (group && group.length > 1) ? group : null, i);
}
}
});
if (list) list.addEventListener('input', e => {
if (_mmCmtDraft && e.target.classList && e.target.classList.contains('mp-cmt-in')) _mmCmtDraft.text = e.target.value;
});
if (list) list.addEventListener('keydown', e => {
if (!_mmCmtDraft || !e.target.classList || !e.target.classList.contains('mp-cmt-in')) return;
if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229) {
e.preventDefault();
submitMomentComment();
}
});
const tb = $('#mmTimeBtn');
if (tb) tb.onclick = () => { renderMoments(); const sh = $('#mmTimeSheet'); if (sh) sh.hidden = false; };
const sb = $('#mmSearchBtn');
if (sb) sb.onclick = () => {
const sh = $('#mmSearchSheet'); if (!sh) return;
sh.hidden = false;
const inp = $('#mmSearchInput');
if (inp) { inp.value = _mmQuery || ''; setTimeout(() => { try { inp.focus(); } catch (e) {} }, 30); }
_mmSearchSyncUI();
_mmSearchNote();
};
const nb = $('#mmNoticeBtn');
if (nb) nb.onclick = () => {
const sheet = $('#mmNoticeSheet');
if (!sheet) return;
sheet.hidden = !sheet.hidden;
if (!sheet.hidden) { renderMomentNotices(); markNoticesSeen(); }
};
if (list) {
let queued = 0;
list.addEventListener('scroll', () => {
if (queued) return;
queued = requestAnimationFrame(() => {
queued = 0;
const vh = list.clientHeight || window.innerHeight;
const btns = list.querySelectorAll('.mp-more-btn');
for (let i = 0; i < btns.length; i++) {
if (btns[i].getBoundingClientRect().top <= vh * 1.5) { _mmMore(btns[i].dataset.more); return; }
}
});
}, { passive: true });
}
}
_bindMomentUI();
_mmImgApply();
_bindMmStkViewUI();
var _mmScope = 'default';
var MM_SET_NUM = [
['publishProbability', 0, 100], ['dailyMaxMoments', 0, 99],
['minPublishIntervalMin', 1, 1440], ['maxPublishIntervalMin', 1, 1440], ['publishCooldownMin', 0, 1440],
['minCardsInMoment', 1, 99], ['maxCardsInMoment', 1, 99],
['useKaomojiProb', 0, 100], ['useEmojiProb', 0, 100], ['useStickerProb', 0, 100], ['useImageProb', 0, 100],
['multiCardProbability', 0, 100], ['maxCardsInComment', 1, 20],
['useStickerInComment', 0, 100], ['useImageInComment', 0, 100],
['useKaomojiInComment', 0, 100], ['useEmojiInComment', 0, 100],
['taCommentOnMyPostProbability', 0, 100],
['taStickerProbability', 0, 100], ['taStickerMinSec', 1, 3600], ['taStickerMaxSec', 1, 3600],
['stickerReplyProbability', 0, 100], ['stickerReplyMinSec', 1, 3600], ['stickerReplyMaxSec', 1, 3600],
['likeProbability', 0, 100], ['likeMinSec', 1, 3600], ['likeMaxSec', 1, 3600],
['commentProbability', 0, 100], ['commentMinSec', 1, 3600], ['commentMaxSec', 1, 3600],
['replyProbability', 0, 100], ['replyMinSec', 1, 3600], ['replyMaxSec', 1, 3600],
['returnLikeProbability', 0, 100], ['taCollectProb', 0, 100],
['shotChatProb', 0, 100], ['shotDailyMax', 0, 99], ['shotCooldownMin', 0, 1440],
['shotCapMin', 1, 9], ['shotCapMax', 1, 9]
];
var MM_SET_ID = {
publishProbability: 'mmPublishProb', dailyMaxMoments: 'mmDailyMax',
minPublishIntervalMin: 'mmMinInterval', maxPublishIntervalMin: 'mmMaxInterval', publishCooldownMin: 'mmCooldown',
minCardsInMoment: 'mmMinCards', maxCardsInMoment: 'mmMaxCards',
useKaomojiProb: 'mmKaomojiProb', useEmojiProb: 'mmEmojiProb', useStickerProb: 'mmStickerProb', useImageProb: 'mmImageProb',
multiCardProbability: 'mmMultiCardProb', maxCardsInComment: 'mmMaxCardsInComment', useStickerInComment: 'mmCommentStickerProb',
useImageInComment: 'mmCommentImageProb',
useKaomojiInComment: 'mmCommentKaomojiProb', useEmojiInComment: 'mmCommentEmojiProb',
taCommentOnMyPostProbability: 'mmTaCommentPostProb',
taStickerProbability: 'mmTaStickerProb', taStickerMinSec: 'mmTaStickerMin', taStickerMaxSec: 'mmTaStickerMax',
stickerReplyProbability: 'mmStickerReplyProb', stickerReplyMinSec: 'mmStickerReplyMin', stickerReplyMaxSec: 'mmStickerReplyMax',
likeProbability: 'mmLikeProb', likeMinSec: 'mmLikeMin', likeMaxSec: 'mmLikeMax',
commentProbability: 'mmCommentProb', commentMinSec: 'mmCommentMin', commentMaxSec: 'mmCommentMax',
replyProbability: 'mmReplyProb', replyMinSec: 'mmReplyMin', replyMaxSec: 'mmReplyMax',
returnLikeProbability: 'mmReturnLikeProb', taCollectProb: 'mmTaCollectProb',
shotChatProb: 'mmShotChatProb', shotDailyMax: 'mmShotDailyMax', shotCooldownMin: 'mmShotCooldown',
shotCapMin: 'mmShotCapMin', shotCapMax: 'mmShotCapMax'
};
function _mmPostCatsShown(cid) {
const known = (typeof CARD_CATEGORIES !== 'undefined' && Array.isArray(CARD_CATEGORIES)) ? CARD_CATEGORIES : [];
const has = new Set();
(data.groups || []).forEach(g => { if (g && g.category && (g.cards || []).some(c => !cardIsOff(g, c) && cardText(c))) has.add(g.category); });
const out = [];
MM_POSTC_OK_CATS.forEach(c => { if (known.includes(c) && (has.has(c) || c === '主字卡')) out.push(c); });
return out;
}
function renderMmPostCats() {
const box = $('#mmPostCats');
if (!box) return;
const cid = _mmScopeCid();
const rawCats = _mmPostCatsRaw(cid);
const eff = _mmPostCategories(cid);
const fallbackUsed = !eff.some(c => rawCats.indexOf(c) >= 0);
const on = new Set(fallbackUsed ? eff : rawCats);
const cats = _mmPostCatsShown(cid);
box.innerHTML = cats.map(c => {
const active = on.has(c);
const n = momentPool(c, cid).length;
return `<button type="button" class="mc-chip mm-postcat${active ? ' on' : ''}" data-mm-postcat="${escapeHTML(c)}" aria-pressed="${active ? 'true' : 'false'}">${escapeHTML(c)}${n ? ' · ' + n : ''}</button>`;
}).join('');
const note = $('#mmPostCatsNote');
if (note) {
const total = momentPool(eff, cid).length;
note.textContent = total
? (fallbackUsed
? ('勾的分类暂时取不到词，先用「' + eff.join('、') + '」里 ' + total + ' 张能说出口；去字卡库或勾回那几本。')
: ('这一面此刻会从「' + eff.join('、') + '」里取词，共 ' + total + ' 张能说出口。只勾「主字卡」＝与旧版一样。'))
: '勾的这几本都是空的——TA 发不出圈。去字卡库给它们补几张，或勾回「主字卡」。';
}
}
function _mmScopeCid() { return _mmScope === 'default' ? null : _mmScope; }
function _mmScopeWho() { return _mmScope === 'default' ? 'me' : _mmScope; }
function renderMomentsSettings() {
const sheet = $('#mmSetSheet');
if (!sheet) return;
const cid = _mmScopeCid();
const s = _mmCfg(cid);
MM_SET_NUM.forEach(([k, min, max]) => {
const el = $('#' + MM_SET_ID[k]);
if (!el) return;
el.min = min; el.max = max;
const v = Number(s[k]);
window.setNumSafe(el, isFinite(v) && String(s[k]) !== '' ? v : Number(defaults.momentsSettings[k]), defaults.momentsSettings[k]);
});
const en = $('#mmPostEnabled');
if (en) en.checked = s.postEnabled !== false;
const shEn = $('#mmShotEnabled');
if (shEn) shEn.checked = s.shotEnabled !== false;
const scSys = $('#mmShotCapSysOn'); if (scSys) scSys.checked = s.shotCapSysOn !== false;
const scOwn = $('#mmShotCapOwnOn'); if (scOwn) scOwn.checked = s.shotCapOwnOn === true;
const scChat = $('#mmShotCapChatOn'); if (scChat) scChat.checked = s.shotCapChatOn !== false;
const pop = $('#mmPopup');
if (pop) pop.checked = (data.momentsSettings || {}).momentPopup !== false;
const own = $('#mmOwnersSet');
if (own) {
const over = data.momentsBy || {};
const walls = data.momentWalls || {};
own.innerHTML = [{ id: 'default', n: '默认' }].concat(_mmPeople().map(c => {
const w = walls[c.id] || {};
const tag = (over[c.id] ? ' · 已调' : '') + (w.cover ? ' · 有封面' : '') + (w.avatar ? ' · 有头像' : '') + (w.name ? ' · 有昵称' : '');
return { id: c.id, n: fixedNameOf(c) + tag };
}))
.map(o => `<button type="button" class="mm-ow${_mmScope === o.id ? ' on' : ''}" data-mm-scope="${escapeHTML(o.id)}">${escapeHTML(o.n)}</button>`).join('');
}
const who = _mmScopeWho();
const ow = _mmWallOverride(who);
const face = _mmChatFace(who);
const eff = _mmWallOf(who);
const clr2 = $('#mcClearCover'); if (clr2) clr2.hidden = !ow.cover;
_mmCoverEcho();
_mmImgEcho();
const clrAv = $('#mcClearAvatar'); if (clrAv) clrAv.hidden = !ow.avatar;
const faceT = $('#mmFaceT'); if (faceT) faceT.textContent = who === 'me' ? '我的昵称与头像' : (face.name || '这一位') + ' 的昵称与头像';
const pv = $('#mmWallAvPv');
if (pv) pv.innerHTML = avatarHTML(eff.avatar, eff.name);
const nameIn = $('#mmWallName');
if (nameIn) {
nameIn.value = ow.name;
nameIn.dataset.who = who;
nameIn.placeholder = '留空＝跟随聊天里的「' + face.name + '」';
}
const wallNote = $('#mmWallNote');
if (wallNote) wallNote.textContent = who === 'me'
? '这一格是【我自己那一面】：这里换上的昵称/头像/封面只出现在朋友圈这一页（顶部那一屏与我发的每一条）。留空／不传＝跟随聊天里那份，聊天那边一个字不动。'
: taLabel('这一格是【他那一面】：这里换上的昵称/头像/封面只出现在朋友圈这一页（顶部那一屏∶他发的动态∶评论区∶点赞名单∶提醒簿）。留空／不传＝跟随聊天里那份，聊天那边一个字不动。要给另一位设，先在上面选到那一位。', who);
const pend = $('#mmPendingNote');
if (pend) {
const n = (data._momentReactions || []).filter(x => x && (x.kind === 'comment' || x.kind === 'reply')).length;
pend.textContent = n ? ('此刻还有 ' + n + ' 条回应排在路上：到点由 TA 自己落地，中间关掉页面也不会丢。') : '';
pend.hidden = !n;
}
const note = $('#mmScopeNote');
if (note) note.textContent = cid
? '只调这一位：没动过的格子跟随「默认」那一列；把某格填成与默认相同的值＝这一格恢复跟随。'
: taLabel('这一列是所有 TA 的默认值；单独调过的人记在他自己那一格。', '');
if (typeof renderShapeButtons === 'function') renderShapeButtons();
renderMmPostCats();
_mmShotCapPaint();
_mmTestPaint();
}
function _mmTestTargetCid() {
const people = _mmPeople();
if (!people.length) return '';
if (_mmScope && _mmScope !== 'default' && people.some(c => c.id === _mmScope)) return _mmScope;
return people[0].id;
}
function _mmTestPaint() {
const note = $('#mmTestNote');
if (!note) return;
const c = (data.contacts || []).find(x => x && x.id === _mmTestTargetCid() && x.kind !== 'group');
if (!c) { note.textContent = '还没有联系人——先在通讯录里建一位再来试发。'; return; }
const msgs = (data.chats && data.chats[c.id] && data.chats[c.id].msgs) || [];
const n = msgs.filter(m => m && (m.from === 'me' || m.from === 'partner')
&& String(typeof m.text === 'string' ? m.text : (typeof msgTextOf === 'function' ? msgTextOf(m.text) : '')).trim()).length;
note.textContent = '当前发给：' + fixedNameOf(c) + '。上面选「默认」时发第一位；想换人先在上面选中那一位。普通朋友圈按现有取词与配图概率拼一条；截图聊天记录取最近 6 句文字（现在有 ' + n + ' 句文字可截）按 TA 视角截图并沿用截图配文来源。两条都会真发进朋友圈。';
}
function _mmRunTestPost(kind) {
const cid = _mmTestTargetCid();
const c = (data.contacts || []).find(x => x && x.id === cid && x.kind !== 'group');
if (!cid || !c) { showToast('还没有联系人'); return; }
if (typeof featOff === 'function' && featOff('moments')) { showToast('朋友圈功能已收起'); return; }
if (kind === 'shot') {
const shot = _mmShotCapture(cid);
if (!shot) { showToast('这位的聊天里还没有文字消息可以截'); return; }
const content = { text: composeShotCaption(cid), imgs: [], shot: shot, test: true };
const m = addMoment(cid, content);
_mmShotEnrich(cid, shot);
_mmMomentPointer(cid, m);
closeMomentsSettings();
_mmFilter = 'all'; _mmBucket = 'all'; _momentsKey = '';
renderMoments();
try { save(); } catch (e) {}
try { notifyMomentActivity('post', Object.assign({ momentId: m.id }, content), cid); } catch (e) {}
showToast('已让 ' + momentName(cid) + ' 发了一条截图朋友圈');
return;
}
const content = composeMomentText(cid);
if (!content) { showToast('这位现在没有可用字卡发圈（去字卡库放几张主字卡或换取词分类）'); return; }
content.test = true;
const m = addMoment(cid, content);
_mmMomentPointer(cid, m);
closeMomentsSettings();
_mmFilter = 'all'; _mmBucket = 'all'; _momentsKey = '';
renderMoments();
try { save(); } catch (e) {}
try { notifyMomentActivity('post', Object.assign({ momentId: m.id }, content), cid); } catch (e) {}
showToast('已让 ' + momentName(cid) + ' 发了一条普通朋友圈');
}
function _mmShotCapPaint() {
const note = $('#mmShotCapNote');
if (!note) return;
const cid = _mmScopeCid();
const s = _mmCfg(cid);
const nSys = _mmShotCapSysPool(cid).length;
const nOwn = _mmShotCapOwnPool(cid).length;
const nChat = _mmShotCapChatPool(cid).length;
const onSys = s.shotCapSysOn !== false;
const onOwn = s.shotCapOwnOn === true;
const onChat = s.shotCapChatOn !== false;
const sel = (onSys ? nSys : 0) + (onOwn ? nOwn : 0) + (onChat ? nChat : 0);
let txt = '当前可用：系统预设字卡 ' + nSys + ' 张 · 自行添加字卡 ' + nOwn + ' 张 · 聊天字卡 ' + nChat + ' 张。';
let warn = false;
if (!onSys && !onOwn && !onChat) { txt += '一个来源都没勾＝只发截图、不配文案。'; warn = true; }
else if (sel <= 0) { txt += '勾选的来源里都没有可用字卡——截图会只发图、不配文案；去字卡库补几张，或换一个来源勾。'; warn = true; }
else if (nOwn <= 0) { txt += (onOwn ? '自行添加字卡还是 0 张，去下面添加自己的句子。' : '自行添加字卡还没有（需要的话勾上并去下面添加）。'); }
note.textContent = txt;
note.classList.toggle('mm-cap-warn', warn);
}
function _mmOpenShotCapLib() {
if (typeof data === 'undefined' || !data) return;
const cat = (typeof SHOT_CAPTION_CATEGORY !== 'undefined') ? SHOT_CAPTION_CATEGORY : MM_SHOT_CAP_GROUP;
if (typeof currentCardsTab !== 'undefined') currentCardsTab = cat;
if (typeof saveCardsTab === 'function') saveCardsTab(cat);
if (typeof groupSearch !== 'undefined' && groupSearch) groupSearch = '';
if (typeof cardsSelectGroup === 'function') cardsSelectGroup(-1, '');
if (typeof showView === 'function') showView('cards', true);
if (typeof renderGroups === 'function') { try { renderGroups(); } catch (e) {} }
}
function _mmOpenShotCapSys() {
if (typeof currentSysCardsTab !== 'undefined') currentSysCardsTab = '朋友圈';
if (typeof cardsSelectGroup === 'function') cardsSelectGroup(-1, '');
if (typeof showView === 'function') showView('syscards', true);
if (typeof renderSysCards === 'function') { try { renderSysCards(); } catch (e) {} }
}
function _mmShotOffAll() {
if (!data.momentsSettings || typeof data.momentsSettings !== 'object') data.momentsSettings = JSON.parse(JSON.stringify(defaults.momentsSettings));
data.momentsSettings.shotEnabled = false;
if (data.momentsBy && typeof data.momentsBy === 'object') {
Object.keys(data.momentsBy).forEach(cid => {
const one = data.momentsBy[cid];
if (!one || typeof one !== 'object') return;
delete one.shotEnabled;
if (!Object.keys(one).length) delete data.momentsBy[cid];
});
}
save();
renderMomentsSettings();
try { showToast('已关闭所有联系人的截图发朋友圈'); } catch (e) {}
}
function saveMomentsNow() {
const cid = _mmScopeCid();
const src = _mmCfg(cid);
const patch = {};
MM_SET_NUM.forEach(([k, min, max]) => {
const el = $('#' + MM_SET_ID[k]);
if (!el) return;
const raw = numInputText(el.value);
if (raw === '') return;
let v = Math.floor(Number(raw));
if (!isFinite(v)) return;
v = Math.min(max, Math.max(min, v));
patch[k] = v;
window.setNumSafe(el, v);
});
const en = $('#mmPostEnabled');
if (en) patch.postEnabled = en.checked;
const shEn = $('#mmShotEnabled');
if (shEn) patch.shotEnabled = !!shEn.checked;
const scSys = $('#mmShotCapSysOn'); if (scSys) patch.shotCapSysOn = !!scSys.checked;
const scOwn = $('#mmShotCapOwnOn'); if (scOwn) patch.shotCapOwnOn = !!scOwn.checked;
const scChat = $('#mmShotCapChatOn'); if (scChat) patch.shotCapChatOn = !!scChat.checked;
if (patch.minPublishIntervalMin != null && patch.maxPublishIntervalMin == null)
patch.maxPublishIntervalMin = Math.max(patch.minPublishIntervalMin, Number(src.maxPublishIntervalMin) || defaults.momentsSettings.maxPublishIntervalMin);
if (patch.maxPublishIntervalMin != null && patch.minPublishIntervalMin == null)
patch.minPublishIntervalMin = Math.min(patch.maxPublishIntervalMin, Number(src.minPublishIntervalMin) || defaults.momentsSettings.minPublishIntervalMin);
if (patch.minPublishIntervalMin != null && patch.maxPublishIntervalMin != null && patch.maxPublishIntervalMin < patch.minPublishIntervalMin)
patch.maxPublishIntervalMin = patch.minPublishIntervalMin;
if (patch.minCardsInMoment != null && patch.maxCardsInMoment == null)
patch.maxCardsInMoment = Math.max(patch.minCardsInMoment, Number(src.maxCardsInMoment) || defaults.momentsSettings.maxCardsInMoment);
if (patch.maxCardsInMoment != null && patch.minCardsInMoment == null)
patch.minCardsInMoment = Math.min(patch.maxCardsInMoment, Number(src.minCardsInMoment) || defaults.momentsSettings.minCardsInMoment);
if (patch.minCardsInMoment != null && patch.maxCardsInMoment != null && patch.maxCardsInMoment < patch.minCardsInMoment)
patch.maxCardsInMoment = patch.minCardsInMoment;
if (patch.shotCapMin != null && patch.shotCapMax == null)
patch.shotCapMax = Math.max(patch.shotCapMin, Number(src.shotCapMax) || defaults.momentsSettings.shotCapMax);
if (patch.shotCapMax != null && patch.shotCapMin == null)
patch.shotCapMin = Math.min(patch.shotCapMax, Number(src.shotCapMin) || defaults.momentsSettings.shotCapMin);
if (patch.shotCapMin != null && patch.shotCapMax != null && patch.shotCapMax < patch.shotCapMin)
patch.shotCapMax = patch.shotCapMin;
if (patch.likeMinSec != null && patch.likeMaxSec == null) patch.likeMaxSec = Math.max(patch.likeMinSec, Number(src.likeMaxSec) || 120);
if (patch.likeMaxSec != null && patch.likeMinSec == null) patch.likeMinSec = Math.min(patch.likeMaxSec, Number(src.likeMinSec) || 2);
if (patch.likeMinSec != null && patch.likeMaxSec != null && patch.likeMaxSec < patch.likeMinSec) patch.likeMaxSec = patch.likeMinSec;
if (patch.commentMinSec != null && patch.commentMaxSec == null) patch.commentMaxSec = Math.max(patch.commentMinSec, Number(src.commentMaxSec) || 180);
if (patch.commentMaxSec != null && patch.commentMinSec == null) patch.commentMinSec = Math.min(patch.commentMaxSec, Number(src.commentMinSec) || 3);
if (patch.commentMinSec != null && patch.commentMaxSec != null && patch.commentMaxSec < patch.commentMinSec) patch.commentMaxSec = patch.commentMinSec;
if (patch.replyMinSec != null && patch.replyMaxSec == null) patch.replyMaxSec = Math.max(patch.replyMinSec, Number(src.replyMaxSec) || 120);
if (patch.replyMaxSec != null && patch.replyMinSec == null) patch.replyMinSec = Math.min(patch.replyMaxSec, Number(src.replyMinSec) || 2);
if (patch.replyMinSec != null && patch.replyMaxSec != null && patch.replyMaxSec < patch.replyMinSec) patch.replyMaxSec = patch.replyMinSec;
if (cid) {
const base = _mmCfg(null);
const own = {};
Object.keys(patch).forEach(k => { own[k] = patch[k] === base[k] ? null : patch[k]; });
_mmSet(cid, own);
} else Object.assign(data.momentsSettings, patch);
const pop = $('#mmPopup');
const popBefore = !!(data.momentsSettings || {}).momentPopup;
if (pop) data.momentsSettings.momentPopup = pop.checked;
save();
const changed = Object.keys(patch).some(k => String(patch[k]) !== String(src[k]))
|| (!!pop && !!pop.checked !== popBefore);
if (changed) autoSaveToast('朋友圈设置已保存');
}
function openMomentsSettings() {
const mask = $('#mmSetMask');
if (!mask) return;
_mmScope = (_mmFilter && _mmFilter !== 'all' && _mmFilter !== 'me' && _mmPeople().some(c => c && c.id === _mmFilter)) ? _mmFilter : 'default';
const body = document.querySelector('#mmSetSheet .fs-sheet-body');
if (body) body.scrollTop = 0;
renderMomentsCover();
renderMomentsSettings();
mask.hidden = false;
mmSetTabSet(_mmSetTab);
}
function closeMomentsSettings() {
const mask = $('#mmSetMask');
if (mask) mask.hidden = true;
}
var _mmSetTab = 'post';
function mmSetTabSet(k) {
const list = ['post', 'react', 'look'];
const key = list.indexOf(k) >= 0 ? k : 'post';
_mmSetTab = key;
const tabs = document.getElementById('mmSetTabs');
if (tabs) {
Array.prototype.forEach.call(tabs.querySelectorAll('[data-mm-set]'), b => {
const on = b.getAttribute('data-mm-set') === key;
b.setAttribute('aria-selected', on ? 'true' : 'false');
});
}
Array.prototype.forEach.call(document.querySelectorAll('#mmSetMask [data-mm-pane]'), p => {
p.hidden = p.getAttribute('data-mm-pane') !== key;
});
const body = document.querySelector('#mmSetSheet .fs-sheet-body');
if (body) body.scrollTop = 0;
}
function _mmBindShell() {
const host = document.getElementById('momentsView');
if (!host) return;
if (host.dataset.mmShellBound === '1') return;
host.dataset.mmShellBound = '1';
_mmGridToken++;
_mmGridSrcs = []; _mmStkItems = []; _mmCmtStkItems = [];
const cg = $('#momentStickerGrid'); if (cg) { cg.innerHTML = ''; cg.hidden = true; }
const sb = $('#mmStkBody'), sc = $('#mmStkScopes'), ss = $('#mmStkSheet');
if (sb) sb.innerHTML = '';
if (sc) { sc.innerHTML = ''; sc.hidden = true; }
if (ss) ss.hidden = true;
const cm = $('#momentModalMask'), cp = $('#momentPv');
if (cm) cm.hidden = true;
if (cp) { cp.innerHTML = ''; cp.hidden = true; }
_momentComposer = { mode: 'publish', momentId: null, commentId: null, imgs: [], sticker: '', video: '', vposter: '', vdur: 0 };
const acts = host.querySelector('.mm-acts');
const topbar = document.querySelector('header.topbar');
if (acts && topbar && acts.parentNode !== topbar) {
topbar.querySelectorAll('.mm-acts').forEach(old => { if (old !== acts) old.remove(); });
topbar.appendChild(acts);
}
const btn = $('#mmSetBtn'); if (btn) btn.onclick = openMomentsSettings;
const tip = $('#mmNewTip'); if (tip) tip.onclick = _mmNewTipJump;
if (host && !host.__mmScrollTipBound) {
host.__mmScrollTipBound = true;
host.addEventListener('scroll', () => {
const t = $('#mmNewTip');
if (t && !t.hidden && host.scrollTop <= 120) t.hidden = true;
}, { passive: true });
}
_bindMomentUI();
_bindMomentsCoverUI();
_bindMmCmtToChatUI(host);
}
if (typeof shellBind === 'function') shellBind('momentsView', _mmBindShell);
_mmBindShell();
(function bindMomentsSettings() {
const close = $('#mmSetClose'); if (close) close.onclick = closeMomentsSettings;
const mask = $('#mmSetMask');
if (mask) mask.addEventListener('click', e => { if (e.target === mask) closeMomentsSettings(); });
const sheet = $('#mmSetSheet');
if (sheet) {
sheet.addEventListener('input', saveMomentsNow);
sheet.addEventListener('change', saveMomentsNow);
sheet.addEventListener('click', e => {
const tb = e.target.closest('#mmTestPost, #mmTestShot');
if (tb) { e.preventDefault(); _mmRunTestPost(tb.id === 'mmTestShot' ? 'shot' : 'post'); return; }
const offAll = e.target.closest('#mmShotOffAll');
if (offAll) { e.preventDefault(); _mmShotOffAll(); return; }
const lb = e.target.closest('[data-mm-img-layout]');
const fb = e.target.closest('[data-mm-img-fit]');
if (!lb && !fb) return;
if (lb) data.momentsImgLayout = ['grid', 'two', 'full'].includes(lb.dataset.mmImgLayout) ? lb.dataset.mmImgLayout : 'grid';
if (fb) data.momentsImgFit = fb.dataset.mmImgFit === 'contain' ? 'contain' : 'cover';
save();
_mmImgApply(); _mmImgEcho();
_momentsKey = ''; renderMoments();
});
}
const own = $('#mmOwnersSet');
if (own) own.addEventListener('click', e => {
const b = e.target.closest('[data-mm-scope]');
if (!b) return;
saveMomentsNow();
_mmScope = b.dataset.mmScope;
_mmFilter = (_mmScope === 'default') ? 'all' : _mmScope;
_momentsKey = '';
renderMomentsSettings();
renderMoments();
});
if (!window.__mmPostCatClickBound) {
window.__mmPostCatClickBound = true;
document.addEventListener('click', e => {
const b = e.target && e.target.closest && e.target.closest('#mmPostCats [data-mm-postcat]');
if (!b) return;
const cid = _mmScopeCid();
const cat = b.dataset.mmPostcat;
const cur = _mmPostCategories(cid).slice();
const i = cur.indexOf(cat);
if (i >= 0) { if (cur.length > 1) cur.splice(i, 1); } else cur.push(cat);
_mmSetPostCats(cid, cur);
renderMmPostCats();
_mmShotCapPaint();
});
}
if (!window.__mmShotCapEntryBound) {
window.__mmShotCapEntryBound = true;
document.addEventListener('click', e => {
const b = e.target && e.target.closest && e.target.closest('#mmShotCapOwnEntry, #mmShotCapSysEntry');
if (!b) return;
e.preventDefault();
try { closeMomentsSettings(); } catch (err) {}
if (b.id === 'mmShotCapSysEntry') _mmOpenShotCapSys();
else _mmOpenShotCapLib();
});
}
const setTabs = $('#mmSetTabs');
if (setTabs && setTabs.dataset.mmBound !== '1') {
setTabs.dataset.mmBound = '1';
setTabs.addEventListener('click', e => {
const b = e.target.closest('[data-mm-set]');
if (b) mmSetTabSet(b.dataset.mmSet);
});
}
const nameIn = $('#mmWallName');
if (nameIn) nameIn.addEventListener('input', () => {
_mmWallSet(nameIn.dataset.who || _mmScopeWho(), { name: nameIn.value.trim() });
_mmFaceRepaint();
});
const pv = $('#momentPv');
if (pv) pv.addEventListener('click', e => {
const rm = e.target.closest('[data-rm]');
if (rm) { _momentComposer.imgs.splice(Number(rm.dataset.rm), 1); _mmSyncPicker(); return; }
if (e.target.closest('[data-rm-stk]')) { _momentComposer.sticker = ''; _mmSyncPicker(); return; }
if (e.target.closest('[data-rm-v]')) { _momentComposer.video = ''; _momentComposer.vposter = ''; _momentComposer.vdur = 0; _mmSyncPicker(); return; }
if (e.target.closest('#momentPvAdd')) { const inp = $('#momentImageInput'); if (inp) inp.click(); }
});
})();
var _momentPopup = $('#momentPopup');
if (_momentPopup) {
const _pc = $('#momentPopupClose');
if (_pc) _pc.onclick = hideMomentPopup;
_momentPopup.addEventListener('click', e => {
if (e.target && e.target.closest && e.target.closest('#momentPopupClose')) return;
_momentPopupJump();
});
_momentPopup.addEventListener('transitionend', () => {
if (_momentPopup.classList.contains('moment-popup-hide')) _momentPopup.hidden = true;
});
}
updateHomeIndex();
(window.__CHUNK_OK__ = window.__CHUNK_OK__ || {})['moments'] = true;
