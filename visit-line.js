// 사이트별 방문 세기 (게임·홈페이지 공용)
// 언제, 어느 페이지인지와 브라우저마다 붙인 이름 없는 번호만 남긴다 (IP는 남기지 않음)
// 쓰는 법: <script src="../config.js"></script><script src="../visit-line.js" data-site="fishing"></script>
//   data-site : 사이트 이름 (Supabase visits 표의 site 칸)
//   data-where: 'float'(기본, 화면 맨 아래에 작게 떠 있음) 또는 'footer'(페이지 맨 아래 footer 안에 한 줄)
// 페이지에 id="vstat"이 있으면 거기에 숫자를 넣는다.
(function () {
  var me = document.currentScript, SB = window.SB;
  var site = me && me.getAttribute('data-site');
  if (!site || !SB || !window.fetch) return;
  var where = (me.getAttribute('data-where') || 'float');
  var v = null, k = site + '-visitor';
  try { v = localStorage.getItem(k); if (!v) { v = crypto.randomUUID(); localStorage.setItem(k, v); } } catch (e) {}
  var h = { apikey: SB.key, 'Content-Type': 'application/json' };
  var sent = fetch(SB.url + '/rest/v1/visits', { method: 'POST', keepalive: true, headers: Object.assign({ Prefer: 'return=minimal' }, h), body: JSON.stringify({ site: site, path: location.pathname.slice(0, 200), visitor: v }) }).catch(function () {});
  sent.then(function () {
    return fetch(SB.url + '/rest/v1/rpc/visit_stats', { method: 'POST', headers: h, body: JSON.stringify({ site: site }) });
  }).then(function (r) { return r && r.ok ? r.json() : null; }).then(function (d) {
    d = d && d[0]; if (!d) return;
    var n = function (x) { return Number(x).toLocaleString('ko-KR'); };
    var text = '방문자 오늘 ' + n(d.today) + '명 · 전체 ' + n(d.total) + '명 · 조회수 ' + n(d.views_total);
    var box = document.getElementById('vstat');
    if (!box) {
      box = document.createElement(where === 'footer' ? 'p' : 'div');
      box.id = 'vstat';
      if (where === 'footer') {
        var f = document.querySelector('footer');
        box.style.cssText = 'margin:8px 0 0;font-size:13px;opacity:.75' + (f ? '' : ';text-align:center;padding:0 16px 24px');
        (f || document.body).appendChild(box);
      } else {
        box.setAttribute('aria-hidden', 'true');
        box.style.cssText = 'position:fixed;left:50%;bottom:calc(3px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);' +
          'font:11px/1.5 system-ui,sans-serif;color:#fff;background:rgba(0,0,0,.38);padding:1px 9px;border-radius:9px;' +
          'white-space:nowrap;pointer-events:none;z-index:2147483000;opacity:.85';
        document.body.appendChild(box);
      }
    }
    box.textContent = text;
    box.hidden = false;
  }).catch(function () {});
})();
