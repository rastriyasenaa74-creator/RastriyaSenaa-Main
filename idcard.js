/* ID card ko PNG image ke roop mein download karna */
function downloadCard(card, btn) {
  var q = function (s) { return card.querySelector(s); };
  var txt = function (s) { var e = q(s); return e ? e.textContent.trim() : ""; };
  function load(src) {
    return new Promise(function (ok) {
      if (!src) return ok(null);
      var m = src.match(/drive\.google\.com\/.*[?&]id=([\w-]+)/);
      if (m) src = "https://lh3.googleusercontent.com/d/" + m[1] + "=w600";
      var i = new Image();
      if (!/^data:/.test(src)) i.crossOrigin = "anonymous";
      i.onload = function () { ok(i); };
      i.onerror = function () { ok(null); };
      i.src = src;
    });
  }
  var ph = q("img.photo") || q(".photo img"), lg = q(".brand img");
  if (btn) btn.disabled = true;
  Promise.all([load(lg && lg.src), load(ph && ph.src)]).then(function (r) {
    if (btn) btn.disabled = false;
    var logo = r[0], photo = r[1];
    if (ph && !photo) { alert("Photo download mein nahi aa paayi. Print button dabakar 'Save as PDF' chunein."); return; }
    var W = 340, H = 540, c = document.createElement("canvas"), x = c.getContext("2d");
    c.width = W * 3; c.height = H * 3; x.scale(3, 3);
    var BLUE = "#0145ab", RED = "#e31b23", GOLD = "#f4bd22";
    function box(a, b, w, h, col) { x.fillStyle = col; x.fillRect(a, b, w, h); }
    function t(s, a, b, size, col, weight, align, max) {
      x.fillStyle = col; x.textAlign = align || "center";
      x.font = (weight || "bold") + " " + size + "px Arial, sans-serif";
      x.fillText(s, a, b, max || W - 30);
    }
    function oval(cx, cy, rx, ry, col) { x.fillStyle = col; x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, 7); x.fill(); }
    box(0, 0, W, H, "#fff"); box(0, 0, W, 158, BLUE);
    x.save(); x.beginPath(); x.rect(0, 0, W, 192); x.clip();
    oval(170, 158, 204, 34, GOLD); oval(170, 162, 204, 32, RED); x.restore();
    if (logo) x.drawImage(logo, 45, 14, 54, 54);
    t("RastriyaSenaa", 109, 38, 20, "#fff", "bold", "left", 210);
    t("मानव जन कल्याण समिति", 109, 57, 11, GOLD, "normal", "left", 210);
    t("MEMBERSHIP IDENTITY CARD", 170, 90, 10, "#ddd", "normal");
    if (logo) { x.globalAlpha = 0.07; x.drawImage(logo, 75, 290, 190, 190); x.globalAlpha = 1; }
    oval(170, 164, 63, 63, GOLD); oval(170, 164, 60, 60, "#fff");
    if (photo) {
      var s = Math.min(photo.width, photo.height);
      x.save(); x.beginPath(); x.arc(170, 164, 56, 0, 7); x.clip();
      x.drawImage(photo, (photo.width - s) / 2, (photo.height - s) / 2, s, s, 114, 108, 112, 112);
      x.restore();
    }
    t(txt(".name").toUpperCase(), 170, 258, 22, BLUE);
    var post = txt(".post"); x.font = "bold 13px Arial, sans-serif";
    var pw = Math.min(x.measureText(post).width + 36, 300);
    box(170 - pw / 2, 269, pw, 22, RED); t(post, 170, 285, 13, "#fff");
    x.strokeStyle = RED; x.lineWidth = 2; x.setLineDash([5, 4]); x.strokeRect(19, 302, 302, 32); x.setLineDash([]);
    t(txt(".id"), 170, 323, 15, BLUE);
    var dt = card.querySelectorAll("dt"), dd = card.querySelectorAll("dd");
    for (var n = 0; n < dt.length; n++) {
      t(dt[n].textContent, 20, 362 + n * 22, 12, "#777", "bold", "left", 95);
      t(dd[n].textContent, 128, 362 + n * 22, 12, BLUE, "bold", "left", 192);
    }
    box(0, 490, 113, 7, "#ff9933"); box(227, 490, 113, 7, "#138808");
    box(0, 497, W, 43, BLUE); t("JAI BHIM · JAI SAMVIDHAN", 170, 523, 12, "#fff");
    var name = "ID-Card-" + (txt(".id").replace(/[^\w-]/g, "") || "member") + ".png";
    c.toBlob(function (blob) {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
    }, "image/png");
  });
}
