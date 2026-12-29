// 배경음악. 누르기 전에는 노래 파일을 받지도, 틀지도 않는다
(function () {
  // 목록을 못 불러왔을 때 쓰는 기본 노래
  var songs = [['봄이 가기 전에', 4], ['다 네 덕분이야', 7], ['겨울비 전날', 6]]
    .map(function (s) { return { title: s[0], file: 'bgm/0' + s[1] + '.m4a', volume: 0.35 }; });
  var box = document.getElementById('bgm'); if (!box) return;
  var play = document.getElementById('bgmPlay'), next = document.getElementById('bgmNext'), name = document.getElementById('bgmName');
  var a = new Audio(), i = 0, fails = 0, on = false, loaded = false; a.preload = 'none';
  function show(t) {
    box.hidden = !songs.length; if (!songs.length) return;
    var img = play.firstElementChild; img.src = on ? 'img/bgm-off.png?v=2' : 'img/bgm-on.png'; img.alt = on ? '음악 끄기' : '음악 켜기'; var s = t || (on ? songs[i].title : ''); name.textContent = s && !t ? '♪ ' + s : s; name.className = s && !t ? 'strip' : ''; name.style.setProperty('--n', Math.max(9, name.textContent.length)); next.hidden = !on || songs.length < 2;
  }
  function start() {
    if (!loaded) { a.src = API.song(songs[i].file); loaded = true; }
    a.volume = songs[i].volume; on = true; show();
    var p = a.play(); if (p) p.catch(function (e) { if (e.name === 'NotAllowedError') { on = false; show(); } });
  }
  function go() { i = (i + 1) % songs.length; loaded = false; start(); }
  play.onclick = function () { if (on) { on = false; a.pause(); show(); } else { fails = 0; start(); } };
  next.onclick = function () { fails = 0; go(); };
  a.onended = go;
  a.onplaying = function () { fails = 0; };
  a.onpause = function () { if (on && !a.ended) { on = false; show(); } };
  a.onerror = function () { if (!on) return; if (++fails < songs.length) go(); else { on = false; loaded = false; show('노래를 불러오지 못했어요'); } };
  // 글쓰기 화면에서 정한 목록. 이미 틀고 있으면 건드리지 않는다
  if (API.ready) API.songs().then(function (list) { if (!loaded) { songs = list.filter(function (s) { return s.bgm_sort != null; }).sort(function (x, y) { return x.bgm_sort - y.bgm_sort; }); show(); } }).catch(function () {});
  show();
})();
