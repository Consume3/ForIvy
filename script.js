var CONFIG = {
  name: "Ivy",
  from: "Your number 1 admirer",               

  letter: [
    "I wanted to give you something that isn't just a message you scroll past, a little place that is only yours.",
    "Maybe my greatest regret was not reaching out when I still had the chance.",
    "I sincerely apologize for the mistake that I have made ivy dear, I never meant to hurt you or make you feel that way.",
    "I know my reasons were not enough, and I hope you can find it in your heart to forgive me.",
    "I want to make it right ivy dear, I wanna rebuild the trust I once got from you even if I have to start over.",
    "I am willing to do whatever it takes to make this right, and I hope you can give me another chance.",
    "I really want it to be just you, I really wanna wait for you 5 years or 6 years from now.",
    "It's just like the my world is very calm when it's about you, sorry for my stubbornness.",
    "I hope I can gain back the chance to try to make this right, I'm not gonna give up.",
    "I'm not expecting anything from you, but I am hoping that you give me the chance to prove myself again."
  ],
  signoff: "From,",

  songs: [
    { title: "Coming Up Roses",   artist: "Artist", src: "music/song1.mp3" },
    { title: "Till They Take My Heart Away",   artist: "Artist", src: "music/song2.mp3" },
    { title: "Thinking Out Loud", artist: "Artist", src: "music/song3.mp3" }
  ]
};


