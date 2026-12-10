/* 앱 안 브라우저(네이버 · 인스타그램 · 카카오톡 등) 안내 띠 · 2026-12-10
   - 블로그 독자는 대부분 네이버 앱 안에서 리틀리 → 신청 화면으로 들어온다. 앱 안 브라우저에서는 화면이 안 열리거나 멈출 때가 있어
     "사파리 · 크롬으로 열기" 길을 화면 맨 위에 둔다.
   - app.js 와 따로 둔다: app.js 가 멈춰도 이 띠는 뜨게. 머리 바로 위에서 먼저 읽힌다.
   - 안드로이드는 크롬으로 바로 여는 단추, 카카오톡은 카카오톡의 '외부 브라우저로 열기' 주소, 아이폰은 주소 복사 + 메뉴 안내.
   - 크롬으로 넘길 때 주소의 # 뒤(#apply 등)는 쓸 수 없어 ?go=apply 로 바꿔 보내고, 여기서 다시 #apply 로 되돌린다. */
(function () {
  "use strict";
  // ?go=화면 → #화면 (app.js 가 화면을 고르기 전에)
  try {
    var q = new URLSearchParams(location.search), go = q.get("go");
    if (go && /^[a-z]{2,12}$/.test(go) && !location.hash) {
      q.delete("go");
      var qs = q.toString();
      history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "") + "#" + go);
    }
  } catch (e) { /* 못 바꿔도 첫 화면이 뜬다 */ }

  var ua = navigator.userAgent || "";
  var app = /NAVER\(inapp/i.test(ua) ? "네이버 앱" : /Instagram/i.test(ua) ? "인스타그램 앱" : /KAKAOTALK/i.test(ua) ? "카카오톡"
    : /FBAN|FBAV|FB_IAB/i.test(ua) ? "페이스북 앱" : /\bLine\//i.test(ua) ? "라인 앱" : /DaumApps/i.test(ua) ? "다음 앱" : "";
  var bar = document.getElementById("inapp");
  if (!app || !bar) return;
  var android = /Android/i.test(ua);

  function here() {   // 지금 주소 · 화면(#)은 ?go= 로
    var q = new URLSearchParams(location.search), h = location.hash.replace(/^#/, "");
    if (/^[a-z]{2,12}$/.test(h)) q.set("go", h);
    var qs = q.toString();
    return location.host + location.pathname + (qs ? "?" + qs : "");
  }
  function full() { return location.protocol + "//" + location.host + location.pathname + location.search + location.hash; }
  function mk(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }

  var msg = mk("p", "inapp-t", app + " 안에서는 화면이 열리지 않거나 멈출 때가 있어요. 그럴 땐 " + (android ? "크롬으로" : "사파리로") + " 열어 주세요.");
  var row = mk("div", "inapp-row");
  if (/KAKAOTALK/i.test(ua)) {
    var k = mk("a", "inapp-btn", (android ? "크롬으로" : "사파리로") + " 열기");
    k.href = "kakaotalk://web/openExternal?url=" + encodeURIComponent(location.protocol + "//" + here());
    row.appendChild(k);
  } else if (android) {
    var a = mk("a", "inapp-btn", "크롬으로 열기");
    a.href = "intent://" + here() + "#Intent;scheme=https;package=com.android.chrome;end";
    row.appendChild(a);
  }
  var copy = mk("button", "inapp-btn inapp-line", "주소 복사");
  copy.type = "button";
  var tip = mk("p", "inapp-tip", android ? "" : "복사한 뒤 사파리 주소창에 붙여 넣어 주세요. 화면의 ··· 메뉴에 '다른 브라우저로 열기'가 있으면 그걸 눌러도 돼요.");
  if (!tip.textContent) tip.hidden = true;
  copy.addEventListener("click", function () {
    var url = full();
    function done(ok) {
      tip.hidden = false;
      tip.textContent = ok ? "주소를 복사했어요. " + (android ? "크롬" : "사파리") + " 주소창에 붙여 넣어 주세요."
        : "복사가 안 되면 이 주소를 길게 눌러 복사해 주세요: " + url;
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(false); }); return; }
    } catch (e) { /* 아래로 */ }
    done(false);
  });
  row.appendChild(copy);
  var x = mk("button", "inapp-x", "닫기"); x.type = "button";
  x.addEventListener("click", function () { bar.hidden = true; });
  row.appendChild(x);
  bar.appendChild(msg); bar.appendChild(row); bar.appendChild(tip);
  bar.hidden = false;
})();
