/* 돈까비 스토리 · 17장 (대본: docs/스토리_대본.md · 그림: assets/story/n01 ~ n17.jpg · scripts/build_story.py 가 만듦)
   - 그림에는 글자가 없다. 대사는 여기서 얹는다.
     · 말풍선이 그려진 장(5 · 8 · 11 · 13 · 14 · 15): 넓은 화면에서는 말풍선 안에, 좁은 화면(휴대폰)에서는 같은 자리에 조금 큰 말풍선을 덮어 그 안에(2026-11-28 · 이름만 넣지 않음).
     · 16 · 17장: 넓은 화면에서는 그림 오른쪽 1/3에, 좁은 화면에서는 자막에.
     · 나머지: 자막(휴대폰 세로는 그림 아래 빈자리, 그 밖에는 그림 아래쪽 띠 위).
   - 말풍선 자리(b)는 그림 크기에 대한 % [왼쪽, 위, 너비, 높이] — 넓은 화면에서 글을 넣는 안쪽 칸.
     c는 그려진 말풍선 전체(꼬리 포함 · 밝은 칸을 그림에서 재어 얻음 2026-11-28) — 휴대폰에서 이 위를 통째로 덮는다. 그림을 바꾸면 둘 다 다시 잰다.
   - **두 별표**로 감싼 말은 금색 굵게.
   - 사이트: 메뉴의 ‘스토리’를 누르면 나온다(자동으로 틀지 않는다). 장면은 저절로 넘어가고, 화면을 누르면 바로 다음 장면.
   - 강의: story.html 을 열면 전체 화면 발표용으로 뜬다(저절로 넘어가지 않음 · → 또는 클릭으로 넘김 · F 전체 화면).
   - 설정(assets/config.js)의 showIntro 가 true 일 때만 동작한다. */
