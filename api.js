// Supabase와 주고받는 부분
const API = (() => {
  const { url, key } = window.SB, KEEP = 'ai-cardnews-login';
  let ses = null;
  try { ses = JSON.parse(localStorage.getItem(KEEP)); } catch (e) {}
  const save = s => { ses = s; try { s ? localStorage.setItem(KEEP, JSON.stringify(s)) : localStorage.removeItem(KEEP); } catch (e) {} };
  // 브라우저마다 붙이는 이름 없는 번호 (IP·기기 정보 아님)
  const vid = () => { let v = null; try { v = localStorage.getItem('ai-cardnews-visitor'); if (!v) { v = crypto.randomUUID(); localStorage.setItem('ai-cardnews-visitor', v); } } catch (e) {} return v || 'x-' + Math.random().toString(36).slice(2); };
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
    visit: () => fetch(url + '/rest/v1/visits', { method: 'POST', keepalive: true, headers: { apikey: key, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify({ path: location.pathname.slice(0, 200), visitor: vid() }) }).catch(() => {}),
    // 댓글과 문의: 가입 없이 별명만. 브라우저 번호로 하루 개수만 센다
    stats: () => call('/rest/v1/rpc/visit_stats', { method: 'POST', body: { site: 'ai-cardnews' } }),
    comments: id => call('/rest/v1/comments?select=id,nickname,body,created_at&order=created_at.asc&post_id=eq.' + encodeURIComponent(id)),
    addComment: (post_id, nickname, body) => call('/rest/v1/comments', { method: 'POST', body: { post_id, nickname, body, visitor: vid() }, headers: { Prefer: 'return=minimal' } }),
    addInquiry: (nickname, body, secret) => call('/rest/v1/inquiries', { method: 'POST', body: { nickname, body, secret, visitor: vid() }, headers: { Prefer: 'return=minimal' } }),
    allComments: () => authed('/rest/v1/comments?select=id,nickname,body,created_at,posts(title)&order=created_at.desc&limit=200'),
    allInquiries: () => authed('/rest/v1/inquiries?select=id,nickname,body,secret,created_at&order=created_at.desc&limit=200'),
    // 위인 이야기 고증 제보: 보내는 곳은 ../joseon-story/report.js, 관리자만 읽고 지운다
    allReports: () => authed('/rest/v1/wiin_reports?select=id,person_id,person_name,cut,body,source,created_at&order=created_at.desc&limit=200'),
    dropReport: id => authed('/rest/v1/wiin_reports?id=eq.' + id, { method: 'DELETE', headers: { Prefer: 'return=minimal' } }),
    dropComment: id => authed('/rest/v1/comments?id=eq.' + id, { method: 'DELETE', headers: { Prefer: 'return=minimal' } }),
    dropInquiry: id => authed('/rest/v1/inquiries?id=eq.' + id, { method: 'DELETE', headers: { Prefer: 'return=minimal' } }),
    // 내가 만든 게임: 누구나 보고, 관리자만 올리고 고치고 지운다
    games: () => call('/rest/v1/games?select=id,title,description,url,thumb,sort,button,wip,pc,qr&order=sort.asc,created_at.desc'),
    saveGame: async (g, id) => one(await authed('/rest/v1/games' + (id ? '?id=eq.' + id : ''), { method: id ? 'PATCH' : 'POST', body: g, headers: { Prefer: 'return=representation' } })),
    dropGame: async id => one(await authed('/rest/v1/games?id=eq.' + id, { method: 'DELETE', headers: { Prefer: 'return=representation' } })),
    // 배경음악: 누구나 듣고, 관리자만 올리고 고치고 지운다. bgm/ 로 시작하면 이 홈페이지 폴더에 있는 노래
    song: f => f.startsWith('bgm/') ? f : `${url}/storage/v1/object/public/songs/${f}`,
    songs: () => call('/rest/v1/songs?select=id,title,file,volume,shown,sort,bgm_sort&order=sort.asc,created_at.asc'),
    saveSong: async (s, id) => one(await authed('/rest/v1/songs' + (id ? '?id=eq.' + id : ''), { method: id ? 'PATCH' : 'POST', body: s, headers: { Prefer: 'return=representation' } })),
    dropSong: async id => one(await authed('/rest/v1/songs?id=eq.' + id, { method: 'DELETE', headers: { Prefer: 'return=representation' } })),
    uploadSong: async (blob, ext) => { const n = crypto.randomUUID() + '.' + ext, type = ext === 'mp3' ? 'audio/mpeg' : 'audio/mp4'; await authed('/storage/v1/object/songs/' + n, { method: 'POST', body: new Blob([blob], { type }), headers: { 'Content-Type': type, 'Cache-Control': 'max-age=31536000' } }); return n; },
    dropSongFile: f => f.startsWith('bgm/') ? null : authed('/storage/v1/object/songs', { method: 'DELETE', body: { prefixes: [f] } }),
    login: async (email, password) => keep(await call('/auth/v1/token?grant_type=password', { method: 'POST', body: { email, password } })),
    // 메일 링크를 누르면 지금 보고 있는 이 글쓰기 화면으로 돌아오게 한다 (빼면 없는 주소로 가서 404가 뜸)
    recover: email => call('/auth/v1/recover?redirect_to=' + encodeURIComponent(location.origin + location.pathname), { method: 'POST', body: { email } }),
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
// 날짜를 한국 시간으로 짧게
const when = t => new Date(t).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', month: 'numeric', day: 'numeric', hour: 'numeric', minute: '2-digit' });
// 남기기가 막혔을 때 쉬운 말로
const writeErr = (e, n) => e.status === 401 || e.status === 403 || /row-level security/i.test(e.message) ? `오늘은 더 남길 수 없어요. 하루 ${n}개까지예요.` : e instanceof TypeError ? '인터넷 연결을 확인해 주세요.' : '남기지 못했어요. 잠시 뒤에 다시 해 주세요.';

// 아래쪽 방문자 수(사람 수)와 조회수(열린 횟수)
function showStats() {
  const f = document.querySelector('footer'); if (!f || !API.ready || !API.stats) return;
  API.stats().then(r => { const x = Array.isArray(r) ? r[0] : r; if (!x) return;
    const p = document.createElement('p'); p.className = 'stats'; const n = v => Number(v).toLocaleString('ko-KR'); p.textContent = `방문자 오늘 ${n(x.today)}명 · 전체 ${n(x.total)}명` + (x.views_total == null ? '' : ` · 조회수 ${n(x.views_total)}`); f.appendChild(p);
  }).catch(() => {});
}
