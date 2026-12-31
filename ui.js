// 글자 크게 보기: 누른 기기에만 기억한다
(function () {
  var KEEP = 'ai-cardnews-big', root = document.documentElement, on = false;
  try { on = localStorage.getItem(KEEP) === '1'; } catch (e) {}
  root.classList.toggle('big', on);
  var box = document.querySelector('.hbtns'); if (!box) return;
  var b = document.createElement('button'); b.type = 'button'; b.className = 'hbtn bigbtn';
  function show() { b.textContent = on ? '글자 작게' : '글자 크게'; }
  b.onclick = function () { on = !on; root.classList.toggle('big', on); try { localStorage.setItem(KEEP, on ? '1' : '0'); } catch (e) {} show(); };
  show(); box.append(b);
})();