(function () {
  "use strict";
  var CONFIG = window.RN_CONFIG || {};
  var root = document.getElementById("intro");
  if (!root || !CONFIG.showIntro) return;
  var LECTURE = document.body.getAttribute("data-story") === "lecture";
  var SEEN = "rn_intro_seen";

  function L(who, t, b, c) { return { who: who, t: t, b: b, c: c }; }
  var FRAMES = [
    { lines: [L("도윤", "분명 벌긴 버는데… 다 어디 갔지?")] },
    { mid: true, lines: [L("", "한도윤, 29세."), L("", "누구보다 열심히 사는데"), L("", "통장은 늘 제자리다.")] },
    { lines: [L("도윤", "다들 나만 빼고 잘 사네.")] },
    { lines: [L("목소리", "도윤아. 너라고 못 할 거 없잖아?")] },
    { lines: [
      L("달콤귀", "오늘 고생했잖아. 딱 한 번만.", [81, 8.5, 15, 11.5], [78.9, 6, 19.1, 20.5]),
      L("질투귀", "쟤는 벌써 저만큼 갔대.", [5, 6.5, 15, 10.5], [3, 3.2, 19.1, 18.7]),
      L("탐욕귀", "조금만 더. 아니, 훨씬 더!", [3.5, 36, 15, 12], [1.6, 32.8, 18.4, 19.9]),
      L("불안귀", "근데… 잘못되면 어쩌지?", [83, 48, 14, 11], [81.2, 45.2, 17.8, 20.1])] },
    { lines: [L("도윤", "뭐부터 해야 하지…?")] },
    { lines: [L("귀신들", "고민하지 마. 그냥 눌러.")] },
    { lines: [L("돈까비", "어이쿠, 거기까지!", [10, 4.5, 19, 14], [7.7, 1.4, 25.7, 21.3])] },
    { lines: [L("", "달콤, 질투, 탐욕, 불안."), L("", "넷은 처음부터 하나였다.")] },
    { lines: [L("", "그 이름, 돈독귀신.")] },
    { lines: [
      L("돈독귀신", "어머, 오랜만이네. 땅콩.", [5, 3.5, 20, 17], [2.6, 0.6, 26.1, 24.3]),
      L("돈까비", "흥, 노귀가 지치지도 않는구만!", [73.5, 21, 22, 18.5], [70.6, 17.3, 27.7, 29.8])] },
    { lines: [L("돈독귀신", "사람은 결국 내 쪽으로 와. 늘 그랬어!")] },
    { lines: [L("돈까비", "마음으론 못 이기지. 그래서 **구조**를 짜는 거라네!", [76.5, 5, 21, 22.5], [74.5, 1.5, 24.9, 33.1])] },
    { lines: [
      L("돈독귀신", "큿… 오늘은 물러나지만, 그 녀석 결국 넘어오게 될 거야..", [7, 3.5, 22, 18], [4.7, 0.7, 27.4, 28.5]),
      L("돈까비", "흥, 그렇게 둘 것 같아?", [71, 6, 24, 21], [68.1, 2.6, 28.8, 34.5])] },
    { lines: [
      L("도윤", "…방금 그거, 또 오는 거죠?", [6, 4.5, 23, 21], [3.4, 0.8, 28, 32.7]),
      L("돈까비", "오지. 내일도, 월급날에도.", [54, 8.5, 25, 24], [50.3, 3.7, 32.2, 39.6])] },
    { side: true, lines: [
      L("돈까비", "나는 돈까비라네. 돈 걱정 있는 곳이면 어디든 나타나지."),
      L("", "저 녀석은 막는다고 사라지지 않아."),
      L("", "대신 돈마다 **자리**를 정해 두면, 꼬드겨도 흔들 게 없지.")] },
    { side: true, last: true, lines: [
      L("돈까비", "어디가 새는지부터 같이 보세."),
      L("", "**한번 시작해 보자구!**")] }
  ];
  FRAMES.forEach(function (f, i) {
    f.img = "assets/story/n" + (i < 9 ? "0" : "") + (i + 1) + ".jpg";
    var chars = f.lines.reduce(function (s, l) { return s + l.t.replace(/\*/g, "").length; }, 0);
    f.ms = Math.max(3000, Math.min(7500, 1600 + chars * 75));   // 대사 길이에 맞춰 머묾 · 17장 합쳐 1분 안팎
  });
  var N = FRAMES.length;

  var bg = root.querySelector(".intro-bg");
  var stage = root.querySelector(".intro-stage");
  var img = root.querySelector(".intro-img");
  var talk = root.querySelector(".intro-talk");
  var bar = root.querySelector(".intro-bar i");
  var end = root.querySelector(".intro-end");
  var count = root.querySelector(".intro-count");
  var hint = root.querySelector(".intro-hint");
  var idx = -1, timer = null;

  function markSeen() { try { localStorage.setItem(SEEN, "1"); } catch (e) { /* 저장 못 해도 넘어간다 */ } }
  function node(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; }
  /* “**말**”을 금색 굵게 — innerHTML 없이 */
  function rich(p, t) {
    t.split("**").forEach(function (part, k) {
      if (!part) return;
      p.appendChild(k % 2 ? node("b", "it-em", part) : document.createTextNode(part));
    });
    return p;
  }
  function line(l, k, withName) {
    var shout = /^\*\*[^*]+\*\*$/.test(l.t);                // 한 줄 전체가 강조면 크게(끝 장면 ‘한번 시작해 보자구!’)
    var p = node("p", "it-line" + (l.who ? "" : " it-nar") + (shout ? " it-shout" : ""));
    if (withName && l.who) p.appendChild(node("b", "it-who", l.who));
    rich(p, l.t);
    p.style.animationDelay = (0.25 + k * 0.9) + "s";
    return p;
  }
  /* 글이 칸을 넘치면 글씨를 줄인다 */
  function fit(el, px, min) {
    el.style.fontSize = px + "px";
    while (px > min && (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)) { px -= 1; el.style.fontSize = px + "px"; }
  }

  /* 그림이 놓인 자리(가로세로 비율을 지키며 가운데)를 재고 대사를 얹는다 */
  function layout() {
    var f = FRAMES[idx];
    if (!f) return;
    talk.textContent = "";
    var W = stage.clientWidth, H = stage.clientHeight;
    var w = Math.min(W, H * 16 / 9), h = w * 9 / 16, x0 = (W - w) / 2, y0 = (H - h) / 2;
    var wide = w >= 760;                 // 말풍선 안에 글을 넣을 만큼 큰 화면
    var below = (H - h) / 2 >= 110;      // 그림 아래에 자막 자리가 있음(휴대폰 세로)
    var cap = [], k = 0;

    if (f.mid) {
      var mid = node("div", "it-mid");
      f.lines.forEach(function (l) { mid.appendChild(line(l, k++, false)); });
      mid.style.left = x0 + "px"; mid.style.width = w + "px"; mid.style.top = y0 + "px"; mid.style.height = h + "px";
      mid.style.fontSize = Math.max(18, Math.min(40, h * 0.06)) + "px";
      talk.appendChild(mid);
      return;
    }
    f.lines.forEach(function (l) {
      if (!l.b) { cap.push(l); return; }
      var bub = node("div", "it-bubble");
      bub.style.left = (x0 + w * l.b[0] / 100) + "px";
      bub.style.top = (y0 + h * l.b[1] / 100) + "px";
      bub.style.width = (w * l.b[2] / 100) + "px";
      bub.style.height = (h * l.b[3] / 100) + "px";
      if (wide) {
        var p = line(l, k++, false); p.className += " it-in";
        bub.appendChild(p); talk.appendChild(bub);
        fit(bub, Math.round(h * 0.034), 11);
      } else {
        /* 휴대폰: 그려진 말풍선이 너무 작아 글이 안 들어간다 → 같은 자리에 조금 큰 말풍선을 덮어 그려 대사를 넣는다
           (2026-11-28 대표님: 말풍선에 이름만 있으면 안 됨 · 자막으로 따로 빼지 않음) */
        var c = l.c || l.b;
        var cw = w * c[2] / 100, ch = h * c[3] / 100, cx = x0 + w * (c[0] + c[2] / 2) / 100, cy = y0 + h * (c[1] + c[3] / 2) / 100;
        var gw = Math.min(w * 0.5, Math.max(cw * 1.12 + 6, 118));      // 그려진 말풍선 테두리까지 덮게 조금 크게
        bub.className += " it-grow";
        bub.style.left = Math.max(x0 + 1, Math.min(x0 + w - gw - 1, cx - gw / 2)) + "px";
        bub.style.width = gw + "px";
        bub.style.height = ""; bub.style.minHeight = (ch * 1.12 + 6) + "px";
        bub.style.fontSize = (w >= 500 ? 13 : 11.5) + "px";
        var q = line(l, k++, false); q.className += " it-in";
        bub.appendChild(q); talk.appendChild(bub);
        var gh = bub.offsetHeight;                                     // 글 길이에 따라 높이가 정해진 뒤 가운데를 맞춘다
        bub.style.top = Math.max(y0 + 1, Math.min(y0 + h - gh - 1, cy - gh / 2)) + "px";
      }
    });
    if (!cap.length) return;
    var box;
    if (f.side && wide) {
      box = node("div", "it-side");
      box.style.left = (x0 + w * 0.62) + "px"; box.style.width = (w * 0.34) + "px";
      box.style.top = (y0 + h * 0.12) + "px"; box.style.height = (h * (f.last ? 0.5 : 0.76)) + "px";
      cap.forEach(function (l) { box.appendChild(line(l, k++, true)); });
      talk.appendChild(box);
      fit(box, Math.round(h * 0.042), 12);
      return;
    }
    box = node("div", "it-cap" + (below ? " it-below" : ""));
    cap.forEach(function (l) { box.appendChild(line(l, k++, true)); });
    if (below) {
      box.style.left = "16px"; box.style.right = "16px"; box.style.top = (y0 + h + 14) + "px";
    } else {
      box.style.left = (x0 + w * 0.05) + "px"; box.style.width = (w * 0.9) + "px";
      box.style.bottom = (H - (y0 + h * 0.965)) + "px";
      box.style.fontSize = Math.max(14, Math.min(30, h * 0.036)) + "px";
    }
    talk.appendChild(box);
  }

  function show(n) {
    idx = n;
    clearTimeout(timer);
    var f = FRAMES[n];
    img.classList.remove("on");
    talk.textContent = "";
    var pre = new Image();
    pre.onload = pre.onerror = function () {
      if (idx !== n) return;
      img.src = f.img;
      bg.style.backgroundImage = 'url("' + f.img + '")';
      img.style.animationName = "none";
      void img.offsetWidth;                                  // 애니메이션을 처음부터 다시
      var still = f.side || f.lines.some(function (l) { return l.b; });   // 말풍선 · 옆글 장은 움직이지 않는다(자리가 어긋나지 않게)
      img.style.animationName = still ? "none" : (n % 2 ? "introZoomOut" : "introZoomIn");
      img.classList.add("on");
      layout();
    };
    pre.src = f.img;
    var nx = FRAMES[n + 1];
    if (nx) { var im = new Image(); im.src = nx.img; }      // 다음 장면 미리 받기
    bar.style.width = ((n + 1) / N * 100) + "%";
    count.textContent = (n + 1) + " / " + N;
    end.hidden = !f.last || LECTURE;
    if (f.last && window.RN_TRACK) window.RN_TRACK("story_end");
    hint.hidden = !!f.last;
    if (!LECTURE && !f.last) timer = setTimeout(next, f.ms);
  }
  window.addEventListener("resize", function () { if (!root.hidden) layout(); });

  function next() { if (idx < N - 1) show(idx + 1); }
  function prev() { if (idx > 0) show(idx - 1); }

  function open() {
    root.hidden = false;
    root.classList.remove("out");
    document.body.classList.add("intro-on");
    if (window.RN_TRACK) window.RN_TRACK("story_start");
    show(0);
    var skip = root.querySelector(".intro-skip");
    if (skip && !LECTURE) skip.focus();
  }
  function close(hash) {
    clearTimeout(timer);
    if (window.RN_TRACK) window.RN_TRACK("story_close", { n: idx + 1 });
    markSeen();
    root.classList.add("out");
    document.body.classList.remove("intro-on");
    setTimeout(function () { root.hidden = true; }, 500);
    if (hash) location.hash = hash;
  }

  var skipBtn = root.querySelector(".intro-skip");
  if (skipBtn) skipBtn.addEventListener("click", function (e) { e.stopPropagation(); if (LECTURE) show(0); else close(); });
  stage.addEventListener("click", function (e) {
    if (e.target.closest(".intro-end")) return;
    next();
  });
  Array.prototype.forEach.call(root.querySelectorAll("[data-intro-go]"), function (b) {
    b.addEventListener("click", function () { close(b.getAttribute("data-intro-go") || null); });
  });
  document.addEventListener("keydown", function (e) {
    if (root.hidden) return;
    if (e.key === "Escape") { if (!LECTURE) close(); }
    else if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown" || e.key === "Enter") { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
    else if (e.key === "Home") show(0);
    else if ((e.key === "f" || e.key === "F") && LECTURE) {
      if (document.fullscreenElement) document.exitFullscreen(); else if (root.requestFullscreen) root.requestFullscreen();
    }
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-intro-replay]"), function (b) {
    b.hidden = false;
    b.addEventListener("click", function (e) { e.preventDefault(); open(); });
  });

  // 사이트에서는 자동으로 틀지 않는다(메뉴의 ‘스토리’). 강의용 화면(story.html)은 열자마자 시작한다.
  if (LECTURE) open();
})();
