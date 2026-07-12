(function () {
  var root = document.querySelector(".pg-payways");
  if (!root) return;
  var section = root.closest("[data-section-label]") || root;
  var nav = root.querySelector(".pg-payways__nav");
  var tabs = root.querySelectorAll("[data-pg-tab]");
  var slides = root.querySelectorAll("[data-pg-slide]");
  var bar = root.querySelector(".pg-payways__bar span");
  var total = slides.length;
  var cur = 0;
  var timer = null;
  var visible = false;

  function scrollTab(tab) {
    if (!nav || !tab) return;
    var left = tab.offsetLeft - (nav.clientWidth - tab.offsetWidth) / 2;
    nav.scrollLeft = Math.max(0, left);
  }

  function go(i) {
    cur = (i + total) % total;
    slides.forEach(function (s, j) {
      s.classList.toggle("is-active", j === cur);
    });
    tabs.forEach(function (t, j) {
      var on = j === cur;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      if (on) scrollTab(t);
    });
    if (bar) bar.style.width = ((cur + 1) / total * 100) + "%";
  }

  function start() {
    if (timer || !visible) return;
    timer = setInterval(function () { go(cur + 1); }, 4500);
  }

  function stop() {
    if (!timer) return;
    clearInterval(timer);
    timer = null;
  }

  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      stop();
      go(Number(t.getAttribute("data-pg-tab")));
      start();
    });
  });

  go(0);

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visible = entry.isIntersecting;
          if (visible) start();
          else stop();
        });
      },
      { threshold: 0.2 }
    );
    observer.observe(section);
  } else {
    visible = true;
    start();
  }
})();