function $(id) { return document.getElementById(id); }
var TAU = Math.PI * 2;
function rand(a, b) { return a + Math.random() * (b - a); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

/* ---------- fill in the text ---------- */
$('introName').textContent = 'For ' + CONFIG.name;
$('dear').textContent = 'Dear ' + CONFIG.name + ',';
$('dear').className = 'script';
CONFIG.letter.forEach(function (t) {
  var p = document.createElement('p');
  p.textContent = t;
  $('lines').appendChild(p);
});
$('sign').textContent = CONFIG.signoff + '\n' + CONFIG.from;
document.title = 'For ' + CONFIG.name;

/* ---------- floating hearts in the background ---------- */
(function () {
  var box = $('hearts');
  var colors = ['rgba(255,255,255,.9)', 'rgba(255,140,180,.55)', 'rgba(224,86,138,.4)', 'rgba(255,255,255,.7)'];
  for (var i = 0; i < 22; i++) {
    var h = document.createElement('span');
    h.className = 'heart';
    h.innerHTML = '&#10084;';
    h.style.left = rand(0, 100) + '%';
    h.style.fontSize = rand(12, 30) + 'px';
    h.style.color = pick(colors);
    h.style.animationDuration = rand(11, 22) + 's';
    h.style.animationDelay = rand(-20, 0) + 's';
    box.appendChild(h);
  }
})();

/* =========================================================
   FLOWER SPRITES  (all drawn in code, no pictures needed)
   ========================================================= */
var SIZE = 240;
function mk() {
  var c = document.createElement('canvas');
  c.width = SIZE; c.height = SIZE;
  return [c, c.getContext('2d')];
}

function petalPath(g, len, wid) {
  g.beginPath();
  g.moveTo(0, 0);
  g.bezierCurveTo(wid, -len * 0.25, wid * 1.05, -len * 0.85, 0, -len);
  g.bezierCurveTo(-wid * 1.05, -len * 0.85, -wid, -len * 0.25, 0, 0);
  g.closePath();
}

function hsl(h, s, l) { return 'hsl(' + h + ',' + s + '%,' + l + '%)'; }
function hsla(h, s, l, a) { return 'hsla(' + h + ',' + s + '%,' + l + '%,' + a + ')'; }

function petal(g, len, wid, rot, h, s, l1, l2) {
  g.save();
  g.rotate(rot);
  var gr = g.createLinearGradient(0, 0, 0, -len);
  gr.addColorStop(0, hsl(h, s, l1));
  gr.addColorStop(1, hsl(h + 6, Math.min(s + 6, 92), l2));
  petalPath(g, len, wid);
  g.fillStyle = gr;
  g.fill();
  g.lineWidth = 1.2;
  g.strokeStyle = hsla(h, s, Math.max(l1 - 14, 10), 0.55);
  g.stroke();
  g.beginPath();
  g.moveTo(0, -len * 0.12);
  g.lineTo(0, -len * 0.78);
  g.strokeStyle = hsla(h, s, Math.max(l1 - 12, 10), 0.22);
  g.stroke();
  g.restore();
}

// rose: lo = lightness of the outer petals, hi = lightness of the heart
function rose(h, s, lo, hi) {
  var m = mk(), c = m[0], g = m[1];
  g.translate(SIZE / 2, SIZE / 2);
  var layers = [[7, 108, 60], [6, 88, 52], [5, 68, 43], [4, 50, 34], [3, 32, 24]];
  layers.forEach(function (L, i) {
    var l1 = lo + (hi - lo) * i / 4;
    var l2 = Math.min(l1 + 30, 97);
    for (var k = 0; k < L[0]; k++) {
      petal(g, L[1], L[2], k / L[0] * TAU + i * 0.7 + rand(-0.1, 0.1), h, s, l1, l2);
    }
  });
  return c;
}

function lily(h, s, l1, l2) {
  var m = mk(), c = m[0], g = m[1], k;
  g.translate(SIZE / 2, SIZE / 2);
  for (k = 0; k < 3; k++) petal(g, 112, 27, k / 3 * TAU + 0.5, h, s, l1 + 8, Math.min(l2 + 2, 98));
  for (k = 0; k < 3; k++) petal(g, 112, 29, k / 3 * TAU, h, s, l1, l2);
  for (k = 0; k < 6; k++) {
    var a = k / 6 * TAU + 0.3, r = rand(34, 46);
    var x = Math.cos(a) * r, y = Math.sin(a) * r;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(x, y);
    g.strokeStyle = '#a56b2f'; g.lineWidth = 2; g.stroke();
    g.beginPath(); g.arc(x, y, 4.2, 0, TAU);
    g.fillStyle = '#f08a2c'; g.fill();
  }
  return c;
}

function tulip(h, s, lo, hi) {
  var m = mk(), c = m[0], g = m[1];
  g.translate(SIZE / 2, 195);
  g.fillStyle = '#4f8a4a';
  g.fillRect(-5, -4, 10, 46);
  var parts = [[-0.46, 44, 0], [0.46, 44, 0], [-0.22, 48, 1], [0.22, 48, 1], [0, 52, 2]];
  parts.forEach(function (p) {
    petal(g, 150, p[1], p[0], h, s, lo + p[2] * 3, Math.min(hi + p[2] * 2, 97));
  });
  return c;
}

function daisy() {
  var m = mk(), c = m[0], g = m[1], k;
  g.translate(SIZE / 2, SIZE / 2);
  for (k = 0; k < 16; k++) petal(g, 106, 11, k / 16 * TAU, 48, 12, 84, 99);
  for (k = 0; k < 16; k++) petal(g, 92, 11, (k + 0.5) / 16 * TAU, 48, 12, 80, 98);
  var gr = g.createRadialGradient(-6, -6, 2, 0, 0, 26);
  gr.addColorStop(0, '#ffe27a');
  gr.addColorStop(1, '#e8a517');
  g.beginPath(); g.arc(0, 0, 26, 0, TAU); g.fillStyle = gr; g.fill();
  for (var i = 0; i < 18; i++) {
    var a = rand(0, TAU), r = rand(4, 22);
    g.beginPath(); g.arc(Math.cos(a) * r, Math.sin(a) * r, 1.6, 0, TAU);
    g.fillStyle = 'rgba(150,90,10,.5)'; g.fill();
  }
  return c;
}

function cherry() {
  var m = mk(), c = m[0], g = m[1], k;
  g.translate(SIZE / 2, SIZE / 2);
  for (k = 0; k < 5; k++) petal(g, 96, 44, k / 5 * TAU, 340, 62, 66, 96);
  g.globalCompositeOperation = 'destination-out';
  for (k = 0; k < 5; k++) {
    var a = k / 5 * TAU;
    g.beginPath(); g.arc(Math.sin(a) * 96, -Math.cos(a) * 96, 8, 0, TAU); g.fill();
  }
  g.globalCompositeOperation = 'source-over';
  for (k = 0; k < 12; k++) {
    var b = rand(0, TAU), r = rand(22, 40);
    var x = Math.cos(b) * r, y = Math.sin(b) * r;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(x, y);
    g.strokeStyle = '#d6527f'; g.lineWidth = 1.4; g.stroke();
    g.beginPath(); g.arc(x, y, 3, 0, TAU);
    g.fillStyle = '#b72f61'; g.fill();
  }
  return c;
}

function hydrangea(h, s) {
  var m = mk(), c = m[0], g = m[1];
  g.translate(SIZE / 2, SIZE / 2);
  var N = 78;
  for (var i = N; i >= 0; i--) {
    var r = Math.sqrt(i / N) * 96, a = i * 2.39996;
    g.save();
    g.translate(Math.cos(a) * r, Math.sin(a) * r);
    var hh = h + rand(-12, 12), l = rand(56, 80);
    for (var k = 0; k < 4; k++) petal(g, 26, 15, k / 4 * TAU + rand(0, 1), hh, s, l - 14, l);
    g.beginPath(); g.arc(0, 0, 2.2, 0, TAU);
    g.fillStyle = hsl(hh, 40, 90); g.fill();
    g.restore();
  }
  return c;
}

var SPRITES = [
  // roses: white, red, pink (two of each so they don't look copied)
  rose(38, 22, 78, 90), rose(38, 22, 80, 92),
  rose(352, 82, 26, 42), rose(356, 78, 28, 44), rose(350, 80, 24, 40),
  rose(338, 74, 54, 70), rose(342, 70, 58, 74), rose(346, 66, 68, 80),
  // lilies
  lily(330, 22, 72, 97), lily(332, 68, 54, 86), lily(328, 60, 60, 90),
  // tulips
  tulip(2, 82, 36, 56), tulip(350, 78, 40, 62), tulip(335, 70, 60, 80),
  tulip(40, 20, 80, 95), tulip(46, 92, 50, 66),
  // others
  daisy(), daisy(), cherry(), cherry(),
  hydrangea(222, 60), hydrangea(268, 55)
];

/* =========================================================
   FLOWER ANIMATION
   ========================================================= */
var cv = $('fx'), g = cv.getContext('2d');
var W = 0, H = 0, DPR = 1, unit = 1;

function resize() {
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth;
  H = window.innerHeight;
  cv.width = W * DPR;
  cv.height = H * DPR;
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  unit = clamp(Math.min(W, H * 1.3) / 800, 0.5, 1.1);
}
window.addEventListener('resize', resize);
resize();

function now() { return performance.now() / 1000; }
function easeOutBack(k) {
  var c1 = 1.6, c3 = c1 + 1;
  return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2);
}

