// 고증 제보: 보고 있는 인물과 그림 번호를 함께 보낸다. 제보는 관리자만 볼 수 있다 (읽는 곳: ../ai-cardnews/admin.html)
// index.html의 person()이 mountReport(인물, 지금 그림 번호)를 부르므로, 인물을 새로 더해도 단추가 저절로 생긴다
(() => {
  const css = document.createElement('style');
  css.textContent = `.rpb{text-align:center;margin:22px 0 28px}.rpb button{background:none;border:1px solid var(--mut);border-radius:22px;padding:10px 18px;font-size:15px}
.rpd{box-sizing:border-box;width:min(520px,calc(100vw - 20px));max-height:calc(100dvh - 20px);overflow:auto;background:var(--bg);color:var(--fg);border:1px solid var(--mut);border-radius:10px;padding:18px}
.rpd::backdrop{background:#000a}.rpd h2{margin:0 0 4px;font-size:22px}.rpd p{margin:6px 0;font-size:14px}
.rpd label{display:block;margin:14px 0 4px;font-weight:700;font-size:15px}
.rpd select,.rpd textarea,.rpd input{box-sizing:border-box;width:100%;font:inherit;font-size:16px;background:var(--card);color:var(--fg);border:1px solid var(--mut);border-radius:6px;padding:10px}
.rpd textarea{min-height:110px;resize:vertical}.rpd :is(select,textarea,input):focus-visible{outline:3px solid var(--gold);outline-offset:1px}
.rpd .acts{display:flex;gap:8px;justify-content:flex-end;margin-top:14px}.rpd .acts .btn{padding:10px 20px;font-size:16px}
.rpd .bad{color:color-mix(in srgb,var(--ac) 65%,var(--fg));font-weight:700}`;
  document.head.append(css);
  const make = (tag, props, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  // 브라우저마다 붙이는 이름 없는 번호. 하루 개수를 셀 때만 쓴다 (IP는 남기지 않음)
  const visitor = () => { const K = 'joseon-story-visitor'; let v = null; try { v = localStorage.getItem(K); if (!v) { v = crypto.randomUUID(); localStorage.setItem(K, v); } } catch (e) {} return v || crypto.randomUUID(); };
  const personal = t => /01[016789][-.\s]?\d{3,4}[-.\s]?\d{4}/.test(t) || /[\w.+-]+@[\w-]+\.\w/.test(t);
  async function send(row) {
    const { url, key } = window.SB;
    const r = await fetch(url + '/rest/v1/wiin_reports', { method: 'POST', headers: { apikey: key, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(row) });
    if (!r.ok) throw Object.assign(new Error('오류 ' + r.status), { status: r.status });
  }
  function open(p, cut) {
    const where = make('select', { id: 'rpw' }, make('option', { value: '', textContent: '이야기 전체' }),
      ...p.cuts.map((c, k) => make('option', { value: k + 1, textContent: `${k + 1}번째 그림 · ${c[0]}`, selected: k === cut })));
    const body = make('textarea', { id: 'rpt', maxLength: 1000, required: true, placeholder: '예: 이 옷은 그 시대에 입지 않았어요.' });
    const source = make('input', { id: 'rps', maxLength: 500, placeholder: '책 이름, 쪽수, 인터넷 주소 등' });
    const msg = make('p', { role: 'status' }), say = (t, bad) => { msg.textContent = t; msg.classList.toggle('bad', !!bad); };
    const go = make('button', { className: 'btn', textContent: '보내기' }), no = make('button', { type: 'button', className: 'btn sub', textContent: '닫기' });
    const label = (f, t) => make('label', { htmlFor: f, textContent: t });
    const form = make('form', { noValidate: true }, make('h2', { id: 'rph', textContent: `${p.name} 고증 제보` }),
      make('p', { className: 'mut', textContent: '역사와 다른 그림이나 글을 알려 주세요. 제보는 사이트를 만든 사람만 봐요.' }),
      label('rpw', '어느 그림인가요?'), where, label('rpt', '무엇이 다른가요?'), body, label('rps', '근거 자료 (없어도 돼요)'), source,
      make('p', { className: 'mut', textContent: '이름, 전화번호, 학교 같은 개인정보는 적지 마세요. 하루 5개까지 보낼 수 있어요.' }), msg, make('div', { className: 'acts' }, no, go));
    const d = make('dialog', { className: 'rpd' }, form);
    d.setAttribute('aria-labelledby', 'rph');
    d.addEventListener('keydown', e => e.stopPropagation()); // 글을 쓸 때 화살표 글쇠로 그림이 넘어가지 않게
    const shut = () => d.close(); addEventListener('hashchange', shut);
    d.onclose = () => { removeEventListener('hashchange', shut); d.remove(); };
    no.onclick = shut;
    form.onsubmit = async e => {
      e.preventDefault(); const t = body.value.trim(), s = source.value.trim();
      if (!t) { say('무엇이 다른지 적어 주세요.', true); return body.focus(); }
      if (personal(t + ' ' + s)) return say('전화번호나 이메일은 지우고 보내 주세요.', true);
      go.disabled = true; say('보내는 중이에요.');
      try {
        await send({ person_id: p.id, person_name: p.name, cut: Number(where.value) || null, body: t, source: s, visitor: visitor() });
        form.replaceChildren(make('h2', { id: 'rph', textContent: '고맙습니다' }), make('p', { role: 'status', textContent: '제보를 잘 받았어요. 자료를 확인하고 고칠게요.' }), make('div', { className: 'acts' }, no)); no.focus();
      } catch (x) {
        go.disabled = false;
        say(x.status === 401 || x.status === 403 ? '오늘은 더 보낼 수 없어요. 내일 다시 보내 주세요.' : x instanceof TypeError ? '인터넷 연결을 확인해 주세요.' : '보내지 못했어요. 잠시 뒤에 다시 해 주세요.', true);
      }
    };
    document.body.append(d); d.showModal(); body.focus();
  }
  window.mountReport = (p, now) => {
    const b = make('button', { type: 'button', textContent: '역사와 다른 점 알려 주기' });
    b.onclick = () => open(p, now()); document.querySelector('#app').append(make('div', { className: 'rpb' }, b));
  };
})();
