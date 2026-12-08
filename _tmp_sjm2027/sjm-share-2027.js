/* 시절마디 — 2027 신년운세 한 줄 카드 (2026-12-08)
 *
 * 2027 결과 화면에서 한 줄을 그림 한 장으로 만들어 카톡·문자로 보낸다.
 * 원칙
 * - 새로 계산하지 않는다. 화면에 이미 나온 한 줄과 '먼저 할 한 가지'만 읽는다.
 * - 이름·생년월일·태어난 시각은 그림에도 문구에도 넣지 않는다.
 * - 받은 사람이 바로 들어오도록 UTM이 붙은 주소를 함께 보낸다.
 * - 결과가 다시 그려져도 조각은 하나만 남는다.
 */
(function () {
  "use strict";

  var ID = "sjm-share-2027";
  var STYLE_ID = "sjm-share-2027-style";
  var PAGE = "/year-2027";
  var CAMPAIGN = "year2027_share";
  var state = { busy: false, lastKey: "" };

  function q(sel, root) { return (root || document).querySelector(sel); }
  function txt(node) { return node && node.textContent ? node.textContent.replace(/\s+/g, " ").trim() : ""; }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  /* ── 화면에서 읽기 ─────────────────────────────────────── */
  function readResult() {
    var headline = txt(q("#newyear-headline"));
    if (!headline) return null;
    var label = txt(q("#newyear-sewoon-label"));
    var parts = label.split("·");
    var theme = parts.length > 1 ? parts.slice(1).join("·").trim() : "";
    var title = txt(q("#newyear-result-title"));
    var yearMatch = title.match(/(\d{4})/);
    var topics = Array.prototype.map.call(
      document.querySelectorAll("#newyear-topic-grid article h3"),
      function (h) { return txt(h).replace(/\s*운$/, ""); }
    ).filter(Boolean).slice(0, 5);
    return {
      topics: topics,
      year: yearMatch ? yearMatch[1] : "2027",
      sewoon: parts[0].trim(),
      theme: theme,
      headline: headline,
      opportunity: txt(q("#newyear-opportunity")),
      subtitle: txt(q("#newyear-subtitle"))
    };
  }

  /* ── 주소와 문구 ───────────────────────────────────────── */
  function shareUrl() {
    return location.origin + PAGE +
      "?utm_source=share&utm_medium=card&utm_campaign=" + CAMPAIGN;
  }

  function shareText(rec) {
    var head = rec.year + "년 내 한 줄: " + rec.headline + ".";
    var tail = rec.opportunity ? " 먼저 할 한 가지는 " + rec.opportunity.replace(/[.。]$/, "") + "." : "";
    return head + tail + " 시절마디에서 생년월일로 봤습니다.";
  }

  /* ── 그림 ───────────────────────────────────────────────── */
  var SERIF = "'Sijeolmadi Serif', 'Noto Serif CJK KR', 'Batang', 'AppleMyungjo', 'Noto Serif KR', Georgia, serif";
  var SANS = "'Pretendard', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif";

  function drawCard(rec) {
    var W = 1080, H = 1350;
    var canvas = document.createElement("canvas");
    canvas.width = W; canvas.height = H;
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;

    var bg = ctx.createRadialGradient(W * 0.5, H * 0.34, 60, W * 0.5, H * 0.52, H * 0.88);
    bg.addColorStop(0, "#241d13");
    bg.addColorStop(0.55, "#191511");
    bg.addColorStop(1, "#0f0d0a");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* 아주 옅은 한지 결 */
    ctx.save();
    ctx.globalAlpha = 0.05;
    for (var i = 0; i < 240; i++) {
      var dx = (i * 137.5) % W;
      var dy = (i * 313.7) % H;
      ctx.fillStyle = i % 3 === 0 ? "#e9d9b4" : "#000000";
      ctx.fillRect(dx, dy, 1.4, 1.4);
    }
    ctx.restore();

    /* 테두리 */
    ctx.strokeStyle = "rgba(212,175,55,0.55)";
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 46, W - 92, H - 92);
    ctx.strokeStyle = "rgba(212,175,55,0.18)";
    ctx.lineWidth = 1;
    ctx.strokeRect(60, 60, W - 120, H - 120);

    ctx.textAlign = "center";
    ctx.fillStyle = "#E7DCC6";
    ctx.font = "500 30px " + SERIF;
    ctx.fillText("시절마디", W / 2, 150);
    ctx.fillStyle = "#8d8270";
    ctx.font = "500 15px " + SANS;
    ctx.fillText("S I J E O L M A D I", W / 2, 182);

    ctx.strokeStyle = "rgba(212,175,55,0.35)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(W / 2 - 60, 216); ctx.lineTo(W / 2 + 60, 216); ctx.stroke();

    /* 한 줄 — 이 카드의 주인공 */
    var headSize = 58, headLh = 86, actLh = 50;
    var lines = [];
    [58, 54, 50].some(function (size) {
      ctx.font = "500 " + size + "px " + SERIF;
      var attempt = wrap(ctx, rec.headline, W - 200, 3, true);
      var tail = attempt.length ? attempt[attempt.length - 1] : "";
      lines = attempt;
      headSize = size;
      headLh = Math.round(size * 1.48);
      return attempt.length <= 2 || tail.length >= 4;
    });
    ctx.font = "500 30px " + SERIF;
    var acts = rec.opportunity ? wrap(ctx, rec.opportunity, W - 240, 3, true) : [];

    /* 연도 */
    ctx.fillStyle = "#DBBE78";
    ctx.font = "500 44px " + SERIF;
    ctx.fillText(rec.year + (rec.sewoon ? " " + rec.sewoon + "년" : "년"), W / 2, 306);

    if (rec.theme) {
      ctx.fillStyle = "#8d8270";
      ctx.font = "500 21px " + SANS;
      ctx.fillText(rec.theme, W / 2, 348);
    }

    /* 한 줄은 카드 한가운데에 */
    var headCenter = 552;
    var headTop = headCenter - ((lines.length - 1) * headLh) / 2;
    lines.forEach(function (t, idx) {
      ctx.font = "500 " + headSize + "px " + SERIF;
      ctx.fillStyle = "#F7F0E1";
      ctx.fillText(t, W / 2, headTop + idx * headLh);
    });

    var cursor = headTop + (lines.length - 1) * headLh + 84;

    ctx.strokeStyle = "rgba(212,175,55,0.32)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(W / 2 - 54, cursor); ctx.lineTo(W / 2 + 54, cursor); ctx.stroke();

    if (acts.length) {
      var labelY = cursor + 70;
      ctx.fillStyle = "#C0A472";
      ctx.font = "500 18px " + SANS;
      if ("letterSpacing" in ctx) ctx.letterSpacing = "4px";
      ctx.fillText("먼저 할 한 가지", W / 2, labelY);
      if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";

      acts.forEach(function (t, idx) {
        ctx.font = "500 30px " + SERIF;
        ctx.fillStyle = "#E1D5BF";
        ctx.fillText(t, W / 2, labelY + 56 + idx * actLh);
      });
    }

    /* 이 해에 함께 움직이는 주제 */
    if (rec.topics && rec.topics.length) {
      var keywordY = 992;
      ctx.strokeStyle = "rgba(212,175,55,0.16)";
      ctx.beginPath(); ctx.moveTo(W / 2 - 210, keywordY - 62); ctx.lineTo(W / 2 + 210, keywordY - 62); ctx.stroke();
      ctx.fillStyle = "#8d8270";
      ctx.font = "500 17px " + SANS;
      if ("letterSpacing" in ctx) ctx.letterSpacing = "3px";
      ctx.fillText("함께 움직이는 주제", W / 2, keywordY - 22);
      if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
      ctx.fillStyle = "#CDBB97";
      ctx.font = "500 23px " + SANS;
      ctx.fillText(rec.topics.join("   ·   "), W / 2, keywordY + 26);
    }

    ctx.strokeStyle = "rgba(212,175,55,0.22)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(W / 2 - 70, 1132); ctx.lineTo(W / 2 + 70, 1132); ctx.stroke();

    ctx.fillStyle = "#7f7565";
    ctx.font = "500 19px " + SANS;
    ctx.fillText("내 사주로 읽은 " + rec.year + "년 한 해", W / 2, 1186);

    ctx.fillStyle = "#D9B96A";
    ctx.font = "500 26px " + SANS;
    ctx.fillText("sijeolmadi.kr/year-2027", W / 2, 1234);

    return canvas;
  }

  /* 어절 단위로 줄을 나누고, 한 어절이 폭을 넘으면 글자 단위로 자른다. */
  function wrap(ctx, text, maxWidth, maxLines, ellipsis) {
    var words = String(text || "").split(/\s+/).filter(Boolean);
    var lines = [];
    var cur = "";
    function push() { if (cur) { lines.push(cur); cur = ""; } }
    for (var i = 0; i < words.length; i++) {
      var word = words[i];
      if (ctx.measureText(word).width > maxWidth) {
        push();
        var chunk = "";
        for (var c = 0; c < word.length; c++) {
          if (ctx.measureText(chunk + word.charAt(c)).width > maxWidth) {
            lines.push(chunk);
            chunk = "";
          }
          chunk += word.charAt(c);
        }
        cur = chunk;
        continue;
      }
      var next = cur ? cur + " " + word : word;
      if (ctx.measureText(next).width <= maxWidth || !cur) { cur = next; continue; }
      push();
      cur = word;
    }
    push();
    if (lines.length > maxLines) {
      lines = lines.slice(0, maxLines);
      if (ellipsis) lines[maxLines - 1] = lines[maxLines - 1].replace(/.$/, "…");
    }
    return lines;
  }

  function toBlob(canvas) {
    return new Promise(function (resolve) {
      if (canvas.toBlob) canvas.toBlob(function (b) { resolve(b); }, "image/png", 0.94);
      else resolve(null);
    });
  }

  /* ── 화면 조각 ──────────────────────────────────────────── */
  function css(body) { return "#" + ID + " " + body; }

  var STYLE = [
    "#" + ID + "{margin:26px 0 6px;padding:22px 20px 20px;border:1px solid rgba(212,175,55,.24);border-radius:18px;background:linear-gradient(180deg,#1b1711 0%,#131110 100%);color:#F2EDE4}",
    css(".s27-grid{display:grid;grid-template-columns:1fr;grid-template-areas:'copy' 'preview' 'act';gap:0}"),
    css(".s27-copy{grid-area:copy}"),
    css("h2{margin:0;font-family:'Batang','AppleMyungjo','Noto Serif KR','Noto Serif CJK KR',Georgia,serif;font-size:21px;line-height:1.5;letter-spacing:-.01em;color:#FBF6EC;word-break:keep-all}"),
    css(".s27-sub{margin:7px 0 0;font-size:12.5px;line-height:1.7;color:#A39885;word-break:keep-all}"),
    css(".s27-preview{grid-area:preview;display:flex;justify-content:center;margin:18px 0 4px}"),
    css("canvas{display:block;width:100%;max-width:286px;height:auto;border-radius:10px;border:1px solid rgba(212,175,55,.18);box-shadow:0 14px 30px rgba(0,0,0,.45)}"),
    css(".s27-act{grid-area:act}"),
    css(".s27-actions{display:flex;gap:8px;margin-top:16px;flex-wrap:wrap;justify-content:flex-start}"),
    css("button{appearance:none;font:inherit;cursor:pointer;border-radius:12px;padding:13px 16px;font-size:14px;font-weight:800;line-height:1;border:1px solid transparent;white-space:nowrap}"),
    css(".s27-primary{flex:0 1 auto;min-width:196px;background:#D4AF37;color:#171512;border-color:#D4AF37}"),
    css(".s27-quiet{flex:0 1 auto;background:transparent;color:#D9B96A;border-color:rgba(212,175,55,.45)}"),
    css("button:hover{filter:brightness(1.06)}"),
    css("button:focus-visible{outline:2px solid #E7DCC6;outline-offset:2px}"),
    css("button:disabled{opacity:.55;cursor:default}"),
    css(".s27-status{flex:1 1 100%;margin:10px 0 0;font-size:12.5px;line-height:1.65;color:#D9B96A}"),
    css(".s27-status:empty{display:none}"),
    css(".s27-fine{margin:10px 0 0;font-size:11.5px;line-height:1.7;color:#7f7668;word-break:keep-all}"),
    "#sjm-share-2027-in{border:1px solid rgba(212,175,55,.28);border-radius:14px;background:rgba(212,175,55,.06);padding:12px 14px;margin:16px 0 0;display:flex;gap:10px;align-items:center;justify-content:space-between}",
    "#sjm-share-2027-in p{margin:0;font-size:12.5px;line-height:1.6;color:#D6C9AE;word-break:keep-all}",
    "#sjm-share-2027-in button{appearance:none;border:0;background:none;color:#9c9081;font:inherit;font-size:16px;cursor:pointer;line-height:1;padding:4px}",
    "@media(min-width:760px){" + css(".s27-grid{grid-template-columns:288px 1fr;grid-template-areas:'preview copy' 'preview act';column-gap:34px;align-items:start}") + css(".s27-preview{margin:0;align-self:center}") + css(".s27-act{align-self:center}") + "}",
    "@media(max-width:520px){#" + ID + "{padding:18px 15px 16px}" + css("h2{font-size:19px}") + css(".s27-primary{flex:1 1 100%}") + css(".s27-quiet{flex:1 1 0}") + "}",
    "@media print{#" + ID + "{display:none}}"
  ].join("");

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = STYLE;
    document.head.appendChild(style);
  }

  function setStatus(node, message) { if (node) node.textContent = message || ""; }

  function track(name, props) {
    try {
      if (window.posthog && typeof window.posthog.capture === "function") window.posthog.capture(name, props || {});
    } catch (e) {}
  }

  function build(rec) {
    var box = document.createElement("section");
    box.id = ID;
    box.setAttribute("aria-labelledby", "sjm-share-2027-title");

    var grid = el("div", "s27-grid");

    var copyCol = el("div", "s27-copy");
    var h2 = el("h2", "", "이 한 줄, 보내 볼까요");
    h2.id = "sjm-share-2027-title";
    copyCol.appendChild(h2);
    copyCol.appendChild(el("p", "s27-sub", "지금 화면의 한 줄만 담은 카드예요. 이름과 생년월일은 넣지 않아요."));
    grid.appendChild(copyCol);

    var preview = el("div", "s27-preview");
    var canvas = drawCard(rec);
    if (canvas) preview.appendChild(canvas);
    grid.appendChild(preview);

    var act = el("div", "s27-act");
    var actions = el("div", "s27-actions");
    var primary = button("s27-primary", "카톡으로 보내기");
    var save = button("s27-quiet", "카드 저장");
    var copy = button("s27-quiet", "링크 복사");
    actions.appendChild(primary);
    actions.appendChild(save);
    actions.appendChild(copy);
    act.appendChild(actions);

    var status = el("p", "s27-status");
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    act.appendChild(status);
    act.appendChild(el("p", "s27-fine", "받은 분은 자기 생년월일로 바로 볼 수 있어요."));
    grid.appendChild(act);

    box.appendChild(grid);
    box.__s27 = { canvas: canvas, rec: rec };

    refreshWithBrandFont(rec, box, preview);

    primary.addEventListener("click", function () { sendCard(box, primary, status); });
    save.addEventListener("click", function () { saveCard(box, save, status); });
    copy.addEventListener("click", function () { copyLink(box, copy, status); });
    return box;
  }

  /* 브랜드 서체가 늦게 도착하면 미리보기 카드를 한 번 다시 그린다. */
  function refreshWithBrandFont(rec, box, preview) {
    if (!document.fonts || !document.fonts.load) return;
    document.fonts.load("500 58px 'Sijeolmadi Serif'", rec.headline + (rec.opportunity || ""))
      .then(function () {
        var fresh = drawCard(rec);
        if (!fresh) return;
        box.__s27.canvas = fresh;
        var old = preview.querySelector("canvas");
        if (old) preview.replaceChild(fresh, old);
        else preview.appendChild(fresh);
      })
      .catch(function () {});
  }

  function node(tag, cls, text) { return el(tag, cls, text); }
  function button(cls, text) {
    var b = el("button", cls, text);
    b.type = "button";
    return b;
  }

  function cardBlob(box) {
    var canvas = box.__s27 && box.__s27.canvas;
    if (!canvas) return Promise.resolve(null);
    return toBlob(canvas);
  }

  function sendCard(box, btn, status) {
    if (state.busy) return;
    state.busy = true;
    btn.disabled = true;
    setStatus(status, "카드를 만드는 중이에요.");
    cardBlob(box).then(function (blob) {
      state.busy = false;
      btn.disabled = false;
      if (!blob) {
        setStatus(status, "카드를 만들지 못했어요. 링크 복사를 써 주세요.");
        return;
      }
      var file = null;
      try { file = new File([blob], "sijeolmadi-2027.png", { type: "image/png" }); } catch (e) { file = null; }
      var text = shareText(box.__s27.rec);
      var url = shareUrl();
      if (file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], text: text })
          .then(function () { setStatus(status, "보냈어요."); track("share_card_2027", { channel: "files" }); })
          .catch(function (err) {
            if (err && err.name === "AbortError") { setStatus(status, ""); return; }
            download(blob, status);
          });
        return;
      }
      if (navigator.share) {
        copyText(text + "\n" + url, function () {});
        navigator.share({ title: "2027년 내 한 해", text: text, url: url })
          .then(function () { setStatus(status, "보냈어요."); track("share_card_2027", { channel: "url" }); })
          .catch(function (err) {
            if (err && err.name === "AbortError") { setStatus(status, ""); return; }
            download(blob, status);
          });
        return;
      }
      download(blob, status);
      copyText(text + "\n" + url, function (ok) {
        setStatus(status, ok
          ? "카드를 저장하고 문구도 복사했어요. 카톡에 사진과 함께 붙여 보내세요."
          : "카드를 저장했어요. 카톡에 사진으로 붙여 보내세요.");
      });
    });
  }

  function saveCard(box, btn, status) {
    if (state.busy) return;
    cardBlob(box).then(function (blob) {
      if (!blob) { setStatus(status, "카드를 만들지 못했어요."); return; }
      download(blob, status);
    });
  }

  function download(blob, status) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "sijeolmadi-2027.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    setStatus(status, "카드를 저장했어요. 카톡에 사진으로 붙여 보내세요.");
    track("share_card_2027", { channel: "download" });
  }

  function copyLink(box, btn, status) {
    var label = btn.textContent;
    copyText(shareText(box.__s27.rec) + "\n" + shareUrl(), function (ok) {
      setStatus(status, ok
        ? "링크와 문구를 복사했어요. 붙여넣어 보내 주세요."
        : "복사가 막혀 있어요. 주소창의 sijeolmadi.kr 주소를 복사해 주세요.");
      if (ok) {
        btn.textContent = "복사했어요";
        window.setTimeout(function () { btn.textContent = label; }, 2000);
        track("share_link_2027", {});
      }
    });
  }

  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }).catch(function () { done(legacyCopy(text)); });
      return;
    }
    done(legacyCopy(text));
  }

  function legacyCopy(text) {
    var area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "-1000px";
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  /* ── 붙이기 ─────────────────────────────────────────────── */
  function place() {
    var screen = q("#newyear-result-screen");
    if (!screen || screen.classList.contains("hidden")) return;
    var rec = readResult();
    if (!rec) return;
    var key = rec.year + "|" + rec.headline;
    var host = q(".newyear-action-card", screen);
    var existing = document.getElementById(ID);
    if (existing && state.lastKey === key) return;
    if (existing) existing.remove();
    var card = build(rec);
    state.lastKey = key;
    if (host && host.parentElement) host.parentElement.insertBefore(card, host.nextSibling);
    else screen.insertBefore(card, screen.firstChild);
  }

  /* 공유 링크로 들어온 사람에게 한 줄 */
  function inbound() {
    var params;
    try { params = new URLSearchParams(location.search); } catch (e) { return; }
    if (params.get("utm_source") !== "share") return;
    if (document.getElementById("sjm-share-2027-in")) return;
    var host = q("#newyear-input-screen") || q("main");
    if (!host) return;
    var box = document.createElement("div");
    box.id = "sjm-share-2027-in";
    box.appendChild(el("p", "", "공유받은 2027 카드로 오셨네요. 내 생년월일로도 바로 볼 수 있어요."));
    var close = el("button", "", "×");
    close.type = "button";
    close.setAttribute("aria-label", "안내 닫기");
    close.addEventListener("click", function () { box.remove(); });
    box.appendChild(close);
    var hero = q(".newyear-hero", host);
    if (hero && hero.parentElement) hero.parentElement.insertBefore(box, hero.nextSibling);
    else host.insertBefore(box, host.firstChild);
  }

  function watch() {
    if (typeof MutationObserver !== "function") { place(); return; }
    var pending = false;
    var observer = new MutationObserver(function () {
      if (pending) return;
      pending = true;
      requestAnimationFrame(function () { pending = false; place(); });
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden"] });
  }

  function start() {
    if (!q("#newyear-result-screen")) return;
    ensureStyle();
    inbound();
    place();
    watch();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
