(() => {
'use strict';
const CFG = {"sbUrl":"https://gkioqeaowmhwblumpxob.supabase.co","anon":"sb_publishable_a1yfmPwEAuRArAAOon1qJg_PkqQrI3Z","wbApi":"https://gkioqeaowmhwblumpxob.supabase.co/functions/v1/wb-api","hd":"wisdomworks.jp","meishiFn":"https://gkioqeaowmhwblumpxob.supabase.co/functions/v1/wb-meishi","yomitori":"https://wenvxqzyhuiulkbesqcv.supabase.co/functions/v1/mb-wb-meishi","wb":"https://wisdomworks-systems.github.io/wb/"};
const HAN = "2026.12.25-fde2a8";
const KYUJI = {
  '髙': '高', '﨑': '崎', '嵜': '崎', '濵': '浜', '濱': '浜', '邊': '辺', '邉': '辺', '齋': '斉', '齊': '斉', '斎': '斉', '澤': '沢', '廣': '広', '國': '国', '嶋': '島', '嶌': '島',
  '眞': '真', '惠': '恵', '德': '徳', '櫻': '桜', '榮': '栄', '瀨': '瀬', '藏': '蔵', '學': '学', '條': '条', '壽': '寿', '龍': '竜', '冨': '富', '曾': '曽', '槇': '槙', '鐵': '鉄',
  '與': '与', '萬': '万', '當': '当', '應': '応', '關': '関', '圓': '円', '彌': '弥', '黑': '黒', '渕': '淵', '𠮷': '吉', '舘': '館', '桒': '桑', '栁': '柳', '靜': '静', '豐': '豊',
  '實': '実', '彥': '彦', '郞': '郎', '內': '内', '會': '会', '增': '増', '緖': '緒', '佛': '仏', '寬': '寛', '淸': '清', '靑': '青', '亞': '亜', '總': '総', '澁': '渋', '檜': '桧',
};
const KYUJI_RE = new RegExp('[' + Object.keys(KYUJI).join('') + ']', 'gu');
const nk = (v) => String(v == null ? '' : v).normalize('NFKC');
const jiSoroe = (v) => nk(v).replace(KYUJI_RE, (c) => KYUJI[c] || c);
const hira = (v) => String(v == null ? '' : v).replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
const digits = (v) => nk(v).replace(/\D/g, '');
const HOJIN = /株式会社|有限会社|合同会社|合資会社|合名会社|一般社団法人|一般財団法人|公益社団法人|公益財団法人|社会福祉法人|学校法人|医療法人(?:社団|財団)?|特定非営利活動法人|独立行政法人|国立大学法人|\((?:株|有|同|社|財|医|資|名|福|学|独)\)/g;
const coN = (v) => jiSoroe(v).replace(HOJIN, '').replace(/[\s・･.,，、。'’`"“”&＆\-‐‑–—―−_/／()（）「」『』【】[\]]/g, '').toLowerCase();
const naN = (v) => jiSoroe(v).replace(/[\s・･.]/g, '').toLowerCase();
const sagasuN = (v) => hira(jiSoroe(v)).toLowerCase();
const NICHI = 864e5;
const p2 = (n) => (n < 10 ? '0' : '') + n;
const ymdOf = (t) => { const d = new Date((t == null ? Date.now() : +t) + 9 * 36e5); return d.getUTCFullYear() + '-' + p2(d.getUTCMonth() + 1) + '-' + p2(d.getUTCDate()); };
const kyou = () => ymdOf();
const hiKa = (hi) => /^\d{4}-\d\d-\d\d$/.test(hi || '');
const hiMs = (hi) => Date.parse(hi + 'T00:00:00+09:00');
const YOUBI = '日月火水木金土';
const youbi = (hi) => YOUBI[new Date(hiMs(hi) + 9 * 36e5).getUTCDay()];
const hm = (iso) => { const d = new Date(Date.parse(iso) + 9 * 36e5); return d.getUTCHours() + ':' + p2(d.getUTCMinutes()); };
function hiLab(hi, nagaku) {
  if (!hiKa(hi)) return '';
  const [y, m, d] = hi.split('-').map(Number);
  return (nagaku || String(y) !== kyou().slice(0, 4) ? y + '/' : '') + m + '/' + d;
}
function maeLab(hi) {
  if (!hiKa(hi)) return '';
  const n = Math.round((hiMs(kyou()) - hiMs(hi)) / NICHI);
  if (n < 0) return n === -1 ? '明日' : -n + '日後';
  if (n === 0) return '今日';
  if (n === 1) return '昨日';
  if (n < 14) return n + '日前';
  if (n < 60) return Math.round(n / 7) + '週間前';
  if (n < 350) return Math.max(2, Math.floor(n / 30.4)) + 'か月前';
  const y = Math.max(1, Math.floor(n / 365)), m = Math.floor((n - y * 365) / 30.4);
  return y + '年' + (y < 3 && m >= 1 && m < 12 ? m + 'か月' : '') + '前';
}
const KEISHO = /(?:様|さま|さん|氏|先生|教授|殿|くん|君)$/;
const YAKU = /(?:代表取締役社長|代表取締役会長|代表取締役|代表社員|取締役社長|取締役|執行役員|副社長|社長|副会長|会長|専務|常務|本部長|事業部長|部長代理|副部長|部長|次長|課長代理|課長|係長|主任|店長|支店長代理|副支店長|支店長|所長|工場長|室長|理事長|理事|院長|園長|学長|代表|支配人|マネージャー|リーダー|担当)$/;
const YAKU_MAE = /^(?:代表取締役社長|代表取締役会長|代表取締役|代表社員|取締役社長|取締役|執行役員|副社長|社長|副会長|会長|専務取締役|常務取締役|専務|常務|本部長|事業部長|副部長|部長|次長|課長|係長|主任|店長|副支店長|支店長|所長|工場長|室長|理事長|理事|院長|園長|学長|代表|支配人)[\s　]+(?=\S)/;
const HITO_NAI = /^(?:ご?担当者?|先方|お客|不明|未定|なし|ご夫妻|ご家族|ご夫婦|奥|奥さ|ご主人|旦那|各位|皆|関係者|事務局|社員|従業員|スタッフ|参加者)$/;
function aiteWakeru(v) {
  const out = [];
  String(v || '').replace(/[（(][^（）()]*[）)]/g, ' ').replace(/[?？]/g, '').split(/[、,，／/\n;；]|\s(?:および|及び|と)\s/).forEach((s) => {
    let t = String(s || '').replace(/(?:ほか|他)\s*(?:\d+|[一二三四五])?\s*名?.*$/, '').trim(), yaku = '';
    for (let i = 0; i < 4; i++) {
      const a = t.replace(KEISHO, '').trim();
      if (a !== t) { t = a; continue; }
      const m = YAKU.exec(t);
      if (m && t.length > m[0].length) { yaku = yaku || m[0]; t = t.slice(0, -m[0].length).trim(); continue; }
      const h = YAKU_MAE.exec(t);
      if (h) { yaku = yaku || h[0].trim(); t = t.slice(h[0].length).trim(); continue; }
      break;
    }
    if (!t || t.length > 24 || HITO_NAI.test(t) || YAKU.test(t)) return;
    out.push({ na: naN(t), yaku, moto: t });
  });
  return out;
}
const myouji = (na) => { const t = nk(na).trim(), i = t.search(/\s/); return i > 0 ? naN(t.slice(0, i)) : ''; };
const SHACHO = /社長|代表取締役|代表社員|代表$|代表理事|CEO/i;
function hitoAteru(t, cards) {
  if (!t.na) return [];
  const mei = cards.filter((c) => c._na === t.na);
  if (mei.length) return mei;
  const kana = hira(t.na);
  if (/^[ぁ-んー]+$/.test(kana)) { const k = cards.filter((c) => c._naK && (c._naK === kana || c._naK.startsWith(kana))); return k.length === 1 ? k : []; }
  const sei = cards.filter((c) => c._na && (c._sei === t.na || (!c._sei && t.na.length >= 2 && t.na.length <= 4 && c._na.startsWith(t.na))));
  if (sei.length === 1) return sei;
  if (sei.length > 1 && t.yaku) {
    const y = sei.filter((c) => (SHACHO.test(t.yaku) ? SHACHO.test(c.yaku || '') : (c.yaku || '').includes(t.yaku)));
    if (y.length === 1) return y;
  }
  return [];
}
const telHref = (v) => 'tel:' + nk(v).replace(/[^\d+#*]/g, '');
const chizuHref = (v) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(v);
const webHref = (v) => { const t = nk(v).trim(); return /^https?:\/\//i.test(t) ? t : 'https://' + t.replace(/^\/+/, ''); };
function vcard(c) {
  const q = (v) => String(v || '').replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
  const wake = (v) => { const p = String(v || '').trim().split(/[\s　]+/); return p.length > 1 ? [p[0], p.slice(1).join(' ')] : [p[0] || '', '']; };
  const [s, m] = wake(c.na), [sk, mk] = wake(c.naK), L = ['BEGIN:VCARD', 'VERSION:3.0', 'N:' + q(s) + ';' + q(m) + ';;;', 'FN:' + q(c.na || c.co)];
  if (sk) L.push('X-PHONETIC-LAST-NAME:' + q(sk));
  if (mk) L.push('X-PHONETIC-FIRST-NAME:' + q(mk));
  if (c.co || c.bu) L.push('ORG:' + q(c.co) + (c.bu ? ';' + q(c.bu) : ''));
  if (c.coK) L.push('X-PHONETIC-ORG:' + q(c.coK));
  if (c.yaku) L.push('TITLE:' + q(c.yaku));
  if (c.kei) L.push('TEL;TYPE=CELL,VOICE:' + q(c.kei));
  (c.tel || []).forEach((t) => L.push('TEL;TYPE=WORK,VOICE:' + q(t)));
  if (c.fax) L.push('TEL;TYPE=WORK,FAX:' + q(c.fax));
  if (c.mail) L.push('EMAIL;TYPE=INTERNET,WORK:' + q(c.mail));
  if (c.web) L.push('URL:' + q(webHref(c.web)));
  if (c.jusho || c.zip) L.push('ADR;TYPE=WORK:;;' + q(c.jusho) + ';;;' + q(c.zip) + ';');
  L.push('END:VCARD');
  return L.join('\r\n') + '\r\n';
}
const okuruBun = (c) => [c.co, [c.bu, c.yaku].filter(Boolean).join(' '), c.na, c.kei ? '携帯 ' + c.kei : '', ...(c.tel || []).map((t) => '電話 ' + t), c.mail || '',
  [c.zip ? '〒' + c.zip : '', c.jusho].filter(Boolean).join(' ')].filter(Boolean).join('\n');
const GYO = [['あ', 'ぁ-おゔ'], ['か', 'か-ごゕゖ'], ['さ', 'さ-ぞ'], ['た', 'た-ど'], ['な', 'な-の'], ['は', 'は-ぽ'], ['ま', 'ま-も'], ['や', 'ゃ-よ'], ['ら', 'ら-ろ'], ['わ', 'ゎ-ん']]
  .map(([k, r]) => [k, new RegExp('^[' + r + ']')]);
const kanaGyo = (kana) => { const h = hira(nk(kana)).trim(), g = GYO.find(([, r]) => r.test(h)); return g ? g[0] : '他'; };
const okisa = (n) => (n >= 1e9 ? (n / 1e9).toFixed(1) + 'GB' : n >= 1e6 ? Math.round(n / 1e6) + 'MB' : Math.max(1, Math.round(n / 1e3)) + 'KB');
const kazu = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ',');
const kura = (() => {
  const NA = 'wb-meishi', KAGI = { card: 'id', men: 'k' }, HOKA = ['kv', 'sha', 'tori', 'naka'];
  const TANA = Object.keys(KAGI).concat(HOKA);
  let p = null, mem = null, tojita = false;
  const memori = () => mem || (mem = Object.fromEntries(TANA.map((t) => [t, new Map()])));
  function hiraku() {
    return p || (p = new Promise((ok, ng) => {
      let r;
      try { r = indexedDB.open(NA, 1); } catch (e) { ng(e); return; }
      r.onupgradeneeded = () => {
        const d = r.result;
        for (const t in KAGI) if (!d.objectStoreNames.contains(t)) d.createObjectStore(t, { keyPath: KAGI[t] });
        for (const t of HOKA) if (!d.objectStoreNames.contains(t)) d.createObjectStore(t);
      };
      r.onsuccess = () => { const d = r.result; d.onversionchange = () => { d.close(); p = null; }; d.onclose = () => { p = null; }; ok(d); };
      r.onerror = () => ng(r.error);
      r.onblocked = () => ng(new Error('blocked'));
    }).catch((e) => { console.warn('端末の控えが使えません', e); memori(); return null; }));
  }
  async function suru(tana, mode, f, g, kaku) {
    for (let i = 0; i < 2; i++) {
      const d = await hiraku(); if (kaku && tojita) return undefined;
      if (!d) return g(memori()[tana]);
      try {
        return await new Promise((ok, ng) => {
          const tx = d.transaction(tana, mode); let out;
          const r = f(tx.objectStore(tana)); if (r) r.onsuccess = () => { out = r.result; };
          tx.oncomplete = () => ok(out); tx.onerror = () => ng(tx.error); tx.onabort = () => ng(tx.error || new Error('abort'));
        });
      } catch (e) { if (i || (e && e.name === 'QuotaExceededError')) throw e; p = null; }
    }
  }
  const kagiOf = (t, v) => v[KAGI[t]];
  return {
    yomu: (t, k) => suru(t, 'readonly', (s) => s.get(k), (m) => m.get(k)),
    zenbu: (t) => suru(t, 'readonly', (s) => s.getAll(), (m) => [...m.values()]).then((x) => x || []),
    kagi: (t) => suru(t, 'readonly', (s) => s.getAllKeys(), (m) => [...m.keys()]).then((x) => x || []),
    oku: (t, k, v) => suru(t, 'readwrite', (s) => { s.put(v, k); }, (m) => { m.set(k, v); }, true),
    okuL: (t, l) => suru(t, 'readwrite', (s) => { l.forEach(([k, v]) => (v === undefined ? s.delete(k) : s.put(v, k))); }, (m) => { l.forEach(([k, v]) => (v === undefined ? m.delete(k) : m.set(k, v))); }, true),
    naosu: (t, k, f) => suru(t, 'readwrite', (s) => { const r = s.get(k); r.onsuccess = () => { if (r.result) s.put(f(r.result), k); }; }, (m) => { if (m.has(k)) m.set(k, f(m.get(k))); }, true),
    ireru: (t, list) => suru(t, 'readwrite', (s) => { list.forEach((v) => s.put(v)); }, (m) => { list.forEach((v) => m.set(kagiOf(t, v), v)); }, true),
    irekae: (t, list) => suru(t, 'readwrite', (s) => { s.clear(); list.forEach((v) => s.put(v)); }, (m) => { m.clear(); list.forEach((v) => m.set(kagiOf(t, v), v)); }, true),
    kesu: (t, k) => suru(t, 'readwrite', (s) => { [].concat(k).forEach((x) => s.delete(x)); }, (m) => { [].concat(k).forEach((x) => m.delete(x)); }),
    kara: (t) => suru(t, 'readwrite', (s) => { s.clear(); }, (m) => { m.clear(); }),
    zenbuKesu: async function () { tojita = true; for (const t of TANA) await this.kara(t); },
    akeru: () => { tojita = false; },
    tsukaeru: async () => !!(await hiraku()),
  };
})();
const sb = window.supabase.createClient(CFG.sbUrl, CFG.anon, { global: { fetch: (u, o) => kumoFetch(u, o) }, auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } });
class Shippai extends Error { constructor(code, bun) { super(bun); this.code = code; this.name = 'Shippai'; } }
const TSUNAGARANAI = '電波が届いていないか、つながりにくくなっています。電波のよい所で、もう一度お試しください。';
const LOGIN_BUN = 'ログインの期限が切れました。もう一度ログインしてください。';
const KIPPU_NA = 'sb-' + new URL(CFG.sbUrl).hostname.split('.')[0] + '-auth-token';
const kippuHikae = () => { try { return localStorage.getItem(KIPPU_NA) || ''; } catch (_) { return ''; } };
const kippuKesu = () => { try { Object.keys(localStorage).filter((k) => k.startsWith(KIPPU_NA)).forEach((k) => localStorage.removeItem(k)); } catch (_) {  } };
const loginZumi = () => /"access_token"/.test(kippuHikae());
const loginMail = () => { try { return String(JSON.parse(kippuHikae()).user.email || '').toLowerCase(); } catch (_) { return ''; } };
let kippuMail = '';
async function kippu(atarashiku) {
  let s = null, e = null;
  try { const r = atarashiku ? await sb.auth.refreshSession() : await sb.auth.getSession(); s = r && r.data && r.data.session; e = r && r.error; } catch (x) { e = x; }
  if (s && s.access_token) { kippuMail = String((s.user && s.user.email) || '').toLowerCase() || kippuMail; return s.access_token; }
  if (loginZumi() && (!navigator.onLine || (e && /Retryable|fetch|network|timeout/i.test((e.name || '') + ' ' + (e.message || ''))))) throw new Shippai('tsunagaranai', TSUNAGARANAI);
  throw new Shippai('login', LOGIN_BUN);
}
async function yobuMoto(url, o, ms, signal, naka) {
  for (let i = 0; ; i++) {
    const t = await kippu(i > 0), c = new AbortController(), tm = setTimeout(() => c.abort('osoi'), ms || 30000);
    const yameru = () => c.abort('yameta'); if (signal) { if (signal.aborted) yameru(); else signal.addEventListener('abort', yameru, { once: true }); }
    try {
      let r;
      try { r = await fetch(url, { ...o, headers: { ...(o.headers || {}), Authorization: 'Bearer ' + t }, signal: c.signal }); }
      catch (_) {
        if (signal && signal.aborted) throw new Shippai('yameta', '止めました。');
        throw new Shippai('tsunagaranai', c.signal.aborted ? '時間がかかりすぎたため、止めました。もう一度お試しください。' : TSUNAGARANAI);
      }
      if (r.status === 401 && i === 0) { try { await r.arrayBuffer(); } catch (_) {  } continue; }
      const n = await naka(r); if (signal && signal.aborted) throw new Shippai('yameta', '止めました。'); return n;
    } finally { clearTimeout(tm); if (signal) signal.removeEventListener('abort', yameru); }
  }
}
async function yobu(url, body, ms, signal) {
  const { r, j: j0 } = await yobuMoto(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }, ms, signal, async (r) => { let j = null; try { j = await r.json(); } catch (_) { j = null; } return { r, j }; });
  const j = j0 && typeof j0.ok === 'boolean' ? j0 : null; if (j && j.ok) return j;
  const code = (j && j.code) || (r.status === 401 ? 'login' : r.status === 404 ? 'mada' : j ? 'hoka' : 'fumei');
  throw new Shippai(code, (j && j.error) || (code === 'login' ? LOGIN_BUN : code === 'fumei' && r.status === 200 ? '返事が途中で切れました。電波のよい所で、もう一度お試しください。' : 'うまくいきませんでした（' + r.status + '）。少し待って、もう一度お試しください。'));
}
const yomuFn = (fn, a, ms) => yobu(CFG.meishiFn, { fn, args: a === undefined ? [] : [a] }, ms).then((j) => j.r);
const wbFn = (fn, a, ms) => yobu(CFG.wbApi, { fn, args: [a] }, ms || 60000).then((j) => j.r);
async function shashinToru(k) {
  return yobuMoto(CFG.meishiFn + '?f=' + encodeURIComponent(k), { method: 'GET' }, 40000, null, async (r) => {
    if (r.status !== 200) throw new Shippai(r.status === 404 ? 'nai' : 'hoka', '写真を読めませんでした。');
    try { return await r.blob(); } catch (_) { throw new Shippai('tsunagaranai', TSUNAGARANAI); }
  });
}
const APP_NAKA = /\bLine\/|FBAN|FBAV|Instagram|Twitter|MicroMessenger|KAKAOTALK/i.test(navigator.userAgent);
const IPHONE = /iPhone|iPod|iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const ANDROID = /Android/i.test(navigator.userAgent);
const HOME_KARA = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const SUMAHO_KA = /iPhone|iPod/.test(navigator.userAgent) || (ANDROID && /Mobile/.test(navigator.userAgent)) || (Math.min(screen.width, screen.height) <= 600 && matchMedia('(pointer:coarse)').matches);
const WB_KARA = (() => { try { return sessionStorage.getItem('wbMeishi') === '1'; } catch (_) { return false; } })();
async function login() {
  const r = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname, queryParams: { hd: CFG.hd, prompt: 'select_account' } } });
  if (r && r.error) throw new Shippai('login', 'ログインを始められませんでした。少し待って、もう一度お試しください。');
}
const FIELDS=[
 ['company','会社名'],['company_kana','会社名フリガナ'],['department','部署'],['title','役職'],
 ['name','氏名'],['name_kana','氏名フリガナ'],['tel','電話1'],['tel2','電話2'],['tel3','電話3'],['mobile','携帯'],['fax','FAX'],
 ['email','メール'],['url','Web サイト'],['postal','郵便番号'],['address','住所']];
const KEYS=FIELDS.map(f=>f[0]);
const REQUIRED=['company','company_kana','name','name_kana','postal','address'];
const ONE_OF=['tel','mobile'];
const isReq=k=>REQUIRED.includes(k)||ONE_OF.includes(k);
const LABEL=Object.fromEntries(FIELDS);
const SHURUI_SHOKAI=['金融機関','メーカー・商社','士業','商工会議所・団体','その他'];
const MIKOMI_TAG=[];
const SHURUI={'紹介元':SHURUI_SHOKAI,'業者':['商社・販売店','仕入先・外注先','その他'],'役所・事務局':['国・都道府県・市町村','補助金の事務局','労働の役所','その他']};
const TAGS=['顧客','紹介元','役所・事務局','業者','その他'];
const TAG_MAE={'紹介元・関係先':'紹介元','取引先':'業者','営業先':''};
const TAG_OKURU={'紹介元':'紹介元・関係先','業者':'取引先'};
function toName(v){return String(v||'').replace(/[\s\u3000]+/g,' ').trim()}
function toKata(v){return String(v||'').normalize('NFKC').replace(/[\u3041-\u3096]/g,ch=>String.fromCharCode(ch.charCodeAt(0)+0x60)).replace(/[\s\u3000]+/g,' ').trim()}
const TELS=['tel','tel2','tel3','mobile','fax'];
const telsOf=f=>['tel','tel2','tel3'].map(k=>String((f||{})[k]||'').trim()).filter(Boolean);
function daihyoOf(c){const ts=telsOf(c.final);if(c.daihyo!==undefined&&(c.daihyo===''||ts.includes(c.daihyo)))return c.daihyo;const d=String(c.aiDaihyo||'').replace(/\D/g,'');return(d&&ts.find(x=>x.replace(/\D/g,'')===d))||''}
const TEL_CC={'1':'アメリカ・カナダ','7':'ロシア','20':'エジプト','27':'南アフリカ','30':'ギリシャ','31':'オランダ','32':'ベルギー','33':'フランス','34':'スペイン','36':'ハンガリー','39':'イタリア','40':'ルーマニア','41':'スイス','43':'オーストリア','44':'イギリス','45':'デンマーク','46':'スウェーデン','47':'ノルウェー','48':'ポーランド','49':'ドイツ','51':'ペルー','52':'メキシコ','54':'アルゼンチン','55':'ブラジル','56':'チリ','57':'コロンビア','60':'マレーシア','61':'オーストラリア','62':'インドネシア','63':'フィリピン','64':'ニュージーランド','65':'シンガポール','66':'タイ','81':'日本','82':'韓国','84':'ベトナム','86':'中国','90':'トルコ','91':'インド','92':'パキスタン','94':'スリランカ','95':'ミャンマー','98':'イラン','351':'ポルトガル','352':'ルクセンブルク','353':'アイルランド','358':'フィンランド','380':'ウクライナ','420':'チェコ','852':'香港','853':'マカオ','855':'カンボジア','856':'ラオス','880':'バングラデシュ','886':'台湾','960':'モルディブ','966':'サウジアラビア','971':'アラブ首長国連邦','972':'イスラエル','974':'カタール','976':'モンゴル','977':'ネパール'};
const TEL_AREA=[["(\\d{3})(\\d{3})(\\d{3})","(?:12|57|99)0"],["(\\d{4})(\\d)(\\d{4})","1(?:267|3(?:7[247]|9[278])|466|5(?:47|58|64)|6(?:3[245]|48|5[4-68]))|499[2468]|5(?:769|979[2-69])|7468|8(?:3(?:8[7-9]|96[2457-9])|477|51[2-9])|9(?:802|9(?:1[23]|69))|1(?:45|58)[67]"],["(\\d{2})(\\d{3})(\\d{4})","60"],["(\\d)(\\d{4})(\\d{4})","3|4(?:2(?:0|9[02-69])|7(?:0[019]|1))|6[1-9]"],["(\\d{2})(\\d{3})(\\d{4})","1(?:1|5(?:4[018]|5[017])|77|88|9[69])|2(?:2[127]|3[0-269]|4[59]|5(?:[1-3]|5[0-69]|9(?:17|99))|6(?:2|4[016-9])|7(?:[1-35]|8[0189])|8(?:[16]|3[0134]|9[0-5])|9(?:[028]|17))|4(?:2(?:[13-79]|8[014-6])|3[0-57]|[45]|6[248]|7[2-47]|9[29])|5(?:2|3(?:[045]|9(?:[0-58]|6[4-9]|7[0-35689]))|4[0-369]|5[29]|8[02389]|9[0-3])|7(?:2[02-46-9]|34|[58]|6[0249]|7[57]|9(?:[23]|4[0-59]|5[01569]|6[0167]))|8(?:2(?:[1258]|4[0-39]|9[0169])|3(?:[29]|60|7(?:[017-9]|6[6-8]))|49|51|6(?:[0-24]|36[2-57-9]|5(?:[0-389]|5[23])|6(?:[01]|9[178])|7(?:2[2-468]|3[78])|9[0145])|7[0-468]|8[68])|9(?:4[15]|5[138]|7[156]|8[189]|9(?:[1289]|3(?:31|4[357])|4[0178]))|(?:8294|96)[1-3]|2(?:57|93)[015-9]|(?:223|8699)[014-9]|(?:25[0468]|422|838)[01]|(?:48|8292|9[23])[1-9]|(?:47[59]|59[89]|8(?:68|9))[019]"],["(\\d{3})(\\d{2})(\\d{4})","[14]|[289][2-9]|5[3-9]|7[2-4679]"],["(\\d{3})(\\d{3})(\\d{4})","800"],["(\\d{2})(\\d{4})(\\d{4})","[25-9]"]];
function telArea(d){if(d[0]!=='0'||d.length<10||d.length>11)return null;const n=d.slice(1);for(const [g,h] of TEL_AREA){if(!new RegExp('^(?:'+h+')').test(n))continue;const m=n.match(new RegExp('^'+g+'$'));if(m)return '0'+m.slice(1).join('-')}return null}
function telCC(p){const d=String(p||'').replace(/^\+/,'').replace(/\D/g,'');for(const n of [3,2,1]){const cc=d.slice(0,n);if(TEL_CC[cc])return{cc,name:TEL_CC[cc]}}return null}
function toTel(v){return String(v||'').normalize('NFKC').split(/\s*[\/,、]\s*/).map(p=>{
    p=p.replace(/[‐-―−ーｰｰ]/g,'-').replace(/[()]/g,'-').replace(/\s+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'');
    if(/^\+/.test(p)){p='+'+p.slice(1).replace(/^-/,'');
      if(/^\+81/.test(p)){p='0'+p.slice(3).replace(/^-/,'').replace(/^0-?/,'')}
      else{const c=telCC(p);if(c){let rest=p.slice(1+c.cc.length).replace(/^-/,''); if(c.cc!=='39')rest=rest.replace(/^0-?/,'');p='+'+c.cc+'-'+rest}return p}}
    if(/^\d+$/.test(p)){let m;
      if((m=p.match(/^(0[5789]0)(\d{4})(\d{4})$/)))p=m.slice(1).join('-');
      else if((m=p.match(/^(0120|0800)(\d{3})(\d{3,4})$/)))p=m.slice(1).join('-');
      else if((m=p.match(/^(0[36])(\d{4})(\d{4})$/)))p=m.slice(1).join('-');
      else p=telArea(p)||p}
    return p}).filter(Boolean).join(' / ')}
function postalErr(v){const s=String(v||'').replace(/[０-９]/g,ch=>String.fromCharCode(ch.charCodeAt(0)-0xFEE0)).replace(/[－ー‐―−]/g,'-').replace(/^〒\s*/,'').trim();
  if(!s)return '';return /^\d{3}-?\d{4}$/.test(s)?'':'郵便番号を確かめてください（半角の数字7桁を、3桁-4桁で入力。例 530-0001）。'}
function telErr(k,v){if(k==='postal')return postalErr(v);if(!TELS.includes(k))return '';const s=toTel(v);if(!s)return '';
  if(s.split(' / ').some(p=>p.startsWith('+')&&(!telCC(p)||!/^\+\d{1,3}(-\d+)+$/.test(p)||!/^\d{8,15}$/.test(p.replace(/\D/g,'')))))return `${LABEL[k]}の海外の番号を確かめてください（＋国番号のあとに番号を、ハイフンで区切って入力。例 +1-212-555-1234）。`;
  const bad=s.split(' / ').some(p=>!p.startsWith('+')&&(!/^\d+(-\d+)+$/.test(p)||!/^\d{10,11}$/.test(p.replace(/-/g,''))));
  if(bad)return `${LABEL[k]}の番号を確かめてください（半角の数字10桁か11桁を、ハイフンで区切って入力。例 072-228-7629）。`;
  const keta=s.split(' / ').some(p=>{const d=p.replace(/-/g,'');return !p.startsWith('+')&&/^0[5789]0/.test(d)&&!/^0800/.test(d)&&d.length!==11});
  if(keta)return `${LABEL[k]}の番号を確かめてください（070・080・090・050 で始まる番号は11桁。例 090-1234-5678）。`;
  const k11=s.split(' / ').some(p=>{const d=p.replace(/-/g,'');return !p.startsWith('+')&&d.length===11&&d[0]==='0'&&!/^(0[25789]0|0800)/.test(d)});
  return k11?`${LABEL[k]}の番号を確かめてください（11桁になるのは 070・080・090・050・0800 で始まる番号だけです。固定電話などは10桁）。`:''}
function telKetaNG(p){p=String(p||'').trim();if(!p||p.startsWith('+')||!/^[\d-]+$/.test(p))return false;const d=p.replace(/-/g,'');if(d.length>11)return true;if(d[0]!=='0')return false;return d.length<10||(d.length===11&&!/^(0[25789]0|0800)/.test(d))}
function telKetaMax(v){return Math.max(0,...String(v||'').normalize('NFKC').split(/\s*[\/,、]\s*/).filter(p=>p&&!p.trim().startsWith('+')).map(p=>p.replace(/\D/g,'').length))}
function reqErr(k,v,c){if(k==='name_kana')return kanaErr(v);
  if(ONE_OF.includes(k))return ONE_OF.some(x=>String(c.final[x]||'').trim())?'':'電話か携帯の、どちらかを入れてください。';
  if(!String(v||'').trim())return `${LABEL[k]}を入れてください。`;return ''}
const errsOf=c=>{const out=[];for(const k of KEYS){const e=isReq(k)&&k!=='mobile'?reqErr(k,c.final[k],c):'';if(e){out.push({k,e});continue}
  const te=telErr(k,c.final[k]);if(te)out.push({k,e:te,fmt:true})}return out};
const firstErr=c=>errsOf(c)[0]||null;
const FIELD_HINT={company_kana:'全角カタカナ（ひらがなは自動でカタカナに直します）',name_kana:'全角カタカナ（ひらがなは自動でカタカナに直します）。名字だけでも登録できます（下の名前は分かれば）',tel:'携帯以外の電話を1つ。半角数字をハイフンで区切る（例 072-228-7629）。全角や記号は自動で直します',tel2:'2つ目の電話（代表と直通が両方あるときなど）',tel3:'3つ目の電話',mobile:'半角数字をハイフンで区切る（例 090-1234-5678）。全角や記号は自動で直します',fax:'半角数字をハイフンで区切る（例 072-228-7630）。全角や記号は自動で直します',postal:'半角数字の7桁をハイフンで区切る（例 530-0001）'};
function kanaErr(v){const s=toKata(v);if(!s)return '氏名フリガナを入れてください。';
  if(!/^[\u30A1-\u30FA\u30FC\u30FB ]+$/.test(s))return 'フリガナは、カタカナで入れてください（ひらがなで打てば、カタカナに直します）。';return ''}
const KT_LAB={email:'メール',mobile:'携帯',tel:'電話',name:'氏名'};
const nrm={email:v=>String(v||'').trim().toLowerCase(),mobile:v=>String(v||'').replace(/\D/g,''),tel:v=>String(v||'').replace(/\D/g,''),name:v=>String(v||'').replace(/[\s\u3000]/g,'')};
const coNrm=v=>String(v||'').replace(/株式会社|有限会社|合同会社|合資会社|合名会社|一般社団法人|一般財団法人|公益社団法人|公益財団法人|社会福祉法人|医療法人|（株）|\(株\)|㈱|（有）|\(有\)|㈲|[\s　]/g,'').toLowerCase();
const KT_APP={meishi:'名刺アプリ',kokyaku:'顧客管理',bp:'紹介元名簿'};
const MARU='①②③④⑤';
function ktKeyOf(c){const f=c.final||{};return[f.company,f.name,f.tel,f.tel2,f.tel3,f.mobile,f.email].map(x=>String(x||'').trim()).join('|')}
function ktOf(h){return{id:h.id,appNo:h.appNo,kind:h.app,app:KT_APP[h.app]+(h.app==='kokyaku'?'（'+((h.kaisha&&h.kaisha.company)||'')+' 担当者'+MARU[(h.waku||1)-1]+'）':''),
  registered:h.registered||'',recs:h.recs,denwacho:!!h.denwacho,biko:h.biko||'',shurui:h.shurui||'',shaNashi:!!h.shaNashi,fields:h.fields||{},by:h.by||[],strong:!!h.strong,rel:h.rel||'',waku:h.waku,kaisha:h.kaisha||null}}
const ktRel=(c,rel)=>ktHits(c).filter(h=>h.rel===rel);
const ktStrong=(c,kind)=>ktHits(c).find(h=>h.kind===kind&&h.strong)||null;
const kNorm=v=>String(v||'').normalize('NFKC').replace(/株式会社|有限会社|合同会社|合資会社|合名会社|一般社団法人|一般財団法人|公益社団法人|公益財団法人|社会福祉法人|医療法人(社団|財団)?|特定非営利活動法人|\((株|有|同|社|財|医)\)/g,'').replace(/[\s・.,，、]/g,'').toLowerCase();
function kaishaAuto(c,l){const f=c.final||{},nm=kNorm(f.company),ts=telsOf(f).map(x=>x.replace(/\D/g,'')).filter(Boolean);if(!Array.isArray(l)||!l.length)return null;
  const byName=nm?l.filter(x=>kNorm(x.company)===nm):[];if(byName.length===1)return{x:byName[0],why:'名刺の会社名と同じ会社が顧客管理に1社あったので、自動で選びました'};
  const byTel=l.filter(x=>{const t=String(x.tel||'').replace(/\D/g,'');return t&&ts.includes(t)});if(byTel.length===1)return{x:byTel[0],why:'名刺の電話番号が、顧客管理のこの会社の代表番号と同じなので、自動で選びました'};
  return null}
function koshinDiffs(c){const out=[],sp=v=>String(v||'').replace(/\s/g,''),dg=v=>String(v||'').replace(/\D/g,'');
  ktHits(c).filter(h=>h.strong).forEach(h=>{const keys=h.kind==='kokyaku'?['title','name_kana','mobile','email']:FIELDS.map(f=>f[0]).filter(k=>!['tel','tel2','tel3'].includes(k));
    keys.forEach(k=>{const a=h.fields[k]||'',b=c.final[k]||'';if(a&&b&&sp(a)!==sp(b))out.push({app:h.app,lab:LABEL[k]||k,a,b})});
    const ta=telsOf(h.fields).map(dg).filter(Boolean).sort().join(','),tb=telsOf(c.final).filter(x=>dg(x)!==dg(h.fields.daihyo||'')).map(dg).filter(Boolean).sort().join(',');
    if(ta&&tb&&ta!==tb)out.push({app:h.app,lab:'電話',a:telsOf(h.fields).join('・'),b:telsOf(c.final).filter(x=>dg(x)!==dg(h.fields.daihyo||'')).join('・')})});
  return out}
function kyIre(c){return true}
function denOf(c){const t=(c.tags||[])[0];return!t||t==='顧客'?undefined:c.denwa!==false}
const isFix=(c,k)=>c.final[k]!==(c.ai[k]||'')&&!(isReq(k)&&!c.ai[k]);
const kiiroNokori=c=>c&&c.ai?KEYS.filter(k=>(c.low||[]).includes(k)&&String(c.final[k]||'').trim()===String(c.ai[k]||'').trim()):[];
function stopOf(c){if(!c||c.mergedUid)return'';if(c.hagure)return'続けるか、削除するかを選んでください';
  if(KTON&&ktRel(c,'idou').length&&!c.idouKind)return'転職・兼務・別の方を選んでください';
  if(KTON&&c.koshinAll===undefined&&koshinDiffs(c).length)return'更新するかを選んでください';
  if(KTON&&!(c.tags||[])[0])return'タグを選んでください';
  if((c.tags||[])[0]==='顧客'){if(KTON&&!c.kokyaku&&!(c.kokyakuNew&&c.kokyakuNew.company))return'顧客管理の会社を選んでください'}
  else if(MIKOMI_TAG.includes((c.tags||[])[0])){if(!c.mikomi)return'見込み度を選んでください'}
  return''}
const toBlob=cv=>new Promise(r=>cv.toBlob(r,'image/jpeg',.92));
function solve8(A,b){const n=8;for(let i=0;i<n;i++){let p=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;[A[i],A[p]]=[A[p],A[i]];[b[i],b[p]]=[b[p],b[i]];
    if(Math.abs(A[i][i])<1e-12)return null;for(let r=i+1;r<n;r++){const f=A[r][i]/A[i][i];for(let c=i;c<n;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i]}}
  const x=new Array(n);for(let i=n-1;i>=0;i--){let s=b[i];for(let c=i+1;c<n;c++)s-=A[i][c]*x[c];x[i]=s/A[i][i]}return x}
function quadOk(q,W,H){if(!Array.isArray(q)||q.length!==4)return null;const p=q.map(a=>Array.isArray(a)?[+a[0],+a[1]]:[NaN,NaN]);
  if(!p.every(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&x>-0.05&&x<1.05&&y>-0.05&&y<1.05))return null;
  const P=p.map(([x,y])=>[Math.min(1,Math.max(0,x))*W,Math.min(1,Math.max(0,y))*H]);
  let area=0,sign=0;for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],c=P[(i+2)%4];area+=a[0]*b[1]-b[0]*a[1];const cr=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(cr){const s=Math.sign(cr);if(sign&&s!==sign)return null;sign=s}}
  return Math.abs(area)/2>=0.04*W*H?P:null}
function warpQuad(bmp,P){const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);let w=Math.max(d(P[0],P[1]),d(P[3],P[2])),h=Math.max(d(P[0],P[3]),d(P[1],P[2]));
  {const r=w/h,R=r>=1?CARD_HI:1/CARD_HI;if(Math.abs(r/R-1)<0.05){if(r>=1)h=w/R;else w=h*R}}
  const k=Math.min(1,2000/Math.max(w,h));w=Math.max(1,Math.round(w*k));h=Math.max(1,Math.round(h*k));
  const D=[[0,0],[w,0],[w,h],[0,h]],A=[],b=[];for(let i=0;i<4;i++){const[u,v]=D[i],[x,y]=P[i];A.push([u,v,1,0,0,0,-u*x,-v*x]);b.push(x);A.push([0,0,0,u,v,1,-u*y,-v*y]);b.push(y)}
  const m=solve8(A,b);if(!m)return null;
  const sc=document.createElement('canvas');sc.width=bmp.width;sc.height=bmp.height;const sg=sc.getContext('2d');sg.drawImage(bmp,0,0);const S=sg.getImageData(0,0,bmp.width,bmp.height).data,SW=bmp.width,SH=bmp.height;
  const oc=document.createElement('canvas');oc.width=w;oc.height=h;const og=oc.getContext('2d');const O=og.createImageData(w,h),od=O.data;
  for(let v=0;v<h;v++)for(let u=0;u<w;u++){const z=m[6]*u+m[7]*v+1,x=(m[0]*u+m[1]*v+m[2])/z,y=(m[3]*u+m[4]*v+m[5])/z;
    const x0=Math.max(0,Math.min(SW-2,Math.floor(x))),y0=Math.max(0,Math.min(SH-2,Math.floor(y))),fx=Math.min(1,Math.max(0,x-x0)),fy=Math.min(1,Math.max(0,y-y0));
    const i00=(y0*SW+x0)*4,i10=i00+4,i01=i00+SW*4,i11=i01+4,o=(v*w+u)*4;
    for(let c=0;c<3;c++)od[o+c]=(S[i00+c]*(1-fx)+S[i10+c]*fx)*(1-fy)+(S[i01+c]*(1-fx)+S[i11+c]*fx)*fy;od[o+3]=255}
  og.putImageData(O,0,0);return oc}
function rotCanvas(src,deg){const r=((deg%360)+360)%360;const c=document.createElement('canvas');const sw=src.width,sh=src.height;
  c.width=r%180?sh:sw;c.height=r%180?sw:sh;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.translate(c.width/2,c.height/2);g.rotate(r*Math.PI/180);g.drawImage(src,-sw/2,-sh/2);return c}
function keepOrig(c,s){c.orig=c.orig||{};if(!c.orig[s])c.orig[s]={blob:c[s],url:c[s+'Url']}}
function setSide(c,s,blob){c[s]=blob;c[s+'Url']=URL.createObjectURL(blob)}
const CARD_HI=91/55;
function haikeiKara(bmp){try{const W=bmp.width,H=bmp.height,k=Math.min(1,400/Math.max(W,H)),w=Math.max(1,Math.round(W*k)),h=Math.max(1,Math.round(H*k)),cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(bmp,0,0,w,h);const d=g.getImageData(0,0,w,h).data,ring=Math.max(2,Math.round(Math.min(w,h)*.03)),R=[],G=[],B=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(x>=ring&&x<w-ring&&y>=ring&&y<h-ring)continue;const i=(y*w+x)*4;R.push(d[i]);G.push(d[i+1]);B.push(d[i+2])}
  const med=a=>{a.sort((p,q)=>p-q);return a[a.length>>1]},br=med(R),bgc=med(G),bb=med(B),fg=new Uint8Array(w*h);
  for(let i=0,j=0;j<w*h;i+=4,j++){const dr=d[i]-br,dg=d[i+1]-bgc,db=d[i+2]-bb;fg[j]=Math.sqrt(dr*dr+dg*dg+db*db)>60?1:0}
  const col=x=>{let n=0;for(let y=0;y<h;y++)n+=fg[y*w+x];return n/h},row=y=>{let n=0;for(let x=0;x<w;x++)n+=fg[y*w+x];return n/w};
  let x0=0;while(x0<w&&col(x0)<.35)x0++;let x1=w-1;while(x1>x0&&col(x1)<.35)x1--;let y0=0;while(y0<h&&row(y0)<.35)y0++;let y1=h-1;while(y1>y0&&row(y1)<.35)y1--;
  if(x1-x0<w*.3||y1-y0<h*.3)return null;return [[x0/k,y0/k],[(x1+1)/k,y0/k],[(x1+1)/k,(y1+1)/k],[x0/k,(y1+1)/k]]}catch(e){return null}}
function shikakuOk(P,yuru){if(!Array.isArray(P)||P.length!==4)return false;const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const t=d(P[0],P[1]),r=d(P[1],P[2]),b=d(P[2],P[3]),l=d(P[3],P[0]);if(!(t>0&&r>0&&b>0&&l>0))return false;const sr=yuru?1.4:1.25,am=yuru?58:68;
  if(Math.max(t,b)/Math.min(t,b)>sr||Math.max(l,r)/Math.min(l,r)>sr)return false;
  for(let i=0;i<4;i++){const a=P[(i+3)%4],o=P[i],c=P[(i+1)%4],v1=[a[0]-o[0],a[1]-o[1]],v2=[c[0]-o[0],c[1]-o[1]],cs=(v1[0]*v2[0]+v1[1]*v2[1])/(Math.hypot(v1[0],v1[1])*Math.hypot(v2[0],v2[1])),ang=Math.acos(Math.max(-1,Math.min(1,cs)))*180/Math.PI;if(ang<am||ang>180-am)return false}
  const asp=Math.max(t+b,l+r)/Math.min(t+b,l+r);return asp>=1.35&&asp<=2.05}
function box3(L,w,h){const o=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let s=0,n=0;for(let dy=-1;dy<=1;dy++){const yy=y+dy;if(yy<0||yy>=h)continue;for(let dx=-1;dx<=1;dx++){const xx=x+dx;if(xx<0||xx>=w)continue;s+=L[yy*w+xx];n++}}o[y*w+x]=s/n}return o}
function refineQuad(bmp,P,band,tsuyoi){refineQuad.good=0;try{const W=bmp.width,H=bmp.height,k=Math.min(1,1000/Math.max(W,H)),w=Math.max(1,Math.round(W*k)),h=Math.max(1,Math.round(H*k));
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;const cg=cv.getContext('2d',{willReadFrequently:true});cg.drawImage(bmp,0,0,w,h);
  const px_=cg.getImageData(0,0,w,h).data,ch=[0,1,2].map(c=>{const a=new Float32Array(w*h);for(let i=0;i<w*h;i++)a[i]=px_[i*4+c];return box3(a,w,h)});
  const ix=(x,y)=>{x=Math.round(x);y=Math.round(y);return x<0||y<0||x>=w||y>=h?-1:y*w+x};
  const sa=(i,j)=>{const dr=ch[0][i]-ch[0][j],dg=ch[1][i]-ch[1][j],db=ch[2][i]-ch[2][j];return Math.sign(dr*.299+dg*.587+db*.114)*Math.sqrt((dr*dr+dg*dg+db*db)/3)};
  const Q=P.map(([x,y])=>[x*k,y*k]),dd=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const side=Math.min(dd(Q[0],Q[1]),dd(Q[1],Q[2]),dd(Q[2],Q[3]),dd(Q[3],Q[0]));if(side<40)return P;
  const D=Math.max(5,Math.round(side*(band||.06))),cx=(Q[0][0]+Q[1][0]+Q[2][0]+Q[3][0])/4,cy=(Q[0][1]+Q[1][1]+Q[2][1]+Q[3][1])/4,N=48;
  const L4=[];let good=0;
  for(let i=0;i<4;i++){const a=Q[i],b=Q[(i+1)%4],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);let nx=-dy/len,ny=dx/len;if(((a[0]+b[0])/2-cx)*nx+((a[1]+b[1])/2-cy)*ny<0){nx=-nx;ny=-ny}
    const pts=[];for(let j=0;j<N;j++){const t=.08+.84*j/(N-1),px=a[0]+dx*t,py=a[1]+dy*t;const G=[];let best=0;
      for(let o=-D;o<=D;o++){const i1=ix(px+(o-2)*nx,py+(o-2)*ny),i2=ix(px+(o+2)*nx,py+(o+2)*ny);const g=i1<0||i2<0?0:sa(i1,i2);G.push(g);if(Math.abs(g)>best)best=Math.abs(g)}
      if(best<14)continue;const th=Math.max(14,best*(tsuyoi?.999:.4));
      for(let q=G.length-1;q>=0;q--){const g=Math.abs(G[q]);if(g>=th&&g>=Math.abs(G[q-1]||0)&&g>=Math.abs(G[q+1]||0)){pts.push({t,o:q-D,sg:Math.sign(G[q])});break}}}
    const pos=pts.filter(p=>p.sg>0).length;let use=pts.filter(p=>p.sg===(pos*2>=pts.length?1:-1));let fit=null;
    for(let it=0;it<3&&use.length>=N*.35;it++){const m=use.length,st=use.reduce((s,p)=>s+p.t,0)/m,so=use.reduce((s,p)=>s+p.o,0)/m;let num=0,den=0;use.forEach(p=>{num+=(p.t-st)*(p.o-so);den+=(p.t-st)*(p.t-st)});
      const be=den?num/den:0,al=so-be*st;fit={al,be,m};use=use.filter(p=>Math.abs(p.o-(al+be*p.t))<=2.5)}
    if(fit&&use.length>=N*.35&&Math.abs(fit.al)<=D&&Math.abs(fit.al+fit.be)<=D){good++;L4.push([[a[0]+fit.al*nx,a[1]+fit.al*ny],[b[0]+(fit.al+fit.be)*nx,b[1]+(fit.al+fit.be)*ny]])}
    else L4.push([a,b])}
  refineQuad.good=good;if(!good)return P;
  const X=(l1,l2)=>{const[p1,p2]=l1,[p3,p4]=l2,d1x=p2[0]-p1[0],d1y=p2[1]-p1[1],d2x=p4[0]-p3[0],d2y=p4[1]-p3[1],den=d1x*d2y-d1y*d2x;if(Math.abs(den)<1e-9)return null;const t=((p3[0]-p1[0])*d2y-(p3[1]-p1[1])*d2x)/den;return[p1[0]+t*d1x,p1[1]+t*d1y]};
  const R=[];for(let i=0;i<4;i++){const p=X(L4[(i+3)%4],L4[i]);if(!p||dd(p,Q[i])>D*2)return P;R.push(p)}
  const out=R.map(([x,y])=>[Math.min(W,Math.max(0,x/k)),Math.min(H,Math.max(0,y/k))]);
  const qq=quadOk(out.map(([x,y])=>[x/W,y/H]),W,H);if(!qq){refineQuad.good=0;return P}return qq}catch(e){refineQuad.good=0;return P}}
function scanLook(cv){try{const w=cv.width,h=cv.height,g=cv.getContext('2d',{willReadFrequently:true}),im=g.getImageData(0,0,w,h),d=im.data;
  const mx=Math.round(w*.03),my=Math.round(h*.03),cl=(v,a,b)=>Math.min(b,Math.max(a,v)),lum=i=>(d[i]*299+d[i+1]*587+d[i+2]*114)/1000;
  const kami=()=>{const hist=new Uint32Array(256);let cnt=0;for(let y=my;y<h-my;y+=2)for(let x=mx;x<w-mx;x+=2){hist[lum((y*w+x)*4)|0]++;cnt++}if(!cnt)return null;
    const pct=p=>{let a=0;const t=cnt*p;for(let v=0;v<256;v++){a+=hist[v];if(a>=t)return v}return 255};const hi=pct(.93),lo=pct(.01);
    let sr=0,sg=0,sb=0,m=0;for(let y=my;y<h-my;y+=2)for(let x=mx;x<w-mx;x+=2){const i=(y*w+x)*4;if(lum(i)>=hi){sr+=d[i];sg+=d[i+1];sb+=d[i+2];m++}}return m?{r:sr/m,g:sg/m,b:sb/m,lo}:null};
  let p=kami();if(!p)return cv;
  const iro=Math.max(p.r,p.g,p.b)-Math.min(p.r,p.g,p.b),atataka=p.r>=p.g&&p.g>=p.b&&iro<110,wb=atataka?1:cl((70-iro)/40,0,1);
  {const L0=Math.max(1,p.r*.299+p.g*.587+p.b*.114),ga=[p.r,p.g,p.b].map(v=>wb*(L0/Math.max(1,v))+(1-wb));
    if(wb>0)for(let i=0;i<d.length;i+=4){d[i]=cl(d[i]*ga[0],0,255);d[i+1]=cl(d[i+1]*ga[1],0,255);d[i+2]=cl(d[i+2]*ga[2],0,255)}}
  kageKeshi(d,w,h);
  p=kami();if(!p)return cv;
  {const T=246,L=Math.max(1,p.r*.299+p.g*.587+p.b*.114),G=cl(T/L,.9,wb>.5?2:1.35),bk=Math.min(24,p.lo*G*.4),lut=new Uint8ClampedArray(256);for(let v=0;v<256;v++)lut[v]=(v*G-bk)/(255-bk)*255;
    for(let i=0;i<d.length;i+=4){d[i]=lut[d[i]];d[i+1]=lut[d[i+1]];d[i+2]=lut[d[i+2]]}}
  const src=new Uint8ClampedArray(d),A=.4;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4;for(let c=0;c<3;c++){const j=i+c;const b=(src[j-4]+src[j+4]+src[j-w*4]+src[j+w*4]+src[j-w*4-4]+src[j-w*4+4]+src[j+w*4-4]+src[j+w*4+4]+src[j])/9;d[j]=src[j]+A*(src[j]-b)}}
  g.putImageData(im,0,0);return cv}catch(e){return cv}}
function kageKeshi(d,w,h){const C=Math.max(18,Math.round(Math.min(w,h)/14)),gw=Math.ceil(w/C),gh=Math.ceil(h/C),G=new Float32Array(gw*gh).fill(NaN);
  for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++){const v=[];let tot=0;const y1=Math.min(h,(gy+1)*C),x1=Math.min(w,(gx+1)*C);
    for(let y=gy*C;y<y1;y+=2)for(let x=gx*C;x<x1;x+=2){tot++;const i=(y*w+x)*4,r=d[i],g=d[i+1],b=d[i+2],a=Math.max(r,g,b);if(a>35&&a-Math.min(r,g,b)<40)v.push((r*299+g*587+b*114)/1000)}
    if(v.length>=Math.max(6,tot*.1)){v.sort((a,b)=>a-b);G[gy*gw+gx]=v[Math.floor(v.length*.9)]}}
  let have=0;for(let k=0;k<G.length;k++)if(!Number.isNaN(G[k]))have++;if(have<G.length*.25)return;
  for(let it=0;it<gw+gh&&have<G.length;it++){const H=G.slice();for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++){const k=gy*gw+gx;if(!Number.isNaN(G[k]))continue;let a=0,n=0;
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=gx+dx,y=gy+dy;if(x<0||y<0||x>=gw||y>=gh)continue;const q=G[y*gw+x];if(!Number.isNaN(q)){a+=q;n++}}if(n){H[k]=a/n;have++}}G.set(H)}
  for(let t=0;t<1;t++){const H=G.slice();for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++){let a=0,n=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const x=gx+dx,y=gy+dy;if(x<0||y<0||x>=gw||y>=gh)continue;a+=G[y*gw+x];n++}H[gy*gw+gx]=a/n}G.set(H)}
  const so=Array.from(G).sort((a,b)=>a-b),top=so[Math.min(so.length-1,Math.floor(so.length*.95))];if(!(top>40))return;
  for(let y=0;y<h;y++){const fy=Math.min(gh-1,Math.max(0,(y+.5)/C-.5)),y0=Math.floor(fy),y1=Math.min(gh-1,y0+1),ty=fy-y0;
    for(let x=0;x<w;x++){const fx=Math.min(gw-1,Math.max(0,(x+.5)/C-.5)),x0=Math.floor(fx),x1=Math.min(gw-1,x0+1),tx=fx-x0;
      const il=(G[y0*gw+x0]*(1-tx)+G[y0*gw+x1]*tx)*(1-ty)+(G[y1*gw+x0]*(1-tx)+G[y1*gw+x1]*tx)*ty,k=Math.min(2.6,Math.max(1,top/Math.max(1,il)));
      if(k>1.005){const i=(y*w+x)*4;d[i]=Math.min(255,d[i]*k);d[i+1]=Math.min(255,d[i+1]*k);d[i+2]=Math.min(255,d[i+2]*k)}}}}
async function tidyCard(c,s,corners,rot){
  if(c.tidy&&String(c.tidy[s]||'').startsWith('crop')){const r=+rot;if([90,180,270].includes(r)){const b0=await createImageBitmap(c[s]);const o=rotCanvas(b0,r);try{b0.close()}catch(e){}setSide(c,s,await toBlob(o))}return}
  const bmp=await createImageBitmap(c[s]);let out=null,kind='';
  let P=quadOk(corners,bmp.width,bmp.height);if(P){const R=refineQuad(bmp,P),gd=refineQuad.good;P=(gd>=2&&shikakuOk(R,1))?R:(shikakuOk(P,1)?P:null)}
  if(!P){const B0=haikeiKara(bmp);if(B0){const R=refineQuad(bmp,B0,.08);if(refineQuad.good>=3&&shikakuOk(R))P=R}}
  if(!P){const W0=bmp.width,H0=bmp.height;for(const [e,tsu] of [[.06,true],[.06,false],[.03,true]]){const Q=[[W0*e,H0*e],[W0*(1-e),H0*e],[W0*(1-e),H0*(1-e)],[W0*e,H0*(1-e)]],R=refineQuad(bmp,Q,.12,tsu);if(refineQuad.good>=4&&shikakuOk(R)){P=R;break}}}if(P){out=warpQuad(bmp,P);if(out){out=scanLook(out);kind='crop'}}
  if(!out){const r=+rot;if([90,180,270].includes(r)){out=rotCanvas(bmp,r);kind='rot'}}
  if(!out&&c.tidy&&c.tidy[s]==='waku'){const cv0=document.createElement('canvas');cv0.width=bmp.width;cv0.height=bmp.height;cv0.getContext('2d').drawImage(bmp,0,0);out=scanLook(cv0);kind='crop-iro'}
  else if(out&&kind==='rot'&&c.tidy&&c.tidy[s]==='waku'){out=scanLook(out);kind='crop-iro'}
  try{bmp.close()}catch(e){}if(!out)return;keepOrig(c,s);setSide(c,s,await toBlob(out));c.tidy=c.tidy||{};c.tidy[s]=kind;if(c.proc)delete c.proc[s]}
async function rotateSide(c,s,deg){const bmp=await createImageBitmap(c[s]);const out=rotCanvas(bmp,deg);try{bmp.close()}catch(e){}keepOrig(c,s);setSide(c,s,await toBlob(out));c.tidy=c.tidy||{};if(!(c.tidy[s]||'').includes('hand'))c.tidy[s]=(c.tidy[s]||'')+'+hand';if(c.proc)delete c.proc[s]}
function sumiNaosu(q,rot){if(!Array.isArray(q)||q.length!==4||!q.every(p=>Array.isArray(p)&&Number.isFinite(+p[0])&&Number.isFinite(+p[1])))return q;
  const p=q.map(a=>[+a[0],+a[1]]);let men=0;for(let i=0;i<4;i++){const a=p[i],b=p[(i+1)%4];men+=a[0]*b[1]-b[0]*a[1]}if(men>=0)return q;
  const ue=[...p].sort((a,b)=>a[1]-b[1]),u=ue.slice(0,2).sort((a,b)=>a[0]-b[0]),s=ue.slice(2).sort((a,b)=>a[0]-b[0]),L=[u[0],u[1],s[1],s[0]],k=[0,90,180,270].includes(+rot)?+rot/90:0;return[0,1,2,3].map(i=>L[(i-k+4)%4])}
const keyOf=c=>{const f=c.final||{};const m=(f.email||'').trim().toLowerCase();const p=(f.mobile||'').replace(/\D/g,'');return{m,p}};
const nmOf=c=>((c.final||{}).name||'').replace(/[ 　]/g,'');
function sameAs(c){const a=keyOf(c);if(!a.m&&a.p.length<10)return null;let hand=null;
  for(const o of cards){if(o===c||!o.ai||o.reg||o.mergedUid||c.mergedUid)continue;const b=keyOf(o);
    if(a.m&&a.m===b.m)return{o,kind:'same'};
    if(a.p.length>=10&&a.p===b.p){if(nmOf(o)===nmOf(c))return{o,kind:'same'};hand=hand||o}}
  return hand?{o:hand,kind:'handover'}:null}
function matomeru(a,b,n){b.recs.push(...a.recs.map(r=>({...r,from:`${n}枚目の名刺から`,fromUid:r.fromUid||a.uid})));for(const x of cards)if(x.mergedUid===a.uid)x.mergedUid=b.uid;a.mergedUid=b.uid}
function hodoku(a,b){if(b&&b.recs)b.recs=b.recs.filter(r=>r.fromUid!==a.uid);a.mergedUid='';a.status='read';a.reg=false}
function matomeHazusu(c){for(const o of cards){if(o===c)continue;if(o.mergedUid===c.uid)hodoku(o,null);if(o.recs)o.recs=o.recs.filter(r=>r.fromUid!==c.uid)}}
async function camExpoDown(){camExpo='調整できないカメラ';const t=camStream&&camStream.getVideoTracks()[0];if(!t||!t.getCapabilities)return;let c;try{c=t.getCapabilities()}catch(e){return}
  camFocus='調整できないカメラ';if(c.focusMode&&c.focusMode.includes('continuous')){try{await t.applyConstraints({advanced:[{focusMode:'continuous'}]});camFocus='自動で合わせ続ける'}catch(e){}}
  {const st=t.getSettings();camRes=(st.width||'?')+'×'+(st.height||'?')}
  const tries=[];if(c.exposureCompensation&&c.exposureCompensation.max>c.exposureCompensation.min){const r=c.exposureCompensation;tries.push([{exposureCompensation:Math.max(r.min,r.min+(r.max-r.min)*.3)},'露出の補正を下げた'])}
  if(c.exposureTime&&c.exposureMode&&c.exposureMode.includes('manual')){const st=t.getSettings(),r=c.exposureTime,cur=st.exposureTime||((r.min+r.max)/2);tries.push([{exposureMode:'manual',exposureTime:Math.max(r.min,cur*.6)},'露出の時間を短くした'])}
  if(c.brightness&&c.brightness.max>c.brightness.min){const r=c.brightness,cur=t.getSettings().brightness??(r.min+r.max)/2;tries.push([{brightness:Math.max(r.min,cur-(r.max-r.min)*.15)},'明るさを下げた'])}
  for(const [a,nm] of tries){try{await t.applyConstraints({advanced:[a]});camExpo=nm;return}catch(e){}}}
function camSharpOf(cv,S){const r=S||{x:0,y:0,w:cv.width,h:cv.height};const A=320,Ah=Math.max(20,Math.round(A*r.h/r.w));const c=document.createElement('canvas');c.width=A;c.height=Ah;c.getContext('2d',{willReadFrequently:true}).drawImage(cv,r.x,r.y,r.w,r.h,0,0,A,Ah);const L=camGray(c,A,Ah);
  let s=0,s2=0,n=0;for(let y=1;y<Ah-1;y++)for(let x=1;x<A-1;x++){const i=y*A+x,l=4*L[i]-L[i-1]-L[i+1]-L[i-A]-L[i+A];s+=l;s2+=l*l;n++}return n?s2/n-(s/n)*(s/n):0}
const camNextFrame=v=>new Promise(r=>{let done=false;const go=()=>{if(!done){done=true;r()}};if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(go);setTimeout(go,80)});
const CAM_AUTO={every:100,hold:500,blur:12,pix:26,pad:.06,still:7,sharp:30,bright:.5,contrast:22,edgeMin:.015,edgeMax:.45,change:16,moved:12,gone:400};
function camFindLines(RL,W,H,e){const gw=W/(1+2*e),gh=H/(1+2*e),n=W*H;
  const gx=new Float32Array(n),gy=new Float32Array(n);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;
    gx[i]=(RL[i+1-W]+2*RL[i+1]+RL[i+1+W]-RL[i-1-W]-2*RL[i-1]-RL[i-1+W])/4;
    gy[i]=(RL[i+W-1]+2*RL[i+W]+RL[i+W+1]-RL[i-W-1]-2*RL[i-W]-RL[i-W+1])/4}
  const T=5,SL=[-.1,-.05,0,.05,.1];
  const hit=(x,y,g,other)=>{if(x<1||y<1||x>=W-1||y>=H-1)return false;const i=y*W+x;const v=Math.abs(g[i]);return v>=T&&v>=Math.abs(other[i])*.7};
  const runH=(y0,s)=>{const a=new Uint8Array(W);for(let x=0;x<W;x++){const yc=Math.round(y0+s*(x-W/2));a[x]=(hit(x,yc,gy,gx)||hit(x,yc-1,gy,gx)||hit(x,yc+1,gy,gx))?1:0}return a};
  const runV=(x0,s)=>{const a=new Uint8Array(H);for(let y=0;y<H;y++){const xc=Math.round(x0+s*(y-H/2));a[y]=(hit(xc,y,gx,gy)||hit(xc-1,y,gx,gy)||hit(xc+1,y,gx,gy))?1:0}return a};
  const longest=a=>{let best=[0,-1],st=-1,gap=0,last=-1;for(let i=0;i<a.length;i++){if(a[i]){if(st<0)st=i;last=i;gap=0}else if(st>=0){gap++;if(gap>2){if(last-st>best[1]-best[0])best=[st,last];st=-1;gap=0}}}if(st>=0&&last-st>best[1]-best[0])best=[st,last];return best};
  const cand=(N,run,minLen)=>{const out=[];for(let p=2;p<N-2;p++)for(const s of SL){const a=run(p,s),[b0,b1]=longest(a);const L=b1-b0+1;if(L>=minLen)out.push({p,s,a,L,b0,b1})}
    out.sort((u,v)=>v.L-u.L);const keep=[];for(const c of out){if(keep.some(k=>Math.abs(k.p-c.p)<3))continue;keep.push(c);if(keep.length>=10)break}return keep};
  const hs=cand(H,runH,gw*.3),vs=cand(W,runV,gh*.3);camFindLines.why=`横の線 ${hs.length}・縦の線 ${vs.length}`;
  if(hs.length<2||vs.length<2)return null;
  const X=(h,v)=>{ const x=(v.p+v.s*(h.p-h.s*W/2-H/2))/(1-v.s*h.s);return{x,y:h.p+h.s*(x-W/2)}};
  const cov=(a,lo,hi)=>{lo=Math.max(0,Math.round(lo));hi=Math.min(a.length-1,Math.round(hi));if(hi-lo<4)return 0;let c=0;for(let i=lo;i<=hi;i++)c+=a[i];return c/(hi-lo+1)};
  let win=null;
  for(let a=0;a<hs.length;a++)for(let b=0;b<hs.length;b++){const t=hs[a],u=hs[b];if(u.p-t.p<gh*.45)continue;if(Math.abs(t.s-u.s)>.051)continue;
    for(let c=0;c<vs.length;c++)for(let d=0;d<vs.length;d++){const l=vs[c],r=vs[d];if(r.p-l.p<gw*.45)continue;if(Math.abs(l.s-r.s)>.051)continue;
      const tl=X(t,l),tr=X(t,r),br=X(u,r),bl=X(u,l);const wd=(Math.hypot(tr.x-tl.x,tr.y-tl.y)+Math.hypot(br.x-bl.x,br.y-bl.y))/2,ht=(Math.hypot(bl.x-tl.x,bl.y-tl.y)+Math.hypot(br.x-tr.x,br.y-tr.y))/2;
      const asp=wd/ht,sz=wd*ht/(gw*gh);if(asp<1.35||asp>2.05||sz<.3||sz>1.5)continue;
      const ct=cov(t.a,tl.x,tr.x),cb=cov(u.a,bl.x,br.x),cl=cov(l.a,tl.y,bl.y),cr=cov(r.a,tr.y,br.y);
      const cs=[ct,cb,cl,cr].sort((p,q)=>p-q);if(cs[0]<.25||cs[1]<.5)continue;
      const score=ct+cb+cl+cr-Math.abs(Math.log(asp/1.65));
      if(!win||score>win.score)win={score,q:[tl,tr,br,bl],asp,sz,cv:[ct,cb,cl,cr]}}}
  if(!win){camFindLines.why+='・四角にならない';return null}
  {const q=win.q,cx=(q[0].x+q[1].x+q[2].x+q[3].x)/4,cy=(q[0].y+q[1].y+q[2].y+q[3].y)/4;let nn=0,br=0;const vs=[];
    for(let a=-1;a<=1;a+=.1)for(let b=-1;b<=1;b+=.1){const u=(a+1)/2,v=(b+1)/2;const px=(q[0].x*(1-u)+q[1].x*u)*(1-v)+(q[3].x*(1-u)+q[2].x*u)*v,py=(q[0].y*(1-u)+q[1].y*u)*(1-v)+(q[3].y*(1-u)+q[2].y*u)*v;
      const x=Math.round(cx+(px-cx)*.7),y=Math.round(cy+(py-cy)*.7);if(x<0||y<0||x>=W||y>=H)continue;nn++;if(RL[y*W+x]>130)br++;vs.push(RL[y*W+x])}
    vs.sort((p,q)=>p-q);const md=vs.length?vs[vs.length>>1]:0,tx=vs.length?vs.filter(v=>Math.abs(v-md)>40).length/vs.length:0;
    const f=nn?br/nn:0;camFindLines.why+=`・中の白さ ${Math.round(f*100)}%・字や模様 ${Math.round(tx*100)}%`;if(f<.5&&tx<.05){camFindLines.why+='（白さ50%以上か、字や模様5%以上）';return null}}
  camFindLines.why+=`・縁の見え方 ${win.cv.map(v=>Math.round(v*100)).join('・')}%`;return win}
function camEdgeCov(img,W,H,q){const g=(x,y)=>{if(x<1||y<1||x>=W-1||y>=H-1)return 0;const i=y*W+x;return Math.max(Math.abs(img[i+1]-img[i-1]),Math.abs(img[i+W]-img[i-W]))/2};
  const cv=[];for(let k=0;k<4;k++){const p=q[k],r=q[(k+1)%4];let n=0,h=0;for(let t=.1;t<=.9;t+=.04){const x=p.x+(r.x-p.x)*t,y=p.y+(r.y-p.y)*t;let m=0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)m=Math.max(m,g(Math.round(x)+dx,Math.round(y)+dy));n++;if(m>=5)h++}cv.push(n?h/n:0)}return cv}
function camStaticWhy(RL,BG,W,H,q){if(!BG||BG.length!==RL.length)return '';const cv=camEdgeCov(BG,W,H,q),avg=(cv[0]+cv[1]+cv[2]+cv[3])/4;if(avg<.6)return '';
  const rs=[];for(let i=0;i<RL.length;i+=7)if(BG[i]>30)rs.push(RL[i]/BG[i]);rs.sort((p,r)=>p-r);const rat=rs.length?rs[rs.length>>1]:1;
  const cx=(q[0].x+q[1].x+q[2].x+q[3].x)/4,cy=(q[0].y+q[1].y+q[2].y+q[3].y)/4;let nn=0,df=0;
  for(let a=0;a<=1;a+=.05)for(let b=0;b<=1;b+=.05){const px=(q[0].x*(1-a)+q[1].x*a)*(1-b)+(q[3].x*(1-a)+q[2].x*a)*b,py=(q[0].y*(1-a)+q[1].y*a)*(1-b)+(q[3].y*(1-a)+q[2].y*a)*b;const x=Math.round(cx+(px-cx)*.8),y=Math.round(cy+(py-cy)*.8);if(x<0||y<0||x>=W||y>=H)continue;const i=y*W+x;nn++;df+=Math.abs(RL[i]-BG[i]*rat)}
  const md=nn?df/nn:0;if(md>=12)return '';return `背景にも同じ四角（縁 ${Math.round(avg*100)}%・中身の変わり ${md.toFixed(0)}。窓枠など動かないもの）`}
function camLinesNew(RL,W,H,e,BG){const L=camFindLines(RL,W,H,e);if(!L)return L;const w=camStaticWhy(RL,BG,W,H,L.q);if(w){camFindLines.why+='・'+w;return null}return L}
function camGrowQ(q,gw){let hx=0,hy=0;q.forEach(p=>{hx+=p.x;hy+=p.y});hx/=4;hy/=4;const g=gw*.035;return q.map(p=>{const dx=p.x-hx,dy=p.y-hy,d=Math.hypot(dx,dy)||1;return{x:p.x+dx/d*g*1.41,y:p.y+dy/d*g*1.41}})}
function camFindCard(RL,W,H,e,BG){const n=W*H;const hist=new Array(256).fill(0);for(let i=0;i<n;i++)hist[Math.max(0,Math.min(255,RL[i]|0))]++;
  let sum=0;for(let i=0;i<256;i++)sum+=i*hist[i];let sB=0,wB=0,best=0,th=128;for(let t=0;t<256;t++){wB+=hist[t];if(!wB)continue;const wF=n-wB;if(!wF)break;sB+=t*hist[t];const mB=sB/wB,mF=(sum-sB)/wF,v=wB*wF*(mB-mF)*(mB-mF);if(v>best){best=v;th=t}}
  const gw=W/(1+2*e),gh=H/(1+2*e),gArea=gw*gh;camFindCard.why=[];camFindCard.sure=false;camFindCard.like=null;camFindCard.how='';const why=s=>camFindCard.why.push(s);
  const bx=Math.round((W-gw)/2),by=Math.round((H-gh)/2),inn=[],rng=[];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const v=RL[y*W+x];if(x>=bx&&x<W-bx&&y>=by&&y<H-by){if(x>=bx+gw*.2&&x<W-bx-gw*.2&&y>=by+gh*.2&&y<H-by-gh*.2)inn.push(v)}else rng.push(v)}
  const qt=(a,p)=>{if(!a.length)return 0;a.sort((s,t)=>s-t);return a[Math.min(a.length-1,Math.floor(a.length*p))]};
  const cw=qt(inn,.6),rm=qt(rng,.5);why(`白さ ${cw|0}・まわり ${rm|0}`);
  const ts=new Set();if(cw-rm>=6)for(const f of [.25,.4,.55,.7])ts.add(Math.round(rm+(cw-rm)*f));ts.add(th);
  const tries=[],triesG=[];for(const t of ts)for(const er of [1,2])tries.push({b:true,t,er});if(cw<rm-6||th<cw)tries.push({b:false,t:th,er:1});
  let rat=1;if(BG&&BG.length===n){const rs=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(x>=bx&&x<W-bx&&y>=by&&y<H-by)continue;const i=y*W+x;if(BG[i]>30)rs.push(RL[i]/BG[i])}rat=qt(rs,.5)||1;
    for(const k of [8,13,20])for(const er of [1,2])triesG.push({g:true,k,er})}
  const dilate=mk=>{const m2=new Uint8Array(n);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;m2[i]=mk[i]|mk[i-1]|mk[i+1]|mk[i-W]|mk[i+W]}return m2};
  const erode=mk=>{const m2=new Uint8Array(n);for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;m2[i]=mk[i]&mk[i-1]&mk[i+1]&mk[i-W]&mk[i+W]}return m2};
  const cr=(o,a,b)=>(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x);
  let win=null,fails={};const memo={};
  const maskOf=T=>{const key=T.g?'g'+T.k:(T.b?'b':'d')+T.t;let m=memo[key];if(!m){let mk=new Uint8Array(n);for(let i=0;i<n;i++)mk[i]=(T.g?RL[i]-BG[i]*rat>T.k:T.b?RL[i]>T.t:RL[i]<=T.t)?1:0;mk=dilate(dilate(mk));for(let k=0;k<3;k++)mk=erode(mk);m=memo[key]=[null,mk]}if(!m[T.er]){let mk=m[T.er-1]||m[1];for(let k=1;k<T.er;k++)mk=erode(mk);m[T.er]=mk}return m[T.er]};
  const tryOne=T=>{const F=T.g?(fails.g||(fails.g={})):fails;const mk=maskOf(T);
    let seed=-1;const cx=W>>1,cy=H>>1;for(let r=0;r<Math.min(W,H)/4&&seed<0;r++)for(let dy=-r;dy<=r&&seed<0;dy++)for(let dx=-r;dx<=r;dx++){const x=cx+dx,y=cy+dy;if(x>=0&&y>=0&&x<W&&y<H&&mk[y*W+x]){seed=y*W+x;break}}
    if(seed<0){F.mid=(F.mid||0)+1;return}
    const seen=new Uint8Array(n),st=[seed];seen[seed]=1;let area=0,touch=0;const minX=new Int16Array(H).fill(W),maxX=new Int16Array(H).fill(-1);
    while(st.length){const i=st.pop(),x=i%W,y=(i-x)/W;area++;{const g=T.er+3;if(x<=g||y<=g||x>=W-1-g||y>=H-1-g)touch++}if(x<minX[y])minX[y]=x;if(x>maxX[y])maxX[y]=x;
      if(x>0&&mk[i-1]&&!seen[i-1]){seen[i-1]=1;st.push(i-1)}if(x<W-1&&mk[i+1]&&!seen[i+1]){seen[i+1]=1;st.push(i+1)}if(y>0&&mk[i-W]&&!seen[i-W]){seen[i-W]=1;st.push(i-W)}if(y<H-1&&mk[i+W]&&!seen[i+W]){seen[i+W]=1;st.push(i+W)}}
    let span=0;for(let y=0;y<H;y++)if(maxX[y]>=0)span+=maxX[y]-minX[y]+1;const ar=span/gArea;
    if(ar<.35||ar>1.6){F.size=F.size||[];F.size.push(Math.round(ar*100));return}
    if(touch>(W+H)*.12){F.touch=F.touch||[];F.touch.push(touch);return}
    const pts=[];for(let y=0;y<H;y++)if(maxX[y]>=0){pts.push({x:minX[y],y});pts.push({x:maxX[y]+1,y:y+1})}
    pts.sort((a,b)=>a.x-b.x||a.y-b.y);const lo=[],up=[];
    for(const q of pts){while(lo.length>=2&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q)}
    for(let i=pts.length-1;i>=0;i--){const q=pts[i];while(up.length>=2&&cr(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q)}
    let hull=lo.slice(0,-1).concat(up.slice(0,-1));if(hull.length<4)return;
    let ha=0;for(let i=0;i<hull.length;i++){const a=hull[i],b=hull[(i+1)%hull.length];ha+=a.x*b.y-b.x*a.y}ha=Math.abs(ha)/2;
    let q=null,qa=1e18;for(let i=0;i<hull.length;i++){const p0=hull[i],p1=hull[(i+1)%hull.length],L=Math.hypot(p1.x-p0.x,p1.y-p0.y);if(!L)continue;const ux=(p1.x-p0.x)/L,uy=(p1.y-p0.y)/L;let s0=1e9,s1=-1e9,t0=1e9,t1=-1e9;
      for(const p of hull){const u=p.x*ux+p.y*uy,t=-p.x*uy+p.y*ux;if(u<s0)s0=u;if(u>s1)s1=u;if(t<t0)t0=t;if(t>t1)t1=t}
      const A=(s1-s0)*(t1-t0);if(A<qa){qa=A;const P=(u,t)=>({x:u*ux-t*uy,y:u*uy+t*ux});q=[P(s0,t0),P(s1,t0),P(s1,t1),P(s0,t1)]}}
    if(!q)return;
    const fill=span/ha,quad=Math.min(qa,ha)/Math.max(qa,ha);
    if(fill<.7||quad<.85){F.form=F.form||[];F.form.push(Math.round(Math.min(fill,quad)*100));return}
    const score=fill+quad-Math.abs(Math.log(ar*(1+T.er*.08)))-touch/((W+H)*.12)*.5;
    if(!win||score>win.score)win={score,q,er:T.er,touch,fill,ar,g:!!T.g,dark:!T.g&&!T.b,t:T.t}};
  let LrSeen;if(cw-rm<30){const Lr=LrSeen=camLinesNew(RL,W,H,e,BG);if(Lr){camFindCard.like={ok:true,sz:Lr.sz,asp:Lr.asp};camFindCard.how='縁の線';camFindCard.sure=false;return camGrowQ(Lr.q,gw)}}
  for(const T of tries){tryOne(T);if(win&&win.touch===0&&win.fill>=.9&&win.ar>=.6)break}
  {let ok=false;if(win){const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),a=d(win.q[0],win.q[1]),b=d(win.q[1],win.q[2]),asp=Math.max(a,b)/Math.max(1e-6,Math.min(a,b)),sz=a*b/gArea;ok=sz>=.35&&sz<=1.45&&asp>=1.35&&asp<=2}
    if(!ok){const Lr=LrSeen!==undefined?LrSeen:camLinesNew(RL,W,H,e,BG);if(Lr){camFindCard.like={ok:true,sz:Lr.sz,asp:Lr.asp};camFindCard.how='縁の線';camFindCard.sure=false;return camGrowQ(Lr.q,gw)}why('縁の線：'+camFindLines.why);triesG.forEach(tryOne)}}
  if(!win){if(fails.mid)why('まん中に白い所が無い');if(fails.size)why('大きさ '+fails.size.slice(0,4).join('・')+'%（35〜160）');if(fails.touch)why('端につながる '+fails.touch.slice(0,4).join('・')+'（'+Math.round((W+H)*.12)+'まで）');if(fails.form)why('四角らしさ '+fails.form.slice(0,4).join('・')+'%（70・85以上）');{const g=fails.g;if(!BG||BG.length!==n)why('背景との差：背景をまだ覚えていない');else if(g)why('背景との差：'+[g.mid?'明るくなった所が無い':'',g.size?'大きさ '+g.size.slice(0,3).join('・')+'%':'',g.touch?'端につながる '+g.touch.slice(0,3).join('・'):'',g.form?'四角らしさ '+g.form.slice(0,3).join('・')+'%':''].filter(Boolean).join('・'))}return null}
  {const w=camStaticWhy(RL,BG,W,H,win.q);if(w){why(w);return null}}
  if(win.dark){const q=win.q,cx=(q[0].x+q[1].x+q[2].x+q[3].x)/4,cy=(q[0].y+q[1].y+q[2].y+q[3].y)/4;let nn=0,lt=0;
    for(let a=0;a<=1;a+=.05)for(let b=0;b<=1;b+=.05){const px=(q[0].x*(1-a)+q[1].x*a)*(1-b)+(q[3].x*(1-a)+q[2].x*a)*b,py=(q[0].y*(1-a)+q[1].y*a)*(1-b)+(q[3].y*(1-a)+q[2].y*a)*b;const x=Math.round(cx+(px-cx)*.8),y=Math.round(cy+(py-cy)*.8);if(x<0||y<0||x>=W||y>=H)continue;nn++;if(RL[y*W+x]>win.t+50)lt++}
    if(!nn||lt/nn<.03){why(`黒い四角（中に白い字が無い ${Math.round((nn?lt/nn:0)*100)}%）`);return null}}
  camFindCard.sure=cw-rm>=30&&win.touch===0&&win.fill>=.85&&win.ar>=.6&&!win.g;camFindCard.how=win.g?'背景との差':'明るさ';
  {const d=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),a=d(win.q[0],win.q[1]),b=d(win.q[1],win.q[2]),asp=Math.max(a,b)/Math.max(1e-6,Math.min(a,b)),sz=a*b/gArea;
    camFindCard.like={ok:sz>=.35&&sz<=1.45&&asp>=1.35&&asp<=2,sz,asp}}
  let hx=0,hy=0;win.q.forEach(p=>{hx+=p.x;hy+=p.y});hx/=4;hy/=4;const grow=win.er+.5+gw*.015;
  return win.q.map(p=>{const dx=p.x-hx,dy=p.y-hy,d=Math.hypot(dx,dy)||1;return{x:p.x+dx/d*grow*1.41,y:p.y+dy/d*grow*1.41}})}
function camGray(cv,w,h){const d=cv.getContext('2d',{willReadFrequently:true}).getImageData(0,0,w,h).data,L=new Float32Array(w*h);for(let i=0,j=0;i<L.length;i++,j+=4)L[i]=.299*d[j]+.587*d[j+1]+.114*d[j+2];return L}
function camGuideRect(B,tate){if(tate){const h=B.height*.78,w=h*55/91;return{x:(B.width-w)/2,y:(B.height-h)/2,w,h}}const w=B.width*.76,h=w*55/91;return{x:B.width*.12,y:(B.height-h)/2,w,h}}
function camPolyOri(p){if(!p||p.length!==4)return'';const xs=p.map(q=>q.x),ys=p.map(q=>q.y),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys);return h>w*1.15?'tate':w>h*1.15?'yoko':''}
const KEEP_DAYS=30;
const SHA_NA=['front','back','orig_front','orig_back'];
const NAKA_NASHI=new Set('front back orig proc id uid owner tantou kumo kumoAt kumoPath kumoOnaji mergedInto reg regErr regRes regKind freshAdd savedAt chuu oku ktHits ktKey ktNai ktErr ktBusy ktAt koko umare hagure tanonda tochuu modosu henkou'.split(' '));
const shaOf=(c,na)=>(na.startsWith('orig_')?((c.orig||{})[na.slice(5)]||{}).blob:c[na])||null;
function shaIreru(c,na,b){if(na.startsWith('orig_')){c.orig=c.orig||{};c.orig[na.slice(5)]={blob:b,url:URL.createObjectURL(b)}}else{c[na]=b;c[na+'Url']=URL.createObjectURL(b)}}
function shaNarabe(c,S,men){for(const m of men||['front','back']){const o=S['orig_'+m]||null,b=S[m]||null;
    if(o)shaIreru(c,'orig_'+m,o);else if(c.orig)delete c.orig[m];
    if(b&&b===o){c[m]=o;c[m+'Url']=c.orig[m].url}else if(b)shaIreru(c,m,b);else{c[m]=null;c[m+'Url']=''}
    if(c.proc)delete c.proc[m]}}
function nakaOf(c){const o={};for(const k in c||{})if(c[k]!==undefined&&!/Url$/.test(k)&&k[0]!=='_'&&!NAKA_NASHI.has(k))o[k]=c[k];const r=JSON.parse(JSON.stringify(o));
  if(r.status==='reading'||r.status==='splitting')r.status='waiting';
  if(c&&c.mergedInto&&!r.mergedUid&&r.status==='done')r.status='read';
  if(Array.isArray(r.tags))r.tags=r.tags.map(t=>TAG_MAE[t]!==undefined?TAG_MAE[t]:t).filter(t=>TAGS.includes(t)).slice(0,1);return r}
const nakaMoji=v=>{const f=x=>x==null?null:Array.isArray(x)?x.map(f):typeof x==='object'?Object.fromEntries(Object.keys(x).filter(k=>x[k]!=null).sort().map(k=>[k,f(x[k])])):x;return JSON.stringify(f(v))};
const karaKa=v=>v==null||v===''||(typeof v==='object'&&!Object.keys(v).length);
function nakaAwase(moto,jibun,aite){const J=jibun||{},A=aite||{},hako=v=>!!v&&typeof v==='object'&&!Array.isArray(v),moji=v=>karaKa(v)?'':nakaMoji(v),o={};let M=moto||{};
  const futatsu=!M.ai&&J.ai&&A.ai;if(futatsu)M={...J,final:J.ai};
  for(const k of new Set([...Object.keys(J),...Object.keys(A)])){const m=M[k],j=J[k],a=A[k];
    const v=['final','kokyakuNew','denwaSel'].includes(k)&&hako(j)&&hako(a)?nakaAwase(hako(m)?m:{},j,a):moji(j)===moji(m)?(futatsu&&karaKa(a)?j:a):j;if(v!==undefined)o[k]=v}return o}
function shaAwase(M,J,A){const men=['front','back'],s=(o,m)=>nakaMoji([o[m]||'',o['orig_'+m]||'']),kj=men.filter(m=>s(J,m)!==s(M,m)),ka=men.filter(m=>s(A,m)!==s(M,m)),butsu=kj.some(m=>ka.includes(m)&&s(J,m)!==s(A,m)),tsukau=new Set(Object.values(J)),atta=new Set(Object.values(M));
  return Object.fromEntries(men.map(m=>[m,s(J,m)===s(A,m)?'j':butsu?(J[m]||!A[m]||tsukau.has(A[m])||(kj.includes(m)&&atta.has(A[m]))?'j':'a'):kj.includes(m)?'j':'a']))}
function denwaOf(c){const K=c.kokyaku||c.kokyakuNew,d=v=>String(v||'').replace(/\D/g,'');return(c.tags||[])[0]==='顧客'&&K?telsOf(c.final).filter(x=>c.denwaSel&&c.denwaSel[x]!==undefined?c.denwaSel[x]:d(x)!==d(K.tel||daihyoOf(c))):[]}
const mieruOf=c=>nakaMoji([c.final,(c.tags||[])[0],c.shurui||'',String(c.biko||'').trim(),c.note||'',c.intro||'',(c.referred||[]).filter(Boolean),(c.recs||[]).map(r=>[r.whoEm||r.who||'',r.date||'']),c.kokyaku?String(c.kokyaku.id):'',c.kokyaku?null:c.kokyakuNew,c.final?daihyoOf(c):'',c.final?denwaOf(c):[],denOf(c)===false,c.mikomi||'',c.idouKind||'',c.koukeiOn===false,c.koshinAll]);
function okurazu(c){const q=c.kumo||{},o=q.okuri||{},aru=b=>!!b&&(q.hairi||[]).includes(b),k=aru(o.ban)?o.naka:aru((q.oku||[])[0])?q.naka:q.moto||q.naka||o.naka;if(!k||!c.final||mieruOf(c)===mieruOf(k))return[];const m=v=>nakaMoji(karaKa(v)?'':v),t=l=>(l||[]).map(r=>[r.whoEm||r.who||'',r.date||'']),f=k.final||{};
  const l=[...KEYS.filter(x=>m(c.final[x])!==m(f[x])).map(x=>LABEL[x]),...(m(c.note)!==m(k.note)?['メモ']:[]),...(m((c.tags||[])[0])!==m((k.tags||[])[0])?['タグ']:[]),...(m(t(c.recs))!==m(t(k.recs))?['受け取った日と人']:[])];return l.length?l:['選んだ内容']}
const nokoriBun=(l,doko)=>l.length?l.slice(0,3).map(x=>`${x.na?x.na+'さん':'名刺'}の${x.l.slice(0,3).join('・')}${x.l.length>3?'など':''}`).join('、')+(l.length>3?`ほか${l.length-3}枚`:'')+`は、${doko}で直した内容が入っていません。kintoneの名刺を直してください`:'';
const kumoUid=()=>{try{return crypto.randomUUID()}catch(e){return 'm'+Date.now().toString(36)+Math.random().toString(36).slice(2,10)}};
async function kumoJpeg(b){if(!b)return null;if(b.type==='image/jpeg'&&b.size<1.5e6)return b;
  try{const bm=await createImageBitmap(b);const k=Math.min(1,2000/Math.max(bm.width,bm.height)),cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(bm.width*k));cv.height=Math.max(1,Math.round(bm.height*k));cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);try{bm.close()}catch(e){}return await new Promise(r=>cv.toBlob(r,'image/jpeg',.9))}catch(e){return null}}
const KUMO_MS={hyo:45000,sha:180000};
function kumoFetch(u,o){const c=new AbortController(),s=o&&o.signal,yameru=()=>c.abort(),t=setTimeout(yameru,/\/storage\/v1\//.test(String((u&&u.url)||u))?KUMO_MS.sha:KUMO_MS.hyo);if(s){if(s.aborted)yameru();else s.addEventListener('abort',yameru,{once:true})}
  return fetch(u,{...o,signal:c.signal}).then(r=>{if(!r.body)clearTimeout(t);return r},e=>{clearTimeout(t);throw e})}
const kumoCode=e=>{const o=(e&&e.originalError)||{},t=[e,o].map(x=>[x&&x.code,x&&x.name,x&&x.message].join(' ')).join(' ');return/\blogin\b|ログイン|PGRST30[123]|jwt expired|invalid jwt/i.test(t)?'login':/fetch|network|load failed|abort|timed? ?out|\b50[234]\b|bad gateway|unavailable/i.test(t+' '+((e&&(e.statusCode||e.status))||''))?'tsunagaranai':'hoka'};
const KESU_KAGI='wb_meishi_kesu',KESU_TSUYOSA=['ato','furui','sakujo','touroku'];
function kesuMachiYaku(me){let ls=true,mem={};
  const yomu=()=>{if(ls)try{const o=JSON.parse(localStorage.getItem(KESU_KAGI)||'{}');return o&&typeof o==='object'?o:{}}catch(e){ls=false}return mem};
  const l=()=>{const a=yomu()[me()];return Array.isArray(a)?a:[]};
  const naosu=f=>{const m=me();if(!m)return;const o=yomu(),a=f([...(Array.isArray(o[m])?o[m]:[])]);if(a.length)o[m]=a;else delete o[m];mem=o;if(ls)try{localStorage.setItem(KESU_KAGI,JSON.stringify(o))}catch(e){ls=false}};
  const tasu=x=>{if(!x||!x.uid)return;const t=k=>KESU_TSUYOSA.indexOf(k);naosu(a=>{const i=a.findIndex(y=>y.uid===x.uid),n={uid:x.uid,owner:x.owner||'',tantou:x.tantou||'',oita:!!x.oita,k:x.k};if(i<0)a.push(n);else if(t(x.k)>t(a[i].k))a[i]=n;return a})};
  const sumi=x=>naosu(a=>a.filter(y=>!(y.uid===x.uid&&y.k===x.k)));
  return{l,tasu,sumi}}
function kumoYaku(K){
  const hyo=()=>K.sb().from('meishi_ichiji'),oki=()=>K.sb().storage.from('meishi'),ko=t=>String(t||'').toLowerCase(),NAGASA=KEEP_DAYS*864e5,GYO='email,card_id,tantou,saved_at';
  const yomuQ=ran=>{const q=hyo().select(ran);return typeof q.retry==='function'?q.retry(false):q};
  const ya=r=>{if(r&&r.error)throw K.ng(r.error);return(r&&r.data)||[]};
  let retsu=Promise.resolve();const jun=f=>{const p=retsu.then(f);retsu=p.catch(()=>{});return p};
  const okenai=new WeakSet();
  const shaNow=c=>{const o={};for(const na of SHA_NA){const b=shaOf(c,na);if(b&&!okenai.has(b))o[na]=K.up.get(b)||'?'}return o};
  const oita=c=>!!(c.kumo||c.kumoAt);
  const kawatta=c=>{const k=c.kumo;return !k||!k.sa||!!k.okuri||!!c.modosu||(c.tantou||c.owner)!==k.tantou||nakaMoji(shaNow(c))!==nakaMoji(k.sha)||nakaMoji(nakaOf(c))!==nakaMoji(k.naka)};
  const owari=l=>l.some(z=>(z.naka||{}).owari==='touroku')?'touroku':l.some(z=>(z.naka||{}).owari)?'sakujo':'';
  const hairiOf=l=>{const z=l.find(z=>(z.naka||{}).owari==='touroku');return(z&&(z.naka.r||{}).oku)||[]};
  const gyo=async uid=>{const l=ya(await yomuQ(GYO+',naka,shashin').in('card_id',[uid,'z-'+uid])),z=l.filter(x=>x.card_id!==uid);return{w:l.find(x=>x.card_id===uid)||null,z:owari(z),hairi:hairiOf(z)}};
  const shashin=async(p,t)=>{const r=await oki().download(p,{cacheNonce:String(t)},{cache:'no-store'}).catch(e=>({error:e}));if(r&&r.data)return r.data;const e=(r&&r.error)||{};return String(e.statusCode)==='404'||e.status===404||/not.?found/i.test(e.message||'')?null:false};
  async function ireru(c,w,hajimete){
    const A=nakaOf(w.naka),As=w.shashin||{},At=ko(w.tantou),k=c.kumo||{},o=k.okuri,maeKumo=c.kumoAt&&!k.naka,aru=new Map(),gyoOku=(w.naka||{}).oku||[];
    const M=o&&gyoOku.includes(o.ban)?o:k.naka?k:maeKumo?(c.kumoAt>=Date.parse(w.saved_at)?{naka:A,sha:As,tantou:At}:{naka:nakaOf(c),sha:shaNow(c),tantou:c.tantou}):{naka:{},sha:{},tantou:c.tantou};
    const uwagaki=p=>!!k.sa&&k.sa!==w.saved_at&&!gyoOku.length&&!/_[0-9a-f]{12}\.jpg$/.test(p||'');
    for(const na of SHA_NA){const b=shaOf(c,na),p=b&&K.up.get(b);if(p&&!uwagaki(p))aru.set(p,b)}
    for(let i=0;i<4;i++){
      const er=shaAwase(M.sha||{},shaNow(c),As);for(const m of ['front','back'])if(As[m]&&shaNow(c)[m]===As[m]&&uwagaki(As[m]))er[m]='a';const tori=['front','back'].filter(m=>er[m]==='a'),iruP=[...new Set(tori.flatMap(m=>[As[m],As['orig_'+m]]).filter(Boolean))].filter(p=>!aru.has(p));
      if(iruP.length){const l=await Promise.all(iruP.map(p=>shashin(p,w.saved_at)));if(l.includes(false))return'mada';iruP.forEach((p,n)=>{aru.set(p,l[n]);if(l[n])K.up.set(l[n],p)});
        if(!hajimete&&(K.isogashi(c)||!K.iru(c)))return'mada';continue}
      const ka=tori.filter(m=>!(As[m]&&!aru.get(As[m])&&c[m]));
      if(hajimete&&!aru.get(As.front))return'mada';
      const mae=mieruOf(c),J=nakaOf(c),N=nakaAwase(M.naka||{},J,A),td={};for(const m of ['front','back']){const t=((ka.includes(m)?A:J).tidy||{})[m];if(t)td[m]=t}if(N.tidy||Object.keys(td).length)N.tidy=td;
      if(ka.length){if(K.suteru)K.suteru(ka.flatMap(m=>[c[m+'Url'],((c.orig||{})[m]||{}).url,((c.proc||{})[m]||{}).url]).filter(Boolean));const S={};for(const m of ka)for(const na of [m,'orig_'+m])if(As[na]&&aru.get(As[na]))S[na]=aru.get(As[na]);shaNarabe(c,S,ka)}
      let nani=ka.length>0;for(const x of Object.keys(J))if(!(x in N)){delete c[x];nani=true}
      for(const x of Object.keys(N))if(nakaMoji(c[x])!==nakaMoji(N[x])){c[x]=JSON.parse(JSON.stringify(N[x]));nani=true}
      if(!(c.modosu||(c.tantou&&c.tantou!==M.tantou))){if(c.tantou!==At)nani=true;c.tantou=At}
      const kae=ka.length>0||mieruOf(c)!==mae;if(kae&&!hajimete&&c.status==='done'&&A.status!=='done')c.status='read';
      const chuu=(w.naka||{}).chuu||null;c.kumo={sa:w.saved_at,naka:A,sha:As,tantou:At,chuu,oku:gyoOku,...(chuu&&k.moto?{moto:k.moto}:{})};delete c.kumoAt;if(nani&&!hajimete&&K.ireta)K.ireta(c);return kae?'kae':''}
    return'mada'}
  const nokoriTasu=async c=>{const me=K.me();if(!c.owner||c.owner===me)await K.kesuTasu({uid:c.uid,owner:me,tantou:c.tantou||'',oita:true,k:'ato'})};
  const sunda=async(c,k)=>{if(k==='touroku'){if(oita(c))await K.kesuTasu({uid:c.uid,owner:c.owner||K.me(),tantou:c.tantou||'',oita:true,k})}else await nokoriTasu(c)};
  async function oku(c){
    const me=K.me();if(!me)return'mada';if(!c.uid)c.uid=kumoUid();if(!c.owner)c.owner=me;if(!c.tantou)c.tantou=c.owner;let kae='',hoka=false;
    const mada=()=>SHA_NA.some(na=>{const b=shaOf(c,na);return b&&!K.up.get(b)&&!okenai.has(b)});
    if(!c.kumo){c.kumo={};if(K.okuruMae)await K.okuruMae(c)}
    for(let i=0;i<4;i++){
      const k=c.kumo;let kotowari=false;
      if(i||!k.sa||k.okuri||c.modosu||mada()){
        const g=await gyo(c.uid);if(g.z){c.kumo.hairi=g.hairi;await nokoriTasu(c);return g.z}
        if(g.w){const t=ko(g.w.tantou);if(t!==me&&t!==c.tantou&&!c.modosu)hoka=true;
          if(k.sa!==g.w.saved_at){const r=await ireru(c,g.w);if(r==='mada')return'mada';if(r)kae=r;if(!kawatta(c))return hoka?'hoka':kae||'ok'}}
        else if(k.sa||c.kumoAt)return'nai';
        if(K.isogashi(c)||!K.iru(c))return'mada'}
      for(const na of SHA_NA){const b=shaOf(c,na);if(!b||K.up.get(b)||okenai.has(b))continue;const j=await kumoJpeg(b);if(!j){okenai.add(b);continue}
        const p=c.owner+'/'+c.uid+'/'+na+'_'+kumoUid().replace(/-/g,'').slice(-12)+'.jpg',r=await oki().upload(p,j,{contentType:'image/jpeg',cacheControl:'0'});
        if(r&&r.error&&c.owner!==me&&i<3&&kumoCode(r.error)==='hoka'){kotowari=true;break}ya(r);K.up.set(b,p)}
      if(K.isogashi(c)||!K.iru(c))return'mada';if(kotowari)continue;
      const sha=shaNow(c),naka=nakaOf(c),tantou=c.tantou,q=c.kumo;if(Object.values(sha).includes('?'))continue;
      const ban=kumoUid().replace(/-/g,'').slice(-10),oku=[ban,...(q.oku||[])].slice(0,12);q.okuri={ban,naka,sha,tantou};if(K.okuruMae)await K.okuruMae(c);
      const atai={tantou,naka:{...naka,oku,...(q.chuu?{chuu:q.chuu}:{})},shashin:sha,saved_at:'now'};
      const r=q.sa?await hyo().update(atai).eq('email',c.owner).eq('card_id',c.uid).eq('saved_at',q.sa).select('saved_at'):await hyo().insert({email:c.owner,card_id:c.uid,...atai}).select('saved_at');
      if(r&&r.error&&r.error.code==='23505')continue;const l=ya(r);if(!l.length)continue;
      c.kumo={sa:l[0].saved_at,naka,sha,tantou,chuu:q.chuu||null,oku,...(q.chuu?{moto:q.moto||q.naka}:{})};delete c.kumoAt;if(tantou===me)delete c.modosu;return hoka?'hoka':kae||'ok'}
    return'mada'}
  async function tanomu(c,dare,irai){
    const modosu=()=>{c.tantou=K.me();c.modosu=true;delete c.irai};c.tantou=dare;c.irai=irai;delete c.modosu;
    for(let i=0;i<5;i++){let r;try{r=await oku(c)}catch(e){modosu();throw e}
      if(r==='mada'){modosu();return r}if(r!=='ok'&&r!=='kae')return r;if(!kawatta(c))return'ok'}
    return'ok'}
  async function kesu(x){
    const me=K.me(),{w,z}=await gyo(x.uid),ct=w&&(w.naka||{}).chuu;
    if(x.k==='furui'&&w&&Date.now()-Date.parse(w.saved_at)<NAGASA)return true;
    if(ct&&!z&&x.k!=='touroku'&&Math.abs(Date.now()-Number(ct.at))<5*60000)return false;
    if(!z&&x.k!=='ato'&&(w||x.oita)){const o=ko(w?w.email:x.owner),t=ko(w?w.tantou:x.tantou),aite=(o===me?t:o)||me,shirushi=a=>hyo().insert({email:me,card_id:'z-'+x.uid,tantou:a,naka:{owari:x.k==='touroku'?'touroku':'sakujo',at:new Date().toISOString()},shashin:{},saved_at:'now'});
      let r=await shirushi(aite);if(r&&r.error&&r.error.code==='42501'&&aite!==me)r=await shirushi(me);if(r&&r.error&&r.error.code!=='23505')throw K.ng(r.error)}
    const o=ko(w?w.email:x.owner),f=o+'/'+x.uid;
    if(w||o===me){const l=ya(await oki().list(f,{limit:100})).map(y=>f+'/'+y.name);if(l.length)ya(await oki().remove(l))}
    if(w)ya(await hyo().delete().eq('email',w.email).eq('card_id',x.uid));return true}
  async function yomu(L,dake,ato){
    const me=K.me(),out={atarashii:[],kae:[],touroku:[],sakujo:[],furui:[],nai:[],hoka:[],kesu:[],mada:0,zs:new Map(),aru:new Set()},sumi=new Set(),zs=out.zs,zh=new Map(),yomuL=[];if(!me)return out;let rows=[];
    if(dake)rows=ya(await yomuQ(GYO).eq('card_id',dake.uid));
    else for(let a=0;;a+=1000){const l=ya(await yomuQ(GYO).not('card_id','like','z-%').order('email').order('card_id').range(a,a+999));rows.push(...l);if(l.length<1000)break}
    const zu=[...new Set([...rows.map(w=>w.card_id),...(dake?[dake]:L).filter(oita).map(c=>c.uid),...L.map(c=>c.mergedUid),...(ato||[])].filter(Boolean))];
    for(let i=0;i<zu.length;i+=60)for(const z of ya(await yomuQ('card_id,naka').in('card_id',zu.slice(i,i+60).map(u=>'z-'+u)))){const u=z.card_id.slice(2),v=owari([z]);if(v&&zs.get(u)!=='touroku'){zs.set(u,v);zh.set(u,hairiOf([z]))}}
    const oku_=(na,c)=>{if(c&&!sumi.has(c)){sumi.add(c);out[na].push(c)}};
    for(const w of rows){const uid=w.card_id,c=L.find(x=>x.uid===uid),z=zs.get(uid);out.aru.add(uid);if(K.kesuchuu&&K.kesuchuu(uid))continue;
      if(z){out.kesu.push({uid,owner:w.email,tantou:w.tantou,oita:true,k:'ato'});continue}
      if(Date.now()-Date.parse(w.saved_at)>NAGASA&&!(c&&kawatta(c))){out.kesu.push({uid,owner:w.email,tantou:w.tantou,oita:true,k:'furui'});oku_('furui',c);continue}
      if(ko(w.tantou)!==me&&!(c&&c.modosu)){if(c&&!K.isogashi(c)&&(dake||!kawatta(c)))oku_('hoka',c);continue}
      if(!(c&&(K.isogashi(c)||(c.kumo&&c.kumo.sa===w.saved_at))))yomuL.push(uid)}
    for(let i=0;i<yomuL.length;i+=40)for(const w of ya(await yomuQ(GYO+',naka,shashin').in('card_id',yomuL.slice(i,i+40)))){
      let c=L.find(x=>x.uid===w.card_id);if(c){if(K.isogashi(c)||!K.iru(c))continue;const r=await ireru(c,w);if(r==='mada')out.mada++;else if(r)out.kae.push(c);continue}
      c={uid:w.card_id,owner:ko(w.email),tantou:ko(w.tantou)};if(await ireru(c,w,true)==='mada')out.mada++;else out.atarashii.push(c)}
    for(const c of dake?[dake]:L){if(sumi.has(c)||!oita(c)||K.isogashi(c)||!K.iru(c))continue;const z=zs.get(c.uid);if(z){if(c.kumo)c.kumo.hairi=zh.get(c.uid);oku_(z,c)}else if(!out.aru.has(c.uid)&&((c.kumo&&c.kumo.sa)||c.kumoAt))oku_('nai',c)}
    if(!dake){const l=[...L,...out.atarashii];for(const c of l)if(c.mergedUid&&!sumi.has(c)&&!K.isogashi(c)){const o=l.find(o=>o.uid===c.mergedUid),z=zs.get(c.mergedUid);if(o?!sumi.has(o):!z&&out.aru.has(c.mergedUid))continue;
      if(z==='touroku'){oku_('touroku',c);out.kesu.push({uid:c.uid,owner:c.owner,tantou:c.tantou,oita:true,k:'touroku'})}else{c.mergedUid='';if(c.status==='done')c.status='read';if(!out.atarashii.includes(c)&&!out.kae.includes(c))out.kae.push(c)}}
      out.atarashii=out.atarashii.filter(c=>!sumi.has(c)).sort((a,b)=>(a.tsukutta||0)-(b.tsukutta||0))}
    return out}
  async function mawasu(R,yomuKa){
    let ng=null,dame=0,o=null;const ato=yomuKa&&R.ato?R.ato():[];
    const hazusu=async(c,w)=>{if(w==='touroku'||w==='sakujo')await nokoriTasu(c);await R.hazusu(c,w)};const yaru=async f=>{if(dame>1)return undefined;try{const r=await f();dame=0;return r}catch(e){ng=ng||e;dame=e&&e.code==='login'?9:e&&e.code==='tsunagaranai'?dame+1:0;return undefined}};
    const keshite=async()=>{for(const x of [...R.kesu()])if(await yaru(()=>kesu(x)))await R.kesuSumi(x)};
    await keshite();
    if(yomuKa){o=await yaru(()=>yomu(R.L(),null,ato))||null;
      if(o){for(const x of o.kesu)await K.kesuTasu(x);for(const u of ato)if(o.zs.has(u))await nokoriTasu({uid:u});for(const c of o.atarashii)await R.tasu(c);for(const w of['touroku','sakujo','furui','nai','hoka'])for(const c of o[w])if(w!=='hoka'||!kawatta(c))await hazusu(c,w);for(const c of o.kae)await R.kae(c);await keshite()}}
    for(const c of [...R.L()])if(K.iru(c)&&!K.isogashi(c)&&(!R.okuru||R.okuru(c))&&kawatta(c)){const r=await yaru(()=>oku(c));if(r==='kae')await R.kae(c);else if(['touroku','sakujo','nai','hoka'].includes(r))await hazusu(c,r)}
    return{ng,o}}
  const furuiZ=async()=>{const me=K.me();if(!me)return;for(const z of ya(await yomuQ('email,card_id').like('card_id','z-%').lt('saved_at',new Date(Date.now()-NAGASA-5*864e5).toISOString()).limit(60))){
    const f=me+'/'+z.card_id.slice(2),l=ya(await oki().list(f,{limit:100})).map(y=>f+'/'+y.name);if(l.length)ya(await oki().remove(l));ya(await hyo().delete().eq('email',z.email).eq('card_id',z.card_id))}};
  return{jun,oita,kawatta,oku,tanomu,kesu,yomu,mawasu,furuiZ,sunda}}
function recsIru(c,w){if(!Array.isArray(c.recs)||!c.recs.length)c.recs=[{who:w.na,whoEm:w.em,whoSrc:w.na?'me':'',date:c.shotDate||w.hi,dateSrc:'shot',scene:'',sceneSrc:''}];return c.recs}
const HENNA=[[/(.{1,12}?)\1{3,}/,8],[/(.{8,40}?)\1{2,}/,0],[/(?:[^・･\s\d][・･]){5,}/,0]];
function hennaAto(v){const s=String(v||'');let a=-1,ban=0;
  HENNA.forEach(([e,n],b)=>{for(let i=0;i<s.length;){const m=e.exec(s.slice(i));if(!m)break;const p=i+m.index;if(m[0].length>=n){if(a<0||p<a){a=p;ban=b}break}i=p+1}});
  if(a>0&&(s[a]==='ー'?/[ァ-ヶ]/.test(s[a-1]):ban===2&&/[^\s\d・･、，,-]/.test(s[a-1])))a++;return a}
const yomenaiBun=(c,k,v)=>!(c&&c.yomenai&&c.yomenai[k])?'':!TELS.includes(k)?'名刺に無い字が続いていたため、その部分を外しました。名刺と見比べてください。':String(v||'').trim()?'':'名刺の番号を読み取れませんでした（桁が合いませんでした）。名刺を見て入れてください。';
function meishiShikaku(bmp){meishiShikaku.yohaku=.06;try{const W=bmp.width,H=bmp.height,k=Math.min(1,480/Math.max(W,H)),w=Math.max(1,Math.round(W*k)),h=Math.max(1,Math.round(H*k)),cv=document.createElement('canvas');cv.width=w;cv.height=h;
  const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(bmp,0,0,w,h);const d=g.getImageData(0,0,w,h).data,ring=Math.max(2,Math.round(Math.min(w,h)*.03)),R=[],G=[],B=[];cv.width=cv.height=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(x>=ring&&x<w-ring&&y>=ring&&y<h-ring)continue;const i=(y*w+x)*4;R.push(d[i]);G.push(d[i+1]);B.push(d[i+2])}
  const med=a=>{a.sort((p,q)=>p-q);return a[a.length>>1]},tsukue=[med(R),med(G),med(B)];
  const iro=(c,j)=>{const a=d[j*4]-c[0],b=d[j*4+1]-c[1],e=d[j*4+2]-c[2];return Math.sqrt(a*a+b*b+e*e)},fg=new Uint8Array(w*h);for(let j=0;j<w*h;j++)fg[j]=iro(tsukue,j)>50?1:0;
  const ooi=ok=>{const o=new Map();for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(!ok(x,y))continue;const i=(y*w+x)*4,b=(d[i]>>4)*256+(d[i+1]>>4)*16+(d[i+2]>>4),v=o.get(b)||[0,0,0,0];v[0]++;v[1]+=d[i];v[2]+=d[i+1];v[3]+=d[i+2];o.set(b,v)}
    const v=[...o.values()].sort((a,b)=>b[0]-a[0])[0];return v?[v[1]/v[0],v[2]/v[0],v[3]/v[0]]:null};
  const men=q=>{let s=0;for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4];s+=a[0]*b[1]-b[0]*a[1]}return Math.abs(s)/2};
  const tashika=(P,soto)=>{const Q=refineQuad(bmp,P,.08),yoi=refineQuad.good;if(yoi<3||!shikakuOk(Q))return null;
    if(Q.some(([x])=>x<W*.012||x>W*.988)&&Q.some(([,y])=>y<H*.012||y>H*.988))return null;
    const q=Q.map(([x,y])=>[x*k,y*k]),cx=(q[0][0]+q[1][0]+q[2][0]+q[3][0])/4,cy=(q[0][1]+q[1][1]+q[2][1]+q[3][1])/4,naka=(x,y,s)=>{for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],ax=cx+(a[0]-cx)*s,ay=cy+(a[1]-cy)*s,bx=cx+(b[0]-cx)*s,by=cy+(b[1]-cy)*s;if((bx-ax)*(y-ay)-(by-ay)*(x-ax)<0)return false}return true};if(!naka(w/2,h/2,1))return null;
    const kami=ooi((x,y)=>naka(x,y,.96));let m=0,f=0,o=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(naka(x,y,1.3)&&!naka(x,y,1.06)){const j=y*w+x;m++;f+=fg[j];if(kami&&iro(kami,j)<40)o++}
    if(!m||f/m>soto||o/m>.4)return null;
    const L=(a,b)=>Math.hypot(Q[a][0]-Q[b][0],Q[a][1]-Q[b][1]),u=L(0,1)+L(3,2),v=L(0,3)+L(1,2),hi=Math.max(u,v)/Math.min(u,v);
    meishiShikaku.yohaku=soto>.12?(yoi<4||hi<1.5||hi>1.8?.25:.12):yoi<4?.12:.06;return Q};
  const katamari=(mask,naka,soto,ichi)=>{const mi=new Uint8Array(w*h),L=[];
    for(let j=0;j<w*h;j++){if(!mask[j]||mi[j])continue;const st=[j];mi[j]=1;let n=0,x0=w,x1=0,y0=h,y1=0;const e=[1e9,-1e9,-1e9,1e9],P=[null,null,null,null];
      while(st.length){const p=st.pop(),x=p%w,y=(p-x)/w;n++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
        if(x+y<e[0]){e[0]=x+y;P[0]=[x,y]}if(x-y>e[1]){e[1]=x-y;P[1]=[x+1,y]}if(x+y>e[2]){e[2]=x+y;P[2]=[x+1,y+1]}if(x-y<e[3]){e[3]=x-y;P[3]=[x,y+1]}
        if(x>0&&mask[p-1]&&!mi[p-1]){mi[p-1]=1;st.push(p-1)}if(x<w-1&&mask[p+1]&&!mi[p+1]){mi[p+1]=1;st.push(p+1)}if(y>0&&mask[p-w]&&!mi[p-w]){mi[p-w]=1;st.push(p-w)}if(y<h-1&&mask[p+w]&&!mi[p+w]){mi[p+w]=1;st.push(p+w)}}
      if(n>=w*h*.03)L.push({n,P,sumi:(x0<2||x1>w-3)&&(y0<2||y1>h-3)})}
    L.sort((a,b)=>b.n-a.n);for(const{n,P,sumi}of L.slice(0,ichi||4)){if(sumi||n<men(P)*naka||!shikakuOk(P,1))continue;const Q=tashika(P.map(([x,y])=>[x/k,y/k]),soto);if(Q)return Q}return null};
  const Q1=katamari(fg,.7,.12);if(Q1)return Q1;
  const P0=haikeiKara(bmp),Q0=P0&&tashika(P0,.12);if(Q0)return Q0;
  const kami=ooi((x,y)=>x>=w*.2&&x<w*.8&&y>=h*.2&&y<h*.8),ka=new Uint8Array(w*h);if(!kami)return null;for(let j=0;j<w*h;j++)ka[j]=iro(kami,j)<48?1:0;
  return katamari(ka,.6,.35,1)}catch(e){return null}}
async function yomuSha(blob,marugoto){const bmp=await createImageBitmap(blob),W=bmp.width,H=bmp.height;let x=0,y=0,w=W,h=H,kiri=false,tate=false;
  if(!marugoto){const R=meishiShikaku(bmp);if(R){const L=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);tate=L(R[0],R[3])>L(R[0],R[1])*1.1;const X=R.map(p=>p[0]),Y=R.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),m=meishiShikaku.yohaku*Math.max(x1-x0,y1-y0);
    x=Math.max(0,Math.floor(x0-m));y=Math.max(0,Math.floor(y0-m));w=Math.min(W,Math.ceil(x1+m))-x;h=Math.min(H,Math.ceil(y1+m))-y;kiri=w*h<W*H*.92;if(!kiri){x=y=0;w=W;h=H}}}
  const k=Math.min(1,(tate||h>w*1.1?2000:1600)/Math.max(w,h),Math.sqrt(3.5e6/(w*h))),cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(w*k));cv.height=Math.max(1,Math.round(h*k));
  const g=cv.getContext('2d');g.imageSmoothingQuality='high';g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.drawImage(bmp,x,y,w,h,0,0,cv.width,cv.height);try{bmp.close()}catch(e){}
  const b=await toBlob(cv);cv.width=cv.height=0;if(!b)throw Object.assign(new Error('写真を用意できませんでした'),{code:'image_rejected'});
  return{blob:blob.name?new File([b],blob.name,{type:b.type}):b,kiri,sumi:q=>Array.isArray(q)&&kiri?q.map(p=>Array.isArray(p)?[(x+p[0]*w)/W,(y+p[1]*h)/H]:p):q}}
async function yomuMeishi(front,back,T){const f=(r,k)=>String((r&&r.fields&&r.fields[k])||'').trim(),tarinai=r=>!f(r,'company')||!f(r,'name')||!['tel','mobile','email'].some(k=>f(r,k));
  const S=async m=>{const l=[await yomuSha(front,m)];if(back)l.push(await yomuSha(back,m));return l};
  let s=await S(false),res=await T(s.map(x=>x.blob));if(s.some(x=>x.kiri)&&tarinai(res)){const s2=await S(true),r2=await T(s2.map(x=>x.blob));if(!tarinai(r2)||!res){s=s2;res=r2}}
  return{...res,corners:s[0].sumi((res||{}).corners),...(s[1]?{back_corners:s[1].sumi((res||{}).back_corners)}:{})}}
function yomiIreru(c,res,w){
  const f=(res&&res.fields)||{},ai={},te=c.ai&&c.final?KEYS.filter(k=>c.final[k]!==(c.ai[k]||'')).map(k=>[k,c.final[k]]):[];
  for(const k of KEYS)ai[k]=typeof f[k]==='string'?f[k].trim():(f[k]==null?'':String(f[k]));
  const yomenai={};for(const k of KEYS)if(!TELS.includes(k)&&k!=='postal'){const p=hennaAto(ai[k]);if(p>=0){yomenai[k]=ai[k].slice(p,p+40);ai[k]=ai[k].slice(0,p).replace(/[\s・･、，,-]+$/,'')}}
  const ps=['tel','tel2','tel3'].flatMap(k=>String(ai[k]||'').split(/\s*[\/／]\s*/)).map(s=>s.trim()).filter(Boolean);if(ps.length){ai.tel=ps[0]||'';ai.tel2=ps[1]||'';ai.tel3=ps.slice(2).join(' / ')}
  ai.name=toName(ai.name);ai.name_kana=toKata(ai.name_kana);ai.company_kana=toKata(ai.company_kana);for(const k of TELS)ai[k]=toTel(ai[k]);
  for(const k of TELS){const l=String(ai[k]||'').split(' / ').filter(Boolean),ng=l.filter(p=>telKetaNG(p));if(ng.length){yomenai[k]=ng.join(' / ');ai[k]=l.filter(p=>!telKetaNG(p)).join(' / ')}}
  c.ai=ai;c.final={...ai};for(const[k,v]of te)c.final[k]=v;c.low=Array.isArray(res&&res.low)?res.low.filter(k=>KEYS.includes(k)):[];for(const k of Object.keys(yomenai))if(!c.low.includes(k))c.low.push(k);
  c.yomenai=yomenai;c.kiiroZumi=false;
  c.memo=typeof(res&&res.handwriting)==='string'?res.handwriting:'';{const p=hennaAto(c.memo);if(p>=0)c.memo=c.memo.slice(0,p).replace(/[\s・･、，,-]+$/,'')}if(!c.noteTe)c.note=c.memo.trim();
  const md=typeof(res&&res.met_date)==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(res.met_date.trim())?res.met_date.trim():'';
  c.aiDaihyo=typeof(res&&res.daihyo)==='string'?res.daihyo.trim():'';c.aiScene='';c.aiRecv=md;
  recsIru(c,w);if(md)for(const r of c.recs)if(r.dateSrc==='shot'){r.date=md;r.dateSrc='ai'}
  c.tags=Array.isArray(c.tags)?c.tags:[];c.intro=c.intro||'';c.referred=Array.isArray(c.referred)?c.referred:[]}
function tagKimeru(c,l){const n=kNorm(c.final&&c.final.company);if((c.tags||[]).length||!n)return false;
  const a=(l||[]).filter(x=>x.tag&&kNorm(x.co)===n),ts=[...new Set(a.map(x=>x.tag))],sh=[...new Set(a.map(x=>x.shurui||''))];if(ts.length!==1||ts[0]==='顧客'||!TAGS.includes(ts[0]))return false;
  c.tags=[ts[0]];if(sh.length===1&&(SHURUI[ts[0]]||[]).includes(sh[0]))c.shurui=sh[0];c.tagWhy='登録済みの同じ会社の名刺'+(a.length>1?a.length+'枚':'')+'と同じ「'+ts[0]+(c.shurui?'・'+c.shurui:'')+'」を選びました';return true}
function torokuKata(c,mh){
  const tag=(c.tags||[])[0],kya=tag==='顧客',bh=ktStrong(c,'bp'),saki=rel=>ktRel(c,rel).map(h=>({app:h.kind,id:h.id,waku:h.waku||null})),idou=ktRel(c,'idou'),kou=ktRel(c,'koukei');
  return{f:{...c.final,name:toName(c.final.name)},tag:TAG_OKURU[tag]||tag,shurui:(SHURUI[tag]||[]).includes(c.shurui)?c.shurui:'',kokyakuIreru:kya?true:undefined,biko:kya?'':String(c.biko||'').trim(),
    recvs:(c.recs||[]).map(x=>({date:x.date,scene:'',who:x.whoEm||''})),memo:c.note||'',intro:c.intro||'',introTo:(c.referred||[]).filter(Boolean),zennin:c.prev||'',
    meishiId:mh?mh.id:'',koshin:c.koshinAll?KEYS.slice():[],kokyakuKoshin:c.koshinAll===true,kokyakuId:kya&&c.kokyaku?c.kokyaku.id:'',denwa:denwaOf(c),kokyakuNew:kya&&!c.kokyaku&&c.kokyakuNew?{...c.kokyakuNew}:null,
    bpId:bh?bh.id:'',mikomi:MIKOMI_TAG.includes(tag)?(c.mikomi||''):'',denwacho:kya?undefined:denOf(c)===true,daihyo:kya?(c.kokyaku&&!c.kokyaku.tel?daihyoOf(c):''):daihyoOf(c),
    idou:idou.length&&(c.idouKind==='tenshoku'||c.idouKind==='kenmu')?{kind:c.idouKind,company:idou[0].fields.company||'',saki:saki('idou')}:null,koukei:kou.length&&c.koukeiOn!==false?{saki:saki('koukei')}:null}}
async function tourokuSha(c){const o={};for(const m of ['front','back'])if(c[m]){let u='';
    try{const bm=await createImageBitmap(c[m]),k=Math.min(1,1600/Math.max(bm.width,bm.height)),cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(bm.width*k));cv.height=Math.max(1,Math.round(bm.height*k));const g=cv.getContext('2d');g.imageSmoothingQuality='high';g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);g.drawImage(bm,0,0,cv.width,cv.height);try{bm.close()}catch(e){}u=cv.toDataURL('image/jpeg',.9);cv.width=cv.height=0}catch(e){u=''}
    if(!/^data:image\/jpeg;base64,.{100}/.test(u))throw Object.assign(new Error('名刺の写真を用意できませんでした。もう一度お試しください。直らないときは、写真を撮り直してください'),{code:'katachi'});o[m]=u}
  return o}
const tourokuShaOf=async(c,mh)=>!mh?tourokuSha(c):mh.shaNashi?tourokuSha(c).catch(()=>({})):{};
const gyoBan=c=>{const u=c.kumo||{};return[(u.oku||[])[0],(u.okuri||{}).ban].filter(Boolean)};
async function tourokuTanomu(Y,c,o,ban,tan){
  const a={uid:c.uid,owner:c.owner||'',oita:!!(c.kumo&&c.kumo.sa),ban:ban||gyoBan(c),tan:tan||kumoUid()},sumi=r=>{if(c.kumo)c.kumo.hairi=r.oku||[];return{k:'ok',r,hoka:!!r.mae&&r.tan!==a.tan}},kireta=e=>['tsunagaranai','fumei','yameta'].includes(e&&e.code);
  if(o)try{return sumi(await Y('toroku',{...a,o},150000)||{})}catch(e){const k=e&&e.code;if(k==='sudeni')return{k:'sakujo'};if(k==='nai'||k==='kawatta')return{k};if(!kireta(e))throw e}
  for(let i=0;i<3;i++){if(i)await new Promise(r=>setTimeout(r,2500));
    try{const t=await Y('tashikame',a,130000)||{};if(t.jotai==='touroku')return sumi({...(t.r||{}),mae:true});if(['sakujo','nai','mada','chuu'].includes(t.jotai))return{k:t.jotai}}catch(e){if(!kireta(e))return{k:'fumei'}}}
  return{k:'fumei'}}
const D = { card: new Map(), men: new Map(), kaisha: new Map(), hito: new Map(), me: '', dom: '', ima: '', menIma: '', hitoAt: 0, koushin: 0, jotai: '', ayamari: null, menNashi: false };
let KS = new Map();
let KNA = [];
let KEXA = new Map();
const kikite = new Set();
const kiku = (f) => { kikite.add(f); return () => kikite.delete(f); };
const shiraseru = (nani) => { for (const f of [...kikite]) { try { f(nani); } catch (e) { console.error(e); } } };
const NAGASA = 14 * NICHI;
let SEDAI = 0;
let maeM = '';
async function hitoKawari(m) { const a = D.me || maeM; if (!m || !a || m === a) return false; await hikaeKesu().catch((e) => console.warn(e)); kura.akeru(); return true; }
async function hikaeYomu() {
  const [cs, ms, meta, kai, hi] = await Promise.all([kura.zenbu('card'), kura.zenbu('men'), kura.yomu('kv', 'meta'), kura.yomu('kv', 'kaisha'), kura.yomu('kv', 'hito')]);
  maeM = (meta && meta.me) || ''; if (!maeM || Date.now() - (meta.koushin || 0) > NAGASA) return false;
  Object.assign(D, { me: meta.me, dom: meta.dom, ima: meta.ima, menIma: meta.menIma, hitoAt: meta.hitoAt || 0, koushin: meta.koushin || 0 });
  D.card = new Map(cs.map((c) => [c.id, c])); D.men = new Map(ms.map((m) => [m.k, m]));
  kaishaIreru(kai || []); hitoIreru(hi || []);
  kumitate();
  return D.card.size > 0;
}
const kaishaIreru = (l) => { D.kaisha = new Map(l.map((x) => [x.id, x])); };
const hitoIreru = (l) => { D.hito = new Map(); for (const h of l) { D.hito.set(h.m, h); if (h.k) D.hito.set('k:' + h.k, h); } };
const hitoOf = (w) => (w && (D.hito.get('k:' + w.c) || D.hito.get(String(w.c || '').toLowerCase()) || [...D.hito.values()].find((h) => naN(h.n) === naN(w.n)))) || null;
const watashiM = () => D.me || kippuMail;
const jibunKa = (w) => { const h = hitoOf(w); return !!h && h.m === D.me; };
const seiOf = (n) => String(n || '').trim().split(/[\s　]/)[0];
async function hikaeKesu() {
  SEDAI++;
  D.card.clear(); D.men.clear(); D.kaisha.clear(); D.hito.clear(); maeM = '';
  Object.assign(D, { me: '', dom: '', ima: '', menIma: '', hitoAt: 0, koushin: 0 }); Object.assign(YO, { list: null, at: 0, jotai: '', ayamari: null });
  shaMemKesu(); torikomiWasureru(); kumitate();
  await kura.zenbuKesu();
}
let dokiNow = null;
const doki = (o) => dokiNow || (dokiNow = dokiDo(o || {}).finally(() => { dokiNow = null; }));
async function dokiAto(o) { do { if (dokiNow) await dokiNow.catch(() => {}); } while (o && dokiNow); return doki(o); }
const sukoshiMae = (iso) => { const t = Date.parse(iso || ''); return t > 0 ? new Date(t - 120000).toISOString() : ''; };
const menKazu = () => { let n = 0; for (const m of D.men.values()) n += (m.ids || []).length; return n; };
async function dokiDo(o) {
  D.jotai = 'yomu'; D.ayamari = null; shiraseru('jotai');
  let g = SEDAI; const nao = () => { if (g !== SEDAI) throw new Shippai('yameta', '止めました。'); }, yonde = async (a) => { const x = await yomuFn('doki', a, 60000); nao(); return x; };
  try {
    const hitoIru = o.zenbu || o.hito || !D.kaisha.size || !D.hito.size || Date.now() - D.hitoAt > 6 * 36e5;
    const kara = o.zenbu || !D.card.size ? '' : sukoshiMae(D.ima), menKara = o.zenbu || !D.men.size ? '' : sukoshiMae(D.menIma);
    let r = await yonde({ kara, menKara, hito: hitoIru }), zen = !kara, menZen = !menKara;
    if (await hitoKawari(r.me)) { g = SEDAI; r = await yonde({ kara: '', menKara: '', hito: true }); zen = menZen = true; }
    await tasu(r, zen, menZen, nao);
    const cardChigau = !zen && D.card.size !== r.card.total, menChigau = !menZen && r.men && menKazu() !== r.men.total;
    if (cardChigau || menChigau) {
      const q = await yonde({ kara: cardChigau ? '' : sukoshiMae(r.ima), menKara: menChigau ? '' : sukoshiMae(r.ima), hito: false });
      await tasu(q, cardChigau, menChigau, nao);
    }
    D.koushin = Date.now(); D.jotai = ''; D.menNashi = !r.men && !D.men.size;
    await metaOku();
    kumitate(); shiraseru('data');
    return true;
  } catch (e) {
    if (g !== SEDAI) throw e;
    D.jotai = 'ng'; D.ayamari = e;
    if (e && e.code === 'zaiseki') await hikaeKesu(); else kumitate();
    shiraseru('jotai'); shiraseru('data');
    throw e;
  }
}
const metaOku = () => kura.oku('kv', 'meta', { me: D.me, dom: D.dom, ima: D.ima, menIma: D.menIma, hitoAt: D.hitoAt, koushin: D.koushin }).catch((e) => console.warn(e));
async function tasu(r, zen, menZen, nao) {
  nao(); kura.akeru(); D.me = r.me; D.dom = r.dom || D.dom;
  if (zen) D.card = new Map(); r.card.list.forEach((c) => D.card.set(c.id, c)); D.ima = r.ima;
  let ml = null;
  if (r.men) {
    if (menZen) D.men = new Map();
    ml = r.men.list.map((m) => {
      const a = D.men.get(m.k); if (!a) return m;
      return { ...m, ids: [...new Set((a.ids || []).concat(m.ids || []))], ...(m.aite ? {} : a.aite ? { aite: a.aite } : {}) };
    });
    ml.forEach((m) => D.men.set(m.k, m)); D.menIma = r.ima;
  }
  if (r.kaisha) { kaishaIreru(r.kaisha); D.hitoAt = Date.now(); }
  if (r.hito) hitoIreru(r.hito);
  try {
    await (zen ? kura.irekae('card', r.card.list.map(shitaji)) : kura.ireru('card', r.card.list.map(shitaji)));
    nao(); if (ml) await (menZen ? kura.irekae('men', ml.map(shitaji)) : kura.ireru('men', ml.map(shitaji)));
    nao(); if (r.kaisha) await kura.oku('kv', 'kaisha', r.kaisha);
    nao(); if (r.hito) await kura.oku('kv', 'hito', r.hito);
  } catch (e) { if (e && e.code === 'yameta') throw e; console.warn('端末の控えに書けませんでした', e); }
  nao();
}
const shitaji = (o) => { const q = {}; for (const k in o) if (k[0] !== '_') q[k] = o[k]; return q; };
const JISHA = /^(ウィズダムワークス|社会保険労務士法人ウィズダムワークス)$/i;
const jishaKa = (n) => JISHA.test(n);
function kumitate() {
  KS = new Map(); KEXA = new Map();
  for (const k of D.kaisha.values()) {
    const key = 'k:' + k.id, n = coN(k.co);
    KS.set(key, { key, id: k.id, no: k.no, na: k.co, kana: k.k, n, cards: [], men: [], saigo: '' });
    if (n && !KEXA.has(n)) KEXA.set(n, key);
  }
  for (const c of D.card.values()) {
    c._na = naN(c.na); c._naK = naN(hira(c.naK || '')); c._sei = myouji(c.na); c._co = coN(c.co);
    c._bu = jiSoroe([c.bu, c.co].filter(Boolean).join(' ')).replace(/\s/g, '');
    c._men = [];
    let key = c.kyaku && KS.has('k:' + c.kyaku) ? 'k:' + c.kyaku : KEXA.get(c._co) || (c._co ? 'n:' + c._co : 'c:' + c.id);
    let K = KS.get(key);
    if (!K) { K = { key, id: '', no: '', na: c.co || '（会社名なし）', kana: c.coK || '', n: c._co, cards: [], men: [], saigo: '' }; KS.set(key, K); if (c._co && !KEXA.has(c._co)) KEXA.set(c._co, key); }
    if (!K.kana && c.coK) K.kana = c.coK;
    K.cards.push(c); c._ck = key;
    const who = (c.uke || []).flatMap((u) => (u.who || []).map((w) => w.n));
    c._s = sagasuN([c.co, K.na, c.coK, c.bu, c.yaku, c.na, (c.na || '').replace(/[\s　]/g, ''), c.naK, (c.naK || '').replace(/[\s　]/g, ''), c.mail, c.memo, c.biko, c.jusho, (c.tag || []).join(' '), c.shurui, who.join(' ')].filter(Boolean).join('\n'));
    c._d = (c.tel || []).concat(c.kei || [], c.fax || [], c.daihyo || []).map(digits).join(' ');
    c._jibun = (c.uke || []).some((u) => (u.who || []).some(jibunKa));
  }
  KNA = [...KEXA.entries()].filter(([n]) => n.length >= 3 && !jishaKa(n)).map(([n, key]) => ({ n, key })).sort((a, b) => b.n.length - a.n.length);
  const kyou_ = kyou();
  for (const m of D.men.values()) {
    m._hito = []; m._hoka = []; m._ck = '';
    let K = m.no && KS.get('k:' + m.no), nokori = '';
    if (!K && (m.co || m.moto)) { const a = kaishaMitsukeru(m.co || m.moto); if (a) { K = a.K; nokori = a.nokori; } }
    if (!K && m.co) { const n = coN(m.co); if (n) { K = { key: 'n:' + n, id: '', no: '', na: m.co, kana: '', n, cards: [], men: [], saigo: '' }; KS.set(K.key, K); KEXA.set(n, K.key); } }
    if (!K) { const a = aiteWakeru(m.aite); m._hoka = a.map((x) => x.moto); continue; }
    m._ck = K.key; m._nokori = nokori; K.men.push(m);
    const shi = nokori ? shitenDe(K.cards, nokori).cards : [];
    for (const t of aiteWakeru(m.aite)) {
      let h = shi.length ? hitoAteru(t, shi) : []; if (!h.length) h = hitoAteru(t, K.cards);
      if (h.length) h.forEach((c) => { if (!m._hito.includes(c)) { m._hito.push(c); c._men.push(m); } }); else if (!m._hoka.includes(t.moto)) m._hoka.push(t.moto);
    }
  }
  for (const c of D.card.values()) {
    const l = (c.uke || []).filter((u) => hiKa(u.hi)).map((u) => ({ hi: u.hi, shu: 'uke', u, who: u.who || [] }))
      .concat(c._men.filter((m) => hiKa(m.hi)).map((m) => ({ hi: m.hi, shu: 'men', m, who: m.who || [] })));
    c._ai = l.sort((a, b) => (a.hi < b.hi ? 1 : a.hi > b.hi ? -1 : a.shu === 'men' ? -1 : 1));
    c._uketa = hiKa(c.saigo) ? c.saigo : (c.uke || []).map((u) => u.hi).filter(hiKa).sort().pop() || String(c.tsukuri || '').slice(0, 10);
    const s = c._ai.find((x) => x.hi <= kyou_); c._saigo = s ? s.hi : '';
  }
  for (const K of KS.values()) {
    K.men.sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0));
    K.cards.sort((a, b) => (a._saigo < b._saigo ? 1 : a._saigo > b._saigo ? -1 : a._uketa < b._uketa ? 1 : -1));
    const m0 = K.men.find((m) => m.hi <= kyou_), c0 = K.cards[0];
    K.saigo = [m0 ? m0.hi : '', c0 ? c0._saigo : ''].sort().pop();
  }
}
function kaishaMitsukeru(v) {
  const t = coN(v); if (t.length < 2 || jishaKa(t)) return null;
  const e = KEXA.get(t); if (e) return { K: KS.get(e), nokori: '' };
  const h = KNA.find((x) => t.includes(x.n) && (x.n.length >= 4 || t.startsWith(x.n)));
  if (h) return { K: KS.get(h.key), nokori: jiSoroe(v).replace(/[\s　]/g, '').toLowerCase().replace(h.n, ' ').trim() };
  if (t.length >= 4) { const g = KNA.filter((x) => x.n.includes(t)); if (g.length === 1) return { K: KS.get(g[0].key), nokori: '' }; }
  return null;
}
const SHITEN = /([^\s（）()・]{1,10}?)(支店|支社|本店|本社|営業所|出張所|営業部|事業部|センター|工場|ローンプラザ)/;
function shitenDe(cards, nokori) {
  const t = jiSoroe(nokori).replace(/株式会社|有限会社/g, ' ').trim(), m = SHITEN.exec(t);
  const kotoba = m ? [m[1] + m[2], m[1]] : t.split(/[\s　]+/).filter((x) => x.length >= 2 && x.length <= 10);
  for (const w of kotoba) { if (w.length < 2) continue; const h = cards.filter((c) => c._bu.includes(w)); if (h.length) return { cards: h, kotoba: w }; }
  if (m && m[1].length >= 2) { const h = cards.filter((c) => jiSoroe(c.jusho || '').includes(m[1])); if (h.length) return { cards: h, kotoba: m[1] }; }
  return { cards: [], kotoba: m && m[1].length >= 2 ? m[1] : '' };
}
function zenkai(K, shibo) {
  const kyou_ = kyou(), w = (shibo && shibo.kotoba) || '', S = w ? shibo.cards : K.cards;
  const kono = (m) => !w || m._hito.some((c) => S.includes(c)) || jiSoroe([m.moto, m.co, m.ken].filter(Boolean).join(' ')).replace(/\s/g, '').includes(w);
  const men = K.men.filter((m) => hiKa(m.hi) && m.hi <= kyou_ && Date.parse(m.at) <= Date.now() && kono(m));
  const mh = men.find((m) => m._hito.length || m._hoka.length) || null;
  let u = ''; for (const c of S) for (const x of c.uke || []) if (hiKa(x.hi) && x.hi <= kyou_ && x.hi > u) u = x.hi;
  const m0 = men[0] || null, hi = mh && mh.hi >= u ? mh.hi : u;
  if (!hi) return m0 ? { hi: m0.hi, kata: m0.kata || '面談', hito: [], hoka: [], who: m0.who || [], men: m0, nashi: true, ato: null } : null;
  const hito = [], who = []; let kata = '名刺交換', mm = null;
  const whoT = (l) => (l || []).forEach((w) => { if (!who.some((x) => x.n === w.n)) who.push(w); });
  if (mh && mh.hi === hi) { mm = mh; kata = mh.kata || '面談'; mh._hito.forEach((c) => hito.push(c)); whoT(mh.who); }
  if (u === hi) for (const c of S) for (const x of c.uke || []) if (x.hi === hi) { if (!hito.includes(c)) hito.push(c); whoT(x.who); }
  return { hi, kata, hito, hoka: mm ? mm._hoka : [], who, men: mm, nashi: false, ato: m0 && m0.hi > hi ? m0 : null };
}
const HOUMON = /訪問|来客|来社|Web|WEB|ウェブ|商談|面談/;
function yoteiAteru(ev) {
  const o = { ev, K: null, shibo: { cards: [], kotoba: '' }, aite: [], z: null, sho: null, houmon: HOUMON.test(ev.label || '') };
  let nokori = '';
  if (ev.cust) { const k = [...D.kaisha.values()].find((x) => x.no === ev.cust) || D.kaisha.get(ev.cust); if (k) o.K = KS.get('k:' + k.id) || null; }
  for (const t of [ev.co, ev.na, ev.basho]) { if (o.K || !t) continue; const a = kaishaMitsukeru(t); if (a) { o.K = a.K; nokori = a.nokori; } }
  if (o.K && !nokori && ev.na) { const t = jiSoroe(ev.na).replace(/[\s　]/g, '').toLowerCase(); nokori = t.replace(o.K.n, ' ').trim(); }
  const t = naN(ev.na);
  const naeru = (c) => c._na.length >= 3 && !jishaKa(c._co) && t.includes(c._na);
  if (o.K) {
    if (nokori) o.shibo = shitenDe(o.K.cards, nokori);
    const moto = o.shibo.cards.length ? o.shibo.cards : o.K.cards, zenmei = moto.filter(naeru);
    const keisho = aiteWakeru(nokori.replace(SHITEN, ' ')).flatMap((x) => hitoAteru(x, moto));
    o.aite = [...new Set(zenmei.concat(zenmei.length ? [] : keisho))];
    o.z = zenkai(o.K, o.shibo);
  } else {
    const h = [...D.card.values()].filter((c) => c._na.length >= 4 && naeru(c));
    if (h.length && h.length <= 3) { o.aite = h; o.K = KS.get(h[0]._ck) || null; if (o.K) o.z = zenkai(o.K); }
  }
  if (ev.shoukai) {
    const s = ev.shoukai, a = kaishaMitsukeru([s.moto, s.shiten].filter(Boolean).join(' ')) || kaishaMitsukeru(s.moto);
    const kc = a ? a.K.cards : [], sc = a && s.shiten ? shitenDe(kc, s.shiten).cards : [];
    const h = aiteWakeru(s.tantou).flatMap((x) => { const y = sc.length ? hitoAteru(x, sc) : []; return y.length ? y : hitoAteru(x, kc); });
    o.sho = { ...s, K: a ? a.K : null, hito: [...new Set(h)] };
  }
  return o;
}
const miseruKa = (o) => !!(o.K || o.aite.length || o.houmon || o.ev.cust || o.ev.co);
const kaishiOf = (ev) => (ev.ki ? Date.parse(ev.ki) : hiMs(ev.hi)), owariOf = (ev) => (ev.shu ? Date.parse(ev.shu) : ev.ki ? Date.parse(ev.ki) + 36e5 : hiMs(ev.hi) + NICHI);
const evHi = (ev) => (ev.ki ? ymdOf(Date.parse(ev.ki)) : ev.hi);
const YO = { list: null, at: 0, jotai: '', ayamari: null };
let yoNow = null;
async function yoteiYomuG(o) {
  if (yoNow) return yoNow;
  if (!(o && o.ima) && YO.list && Date.now() - YO.at < 5 * 60000) return null;
  const g = SEDAI;
  return (yoNow = (async () => {
    if (!YO.list) { const h = await kura.yomu('kv', 'yotei').catch(() => null); if (h && h.me === D.me && h.hi === kyou()) { YO.list = h.list; YO.at = 0; shiraseru('yotei'); } }
    YO.jotai = 'yomu'; YO.ayamari = null; shiraseru('yotei');
    try {
      const a = hiMs(kyou()), r = await yomuFn('yotei', { kara: new Date(a).toISOString(), made: new Date(a + 15 * NICHI).toISOString() }, 40000);
      if (g !== SEDAI) return;
      YO.list = r.list; YO.at = Date.now(); YO.jotai = '';
      kura.oku('kv', 'yotei', { me: D.me, hi: kyou(), list: r.list }).catch(() => {});
    } catch (e) { if (g !== SEDAI) return; YO.jotai = 'ng'; YO.ayamari = e; }
    shiraseru('yotei');
  })().finally(() => { yoNow = null; }));
}
function sagasu(q, list) {
  const ws = sagasuN(q).split(/[\s　]+/).filter(Boolean); if (!ws.length) return list;
  const hit = (c) => ws.every((w) => c._s.includes(w) || (/^[\d-]{3,}$/.test(w) && c._d.includes(w.replace(/-/g, ''))));
  const ten = (c) => { const w = ws[0]; let p = 0; const na = sagasuN(c.na || '').replace(/\s/g, ''), nk_ = c._naK || '', co = hira(c._co || ''), ck = sagasuN(c.coK || ''); if (na.startsWith(w) || nk_.startsWith(w)) p += 4; if (co.startsWith(w) || ck.startsWith(w)) p += 3; if (na.includes(w) || nk_.includes(w)) p += 2; if (co.includes(w) || ck.includes(w)) p += 1; return p; };
  return list.filter(hit).map((c, i) => ({ c, i, p: ten(c) })).sort((a, b) => b.p - a.p || a.i - b.i).map((x) => x.c);
}
const SHA_S = 480, SHA_L = 1600, SHA_LMAX = 200, SHA_MEM = 280;
const shaMem = new Map();
function shaMemKesu() { for (const u of shaMem.values()) URL.revokeObjectURL(u); shaMem.clear(); }
function shaOboe(k, blob) {
  const u = URL.createObjectURL(blob); shaMem.set(k, u);
  while (shaMem.size > SHA_MEM) { const [k0, u0] = shaMem.entries().next().value; URL.revokeObjectURL(u0); shaMem.delete(k0); }
  return u;
}
const shaMiru = (k) => { const u = shaMem.get(k); if (u) { shaMem.delete(k); shaMem.set(k, u); } return u || null; };
const tatenaga = (w, h) => h > w * 1.05;
const tateNara = (im, w) => { im.onload = () => w.classList.toggle('tate', tatenaga(im.naturalWidth, im.naturalHeight)); return im; };
let TATE = null;
const tateL = () => TATE || (TATE = new Set(oboe.get('tate', '').split(' ').filter(Boolean)));
const tateKa = (f) => tateL().has(f.k);
function tateOboe(f, t) { const s = tateL(); if (s.has(f.k) === t) return; if (t) s.add(f.k); else s.delete(f.k); oboe.set('tate', [...s].slice(-800).join(' ')); }
async function chijimeru(blob, naga, q) {
  const bmp = await createImageBitmap(blob), r = Math.min(1, naga / Math.max(bmp.width, bmp.height));
  const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(bmp.width * r)); cv.height = Math.max(1, Math.round(bmp.height * r));
  const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(bmp, 0, 0, cv.width, cv.height);
  try { bmp.close(); } catch (_) {  }
  const b = await new Promise((ok) => cv.toBlob(ok, 'image/jpeg', q)), t = tatenaga(cv.width, cv.height); cv.width = cv.height = 0;
  if (!b) throw new Error('写真を縮められませんでした'); b.tate = t; return b;
}
const hikaeSha = async (k, b, g) => { try { const a = await b.arrayBuffer(); if (g !== SEDAI) return; await kura.oku('sha', k, { b: a, t: b.type || 'image/jpeg', at: Date.now() }); } catch (e) { console.warn('写真を控えられませんでした', e && e.name); } };
let shaN = 0; const shaMachi = [];
const junban = (f) => new Promise((ok, ng) => { shaMachi.push({ f, ok, ng }); shaSusumu(); });
function shaSusumu() {
  while (shaN < 4 && shaMachi.length) {
    const { f, ok, ng } = shaMachi.pop(); shaN++;
    f().then(ok, ng).finally(() => { shaN--; shaSusumu(); });
  }
}
const shaIma = new Map();
function shashin(f, ookii) {
  const k = f.k + (ookii ? ':l' : ':s'), aru = shaMiru(k);
  if (aru) return Promise.resolve(aru);
  if (shaIma.has(k)) return shaIma.get(k);
  const g = SEDAI, nao = () => { if (g !== SEDAI) throw new Shippai('yameta', '止めました。'); };
  const p = (async () => {
    const h = await kura.yomu('sha', k).catch(() => null);
    if (h && h.b) { if (ookii && Date.now() - h.at > NICHI) kura.oku('sha', k, { ...h, at: Date.now() }).catch(() => {}); return shaOboe(k, new Blob([h.b], { type: h.t })); }
    const moto = await junban(async () => { nao(); return shashinToru(f.k); }); nao();
    let s, l;
    try { s = await chijimeru(moto, SHA_S, .8); if (ookii) l = await chijimeru(moto, SHA_L, .86); }
    catch (_) { s = moto; l = moto; }
    if (s.tate !== undefined) tateOboe(f, s.tate); await hikaeSha(f.k + ':s', s, g);
    if (ookii) { await hikaeSha(k, l, g); shaHerasu(); return shaOboe(k, l); }
    return shaOboe(k, s);
  })().finally(() => shaIma.delete(k));
  shaIma.set(k, p); return p;
}
let shaHeraT = 0;
function shaHerasu() {
  if (Date.now() - shaHeraT < 60000) return; shaHeraT = Date.now();
  (async () => {
    const ks = (await kura.kagi('sha')).filter((k) => String(k).endsWith(':l')); if (ks.length <= SHA_LMAX) return;
    const l = []; for (const k of ks) { const v = await kura.yomu('sha', k); l.push({ k, at: (v && v.at) || 0 }); }
    l.sort((a, b) => a.at - b.at); await kura.kesu('sha', l.slice(0, ks.length - SHA_LMAX).map((x) => x.k));
  })().catch(() => {});
}
const shaMi = typeof IntersectionObserver === 'function' ? new IntersectionObserver((l) => { for (const x of l) if (x.isIntersecting) { shaMi.unobserve(x.target); const f = x.target._yomu; if (f) f(); } }, { rootMargin: '320px 0px', scrollMargin: '320px 0px' }) : null;
function shaHameru(img, f, ookii, dameDattara) {
  const ban = img._ban = (img._ban || 0) + 1; let deta = false;
  const dasu = (u) => new Promise((ok) => {
    if (img._ban !== ban) { ok(); return; } deta = true; img.onload = () => { img.classList.add('deta'); const w = img.closest('.mei'), t = tatenaga(img.naturalWidth, img.naturalHeight); if (w) w.classList.toggle('tate', t); tateOboe(f, t); ok(); }; img.onerror = ok; img.src = u; });
  const yomu = async () => {
    try {
      if (ookii) { const l = shaMiru(f.k + ':l'); if (!l) { const s = await shashin(f, false); await dasu(s); } await dasu(await shashin(f, true)); }
      else await dasu(await shashin(f, false));
    } catch (e) { if (dameDattara && img._ban === ban) dameDattara(e, deta); }
  };
  const u = shaMiru(f.k + (ookii ? ':l' : ':s')); if (u) { dasu(u); return; }
  if (shaMi && !ookii) { img._yomu = yomu; shaMi.observe(img); } else yomu();
}
const SHA_ALL = { ima: false, yameru: false, n: 0, zen: 0, ng: 0 };
async function shaZenbu(kawatta) {
  if (SHA_ALL.ima) return; Object.assign(SHA_ALL, { ima: true, yameru: false, n: 0, ng: 0 });
  try {
    const aru = new Set(await kura.kagi('sha')), l = [];
    for (const c of D.card.values()) for (const f of [c.omote, c.ura]) if (f) l.push(f);
    SHA_ALL.zen = l.length; const nokori = l.filter((f) => !aru.has(f.k + ':s')); SHA_ALL.n = l.length - nokori.length; kawatta();
    const hitori = async () => { while (nokori.length && !SHA_ALL.yameru) { const f = nokori.shift(); try { await shashin(f, false); SHA_ALL.n++; } catch (e) { SHA_ALL.ng++; if (e.code === 'login' || e.code === 'tsunagaranai') SHA_ALL.yameru = true; } kawatta(); } };
    await Promise.all([hitori(), hitori(), hitori()]);
  } finally { SHA_ALL.ima = false; kawatta(); }
}
async function shaKazu() {
  const ks = await kura.kagi('sha').catch(() => []); let b = 0;
  try { const e = await navigator.storage.estimate(); b = e.usage || 0; } catch (_) { b = 0; }
  return { s: ks.filter((k) => String(k).endsWith(':s')).length, l: ks.filter((k) => String(k).endsWith(':l')).length, b };
}
const $ = (id) => document.getElementById(id);
function el(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const k in attrs || {}) {
    const v = attrs[k]; if (v == null || v === false) continue;
    if (k === 'class') e.className = v; else if (k === 'style') e.style.cssText = v; else if (k === 'text') e.textContent = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat(3)) if (k != null && k !== false && k !== '') e.append(k);
  return e;
}
const IC = {
  mei: '<rect x="3" y="5.5" width="18" height="13" rx="2.2"/><path d="M6.8 10h5.4M6.8 13h3.6"/><circle cx="16.4" cy="11" r="1.7"/><path d="M13.9 15.4c.5-1.3 1.5-1.9 2.5-1.9s2 .6 2.5 1.9"/>',
  homon: '<path d="M12 21s-6.5-5.7-6.5-11A6.5 6.5 0 0 1 12 3.500a6.500 6.500 0 0 1 6.500 6.500c0 5.300-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.400"/>',
  kaisha: '<path d="M4.500 20.500V5.500a1.500 1.500 0 0 1 1.500-1.500h7a1.500 1.500 0 0 1 1.500 1.500v15M14.500 10h3.500a1.500 1.500 0 0 1 1.500 1.500v9M3 20.500h18M8 8h3M8 11.500h3M8 15h3"/>',
  settei: '<circle cx="12" cy="12" r="3"/><path d="M19.2 14.2a1.500 1.500 0 0 0 .3 1.700l.1.1a1.800 1.800 0 1 1-2.600 2.600l-.1-.1a1.500 1.500 0 0 0-2.500 1.100v.2a1.800 1.800 0 0 1-3.700 0v-.1a1.500 1.500 0 0 0-2.600-1l-.1.100a1.800 1.800 0 1 1-2.500-2.600l.1-.1a1.500 1.500 0 0 0-1.100-2.500h-.2a1.800 1.800 0 0 1 0-3.700h.1a1.500 1.500 0 0 0 1-2.600l-.1-.1a1.800 1.800 0 1 1 2.600-2.500l.1.1a1.500 1.500 0 0 0 1.700.3 1.500 1.500 0 0 0 .9-1.400v-.2a1.800 1.800 0 0 1 3.700 0v.1a1.500 1.500 0 0 0 2.500 1.100l.1-.1a1.800 1.800 0 1 1 2.600 2.600l-.1.1a1.500 1.500 0 0 0-.3 1.700 1.500 1.500 0 0 0 1.400.9h.2a1.800 1.800 0 0 1 0 3.700h-.1a1.500 1.500 0 0 0-1.400.9z"/>',
  kamera: '<path d="M4.500 8h2.700l1.300-2.200a1.200 1.200 0 0 1 1-.6h5a1.200 1.200 0 0 1 1 .6L16.800 8h2.700A1.500 1.500 0 0 1 21 9.500v8a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 17.500v-8A1.500 1.500 0 0 1 4.500 8z"/><circle cx="12" cy="13.200" r="3.400"/>',
  sagasu: '<circle cx="11" cy="11" r="6.200"/><path d="M20 20l-4.500-4.500"/>', batsu: '<path d="M6 6l12 12M18 6L6 18"/>', hidari: '<path d="M14.500 5.500L8 12l6.500 6.500"/>', migi: '<path d="M9.500 5.500L16 12l-6.500 6.500"/>', shita: '<path d="M5.500 9.500L12 16l6.500-6.500"/>',
  denwa: '<path d="M6.200 3.800h2.600l1.500 4-1.900 1.400a12 12 0 0 0 5.400 5.400l1.400-1.900 4 1.500v2.600a1.900 1.900 0 0 1-2 1.900A15.800 15.800 0 0 1 4.300 5.800a1.900 1.900 0 0 1 1.900-2z"/>',
  mail: '<rect x="3.200" y="5.500" width="17.600" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>', chizu: '<path d="M9 5L4 7v12.500l5-2 6 2 5-2V5l-5 2-6-2zM9 5v12.500M15 7v12.500"/>',
  hitoTasu: '<circle cx="10" cy="8.200" r="3.500"/><path d="M3.800 19.500c.5-3.600 3-5.400 6.200-5.400 1.700 0 3.200.5 4.300 1.500M18 13.500v6M15 16.500h6"/>', okuru: '<path d="M12 14.500V3.800M8.200 7.300L12 3.500l3.800 3.800M6.500 11.500h-1A1.500 1.500 0 0 0 4 13v6a1.500 1.500 0 0 0 1.500 1.500h13A1.500 1.500 0 0 0 20 19v-6a1.500 1.500 0 0 0-1.500-1.500h-1"/>',
  utsusu: '<rect x="8.500" y="8.500" width="11.500" height="11.500" rx="2"/><path d="M15.500 8.500V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.500a2 2 0 0 0 2 2h2.500"/>', check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>', kiken: '<path d="M12 4L2.800 19.500h18.400L12 4zM12 10v4.500M12 17.200v.1"/>',
  tokei: '<circle cx="12" cy="12" r="8.300"/><path d="M12 7.300V12l3.200 2"/>', koushin: '<path d="M19.500 12a7.500 7.500 0 1 1-2.200-5.300M19.500 4v4h-4"/>', e: '<rect x="3.500" y="4.500" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.600"/><path d="M4 17l4.500-4 3.500 3 3-2.500 5 4"/>',
  mawasu: '<path d="M5 12a7 7 0 1 1 2.100 5M5 20v-4h4"/>', raito: '<path d="M13.500 3L5.500 13.500H12L10.500 21l8-10.500H12L13.500 3z"/>', gomi: '<path d="M4.500 6.500h15M9.500 6.500V4.200h5v2.300M6.500 6.500l.8 13.300h9.400l.8-13.300M10 10.500v5.500M14 10.500v5.500"/>', pc: '<rect x="3" y="4.500" width="18" height="11.500" rx="1.800"/><path d="M8.500 20h7M12 16v4"/>',
  oto: '<path d="M4 9.500v5h3.500l5 4v-13l-5 4H4zM16 9.200a4 4 0 0 1 0 5.600M18.600 6.600a7.600 7.600 0 0 1 0 10.800"/>',
  tasu: '<path d="M12 5v14M5 12h14"/>', narabi: '<path d="M7.500 5v14M4.500 16l3 3 3-3M13 7h7M13 12h5.500M13 17h4"/>', masu: '<rect x="4" y="5" width="7" height="6" rx="1.200"/><rect x="13" y="5" width="7" height="6" rx="1.200"/><rect x="4" y="13.500" width="7" height="6" rx="1.200"/><rect x="13" y="13.500" width="7" height="6" rx="1.200"/>', retsu: '<path d="M9 6.500h11M9 12h11M9 17.500h11M4.500 6.500h.1M4.500 12h.1M4.500 17.500h.1"/>',
  soto: '<path d="M10 5H6a1.500 1.500 0 0 0-1.500 1.500V18A1.500 1.500 0 0 0 6 19.500h11.500A1.500 1.500 0 0 0 19 18v-4M13.500 4.500h6v6M19 5l-8.500 8.500"/>', kaku: '<path d="M5 19l1-4L16.500 4.500a1.800 1.800 0 0 1 2.600 0l.4.400a1.800 1.800 0 0 1 0 2.600L9 18l-4 1zM14.500 6.500l3 3"/>', hon: '<path d="M6 4.500h12v15H6zM9 8.500h6M9 12h6M9 15.500h4"/>', hito: '<circle cx="12" cy="8.200" r="3.600"/><path d="M5 19.800c.6-3.800 3.400-5.600 7-5.600s6.400 1.800 7 5.600"/>', web: '<circle cx="12" cy="12" r="8.300"/><path d="M3.800 12h16.400M12 3.700c2.400 2.500 3.500 5.300 3.500 8.300s-1.100 5.800-3.500 8.300c-2.400-2.500-3.500-5.300-3.500-8.300S9.600 6.200 12 3.700z"/>',
};
function ic(na, c) { const s = document.createElement('span'); s.className = 'ic' + (c ? ' ' + c : ''); s.setAttribute('aria-hidden', 'true'); s.innerHTML = '<svg viewBox="0 0 24 24">' + IC[na] + '</svg>'; return s; }
const btn = (na, on, o) => el('button', { type: 'button', class: 'b ' + ((o && o.class) || ''), onclick: on, disabled: o && o.disabled, 'aria-label': o && o.yomi }, o && o.ic ? ic(o.ic) : null, na ? el('span', { text: na }) : null);
const guru = () => el('span', { class: 'guru', role: 'status', 'aria-label': '読み込んでいます' });
let toastT = 0;
function toast(bun, o) {
  const t = $('toast'); t.onclick = toastKesu; t.replaceChildren(el('span', { text: bun })); t.className = 'toast deru' + (o && o.ng ? ' ng' : '');
  if (o && o.b) t.append(el('button', { type: 'button', text: o.b, onclick: () => { t.className = 'toast'; o.on(); } }));
  clearTimeout(toastT); toastT = setTimeout(() => { t.className = 'toast'; }, (o && o.ms) || (o && o.b ? 6000 : 2600));
}
const toastKesu = () => { clearTimeout(toastT); $('toast').className = 'toast'; };
const ngBun = (e) => (e && e.message && /[ぁ-んァ-ヶ一-龠]/.test(e.message) ? e.message : 'うまくいきませんでした。少し待って、もう一度お試しください。');
const R = { tab: '', kasane: [], tabE: {}, matsu: null };
const TABS = [['meishi', '名刺', 'mei'], ['homon', '訪問', 'homon'], ['toru', '撮る', 'kamera'], ['kaisha', '会社', 'kaisha'], ['settei', '設定', 'settei']];
const GAMEN = {};
const path0 = (h) => String(h || '').replace(/^#\/?/, '').split('/').map((x) => { try { return decodeURIComponent(x); } catch (_) { return x; } });
const michi = (...a) => '#/' + a.map(encodeURIComponent).join('/');
function tabHe(na, o) {
  if (na === 'toru') { iku(michi('toru')); return; }
  if (R.tab === na && !(o && o.hajime)) { const s = R.tabE[na].querySelector('.suberu'); if (s) s.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  if (!R.tabE[na]) { const g = GAMEN[na](); R.tabE[na] = g.e; g.e.classList.add('tabg'); $('tabs').append(g.e); }
  for (const k in R.tabE) R.tabE[k].hidden = k !== na;
  R.tab = na; document.querySelectorAll('#tabbar button').forEach((b) => b.setAttribute('aria-current', b.dataset.t === na ? 'page' : 'false'));
  history.replaceState({ n: 0 }, '', michi(na));
}
function kasaneru(g, o) {
  const e = g.e; e.classList.add('kasa', g.shu || 'gamen'); if (o && o.ugoki) e.classList.add('iri');
  $('kasane').append(e); R.kasane.push(g); document.body.classList.toggle('kasanari', R.kasane.some((x) => (x.shu || 'gamen') === 'gamen' || x.shu === 'zenmen'));
  mae(); if (o && o.ugoki) setTimeout(() => e.classList.remove('iri'), 260);
  if (g.hajime) g.hajime();
}
function mae() { const l = R.kasane; $('tabs').inert = $('tabbar').inert = l.length > 0; l.forEach((g, i) => { g.e.inert = i < l.length - 1; }); }
function hagasu() { const g = R.kasane.pop(); if (!g) return; try { if (g.owari) g.owari(); } catch (e) { console.error(e); } g.e.remove(); document.body.classList.toggle('kasanari', R.kasane.some((x) => (x.shu || 'gamen') === 'gamen' || x.shu === 'zenmen')); mae(); }
function tsukuruGamen(h) { const [na, ...a] = path0(h); const f = GAMEN[na]; if (!f || TABS.some((t) => t[0] === na && na !== 'toru')) return null; const g = f(...a); if (g) g.h = h; return g; }
function iku(h) {
  const [na] = path0(h); if (na !== 'toru' && TABS.some((t) => t[0] === na)) { tabHe(na); return; }
  const g = tsukuruGamen(h); if (!g) return;
  history.pushState({ n: R.kasane.length + 1 }, '', h); kasaneru(g, { ugoki: true });
}
function ueNi(g) { return new Promise((ok) => { const o = g.owari; g.owari = () => { if (o) o(); ok(g.kotae); }; history.pushState({ n: R.kasane.length + 1, mado: 1 }, '', location.hash); kasaneru(g, { ugoki: true }); }); }
function modoru() { if (!R.kasane.length) return Promise.resolve(); return new Promise((ok) => { R.matsu = ok; history.back(); }); }
function irekaeru(h) { const g = tsukuruGamen(h); if (!g) return; hagasu(); history.replaceState({ n: R.kasane.length + 1 }, '', h); kasaneru(g); }
addEventListener('popstate', (ev) => {
  if (!ev.state && R.tab && location.hash.length > 2) {
    const h = location.hash; while (R.kasane.length) hagasu(); history.replaceState({ n: 0 }, '', michi(R.tab));
    if (R.matsu) { const f = R.matsu; R.matsu = null; f(); } iku(h); return;
  }
  const n = (ev.state && ev.state.n) || 0;
  while (R.kasane.length > n) hagasu();
  if (R.kasane.length < n) { const g = ev.state.mado ? null : tsukuruGamen(location.hash); if (g) kasaneru(g); else history.back(); }
  if (R.matsu) { const f = R.matsu; R.matsu = null; f(); }
});
document.addEventListener('click', (ev) => { const a = ev.target.closest && ev.target.closest('a[href^="#/"]'); if (!a || ev.metaKey || ev.ctrlKey) return; ev.preventDefault(); iku(a.getAttribute('href')); });
document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && R.kasane.length && !ev.isComposing) modoru(); });
const wbModoru = () => (WB_KARA ? el('a', { class: 'wbm', href: CFG.wb, 'aria-label': 'WorksBoardに戻る' }, ic('hidari'), el('span', { text: 'WorksBoard' })) : null);
const obi = (dai, ...migi) => el('header', { class: 'obi' }, el('button', { type: 'button', class: 'ib', 'aria-label': '戻る', onclick: () => modoru() }, ic('hidari')), el('h1', { text: dai }), el('div', { class: 'migi' }, migi));
function mado(dai, naka, o) {
  const e = el('div', {}, el('div', { class: 'ura', onclick: () => modoru() }), el('div', { class: 'mado', role: 'dialog', 'aria-modal': 'true', 'aria-label': dai },
    el('div', { class: 'madoa' }, el('h2', { text: dai }), el('button', { type: 'button', class: 'ib', 'aria-label': '閉じる', onclick: () => modoru() }, ic('batsu'))), el('div', { class: 'madon' }, naka), o && o.shita ? el('div', { class: 'madob' }, o.shita) : null));
  const g = { e, shu: 'madog', owari: o && o.owari }; const p = ueNi(g); p.g = g; return p;
}
function erabu(dai, list, ima) {
  let g = null;
  const p = mado(dai, el('div', { class: 'eralist', role: 'listbox' }, list.map((x) => el('button', { type: 'button', role: 'option', class: 'era', 'aria-selected': String(x.k === ima), onclick: () => { g.kotae = x.k; modoru(); } }, x.ic ? ic(x.ic) : null, el('span', {}, el('b', { text: x.na }), x.s ? el('small', { text: x.s }) : null), x.k === ima ? ic('check', 'ima') : null))));
  g = p.g; return p;
}
function tazuneru(dai, bun, hai, o) {
  let g = null; const p = mado(dai, el('div', { class: 'bun' }, [].concat(bun).map((b) => (typeof b === 'string' ? el('p', { text: b }) : b))), {
    shita: [btn((o && o.iie) || 'やめる', () => modoru(), { class: 'usui' }), btn(hai, () => { g.kotae = true; modoru(); }, { class: (o && o.aka) ? 'aka' : 'shu' })] });
  g = p.g; return p.then((x) => x === true);
}
function ookiku(list, i0) {
  let i = i0 || 0, k = 1, x = 0, y = 0, kaku = 0; const yubi = new Map(); let moto = null, tataki = 0, ugoita = false;
  const im = el('img', { alt: '', draggable: 'false' }), ban = el('div', { class: 'okiban' }), chi = el('div', { class: 'okichi' });
  const kaku90 = () => kaku % 180 !== 0;
  const hameru = () => { const w = ban.clientWidth, h = ban.clientHeight, s = kaku90() && w && h ? Math.min(1, Math.min(w / (im.offsetHeight || 1), h / (im.offsetWidth || 1))) : 1; im.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + k * s + ') rotate(' + kaku + 'deg)'; };
  const modosu = () => { k = 1; x = y = 0; im.classList.add('yukkuri'); hameru(); setTimeout(() => im.classList.remove('yukkuri'), 200); };
  const dasu = () => { const c = list[i]; k = 1; x = y = 0; kaku = 0; hameru(); im.alt = c.na; im.removeAttribute('src'); if (c.url) im.src = c.url; else shaHameru(im, c.f, true, (e, deta) => toast(deta && e.code === 'tsunagaranai' ? 'つながっていないため、小さい写真を出しています' : ngBun(e), { ng: 1 })); chi.replaceChildren(...(list.length > 1 ? list.map((z, j) => el('button', { type: 'button', class: j === i ? 'ima' : '', text: z.men, onclick: (ev) => { ev.stopPropagation(); i = j; dasu(); } })) : [])); };
  ban.append(im);
  ban.addEventListener('pointerdown', (e) => { try { ban.setPointerCapture(e.pointerId); } catch (_) {  } yubi.set(e.pointerId, { x: e.clientX, y: e.clientY }); ugoita = yubi.size > 1; const p = [...yubi.values()]; moto = { p: p.map((q) => ({ ...q })), k, x, y }; });
  ban.addEventListener('pointermove', (e) => {
    if (!yubi.has(e.pointerId) || !moto) return; yubi.set(e.pointerId, { x: e.clientX, y: e.clientY }); const p = [...yubi.values()];
    if (p.length >= 2 && moto.p.length >= 2) {
      const d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y), d0 = Math.hypot(moto.p[0].x - moto.p[1].x, moto.p[0].y - moto.p[1].y) || 1, r = ban.getBoundingClientRect();
      const c0 = { x: (moto.p[0].x + moto.p[1].x) / 2 - r.left - r.width / 2, y: (moto.p[0].y + moto.p[1].y) / 2 - r.top - r.height / 2 }, c1 = { x: (p[0].x + p[1].x) / 2 - r.left - r.width / 2, y: (p[0].y + p[1].y) / 2 - r.top - r.height / 2 };
      const k1 = Math.min(6, Math.max(1, moto.k * d / d0)); x = c1.x - (c0.x - moto.x) * k1 / moto.k; y = c1.y - (c0.y - moto.y) * k1 / moto.k; k = k1; ugoita = true; hameru();
    } else if (p.length === 1) { const dx = p[0].x - moto.p[0].x, dy = p[0].y - moto.p[0].y; if (Math.hypot(dx, dy) > 8) ugoita = true; if (k > 1) { x = moto.x + dx; y = moto.y + dy; } else { x = dx * .6; y = Math.max(0, dy) * .6; } hameru(); }
  });
  const hanasu = (e) => {
    if (!yubi.has(e.pointerId)) return; const p = yubi.get(e.pointerId); yubi.delete(e.pointerId); if (yubi.size) { moto = { p: [...yubi.values()].map((q) => ({ ...q })), k, x, y }; return; }
    if (k <= 1.02) {
      const dx = p.x - moto.p[0].x, dy = p.y - moto.p[0].y;
      if (ugoita && moto.k <= 1.02 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) && list.length > 1) { i = (i + (dx < 0 ? 1 : list.length - 1)) % list.length; dasu(); moto = null; return; }
      if (ugoita && moto.k <= 1.02 && dy > 90 && dy > Math.abs(dx)) { moto = null; modoru(); return; }
      modosu();
    } else { const w = ban.clientWidth * k / 2, h = ban.clientHeight * k / 2; x = Math.max(-w, Math.min(w, x)); y = Math.max(-h, Math.min(h, y)); hameru(); }
    if (!ugoita) { const t = Date.now(); if (t - tataki < 320) { tataki = 0; if (k > 1.02) modosu(); else { const r = ban.getBoundingClientRect(); k = 2.6; x = -(p.x - r.left - r.width / 2) * (k - 1); y = -(p.y - r.top - r.height / 2) * (k - 1); im.classList.add('yukkuri'); hameru(); setTimeout(() => im.classList.remove('yukkuri'), 200); } } else tataki = t; }
    moto = null;
  };
  ban.addEventListener('pointerup', hanasu); ban.addEventListener('pointercancel', hanasu); ban.addEventListener('wheel', (e) => { e.preventDefault(); k = Math.min(6, Math.max(1, k * (e.deltaY < 0 ? 1.15 : .87))); if (k <= 1.02) { x = y = 0; } hameru(); }, { passive: false });
  const e = el('div', { class: 'oki', role: 'dialog', 'aria-modal': 'true', 'aria-label': '名刺の写真' }, ban, el('div', { class: 'okiue' }, el('button', { type: 'button', class: 'ib', 'aria-label': '閉じる', onclick: () => modoru() }, ic('batsu')), el('button', { type: 'button', class: 'ib', 'aria-label': '右に回す', onclick: () => { kaku = (kaku + 90) % 360; k = 1; x = y = 0; hameru(); } }, ic('mawasu', 'gyaku'))), chi);
  ueNi({ e, shu: 'zenmen' }); dasu();
}
function hippari(s, f) {
  const w = el('div', { class: 'hippa' }, guru()); s.prepend(w); let y0 = null, d = 0, ima = false;
  s.addEventListener('touchstart', (e) => { y0 = !ima && s.scrollTop <= 0 && e.touches.length === 1 ? e.touches[0].clientY : null; d = 0; }, { passive: true });
  s.addEventListener('touchmove', (e) => { if (y0 == null) return; d = (e.touches[0].clientY - y0) * .45; if (d <= 0 || s.scrollTop > 0) { if (d < -4) y0 = null; w.style.height = ''; return; } w.classList.add('hiku'); w.style.height = Math.min(76, d) + 'px'; w.style.setProperty('--r', Math.min(1, d / 56)); }, { passive: true });
  const owari = async () => { if (y0 == null) return; y0 = null; w.classList.remove('hiku'); if (d < 56) { w.style.height = ''; return; } ima = true; w.classList.add('ima'); w.style.height = '52px'; try { await f(); } catch (_) {  } ima = false; w.classList.remove('ima'); w.style.height = ''; };
  s.addEventListener('touchend', owari); s.addEventListener('touchcancel', () => { y0 = null; w.classList.remove('hiku'); w.style.height = ''; });
}
const UTSU = 'input:not([type=checkbox]):not([type=radio]):not([type=file]):not([type=date]),textarea';
let gamenW = window.innerWidth, gamenH = window.innerHeight;
function utsuMiru() {
  const a = document.activeElement, V = window.visualViewport, h = window.innerHeight; if (window.innerWidth !== gamenW) { gamenW = window.innerWidth; gamenH = h; } gamenH = Math.max(gamenH, h);
  const kb = V && V.scale < 1.05 ? Math.max(0, Math.round(h - V.height)) : 0, on = !!(a && a.matches && a.matches(UTSU)) && (kb > 120 || gamenH - h > 120), S = document.body.classList;
  document.documentElement.style.setProperty('--kb', (on && kb > 120 ? kb : 0) + 'px'); if (kb > 120 && (V.offsetTop > 0 || window.scrollY > 0)) window.scrollTo(0, 0);
  if (S.contains('utsu') === on) return; S.toggle('utsu', on); if (on) setTimeout(() => { if (document.activeElement === a) a.scrollIntoView({ block: 'center' }); }, 80);
}
if (window.visualViewport) { window.visualViewport.addEventListener('resize', utsuMiru); window.visualViewport.addEventListener('scroll', utsuMiru); }
addEventListener('resize', utsuMiru); document.addEventListener('focusin', () => setTimeout(utsuMiru, 60)); document.addEventListener('focusout', () => setTimeout(utsuMiru, 60));
async function utsusu(v, na) { try { await navigator.clipboard.writeText(v); toast((na || '') + 'をコピーしました'); } catch (_) { toast('コピーできませんでした。長押しでお試しください', { ng: 1 }); } }
const oboe = { get: (k, d) => { try { return localStorage.getItem('wbm:' + k) || d; } catch (_) { return d; } }, set: (k, v) => { try { localStorage.setItem('wbm:' + k, v); } catch (_) {  } } };
const tagOf = (c) => { const t = (c.tag || [])[0] || ''; return TAG_MAE[t] !== undefined ? TAG_MAE[t] : t; };
const kUrl = (app, id) => (D.dom && id ? 'https://' + D.dom + '/k/' + app + '/show#record=' + encodeURIComponent(id) : '');
const yakuBun = (c) => [c.bu, c.yaku].filter(Boolean).join('　');
const whoBun = (l) => [...new Set((l || []).map((w) => seiOf(w.n)).filter(Boolean))].join('・');
function meiE(c, o) {
  o = o || {}; const f = c[o.men || 'omote'], w = el('span', { class: 'mei ' + (o.kata || 's') });
  const kami = (e, deta) => { if (deta) return; w.classList.add('nai'); w.classList.remove('tate'); w.replaceChildren(el('i', { text: c.co || '' }), el('b', { text: c.na || c.co || '' }), el('i', { class: 'y', text: yakuBun(c) })); };
  if (f) { const im = el('img', { alt: '', decoding: 'async' }); if (tateKa(f)) w.classList.add('tate'); w.append(im); shaHameru(im, f, o.ookii, kami); } else kami();
  return w;
}
const shaList = (c) => [c.omote ? { f: c.omote, men: '表', na: c.na + 'さんの名刺（表）' } : null, c.ura ? { f: c.ura, men: '裏', na: c.na + 'さんの名刺（裏）' } : null].filter(Boolean);
const miruSha = (c, i) => { const l = shaList(c); if (l.length) ookiku(l, i || 0); };
function gyoE(c, o) {
  o = o || {};
  return el('a', { class: 'gyo', href: michi('m', c.id) }, meiE(c), el('span', { class: 'gtx' }, el('b', { text: c.na || '（氏名なし）' }), o.kaishaNashi ? null : el('i', { text: c.co || '' }), yakuBun(c) ? el('small', { text: yakuBun(c) }) : null),
    el('span', { class: 'ghi' }, o.hi === false ? null : el('span', { text: o.hi === 'ai' ? (c._saigo ? hiLab(c._saigo) : '') : hiLab(c._uketa) }), o.hi === 'ai' && c._saigo ? el('small', { text: maeLab(c._saigo) }) : null));
}
const NARABI = [{ k: 'hi', na: '受け取った日が新しい順' }, { k: 'kaisha', na: '会社名の順' }, { k: 'na', na: '氏名の順' }];
GAMEN.meishi = () => {
  const S = { q: '', tag: '', narabi: oboe.get('narabi', 'hi'), mise: oboe.get('mise', 'retsu') };
  const inp = el('input', { type: 'search', placeholder: '名刺を探す', 'aria-label': '名刺を探す（会社名・氏名・かな・電話・メモ）', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'search' });
  const kesu = el('button', { type: 'button', class: 'ib chi', 'aria-label': '消す', hidden: true, onclick: () => { inp.value = ''; S.q = ''; egaku(); inp.focus(); } }, ic('batsu'));
  const chips = el('div', { class: 'chips' }), hako = el('div', { class: 'hako' }), owari = el('div', { class: 'owari' }), suberu = el('div', { class: 'suberu' }, hako, owari), saku = el('nav', { class: 'saku', 'aria-label': 'かなの行へ' });
  const miseB = el('button', { type: 'button', class: 'ib', onclick: () => { S.mise = S.mise === 'retsu' ? 'sha' : 'retsu'; oboe.set('mise', S.mise); egaku(); } });
  const e = el('section', { class: 'g', 'aria-label': '名刺の一覧' }, el('header', { class: 'ue' }, wbModoru(), el('div', { class: 'uer' }, el('label', { class: 'sagasu' }, ic('sagasu'), inp, kesu), miseB,
    el('button', { type: 'button', class: 'ib', 'aria-label': '並べ方', onclick: async () => { const k = await erabu('並べ方', NARABI, S.narabi); if (k) { S.narabi = k; oboe.set('narabi', k); egaku(); suberu.scrollTop = 0; } } }, ic('narabi'))), chips), suberu, saku);
  let bun = [], bi = 0, gi = 0, t = 0, me = null;
  const narabeta = () => {
    let l = [...D.card.values()];
    if (S.tag === 'jibun') l = l.filter((c) => c._jibun); else if (S.tag) l = l.filter((c) => tagOf(c) === S.tag);
    const kana = (a, b) => (a < b ? -1 : a > b ? 1 : 0), k1 = (c) => { const v = hira(nk(c.coK || '')); return (/^[ぁ-ん]/.test(v) ? '0' : '1') + (v || c._co); }, k2 = (c) => { const v = hira(nk(c.naK || '')); return (/^[ぁ-ん]/.test(v) ? '0' : '1') + (v || c._na); };
    if (S.narabi === 'kaisha') l.sort((a, b) => kana(k1(a), k1(b)) || kana(k2(a), k2(b))); else if (S.narabi === 'na') l.sort((a, b) => kana(k2(a), k2(b)) || kana(k1(a), k1(b)));
    else l.sort((a, b) => (a._uketa < b._uketa ? 1 : a._uketa > b._uketa ? -1 : Number(b.id) - Number(a.id)));
    return S.q ? sagasu(S.q, l) : l;
  };
  const midashi = (c) => (S.q ? '' : S.narabi === 'hi' ? (c._uketa ? c._uketa.slice(0, 4) + '年' + Number(c._uketa.slice(5, 7)) + '月' : '日付なし') : kanaGyo(S.narabi === 'kaisha' ? c.coK : c.naK));
  const mo = (made) => {
    let n = 0;
    while (bi < bun.length && (n < 40 || (made != null && bi <= made))) {
      const b = bun[bi]; let w = b.e;
      if (!w) { b.e = w = el('div', { class: S.mise === 'sha' ? 'masu' : 'retsu' }); hako.append(el('section', { class: 'kuk' }, b.na ? el('h2', {}, b.na, el('small', { text: b.l.length + '枚' })) : null, w)); }
      while (gi < b.l.length && (n < 40 || (made != null && bi < made))) { const c = b.l[gi++]; n++; w.append(S.mise === 'sha' ? el('a', { class: 'masuc', href: michi('m', c.id) }, meiE(c, { kata: 'm' }), el('b', { text: c.na || '' }), el('small', { text: c.co || '' })) : gyoE(c)); }
      if (gi >= b.l.length) { bi++; gi = 0; } else break;
    }
    owari.hidden = bi >= bun.length;
  };
  const egaku = () => {
    const l = narabeta(), dame = !D.card.size; hako.replaceChildren(); bun = []; bi = gi = 0;
    kesu.hidden = !inp.value; miseB.replaceChildren(ic(S.mise === 'retsu' ? 'masu' : 'retsu')); miseB.setAttribute('aria-label', S.mise === 'retsu' ? '写真で並べる' : '一覧で並べる');
    inp.placeholder = D.card.size ? kazu(D.card.size) + '枚の名刺から探す' : '名刺を探す';
    chips.replaceChildren(...[['', 'すべて'], ['jibun', '自分'], ...TAGS.map((x) => [x, x])].map(([k, na]) => el('button', { type: 'button', class: 'chip', 'aria-pressed': String(S.tag === k), onclick: () => { S.tag = S.tag === k ? '' : k; egaku(); suberu.scrollTop = 0; } }, na)));
    if (!S.q && !S.tag) { const a = torikomiObi(), b = tsugiE(); if (a) hako.append(a); if (b) hako.append(b); }
    if (S.q) hako.append(el('p', { class: 'kekka', text: l.length ? l.length + '枚見つかりました' : '' }));
    for (const c of l) { const na = midashi(c); if (!bun.length || bun[bun.length - 1].na !== na) bun.push({ na, l: [], e: null }); bun[bun.length - 1].l.push(c); }
    if (!l.length) hako.append(dame ? yomiE() : karaE(S.q ? 'sagasu' : 'mei', S.q ? '「' + S.q + '」の名刺は見つかりませんでした' : 'この条件の名刺はありません', S.q ? '会社名・氏名・ふりがな・電話番号の一部でも探せます。' : ''));
    saku.replaceChildren(...(S.narabi !== 'hi' && !S.q && l.length > 30 ? bun.map((b, i) => el('button', { type: 'button', text: b.na, 'aria-label': b.na + '行へ', onclick: () => { mo(i); mo(); const h = b.e && b.e.parentNode; if (h) suberu.scrollTop = h.offsetTop - suberu.offsetTop; } })) : []));
    e.classList.toggle('sakuari', saku.childNodes.length > 0);
    mo();
  };
  inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { S.q = inp.value.trim(); egaku(); suberu.scrollTop = 0; }, 90); kesu.hidden = !inp.value; });
  inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && !ev.isComposing) inp.blur(); });
  suberu.addEventListener('scroll', () => { if (document.activeElement === inp) inp.blur(); }, { passive: true });
  if (typeof IntersectionObserver === 'function') {
    me = new IntersectionObserver((x) => { if (x.some((y) => y.isIntersecting) && bi < bun.length) { mo(); me.unobserve(owari); me.observe(owari); } }, { root: suberu, rootMargin: '900px 0px' }); me.observe(owari); } else suberu.addEventListener('scroll', () => { if (suberu.scrollTop + suberu.clientHeight > suberu.scrollHeight - 900) mo(); });
  hippari(suberu, () => koushinSuru());
  kiku((x) => { if (x === 'data' || (x === 'jotai' && !D.card.size)) { const y = suberu.scrollTop; egaku(); if (y) { while (suberu.scrollHeight < y + suberu.clientHeight && bi < bun.length) mo(); suberu.scrollTop = y; } } else if (x === 'yotei' || x === 'tori') { const o = hako.querySelector('.tsugi'), p = hako.querySelector('.toriobi'); if (!S.q && !S.tag) { const b = tsugiE(), a = torikomiObi(); if (o) o.remove(); if (p) p.remove(); if (b) hako.prepend(b); if (a) hako.prepend(a); } } });
  egaku();
  return { e };
};
function yomiE() {
  if (D.jotai === 'ng') return karaE('kiken', '名刺を読み込めませんでした', ngBun(D.ayamari), btn('もう一度読み込む', () => koushinSuru(), { class: 'shu', ic: 'koushin' }));
  if (D.koushin && D.jotai !== 'yomu') return karaE('mei', '名刺はまだありません', '下の［撮る］で、名刺を撮って登録できます。');
  return el('div', { class: 'kara' }, guru(), el('b', { text: '名刺を読み込んでいます' }), el('p', { text: 'はじめの1回だけ、数秒かかります。次からは、すぐに開きます。' }));
}
const karaE = (i, dai, bun, b) => el('div', { class: 'kara' }, ic(i), el('b', { text: dai }), bun ? el('p', { text: bun }) : null, b || null);
async function koushinSuru() { try { await Promise.all([dokiAto({ hito: true }), yoteiYomuG({ ima: true })]); } catch (e) { if (e && e.code === 'login') loginGamen(); else toast(ngBun(e), { ng: 1 }); } }
const homonList = () => (YO.list || []).map(yoteiAteru).filter(miseruKa).sort((a, b) => kaishiOf(a.ev) - kaishiOf(b.ev));
const hiDai = (hi) => (hi === kyou() ? '今日' : hi === ymdOf(Date.now() + NICHI) ? '明日' : '') + ' ' + hiLab(hi) + '（' + youbi(hi) + '）';
const jikanBun = (ev) => (ev.ki ? hm(ev.ki) + (ev.shu ? '〜' + hm(ev.shu) : '') : '終日');
function hitoNarabi(o) {
  const l = o.aite.slice(); if (o.z) o.z.hito.forEach((c) => { if (!l.includes(c)) l.push(c); });
  if (!l.length && o.shibo.cards.length) l.push(...o.shibo.cards); if (!l.length && o.K && !o.shibo.kotoba) l.push(...o.K.cards);
  return l;
}
const narabeE = (l, kata) => { const n = l.length > 4 ? 3 : 4; return el('span', { class: kata }, l.slice(0, n).map((c) => el('span', {}, meiE(c), el('small', { text: c.na }))), l.length > n ? el('span', { class: 'hoka', text: 'ほか' + (l.length - n) + '名' }) : null); };
function tsugiE() {
  const now = Date.now(), o = homonList().find((x) => owariOf(x.ev) > now - 20 * 60000 && kaishiOf(x.ev) - now < 3 * NICHI && (x.K || x.aite.length)); if (!o) return null;
  const l = hitoNarabi(o), hi = evHi(o.ev);
  return el('a', { class: 'tsugi', href: michi('y', o.ev.id) }, el('span', { class: 'tsuh' }, ic('homon'), el('span', { text: '次の予定' }), el('b', { text: (hi === kyou() ? '今日' : hi === ymdOf(now + NICHI) ? '明日' : hiLab(hi) + '（' + youbi(hi) + '）') + ' ' + (o.ev.ki ? hm(o.ev.ki) : '') })),
    el('strong', { text: o.K ? o.K.na : o.ev.na }), l.length ? narabeE(l, 'tsum') : el('small', { class: 'usuji', text: 'この会社の名刺はまだありません' }));
}
GAMEN.homon = () => {
  const hako = el('div', { class: 'hako' }), suberu = el('div', { class: 'suberu' }, hako);
  const e = el('section', { class: 'g', 'aria-label': '訪問の予定' }, el('header', { class: 'ue dai' }, wbModoru(), el('h1', { text: '訪問' }), el('p', { text: '予定から、前回お会いした方の名刺を出します' })), suberu);
  const egaku = () => {
    const y = suberu.scrollTop, l = homonList(); hako.replaceChildren();
    if (YO.jotai === 'ng') hako.append(el('div', { class: 'shirase ki' }, ic('kiken'), el('span', { text: YO.list ? '予定を更新できませんでした。前に読んだ予定を出しています。' + (YO.ayamari && YO.ayamari.code === 'tsunagaranai' ? '' : ngBun(YO.ayamari)) : ngBun(YO.ayamari) }), btn('もう一度', () => yoteiYomuG({ ima: true }), { class: 'chiisai' })));
    if (!YO.list) { if (YO.jotai !== 'ng') hako.append(el('div', { class: 'kara' }, guru(), el('b', { text: '予定を読み込んでいます' }))); return; }
    if (!l.length) { hako.append(karaE('homon', '2週間以内に、お客様との予定はありません', 'カレンダーの予定に会社名か、訪問・Web・来客のラベルがあると、ここに出ます。')); return; }
    let mae_ = '';
    for (const o of l) {
      const hi = evHi(o.ev); if (hi !== mae_) { hako.append(el('h2', { class: 'hid' + (hi === kyou() ? ' kyou' : ''), text: hiDai(hi).trim() })); mae_ = hi; }
      const hl = hitoNarabi(o), sumi = owariOf(o.ev) < Date.now();
      hako.append(el('a', { class: 'yo' + (sumi ? ' sumi' : ''), href: michi('y', o.ev.id) },
        el('span', { class: 'yoh' }, el('b', { text: jikanBun(o.ev) }), o.ev.label ? el('span', { class: 'lab', text: o.ev.label.replace(/[^\p{L}\p{N}・（）()ー\s]/gu, '').trim() }) : null),
        el('strong', { text: o.K ? o.K.na : o.ev.na }), o.K && coN(o.ev.na) !== o.K.n ? el('small', { class: 'usuji', text: o.ev.na }) : null,
        hl.length ? narabeE(hl, 'yom') : o.z && o.z.hoka.length ? el('span', { class: 'yohk' }, ic('hito'), el('span', { text: o.z.hoka.map((x) => x + 'さん').join('、') + '（名刺はまだありません）' })) : null,
        el('small', { class: 'yoz', text: zenBun(o) })));
    }
    suberu.scrollTop = y;
  };
  hippari(suberu, () => koushinSuru());
  kiku((x) => { if (x === 'yotei' || x === 'data') egaku(); }); egaku();
  return { e };
};
function zenBun(o) {
  if (!o.K) return '会社の名刺は見つかりませんでした';
  const z = o.z; if (!z) return o.K.cards.length ? (o.shibo.kotoba ? o.shibo.kotoba + 'の記録はまだありません' : '会った記録はまだありません') : 'はじめての方です（名刺はまだありません）';
  return '前回 ' + hiLab(z.hi) + '（' + maeLab(z.hi) + '）' + z.kata + (z.who.length ? '　当社：' + whoBun(z.who) : '');
}
function zenE(z, o) {
  o = o || {}; const nozoku = o.nozoku || [], l = z.hito.filter((c) => !nozoku.includes(c)), w = el('section', { class: 'kata' });
  w.append(el('h2', {}, o.dai || '前回お会いした方'), el('p', { class: 'zenh' }, el('b', { text: hiLab(z.hi) + '（' + youbi(z.hi) + '）' }), el('span', { text: maeLab(z.hi) }), el('span', { class: 'lab', text: z.kata }), z.who.length ? el('span', { class: 'usuji', text: '当社：' + whoBun(z.who) }) : null));
  if (l.length) w.append(ookiiE(l));
  if (z.hoka.length) w.append(el('p', { class: 'hokan' }, ic('hito'), el('span', {}, z.hoka.map((x) => x + 'さん').join('、'), el('small', { text: '面談の記録にお名前があります。名刺はまだありません' }))));
  if (z.nashi) w.append(el('p', { class: 'hokan' }, ic('hito'), el('span', {}, '先方のお名前の記録はありません', el('small', { text: z.kata + 'の記録だけがあります' }))));
  if (!l.length && !z.hoka.length && !z.nashi && nozoku.length) w.append(el('p', { class: 'usuji', text: '上の「今日のお相手」の方です。' }));
  if (z.ato) w.append(el('p', { class: 'usuji', text: 'そのあと ' + hiLab(z.ato.hi) + ' に' + (z.ato.kata || '面談') + 'の記録があります（先方のお名前の記録なし）。' }));
  return w;
}
const ookiiE = (l) => el('div', { class: 'ooki' + (l.length > 2 ? ' ni' : '') }, l.map((c) => el('a', { class: 'ookic', href: michi('m', c.id) }, meiE(c, { kata: l.length > 2 ? 'm' : 'l', ookii: l.length <= 2 }), el('b', { text: c.na || '' }), yakuBun(c) ? el('small', { text: yakuBun(c) }) : null)));
function menE(m, o) {
  const hon = el('div', { class: 'menb' }, guru()), w = el('section', { class: 'kata' }, el('h2', { text: (o && o.dai) || '前回の面談' }), el('button', { type: 'button', class: 'men', onclick: () => menMado(m) }, el('span', { class: 'menh' }, el('b', { text: hiLab(m.hi) + '（' + youbi(m.hi) + '）' + (m.kata || '面談') }), el('span', { class: 'usuji', text: whoBun(m.who) })), m.ken ? el('strong', { text: m.ken }) : null, hon, el('span', { class: 'motto' }, '全部読む', ic('migi'))));
  menNaka(m).then((x) => hon.replaceChildren(menBun(x.naiyou).slice(0, 220) || '（中身の記録はありません）'), (e) => hon.replaceChildren(ngBun(e)));
  return w;
}
const menBun = (t) => String(t || '').replace(/[ \t　]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
async function menNaka(m) {
  const id = (m.ids || [])[0]; const h = await kura.yomu('naka', m.k).catch(() => null);
  try { const g = SEDAI, x = await yomuFn('mendanNaka', id, 30000); if (g === SEDAI) kura.oku('naka', m.k, { ...x, at: Date.now() }).catch(() => {}); return x; } catch (e) { if (h) return h; throw e; }
}
function menMado(m) {
  const hon = el('div', { class: 'menz' }, guru()), url = m.url || '';
  const K = m._ck && KS.get(m._ck);
  mado(hiLab(m.hi, true) + '（' + youbi(m.hi) + '）' + (m.kata || '面談'), [el('p', { class: 'menk' }, el('b', { text: (K && K.na) || m.co || m.moto || '' }), m.ken ? el('span', { text: m.ken }) : null, m.aite ? el('small', { text: '先方：' + m.aite }) : null, (m.who || []).length ? el('small', { text: '当社：' + m.who.map((w) => w.n).join('、') }) : null), m._hito && m._hito.length ? el('div', { class: 'yom' }, m._hito.map((c) => el('span', {}, meiE(c), el('small', { text: c.na })))) : null, hon,
    /^https:\/\//.test(url) ? el('a', { class: 'b usui', href: url, target: '_blank', rel: 'noopener noreferrer' }, ic('soto'), el('span', { text: 'kintoneで開く' })) : null]);
  menNaka(m).then((x) => hon.replaceChildren(menBun(x.naiyou) || '（中身の記録はありません）'), (e) => hon.replaceChildren(ngBun(e)));
}
GAMEN.y = (id) => {
  const hako = el('div', { class: 'suberu nai' }), e = el('section', {}, obi('訪問の準備'), hako);
  const egaku = () => {
    const ev = (YO.list || []).find((x) => x.id === id); if (!ev) { hako.replaceChildren(YO.list ? karaE('homon', 'この予定は見つかりませんでした', '取り消されたか、日が過ぎた予定です。') : el('div', { class: 'kara' }, guru())); return; }
    const o = yoteiAteru(ev), K = o.K, y = hako.scrollTop; hako.replaceChildren();
    hako.append(el('div', { class: 'yoatama' }, el('p', { class: 'yoh' }, el('b', { text: hiDai(evHi(ev)).trim() + ' ' + jikanBun(ev) }), ev.label ? el('span', { class: 'lab', text: ev.label.replace(/[^\p{L}\p{N}・（）()ー\s]/gu, '').trim() }) : null),
      el('h2', {}, K ? el('a', { href: michi('k', K.key) }, K.na, ic('migi')) : ev.na), K && coN(ev.na) !== K.n ? el('p', { class: 'usuji', text: ev.na }) : null,
      ev.basho ? el('a', { class: 'bashob', href: /^https?:\/\//.test(ev.basho) ? ev.basho : chizuHref(ev.basho), target: '_blank', rel: 'noopener noreferrer' }, ic(/^https?:\/\//.test(ev.basho) ? 'web' : 'chizu'), el('span', { text: ev.basho })) : null));
    if (o.aite.length) hako.append(el('section', { class: 'kata' }, el('h2', { text: '今日のお相手' }), ookiiE(o.aite)));
    if (o.z) hako.append(zenE(o.z, { nozoku: o.aite }));
    if (o.z && (o.z.ato || o.z.men)) hako.append(menE(o.z.ato || o.z.men));
    if (!o.z && !o.aite.length) hako.append(el('div', { class: 'shirase' }, ic('mei'), el('span', { text: K && K.cards.length ? (o.shibo.kotoba ? '「' + o.shibo.kotoba + '」の方と会った記録は、まだありません。' : 'この会社の方と会った記録は、まだありません。') : 'はじめての方です。名刺を受け取ったら、［撮る］で登録できます。' })));
    if (o.sho && (o.sho.hito.length || o.sho.moto)) hako.append(el('section', { class: 'kata' }, el('h2', { text: '紹介元' }), o.sho.hito.length ? el('div', { class: 'retsu waku' }, o.sho.hito.map((c) => gyoE(c, { hi: false }))) : el('p', { class: 'hokan' }, ic('hito'), el('span', {}, [o.sho.moto, o.sho.shiten].filter(Boolean).join(' '), el('small', { text: o.sho.tantou ? '担当：' + o.sho.tantou : '担当の方の記録なし' })))));
    if (K) {
      const deta = new Set(o.aite.concat(o.z ? o.z.hito : [])), moto = o.shibo.cards.length ? o.shibo.cards : K.cards, l = moto.filter((c) => !deta.has(c));
      if (l.length) hako.append(el('section', { class: 'kata' }, el('h2', {}, (o.shibo.cards.length ? o.shibo.kotoba : 'この会社') + 'のほかの方', el('small', { text: l.length + '名' })), el('div', { class: 'retsu waku' }, l.slice(0, 6).map((c) => gyoE(c, { kaishaNashi: true, hi: 'ai' }))), l.length > 6 ? el('a', { class: 'motto', href: michi('k', K.key) }, '全員を見る', ic('migi')) : null));
    }
    hako.append(el('div', { class: 'shitab' }, btn('名刺を撮る', () => iku(michi('toru')), { class: 'shu', ic: 'kamera' }), K ? el('a', { class: 'b usui', href: michi('k', K.key) }, ic('kaisha'), el('span', { text: '会社の画面' })) : null, ev.url ? el('a', { class: 'b usui', href: ev.url, target: '_blank', rel: 'noopener noreferrer' }, ic('soto'), el('span', { text: 'カレンダー' })) : null));
    hako.scrollTop = y;
  };
  const yame = kiku((x) => { if (x === 'data' || x === 'yotei') egaku(); }); egaku(); if (!YO.list) yoteiYomuG();
  return { e, owari: yame };
};
const mitaOboe = (id) => { const l = oboe.get('mita', '').split(',').filter((x) => x && x !== id); l.unshift(id); oboe.set('mita', l.slice(0, 20).join(',')); };
async function denwaSuru(c) {
  const l = [c.kei ? { na: c.kei, s: '携帯' } : null, ...(c.tel || []).map((t) => ({ na: t, s: '電話' })), c.daihyo && !(c.tel || []).includes(c.daihyo) ? { na: c.daihyo, s: '代表番号' } : null].filter(Boolean).map((x) => ({ ...x, k: x.na, ic: 'denwa' }));
  if (!l.length) return; const t = l.length === 1 ? l[0].k : await erabu(c.na + 'さんに電話', l); if (t) location.href = telHref(t);
}
async function renrakusaki(c) {
  const na = (c.na || c.co || '名刺').replace(/[\\/:*?"<>|\s　]+/g, '_') + '.vcf', b = new Blob([vcard(c)], { type: 'text/vcard;charset=utf-8' });
  const f = typeof File === 'function' ? new File([b], na, { type: 'text/vcard' }) : null;
  if (IPHONE && f && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f] }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
  const u = URL.createObjectURL(b), a = el('a', { href: u, download: na }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
  toast('連絡先のファイルを出しました。開くと、連絡先に追加できます', { ms: 4200 });
}
async function okuru(c) {
  const t = okuruBun(c); if (navigator.share) { try { await navigator.share({ text: t }); return; } catch (e) { if (e && e.name === 'AbortError') return; } } utsusu(t, '連絡先');
}
GAMEN.m = (id) => {
  const hako = el('div', { class: 'suberu nai' }), dai = obi('', el('button', { type: 'button', class: 'ib', 'aria-label': '連絡先を人に伝える', onclick: () => { const c = D.card.get(id); if (c) okuru(c); } }, ic('okuru'))), e = el('section', {}, dai, hako);
  const egaku = () => {
    const c = D.card.get(id); if (!c) { hako.replaceChildren(D.card.size ? karaE('mei', 'この名刺は見つかりませんでした', 'kintoneで消されたか、番号が変わりました。') : yomiE()); return; }
    const y = hako.scrollTop, K = KS.get(c._ck); hako.replaceChildren(); dai.querySelector('h1').textContent = c.na || '名刺';
    const l = shaList(c), fuda = el('div', { class: 'daisha' + (l.length > 1 ? ' ni' : '') }, l.length ? l.map((x, i) => el('button', { type: 'button', class: 'shab', 'aria-label': x.men + 'を大きく見る', onclick: () => miruSha(c, i) }, meiE(c, { kata: 'l', ookii: true, men: i ? 'ura' : 'omote' }))) : el('div', { class: 'shab' }, meiE(c, { kata: 'l' })));
    hako.append(fuda); if (l.length > 1) { const ten = el('div', { class: 'ten' }, el('i', { class: 'ima', text: '表' }), el('i', { text: '裏' })); fuda.addEventListener('scroll', () => { const i = Math.round(fuda.scrollLeft / Math.max(1, fuda.clientWidth)); [...ten.children].forEach((x, j) => x.classList.toggle('ima', i === j)); }, { passive: true }); hako.append(ten); }
    if (!l.length) hako.append(el('div', { class: 'shanai' }, el('p', { text: '写真の無い名刺です（登録されている中身から作っています）。' }), el('p', { text: 'この方の名刺を撮って登録すると、ここに写真が入ります。' }), btn('名刺を撮る', () => iku(michi('toru')), { class: 'usui chiisai', ic: 'kamera' })));
    hako.append(el('div', { class: 'mna' }, c.naK ? el('small', { text: c.naK }) : null, el('h2', { text: c.na || '（氏名なし）' }), c.co ? el('a', { href: michi('k', c._ck) }, c.co, ic('migi')) : null, yakuBun(c) ? el('p', { text: yakuBun(c) }) : null, el('div', { class: 'tags' }, tagOf(c) ? el('span', { class: 'tag', text: tagOf(c) + (c.shurui ? '・' + c.shurui : '') }) : null, c.zennin ? el('span', { class: 'tag usui', text: '前任：' + c.zennin + 'さん' }) : null)));
    const m = (na, i, f, h) => (f || h ? el(h ? 'a' : 'button', h ? { class: 'mb', href: h, target: /^http/.test(h) ? '_blank' : null, rel: /^http/.test(h) ? 'noopener noreferrer' : null } : { type: 'button', class: 'mb', onclick: f }, ic(i), el('span', { text: na })) : null);
    hako.append(el('div', { class: 'mbs' }, m('電話', 'denwa', (c.kei || (c.tel || []).length || c.daihyo) && (() => denwaSuru(c))), m('メール', 'mail', null, c.mail ? 'mailto:' + c.mail : ''), m('地図', 'chizu', null, c.jusho ? chizuHref(c.jusho) : ''), m('連絡先に追加', 'hitoTasu', () => renrakusaki(c))));
    const rows = [], r = (lab, v, i, h) => { if (v) rows.push(el('div', { class: 'r' }, el(h ? 'a' : 'div', h ? { class: 'rv', href: h, target: /^http/.test(h) ? '_blank' : null, rel: /^http/.test(h) ? 'noopener noreferrer' : null } : { class: 'rv' }, ic(i), el('span', {}, el('small', { text: lab }), el('b', { text: v }))), el('button', { type: 'button', class: 'ib', 'aria-label': lab + 'をコピー', onclick: () => utsusu(v, lab) }, ic('utsusu')))); };
    r('携帯', c.kei, 'denwa', c.kei && telHref(c.kei)); (c.tel || []).forEach((t, i) => r('電話' + ((c.tel || []).length > 1 ? i + 1 : ''), t, 'denwa', telHref(t))); if (c.daihyo && !(c.tel || []).includes(c.daihyo)) r('代表番号', c.daihyo, 'denwa', telHref(c.daihyo));
    r('メール', c.mail, 'mail', c.mail && 'mailto:' + c.mail); r('FAX', c.fax, 'hon'); r('住所', [c.zip ? '〒' + c.zip : '', c.jusho].filter(Boolean).join(' '), 'chizu', c.jusho && chizuHref(c.jusho)); r('Webサイト', c.web, 'web', c.web && webHref(c.web));
    if (rows.length) hako.append(el('section', { class: 'kata' }, el('div', { class: 'waku rs' }, rows)));
    if (c.memo || c.biko || c.shoukai || c.shoukaisaki) hako.append(el('section', { class: 'kata' }, el('h2', { text: 'メモ' }), el('div', { class: 'waku memo' }, c.memo ? el('p', { text: c.memo }) : null, c.biko ? el('p', {}, el('small', { text: '備考' }), c.biko) : null, c.shoukai ? el('p', {}, el('small', { text: '紹介してくださった方' }), c.shoukai) : null, c.shoukaisaki ? el('p', {}, el('small', { text: '紹介先のお客様' }), c.shoukaisaki) : null)));
    if (c._ai.length) hako.append(el('section', { class: 'kata' }, el('h2', {}, '会った記録', el('small', { text: c._ai.length + '回' })), rirekiE(c._ai)));
    if (K) {
      const l2 = K.cards.filter((x) => x !== c), men = K.men.filter((x) => !c._men.includes(x));
      if (men.length) hako.append(el('a', { class: 'motto hiroi', href: michi('k', c._ck) }, 'この会社の面談を全部見る（' + K.men.length + '回）', ic('migi')));
      if (l2.length) hako.append(el('section', { class: 'kata' }, el('h2', {}, '同じ会社の方', el('small', { text: l2.length + '名' })), el('div', { class: 'retsu waku' }, l2.slice(0, 5).map((x) => gyoE(x, { kaishaNashi: true, hi: 'ai' }))), l2.length > 5 ? el('a', { class: 'motto', href: michi('k', c._ck) }, '全員を見る', ic('migi')) : null));
    }
    hako.append(el('div', { class: 'shitab' }, el('a', { class: 'b usui', href: kUrl(83, c.id), target: '_blank', rel: 'noopener noreferrer' }, ic('kaku'), el('span', { text: 'kintoneで開く・直す' }))), el('p', { class: 'bangou', text: '名刺No.' + c.id + (c.koushin ? '　最後の更新 ' + hiLab(ymdOf(Date.parse(c.koushin)), true) : '') }));
    hako.scrollTop = y;
  };
  const yame = kiku((x) => { if (x === 'data') egaku(); }); egaku(); mitaOboe(id);
  return { e, owari: yame };
};
function rirekiE(l, o) {
  const w = el('div', { class: 'waku rire' }), n = (o && o.n) || 5;
  const g = (x) => (x.shu === 'uke'
    ? el('div', { class: 'ri' }, el('span', { class: 'rih' }, el('b', { text: hiLab(x.hi) }), el('small', { text: maeLab(x.hi) })), el('span', { class: 'rin' }, el('span', { class: 'lab mei_', text: '名刺交換' }), x.who.length ? el('i', { text: whoBun(x.who) }) : null, x.u && x.u.bamen ? el('small', { text: x.u.bamen }) : null, x.u && (x.u.bu || x.u.yaku) ? el('small', { text: '当時：' + [x.u.bu, x.u.yaku].filter(Boolean).join(' ') }) : null))
    : el('button', { type: 'button', class: 'ri', onclick: () => menMado(x.m) }, el('span', { class: 'rih' }, el('b', { text: hiLab(x.hi) }), el('small', { text: maeLab(x.hi) })), el('span', { class: 'rin' }, el('span', { class: 'lab', text: x.m.kata || '面談' }), x.who.length ? el('i', { text: whoBun(x.who) }) : null, x.m.ken ? el('small', { text: x.m.ken }) : null, o && o.aite && x.m.aite ? el('small', { text: '先方：' + x.m.aite }) : null), ic('migi')));
  l.slice(0, n).forEach((x) => w.append(g(x)));
  if (l.length > n) { const b = el('button', { type: 'button', class: 'motto', onclick: () => { b.remove(); l.slice(n).forEach((x) => w.append(g(x))); } }, 'あと' + (l.length - n) + '回を見る', ic('shita')); w.append(b); }
  return w;
}
GAMEN.kaisha = () => {
  let q = '', t = 0; const inp = el('input', { type: 'search', placeholder: '会社を探す', 'aria-label': '会社を探す', autocomplete: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'search' });
  const kesu = el('button', { type: 'button', class: 'ib chi', 'aria-label': '消す', hidden: true, onclick: () => { inp.value = ''; q = ''; egaku(); inp.focus(); } }, ic('batsu')), hako = el('div', { class: 'hako' }), suberu = el('div', { class: 'suberu' }, hako), saku = el('nav', { class: 'saku', 'aria-label': 'かなの行へ' });
  const e = el('section', { class: 'g', 'aria-label': '会社の一覧' }, el('header', { class: 'ue' }, wbModoru(), el('div', { class: 'uer' }, el('label', { class: 'sagasu' }, ic('sagasu'), inp, kesu))), suberu, saku);
  const egaku = () => {
    hako.replaceChildren(); kesu.hidden = !inp.value; let l = [...KS.values()].filter((K) => K.cards.length || K.men.length); const kana = (K) => hira(nk(K.kana || ''));
    inp.placeholder = l.length ? kazu(l.length) + '社から探す' : '会社を探す';
    if (q) { const w = sagasuN(q).replace(/\s/g, ''), cw = hira(coN(q)); l = l.filter((K) => sagasuN(K.na).replace(/\s/g, '').includes(w) || kana(K).replace(/\s/g, '').includes(w) || (cw && hira(K.n).includes(cw))); }
    const key = (K) => { const v = kana(K); return (/^[ぁ-ん]/.test(v) ? '0' : '1') + (v || K.n); }; l.sort((a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0));
    const ku = []; for (const K of l) { const na = q ? '' : kanaGyo(K.kana); if (!ku.length || ku[ku.length - 1].na !== na) ku.push({ na, l: [] }); ku[ku.length - 1].l.push(K); }
    if (!l.length) hako.append(D.card.size ? karaE('kaisha', '「' + q + '」の会社は見つかりませんでした') : yomiE());
    ku.forEach((k) => { k.e = el('section', { class: 'kuk' }, k.na ? el('h2', {}, k.na, el('small', { text: k.l.length + '社' })) : null, el('div', { class: 'retsu' }, k.l.map((K) => el('a', { class: 'gyo ka', href: michi('k', K.key) }, el('span', { class: 'gtx' }, el('b', { text: K.na }), el('small', { text: [K.cards.length ? '名刺' + K.cards.length + '枚' : '名刺なし', K.men.length ? '面談' + K.men.length + '回' : ''].filter(Boolean).join('・') })), el('span', { class: 'ghi' }, K.saigo ? [el('span', { text: hiLab(K.saigo) }), el('small', { text: maeLab(K.saigo) })] : null), ic('migi'))))); hako.append(k.e); });
    saku.replaceChildren(...(!q && l.length > 30 ? ku.map((k) => el('button', { type: 'button', text: k.na, 'aria-label': k.na + '行へ', onclick: () => { suberu.scrollTop = k.e.offsetTop - suberu.offsetTop; } })) : [])); e.classList.toggle('sakuari', saku.childNodes.length > 0);
  };
  inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { q = inp.value.trim(); egaku(); suberu.scrollTop = 0; }, 90); });
  inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && !ev.isComposing) inp.blur(); });
  hippari(suberu, () => koushinSuru()); kiku((x) => { if (x === 'data') { const y = suberu.scrollTop; egaku(); suberu.scrollTop = y; } }); egaku();
  return { e };
};
const buHead = (c) => { const t = nk(c.bu || '').trim(); if (!t) return '部署の記載なし'; const m = /^(.{1,14}?(?:支店|支社|本店|本社|営業所|出張所|センター|事業部|営業部|工場|本部|部|室|課))/.exec(t.replace(/[\s　]+/g, ' ')); return m ? m[1] : t.split(/[\s　]/)[0]; };
GAMEN.k = (key) => {
  const hako = el('div', { class: 'suberu nai' }), dai = obi('会社'), e = el('section', {}, dai, hako); let q = '';
  const egaku = () => {
    const K = KS.get(key); if (!K) { hako.replaceChildren(D.card.size ? karaE('kaisha', 'この会社は見つかりませんでした') : yomiE()); return; }
    const y = hako.scrollTop; hako.replaceChildren(); dai.querySelector('h1').textContent = K.na;
    const c0 = K.cards.find((c) => c.jusho) || {}, daihyo = (K.cards.find((c) => c.daihyo) || {}).daihyo || '';
    hako.append(el('div', { class: 'katama' }, K.kana ? el('small', { text: K.kana }) : null, el('h2', { text: K.na }), el('p', { class: 'usuji', text: [K.cards.length ? '名刺' + K.cards.length + '枚' : '名刺なし', K.men.length ? '面談' + K.men.length + '回' : '', K.no ? '顧客番号 ' + K.no : ''].filter(Boolean).join('・') }),
      el('div', { class: 'mbs' }, daihyo ? el('a', { class: 'mb', href: telHref(daihyo) }, ic('denwa'), el('span', { text: '代表に電話' })) : null, c0.jusho ? el('a', { class: 'mb', href: chizuHref(c0.jusho), target: '_blank', rel: 'noopener noreferrer' }, ic('chizu'), el('span', { text: '地図' })) : null, K.id ? el('a', { class: 'mb', href: kUrl(6, K.id), target: '_blank', rel: 'noopener noreferrer' }, ic('soto'), el('span', { text: '顧客管理' })) : null)));
    const z = zenkai(K); if (z) hako.append(zenE(z)); if (z && (z.ato || z.men)) hako.append(menE(z.ato || z.men));
    if (K.cards.length) {
      const s = el('section', { class: 'kata' }, el('h2', {}, 'この会社の方', el('small', { text: K.cards.length + '名' }))), h = el('div', {}); s.append();
      const nar = () => {
        h.replaceChildren(); const l = q ? sagasu(q, K.cards) : K.cards;
        if (l.length <= 12 || q) { h.append(el('div', { class: 'retsu waku' }, l.length ? l.map((c) => gyoE(c, { kaishaNashi: true, hi: 'ai' })) : el('p', { class: 'usuji mannaka', text: '見つかりませんでした' }))); return; }
        const m = new Map(); l.forEach((c) => { const b = buHead(c); if (!m.has(b)) m.set(b, []); m.get(b).push(c); });
        [...m.entries()].sort((a, b) => (a[1][0]._saigo < b[1][0]._saigo ? 1 : a[1][0]._saigo > b[1][0]._saigo ? -1 : b[1].length - a[1].length)).forEach(([b, x]) => { const d = el('details', { class: 'waku bu' }, el('summary', {}, el('b', { text: b }), el('small', { text: x.length + '名' + (x[0]._saigo ? '・最後 ' + hiLab(x[0]._saigo) : '') }), ic('shita'))); d.addEventListener('toggle', () => { if (d.open && d.childNodes.length < 2) d.append(el('div', { class: 'retsu' }, x.map((c) => gyoE(c, { kaishaNashi: true, hi: 'ai' })))); }); h.append(d); });
      };
      if (K.cards.length > 12) { const i2 = el('input', { type: 'search', placeholder: '氏名・支店・部署で探す', 'aria-label': 'この会社の方を探す', autocomplete: 'off', enterkeyhint: 'search' }); i2.value = q; i2.addEventListener('input', () => { q = i2.value.trim(); nar(); }); s.append(el('label', { class: 'sagasu naka' }, ic('sagasu'), i2)); }
      s.append(h); nar(); hako.append(s);
    }
    if (K.men.length) hako.append(el('section', { class: 'kata' }, el('h2', {}, '面談の記録', el('small', { text: K.men.length + '回' })), rirekiE(K.men.filter((m) => hiKa(m.hi)).map((m) => ({ hi: m.hi, shu: 'men', m, who: m.who || [] })), { aite: true, n: 6 })));
    hako.append(el('div', { class: 'shitab' }, btn('名刺を撮る', () => iku(michi('toru')), { class: 'usui', ic: 'kamera' }))); hako.scrollTop = y;
  };
  const yame = kiku((x) => { if (x === 'data') egaku(); }); egaku();
  return { e, owari: yame };
};
let ireru = null; addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ireru = e; shiraseru('settei'); });
GAMEN.settei = () => {
  const hako = el('div', { class: 'hako' }), suberu = el('div', { class: 'suberu' }, hako), e = el('section', { class: 'g', 'aria-label': '設定' }, el('header', { class: 'ue dai' }, wbModoru(), el('h1', { text: '設定' })), suberu); let kz = null;
  const itsu = () => (D.koushin ? (ymdOf(D.koushin) === kyou() ? '今日 ' : hiLab(ymdOf(D.koushin)) + ' ') + hm(new Date(D.koushin).toISOString()) : 'まだ読み込んでいません');
  const jushoB = () => btn('住所をコピー', () => utsusu(location.origin + location.pathname, '住所'), { class: 'usui', ic: 'utsusu' });
  const egaku = () => {
    const y = suberu.scrollTop, h = D.hito.get(D.me), zen = [...D.card.values()].reduce((n, c) => n + (c.omote ? 1 : 0) + (c.ura ? 1 : 0), 0), n = torikomiKazu(); hako.replaceChildren();
    hako.append(el('div', { class: 'waku watashi' }, h && h.p ? el('img', { src: h.p, alt: '' }) : el('span', { class: 'kao', text: seiOf(h ? h.n : D.me).slice(0, 1) }), el('span', {}, el('b', { text: h ? h.n : '' }), el('small', { text: D.me }))));
    hako.append(el('h2', { text: '名刺' }), el('div', { class: 'waku ss' },
      el('button', { type: 'button', class: 'sg', onclick: () => iku(michi('mikan')) }, ic('kamera'), el('span', {}, el('b', { text: '登録前の名刺' }), el('small', { text: n ? n + '枚あります' : 'ありません' })), ic('migi')),
      el('button', { type: 'button', class: 'sg', disabled: D.jotai === 'yomu', onclick: async () => { await koushinSuru(); if (D.jotai !== 'ng') toast('新しくしました'); } }, ic('koushin', D.jotai === 'yomu' ? 'mawaru' : ''), el('span', {}, el('b', { text: D.jotai === 'yomu' ? '読み込んでいます' : '今すぐ更新する' }), el('small', { text: '最後の更新：' + itsu() })))));
    hako.lastChild.append(swE('撮るときの音', '', oboe.get('oto', '1') === '1', (v) => { oboe.set('oto', v ? '1' : '0'); if (v) pashaa(); egaku(); }, 'oto'));
    const w = el('div', { class: 'waku ss' }); w.append(el('div', { class: 'sg' }, ic('e'), el('span', {}, el('b', { text: '端末にある写真' }), el('small', { text: kz ? kazu(Math.min(kz.s, zen)) + '枚／' + kazu(zen) + '枚' + (kz.b ? '（使っている大きさ 約' + okisa(kz.b) + '）' : '') : '数えています' }))));
    if (SHA_ALL.ima) w.append(el('div', { class: 'sg' }, guru(), el('span', {}, el('b', { text: '写真を控えています（' + SHA_ALL.n + '/' + SHA_ALL.zen + '枚）' }), el('i', { class: 'boo' }, el('i', { style: 'width:' + (SHA_ALL.zen ? SHA_ALL.n / SHA_ALL.zen * 100 : 0) + '%' }))), btn('止める', () => { SHA_ALL.yameru = true; }, { class: 'chiisai' })));
    else if (kz && kz.s < zen) w.append(el('button', { type: 'button', class: 'sg', onclick: async () => { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); await shaZenbu(() => { if (R.tab === 'settei') egaku(); }); kz = await shaKazu(); egaku(); toast(SHA_ALL.yameru ? '止めました。続きは、もう一度押すと始まります' : SHA_ALL.ng ? SHA_ALL.ng + '枚を控えられませんでした' : '全部の写真を端末に控えました'); } }, ic('shita'), el('span', {}, el('b', { text: '全部の写真を端末に控える' }), el('small', { text: '電波の弱い所でも、写真がすぐ出ます。通信は約' + okisa([...D.card.values()].reduce((a, c) => a + ((c.omote || {}).b || 0) + ((c.ura || {}).b || 0), 0)) + '。Wi-Fiでの操作がおすすめです' }))));
    hako.append(el('h2', { text: '写真' }), w);
    const naka = HOME_KARA && WB_KARA, hiraku1 = naka ? [el('li', { text: '下の［住所をコピー］を押す' }), el('li', { text: (IPHONE ? 'Safari' : 'Chrome') + 'を開き、住所の欄に貼り付けて開く' })] : IPHONE ? [el('li', { text: 'Safariでこの画面を開く' })] : [];
    if (!HOME_KARA || naka) hako.append(el('h2', { text: 'ホーム画面に置く' }), el('div', { class: 'waku memo' }, ireru ? [el('p', { text: 'アイコンから、アプリのように開けます。' }), btn('ホーム画面に追加', async () => { ireru.prompt(); try { await ireru.userChoice; } catch (_) {  } ireru = null; egaku(); }, { class: 'shu', ic: 'tasu' })] : IPHONE ? [el('p', { text: 'アイコンから、アプリのように開けます。' }), el('ol', {}, hiraku1, el('li', { text: '画面の右下の［…］を押し、［共有］を押す（［…］が無いiPhoneでは、四角から上向きの矢印の、共有のボタンを押す）' }), el('li', { text: '［ホーム画面に追加］を押す（見えないときは、先に［その他］を押す）' }), el('li', { text: '［追加］を押す' })), naka ? jushoB() : null, el('small', { text: '初回だけ、アイコンからもう一度ログインします。' })] : ANDROID ? [el('p', { text: 'アイコンから、アプリのように開けます。' }), el('ol', {}, hiraku1, el('li', { text: 'Chromeの右上の、点が縦に3つ並んだボタンを押す' }), el('li', { text: '［ホーム画面に追加］を押す' }), el('li', { text: '［インストール］か［ショートカットを作成］を押す' })), naka ? jushoB() : null, el('small', { text: 'WorksBoardをホーム画面に置いているスマホでは、［ショートカットを作成］を選んでください。' })] : [el('p', { text: 'スマホのブラウザでこの画面を開き、メニューの［ホーム画面に追加］を押すと、アイコンから開けます。' })]));
    hako.append(el('h2', { text: 'ほかの画面' }), el('div', { class: 'waku ss' }, el('a', { class: 'sg', href: CFG.wb, ...(WB_KARA ? {} : { target: '_blank', rel: 'noopener' }) }, ic('pc'), el('span', {}, el('b', { text: WB_KARA ? 'WorksBoardに戻る' : 'WorksBoardを開く' })), ic(WB_KARA ? 'migi' : 'soto')), D.dom ? el('a', { class: 'sg', href: 'https://' + D.dom + '/k/83/', target: '_blank', rel: 'noopener noreferrer' }, ic('mei'), el('span', {}, el('b', { text: 'kintoneの名刺アプリを開く' })), ic('soto')) : null));
    hako.append(el('div', { class: 'shitab' }, btn('ログアウト', async () => {
      if (yomiChuu()) { toast('読み取りが終わってから押してください'); return; }
      const tn = torikomiKazu(); let nk_ = 0; if (tn) { toast('登録前の名刺を、WorksBoardへ送っています', { ms: 30000 }); nk_ = await toriZenbuOkuru(); toastKesu(); }
      if (await tazuneru('ログアウト', ['この端末の控え（名刺・写真）を消して、ログアウトします。kintoneの名刺はそのまま残ります。', IPHONE && HOME_KARA && !WB_KARA ? '' : 'WorksBoardとログインが共通なので、' + (naka ? 'WorksBoard' : 'このブラウザのWorksBoard') + 'もログアウトになります。', nk_ ? '登録前の名刺のうち' + nk_ + '枚は、まだWorksBoardへ送れていないため、消えます。先に登録するか、電波のよい所でもう一度お試しください。' : tn ? '登録前の名刺' + tn + '枚は、WorksBoardの［名刺］に残ります。' : ''].filter(Boolean), nk_ ? '消してログアウトする' : 'ログアウトする', { aka: 1 })) logout();
    }, { class: 'usui' })), el('p', { class: 'bangou', text: '版 ' + HAN }));
    suberu.scrollTop = y;
  };
  kiku((x) => { if (R.tab === 'settei' && (x === 'data' || x === 'jotai' || x === 'settei' || x === 'tori')) egaku(); });
  const kazoeru = () => shaKazu().then((k) => { kz = k; egaku(); }); egaku(); kazoeru(); new MutationObserver(() => { if (!e.hidden) { egaku(); kazoeru(); } }).observe(e, { attributes: true, attributeFilter: ['hidden'] });
  return { e };
};
Object.assign(CAM_AUTO, { still: 11, sharp: 22, hold: 400, every: 200 });
function shaKaeru(c, m, blob, waku) {
  yomuYameru(c); for (const x of ['orig', 'proc', 'tidy']) if (c[x]) delete c[x][m];
  c[m] = blob; c[m + 'Url'] = URL.createObjectURL(blob); if (waku) c.tidy = { ...(c.tidy || {}), [m]: 'waku' };
  delete c.multi; c.kiiroZumi = false; c.status = 'waiting'; c.koko = true; c.error = ''; toriKawatta(); toriHozon(); setTimeout(() => yomuSusumu(true), 50);
}
let otoC = null;
function pashaa() {
  if (ANDROID && navigator.vibrate) { try { navigator.vibrate(22); } catch (_) {  } }
  if (oboe.get('oto', '1') !== '1') return;
  try {
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return; const a = otoC || (otoC = new A()); if (a.state === 'suspended') a.resume();
    const n = Math.round(a.sampleRate * .09), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) { const k = i / n; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, 3) * (k < .35 || k > .55 ? 1 : .25); }
    const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = .7; g.gain.value = .5; s.connect(f); f.connect(g); g.connect(a.destination); s.start();
  } catch (_) {  }
}
GAMEN.toru = (uid, m0) => {
  const nao = uid ? cards.find((x) => x.uid === uid) : null, naoM = m0 === 'back' ? 'back' : 'front'; if (uid && !nao) return null;
  let st = null, jo = 'hiraku', ikiru = true, akeru = false, isogu = false, tate = false, te = false, hyou = 0, hoshii = '', kaeAt = 0, aru = 0, tm = 0, omote = null, omoteUrl = '', ima = null, ayamari = null, raito = false, cap = {}, ryomen = !nao && oboe.get('ryomen', '0') === '1', zoom = oboe.get('zoom', '1');
  const v = el('video', { playsinline: true, autoplay: true, muted: true, 'aria-label': 'カメラの映像' }); v.muted = true;
  const waku = el('div', { class: 'kwaku' }, el('i'), el('i'), el('i'), el('i')), sh = el('canvas', { class: 'ksha', hidden: true, role: 'img', 'aria-label': '撮った写真' }), ng = el('div', { class: 'kng', hidden: true }), machi = el('div', { class: 'kmachi' }, guru(), el('span', { text: 'カメラを開いています' }));
  const ba = el('div', { class: 'kba', onclick: () => { if (v.paused && st) v.play().catch(() => {}); satsuei(); } }, v, waku, sh, machi, el('div', { class: 'khika' }), ng);
  const kb = (na, i, f) => el('button', { type: 'button', class: 'kmb', onclick: f, 'aria-label': na }, i ? ic(i) : null, el('span', { text: na }));
  const raitoB = kb('ライト', 'raito', () => { raito = !raito; tsukeru({ torch: raito }); nuru(); }), zoomB = kb('2倍', '', () => { zoom = zoom === '2' ? '1' : '2'; oboe.set('zoom', zoom); tsukeru({ zoom: +zoom }); nuru(); }), tateB = kb('縦', '', () => { te = true; hyou = 0; tateNi(!tate); nuru(); });
  const mini = el('span', { class: 'kmini', hidden: true }), bun = el('p', { class: 'kbun', role: 'status' }), dan = el('div', { class: 'kdan' }), shita = el('div', { class: 'kshita' }, bun, dan);
  const fS = el('input', { type: 'file', accept: 'image/*', multiple: !nao, hidden: true }), kS = el('input', { type: 'file', accept: 'image/*', capture: 'environment', hidden: true });
  const e = el('section', { class: 'kame', 'aria-label': '名刺を撮る' }, ba, el('div', { class: 'kue' }, el('button', { type: 'button', class: 'ib', 'aria-label': '閉じる', onclick: () => { if (jo === 'miru' && !isogu) torinaosu(); else modoru(); } }, ic('batsu')), mini, el('span', { class: 'kuem' }, raitoB, zoomB, tateB)), shita, fS, kS);
  const iti = () => {
    const vw = v.videoWidth, vh = v.videoHeight, B = { width: ba.clientWidth, height: ba.clientHeight }; if (!vw || !vh || !B.width || !B.height) return null;
    const sc = Math.max(B.width / vw, B.height / vh), dx = (B.width - vw * sc) / 2, dy = (B.height - vh * sc) / 2;
    return { vw, vh, B, toV: (r) => { const x0 = Math.max(0, (r.x - dx) / sc), y0 = Math.max(0, (r.y - dy) / sc), x1 = Math.min(vw, (r.x + r.w - dx) / sc), y1 = Math.min(vh, (r.y + r.h - dy) / sc); return { x: x0, y: y0, w: Math.max(1, x1 - x0), h: Math.max(1, y1 - y0) }; } };
  };
  const miseW = (B, t) => { let w = t ? B.height * .86 * 55 / 91 : B.width * .86, h = t ? B.height * .86 : B.width * .86 * 55 / 91; const k = Math.min(1, B.width * .9 / w, B.height * .86 / h); w *= k; h *= k; return { x: (B.width - w) / 2, y: (B.height - h) / 2, w, h }; };
  const wakuIchi = () => { const B = { width: ba.clientWidth, height: ba.clientHeight }; if (!B.width) return; const r = miseW(B, tate); waku.style.left = r.x + 'px'; waku.style.top = r.y + 'px'; waku.style.width = r.w + 'px'; waku.style.height = r.h + 'px'; };
  const tateNi = (t) => { tate = t; aru = 0; waku.classList.remove('aru'); wakuIchi(); tateB.setAttribute('aria-pressed', String(tate)); };
  const tsukeru = async (o) => { const t = st && st.getVideoTracks()[0]; if (!t) return; try { await t.applyConstraints({ advanced: [o] }); } catch (x) { console.warn('カメラの設定を変えられませんでした', x && x.name); } };
  const hiraku = async () => {
    if (st || akeru || !ikiru) return; akeru = true; ayamari = null; if (jo !== 'miru') jo = 'hiraku'; nuru(); let s = null;
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw Object.assign(new Error('カメラの仕組みが無い'), { name: 'NotSupportedError' });
      s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 2560 }, height: { ideal: 1440 } }, audio: false });
      if (!ikiru || document.hidden) { s.getTracks().forEach((t) => t.stop()); akeru = false; return; }
      st = camStream = s; v.srcObject = s; const t = s.getVideoTracks()[0]; t.addEventListener('ended', () => { if (st === s) { tojiru(); if (ikiru && !document.hidden) hiraku(); } });
      try { await v.play(); } catch (_) {  }
      try { cap = t.getCapabilities ? t.getCapabilities() : {}; } catch (_) { cap = {}; }
      camExpoDown().catch(() => {}).then(() => { if (st === s && zoom === '2' && zoomAru()) tsukeru({ zoom: 2 }); });
      if (jo !== 'miru') jo = 'live'; raito = false; clearInterval(tm); tm = setInterval(() => { try { mihari(); } catch (x) { console.warn(x); } }, CAM_AUTO.every);
    } catch (x) { if (s) s.getTracks().forEach((t) => t.stop()); st = null; ayamari = x; if (jo !== 'miru') jo = 'dame'; console.warn('カメラを開けませんでした', x && x.name); }
    akeru = false; nuru(); wakuIchi();
  };
  const tojiru = () => { clearInterval(tm); const s = st; st = null; if (camStream === s) camStream = null; if (s) s.getTracks().forEach((t) => t.stop()); v.srcObject = null; raito = false; };
  const zoomAru = () => !!(cap.zoom && cap.zoom.max >= 2 && (cap.zoom.min || 1) <= 1.2);
  const mieru = () => { if (document.hidden) { tojiru(); if (jo === 'live') jo = 'hiraku'; } else if (ikiru && !st && !e.inert) hiraku(); };
  const g1 = document.createElement('canvas'), g2 = document.createElement('canvas'), g3 = document.createElement('canvas');
  const mihari = () => {
    if (!st || jo !== 'live' || isogu || e.inert || document.hidden) return; const g = iti(); if (!g) return;
    const k = Math.min(1, 640 / Math.max(g.vw, g.vh)), w = Math.round(g.vw * k), h = Math.round(g.vh * k); for (const c of [g1, g2]) if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    g1.getContext('2d').drawImage(v, 0, 0, w, h); g2.getContext('2d', { willReadFrequently: true }).drawImage(g1, 0, 0);
    const miru = (t) => {
      const r = camGuideRect(g.B, t), E = .18, R2 = g.toV({ x: r.x - r.w * E, y: r.y - r.h * E, w: r.w * (1 + 2 * E), h: r.h * (1 + 2 * E) }), W = 128, H = Math.max(20, Math.round(W * R2.h / R2.w)); g3.width = W; g3.height = H;
      g3.getContext('2d', { willReadFrequently: true }).drawImage(g2, R2.x * k, R2.y * k, R2.w * k, R2.h * k, 0, 0, W, H); const p = camFindCard(camGray(g3, W, H), W, H, E, null); return p && camFindCard.like && camFindCard.like.ok ? camPolyOri(p) : '';
    };
    const ii = tate ? 'tate' : 'yoko'; let ev = miru(tate); aru = ev === ii ? Math.min(3, aru + 1) : Math.max(0, aru - 1); waku.classList.toggle('aru', aru >= 2);
    if (te) return; if (!ev) ev = miru(!tate); if (ev && ev !== ii) { hyou = hoshii === ev ? hyou + 1 : 1; hoshii = ev; } else { hyou = 0; hoshii = ''; }
    const t = performance.now(); if (hyou >= 3 && t - kaeAt > 800) { hyou = 0; hoshii = ''; kaeAt = t; tateNi(ev === 'tate'); }
  };
  const satsuei = async () => {
    if (jo !== 'live' || isogu || e.inert) return; const g = iti(); if (!g) { toast('カメラが映るまで、少しお待ちください'); return; }
    isogu = true; pashaa(); e.classList.add('hikari'); setTimeout(() => e.classList.remove('hikari'), 170);
    try {
      const r = g.toV(miseW(g.B, tate)), m = .07, x0 = Math.max(0, r.x - r.w * m), y0 = Math.max(0, r.y - r.h * m), x1 = Math.min(g.vw, r.x + r.w * (1 + m)), y1 = Math.min(g.vh, r.y + r.h * (1 + m)), C = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, S = { x: r.x - x0, y: r.y - y0, w: r.w, h: r.h }; let cv = null, bs = -1;
      for (let i = 0; i < 3; i++) {
        if (i) await camNextFrame(v); const c = document.createElement('canvas'); c.width = Math.round(C.w); c.height = Math.round(C.h); c.getContext('2d').drawImage(v, C.x, C.y, C.w, C.h, 0, 0, c.width, c.height);
        if (!i) { const k = Math.min(1, 900 / Math.max(c.width, c.height)); sh.width = Math.round(c.width * k); sh.height = Math.round(c.height * k); sh.getContext('2d').drawImage(c, 0, 0, sh.width, sh.height); jo = 'miru'; nuru(); }
        const s = camSharpOf(c, S); if (s > bs) { if (cv) cv.width = 0; bs = s; cv = c; } else c.width = 0;
      }
      ima = await toBlob(cv); cv.width = 0; if (!ima) throw new Error('写真にできない');
    } catch (x) { console.warn(x); ima = null; jo = 'live'; toast('撮れませんでした。もう一度お試しください。', { ng: 1 }); }
    isogu = false; nuru();
  };
  const tsuzuki = () => { ima = null; te = false; hyou = 0; aru = 0; waku.classList.remove('aru'); jo = st ? 'live' : 'hiraku'; nuru(); if (!st) hiraku(); };
  const torinaosu = () => tsuzuki();
  const omoteOku = (b) => { if (omoteUrl) URL.revokeObjectURL(omoteUrl); omote = b; omoteUrl = b ? URL.createObjectURL(b) : ''; };
  const tasu_ = (f, u) => { const c = toriTsukuru(f, u, { tidy: u ? { front: 'waku', back: 'waku' } : { front: 'waku' } }); cards.push(c); toriKawatta(); toriHozon(); yomuSusumu(true); };
  const kimeru = () => {
    if (isogu) return; if (nao) { if (!ima || !cards.includes(nao)) { modoru(); return; } shaKaeru(nao, naoM, ima, true); ima = null; modoru(); return; }
    if (omote) tasu_(omote, ima); else if (ima) tasu_(ima, null); else return; omoteOku(null); tsuzuki(); e.classList.add('haitta'); setTimeout(() => e.classList.remove('haitta'), 400);
  };
  const uraHe = () => { if (isogu || !ima) return; omoteOku(ima); tsuzuki(); };
  const kakuninHe = () => { const m = R.kasane[R.kasane.length - 2]; if (m && m.h === michi('mikan')) { modoru(); return; } const l = narabuL(); irekaeru(l.length === 1 && !l[0].multi ? michi('mikan', l[0].uid) : michi('mikan')); };
  const sashikomu = async (l, src) => {
    if (!l.length) return; let k = '1';
    if (!nao && src === '写真') { k = await erabu('選んだ写真' + l.length + '枚', [{ k: '1', na: '写真1枚に、名刺が1枚', ic: 'mei' }, l.length === 2 ? { k: '2', na: '1人分の表と裏', s: '1枚目を表、2枚目を裏にします', ic: 'utsusu' } : null, { k: 'multi', na: '名刺を何枚か並べて撮った写真', s: '1枚ずつに分けて取り込みます', ic: 'masu' }].filter(Boolean)); if (!k) return; }
    toast('写真を読み込んでいます', { ms: 30000 }); const bs = []; let dame = 0, bunN = '';
    for (const f of nao ? l.slice(0, 1) : l) { try { bs.push({ b: await mukiSoroe(f, k === 'multi' ? 3000 : 2400), hi: f.lastModified && src === '写真' ? ymdOf(f.lastModified) : kyou() }); } catch (x) { dame++; bunN = ngBun(x); } }
    if (!bs.length) { toast(bunN || 'この写真は開けませんでした。', { ng: 1, ms: 4500 }); return; }
    if (nao) { if (cards.includes(nao)) shaKaeru(nao, naoM, bs[0].b, false); toastKesu(); modoru(); return; }
    if (k === '2' && bs.length === 2) cards.push(toriTsukuru(bs[0].b, bs[1].b, { shotDate: bs[0].hi, src })); else for (const x of bs) cards.push(toriTsukuru(x.b, null, { shotDate: x.hi, src, ...(k === 'multi' ? { multi: true } : {}) }));
    toriKawatta(); toriHozon(); yomuSusumu(true); const n = k === '2' && bs.length === 2 ? 1 : bs.length; if (n > 1 || dame) toast(n + '枚を取り込みました' + (dame ? '（' + dame + '枚は開けませんでした）' : ''), { ng: dame, ms: dame ? 4500 : 2600 }); else toastKesu(); if (e.isConnected) kakuninHe();
  };
  fS.addEventListener('change', () => { const l = [...fS.files]; fS.value = ''; sashikomu(l, '写真'); }); kS.addEventListener('change', () => { const l = [...kS.files]; kS.value = ''; sashikomu(l, 'スマホ'); });
  const kkb = (na, f, o) => btn(na, f, { ...(o || {}), disabled: isogu });
  const nuru = () => {
    waku.hidden = jo !== 'live'; sh.hidden = jo !== 'miru'; ng.hidden = jo !== 'dame'; machi.hidden = jo !== 'hiraku'; const live = jo === 'live';
    raitoB.hidden = !(live && cap.torch); raitoB.setAttribute('aria-pressed', String(raito)); zoomB.hidden = !(live && zoomAru()); zoomB.setAttribute('aria-pressed', String(zoom === '2')); tateB.hidden = !live; tateB.setAttribute('aria-pressed', String(tate));
    mini.hidden = !omote; if (omote && mini.dataset.u !== omoteUrl) { const im = el('img', { alt: '撮った表' }); tateNara(im, mini).src = omoteUrl; mini.replaceChildren(im, el('small', { text: '表' })); mini.dataset.u = omoteUrl; }
    bun.textContent = jo === 'miru' ? (nao ? '' : omote ? '裏を撮りました' : '名刺の端まで写っているかを見てください') : jo === 'dame' ? '' : nao ? (naoM === 'back' ? '裏' : '表') + 'を枠に合わせて押してください' : omote ? '裏返して、枠に合わせて押してください' : '名刺を枠に合わせて押してください';
    const l = [];
    if (jo === 'miru') {
      if (nao) l.push(kkb('撮り直す', torinaosu, { class: 'kuro' }), kkb('この写真にする', kimeru, { class: 'shu' }));
      else if (omote) l.push(kkb('裏を撮り直す', torinaosu, { class: 'kuro' }), kkb('OK', kimeru, { class: 'shu', ic: 'check' }));
      else if (ryomen) l.push(kkb('撮り直す', torinaosu, { class: 'kuro' }), kkb('表だけでOK', kimeru, { class: 'kuro' }), kkb('裏を撮る', uraHe, { class: 'shu' }));
      else l.push(kkb('撮り直す', torinaosu, { class: 'kuro' }), kkb('裏も撮る', uraHe, { class: 'kuro' }), kkb('OK', kimeru, { class: 'shu', ic: 'check' }));
      dan.className = 'kdan erabu'; dan.replaceChildren(el('div', { class: 'kbts' }, l)); return;
    }
    const nl = narabuL(), n = nl.length, z = nl[n - 1];
    l.push(nao ? null : omote ? el('button', { type: 'button', class: 'kseg1', text: '裏は撮らない', onclick: () => { ima = null; kimeru(); } }) : el('div', { class: 'seg kseg', role: 'group', 'aria-label': '撮る面' }, [['0', '表だけ'], ['1', '表と裏']].map(([k, na]) => el('button', { type: 'button', 'aria-pressed': String((ryomen ? '1' : '0') === k), text: na, onclick: () => { ryomen = k === '1'; oboe.set('ryomen', k); nuru(); } }))));
    const nashi = jo === 'dame';
    l.push(el('div', { class: 'kbtn' }, nashi ? el('span', { class: 'ksoba' }) : el('button', { type: 'button', class: 'ksoba', onclick: () => fS.click() }, ic('e'), el('span', { text: '写真から選ぶ' })), el('button', { type: 'button', class: 'kshut' + (nashi ? ' nai' : ''), 'aria-label': '撮る', disabled: !live, onclick: satsuei }, el('i')),
      n && !nao ? el('button', { type: 'button', class: 'ksoba kkasane', onclick: kakuninHe }, (() => { const im = el('img', { alt: '' }), w = el('span', { class: 'kkas' }, im, el('b', { text: String(n) })); tateNara(im, w).src = z.frontUrl; return w; })(), el('span', { text: '確認へ' })) : el('span', { class: 'ksoba' })));
    dan.className = 'kdan'; dan.replaceChildren(...l.filter(Boolean));
    if (jo === 'dame') {
      const kyoka = /NotAllowed|Security|PermissionDenied/.test((ayamari && ayamari.name) || '');
      ng.replaceChildren(ic('kamera'), el('b', { text: kyoka ? 'カメラの使用が、まだ許可されていません' : 'カメラを開けませんでした' }),
        el('p', { text: kyoka ? (IPHONE ? (HOME_KARA ? '［もう一度開く］を押し、確認の窓で［許可］を選んでください。窓が出ないときは、アプリを開き直してください。' : 'アドレスバーの左のボタンから［Webサイトの設定］を開き、［カメラ］を［許可］にしてください。') : 'アドレスバーの左の印から［権限］を開き、［カメラ］を許可にしてください。') : 'ほかのアプリがカメラを使っていないかを確かめて、もう一度お試しください。' }),
        btn('もう一度開く', hiraku, { class: 'shu' }), btn('スマホのカメラで撮る', () => kS.click(), { class: 'kuro', ic: 'kamera' }), btn('写真から選ぶ', () => fS.click(), { class: 'kuro', ic: 'e' }));
    }
  };
  const yame = kiku((x) => { if (x === 'tori' && jo !== 'miru') { const l = narabuL(), k = l.length + '|' + ((l[l.length - 1] || {}).frontUrl || ''); if (k !== e.dataset.k) { e.dataset.k = k; nuru(); } } });
  const okisaKae = () => wakuIchi(); addEventListener('resize', okisaKae); document.addEventListener('visibilitychange', mieru); nuru();
  return {
    e, shu: 'zenmen', hajime: () => { wakuIchi(); hiraku(); },
    owari: () => {
      ikiru = false; yame(); removeEventListener('resize', okisaKae); document.removeEventListener('visibilitychange', mieru); tojiru(); [g1, g2, g3, sh].forEach((c) => { c.width = c.height = 0; });
      if (omote) { tasu_(omote, ima); toast(ima ? '名刺を取り込みました' : '表だけで取り込みました'); } omoteOku(null);
    },
  };
};
let camStream = null, camExpo = '', camFocus = '', camRes = '';
let cards = [];
const KTON = true;
const ktHits = (c) => (c.ktHits || []).map(ktOf);
const meibo = () => { const m = new Map(); for (const h of D.hito.values()) if (h.iru !== false && h.m && h.n) m.set(h.m, h); return [...m.values()]; };
const jibunNa = () => { const h = D.hito.get(D.me); return (h && h.n) || ''; };
async function mukiSoroe(blob, naga) {
  const u = URL.createObjectURL(blob);
  try {
    const im = new Image(); im.src = u;
    await new Promise((ok, ng) => { im.onload = ok; im.onerror = () => ng(new Shippai('katachi', 'この写真は開けませんでした。JPEGかPNGの写真を選んでください。')); });
    const w0 = im.naturalWidth, h0 = im.naturalHeight; if (!w0 || !h0) throw new Shippai('katachi', 'この写真は開けませんでした。');
    const r = Math.min(1, naga / Math.max(w0, h0)), cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(w0 * r)); cv.height = Math.max(1, Math.round(h0 * r));
    const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height);
    const b = await new Promise((ok) => cv.toBlob(ok, 'image/jpeg', .92)); cv.width = cv.height = 0;
    if (!b) throw new Shippai('katachi', 'この写真は開けませんでした。'); return b;
  } finally { URL.revokeObjectURL(u); }
}
const base64 = (blob) => new Promise((ok, ng) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = () => ng(r.error); r.readAsDataURL(blob); });
const okuruE = async (blob, naga) => ({ media_type: 'image/jpeg', data: await base64(naga ? await chijimeru(blob, naga, .9) : blob) });
const YOMI_BUN = {
  rate_limited: '読み取りが混み合っています。少し待って、もう一度お試しください。', image_rejected: 'この写真は読めませんでした。撮り直してください。', refused: 'この写真は読み取れませんでした。撮り直してください。',
  invalid_json: '読み取りの途中で止まりました。もう一度お試しください。', empty_completion: '何も読み取れませんでした。明るい所で、撮り直してください。', upstream_error: '読み取りの途中で止まりました。もう一度お試しください。', session_expired: LOGIN_BUN,
};
const yomiBun = (e) => YOMI_BUN[e && e.code] || (e && /[ぁ-んァ-ヶ一-龠]/.test(e.message || '') ? e.message : '名刺を読み取れませんでした。少し待って、もう一度お試しください。');
const YOMI = { ima: new Map(), matsu: 0 };
const yomuBeki = (c) => c.koko && c.status === 'waiting' && !!c.front && !YOMI.ima.has(c.uid);
function yomuSusumu(ima) {
  if (ima) YOMI.matsu = 0;
  if (Date.now() < YOMI.matsu) return;
  while (YOMI.ima.size < 2) { const c = cards.find(yomuBeki); if (!c) return; (c.multi ? wakeru : yomitoru)(c); }
}
function yomuYameru(c) { const a = YOMI.ima.get(c.uid); if (a) a.abort('yameta'); }
async function yomuHito(c, jotai, suru) {
  const ctl = new AbortController(); YOMI.ima.set(c.uid, ctl); c.status = jotai; c.error = ''; toriKawatta();
  try { await suru(ctl.signal); }
  catch (e) {
    if (!cards.includes(c) || c.status !== jotai) return;
    if (e && e.code === 'yameta') c.status = 'waiting';
    else if (e && (e.code === 'tsunagaranai' || e.code === 'login')) { c.status = 'waiting'; c.error = e.code === 'login' ? LOGIN_BUN : '電波が戻ったら読み取ります'; YOMI.matsu = Date.now() + 20000; setTimeout(yomuSusumu, 20500); }
    else { c.status = 'error'; c.error = yomiBun(e); console.warn('名刺を読み取れませんでした', e); }
  } finally { YOMI.ima.delete(c.uid); toriKawatta(); toriHozon(); yomuSusumu(); }
}
const yomitoru = (c) => yomuHito(c, 'reading', async (signal) => {
  const t0 = Date.now(), tier = 'default', res = await yomuMeishi(c.front, c.back, async (l) => (await yobu(CFG.yomitori, { kind: 'yomu', tier, images: await Promise.all(l.map((b) => okuruE(b))) }, 120000, signal)).kekka || {});
  if (!cards.includes(c) || c.status !== 'reading') return;
  yomiIreru(c, res, uketaHito()); c.tier = tier; c.secs = Math.round((Date.now() - t0) / 100) / 10;
  try { await tidyCard(c, 'front', sumiNaosu(res.corners, res.rotation), res.rotation); if (c.back) await tidyCard(c, 'back', sumiNaosu(res.back_corners, res.back_rotation), res.back_rotation); } catch (e) { console.warn('写真を整えられませんでした', e); }
  c.status = 'read'; delete c.koko; terashiawase(c);
});
const wakeru = (c) => yomuHito(c, 'splitting', async (signal) => {
  const res = (await yobu(CFG.yomitori, { kind: 'wakeru', tier: 'default', images: [await okuruE(c.front, 1600)] }, 120000, signal)).kekka;
  const boxes = (res && Array.isArray(res.cards) ? res.cards : []).map((b) => ({ x: +b.x, y: +b.y, w: +b.w, h: +b.h })).filter((b) => [b.x, b.y, b.w, b.h].every(Number.isFinite) && b.w > .02 && b.h > .02 && b.x < 1 && b.y < 1);
  if (!cards.includes(c) || c.status !== 'splitting') return;
  if (!boxes.length) throw new Shippai('nai', '名刺が見つかりませんでした。明るい所で、名刺どうしを少し離して撮り直してください。');
  const bmp = await createImageBitmap(c.front), kids = [], pad = .05;
  for (let j = 0; j < boxes.length; j++) {
    const b = boxes[j], x1 = Math.max(0, b.x - b.w * pad), y1 = Math.max(0, b.y - b.h * pad), x2 = Math.min(1, b.x + b.w * (1 + pad)), y2 = Math.min(1, b.y + b.h * (1 + pad));
    const sx = Math.round(x1 * bmp.width), sy = Math.round(y1 * bmp.height), sw = Math.max(1, Math.round((x2 - x1) * bmp.width)), sh = Math.max(1, Math.round((y2 - y1) * bmp.height)), k = Math.min(1, 2000 / Math.max(sw, sh));
    const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(sw * k)); cv.height = Math.max(1, Math.round(sh * k));
    const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(bmp, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
    kids.push(toriTsukuru(await toBlob(cv), null, { uid: c.uid + '-' + (j + 1), tsukutta: (c.tsukutta || Date.now()) + j, shotDate: c.shotDate, src: c.src, from: (c.src || '並べた写真') + 'の' + (j + 1) + '/' + boxes.length + '枚目' }));
  }
  try { bmp.close(); } catch (_) {  }
  const at = cards.indexOf(c); if (at < 0) { kids.forEach((k) => urlSuteru(urlL(k))); return; }
  const aru = (k) => kesuchuu(k.uid) || cards.some((x) => x.uid === k.uid);
  kids.filter(aru).forEach((k) => urlSuteru(urlL(k))); cards.splice(at, 0, ...kids.filter((k) => !aru(k))); toriHozon(); toriOwari(c, 'sakujo');
  toast(boxes.length + '枚の名刺に分けました');
});
async function terasu(c, mouichido) {
  const k = ktKeyOf(c); if (!k.replace(/\|/g, '')) return;
  if (c.ktBusy || (!mouichido && c.ktKey === k && !c.ktErr)) return;
  c.ktBusy = true; shiraseru('tori');
  try {
    const f = c.final || {}, r = await wbFn('meishiSagasu', { list: [{ company: f.company, name: f.name, tel: f.tel, tel2: f.tel2, tel3: f.tel3, mobile: f.mobile, email: f.email }] }, 40000);
    c.ktHits = (((r && r.list) || [])[0] || {}).hits || []; c.ktNai = (r && r.nai) || []; c.ktErr = '';
    const kh = c.ktHits.find((h) => h.app === 'kokyaku' && h.strong);
    if (kh && kh.kaisha && !c.kokyaku) { c.kokyaku = kh.kaisha; c.kokyakuWhy = '顧客管理に登録済みの方なので、この会社を選びました'; }
    if (kh && kh.kaisha && !(c.tags || []).length) { c.tags = ['顧客']; c.tagWhy = '顧客管理に登録済みの方なので、「顧客」を選びました'; }
  } catch (e) { c.ktHits = []; c.ktErr = ngBun(e); }
  c.ktBusy = false; c.ktKey = k; c.ktAt = Date.now(); toriKawatta();
  if (cards.includes(c) && ktKeyOf(c) !== k) await terasu(c);
}
async function kyakuAuto(c) {
  const t = (c.tags || [])[0]; if (!c.ai || !(c.final && c.final.company) || (t && t !== '顧客') || (t && c.kokyaku)) return;
  try {
    const r = await wbFn('meishiKaisha', { q: c.final.company }, 30000), a = kaishaAuto(c, (r && r.list) || []), t2 = (c.tags || [])[0]; if (!a || (t2 && t2 !== '顧客')) return;
    if (!t2) { c.tags = ['顧客']; c.tagWhy = '顧客管理に同じ会社があるので、「顧客」を選びました'; }
    if (!c.kokyaku && !c.kokyakuNoAuto) { c.kokyaku = a.x; c.kokyakuWhy = a.why; }
    toriKawatta();
  } catch (e) { console.warn('顧客管理の会社を探せませんでした', e && e.message); }
}
function tagAuto(c) { if (c.final && tagKimeru(c, [...D.card.values()].filter(tagOf).map((x) => ({ co: x.co, tag: tagOf(x), shurui: x.shurui || '' })))) toriKawatta(); }
async function terashiawase(c) { await Promise.all([terasu(c), kyakuAuto(c)]); tagAuto(c); }
if (CFG.jikanMs) KUMO_MS.hyo = CFG.jikanMs;
if (CFG.shaMs) KUMO_MS.sha = CFG.shaMs;
const kumoMe = () => watashiM() || loginMail();
const uketaHito = () => ({ na: jibunNa(), em: kumoMe(), hi: kyou() });
const narabuL = () => cards.filter((c) => !c.mergedUid);
const toriJun = (a, b) => (a.tsukutta || 0) - (b.tsukutta || 0);
function toriTsukuru(front, back, o) {
  return { uid: kumoUid(), owner: kumoMe(), tantou: kumoMe(), status: 'waiting', koko: true, umare: true, error: '', front, frontUrl: URL.createObjectURL(front), back: back || null, backUrl: back ? URL.createObjectURL(back) : '',
    tags: [], recs: [], low: [], tidy: {}, shotDate: kyou(), src: 'スマホ', from: '', tsukutta: Date.now(), ...(o || {}) };
}
const urlL = (c) => [c.frontUrl, c.backUrl, ...Object.values(c.orig || {}).map((o) => o && o.url), ...Object.values(c.proc || {}).map((o) => o && o.url)].filter(Boolean);
const urlSuteru = (l) => setTimeout(() => l.forEach((x) => URL.revokeObjectURL(x)), 20000);
const shaBan = new WeakMap(); let shaTsugi = 0;
const banOf = (b) => { if (!b) return 0; let n = shaBan.get(b); if (!n) shaBan.set(b, n = ++shaTsugi); return n; };
const okiba = new WeakMap();
const SHIRUSHI = ['koko', 'umare', 'hagure', 'tanonda', 'tochuu', 'modosu'];
const hikaeNaka = (c) => ({ owner: c.owner || '', tantou: c.tantou || '', naka: nakaOf(c), kumo: c.kumo || null, kt: { hits: c.ktHits || [], key: c.ktKey || '', nai: c.ktNai || [], err: c.ktErr || '' }, ...Object.fromEntries(SHIRUSHI.filter((k) => c[k]).map((k) => [k, c[k]])) });
const sigOf = (c) => JSON.stringify([hikaeNaka(c), SHA_NA.map((n) => { const b = shaOf(c, n); return [banOf(b), (b && okiba.get(b)) || '']; })]);
const toriSig = new Map();
const hikaeta = new WeakMap();
let toriT = 0, toriMae = 0, toriIma = null, toriMata = false, toriNg = false, hikaeRetsu = Promise.resolve();
let tanomi = [];
const iruKa = (c) => cards.includes(c) || tanomi.includes(c);
function toriKaku() { const n = Date.now(); if (!toriMae) toriMae = n; clearTimeout(toriT); toriT = setTimeout(() => { toriHozon(); }, Math.max(0, Math.min(400, toriMae + 1500 - n))); }
function toriKawatta() { toriKaku(); shiraseru('tori'); }
const hikaeKaku = (c) => { const p = hikaeRetsu.then(() => hikaeKaku1(c)); hikaeRetsu = p.catch(() => {}); return p; };
async function hikaeKaku1(c) {
  if (!iruKa(c)) return; const g = sigOf(c); if (toriSig.get(c.uid) === g) return;
  const h = hikaeNaka(c), S = Object.fromEntries(SHA_NA.map((na) => [na, shaOf(c, na)])), mae_ = hikaeta.get(c) || {}, ima_ = {}, kaku = [], sha = [];
  for (const na of SHA_NA) {
    const b = S[na], k = c.uid + '/' + na, moto = !!b && b === S['orig_' + na]; if (moto) sha.push({ na, moto });
    if (!b || moto) { if (mae_[na]) kaku.push([k]); continue; }
    ima_[na] = b; sha.push({ na, oki: okiba.get(b) || '' }); if (mae_[na] !== b) kaku.push([k, { k, b: await b.arrayBuffer(), t: b.type || 'image/jpeg' }]);
  }
  if (!iruKa(c)) return;
  kaku.push([c.uid, { uid: c.uid, at: Date.now(), ...h, sha }]);
  await kura.okuL('tori', kaku); hikaeta.set(c, ima_); toriSig.set(c.uid, g);
  if (!iruKa(c) && !cards.some((x) => x.uid === c.uid)) await toriKesu(c.uid);
}
async function hikaeZenbu() {
  for (const c of cards.concat(tanomi)) {
    try { await hikaeKaku(c); }
    catch (e) { console.warn('端末に控えられませんでした', e); if (!toriNg) { toriNg = true; toast('この端末の空きが足りず、登録前の名刺を控えられませんでした。先に登録をお願いします。', { ng: 1, ms: 6000 }); } }
  }
}
function toriHozon() {
  clearTimeout(toriT); toriMae = 0; if (toriIma) { toriMata = true; return toriIma; }
  toriIma = (async () => { do { toriMata = false; await hikaeZenbu(); } while (toriMata); })().finally(() => { toriIma = null; kumoYoyaku(); });
  return toriIma;
}
const toriKesu = (uid) => { toriSig.delete(uid); return kura.kesu('tori', [uid, ...SHA_NA.map((n) => uid + '/' + n)]).catch((e) => console.warn(e)); };
async function torikomiYomu() {
  tanomi = []; const l = await kura.zenbu('tori'), sha = new Map(l.filter((x) => x.k).map((x) => [x.k, x])), out = [], sute = []; let furui = 0;
  for (const h of l) {
    if (!h.uid) continue; if (kesuchuu(h.uid)) { sute.push(h.uid); continue; }
    if (Date.now() - (h.at || 0) > KEEP_DAYS * NICHI) { sute.push(h.uid); if (h.kumo) kesuM.tasu({ uid: h.uid, owner: h.owner, tantou: h.tantou, oita: true, k: 'furui' }); if (!h.tanonda) furui++; continue; }
    const c = { ...h.naka, uid: h.uid, owner: h.owner, tantou: h.tantou }, S = {}, t = h.kt || {}; if (h.kumo) c.kumo = h.kumo; for (const k of SHIRUSHI) if (h[k]) c[k] = h[k];
    Object.assign(c, { ktHits: t.hits || [], ktKey: t.key || '', ktNai: t.nai || [], ktErr: t.err || '' });
    for (const { na, oki, moto } of h.sha || []) { const s = !moto && sha.get(h.uid + '/' + na); if (!s) continue; S[na] = new Blob([s.b], { type: s.t }); if (oki) okiba.set(S[na], oki); }
    hikaeta.set(c, { ...S }); for (const { na, moto } of h.sha || []) if (moto && S['orig_' + na]) S[na] = S['orig_' + na];
    if (!S.front) { sute.push(h.uid); continue; }
    shaNarabe(c, S); if (c.tanonda && !c.hagure) { tanomi.push(c); continue; }
    toriSig.set(c.uid, sigOf(c)); out.push(c);
  }
  const ikiru = new Set(out.concat(tanomi).map((c) => c.uid)); for (const k of sha.keys()) { const u = k.slice(0, k.lastIndexOf('/')); if (!ikiru.has(u) && !sute.includes(u)) sute.push(u); }
  for (const u of sute) await toriKesu(u);
  const aru = new Set(cards.map((c) => c.uid)); cards = out.filter((c) => !aru.has(c.uid)).concat(cards).sort(toriJun);
  if (!maeM) maeM = (cards.find((c) => c.umare) || tanomi[0] || {}).owner || (cards[0] || {}).tantou || '';
  if (furui) toast(KEEP_DAYS + '日たった名刺' + furui + '枚を外しました'); shiraseru('tori');
}
async function madoDb() {
  if (indexedDB.databases) { const l = await indexedDB.databases().catch(() => null); if (l && !l.some((d) => d.name === 'meishi_ichiji')) return null; }
  return new Promise((ok) => {
    const r = indexedDB.open('meishi_ichiji'); r.onupgradeneeded = () => r.transaction.abort();
    r.onsuccess = () => ok(r.result); r.onerror = (e) => { e.preventDefault(); ok(null); };
  });
}
async function madoKara() {
  const me = kumoMe(), g = SEDAI, db = SUMAHO_KA && me ? await madoDb() : null; if (!db) return; let n = 0;
  try {
    if (!db.objectStoreNames.contains('cards')) return;
    const kaku = (f) => new Promise((ok, ng) => { const t = db.transaction('cards', 'readwrite'), o = { l: [] }; t.oncomplete = () => ok(o.l); t.onerror = t.onabort = () => ng(t.error); f(t.objectStore('cards'), o); });
    const l = await kaku((s, o) => { const q = s.getAll(); q.onsuccess = () => { for (const x of q.result) {
      if (Date.now() - (x.savedAt || 0) > KEEP_DAYS * NICHI) { s.delete(x.id); continue; }
      if (!x.front || x.reg || x.sample || x.kumoAt || (x.kumo && x.kumo.sa) || (x.owner && String(x.owner).toLowerCase() !== me)) continue;
      if (!x.uid) { x.uid = kumoUid(); s.put(x); } o.l.push(x);
    } }; });
    const no = new Map(l.map((x) => [x.id, x.uid])), utsusu1 = async (b) => (b ? new Blob([await b.arrayBuffer()], { type: b.type || 'image/jpeg' }) : null);
    for (const x of l) {
      const { mergedInto: saki, ...h } = x, m = x.orig || {}; let c = cards.concat(tanomi).find((y) => y.uid === x.uid);
      if (!c && !kesuchuu(x.uid)) {
        const S = {}; try { for (const [na, b] of [['front', x.front], ['back', x.back], ['orig_front', (m.front || {}).blob], ['orig_back', (m.back || {}).blob]]) S[na] = await utsusu1(b); } catch (e) { console.warn('前の窓の写真を読めませんでした', e); continue; }
        if (g !== SEDAI) return;
        c = { ...nakaOf(no.has(saki) ? h : x), uid: x.uid, owner: me, tantou: me, umare: true, tsukutta: x.tsukutta || x.savedAt };
        if (no.has(saki)) c.mergedUid = no.get(saki);
        for (const r of c.recs || []) if (r.fromId !== undefined) { if (no.has(r.fromId)) r.fromUid = no.get(r.fromId); delete r.fromId; }
        if (['reading', 'splitting'].includes(c.status)) c.status = 'waiting'; shaNarabe(c, S); cards.push(c); if (!c.mergedUid) n++;
      }
      if (c) await hikaeKaku(c); if (g !== SEDAI) return; await kaku((s) => s.delete(x.id));
    }
  } finally {
    db.close(); if (n && g === SEDAI) { cards.sort(toriJun); shiraseru('tori'); toast('WorksBoardの［名刺］に残っていた名刺' + n + '枚を移しました', { ms: 5000 }); }
  }
}
const KUMO = { ng: null, kazu: {}, mada: 0, nokori: [] };
const kazo = (k) => { KUMO.kazu[k] = (KUMO.kazu[k] || 0) + 1; };
const kesuM = kesuMachiYaku(kumoMe), kesuchuu = (uid) => kesuM.l().some((x) => x.uid === uid);
const kumoShippai = (e) => { const code = kumoCode(e); console.warn('一時保存', code, e); return new Shippai(code, code === 'login' ? LOGIN_BUN : '一時保存につながりませんでした。電波のよい所で、もう一度お試しください。'); };
const sawaranai = (c) => !!c.tochuu || TOROKU.has(c.uid) || ['reading', 'splitting'].includes(c.status);
const UCHI = { c: null, t: 0, henkan: false }, utteima = () => UCHI.henkan || Date.now() - UCHI.t < 1500;
const isogashi = (c) => sawaranai(c) || !!c._shori || (UCHI.c === c && utteima());
const KY = kumoYaku({
  sb: () => sb, me: kumoMe, up: okiba, isogashi, iru: (c) => cards.includes(c), ng: kumoShippai, kesuTasu: kesuM.tasu, kesuchuu, suteru: urlSuteru,
  okuruMae: (c) => hikaeKaku(c).catch((e) => console.warn(e)),
  ireta: (c) => { c._han = (c._han || 0) + 1; if (c.status !== 'waiting') delete c.koko; if (c.final && ktKeyOf(c) !== c.ktKey) terasu(c); clearTimeout(iretaT); iretaT = setTimeout(toriKawatta, 0); },
});
let iretaT = 0;
let zenbuT = false, kumoT = 0, kumoMa = 3000, syncIma = null, furuiMita = false;
const okuruBeki = (c) => !!c.front && (!c.hagure || zenbuT) && (zenbuT || !yomuBeki(c) || Date.now() - (c.tsukutta || 0) > 40000);
const okuruL = () => cards.filter((c) => !!c.front && !c.hagure && !isogashi(c) && KY.kawatta(c)), nokoriAru = () => !!kesuM.l().length || !!okuruL().length;
const hagureNi = (c) => { c.hagure = Date.now(); delete c.kumo; delete c.modosu; c.tantou = kumoMe(); SHA_NA.forEach((n) => { const b = shaOf(c, n); if (b) okiba.delete(b); }); };
async function tanomiHe(c) {
  yomuYameru(c); cards = cards.filter((x) => x !== c); if (!c.umare) { urlSuteru(urlL(c)); await toriKesu(c.uid); return; }
  c.tanonda = Date.now(); tanomi.push(c); toriSig.delete(c.uid); await hikaeKaku(c).catch((e) => console.warn(e));
}
async function sotoHe(c, w, damaru) {
  const su = (k) => { if (!damaru) kazo(k); };
  if (w === 'hoka') { await tanomiHe(c); su('hoka'); return 'hoka'; }
  if (w === 'nai' && c.umare) { hagureNi(c); su('hagure'); return 'hagure'; }
  if (w === 'touroku') { const l = okurazu(c); if (l.length) KUMO.nokori.push({ na: (c.final || {}).name || '', l }); }
  yomuYameru(c); cards = cards.filter((x) => x !== c); urlSuteru(urlL(c)); await toriKesu(c.uid); if (!(w === 'sakujo' && c.multi)) su(w); return w;
}
const kumoR = (g) => ({
  L: () => (g === SEDAI ? cards : []), kesu: () => (g === SEDAI ? kesuM.l() : []), kesuSumi: kesuM.sumi, ato: () => tanomi.map((c) => c.uid), okuru: okuruBeki, kae: () => kazo('kae'),
  tasu: (c) => {
    if (g !== SEDAI || kesuchuu(c.uid) || cards.some((x) => x.uid === c.uid)) return;
    const t = tanomi.find((x) => x.uid === c.uid);
    if (t) { c.umare = true; if (hikaeta.has(t)) hikaeta.set(c, hikaeta.get(t)); tanomi = tanomi.filter((x) => x !== t); urlSuteru(urlL(t)); toriSig.delete(c.uid); }
    cards.push(c); kazo('tasu');
  },
  hazusu: (c, w) => (g === SEDAI && cards.includes(c) && !isogashi(c) ? sotoHe(c, w) : undefined),
});
async function tanomiMiru(c, o) {
  const z = o.zs.get(c.uid); if (!tanomi.includes(c) || (!z && o.aru.has(c.uid))) return; tanomi = tanomi.filter((x) => x !== c);
  if (z) { urlSuteru(urlL(c)); await toriKesu(c.uid); if (z === 'sakujo') kazo('tanoKesu'); return; }
  delete c.irai; cards.push(c); hagureNi(c); toriSig.delete(c.uid); kazo('hagure');
}
const HAGURE_BUN = (n) => 'WorksBoardの一覧から外れた名刺が' + n + '枚あります。開いて確かめてください';
const kumoBun = (K, o) => [
  K.tasu ? 'ほかの端末の名刺' + K.tasu + '枚を並べました' : '', K.kae ? 'ほかの端末で直した所を、名刺' + K.kae + '枚に入れました' : '', K.touroku ? '登録が済んだ名刺' + K.touroku + '枚を外しました' : '', K.sakujo ? 'ほかの端末で削除した名刺' + K.sakujo + '枚を外しました' : '',
  K.hoka ? 'ほかの人に確認を頼んだ名刺' + K.hoka + '枚を外しました' : '', K.nai ? '一時保存から外れた名刺' + K.nai + '枚を外しました（登録したかは、kintoneで確かめてください）' : '', K.furui ? KEEP_DAYS + '日たった名刺' + K.furui + '枚を外しました' : '',
  K.tanoKesu ? '確認を頼んだ名刺' + K.tanoKesu + '枚が、削除されました' : '', K.hagure ? HAGURE_BUN(K.hagure) : '', o && KUMO.mada === 3 ? 'まだ読み込めていない名刺が' + o.mada + '枚あります（つながりしだい並びます）' : '',
].filter(Boolean).join('。');
const nokoriDasu = () => nokoriBun(KUMO.nokori.splice(0), 'この端末');
async function kumoMawaru(yomuKa) {
  await kippu(); const g = SEDAI, K = KUMO.kazu = {}, mae_ = KUMO.ng, { ng, o } = await KY.mawasu(kumoR(g), yomuKa); if (g !== SEDAI) return null;
  KUMO.ng = ng; if (o) { KUMO.mada = o.mada ? KUMO.mada + 1 : 0; for (const c of tanomi.slice()) await tanomiMiru(c, o); }
  for (const c of cards) if (c.hagure && c.kumo && c.kumo.sa) { delete c.hagure; delete c.tanonda; kazo('modotta'); }
  if (Object.keys(K).length) { cards.sort(toriJun); shiraseru('tori'); } else if (!!mae_ !== !!ng) shiraseru('kumo');
  const nk = nokoriDasu(), b = [kumoBun(K, o), nk].filter(Boolean).join('。'); if (b) toast(b, { ms: nk ? 12000 : K.hagure || K.tanoKesu || K.nai ? 5000 : 3500 }); return ng;
}
function kumoYoyaku(ms) { clearTimeout(kumoT); kumoT = setTimeout(() => { if (nokoriAru()) kumoMawasu(false); }, ms == null ? 2500 : ms); }
async function kumoMawasu(yomuKa) {
  let ng = null; try { ng = await KY.jun(() => kumoMawaru(yomuKa)); } catch (e) { ng = e; const m = KUMO.ng; KUMO.ng = e; if (!m) shiraseru('kumo'); }
  await hikaeZenbu();
  if (nokoriAru()) { const machi = !kesuM.l().length && okuruL().every((c) => !okuruBeki(c)); kumoYoyaku(ng ? 30000 : machi ? 41000 : kumoMa); if (!ng && !machi) kumoMa = Math.min(30000, kumoMa * 2); } else kumoMa = 3000;
  return ng;
}
function torikomiSync() {
  yomuSusumu(true);
  return syncIma || (syncIma = (async () => {
    const ng = await kumoMawasu(true); for (const c of cards.filter((x) => x.tochuu && !TOROKU.has(x.uid))) tochuuSumasu(c).catch(() => {  }); if (ng) throw ng;
  })().finally(() => { syncIma = null; }));
}
async function toriZenbuOkuru() { await toriHozon(); zenbuT = true; try { await kumoMawasu(false); } finally { zenbuT = false; } return cards.filter((c) => sawaranai(c) || KY.kawatta(c)).length; }
function furuiMiru() { if (furuiMita) return; furuiMita = true; KY.jun(() => KY.furuiZ()).catch((e) => console.warn(e)); }
async function hokaMiru(c) {
  if (!KY.oita(c)) return ''; const m0 = mieruOf(c), g = SEDAI; let o = null;
  try { o = await Promise.race([KY.jun(async () => { await kippu(); return KY.yomu([c], c); }), matsu(6000).then(() => null)]); } catch (e) { console.warn(e); return ''; }
  if (o && g === SEDAI && cards.includes(c)) {
    for (const x of o.kesu) kesuM.tasu(x);
    for (const w of ['touroku', 'sakujo', 'hoka', 'nai']) if (o[w].includes(c)) { if (w === 'touroku' || w === 'sakujo') KY.sunda(c, 'sakujo').catch(() => {}); const k = await sotoHe(c, w, true); toriKawatta(); return k; }
  }
  return !cards.includes(c) ? 'nai' : c.hagure ? 'hagure' : mieruOf(c) !== m0 ? 'kae' : o && o.mada ? 'mada' : '';
}
function toriOwari(c, k) {
  const tomo = k === 'touroku' ? cards.filter((x) => x !== c && x.mergedUid === c.uid) : []; if (k === 'sakujo') matomeHazusu(c);
  for (const x of [c, ...tomo]) {
    yomuYameru(x); cards = cards.filter((y) => y !== x); urlSuteru(urlL(x)); toriKesu(x.uid);
    if (k === 'touroku') KY.sunda(x, 'touroku').catch(() => {}); else if (KY.oita(x)) kesuM.tasu({ uid: x.uid, owner: x.owner || kumoMe(), tantou: x.tantou || '', oita: true, k });
  }
  toriKaku(); kumoYoyaku(300); shiraseru('tori');
}
function torikomiWasureru() { for (const a of YOMI.ima.values()) a.abort('yameta'); for (const c of cards.concat(tanomi)) urlSuteru(urlL(c)); cards = []; tanomi = []; toriSig.clear(); clearTimeout(toriT); clearTimeout(kumoT); KUMO.ng = null; shiraseru('tori'); }
addEventListener('pagehide', () => { if (cards.length) toriHozon(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && cards.length) toriHozon(); });
addEventListener('online', () => yomuSusumu(true));
const torikomiKazu = () => narabuL().length;
const yomiChuu = () => cards.some((c) => ['reading', 'splitting'].includes(c.status));
const naosuKazu = (c) => (c.final ? errsOf(c).length + (c.kiiroZumi ? 0 : kiiroNokori(c).filter((k) => !errsOf(c).some((e) => e.k === k)).length) + (stopOf(c) ? 1 : 0) : 0);
function jotaiOf(c) {
  if (TOROKU.has(c.uid)) return { k: 'yomi', t: 'kintoneに登録しています', s: 'touroku' };
  if (c.tochuu) return { k: 'ng', t: '登録できたかを確かめます', s: 'tashi' };
  if (c.hagure) return { k: 'ng', t: '開いて確かめてください', s: 'tashi' };
  if (c.status === 'reading') return { k: 'yomi', t: '読み取っています' };
  if (c.status === 'splitting') return { k: 'yomi', t: '名刺を1枚ずつに分けています' };
  if (c.status === 'waiting') return c.koko ? { k: 'yomi', t: c.error || '読み取りの順番を待っています' } : { k: 'mada', t: 'まだ読み取っていません' };
  if (c.status === 'error' || !c.final) return { k: 'ng', t: c.error || '読み取れませんでした' };
  const n = naosuKazu(c); return n ? { k: 'ki', t: '確かめる所 ' + n + 'か所' } : { k: 'ok', t: '登録できます' };
}
const susumeru = (c) => !!c.final && !c.hagure && !c.mergedUid && !sawaranai(c);
function torikomiObi() {
  const l = narabuL(); if (!l.length) return null;
  const j = l.map(jotaiOf), su = (f) => j.filter(f).length, r = su((x) => x.s === 'touroku'), t = su((x) => x.s === 'tashi'), y = su((x) => x.k === 'yomi' && !x.s), g = su((x) => x.k === 'ng' && !x.s), n = l.length - r - t - y - g;
  return el('button', { type: 'button', class: 'toriobi', onclick: () => iku(michi('mikan')) }, y || r ? guru() : ic('kamera'), el('span', {}, el('b', { text: '登録前の名刺が' + l.length + '枚あります' }), el('small', { text: [n ? '確認・登録 ' + n + '枚' : '', r ? '登録中 ' + r + '枚' : '', y ? '読み取り中 ' + y + '枚' : '', t ? '先に確かめる名刺 ' + t + '枚' : '', g ? '読み取れなかった名刺 ' + g + '枚' : ''].filter(Boolean).join('・') })), ic('migi'));
}
function meiT(c, kata) {
  const im = el('img', { alt: '', class: 'deta', decoding: 'async' }), w = el('span', { class: 'mei ' + (kata || 's') }, im);
  tateNara(im, w).src = c.frontUrl; return w;
}
function toruHe() { const m = R.kasane[R.kasane.length - 2]; if (m && String(m.h || '').startsWith('#/toru')) modoru(); else iku(michi('toru')); }
GAMEN.mikan = (uid) => (uid ? kakuninG(uid) : mikanG());
function mikanG() {
  const hako = el('div', { class: 'suberu nai' }), e = el('section', {}, obi('登録前の名刺'), hako);
  const egaku = () => {
    const y = hako.scrollTop, nl = narabuL().reverse(); hako.replaceChildren();
    if (!nl.length) { hako.append(karaE('kamera', '登録前の名刺はありません', '撮った名刺は、kintoneに登録するまで、ここに並びます。', btn('名刺を撮る', toruHe, { class: 'shu', ic: 'kamera' }))); return; }
    hako.append(el('div', { class: 'retsu waku toril' }, nl.map((c) => {
      const j = jotaiOf(c), f = c.final || {}, tomo = cards.filter((x) => x.mergedUid === c.uid).length;
      return el('a', { class: 'gyo', href: michi('mikan', c.uid) }, meiT(c), el('span', { class: 'gtx' }, el('b', { text: f.name || (c.multi ? '並べて撮った名刺' : c.final ? '（氏名を入れてください）' : '名刺') }), f.company ? el('i', { text: f.company }) : c.from ? el('i', { text: c.from }) : null,
        el('span', { class: 'jt ' + j.k }, j.k === 'yomi' ? guru() : ic({ ki: 'kaku', ok: 'check', ng: 'kiken', mada: 'tokei' }[j.k]), el('span', { text: j.t })), c.irai && c.irai.name ? el('small', { text: seiOf(c.irai.name) + 'さんから頼まれた名刺' }) : null, tomo ? el('small', { text: '同じ方の名刺' + tomo + '枚をまとめています' }) : null), ic('migi'));
    })));
    const k = koinuma(), saki = nl.find(susumeru);
    hako.append(el('div', { class: 'shitab' }, saki ? btn('確認して登録する', () => iku(michi('mikan', saki.uid)), { class: 'shu', ic: 'check' }) : null, btn('続けて撮る', toruHe, { class: saki ? 'usui' : 'shu', ic: 'kamera' }), btn('続きをパソコンで確認する', pcDe, { class: 'usui', ic: 'pc' }), k && k.m !== watashiM() ? btn(seiOf(k.n) + 'さんに確認を頼む', () => iraiSuru(narabuL()), { class: 'usui', ic: 'okuru' }) : null));
    hako.append(el('p', { class: 'bangou' }, KUMO.ng && nokoriAru() ? ['この端末に控えています。', el('br'), '電波が戻ると、WorksBoardの［名刺］にも並びます。'] : ['WorksBoardの［名刺］にも、同じ名刺が並びます。', el('br'), '最後に手を入れてから30日で消えます。']));
    hako.scrollTop = y;
  };
  const yame = kiku((x) => { if (x === 'tori' || x === 'kumo') egaku(); }); egaku();
  torikomiSync().catch(() => {}); const t = setInterval(() => { if (!document.hidden && !e.inert) torikomiSync().catch(() => {}); }, 30000);
  return { e, owari: () => { yame(); clearInterval(t); } };
}
async function pcDe() {
  if (yomiChuu()) { toast('読み取りが終わってから押してください'); return; }
  if (cards.some((c) => c.hagure || sawaranai(c))) { toast('先に確かめる名刺があります。その名刺を開いて、確かめてから押してください', { ms: 4500 }); return; }
  toast('WorksBoardへ送っています', { ms: 20000 }); const n = await toriZenbuOkuru();
  if (n) { toast(n + '枚を送れませんでした。電波のよい所で、もう一度お試しください。', { ng: 1 }); return; }
  toastKesu();
  mado('続きをパソコンで', el('div', { class: 'bun' }, el('p', { text: 'パソコンでWorksBoardの［名刺］を開くと、この' + narabuL().length + '枚が並んでいます。続きから確認して、kintoneに登録できます。' }), el('p', { class: 'usuji', text: 'パソコンで登録した名刺は、このスマホからも外れます。' })), { shita: [btn('閉じる', () => modoru(), { class: 'shu' })] });
}
const koinuma = () => meibo().find((h) => /肥沼/.test(h.n)) || null;
async function iraiSuru(list) {
  const k = koinuma(), me = kumoMe(), kz = (l) => l.filter((c) => !c.mergedUid).length; list = list.filter((c) => cards.includes(c)); if (!k || !list.length) return false; const na = seiOf(k.n);
  list = list.concat(cards.filter((x) => x.mergedUid && !list.includes(x) && list.some((c) => c.uid === x.mergedUid)));
  if (list.some((c) => ['reading', 'splitting'].includes(c.status) || yomuBeki(c))) { toast('読み取りが終わってから頼んでください'); return false; }
  if (list.some((c) => c.tochuu || c.hagure || TOROKU.has(c.uid))) { toast('先に確かめる名刺があります。その名刺を開いて、確かめてから頼んでください', { ms: 4500 }); return false; }
  if (list.some((c) => c.multi)) { toast('並べて撮った写真は、1枚ずつに分けてから頼んでください'); return false; }
  const hoka = list.filter((c) => c.owner && c.owner !== me); list = list.filter((c) => !hoka.includes(c));
  if (!list.length) { toast('ほかの人から頼まれた名刺は、ここで確認して登録してください', { ms: 4500 }); return false; }
  if (!await tazuneru(na + 'さんに確認を頼む', ['名刺' + kz(list) + '枚の確認と、kintoneへの登録を頼みます。', na + 'さんのWorksBoardの［名刺］に並び、タスクが届きます（Chatworkには知らせません）。', '名刺を受け取った人は、あなたのまま登録されます。', hoka.length ? 'ほかの人から頼まれた名刺' + kz(hoka) + '枚は、この一覧に残ります。' : ''].filter(Boolean), '頼む')) return false;
  toast('頼んでいます', { ms: 60000 }); const watashi = jibunNa() || me, okutta = []; let wake = null;
  try {
    await toriHozon();
    await KY.jun(async () => {
      await kippu();
      for (const c of list) {
        if (!cards.includes(c) || isogashi(c)) continue; recsIru(c, uketaHito());
        try { if (await KY.tanomu(c, k.m, { from: me, name: watashi, at: Date.now() }) === 'ok') { okutta.push(c); await tanomiHe(c); } } catch (e) { wake = e; if (e.code !== 'hoka') break; }
      }
    });
  } catch (e) { wake = e; }
  toriKawatta(); torikomiSync().catch(() => {  });
  const n = kz(okutta), nokori = kz(list.filter((c) => cards.includes(c)));
  if (!n) { toast('頼めませんでした。' + (wake ? ngBun(wake) : 'ほかの端末で登録か削除が済んでいないかを、一覧で確かめてください'), { ng: 1, ms: 4500 }); return false; }
  let task = false;
  try { const r = await wbFn('quickAdd', { add: '名刺の確認と登録（' + watashi + 'さんから ' + n + '枚）', to: k.m, cw: '0', memo: 'WorksBoardの［名刺］を開くと、' + watashi + 'さんから頼まれた名刺が並んでいます。確認して、kintoneに登録してください。' }); task = !!r && r.kekka === 'touroku'; } catch (e) { console.warn('タスクを作れませんでした', e); }
  toast(n + '枚の確認を' + na + 'さんに頼みました' + (task ? '（タスクも作りました）' : '（タスクは作れなかったので、ひとこと伝えてください）') + (nokori ? '。' + nokori + '枚は頼めなかったので、一覧に残しています' : ''), { ms: nokori ? 6000 : 4500 });
  return true;
}
const maruE = (yomi, list, ima, on) => el('div', { class: 'maru', role: 'radiogroup', 'aria-label': yomi }, list.map((x) => el('button', { type: 'button', role: 'radio', class: 'mar', 'aria-checked': String(x.k === ima), onclick: () => on(x.k) }, el('i', { class: 'mari' }), el('span', {}, el('b', { text: x.na }), x.s ? el('small', { text: x.s }) : null))));
const swE = (na, s, on, f, e) => el('button', { type: 'button', role: 'switch', class: 'sg swr', 'aria-checked': String(!!on), onclick: () => f(!on) }, e ? ic(e) : null, el('span', {}, el('b', { text: na }), s ? el('small', { text: s }) : null), el('i', { class: 'sw' }));
const kimeE = (i, dai, bun, naka, iru) => el('div', { class: 'waku kime' + (iru ? ' iru' : '') }, el('div', { class: 'kimeh' }, ic(i), el('span', {}, el('b', { text: dai }), bun ? el('small', { text: bun }) : null)), naka);
function chigaiL(ds) { const m = new Map(); for (const d of ds) { const k = [d.lab, d.a, d.b].join('\n'), x = m.get(k) || { lab: d.lab, a: d.a, b: d.b, app: [] }, a = String(d.app || '').replace(/（.*$/, ''); if (a && !x.app.includes(a)) x.app.push(a); m.set(k, x); } return [...m.values()]; }
const suji = (v) => String(v || '').replace(/\D/g, '');
const matsu = (ms) => new Promise((ok) => setTimeout(ok, ms));
const TOROKU = new Set();
const SUMI_BUN = 'この名刺は、ほかの端末で登録か削除が済んでいます';
async function terasuIma(c) { for (let i = 0; c.ktBusy && i < 300; i++) await matsu(150); await terasu(c, true); if (c.ktErr) throw new Shippai('tsunagaranai', 'kintoneに同じ方がいるかを確かめられなかったため、登録は始めていません。' + c.ktErr); }
async function torokuSuru(c) {
  await kippu(); const mite = mieruOf(c), ban = gyoBan(c), mh = ktStrong(c, 'meishi'), o = torokuKata(c, mh), shashin = await tourokuShaOf(c, mh);
  if (navigator.onLine === false) throw new Shippai('tsunagaranai', TSUNAGARANAI);
  if (!cards.includes(c)) throw new Shippai('hoka', SUMI_BUN);
  c.ktAt = 0;
  const tan = kumoUid(); c.tochuu = { at: Date.now(), tan }; await toriHozon();
  try {
    const t = await tourokuTanomu(yomuFn, c, { ...o, shashin }, ban, tan), l = t.hoka ? okurazu(c) : []; if (!['chuu', 'fumei'].includes(t.k)) delete c.tochuu;
    return { ...t, mh, o, nokori: mieruOf(c) !== mite ? '登録しているあいだに直した所は、入っていません。kintoneで直してください。' : l.length ? nokoriBun([{ na: c.final.name, l }], 'この端末') + '。' : '' };
  } catch (e) { delete c.tochuu; throw e; } finally { toriHozon(); }
}
const kokyakuTashikame = (r) => { const k = (r && r.kokyaku) || {}; return k.err || k.fumei ? '。顧客管理に入ったかは、kintoneで確かめてください' : ''; };
const tochuuSumasu = (c) => c._miru || (c._miru = (async () => {
  const t = await tourokuTanomu(yomuFn, c, null, null, (c.tochuu || {}).tan), na = (c.final || {}).name; if (!c.tochuu || !cards.includes(c)) return;
  if (t.k === 'chuu') throw new Shippai('chuu', 'まだ登録しているところです。1分ほど待って、もう一度確かめてください。同じ名刺が、二重に登録されることはありません。');
  if (t.k === 'fumei') throw new Shippai('tsunagaranai', TSUNAGARANAI);
  delete c.tochuu;
  if (t.k === 'ok') { const l = t.hoka ? okurazu(c) : [], b = kokyakuTashikame(t.r) + (l.length ? '。' + nokoriBun([{ na: '', l }], 'この端末') : ''); toriOwari(c, 'touroku'); dokiAto().catch(() => {}); toast((na ? na + 'さん' : '名刺') + 'は、登録できていました' + b, { ms: b ? 12000 : 4000 }); return; }
  if (t.k === 'mada') { toriKawatta(); toast('まだ登録されていませんでした。もう一度、登録へ進んでください', { ms: 4500 }); return; }
  if (t.k === 'sakujo') KY.sunda(c, 'sakujo').catch(() => {}); const h = await sotoHe(c, t.k, true); toriKawatta();
  if (h !== 'hagure') toast(h === 'sakujo' ? 'この名刺は、ほかの端末で削除されていました。登録はしていません' : 'この名刺は、WorksBoardの一覧から外れていました。登録したかは、kintoneで確かめてください', { ms: 6000 });
})().finally(() => { delete c._miru; }));
function tsugiC(c) { const l = narabuL().reverse(), i = l.indexOf(c), m = l.slice(i + 1).concat(l.slice(0, Math.max(0, i))); return m.find(susumeru) || m[0] || null; }
function kaishaErabi(c) {
  let ban = 0, t = 0, p = null; const l = el('div', { class: 'eralist kaishal' }), inp = el('input', { type: 'search', 'aria-label': '顧客管理の会社を探す', placeholder: '会社名の一部', autocomplete: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'search' });
  inp.value = c.kyakuQ !== undefined ? c.kyakuQ : (c.final.company || '');
  const sagasu_ = async () => {
    const q = inp.value.trim(), b = ++ban; c.kyakuQ = q; if (!q) { l.replaceChildren(el('p', { class: 'usuji mannaka', text: '会社名の一部を入れてください' })); return; }
    l.replaceChildren(el('div', { class: 'kkbusy mannaka' }, guru()));
    try {
      const r = await wbFn('meishiKaisha', { q }, 30000); if (b !== ban) return; const k = (r && r.list) || [];
      l.replaceChildren(...(k.length ? k.map((x) => { const aki = (x.waku || []).filter((w) => w.aki).map((w) => MARU[w.n - 1]).join(''); return el('button', { type: 'button', class: 'era', onclick: () => { p.g.kotae = x; modoru(); } }, ic('kaisha'), el('span', {}, el('b', { text: x.company + (x.custNo ? '（' + x.custNo + '）' : '') }), x.address ? el('small', { text: x.address }) : null, el('small', { text: aki ? '担当者の空き：' + aki : '担当者の空きなし' })), ic('migi')); }) : [el('p', { class: 'usuji mannaka', text: '見つかりませんでした。言葉を短くして探すか、下の［新しく作る］を押してください。' })]));
    } catch (e) { if (b === ban) l.replaceChildren(el('div', { class: 'shirase ng' }, ic('kiken'), el('span', { text: ngBun(e) }), btn('もう一度', sagasu_, { class: 'chiisai' }))); }
  };
  inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(sagasu_, 450); }); inp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' && !ev.isComposing) { clearTimeout(t); inp.blur(); sagasu_(); } });
  p = mado('顧客管理の会社を選ぶ', [el('label', { class: 'sagasu naka' }, ic('sagasu'), inp), l], { shita: [btn('新しく作る', () => { p.g.kotae = { atarashii: true }; modoru(); }, { class: 'usui', ic: 'tasu' })] });
  sagasu_(); return p;
}
function kakuninG(uid) {
  const c = cards.find((x) => x.uid === uid);
  if (!c) return { e: el('section', {}, obi('登録前の名刺'), el('div', { class: 'suberu nai' }, karaE('check', 'この名刺は、登録か削除が済んでいます', '', btn('登録前の名刺を見る', () => irekaeru(michi('mikan')), { class: 'shu' })))) };
  let men = 'front', kata = '', shaKagi = '', atode = false, telMade = 1, isogu = false, tometa = false, saigo = false;
  const RAN = new Map(), kagiMae = new Map(), B = {};
  const tsugiB = el('button', { type: 'button', class: 'ib', 'aria-label': '次の名刺へ', onclick: () => { const t = tsugiC(c); if (t) irekaeru(michi('mikan', t.uid)); } }, ic('migi'));
  const dai = obi('確認', tsugiB), sha = el('div', { class: 'kksha' }), naka = el('div', { class: 'kknaka' }), shitaE = el('div', { class: 'kkb', hidden: true });
  const hako = el('div', { class: 'suberu nai kkh' }, sha, naka), e = el('section', { class: 'kk' }, dai, hako, shitaE);
  const shaNuri = () => {
    if (!c[men]) men = 'front'; const k = c[men + 'Url'] + '|' + kata; if (k === shaKagi) return; shaKagi = k;
    const im = el('img', { class: 'deta', alt: men === 'front' ? '名刺の表' : '名刺の裏' }), b = el('button', { type: 'button', class: 'kkme' + (kata === 'yomi' ? ' yomu' : ''), 'aria-label': '名刺を大きく見る', onclick: () => ookiku([{ url: c.frontUrl, men: '表', na: '名刺の表' }, c.back ? { url: c.backUrl, men: '裏', na: '名刺の裏' } : null].filter(Boolean), men === 'back' ? 1 : 0) }, im);
    tateNara(im, b).src = c[men + 'Url']; sha.replaceChildren(b);
  };
  const mawasu = async () => { if (isogu || c._shori) return; isogu = c._shori = true; try { await rotateSide(c, men, 90); } catch (x) { console.warn(x); toast('写真を回せませんでした。撮り直してください。', { ng: 1 }); } delete c._shori; isogu = false; toriKawatta(); };
  const motoKirikae = () => {
    const o = c.orig && c.orig[men]; if (!o) return; c.proc = c.proc || {};
    if (c[men + 'Url'] !== o.url) { c.proc[men] = { blob: c[men], url: c[men + 'Url'] }; c[men] = o.blob; c[men + 'Url'] = o.url; } else if (c.proc[men]) { c[men] = c.proc[men].blob; c[men + 'Url'] = c.proc[men].url; delete c.proc[men]; }
    toriKawatta();
  };
  const shaNaosu = async () => {
    if (!c.back) { iku(michi('toru', c.uid, 'front')); return; }
    const k = await erabu('写真を直す', [{ k: 'front', na: '表を撮り直す', ic: 'kamera' }, { k: 'back', na: '裏を撮り直す', ic: 'kamera' }, { k: 'kae', na: '表と裏を入れ替える', ic: 'koushin' }, { k: 'nashi', na: '裏の写真を外す', ic: 'batsu' }]);
    if (!cards.includes(c)) return; if (k === 'front' || k === 'back') { iku(michi('toru', c.uid, k)); return; }
    if (k === 'kae' && c.back) { [c.front, c.back] = [c.back, c.front]; [c.frontUrl, c.backUrl] = [c.backUrl, c.frontUrl]; for (const x of ['orig', 'proc', 'tidy']) if (c[x]) { const f = c[x].front, b = c[x].back; delete c[x].front; delete c[x].back; if (b) c[x].front = b; if (f) c[x].back = f; } }
    else if (k === 'nashi') { c.back = null; c.backUrl = ''; for (const x of ['orig', 'proc', 'tidy']) if (c[x]) delete c[x].back; } else return;
    men = 'front'; toriKawatta();
  };
  const douNuri = () => {
    const o = c.orig && c.orig[men], moto = o && c[men + 'Url'] === o.url;
    nure('dou', B.dou, [men, !!c.back, !!o, !!moto], () => B.dou.replaceChildren(...[
      c.back ? el('div', { class: 'seg', role: 'group', 'aria-label': '表と裏' }, [['front', '表'], ['back', '裏']].map(([k, na]) => el('button', { type: 'button', 'aria-pressed': String(men === k), text: na, onclick: () => { men = k; nuri(); } }))) : null,
      btn('回す', mawasu, { class: 'chiisai' }),
      o && (!moto || (c.proc && c.proc[men])) ? btn(moto ? '整えた写真' : '元の写真', motoKirikae, { class: 'chiisai' }) : null,
      btn('撮り直す', shaNaosu, { class: 'chiisai' }), c.back ? null : btn('裏を撮る', () => iku(michi('toru', c.uid, 'back')), { class: 'chiisai' })].filter(Boolean)));
  };
  const utteru = (b) => { const a = document.activeElement; return !!a && b.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName); };
  function nure(na, b, kagi, f) { const k = JSON.stringify([c._han || 0, kagi]); if (kagiMae.get(na) === k) return; if (utteru(b)) { atode = true; return; } kagiMae.set(na, k); f(); }
  naka.addEventListener('input', (ev) => { UCHI.c = c; UCHI.t = Date.now(); if (!ev.isComposing) UCHI.henkan = false; });
  naka.addEventListener('compositionstart', () => { UCHI.c = c; UCHI.henkan = true; }); naka.addEventListener('compositionend', () => { UCHI.t = Date.now(); UCHI.henkan = false; });
  naka.addEventListener('focusout', () => { UCHI.henkan = false; });
  naka.addEventListener('focusout', () => setTimeout(() => { if (atode) { atode = false; if (kata === 'form') hakoNuri(); } }, 30));
  const KATA = { tel: ['tel', 'tel'], tel2: ['tel', 'tel'], tel3: ['tel', 'tel'], mobile: ['tel', 'tel'], fax: ['tel', 'tel'], email: ['email', 'email'], url: ['url', 'url'], postal: ['text', 'numeric'] };
  const soroe = (k, v) => (TELS.includes(k) ? toTel(v) : k === 'company_kana' || k === 'name_kana' ? toKata(v) : k === 'name' ? toName(v) : k === 'postal' ? nk(v).replace(/^〒\s*/, '').replace(/[ー‐―−]/g, '-').trim().replace(/^(\d{3})(\d{4})$/, '$1-$2') : String(v || '').trim());
  const NA = { ...LABEL, tel: '電話', url: 'Webサイト' };
  function ranE(o) {
    const [t, m] = KATA[o.kata || o.k] || ['text', null], naga = o.naga, id = 'r_' + (o.id || o.k), inp = el(naga ? 'textarea' : 'input', { id, type: naga ? null : o.type || t, inputmode: m, rows: naga ? 1 : null, autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'next', 'aria-describedby': id + '_h' });
    const hi = el('small', { class: 'kkhi', id: id + '_h' }), okS = el('span', { text: '合っている' }), ok = el('button', { type: 'button', class: 'kkok', hidden: true, onclick: () => { if (o.ok) o.ok(); } }, ic('check'), okS), row = el('div', { class: 'kkr' }, el('label', { for: id, text: o.lab }), ok, inp, hi); let mae_ = '';
    const takasa_ = () => { if (naga) { inp.style.height = 'auto'; inp.style.height = Math.max(32, inp.scrollHeight) + 'px'; } };
    const nao = () => { const j = o.jotai ? o.jotai() : {}; row.classList.toggle('ki', !!j.ki); row.classList.toggle('ng', !!j.ng); ok.hidden = !j.ki; okS.textContent = inp.value ? '合っている' : '空のままでよい'; const b = j.ng || j.hi || ''; if (hi.textContent !== b) hi.textContent = b; hi.classList.toggle('itsumo', !!j.itsumo); inp.setAttribute('aria-invalid', String(!!j.ng)); };
    const awase = () => {
      const v = o.val(), a = document.activeElement === inp;
      if (inp.value !== v && (!a || (!utteima() && inp.value.trim() !== v))) { let i = null; try { i = a ? inp.selectionStart : null; } catch (_) {  } inp.value = v; if (i !== null) try { inp.setSelectionRange(Math.min(i, v.length), Math.min(i, v.length)); } catch (_) {  } }
      mae_ = inp.value; takasa_(); nao();
    };
    inp.addEventListener('input', () => {
      if (TELS.includes(o.k) && telKetaMax(inp.value) > 11 && telKetaMax(inp.value) > telKetaMax(mae_)) { inp.value = mae_; toast('電話・FAXの番号は11桁までです'); return; }
      mae_ = inp.value; o.on(inp.value.trim()); takasa_(); nao();
    });
    inp.addEventListener('blur', () => { if (o.sumi) o.sumi(); const v = o.val(); if (inp.value !== v) inp.value = v; mae_ = inp.value; takasa_(); nao(); });
    inp.addEventListener('keydown', (ev) => { if (ev.key !== 'Enter' || ev.isComposing) return; ev.preventDefault(); const l = [...naka.querySelectorAll('.kkr:not([hidden]) input:not([type=date]),.kkr:not([hidden]) textarea')], n = l[l.indexOf(inp) + 1]; if (n) n.focus(); else inp.blur(); });
    return { row, inp, nao, awase };
  }
  const naosu = () => { if (c.status === 'done') c.status = 'read'; };
  function meishiRan(k) {
    const r = ranE({
      k, lab: NA[k], naga: k === 'address', val: () => c.final[k] || '',
      on: (v) => { c.final[k] = v; naosu(); toriKaku(); if (k === 'tel' || k === 'mobile') ['tel', 'mobile'].forEach((x) => { const y = RAN.get(x); if (y && x !== k) y.nao(); }); barNuri(); },
      sumi: () => { const v = soroe(k, c.final[k]); if (v !== c.final[k]) c.final[k] = v; toriKawatta(); terasu(c); if (k === 'company' && !c.kokyaku && !c.kokyakuNew) kyakuAuto(c).then(() => tagAuto(c)); },
      ok: () => { c.low = c.low.filter((x) => x !== k); toriKawatta(); },
      jotai: () => {
        const er = errsOf(c), g = er.find((x) => x.k === k) || (k === 'mobile' && er.find((x) => x.k === 'tel' && !x.fmt)), ki = !c.kiiroZumi && kiiroNokori(c).includes(k), v = c.final[k] || '';
        const ym = TELS.includes(k) || ki ? yomenaiBun(c, k, v) : '';
        return { ki: ki && !g, ng: g ? ym || g.e : '', hi: ym || (ki && !v ? '名刺に書いてあれば入れてください。' : ki ? '読み取りがあいまいです。名刺と見くらべてください。' : FIELD_HINT[k] || ''), itsumo: !!ym || ki };
      },
    });
    RAN.set(k, r); return r.row;
  }
  const telDasu = () => { const n = Math.max(telMade, c.final.tel3 ? 3 : c.final.tel2 ? 2 : 1); [['tel2', 2], ['tel3', 3]].forEach(([k, i]) => { RAN.get(k).row.hidden = i > n; }); B.telTasu.hidden = n >= 3; };
  const ranNuri = () => { for (const r of RAN.values()) r.awase(); telDasu(); };
  const dupNuri = () => {
    const H = ktHits(c), kou = ktRel(c, 'koukei')[0]; if (kou && c.koukeiOn !== false && !c.prev) c.prev = kou.fields.name || '';
    const au = sameAs(c), onaji = au && !TOROKU.has(au.o.uid) && !au.o.tochuu && !au.o.hagure ? au.o : null, tomo = cards.filter((o) => o.mergedUid === c.uid), ds = chigaiL(koshinDiffs(c));
    nure('dup', B.dup, [c.ktHits, c.ktBusy, c.ktErr, c.ktNai, c.idouKind, c.koukeiOn, c.koshinAll, ds, onaji && [onaji.uid, au.kind, onaji.final.name, c.prev], tomo.map((o) => o.uid)], () => {
      const l = [], idou = ktRel(c, 'idou')[0], tsuyoi = H.filter((h) => h.strong && !h.rel), m = tsuyoi.find((h) => h.kind === 'meishi'), k = tsuyoi.find((h) => h.kind === 'kokyaku'), yowai = H.filter((h) => !h.strong && !h.rel);
      if (c.ktBusy && !H.length) l.push(el('div', { class: 'kkbusy' }, guru(), el('span', { text: 'kintoneに同じ方がいるかを確かめています' })));
      if (c.ktErr && !c.ktBusy) l.push(el('div', { class: 'shirase ki' }, ic('kiken'), el('span', { text: 'kintoneに同じ方がいるかを、まだ確かめられていません。' }), btn('確かめる', () => terasu(c, true), { class: 'chiisai' })));
      for (const x of c.ktNai || []) l.push(el('div', { class: 'shirase ng' }, ic('kiken'), el('span', { text: x })));
      if (idou) l.push(kimeE('hito', '同じお名前の方が、別の会社で登録されています', [idou.fields.company, idou.fields.name + 'さん'].filter(Boolean).join('　'), maruE('転職・兼務・別の方', [
        { k: 'tenshoku', na: '転職した方', s: '前の会社の記録から、この名刺と同じ番号を外します。前の会社の記録は、メモを付けて残します。' }, { k: 'kenmu', na: '兼務している方', s: '前の会社の記録も、番号も、そのまま残します。' }, { k: 'betsu', na: '別の方（同姓同名）', s: 'この名刺だけを新しく登録します。' },
      ], c.idouKind || '', (x) => { c.idouKind = x; toriKawatta(); }), !c.idouKind));
      if (kou) l.push(kimeE('hito', '携帯の番号が、同じ会社の' + kou.fields.name + 'さんと同じです', '携帯を引き継いだ後任の方のようです。', swE(kou.fields.name + 'さんの記録から携帯を外して、この方に移す', c.koukeiOn !== false ? '前任：' + kou.fields.name + 'さん、と残します。' : '携帯は、' + kou.fields.name + 'さんの記録にも残ります。', c.koukeiOn !== false, (x) => { c.koukeiOn = x; if (!x && c.prev === kou.fields.name) c.prev = ''; toriKawatta(); })));
      if (m) l.push(kimeE('check', 'kintoneに登録済みの方です', (m.recs ? '今までに' + m.recs + '回、名刺を受け取っています。' : '') + '受け取った記録を1行足し、空いている欄を埋めます。' + (m.shaNashi ? 'まだ無い名刺の写真も入れます。' : ''), D.card.has(String(m.id)) ? el('a', { class: 'motto', href: michi('m', String(m.id)) }, '登録済みの名刺を見る', ic('migi')) : null));
      else if (k) l.push(kimeE('check', '顧客管理に登録済みの方です', k.app + 'に登録されています。kintoneの名刺には、新しく登録します。'));
      if (ds.length) l.push(kimeE('koushin', 'kintoneの内容と違う欄が' + ds.length + 'か所あります', '新しい名刺の内容に更新しますか。', [
        el('div', { class: 'chigai' }, ds.map((d) => el('div', {}, el('small', { text: d.lab + (d.app.length ? '（' + d.app.join('・') + '）' : '') }), el('span', {}, el('s', { text: d.a }), el('b', { text: d.b }))))),
        maruE('更新するか', [{ k: true, na: 'この名刺の内容に更新する', s: '会社名・住所などの会社の情報は、顧客管理では変わりません。' }, { k: false, na: '今の内容のままにする', s: '空いている欄だけを埋めます。' }], c.koshinAll, (x) => { c.koshinAll = x; toriKawatta(); }),
      ], c.koshinAll === undefined));
      if (!m && yowai.length) l.push(el('div', { class: 'shirase' }, ic('hito'), el('span', { text: '同じ氏名の方が登録されています（別の方の場合があります）：' + [...new Set(yowai.map((h) => [h.fields.company, h.fields.name + 'さん'].filter(Boolean).join(' ')))].slice(0, 3).join('、') })));
      if (onaji && au.kind === 'same') l.push(kimeE('mei', '登録前の名刺に、同じ方の名刺がもう1枚あります', 'メールか携帯の番号が同じです。1枚にまとめると、この名刺の中身と写真を登録し、もう1枚は受け取った記録だけを足します。', el('div', { class: 'narabu futa' }, btn('もう1枚を見る', () => irekaeru(michi('mikan', onaji.uid)), { class: 'usui' }), btn('1枚にまとめる', () => matomeSuru(onaji), { class: 'shu' }))));
      if (onaji && au.kind === 'handover') l.push(kimeE('hito', '携帯の番号が、登録前の' + onaji.final.name + 'さんの名刺と同じです', '担当が替わったのかもしれません。', swE('前任：' + onaji.final.name + 'さん、と残す', '氏名が違うので、別の方として登録します。', c.prev === onaji.final.name, (x) => { c.prev = x ? onaji.final.name : ''; toriKawatta(); })));
      if (tomo.length) l.push(el('div', { class: 'shirase' }, ic('mei'), el('span', { text: '同じ方の名刺' + tomo.length + '枚を、この1枚にまとめています。' }), btn('取り消す', () => { for (const o of tomo) if (o.mergedUid === c.uid) hodoku(o, c); toriKawatta(); toast('まとめるのを取り消しました'); }, { class: 'chiisai' })));
      B.dup.replaceChildren(...l);
    });
  };
  const matomeSuru = (o) => { if (!cards.includes(o) || !cards.includes(c) || isogashi(o)) { toast('もう1枚の名刺の作業が終わってから、もう一度押してください'); return; } matomeru(o, c, cards.indexOf(o) + 1); o.status = 'done'; o.fixed = KEYS.filter((x) => isFix(o, x)); toriKawatta(); toast('同じ方の名刺を、この1枚にまとめました'); };
  const chipE = (na, on, f) => el('button', { type: 'button', class: 'chip', 'aria-pressed': String(on), text: na, onclick: f });
  const tagNuri = () => {
    const t = (c.tags || [])[0], sl = SHURUI[t] || [], mh = ktStrong(c, 'meishi'); if (sl.length && c.shurui === undefined) c.shurui = (mh && mh.shurui) || ''; if (c.shurui && !sl.includes(c.shurui)) c.shurui = '';
    nure('tag', B.tag, [t, c.shurui, c.tagWhy], () => B.tag.replaceChildren(...[
      el('h2', {}, 'タグ', t ? null : el('small', { class: 'iru', text: '1つ選んでください' })),
      el('div', { class: 'kkt' }, TAGS.map((k) => chipE(k, t === k, () => { if (t === k) return; c.tags = [k]; c.tagWhy = ''; c.shurui = undefined; naosu(); toriKawatta(); if (k === '顧客' && !c.kokyaku && !c.kokyakuNew) kyakuAuto(c); }))),
      t && c.tagWhy ? el('p', { class: 'wake', text: c.tagWhy }) : null,
      sl.length ? el('h3', {}, t + 'の種類', el('small', { text: '選べるときだけ' })) : null, sl.length ? el('div', { class: 'kkt' }, sl.map((k) => chipE(k, c.shurui === k, () => { c.shurui = c.shurui === k ? '' : k; toriKawatta(); }))) : null].filter(Boolean)));
  };
  const kaishaErabu = async () => { const x = await kaishaErabi(c); if (!x) return; if (x.atarashii) atarashiiKaisha(); else { c.kokyaku = x; c.kokyakuWhy = ''; c.kokyakuNew = null; } c.denwaSel = undefined; naosu(); toriKawatta(); };
  const atarashiiKaisha = () => {
    const f = c.final, ts = telsOf(f), d = suji(c.aiDaihyo), r0 = (c.recs || [])[0] || {}; c.kokyaku = null; c.kokyakuWhy = ''; c.kokyakuNoAuto = true;
    c.kokyakuNew = { company: f.company || '', company_kana: f.company_kana || '', postal: f.postal || '', address: f.address || '', tel: (d && ts.find((x) => suji(x) === d)) || (ts.length === 1 ? ts[0] : ''), fax: f.fax || '', shokai: r0.date || kyou() };
  };
  const daihyoE = (bun, ima, f) => [el('h3', { text: '会社の代表番号' }), el('p', { class: 'wake2', text: bun }), el('div', { class: 'waku' }, maruE('会社の代表番号', [...telsOf(c.final).map((x) => ({ k: x, na: x })), { k: '', na: '代表番号は無い・分からない' }], ima, f))];
  const tantouTel = (daihyo) => { const ts = telsOf(c.final); return ts.length ? [el('h3', { text: '担当者の電話番号' }), el('div', { class: 'waku ss' }, ts.map((x) => { const onaji = suji(x) === suji(daihyo), on = c.denwaSel && c.denwaSel[x] !== undefined ? c.denwaSel[x] : !onaji; return swE(x, (on ? 'この方の電話番号として入れます' : 'この方の電話番号には入れません') + (onaji ? '（会社の代表番号と同じ番号）' : ''), on, (v) => { c.denwaSel = { ...(c.denwaSel || {}), [x]: v }; toriKawatta(); }); }))] : []; };
  const DERU_K = 'メールがあれば、MailBoardのアドレス帳に名前が出ます。顧客番号のある会社なら、トビラフォンの着信にも名前が出ます（翌朝5時のあと。番号がまだ無い会社は、番号が付いたあと）。';
  const DERU = 'トビラフォンの着信に、この方の名前が出ます（翌朝5時のあと）。メールがあれば、MailBoardのアドレス帳にも出ます。', DERU_NASHI = 'トビラフォンの着信には名前が出ません。メールがあれば、MailBoardのアドレス帳には「名刺」の印付きで出ます。';
  const kyaNuri = () => {
    const t = (c.tags || [])[0], k = c.kokyaku, n = c.kokyakuNew, ts = telsOf(c.final), mh = ktStrong(c, 'meishi');
    if (t && t !== '顧客' && c.biko === undefined && (mh || c.ktAt)) c.biko = (mh && mh.biko) || '';
    nure('kya', B.kya, [t, k, n && [n.tel], c.kokyakuWhy, c.denwaSel, c.daihyo, ts, c.denwa, !!mh, t === '顧客' ? [c.final.company, c.final.address] : ''], () => {
      const l = []; B.new = [];
      if (t === '顧客' && k) {
        const aki = (k.waku || []).filter((w) => w.aki).map((w) => MARU[w.n - 1]).join(''), sp = (v) => String(v || '').replace(/\s/g, ''), kh = ktStrong(c, 'kokyaku'), sudeni = kh && kh.kaisha && String(kh.kaisha.id) === String(k.id);
        const chi = [['会社名', k.company, c.final.company, sp], ['住所', k.address, c.final.address, sp], ['代表番号', k.tel, ts.find((x) => suji(x) === suji(k.tel)) || ts.join('・'), suji]].filter(([, a, b, g]) => a && b && g(a) !== g(b));
        l.push(el('h2', { text: '顧客管理' }), el('div', { class: 'waku' }, el('div', { class: 'kkya' }, ic('kaisha'), el('span', {}, el('b', { text: k.company + (k.custNo ? '（' + k.custNo + '）' : '') }), el('small', { text: sudeni ? 'この会社の担当者' + MARU[(kh.waku || 1) - 1] + 'に登録済みの方です' : aki ? '担当者の空いている欄（' + aki + '）に入ります' : '担当者①〜⑤に空きがないため、顧客管理には入りません' })), btn('選び直す', kaishaErabu, { class: 'chiisai' })),
          c.kokyakuWhy ? el('p', { class: 'wake', text: c.kokyakuWhy }) : null, chi.length ? el('div', { class: 'chigai hiku' }, el('small', { text: '顧客管理と名刺で違う所です。顧客管理の内容は、そのまま残ります。' }), chi.map(([la, a, b]) => el('div', {}, el('small', { text: la }), el('span', {}, el('i', { text: '顧客管理：' + a }), el('i', { text: '名刺：' + b }))))) : null));
        if (!k.tel && ts.length) l.push(...daihyoE('顧客管理のこの会社には、代表番号が入っていません。選ぶと、会社の電話番号に入ります。', daihyoOf(c), (x) => { c.daihyo = x; c.denwaSel = undefined; toriKawatta(); }));
        l.push(...tantouTel(k.tel || daihyoOf(c)));
      } else if (t === '顧客' && n) {
        const N = () => c.kokyakuNew || {}, ire = (key, v) => { if (c.kokyakuNew) c.kokyakuNew[key] = v; };
        const w = el('div', { class: 'waku kkrs' }), r = (key, lab, o) => { const x = ranE({ k: key, id: 'n_' + key, lab, val: () => N()[key] || '', on: (v) => { ire(key, v); toriKaku(); barNuri(); }, sumi: () => { ire(key, soroe(key, N()[key])); toriKawatta(); }, ...(o || {}) }); B.new.push(x); w.append(x.row); };
        r('company', '事業者名', { jotai: () => ({ ng: N().company ? '' : '事業者名を入れてください。' }) }); r('company_kana', 'フリガナ'); r('postal', '郵便番号'); r('address', '住所', { naga: true }); r('fax', 'FAX'); r('shokai', '紹介日（初回面談日）', { type: 'date' });
        l.push(el('h2', { text: '顧客管理に新しく作る会社' }), el('p', { class: 'wake2', text: '名刺から写しました。登録のときに会社を作り、この方を担当者①に入れます。契約形態は「見込み」になります。' }), w);
        if (ts.length) l.push(...daihyoE('会社の番号として入り、担当者の電話番号には入りません。', ts.includes(n.tel) ? n.tel : '', (x) => { ire('tel', x); c.denwaSel = undefined; toriKawatta(); })); l.push(...tantouTel(n.tel));
        l.push(btn('顧客管理の会社から選ぶ', kaishaErabu, { class: 'usui hiroi', ic: 'sagasu' }));
      } else if (t === '顧客') {
        l.push(el('h2', {}, '顧客管理', el('small', { class: 'iru', text: '会社を選んでください' })), el('p', { class: 'wake2', text: '選んだ会社の担当者に入ります。' + DERU_K }), el('div', { class: 'narabu' }, btn('会社を選ぶ', kaishaErabu, { class: 'shu', ic: 'sagasu' }), btn('新しく作る', () => { atarashiiKaisha(); c.denwaSel = undefined; toriKawatta(); }, { class: 'usui', ic: 'tasu' })));
      } else if (t) {
        const d = denOf(c) === true, bi = ranE({ k: 'biko', lab: '備考（例：○○の顧問税理士）', val: () => c.biko || '', on: (v) => { c.biko = v; toriKaku(); }, sumi: toriKawatta, jotai: () => ({ hi: '電話帳に登録すると、着信の名前の後ろに出ます。' }) }); B.new.push(bi);
        l.push(el('h2', { text: '電話帳' }), el('div', { class: 'waku ss' }, swE('電話帳に登録する', d ? DERU : DERU_NASHI, d, (v) => { c.denwa = v; toriKawatta(); })), el('div', { class: 'waku kkrs sukima' }, bi.row));
        if (ts.length) l.push(...daihyoE('選んだ番号は会社の番号として入り、この方の電話番号からは外れます。', daihyoOf(c), (x) => { c.daihyo = x; c.denwaSel = undefined; toriKawatta(); }));
      }
      B.kya.replaceChildren(...l); for (const x of B.new) x.awase();
    });
    for (const x of B.new || []) x.nao();
  };
  const shoNuri = () => {
    const l = Array.isArray(c.referred) ? c.referred : [], on = (c.tags || [])[0] === '紹介元' || l.some(Boolean); B.sho.hidden = !on; if (!on) return;
    const kaeru = (f) => { const a = document.activeElement; if (a && B.sho.contains(a) && a.blur) a.blur(); c.referred = f(c.referred || []); toriKawatta(); };
    nure('sho', B.sho, [l.length], () => {
      B.shoR = l.map((_, i) => ranE({ k: 'sho', id: 'sho_' + i, lab: '紹介先のお客様 ' + (i + 1) + '社目', val: () => (c.referred || [])[i] || '', on: (v) => { if (i < (c.referred || []).length) c.referred[i] = v; toriKaku(); }, sumi: toriKawatta }));
      B.sho.replaceChildren(el('h2', { text: '紹介先のお客様' }), el('p', { class: 'wake2', text: 'この方から紹介を受けたお客様の会社名を、1社ずつ入れます。' }), el('div', { class: 'waku kkrs' }, ...B.shoR.map((r, i) => el('div', { class: 'shor' }, r.row, el('button', { type: 'button', class: 'ib', 'aria-label': (i + 1) + '社目を外す', onclick: () => kaeru((a) => a.filter((_, j) => j !== i)) }, ic('batsu')))),
        l.length < 20 ? el('button', { type: 'button', class: 'motto', onclick: () => { kaeru((a) => a.concat('')); const r = (B.shoR || [])[c.referred.length - 1]; if (r) r.inp.focus(); } }, ic('tasu'), l.length ? 'お客様をもう1社足す' : 'お客様を足す') : ''));
    });
    for (const r of B.shoR || []) r.awase();
  };
  const ukeNuri = () => {
    recsIru(c, uketaHito()); const mb = meibo();
    nure('uke', B.uke, [c.recs, mb.length], () => B.uke.replaceChildren(el('h2', { text: '受け取った日と人' }), el('div', { class: 'waku' }, c.recs.map((r, i) => {
      const R_ = () => c.recs[i] || {}, d = el('input', { type: 'date', 'aria-label': '受け取った日', max: kyou() }), s = el('select', { 'aria-label': '受け取った人' }, r.whoEm ? null : el('option', { value: '' }, '選んでください'), mb.map((h) => el('option', { value: h.m }, h.n)), r.whoEm && !mb.some((h) => h.m === r.whoEm) ? el('option', { value: r.whoEm }, r.who || 'この端末の人') : null);
      d.value = r.date || ''; s.value = r.whoEm || ''; d.addEventListener('change', () => { if (d.value) Object.assign(R_(), { date: d.value, dateSrc: 'hand' }); else d.value = R_().date || ''; toriKawatta(); });
      s.addEventListener('change', () => { const h = mb.find((x) => x.m === s.value); Object.assign(R_(), { whoEm: h ? h.m : '', who: h ? h.n : '', whoSrc: 'hand' }); toriKawatta(); });
      return el('div', { class: 'ukr' + (r.dateSrc === 'ai' ? ' ki' : '') }, d, el('span', { class: 'ukw' }, s, ic('shita')), c.recs.length > 1 ? el('button', { type: 'button', class: 'ib', 'aria-label': 'この行を外す', onclick: () => { c.recs = c.recs.filter((_, j) => j !== i); toriKawatta(); } }, ic('batsu')) : null, r.dateSrc === 'ai' ? el('small', { text: '名刺の書き込みから読んだ日です。' }) : r.fromUid ? el('small', { text: 'まとめた、もう1枚の名刺の記録です。' }) : null);
    }), c.recs.length < 10 ? el('button', { type: 'button', class: 'motto', onclick: () => { const z = c.recs[c.recs.length - 1] || {}; c.recs.push({ who: '', whoEm: '', whoSrc: '', date: z.date || kyou(), dateSrc: 'hand', scene: '', sceneSrc: '' }); toriKawatta(); } }, ic('tasu'), '一緒に受け取った人を足す') : null)));
  };
  const memNuri = () => {
    const h = ktStrong(c, 'meishi'), mh = !!h, nashi = mh && h.shaNashi; nure('mem', B.mem, [mh, nashi], () => { const r = ranE({ k: 'note', lab: 'メモ（名刺の手書きなど）', naga: true, val: () => c.note || '', on: (v) => { c.note = v; c.noteTe = true; toriKaku(); }, sumi: toriKawatta, jotai: () => ({ hi: nashi ? '登録済みの方のため、メモは、今のkintoneの内容のまま残ります。写真はまだ無いので、この写真が入ります。' : mh ? '登録済みの方のため、メモと写真は、今のkintoneの内容のまま残ります。' : '', itsumo: mh }) }); B.memR = r; B.mem.replaceChildren(el('div', { class: 'waku kkrs' }, r.row)); r.awase(); });
    B.memR.awase();
  };
  const hakoNuri = () => { douNuri(); dupNuri(); tagNuri(); kyaNuri(); shoNuri(); ukeNuri(); memNuri(); ranNuri(); barNuri(); };
  const nokori = () => { const er = errsOf(c), ki = c.kiiroZumi ? [] : kiiroNokori(c).filter((k) => !er.some((x) => x.k === k)), st = stopOf(c); return { er, ki, st }; };
  const barNuri = () => {
    const { er, ki, st } = nokori(), n = er.length + (st ? 1 : 0), b = n ? '直す所・選ぶ所があと' + n + 'か所あります' : ki.length ? '黄色の欄が' + ki.length + 'か所あります。名刺と見くらべてください' : '';
    if (B.barS.textContent !== b) B.barS.textContent = b; B.barS.hidden = !b; B.barS.className = 'kkn' + (n ? ' ng' : ' ki');
  };
  const terasuHako = (b) => { b.scrollIntoView({ block: 'center', behavior: 'smooth' }); b.classList.remove('hikaru'); void b.offsetWidth; b.classList.add('hikaru'); };
  const tobu = () => {
    const { er, ki, st } = nokori(), k = er.length ? er[0].k : '';
    if (k) { const r = RAN.get(k); terasuHako(r.row); setTimeout(() => r.inp.focus({ preventScroll: true }), 260); return; }
    if (st) { terasuHako(/タグ/.test(st) ? B.tag : /顧客管理/.test(st) ? B.kya : B.dup.querySelector('.iru') || B.dup); return; }
    if (ki.length) terasuHako(RAN.get(ki[0]).row);
  };
  const susumu = async () => {
    if (isogu) return; if (kata !== 'form' || !cards.includes(c)) { nuri(); return; } if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); UCHI.t = 0; UCHI.henkan = false;
    for (const k of KEYS) c.final[k] = soroe(k, c.final[k]); ranNuri(); barNuri();
    const tomeru = () => { const { er, st } = nokori(); if (!er.length && !st) return false; toast(er.length ? er[0].e : st, { ng: 1, ms: 3500 }); tometa = true; tobu(); return true; };
    if (tomeru()) return;
    isogu = true; B.barB.disabled = true; B.barB.replaceChildren(guru(), el('span', { text: 'kintoneを確かめています' }));
    try {
      const h = await hokaMiru(c) || (c.mergedUid ? 'matome' : ''), bun = { touroku: 'この名刺は、ほかの端末で登録が済んでいました', sakujo: 'この名刺は、ほかの端末で削除されていました', hoka: 'この名刺は、ほかの人に確認を頼んであります', nai: 'この名刺は、WorksBoardの一覧から外れていました。登録したかは、kintoneで確かめてください', kae: 'ほかの端末で直した内容に替わりました。もう一度、確かめてください', mada: 'ほかの端末で直した内容を読めませんでした。電波のよい所で、もう一度押してください', matome: 'この名刺は、ほかの端末で、同じ方のもう1枚の名刺にまとめられています' }[h];
      if (h) { const nk = nokoriDasu(); if (bun) toast([bun, nk].filter(Boolean).join('。'), { ng: h === 'mada' ? 1 : 0, ms: nk ? 12000 : 5000 }); return; }
      await terasuIma(c);
    } catch (x) { if (x.code === 'login') loginGamen(LOGIN_BUN); else toast(ngBun(x), { ng: 1, ms: 5000 }); return; }
    finally { isogu = false; B.barB.disabled = false; B.barB.replaceChildren(el('span', { text: '確認して登録へ' })); }
    if (!susumeru(c) || !cards.includes(c) || !e.isConnected || e.inert || tomeru()) return;
    saigo = true; saigoMado(c, e, () => { saigo = false; nuri(); });
  };
  const kesu = async () => { if (!await tazuneru('この名刺を消す', ['写真と、読み取った内容を消します。消したあとは元に戻せません。', c.hagure || c.tochuu ? 'kintoneに登録済みの名刺があれば、そのまま残ります。' : 'kintoneには、まだ登録していない名刺です。'], '消す', { aka: 1 })) return; if (!cards.includes(c) || TOROKU.has(c.uid)) { nuri(); return; } toriOwari(c, 'sakujo'); toast('名刺を消しました'); if (e.isConnected) modoru(); };
  const kesuB = () => btn('この名刺を消す', kesu, { class: 'akaji', ic: 'gomi' });
  const teDe = () => { yomuYameru(c); delete c.koko; delete c.multi; if (!c.ai) yomiIreru(c, { fields: {}, low: [] }, uketaHito()); c.status = 'read'; c.error = ''; tagAuto(c); toriKawatta(); };
  const yomuM = () => { c.koko = true; c.status = 'waiting'; c.error = ''; toriKawatta(); yomuSusumu(true); };
  const GAMENB = {
    yomi: () => { B.yomi = el('p', {}); naka.append(el('div', { class: 'kkmachi' }, guru(), el('b', { text: c.multi ? '名刺を1枚ずつに分けています' : '名刺を読み取っています' }), B.yomi), el('div', { class: 'shitab' }, c.multi ? null : btn('待たずに、手で入力する', teDe, { class: 'usui', ic: 'kaku' }), btn('ほかの名刺を撮る', toruHe, { class: 'usui', ic: 'kamera' }), kesuB())); },
    mada: () => naka.append(el('div', { class: 'kkmachi' }, ic('tokei'), el('b', { text: 'まだ読み取っていない名刺です' }), el('p', { text: 'ほかの端末で撮った名刺です。' })), el('div', { class: 'shitab' }, btn('読み取る', yomuM, { class: 'shu', ic: 'mei' }), c.multi ? null : btn('手で入力する', teDe, { class: 'usui', ic: 'kaku' }), kesuB())),
    dame: () => naka.append(el('div', { class: 'shirase ng' }, ic('kiken'), el('span', { text: c.error || '名刺を読み取れませんでした。' })), el('div', { class: 'shitab' }, btn('もう一度読み取る', yomuM, { class: 'shu', ic: 'koushin' }), btn('撮り直す', () => iku(michi('toru', c.uid, 'front')), { class: 'usui', ic: 'kamera' }), c.multi ? btn('1枚の名刺として読み取る', () => { delete c.multi; yomuM(); }, { class: 'usui', ic: 'mei' }) : btn('手で入力する', teDe, { class: 'usui', ic: 'kaku' }), kesuB())),
    tourokuchuu: () => naka.append(el('div', { class: 'kkmachi' }, guru(), el('b', { text: 'kintoneに登録しています' }), el('p', { text: '10秒ほどかかります。待っているあいだに、ほかの名刺を撮れます。' })), el('div', { class: 'shitab' }, btn('ほかの名刺を撮る', toruHe, { class: 'usui', ic: 'kamera' }))),
    tochuu: () => {
      const b = el('div', { class: 'kkmachi' }, guru(), el('b', { text: '登録できたかを確かめています' }), el('p', { text: '前に登録したとき、返事を受け取れませんでした。登録が済んでいれば、そのまま終わります。1分ほどかかることがあります。' })); naka.append(b);
      tochuuSumasu(c).catch((x) => { if (b.isConnected) b.replaceChildren(ic('kiken'), el('b', { text: '登録できたかを、まだ確かめられません' }), el('p', { text: ngBun(x) }), btn('もう一度確かめる', () => nuri(true), { class: 'shu' })); });
    },
    hagure: () => {
      B.hag = el('div', { class: 'kkdup' });
      naka.append(el('div', { class: 'shirase ki' }, ic('kiken'), el('span', { text: (c.tanonda ? '確認を頼んだ名刺です。' : '') + 'WorksBoardの［名刺］の一覧から外れていました。ほかの端末で、登録したか消した名刺かもしれません。' })), B.hag, el('p', { class: 'wake2', text: 'まだ登録していない名刺なら［この名刺を続ける］、登録したか消した名刺なら［この名刺を消す］を押してください。' }),
        el('div', { class: 'shitab' }, btn('この名刺を続ける', () => { delete c.hagure; delete c.tanonda; toriKawatta(); }, { class: 'shu', ic: 'check' }), kesuB()));
      hagNuri(); if (c.final) setTimeout(() => terasu(c, true), 0);
    },
    matome: () => {
      const s = cards.find((x) => x.uid === c.mergedUid);
      naka.append(el('div', { class: 'kkmachi' }, ic('mei'), el('b', { text: '同じ方の、もう1枚の名刺にまとめています' }), el('p', { text: 'この名刺の受け取った記録は、もう1枚の名刺に入っています。もう1枚を登録すると、この名刺も済みになります。' })),
        el('div', { class: 'shitab' }, s ? btn('もう1枚を見る', () => irekaeru(michi('mikan', s.uid)), { class: 'shu', ic: 'mei' }) : null, btn('まとめるのを取り消す', () => { hodoku(c, s || null); toriKawatta(); toast('まとめるのを取り消しました'); }, { class: 'usui' }), kesuB()));
    },
    form: () => {
      Object.assign(B, { dou: el('div', { class: 'kkdou' }), dup: el('div', { class: 'kkdup' }), tag: el('section', { class: 'kata' }), kya: el('section', { class: 'kata' }), sho: el('section', { class: 'kata' }), uke: el('section', { class: 'kata' }), mem: el('section', { class: 'kata' }), telTasu: el('button', { type: 'button', class: 'motto', onclick: () => { telMade = Math.min(3, Math.max(telMade, c.final.tel2 ? 2 : 1) + 1); telDasu(); RAN.get('tel' + telMade).inp.focus(); } }, ic('tasu'), '電話を足す') });
      const l = KEYS.map(meishiRan), i = KEYS.indexOf('tel3'); l.splice(i + 1, 0, B.telTasu); const k = koinuma();
      naka.append(B.dou, B.dup, el('div', { class: 'waku kkrs' }, l), B.tag, B.kya, B.sho, B.uke, B.mem, el('div', { class: 'shitab' }, k && k.m !== watashiM() ? btn(seiOf(k.n) + 'さんに確認を頼む', async () => { if (await iraiSuru([c]) && e.isConnected) modoru(); }, { class: 'usui', ic: 'okuru' }) : null, kesuB()));
      setTimeout(() => {
        if (!cards.includes(c) || !c.final) return; if (ktKeyOf(c) !== c.ktKey || c.ktErr) terasu(c);
        if (!(c.tags || []).length && !c._tagMita) { c._tagMita = true; kyakuAuto(c).then(() => tagAuto(c)); }
      }, 0);
    },
    sumi: () => naka.append(el('div', { class: 'kkmachi' }, ic('check'), el('b', { text: 'この名刺は、ここでの作業が済みました' })), el('div', { class: 'shitab' }, btn('閉じる', () => modoru(), { class: 'usui' }))),
  };
  const hagNuri = () => {
    const m = ktStrong(c, 'meishi');
    nure('hag', B.hag, [c.ktHits, c.ktBusy, c.ktErr], () => B.hag.replaceChildren(...[
      c.ktBusy ? el('div', { class: 'kkbusy' }, guru(), el('span', { text: 'kintoneに登録されているかを確かめています' })) : c.ktErr ? el('div', { class: 'shirase ki' }, ic('kiken'), el('span', { text: 'kintoneに登録されているかを、まだ確かめられていません。' }), btn('確かめる', () => terasu(c, true), { class: 'chiisai' }))
        : m ? kimeE('check', 'kintoneの名刺に、この方が登録されています', '今までに' + (m.recs || 0) + '回、名刺を受け取っています。', D.card.has(String(m.id)) ? el('a', { class: 'motto', href: michi('m', String(m.id)) }, '登録済みの名刺を見る', ic('migi')) : null)
          : c.ktKey ? el('div', { class: 'shirase' }, ic('mei'), el('span', { text: 'kintoneの名刺には、この方は見つかりませんでした。' })) : null].filter(Boolean)));
  };
  const kataOf = () => (!cards.includes(c) ? 'sumi' : TOROKU.has(c.uid) ? 'tourokuchuu' : c.tochuu ? 'tochuu' : c.hagure ? 'hagure' : c.mergedUid ? 'matome' : ['reading', 'splitting'].includes(c.status) || (c.status === 'waiting' && c.koko) ? 'yomi' : c.status === 'waiting' ? 'mada' : c.status === 'error' || !c.final ? 'dame' : 'form');
  function nuri(subete) {
    if (saigo && e.inert) return;
    if (tometa) { tometa = false; toastKesu(); }
    if (c.multi && !cards.includes(c) && !e.inert && e.isConnected) { irekaeru(michi('mikan')); return; }
    const k = kataOf(), l = narabuL().reverse(), i = l.indexOf(c); dai.querySelector('h1').textContent = (k === 'form' ? '確認' : '登録前の名刺') + (l.length > 1 && i >= 0 ? '（' + (i + 1) + '/' + l.length + '）' : ''); tsugiB.hidden = l.length < 2 || i < 0;
    if (k !== kata || subete) { const y = kata === k ? hako.scrollTop : 0; kata = k; RAN.clear(); kagiMae.clear(); naka.replaceChildren(); GAMENB[k](); if (k === 'form') hakoNuri(); shitaE.hidden = k !== 'form'; hako.scrollTop = y; }
    else if (k === 'form') hakoNuri(); else if (k === 'hagure') hagNuri();
    if (k === 'yomi' && B.yomi) B.yomi.textContent = c.error || '10秒ほどかかります。待っているあいだに、ほかの名刺を撮れます。';
    shaNuri();
  }
  B.barS = el('button', { type: 'button', class: 'kkn', hidden: true, onclick: tobu }); B.barB = btn('確認して登録へ', susumu, { class: 'shu' }); shitaE.append(B.barS, B.barB);
  const yame = kiku((x) => { if (x === 'tori') nuri(); }); nuri(true);
  const t = setInterval(() => { if (!document.hidden && !e.inert) torikomiSync().catch(() => {  }); }, 30000);
  return { e, owari: () => { yame(); clearInterval(t); if (UCHI.c === c) Object.assign(UCHI, { c: null, t: 0, henkan: false }); if (cards.includes(c)) toriHozon(); } };
}
function saigoMado(c, gamenE, tojita) {
  const tag = c.tags[0], mh = ktStrong(c, 'meishi'), kh = ktStrong(c, 'kokyaku'), ki = c.kiiroZumi ? [] : kiiroNokori(c), f = c.final, kai = c.kokyaku || c.kokyakuNew || {}, idou = ktRel(c, 'idou')[0], kou = ktRel(c, 'koukei')[0], tsugi = tsugiC(c), na = f.name || '名刺', n = el('div', { class: 'sgo' }), sh = el('div', { class: 'narabu' });
  const g = (i, na, bun, s, ng) => el('div', { class: 'sgr' + (ng ? ' ' + (ng === true ? 'ng' : ng) : '') }, ic(i), el('span', {}, el('small', { text: na }), el('b', { text: bun }), s ? el('small', { text: s }) : null));
  const im = el('img', { class: 'deta', alt: '名刺の表' }); im.src = c.frontUrl;
  let owatta = false, p = null; const deteru = () => !!p && p.g.e.isConnected, mite = mieruOf(c), tomo = cards.filter((x) => x.mergedUid === c.uid).length;
  const maeni = () => {
    const sudeni = kh && kh.kaisha && String(kh.kaisha.id) === String(kai.id), aki = (kai.waku || []).some((w) => w.aki);
    n.replaceChildren(...[
      el('div', { class: 'sgm' + (ki.length ? ' ookii' : '') }, im, el('span', {}, el('b', { text: f.name + ' 様' }), el('small', { text: f.company }))),
      ki.length ? el('div', { class: 'sgk' }, el('p', { text: '読み取りがあいまいだった欄です。名刺と同じかを確かめてください。' }), el('dl', {}, ki.map((k) => [el('dt', { text: { url: 'Webサイト' }[k] || LABEL[k] }), el('dd', { text: f[k] || '（空のまま）' })]))) : null,
      el('div', { class: 'waku sgs' }, g('mei', 'kintoneの名刺', mh ? '受け取った記録を1行足します' : '新しく登録します', mh ? '登録済みの方です。' + (c.koshinAll ? '違う欄は、この名刺の内容に更新します' : '空いている欄を埋めます') + (mh.shaNashi ? '。まだ無い写真も入れます' : '') + ((c.note || '').trim() ? '。メモは入りません' : '') : tag + (c.shurui ? '・' + c.shurui : '')),
        tag === '顧客' ? g('kaisha', '顧客管理', c.kokyaku ? c.kokyaku.company : (kai.company || '') + 'を新しく作ります', c.kokyaku ? (sudeni ? '登録済みの方の欄に足します' : aki ? '担当者の空いている欄に入れます' : '担当者の空きがないため、顧客管理には入りません') : 'この方を担当者①に入れます', c.kokyaku && !sudeni && !aki) : g('denwa', '電話帳', denOf(c) ? '登録します' : '登録しません'),
        idou && c.idouKind === 'tenshoku' ? g('hito', '前の会社の記録（' + (idou.fields.company || '') + '）', '転職として、同じ番号を外します') : idou && c.idouKind === 'kenmu' ? g('hito', 'もう1つの会社の記録（' + (idou.fields.company || '') + '）', '兼務として、そのまま残します') : null,
        kou && c.koukeiOn !== false ? g('hito', '前任の' + kou.fields.name + 'さんの記録', '携帯を外して、この方に移します') : null,
        tomo ? g('mei', 'まとめた名刺', '同じ方の名刺' + tomo + '枚も、一緒に済みになります', '受け取った記録だけを足します') : null)].filter(Boolean));
    sh.replaceChildren(btn('戻って直す', () => modoru(), { class: 'usui' }), btn(ki.length ? '合っているので登録' : 'kintoneに登録', suru, { class: 'shu' }));
  };
  const chuu = () => { n.replaceChildren(el('div', { class: 'kkmachi' }, guru(), el('b', { text: 'kintoneに登録しています' }), el('p', { text: '10秒ほどかかります。このままお待ちください。' }))); sh.replaceChildren(); };
  const dameE = (dai, bun, saki) => { n.replaceChildren(el('div', { class: 'kkmachi ng' }, ic('kiken'), el('b', { text: dai }), el('p', { text: bun }))); sh.replaceChildren(...saki); };
  const dame = (x) => dameE('登録できませんでした', ngBun(x), x.code === 'kawatta' ? [btn('戻って確かめる', () => modoru(), { class: 'shu' })] : [btn('戻る', () => modoru(), { class: 'usui' }), btn('もう一度登録する', suru, { class: 'shu' })]);
  const mada = (k, nk) => {
    if (k === 'touroku') { dameE('ほかの端末で、登録が済んでいました', nk ? nk + '。' : '登録前の名刺の一覧から外しました。', [btn('閉じる', () => modoru(), { class: 'shu' })]); return; }
    if (k === 'hoka') { dameE('ほかの人に、確認を頼んである名刺でした', '登録はしていません。', [btn('閉じる', () => modoru(), { class: 'shu' })]); return; }
    if (k === 'mada') { dameE('まだ登録されていませんでした', '電波のよい所で、もう一度登録してください。同じ名刺が、二重に登録されることはありません。', [btn('戻る', () => modoru(), { class: 'usui' }), btn('もう一度登録する', suru, { class: 'shu' })]); return; }
    if (k === 'sakujo') { dameE('ほかの端末で削除された名刺でした', '登録はしていません。', [btn('閉じる', () => modoru(), { class: 'shu' })]); return; }
    if (k === 'nai') { dameE('WorksBoardの一覧から外れていた名刺でした', '登録はしていません。ほかの端末で登録したかを、kintoneで確かめてください。', [btn('閉じる', () => modoru(), { class: 'shu' })]); return; }
    dameE('登録できたかが、まだ分かりません', '返事を受け取れませんでした。［確かめる］を押すと、登録が済んだかを見てから続けます。同じ名刺が、二重に登録されることはありません。', [btn('確かめる', () => modoru(), { class: 'shu' })]);
  };
  const dekita = ({ r, o, nokori }) => {
    const m = r.meishi || {}, k = r.kokyaku, dk = dokiAto().catch(() => {}), ato = r.ato || [];
    n.replaceChildren(el('div', { class: 'kkmachi ok' }, ic('check'), el('b', { text: na + (r.mae ? 'さんは、登録できていました' : 'さんを登録しました') })), el('div', { class: 'waku sgs' }, ...[
      g('mei', 'kintoneの名刺', r.mae && !m.id ? '登録が済んでいます' : m.kind === 'add' ? '受け取った記録を1行足しました' + (m.shaIre ? '（写真も入れました）' : '') : '新しく登録しました', nokori, nokori ? 'nk' : ''),
      k && k.err ? g('kaisha', '顧客管理', k.fumei ? '顧客管理に入ったかが、まだ分かりません' : '顧客管理には、まだ入っていません', k.fumei ? 'kintoneの顧客管理でこの会社を開いて、担当者の欄を確かめてください。' : k.err, true) : k && k.id ? g('kaisha', '顧客管理', (k.kaisha || '') + 'の担当者' + MARU[(k.waku || 1) - 1] + (k.kind === 'sudeni' ? '（登録済みの方の欄）' : ''), k.tsukutta ? '会社を新しく作りました' : '') : null,
      o.denwacho === true ? g('denwa', '電話帳', '電話帳に登録します', 'このあと、見回りの仕組みが自動で入れます') : null,
      ato.length ? g('hito', '前の記録', ato.some((x) => x.err) ? '直せなかった記録があります' : ato.length + '件に、メモを残しました', ato.filter((x) => x.err).map((x) => x.err).join(' '), ato.some((x) => x.err)) : null,
      tomo ? g('mei', 'まとめた名刺', '同じ方の名刺' + tomo + '枚も、済みになりました') : null].filter(Boolean)));
    const miru = btn('この方の名刺を見る', async () => { miru.disabled = true; miru.replaceChildren(guru()); await dk; p.g.kotae = 'miru'; modoru(); }, { class: 'usui' });
    const saki = tsugi && cards.includes(tsugi) && !tsugi.mergedUid; if (!saki) miru.classList.replace('usui', 'shu');
    sh.replaceChildren(...[...(saki ? [m.id ? miru : null, btn('次の名刺へ', () => { p.g.kotae = 'tsugi'; modoru(); }, { class: 'shu' })] : [btn('続けて撮る', () => { p.g.kotae = 'toru'; modoru(); }, { class: 'usui', ic: 'kamera' }), m.id ? miru : btn('閉じる', () => modoru(), { class: 'shu' })])].filter(Boolean));
  };
  let mid = '';
  const onajiKa = () => cards.includes(c) && !c.mergedUid && mieruOf(c) === mite, kaetaka = () => { if (!onajiKa()) throw new Shippai('kawatta', c.mergedUid ? 'ほかの端末で、同じ方のもう1枚の名刺にまとめられていました。戻って、もう一度確かめてください。' : 'ほかの端末で直した内容に替わりました。戻って、もう一度確かめてください。'); };
  const suru = async () => {
    if (TOROKU.has(c.uid)) return; if (!cards.includes(c)) { toast(SUMI_BUN, { ms: 4500 }); modoru(); return; }
    TOROKU.add(c.uid); chuu(); shiraseru('tori');
    try {
      kaetaka();
      if (Date.now() - (c.ktAt || 0) > 15000) { const m0 = (mh || {}).id || ''; await terasuIma(c); if (stopOf(c) || ((ktStrong(c, 'meishi') || {}).id || '') !== m0) throw new Shippai('kawatta', 'kintoneの内容が変わりました。戻って、もう一度確かめてください。'); }
      await Promise.race([KY.jun(() => {  }), matsu(3000)]);
      kaetaka(); c.status = 'done'; c.kiiroZumi = true; c.fixed = KEYS.filter((k) => isFix(c, k)); let t = await torokuSuru(c);
      if (t.k === 'kawatta') {
        TOROKU.delete(c.uid); let h = ''; try { h = await hokaMiru(c); } finally { TOROKU.add(c.uid); }
        if (['touroku', 'sakujo', 'nai', 'hoka'].includes(h)) { owatta = true; const nk = nokoriDasu(); if (deteru()) mada(h, nk); else toast(na + 'さんの名刺は、ほかの端末で済んでいたので、登録していません' + (nk ? '。' + nk : ''), { ms: nk ? 12000 : 6000 }); return; }
        if (h === 'hagure') { if (deteru()) await modoru(); return; } kaetaka(); if (h !== '') throw new Shippai('kawatta', 'ほかの端末で直した内容を読めませんでした。電波のよい所で、もう一度お試しください。'); t = await torokuSuru(c); if (t.k === 'kawatta') throw new Shippai('kawatta', 'ほかの端末で、名刺の内容が替わりました。戻って、もう一度確かめてください。');
      }
      if (t.k === 'ok') { owatta = true; mid = String(((t.r || {}).meishi || {}).id || ''); toriOwari(c, 'touroku'); if (deteru()) dekita(t); else { dokiAto().catch(() => {}); const b = kokyakuTashikame(t.r); toast(na + (t.r.mae ? 'さんは、登録できていました' : 'さんを登録しました') + b + (t.nokori ? '。' + t.nokori : ''), { ms: b || t.nokori ? 12000 : 5000 }); } return; }
      if (t.k === 'sakujo' || t.k === 'nai') { if (t.k === 'sakujo') KY.sunda(c, 'sakujo').catch(() => {}); const h = await sotoHe(c, t.k, true); if (h === 'hagure') { if (deteru()) await modoru(); return; } owatta = true; }
      if (deteru()) mada(t.k); else toast({ sakujo: 'ほかの端末で削除された名刺だったので、登録していません', nai: 'WorksBoardの一覧から外れていた名刺だったので、登録していません', mada: 'まだ登録されていませんでした。もう一度、登録へ進んでください' }[t.k] || na + 'さんを登録できたかが、まだ分かりません。登録前の名刺を開くと、確かめます', { ng: 1, ms: 6000 });
    } catch (x) { console.warn('登録できませんでした', x); if (x && x.code === 'login') { if (deteru()) await modoru(); loginGamen(LOGIN_BUN); return; } if (deteru()) dame(x); else toast('登録が終わっていません。' + ngBun(x), { ng: 1, ms: 6000 }); }
    finally { TOROKU.delete(c.uid); shiraseru('tori'); }
  };
  maeni(); p = mado('kintoneに登録', n, { shita: sh });
  p.then(async (k) => {
    if (tojita) tojita(); if (!owatta) { shiraseru('tori'); return; }
    if (!gamenE.isConnected) return;
    if (k === 'miru' && mid) irekaeru(michi('m', mid)); else if (k === 'tsugi' && cards.includes(tsugi)) irekaeru(michi('mikan', tsugi.uid)); else if (k === 'toru') { const m = R.kasane[R.kasane.length - 2]; if (m && String(m.h || '').startsWith('#/toru')) modoru(); else irekaeru(michi('toru')); } else modoru();
  });
  return p;
}
const HJ = $('hajime');
let hajimatta = false, hjT = 0;
function tabbar() {
  $('tabbar').replaceChildren(...TABS.map(([k, na, i]) => el('button', { type: 'button', 'data-t': k, class: k === 'toru' ? 'toru' : '', 'aria-current': 'false', onclick: () => tabHe(k) }, ic(i), el('span', { text: na }))));
}
function kazuBadge() {
  const b = $('tabbar').querySelector('.toru'), n = torikomiKazu(); if (!b) return;
  const m = b.querySelector('.kz'); if (m) m.remove(); if (n) b.append(el('span', { class: 'kz', text: String(n), 'aria-label': '登録前の名刺' + n + '枚' }));
}
function gamenDasu() {
  if (hajimatta) return; hajimatta = true;
  $('app').hidden = false; tabbar(); kazuBadge(); kiku((x) => { if (x === 'tori') kazuBadge(); });
  const h = location.hash, [na] = path0(h), tab = TABS.some((t) => t[0] === na && na !== 'toru') ? na : 'meishi';
  tabHe(tab, { hajime: true });
  if (na && na !== tab) iku(h);
  HJ.classList.add('kieru'); hjT = setTimeout(() => { HJ.hidden = true; }, 220);
}
const G_LOGO = '<svg viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.540 0 6.710 1.220 9.210 3.600l6.850-6.850C35.900 2.380 30.470 0 24 0 14.620 0 6.510 5.380 2.560 13.220l7.980 6.190C12.430 13.720 17.740 9.500 24 9.500z"/><path fill="#4285F4" d="M46.980 24.550c0-1.570-.15-3.090-.38-4.550H24v9.020h12.940c-.58 2.960-2.260 5.480-4.780 7.180l7.730 6c4.510-4.180 7.090-10.360 7.090-17.650z"/><path fill="#FBBC05" d="M10.530 28.590c-.48-1.450-.76-2.990-.76-4.590s.27-3.140.76-4.590l-7.980-6.190C.92 16.460 0 20.120 0 24c0 3.880.92 7.540 2.560 10.780l7.970-6.190z"/><path fill="#34A853" d="M24 48c6.480 0 11.930-2.130 15.890-5.810l-7.730-6c-2.150 1.450-4.920 2.300-8.160 2.300-6.260 0-11.570-4.220-13.470-9.910l-7.980 6.190C6.510 42.620 14.620 48 24 48z"/></svg>';
function loginGamen(bun) {
  clearTimeout(hjT); HJ.hidden = false; HJ.classList.remove('kieru');
  const g = el('span', { class: 'goo', 'aria-hidden': 'true' }); g.innerHTML = G_LOGO;
  const b = el('button', { type: 'button', class: 'b', onclick: async () => {
    b.disabled = true; try { await login(); setTimeout(() => { b.disabled = false; }, 8000); } catch (e) { b.disabled = false; toast(ngBun(e), { ng: 1 }); }
  } }, g, el('span', { text: '会社のGoogleでログイン' }));
  HJ.replaceChildren(el('img', { src: 'icons/icon-192.png', width: 72, height: 72, alt: '' }), el('b', { text: '名刺' }),
    bun ? el('div', { class: 'shirase ki' }, ic('kiken'), el('span', { text: bun })) : el('p', { text: 'WorksBoardと同じ、会社のGoogleアカウントで使えます。' }),
    APP_NAKA ? el('div', { class: 'shirase ki' }, ic('kiken'), el('span', { text: 'このアプリの中の画面では、Googleのログインができません。右上などのメニューから、' + (IPHONE ? 'Safari' : 'Chrome') + 'で開いてください。' })) : b,
    ...(HOME_KARA && !WB_KARA && !bun ? [el('p', {}, el('small', { text: 'ホーム画面から初めて開いたときだけ、ログインが必要です。' }))] : []));
}
async function logout() {
  let k = ''; try { k = JSON.parse(kippuHikae()).access_token || ''; } catch (_) {  }
  try { sb.auth.stopAutoRefresh(); } catch (_) {  }
  kippuKesu(); if (k) fetch(CFG.sbUrl + '/auth/v1/logout?scope=local', { method: 'POST', keepalive: true, headers: { apikey: CFG.anon, Authorization: 'Bearer ' + k } }).catch(() => {  });
  try { await hikaeKesu(); } catch (_) {  }
  try { await Promise.race([sb.auth.signOut({ scope: 'local' }), matsu(1500)]); } catch (_) {  }
  kippuKesu(); torikomiWasureru(); location.replace(location.pathname);
}
function nobi() {
  const n = $('nobi'), off = !navigator.onLine || (D.jotai === 'ng' && D.ayamari && D.ayamari.code === 'tsunagaranai');
  n.hidden = !(off && D.card.size); n.textContent = 'つながっていません。端末に控えた名刺を出しています';
}
let atoT = 0;
async function urade(ima) {
  if (!hajimatta || (!ima && Date.now() - atoT < 3 * 60000)) return; atoT = Date.now();
  try { await doki(); } catch (e) { if (e && (e.code === 'login' || e.code === 'zaiseki')) { loginGamen(e.code === 'zaiseki' ? ngBun(e) : D.card.size ? LOGIN_BUN : ''); return; } }
  if (!HJ.hidden && D.jotai === '') HJ.hidden = true;
  nobi(); yoteiYomuG(); torikomiSync().then(furuiMiru).catch((e) => console.warn(e));
}
let hitoNao = false;
async function hitoMiru() {
  if (hitoNao) return true; const a = D.me || maeM, m = loginMail(); if (!a || !m || a === m) return false; hitoNao = true;
  clearTimeout(hjT); $('app').hidden = true; HJ.hidden = false; HJ.classList.remove('kieru'); HJ.replaceChildren(el('img', { src: 'icons/icon-192.png', width: 72, height: 72, alt: '' }), guru());
  await Promise.race([hikaeKesu().catch((e) => console.warn(e)), matsu(4000)]); location.reload(); return true;
}
document.addEventListener('visibilitychange', async () => { if (document.visibilityState !== 'visible' || await hitoMiru()) return; urade(); hanMiru(); });
addEventListener('pageshow', (e) => { if (e.persisted) hitoMiru(); });
addEventListener('storage', async (e) => { if ((e.key !== null && e.key !== KIPPU_NA) || await hitoMiru() || loginZumi()) return; atoT = 0; urade(true); });
addEventListener('online', () => { nobi(); atoT = 0; urade(true); }); addEventListener('offline', nobi);
kiku((x) => { if (x === 'jotai' || x === 'data') nobi(); });
let hiIma = kyou(); setInterval(() => { if (kyou() !== hiIma) { hiIma = kyou(); kumitate(); shiraseru('data'); YO.at = 0; urade(true); } }, 60000);
let SWR = null, hanAt = 0, hanOsu = false;
const jibunSw = () => { const c = navigator.serviceWorker.controller; return !!c && c.scriptURL === new URL('sw.js', location.href).href; };
function hanAru(w) {
  if (!w || !jibunSw() || Date.now() - hanAt < 10 * 60000) return; hanAt = Date.now();
  toast('新しい版があります', { b: '新しくする', ms: 15000, on: () => { hanOsu = true; w.postMessage('ima'); } });
}
const hanMachi = () => { if (SWR && SWR.active && SWR.waiting) hanAru(SWR.waiting); };
let hanT = 0;
const hanOu = () => { let i = 0; clearInterval(hanT); hanT = setInterval(() => { hanMachi(); if (++i >= 30 || (SWR.waiting && !SWR.installing)) clearInterval(hanT); }, 1000); };
async function hanMiru() { if (!SWR) return; try { await SWR.update(); } catch (_) {  } if (SWR.installing) hanOu(); hanMachi(); }
async function swTsukau() {
  if (!('serviceWorker' in navigator) || CFG.swNashi) return;
  let yonda = false; const aru = jibunSw();
  navigator.serviceWorker.addEventListener('controllerchange', () => { if ((aru || hanOsu) && !yonda) { yonda = true; location.reload(); } });
  try {
    SWR = await navigator.serviceWorker.register('sw.js', { scope: './', updateViaCache: 'none' });
    if (SWR.waiting && aru) { SWR.waiting.postMessage('ima'); return; }
    const machi = (w) => { if (w) w.addEventListener('statechange', hanMachi); hanMachi(); };
    machi(SWR.installing); SWR.addEventListener('updatefound', () => { machi(SWR.installing); hanOu(); });
    if (aru) hanMiru();
  } catch (e) { console.warn('電波が無いときの控えを用意できませんでした', e && e.message); }
}
(async () => {
  swTsukau();
  const q = new URLSearchParams(location.search), dame = q.get('error_description') || q.get('error');
  let aru = false; try { aru = await hikaeYomu(); } catch (e) { console.warn(e); }
  if (await hitoKawari(loginMail())) aru = false;
  await torikomiYomu().catch((e) => console.warn(e)); if (await hitoKawari(loginMail())) aru = false;
  const mae_ = loginZumi();
  if (aru && mae_) gamenDasu();
  let s = null; try { s = await kippu(); } catch (e) { if (e.code !== 'login') s = 'offline'; }
  if (q.has('code') || dame) history.replaceState(history.state, '', location.pathname + location.hash);
  if (!s) { if (hajimatta || aru) loginGamen(mae_ ? LOGIN_BUN : ''); else loginGamen(dame ? 'ログインできませんでした。会社のGoogleアカウント（@' + CFG.hd + '）で、もう一度お試しください。' : ''); if (!mae_ && aru) {  } return; }
  await hitoKawari(kippuMail);
  gamenDasu(); await Promise.race([madoKara().catch((e) => console.warn('前の窓の名刺を読めませんでした', e)), matsu(4000)]); urade(true);
  if (navigator.storage && navigator.storage.persist && HOME_KARA) navigator.storage.persist().catch(() => {});
})();
})();
