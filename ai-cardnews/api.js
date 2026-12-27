// Supabase와 주고받는 부분
const API = (() => {
  const { url, key } = window.SB, KEEP = 'ai-cardnews-login';
  let ses = null;
  try { ses = JSON.parse(localStorage.getItem(KEEP)); } catch (e) {}
  const save = s => { ses = s; try { s ? localStorage.setItem(KEEP, JSON.stringify(s)) : localStorage.removeItem(KEEP); } catch (e) {} };
  async function call(path, { method = 'GET', body, headers = {}, token } = {}) {
    const h = { apikey: key, ...headers };
    if (token) h.Authorization = 'Bearer ' + token;
    if (body && !(body instanceof Blob)) { h['Content-Type'] = 'application/json'; body = JSON.stringify(body); }
    const r = await fetch(url + path, { method, headers: h, body });
    const t = await r.text(); let d = null;
    try { d = t ? JSON.parse(t) : null; } catch (e) {}
    if (!r.ok) { const e = new Error((d && (d.msg || d.message || d.error_description)) || '오류 ' + r.status); e.status = r.status; throw e; }
    return d;
  }
  const keep = d => save({ a: d.access_token, r: d.refresh_token, until: Date.now() + (d.expires_in - 60) * 1000 });
  let renewing = null;
  async function token() {
    if (!ses) throw Object.assign(new Error('로그인이 필요해요'), { status: 401 });
    if (Date.now() > ses.until) {
      renewing = renewing || call('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: ses.r } })
        .then(keep, e => { if (e.status) save(null); throw e; }).finally(() => { renewing = null; });
      await renewing;
    }
    return ses.a;
  }
  const authed = async (p, o = {}) => call(p, { ...o, token: await token() });
  const Q = '/rest/v1/posts?select=*&order=published_on.desc,created_at.desc';
  const one = rows => { if (!rows || !rows.length) throw new Error('저장 권한이 없어요. 관리자 등록을 확인해 주세요'); return rows[0]; };
  return {
    ready: !!(url && key),
    loggedIn: () => !!ses,
    // img/ 로 시작하면 이 홈페이지 폴더(GitHub)에 있는 이미지
    img: p => p.startsWith('img/') ? p : `${url}/storage/v1/object/public/cards/${p}`,
    list: () => call(Q),
    // 방문 수 세기: 언제, 어느 페이지인지와 브라우저마다 붙인 이름 없는 번호만 남긴다 (IP는 남기지 않음)
    visit: () => {
      let v = null;
      try { v = localStorage.getItem('ai-cardnews-visitor'); if (!v) { v = crypto.randomUUID(); localStorage.setItem('ai-cardnews-visitor', v); } } catch (e) {}
      return fetch(url + '/rest/v1/visits', { method: 'POST', keepalive: true, headers: { apikey: key, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ path: location.pathname.slice(0, 200), visitor: v }) }).catch(() => {});
    },
    login: async (email, password) => keep(await call('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } })),
    recover: email => call('/auth/v1/recover', { method: 'POST', body: { email } }),
    adopt: h => keep({ access_token: h.get('access_token'), refresh_token: h.get('refresh_token'), expires_in: Number(h.get('expires_in')) || 3600 }),
    setPassword: async password => authed('/auth/v1/user', { method: 'PUT', body: { password } }),
    logout: async () => { try { await authed('/auth/v1/logout?scope=local', { method: 'POST' }); } catch (e) {} save(null); },
    listAll: () => authed(Q),
    save: async (p, id) => one(await authed('/rest/v1/posts' + (id ? '?id=eq.' + id : ''), { method: id ? 'PATCH' : 'POST', body: p, headers: { Prefer: 'return=representation' } })),
    remove: async id => one(await authed('/rest/v1/posts?id=eq.' + id, { method: 'DELETE', headers: { Prefer: 'return=representation' } })),
    upload: async blob => { const n = crypto.randomUUID() + '.jpg'; await authed('/storage/v1/object/cards/' + n, { method: 'POST', body: blob, headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'max-age=31536000' } }); return n; },
    dropImages: names => (names = names.filter(n => !n.startsWith('img/'))).length ? authed('/storage/v1/object/cards', { method: 'DELETE', body: { prefixes: names } }) : null
  };
})();
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(k => k != null)); return e; };
const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
const DAYS = ['일', '월', '화', '수', '목', '금', '토'];
// 일력 한 장: 일요일은 빨강, 토요일은 파랑
function leaf(iso) {
  const [y, m, d] = iso.split('-').map(Number), w = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return el('time', { className: 'leaf d' + w, dateTime: iso }, el('span', { textContent: `${y}년 ${m}월` }), el('b', { textContent: d }), el('span', { textContent: DAYS[w] + '요일' }));
}