var ps = [];
var dimStart = Infinity;

function add(o) {
  var p = {
    sp: pick(SPRITES), x: rand(0, W), y: rand(0, H), s: unit * rand(0.45, 1.3),
    rot: rand(0, TAU), vr: rand(-0.35, 0.35), vy: rand(18, 46),
    sway: rand(8, 28), ph: rand(0, TAU), a: 1, born: now(), delay: 0, grow: 1.2,
    kind: 'amb', fadeAt: 0, fadeDur: 1
  };
  for (var key in o) p[key] = o[key];
  ps.push(p);
}

function ambient(n) {
  for (var i = 0; i < n; i++) {
    add({
      kind: 'amb', y: rand(-H * 0.2, H), s: unit * rand(0.16, 0.36), a: 0.7,
      vy: rand(14, 30), grow: 0.8, delay: rand(0, 1.5), sway: rand(12, 34)
    });
  }
}
ambient(14);

function frame() {
  var t = now();
  g.clearRect(0, 0, W, H);
  for (var i = ps.length - 1; i >= 0; i--) {
    var p = ps[i];
    var age = t - p.born - p.delay;
    if (age < 0) continue;
    var alpha = p.a, px, py, sw = p.sway;

    if (p.fadeAt) {
      var f = (t - p.fadeAt) / p.fadeDur;
      if (f >= 1) { ps.splice(i, 1); continue; }
      alpha *= 1 - f;
    }
    p.rot += p.vr / 60;

    if (p.kind === 'pop') {
      var k2 = Math.min(age / p.travel, 1);
      var e = 1 - Math.pow(1 - k2, 3);
      px = p.sx + (p.tx - p.sx) * e;
      py = p.sy + (p.ty - p.sy) * e;
      sw = sw * k2;
      alpha *= 1 - 0.45 * clamp((t - dimStart) / 1.6, 0, 1);   // soften once the letter is up
    } else {
      p.y += p.vy / 60;
      px = p.x; py = p.y;
      if (p.y > H + 200 * p.s) { p.y = -200 * p.s; p.x = rand(0, W); }
    }

    var k = Math.min(age / p.grow, 1);
    var sc = p.s * Math.max(easeOutBack(k), 0);
    g.globalAlpha = Math.min(1, k * 1.6) * alpha;
    g.save();
    g.translate(px + Math.sin(t * 0.8 + p.ph) * sw, py);
    g.rotate(p.rot);
    g.scale(sc, sc);
    g.drawImage(p.sp, -SIZE / 2, -SIZE / 2);
    g.restore();
  }
  g.globalAlpha = 1;
  requestAnimationFrame(frame);
}
frame();

