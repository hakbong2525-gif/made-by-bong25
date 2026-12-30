// 자원봉사 안내 공지사항: Supabase와 주고받는 부분
const API = (() => {
  const { url, key } = window.SB, KEEP = 'volunteer-board-login', T = '/rest/v1/volunteer_posts';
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
  const Q = T + '?select=*&order=published_on.desc,created_at.desc';
  const one = rows => { if (!rows || !rows.length) throw new Error('저장 권한이 없어요. 관리자 등록을 확인해 주세요'); return rows[0]; };
  return {
    ready: !!(url && key),
    loggedIn: () => !!ses,
    img: p => `${url}/storage/v1/object/public/cards/${p}`,
    // 유튜브 주소가 있는 글은 공지사항이 아니라 첫 화면 홍보영상 게시판에만 보인다
    list: () => call(Q + '&video_url=eq.'),
    login: async (email, password) => keep(await call('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } })),
    // 메일 링크를 누르면 지금 보고 있는 이 글쓰기 화면으로 돌아오게 한다 (빼면 없는 주소로 가서 404가 뜸)
    recover: email => call('/auth/v1/recover?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { method: 'POST', body: { email } }),
    adopt: h => keep({ access_token: h.get('access_token'), refresh_token: h.get('refresh_token'), expires_in: Number(h.get('expires_in')) || 3600 }),
    setPassword: async password => authed('/auth/v1/user', { method: 'PUT', body: { password } }),
    logout: async () => { try { await authed('/auth/v1/logout?scope=local', { method: 'POST' }); } catch (e) {} save(null); },
    listAll: () => authed(Q),
    save: async (p, id) => one(await authed(T + (id ? '?id=eq.' + id : ''), { method: id ? 'PATCH' : 'POST', body: p, headers: { Prefer: 'return=representation' } })),
    remove: async id => one(await authed(T + '?id=eq.' + id, { method: 'DELETE', headers: { Prefer: 'return=representation' } })),
    // 사진은 Supabase 저장 공간의 volunteer/ 폴더에 넣는다
    upload: async blob => { const n = 'volunteer/' + crypto.randomUUID() + '.jpg'; await authed('/storage/v1/object/cards/' + n, { method: 'POST', body: blob, headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'max-age=31536000' } }); return n; },
    // 문의 남기기: 이름 없이, 브라우저마다 붙인 이름 없는 번호만 함께 저장해 하루 3번까지만 받는다 (IP는 남기지 않음)
    ask: body => {
      let v = null;
      try { v = localStorage.getItem('volunteer-visitor'); if (!v) { v = crypto.randomUUID(); localStorage.setItem('volunteer-visitor', v); } } catch (e) { v = crypto.randomUUID(); }
      return call('/rest/v1/volunteer_inquiries', { method: 'POST', body: { body, visitor: v }, headers: { Prefer: 'return=minimal' } });
    },
    inquiries: () => authed('/rest/v1/volunteer_inquiries?select=id,body,created_at&order=created_at.desc'),
    dropInquiry: async id => one(await authed('/rest/v1/volunteer_inquiries?id=eq.' + id, { method: 'DELETE', headers: { Prefer: 'return=representation' } })),
    dropImages: names => names.length ? authed('/storage/v1/object/cards', { method: 'DELETE', body: { prefixes: names } }) : null
  };
})();
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(k => k != null)); return e; };
const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
const dot = iso => iso.replaceAll('-', '.');
// 유튜브 주소에서 영상 번호(11자)를 꺼낸다. 아니면 빈 글자
const ytId = u => { try { const x = new URL(u), h = x.hostname.replace(/^www\.|^m\./, ''); let id = ''; if (h === 'youtu.be') id = x.pathname.slice(1); else if (h === 'youtube.com') id = x.searchParams.get('v') || (x.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{11})/) || [])[1] || ''; return /^[\w-]{11}$/.test(id) ? id : ''; } catch (e) { return ''; } };
