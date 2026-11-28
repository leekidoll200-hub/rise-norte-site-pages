/* CSP 시험용 사본(/t/)에만 들어가는 ‘막힌 주소’ 표시. 본 화면에는 나가지 않는다(build_deploy.py --test-copy가 넣음).
   방어막(CSP)이 무엇을 막으면 콘솔에 남기고, 화면 맨 아래에 검은 띠로 보여 준다 — 휴대폰에서 대표님이 그대로 찍어 보내시면 된다.
   innerHTML 쓰지 않음(글자만 넣음). */
(function () {
  "use strict";
  var seen = {}, bar = null, list = null, count = 0;
  function show(text) {
    if (!document.body) { document.addEventListener("DOMContentLoaded", function () { show(text); }); return; }
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "csp-report";
      bar.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:99999;max-height:40vh;overflow:auto;" +
        "background:#111;color:#f5d77a;font:12px/1.5 monospace;padding:8px 10px;word-break:break-all";
      var head = document.createElement("div");
      head.textContent = "[시험용] 방어막이 막은 것 — 이 화면을 찍어 보내 주세요";
      head.style.fontWeight = "bold";
      list = document.createElement("div");
      bar.appendChild(head); bar.appendChild(list);
      document.body.appendChild(bar);
    }
    var line = document.createElement("div");
    line.textContent = (++count) + ". " + text;
    list.appendChild(line);
  }
  document.addEventListener("securitypolicyviolation", function (e) {
    var text = (e.effectiveDirective || e.violatedDirective) + " ← " + (e.blockedURI || "(inline)") +
      (e.sourceFile ? " @ " + e.sourceFile.split("/").pop() + ":" + e.lineNumber : "");
    if (seen[text]) return;
    seen[text] = 1;
    if (window.console) console.warn("CSP 막음:", text);
    show(text);
  });
  window.RN_CSP_SEEN = seen;   // PC 시험에서 읽는다
})();
