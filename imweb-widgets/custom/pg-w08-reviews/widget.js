(function () {
  var root = document.querySelector(".pg-reviews");
  if (!root) return;
  var marquee = root.querySelector(".pg-reviews__marquee");
  var track = root.querySelector(".pg-reviews__track");
  if (!marquee || !track) return;

  var pos = 0;
  var loopW = 0;
  var loopMs = 80000;
  var paused = false;
  var dragging = false;
  var visible = true;
  var startX = 0;
  var startPos = 0;
  var lastTs = 0;

  function measure() {
    loopW = track.scrollWidth / 2;
    if (loopW > 0 && pos >= loopW) pos = pos % loopW;
  }

  function wrap() {
    if (loopW <= 0) return;
    while (pos >= loopW) pos -= loopW;
    while (pos < 0) pos += loopW;
  }

  function render() {
    track.style.transform = "translate3d(-" + pos + "px,0,0)";
  }

  function tick(ts) {
    if (!lastTs) lastTs = ts;
    var dt = ts - lastTs;
    lastTs = ts;
    if (visible && !paused && !dragging && loopW > 0) {
      pos += (loopW / loopMs) * dt;
      wrap();
      render();
    }
    requestAnimationFrame(tick);
  }

  function onDown(clientX) {
    paused = true;
    dragging = true;
    startX = clientX;
    startPos = pos;
    root.classList.add("is-dragging");
  }

  function onMove(clientX) {
    if (!dragging) return;
    pos = startPos + (startX - clientX);
    wrap();
    render();
  }

  function onUp() {
    if (!dragging) return;
    dragging = false;
    root.classList.remove("is-dragging");
  }

  marquee.addEventListener("mousedown", function (e) {
    if (e.button !== 0) return;
    onDown(e.clientX);
    e.preventDefault();
  });

  window.addEventListener("mousemove", function (e) {
    onMove(e.clientX);
  });

  window.addEventListener("mouseup", onUp);

  marquee.addEventListener("touchstart", function (e) {
    if (!e.touches[0]) return;
    onDown(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener("touchmove", function (e) {
    if (!dragging || !e.touches[0]) return;
    onMove(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener("touchend", onUp);

  root.addEventListener("mouseenter", function () {
    paused = true;
  });

  root.addEventListener("mouseleave", function () {
    paused = false;
    dragging = false;
    root.classList.remove("is-dragging");
  });

  measure();
  render();
  requestAnimationFrame(tick);

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(root);
  }

  window.addEventListener("resize", function () {
    measure();
    render();
  });
})();