// flowers burst out of the envelope and spread over the whole screen
function popFlowers(cx, cy) {
  var n = clamp(Math.round(W * H / 8500), 70, 170);
  for (var i = 0; i < n; i++) {
    add({
      kind: 'pop', sx: cx, sy: cy,
      tx: rand(-0.03, 1.03) * W, ty: rand(-0.03, 1.03) * H,
      s: unit * rand(0.75, 1.7), delay: rand(0, 0.9), grow: 0.8, travel: rand(0.8, 1.2),
      vr: rand(-0.25, 0.25), sway: rand(2, 7), a: 1
    });
  }
  ps.sort(function (a, b) { return a.s - b.s; });   // bigger flowers on top
}

/* =========================================================
   MUSIC  (YouTube links or mp3 files)
   ========================================================= */
var audio = new Audio();
audio.preload = 'auto';
var idx = 0;
var yt = null, ytReady = false, wantPlay = false;

var ICON_PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>';
var ICON_PAUSE = '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
function setIcon(on) { $('play').innerHTML = on ? ICON_PAUSE : ICON_PLAY; }
setIcon(false);

// accepts a full YouTube link or just the 11-character video id
function ytId(v) {
  var m = String(v).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : String(v);
}
function cur() { return CONFIG.songs[idx]; }

var list = $('tracks');
CONFIG.songs.forEach(function (s, i) {
  var li = document.createElement('li');
  var b = document.createElement('b');
  var sp = document.createElement('span');
  b.textContent = (i + 1) + '. ' + s.title;
  sp.textContent = s.artist || '';
  li.appendChild(b);
  li.appendChild(sp);
  li.onclick = function () { go(i, true); };
  list.appendChild(li);
});

/* ----- YouTube player (kept out of sight, we only use its sound) ----- */
var hasYT = CONFIG.songs.some(function (s) { return s.yt; });
if (hasYT) {
  var box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:0;bottom:0;width:200px;height:200px;opacity:0.01;pointer-events:none;z-index:-1;overflow:hidden';
  var inner = document.createElement('div');
  inner.id = 'ytbox';
  box.appendChild(inner);
  document.body.appendChild(box);

  var tag = document.createElement('script');
  tag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(tag);

  window.onYouTubeIframeAPIReady = function () {
    yt = new YT.Player('ytbox', {
      width: '200', height: '200',
      playerVars: { playsinline: 1, controls: 0, rel: 0, modestbranding: 1 },
      events: {
        onReady: function () {
          ytReady = true;
          if (cur().yt) {
            if (wantPlay) yt.loadVideoById(ytId(cur().yt));
            else yt.cueVideoById(ytId(cur().yt));
          }
        },
        onStateChange: function (e) {
          if (e.data === 1) { setIcon(true); stopWaiting(); }       // playing
          else if (e.data === 2) { setIcon(false); }                 // paused
          else if (e.data === 0) { go(idx + 1, true); }              // ended -> next song
        },
        onError: function () {
          $('tArtist').textContent = 'This song cannot be played here. Skipping...';
          setIcon(false);
          if (CONFIG.songs.length > 1) setTimeout(function () { go(idx + 1, true); }, 1800);
        }
      }
    });
  };
  setInterval(function () {
    if (!ytReady || !cur().yt) return;
    var d = yt.getDuration();
    if (d) $('prog').style.width = (yt.getCurrentTime() / d * 100) + '%';
  }, 500);
}

