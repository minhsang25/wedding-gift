/* Marriage: A User Manual — behaviour.
   All text/photos come from config.js; you shouldn't need to edit this file. */
(function () {
  "use strict";

  var C = window.WEDDING_CONFIG || {};
  var $ = function (sel) { return document.querySelector(sel); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Helpers ---------------- */
  // Lower-case, strip Vietnamese accents (incl. đ), collapse spaces
  function normalize(str) {
    return String(str || "")
      .replace(/[đĐ]/g, "d")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }
  function fill(text) {
    return String(text == null ? "" : text)
      .replace(/\{bride\}/g, C.brideName || "")
      .replace(/\{groom\}/g, C.groomName || "")
      .replace(/\{from\}/g, fromName());
  }
  // Your name for the current language (text.<lang>.fromName), else the top-level fromName
  function fromName() {
    var T = C.text || {};
    var l = (typeof lang === "string") ? lang : "en";
    return (T[l] && T[l].fromName) || C.fromName || "";
  }
  function setText(sel, text) {
    var el = $(sel);
    if (el) el.textContent = fill(text);
  }
  function swapForGif(boxSel, src, alt) {
    if (!src) return;
    var box = $(boxSel), img = document.createElement("img");
    img.src = src; img.alt = alt || "";
    box.innerHTML = "";
    box.appendChild(img);
  }

  /* ---------------- Language (EN / VI) ---------------- */
  var LANGS = ["en", "vi"];
  var lang = (function () {
    var saved = null;
    try { saved = window.localStorage.getItem("weddingLang"); } catch (e) {}
    if (LANGS.indexOf(saved) !== -1) return saved;
    return LANGS.indexOf(C.defaultLanguage) !== -1 ? C.defaultLanguage : "en";
  })();

  // Text for the current language, falling back to English, then to old flat config keys
  function t(key, fallback) {
    var T = C.text || {};
    var v = (T[lang] && T[lang][key] != null) ? T[lang][key]
          : (T.en && T.en[key] != null) ? T.en[key]
          : (C[key] != null ? C[key] : fallback);
    return fill(v);
  }
  function tList(key) {
    var T = C.text || {};
    var v = (T[lang] && T[lang][key]) || (T.en && T.en[key]) || [];
    return v.map(fill);
  }
  function setT(sel, key, fallback) {
    var el = $(sel);
    if (el) el.textContent = t(key, fallback);
  }

  // Gallery (built once; captions follow the language)
  (C.galleryPhotos || []).forEach(function (src) {
    var fig = document.createElement("figure");
    fig.className = "moment reveal";
    var img = document.createElement("img");
    img.src = src;
    img.loading = "lazy";
    fig.appendChild(img);
    fig.appendChild(document.createElement("figcaption"));
    $("#gallery").appendChild(fig);
  });

  function applyTexts() {
    document.documentElement.lang = lang;
    document.title = t("pageTitle", "Marriage: A User Manual 💍");

    setT("#landingKicker", "landingKicker");
    setT("#landingTitle", "landingTitle", "Marriage: A User Manual");
    setT("#landingSubtitle", "landingSubtitle");
    setT("#openText", "openButtonText", "Open");

    setT("#namesTitle", "namesTitle", "Enter your name");
    setT("#labelGroom", "groomLabel", "Groom");
    setT("#labelBride", "brideLabel", "Bride");
    setT("#btnNames", "namesButtonText", "Continue");
    setT("#incorrectTitle", "incorrectTitle", "Incorrect");
    setT("#incorrectMessage", "incorrectMessage", "Incorrect, please try again!");
    setT("#helpMessage", "helpMessage");
    document.querySelectorAll("[data-close]").forEach(function (b) { b.textContent = t("tryAgainText", "Try again"); });

    setT("#surpriseSign", "surpriseSign", "Surprise?");
    setT("#warningText", "warningText", "Warning");
    setT("#noGuideTitle", "noGuideTitle");
    setT("#noGuideMessage", "noGuideMessage");
    setT("#noGuideDedication", "noGuideDedication");

    setT("#letterKicker", "letterKicker");
    setT("#letterGreeting", "letterGreeting");
    setT("#letterHeadline", "letterHeadline");
    setT("#letterBody", "letterBody");
    setT("#letterSignoff", "letterSignoff");
    setText("#letterFrom", fromName());

    setT("#endingText", "endingText");
    setT("#btnRestart", "restartButtonText", "Back to start");

    var label = t("galleryLabel", "Our favorite moments");
    var captions = tList("galleryCaptions");
    document.querySelectorAll("#gallery .moment").forEach(function (fig, i) {
      var text = captions[i] || label;
      fig.querySelector("img").alt = text;
      fig.querySelector("figcaption").textContent = text;
    });

    document.querySelectorAll("#langSwitch [data-lang]").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  document.querySelectorAll("#langSwitch [data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.getAttribute("data-lang");
      try { window.localStorage.setItem("weddingLang", lang); } catch (e) {}
      applyTexts();
    });
  });

  // Things that don't depend on the language
  [["#headGroom", C.groomHead], ["#headBride", C.brideHead]].forEach(function (h) {
    var el = $(h[0]);
    if (!el) return;
    if (h[1]) el.setAttribute("href", h[1]);
    else el.style.display = "none"; // "" → plain drawn head
  });
  var phone = $("#helpPhone");
  if (C.helpPhone) {
    phone.textContent = C.helpPhone;
    phone.href = "tel:" + String(C.helpPhone).replace(/[^\d+]/g, "");
  } else {
    phone.hidden = true;
  }
  swapForGif("#incorrectGifBox", C.incorrectGif, "");
  swapForGif("#helpGifBox", C.helpGif, "");

  applyTexts();

  /* ---------------- Twinkling star background ---------------- */
  (function stars() {
    var cv = $("#stars"), ctx = cv.getContext("2d");
    var W = 0, H = 0, list = [], shooting = null, nextShoot = 3000;

    function build() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = Math.max(window.innerHeight, window.screen ? window.screen.height : 0);
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(240, (W * H) / 4500));
      list = [];
      for (var i = 0; i < n; i++) {
        var big = Math.random() < 0.08;
        list.push({
          x: Math.random() * W,
          y: Math.random() * H,
          r: big ? 1.4 + Math.random() * 1.2 : 0.35 + Math.random() * 0.9,
          p: Math.random() * Math.PI * 2,
          s: 0.5 + Math.random() * 2.2,
          c: Math.random() < 0.3 ? "#e6cf9f" : "#ffffff",
          big: big
        });
      }
    }

    function draw(t) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < list.length; i++) {
        var s = list[i];
        var a = reduceMotion ? 0.7 : 0.12 + 0.88 * (0.5 + 0.5 * Math.sin((t / 1000) * s.s + s.p));
        ctx.globalAlpha = a;
        ctx.fillStyle = s.c;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.big && a > 0.7) { // sparkle cross on the bright ones
          ctx.globalAlpha = ((a - 0.7) / 0.3) * 0.8;
          ctx.strokeStyle = s.c;
          ctx.lineWidth = 0.7;
          var L = s.r * 5;
          ctx.beginPath();
          ctx.moveTo(s.x - L, s.y); ctx.lineTo(s.x + L, s.y);
          ctx.moveTo(s.x, s.y - L); ctx.lineTo(s.x, s.y + L);
          ctx.stroke();
        }
      }

      // occasional shooting star
      if (!reduceMotion) {
        if (!shooting && t > nextShoot) {
          shooting = { x: Math.random() * W * 0.7, y: Math.random() * H * 0.35, start: t };
          nextShoot = t + 5000 + Math.random() * 7000;
        }
        if (shooting) {
          var k = (t - shooting.start) / 900;
          if (k >= 1) shooting = null;
          else {
            var hx = shooting.x + k * 260, hy = shooting.y + k * 130;
            var g = ctx.createLinearGradient(hx - 90, hy - 45, hx, hy);
            g.addColorStop(0, "rgba(255,255,255,0)");
            g.addColorStop(1, "rgba(255,244,220," + (1 - k) + ")");
            ctx.globalAlpha = 1;
            ctx.strokeStyle = g;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(hx - 90, hy - 45);
            ctx.lineTo(hx, hy);
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      if (!reduceMotion) requestAnimationFrame(draw);
    }

    build();
    var lastW = W;
    window.addEventListener("resize", function () {
      // mobile address bars change the height while scrolling; only rebuild on width change
      if (window.innerWidth !== lastW) {
        lastW = window.innerWidth;
        build();
        if (reduceMotion) draw(0);
      }
    });
    requestAnimationFrame(draw);
  })();

  /* ---------------- Screen navigation ---------------- */
  var current = $("#screen-tv");
  var busy = false;

  function showScreen(id) {
    var next = document.getElementById(id);
    if (!next || next === current || busy) return;
    busy = true;
    var prev = current;
    onLeave(prev.id);
    prev.classList.remove("is-active");
    prev.setAttribute("aria-hidden", "true");

    setTimeout(function () {
      prev.hidden = true;
      next.hidden = false;
      next.removeAttribute("aria-hidden");
      window.scrollTo(0, 0);
      void next.offsetWidth;
      next.classList.add("is-active");
      current = next;
      busy = false;
      onEnter(id);
    }, reduceMotion ? 0 : 450);
  }

  function onEnter(id) {
    if (id === "screen-tv") tvStart();
    if (id === "screen-names") setTimeout(function () { $("#inputGroom").focus({ preventScroll: true }); }, 50);
    if (id === "screen-gift") confetti(5000);
    observeReveals(document.getElementById(id));
  }
  function onLeave(id) {
    if (id === "screen-tv") tvStop();
  }

  /* ---------------- 1. Vintage TV ---------------- */
  var photos = C.tvPhotos || [];
  var layers = [$("#tvImgA"), $("#tvImgB")];
  var front = 0, photoIdx = -1, tvTimer = null, tvStartTimer = null, tvRunning = false;

  photos.forEach(function (src) { var i = new Image(); i.src = src; }); // preload

  var staticCanvas = $("#tvStatic");
  var sctx = staticCanvas.getContext("2d");
  staticCanvas.width = 160; staticCanvas.height = 120;
  var staticOn = false, staticRaf = null, staticOff = null;

  function drawStatic() {
    var img = sctx.createImageData(160, 120), d = img.data;
    for (var i = 0; i < d.length; i += 4) {
      var v = (Math.random() * 255) | 0;
      d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255;
    }
    sctx.putImageData(img, 0, 0);
    if (staticOn) staticRaf = requestAnimationFrame(drawStatic);
  }
  function staticBurst(ms) {
    if (reduceMotion) return;
    clearTimeout(staticOff);
    staticCanvas.classList.add("is-on");
    if (!staticOn) { staticOn = true; drawStatic(); }
    staticOff = setTimeout(function () {
      staticOn = false;
      cancelAnimationFrame(staticRaf);
      staticCanvas.classList.remove("is-on");
    }, ms);
  }

  function nextPhoto() {
    if (!photos.length) { staticBurst(100000); return; } // no photos → just static
    photoIdx = (photoIdx + 1) % photos.length;
    $("#tvChannel").textContent = "CH " + String(photoIdx + 1).padStart(2, "0");
    var back = layers[1 - front];
    staticBurst(320);
    back.src = photos[photoIdx];
    setTimeout(function () {
      back.classList.add("is-visible");
      layers[front].classList.remove("is-visible");
      front = 1 - front;
    }, 180);
  }

  function tvStart() {
    if (tvRunning) return;
    tvRunning = true;
    staticBurst(1100);
    tvStartTimer = setTimeout(function () {
      nextPhoto();
      var secs = Math.max(2, Number(C.tvSecondsPerPhoto) || 4);
      tvTimer = setInterval(nextPhoto, secs * 1000);
    }, reduceMotion ? 0 : 900);
  }
  function tvStop() {
    tvRunning = false;
    clearTimeout(tvStartTimer);
    clearInterval(tvTimer);
  }

  tvStart();

  $("#btnOpen").addEventListener("click", function () {
    startMusic();
    showScreen("screen-names");
  });

  /* ---------------- 2. Enter your name ---------------- */
  var acceptedBride = (C.acceptedBrideNames || []).map(normalize);
  var acceptedGroom = (C.acceptedGroomNames || []).map(normalize);
  var form = $("#namesForm");
  var modalWrong = $("#modalWrong"), modalHelp = $("#modalHelp");
  var wrongCount = 0, openModalEl = null;
  var helpAfter = Math.max(1, Number(C.helpAfterTries) || 5);

  function openModal(m) {
    openModalEl = m;
    m.hidden = false;
    // restart drawing animations each time the modal opens
    m.querySelectorAll(".x-mark *").forEach(function (el) {
      el.style.animation = "none"; void el.getBoundingClientRect(); el.style.animation = "";
    });
    setTimeout(function () { var b = m.querySelector("[data-close]"); if (b) b.focus(); }, 30);
  }
  function closeModal() {
    if (!openModalEl) return;
    openModalEl.hidden = true;
    openModalEl = null;
    var g = $("#inputGroom"), b = $("#inputBride");
    var okG = acceptedGroom.indexOf(normalize(g.value)) !== -1;
    (okG ? b : g).focus();
    (okG ? b : g).select();
  }
  document.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", closeModal); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var okB = acceptedBride.indexOf(normalize($("#inputBride").value)) !== -1;
    var okG = acceptedGroom.indexOf(normalize($("#inputGroom").value)) !== -1;

    if (okB && okG) {
      wrongCount = 0;
      if (document.activeElement) document.activeElement.blur();
      showScreen("screen-gift");
      return;
    }
    wrongCount++;
    form.classList.remove("shake");
    void form.offsetWidth;
    form.classList.add("shake");
    setTimeout(function () {
      openModal(wrongCount >= helpAfter ? modalHelp : modalWrong);
    }, reduceMotion ? 0 : 450);
  });

  /* ---------------- 3. The gift ---------------- */
  $("#btnWarning").addEventListener("click", function () {
    $("#noGuide").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  });

  var audio = null, toggle = $("#musicToggle");

  // Back to the very beginning
  $("#btnRestart").addEventListener("click", function () {
    $("#inputBride").value = "";
    $("#inputGroom").value = "";
    wrongCount = 0;
    document.querySelectorAll("#screen-gift .reveal").forEach(function (el) { el.classList.remove("is-visible"); });
    showScreen("screen-tv");
  });

  /* ---------------- Reveal on scroll ---------------- */
  var io = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12 })
    : null;

  function observeReveals(root) {
    root.querySelectorAll(".reveal").forEach(function (el) {
      if (io) io.observe(el); else el.classList.add("is-visible");
    });
  }

  /* ---------------- Confetti (hearts, petals, gold) ---------------- */
  function confetti(duration) {
    if (reduceMotion) return;
    var cv = $("#confetti"), ctx = cv.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = window.innerWidth, H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var colors = ["#e05a46", "#e6cf9f", "#c9a96e", "#efe6d4", "#f2a79a", "#ffffff"];
    var count = W < 600 ? 90 : 160;
    var parts = [];
    for (var i = 0; i < count; i++) {
      parts.push({
        x: Math.random() * W,
        y: -20 - Math.random() * H * 0.8,
        s: 5 + Math.random() * 7,
        vx: -0.8 + Math.random() * 1.6,
        vy: 1.6 + Math.random() * 2.6,
        rot: Math.random() * Math.PI * 2,
        vr: -0.08 + Math.random() * 0.16,
        c: colors[(Math.random() * colors.length) | 0],
        heart: Math.random() < 0.35
      });
    }
    function heart(s) {
      ctx.beginPath();
      ctx.moveTo(0, s * 0.3);
      ctx.bezierCurveTo(-s, -s * 0.4, -s * 0.5, -s * 1.1, 0, -s * 0.5);
      ctx.bezierCurveTo(s * 0.5, -s * 1.1, s, -s * 0.4, 0, s * 0.3);
      ctx.fill();
    }
    var start = performance.now();
    function frame(t) {
      var el = t - start;
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = el > duration - 1000 ? Math.max(0, (duration - el) / 1000) : 1;
      parts.forEach(function (p) {
        p.x += p.vx + Math.sin((t + p.y * 10) / 600) * 0.7;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > H + 20 && el < duration - 1500) { p.y = -20; p.x = Math.random() * W; }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.c;
        if (p.heart) heart(p.s);
        else { ctx.beginPath(); ctx.ellipse(0, 0, p.s * 0.45, p.s * 0.8, 0, 0, Math.PI * 2); ctx.fill(); }
        ctx.restore();
      });
      if (el < duration) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, W, H);
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- Optional music ---------------- */
  if (C.music) {
    audio = new Audio(C.music);
    audio.loop = true;
    audio.volume = 0.5;
    toggle.hidden = false;
    toggle.addEventListener("click", function () {
      if (audio.paused) startMusic(true); else { audio.pause(); toggle.classList.remove("is-playing"); }
    });
  }
  var musicStarted = false;
  function startMusic(force) {
    if (!audio || (musicStarted && !force)) return;
    musicStarted = true;
    audio.play().then(function () { toggle.classList.add("is-playing"); }).catch(function () {});
  }
})();
