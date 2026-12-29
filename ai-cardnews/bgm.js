// 배경음악. 누르기 전에는 노래 파일을 받지도, 틀지도 않는다
(function () {
  var SONGS = ['만덕의 봄', '뭘 살까 크리스마스', '바다를 건넌 봄', '봄이 가기 전에', '제주 바람에 다정한 노래', '겨울비 전날', '다 네 덕분이야'];
  var box = document.getElementById('bgm'); if (!box) return;
  var play = document.getElementById('bgmPlay'), next = document.getElementById('bgmNext'), name = document.getElementById('bgmName');
  var a = new Audio(), i = 0, fails = 0, on = false; a.preload = 'none'; a.volume = 0.35;
  function show(t) { play.textContent = on ? '음악 끄기' : '음악 켜기'; name.textContent = t || (on ? '♪ ' + SONGS[i] : '노래 ' + SONGS.length + '곡'); next.hidden = !on; }
  function start() {
    if (!a.src) a.src = 'bgm/0' + (i + 1) + '.m4a';
    a.volume = i === 4 ? 0.2 : 0.35; // 5번 곡은 녹음 소리가 커서 낮춘다
    on = true; show();
    var p = a.play(); if (p) p.catch(function (e) { if (e.name === 'NotAllowedError') { on = false; show(); } });
  }
  function go() { i = (i + 1) % SONGS.length; a.src = 'bgm/0' + (i + 1) + '.m4a'; start(); }
  play.onclick = function () { if (on) { on = false; a.pause(); show(); } else { fails = 0; start(); } };
  next.onclick = function () { fails = 0; go(); };
  a.onended = go;
  a.onplaying = function () { fails = 0; };
  a.onpause = function () { if (on && !a.ended) { on = false; show(); } };
  a.onerror = function () { if (!on) return; if (++fails < SONGS.length) go(); else { on = false; a.removeAttribute('src'); show('노래를 불러오지 못했어요'); } };
  box.hidden = false; show();
})();
