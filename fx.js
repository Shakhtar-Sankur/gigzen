/* Gigzen — motion layer (styles in fx.css). Decoration only: if this file
 * never loads, every page keeps its layout and all of its text.
 *
 * Visitors who ask for reduced motion, or who have data saver on, get the
 * still page. Animations pause when their part of the page is off screen or
 * the tab is hidden, so a mid-range phone isn't kept busy for nothing.
 */
(function () {
  "use strict";
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var conn = navigator.connection || {};
  var saver = !!conn.saveData;
  var still = calm || saver;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var IO = "IntersectionObserver" in window;
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }

  function seen(el, cb, margin) {
    if (!IO) { cb(); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { cb(); io.disconnect(); } });
    }, { rootMargin: margin || "0px 0px -10% 0px", threshold: 0.1 });
    io.observe(el);
  }

  /* 1. reading progress bar */
  function bar() {
    if (still) return;
    var b = document.createElement("div");
    b.className = "fx-bar"; b.setAttribute("aria-hidden", "true");
    document.body.appendChild(b);
    var ticking = false;
    function draw() {
      var h = document.documentElement.scrollHeight - innerHeight;
      b.style.transform = "scaleX(" + (h > 0 ? Math.min(scrollY / h, 1) : 0) + ")";
      ticking = false;
    }
    addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }, { passive: true });
    addEventListener("resize", draw);
    draw();
  }

  /* 2. headlines word by word. Text nodes are split into spans with
     textContent, so markup inside a heading (the pink word, line breaks)
     stays as it is, and screen readers still get the whole heading. */
  function words() {
    if (still) return;
    $$("main h1, main h2").forEach(function (h) {
      var n = 0;
      (function walk(node) {
        [].slice.call(node.childNodes).forEach(function (c) {
          if (c.nodeType === 3) {
            var parts = c.textContent.split(/(\s+)/), frag = document.createDocumentFragment();
            parts.forEach(function (p) {
              if (!p) return;
              if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
              var s = document.createElement("span");
              s.className = "w"; s.textContent = p; s.style.setProperty("--i", n++);
              frag.appendChild(s);
            });
            node.replaceChild(frag, c);
          } else if (c.nodeType === 1 && c.tagName !== "BR") {
            walk(c);
          }
        });
      })(h);
      h.classList.add("fx-words");
      seen(h, function () { h.classList.add("on"); });
    });
    // never leave a heading invisible if an observer doesn't fire
    setTimeout(function () { $$(".fx-words").forEach(function (h) { h.classList.add("on"); }); }, 2600);
  }

  /* 3. photographs: slow drift, and framed pictures that push in */
  function pictures() {
    if (still) return;
    $$("[data-fx-drift]").forEach(function (el) { el.classList.add("fx-drift"); });
    $$("[data-fx-bgdrift]").forEach(function (el) {
      el.classList.add(el.getAttribute("data-fx-bgdrift") === "x" ? "fx-bgdrift-x" : "fx-bgdrift");
    });
    $$("[data-fx-frame]").forEach(function (el) { el.classList.add("fx-frame"); });
  }

  /* 4. the hero's delivery route: shop pin, a route that draws itself, and a
     rider travelling along it to the door */
  function route() {
    var art = document.querySelector("[data-fx-route]");
    if (!art || still) return;
    var NS = "http://www.w3.org/2000/svg";
    var d = "M12 21 C 30 26, 22 44, 40 50 S 70 52, 66 66 S 84 80, 92 80";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "fx-route"); svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("aria-hidden", "true");
    svg.innerHTML =
      '<path id="fx-path" class="base" d="' + d + '" vector-effect="non-scaling-stroke"/>' +
      '<path class="draw" d="' + d + '" pathLength="1" vector-effect="non-scaling-stroke"/>' +
      '<circle class="pin" cx="12" cy="21" r="1.6" vector-effect="non-scaling-stroke"/>' +
      '<circle class="pin" cx="92" cy="80" r="1.6" vector-effect="non-scaling-stroke"/>' +
      '<circle class="rider" r="1.3" opacity="0"><set attributeName="opacity" to="1" begin="3.2s"/><animateMotion dur="7s" begin="3.2s" repeatCount="indefinite" ' +
      'keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".45 0 .25 1"><mpath href="#fx-path"/></animateMotion></circle>';
    art.appendChild(svg);
    // pause the rider while the hero is off screen
    if (IO) new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations(); });
    }).observe(art);
  }

  /* 5. mouse parallax on the hero's floating shapes and chips (uses the
     separate `translate` property, so their own spin and float keep going) */
  function parallax() {
    var art = document.querySelector("[data-fx-route]");
    if (!art || still || !fine) return;
    var items = $$(".orb, .blob, .chip", art), raf = 0, mx = 0, my = 0;
    var depth = items.map(function (el) { return el.classList.contains("chip") ? 14 : el.classList.contains("blob") ? -22 : -10; });
    art.closest("section").addEventListener("pointermove", function (e) {
      mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(function () {
        items.forEach(function (el, i) { el.style.translate = (mx * depth[i]).toFixed(1) + "px " + (my * depth[i]).toFixed(1) + "px"; });
        raf = 0;
      });
    });
  }

  /* 6. phone screens change like a short product demo. Each phone steps
     through real screenshots of its own app. */
  var SCREENS = {
    "shots/waggle-gig-home.jpg": ["shots/waggle-gig-nav.jpg", "Waggle Gig: the job in hand, with turn-by-turn directions to the shop on a map."],
    "shots/waggle-gig-nav.jpg": ["shots/waggle-gig-home.jpg", "Waggle Gig: the rider online, today's earnings, and a delivery offer with its countdown."],
    "shots/waggle-customer-track.jpg": ["shots/waggle-send.jpg", "Waggle Send: the pickup and delivery codes, and paying the rider by UPI."],
    "shots/waggle-send.jpg": ["shots/waggle-rate.jpg", "Waggle: rating the rider five stars after delivery."],
    "shots/waggle-rate.jpg": ["shots/waggle-customer-track.jpg", "Waggle: the rider on the way with a four-minute countdown, the delivery code, and the route on a map."]
  };
  function screens() {
    if (still) return;
    $$("[data-fx-screens]").forEach(function (stage) {
      var imgs = $$("img", stage).filter(function (i) { return SCREENS[i.getAttribute("src")]; });
      if (!imgs.length) return;
      var on = false, k = 0, timer = 0;
      imgs.forEach(function (i) { i.classList.add("fx-swap"); });
      function step() {
        var img = imgs[k++ % imgs.length], next = SCREENS[img.getAttribute("src")];
        var pre = new Image();
        pre.onload = function () {
          img.classList.add("out");
          setTimeout(function () {
            img.src = next[0]; img.alt = next[1];
            img.classList.remove("out");
          }, 360);
        };
        pre.src = next[0];
      }
      function run() { if (!timer && on && !document.hidden) timer = setInterval(step, 2800); }
      function halt() { clearInterval(timer); timer = 0; }
      if (IO) new IntersectionObserver(function (es) {
        es.forEach(function (e) { on = e.isIntersecting; on ? run() : halt(); });
      }, { threshold: 0.3 }).observe(stage);
      document.addEventListener("visibilitychange", function () { document.hidden ? halt() : run(); });
    });
  }

  /* 7. cards lean towards the pointer */
  function tilt() {
    if (still || !fine) return;
    $$("[data-fx-tilt]").forEach(function (card) {
      card.classList.add("fx-tilt");
      var raf = 0;
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        if (raf) return;
        raf = requestAnimationFrame(function () {
          card.style.transition = "transform .15s ease-out";
          card.style.transform = "perspective(1000px) rotateX(" + ((0.5 - y) * 5).toFixed(2) + "deg) rotateY(" + ((x - 0.5) * 6).toFixed(2) + "deg)";
          card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
          card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
          card.classList.add("lit");
          raf = 0;
        });
      });
      card.addEventListener("pointerleave", function () {
        card.style.transition = "transform .6s cubic-bezier(.2,.7,.2,1)";
        card.style.transform = "";
        card.classList.remove("lit");
      });
    });
  }

  /* 8. the history line draws itself and lights each date as it passes */
  function timeline() {
    var sec = document.querySelector("[data-fx-time]");
    if (!sec || still) return;
    var line = sec.querySelector(".time"), evs = $$(".ev", sec), ticking = false;
    if (!line) return;
    sec.classList.add("fx-time");
    function draw() {
      var r = line.getBoundingClientRect(), mark = innerHeight * 0.72;
      line.style.setProperty("--p", Math.max(0, Math.min(1, (mark - r.top) / r.height)).toFixed(3));
      evs.forEach(function (ev) { ev.classList.toggle("lit", ev.getBoundingClientRect().top < mark); });
      ticking = false;
    }
    addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }, { passive: true });
    addEventListener("resize", draw);
    draw();
  }

  /* 9. language chips pop in */
  function pop() {
    var box = document.querySelector("[data-fx-pop]");
    if (!box || still) return;
    $$("span", box).forEach(function (s, i) { s.style.setProperty("--i", i); });
    box.classList.add("fx-pop");
    seen(box, function () { box.classList.add("on"); });
    setTimeout(function () { box.classList.add("on"); }, 4000);
  }

  /* 10. video. Clips are muted, short and compressed (under 1 MB each). A clip
     loads only when it comes near the screen, plays only while visible, and
     never loads for reduced motion, data saver or a 2G connection: those
     visitors keep the poster frame. */
  function videos() {
    var vs = $$("video[data-fx-src]");
    if (!vs.length) return;
    var slow = /(^|-)2g$/.test(conn.effectiveType || "");
    if (still || slow) return;
    function load(v) {
      if (v.src) return;
      v.muted = true; v.setAttribute("muted", ""); v.playsInline = true;
      v.src = v.getAttribute("data-fx-src");
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    }
    if (!IO) { vs.forEach(load); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { load(v); if (v.paused) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
        else if (v.src) v.pause();
      });
    }, { rootMargin: "200px 0px" });
    vs.forEach(function (v) { io.observe(v); });
    document.addEventListener("visibilitychange", function () {
      vs.forEach(function (v) { if (document.hidden && v.src) v.pause(); });
    });
  }

  function boot() { bar(); words(); pictures(); route(); parallax(); screens(); tilt(); timeline(); pop(); videos(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