/* ----- one set of controls for both kinds of songs ----- */
function go(i, autoplay) {
  idx = (i + CONFIG.songs.length) % CONFIG.songs.length;
  var s = cur();
  $('tTitle').textContent = s.title;
  $('tArtist').textContent = s.artist || '';
  $('prog').style.width = '0';
  Array.prototype.forEach.call(list.children, function (li, n) {
    li.classList.toggle('on', n === idx);
  });
  wantPlay = !!autoplay;
  if (s.yt) {
    audio.pause();
    if (ytReady) {
      if (autoplay) yt.loadVideoById(ytId(s.yt)); else yt.cueVideoById(ytId(s.yt));
    }
  } else {
    if (ytReady) yt.pauseVideo();
    audio.src = s.src;
    if (autoplay) play();
  }
}
function play() {
  wantPlay = true;
  if (cur().yt) {
    if (ytReady) {
      if (yt.getPlayerState() === -1 || yt.getPlayerState() === 5) yt.loadVideoById(ytId(cur().yt));
      else yt.playVideo();
    }
    return;
  }
  var r = audio.play();
  if (r && r.then) r.then(function () { setIcon(true); }).catch(function () { setIcon(false); });
}
function pauseMusic() {
  wantPlay = false;
  if (cur().yt) { if (ytReady) yt.pauseVideo(); }
  else audio.pause();
}
function isPlaying() {
  if (cur().yt) return ytReady && yt.getPlayerState() === 1;
  return !audio.paused;
}

/* mp3 events */
audio.addEventListener('ended', function () { go(idx + 1, true); });
audio.addEventListener('timeupdate', function () {
  if (!cur().yt && audio.duration) $('prog').style.width = (audio.currentTime / audio.duration * 100) + '%';
});
audio.addEventListener('pause', function () { if (!cur().yt) setIcon(false); });
audio.addEventListener('play', function () { if (!cur().yt) { setIcon(true); stopWaiting(); } });
audio.addEventListener('error', function () {
  if (cur().yt) return;
  $('tArtist').textContent = 'Music file not found. Add it to the "music" folder.';
  setIcon(false);
});

/* buttons */
$('play').onclick = function () { if (isPlaying()) pauseMusic(); else play(); };
$('next').onclick = function () { go(idx + 1, true); };
$('prev').onclick = function () { go(idx - 1, true); };
$('listBtn').onclick = function () { $('player').classList.toggle('open'); };
$('bar').onclick = function (e) {
  var r = $('bar').getBoundingClientRect();
  var f = (e.clientX - r.left) / r.width;
  if (cur().yt) { if (ytReady && yt.getDuration()) yt.seekTo(f * yt.getDuration(), true); }
  else if (audio.duration) audio.currentTime = f * audio.duration;
};
go(0, false);

/* Autoplay: the page tries to start the music as soon as it opens.
   Phones and browsers usually block sound until the first touch, so if that
   happens the music starts on the very first tap or click anywhere
   (at the latest when she taps the envelope). */
var unlockEvents = ['pointerup', 'click', 'touchend', 'keydown'];
function unlock(e) {
  if (e && e.target && e.target.closest && e.target.closest('#player')) return;
  play();
}
function stopWaiting() {
  unlockEvents.forEach(function (ev) { window.removeEventListener(ev, unlock, true); });
}
unlockEvents.forEach(function (ev) { window.addEventListener(ev, unlock, true); });
play();   // try right away

/* =========================================================
   THE FLOW:  envelope -> flowers pop -> letter
   ========================================================= */
var opened = false;
function openLetter() {
  if (opened) return;
  opened = true;
  var env = $('envelope');
  var r = env.getBoundingClientRect();
  env.classList.add('open');
  $('mail').classList.add('go');

  setTimeout(function () { popFlowers(r.left + r.width / 2, r.top + r.height * 0.45); }, 550);
  setTimeout(function () { env.classList.add('away'); }, 1300);
  setTimeout(function () {
    dimStart = now();
    $('mail').classList.add('hidden');
    $('letter').classList.add('show');
    Array.prototype.forEach.call($('lines').children, function (p, i) {
      p.style.transitionDelay = (0.9 + i * 1.1) + 's';
    });
    $('sign').style.transitionDelay = (0.9 + CONFIG.letter.length * 1.1) + 's';
  }, 3300);
}

$('envelope').addEventListener('click', openLetter);
$('hint').addEventListener('click', openLetter);
$('envelope').addEventListener('keydown', function (e) {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLetter(); }
});