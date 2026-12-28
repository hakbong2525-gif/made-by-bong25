// 방문 세기: 언제, 어느 페이지인지와 브라우저마다 붙인 이름 없는 번호만 남긴다 (IP는 남기지 않음)
// 아래쪽에 id="vstat"이 있으면 방문자 수와 조회수를 보여 준다
(function () {
  var SB = window.SB; if (!SB || !window.fetch) return;
  var v = null;
  try { v = localStorage.getItem('volunteer-visitor'); if (!v) { v = crypto.randomUUID(); localStorage.setItem('volunteer-visitor', v); } } catch (e) {}
  var h = { apikey: SB.key, 'Content-Type': 'application/json' };
  var sent = fetch(SB.url + '/rest/v1/visits', { method: 'POST', keepalive: true, headers: Object.assign({ Prefer: 'return=minimal' }, h), body: JSON.stringify({ site: 'volunteer', path: location.pathname.slice(0, 200), visitor: v }) }).catch(function () {});
  var box = document.getElementById('vstat'); if (!box) return;
  sent.then(function () {
    return fetch(SB.url + '/rest/v1/rpc/visit_stats', { method: 'POST', headers: h, body: JSON.stringify({ site: 'volunteer' }) });
  }).then(function (r) { return r && r.ok ? r.json() : null; }).then(function (d) {
    d = d && d[0]; if (!d) return;
    var n = function (x) { return Number(x).toLocaleString('ko-KR'); };
    box.style.whiteSpace = 'pre-line';
    box.textContent = '방문자 오늘 ' + n(d.today) + ' · 전체 ' + n(d.total) + (d.views_total == null ? '' : '\n조회수 오늘 ' + n(d.views_today) + ' · 전체 ' + n(d.views_total));
    box.hidden = false;
  }).catch(function () {});
})();
