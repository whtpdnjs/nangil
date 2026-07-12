(function () {
  var root = document.querySelector(".pg-cta");
  if (!root) return;
  var items = root.querySelectorAll("details");
  items.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      items.forEach(function (other) {
        if (other !== d) other.open = false;
      });
    });
  });
  var sticky = root.querySelector(".pg-sticky");
  var cta = root.querySelector(".pg-cta__box");
  if (!sticky || !cta || !window.matchMedia("(max-width: 860px)").matches) return;
  function sync() {
    var rect = cta.getBoundingClientRect();
    var near = rect.top < window.innerHeight && rect.bottom > 0;
    sticky.style.opacity = near ? "0" : "1";
    sticky.style.pointerEvents = near ? "none" : "auto";
  }
  window.addEventListener("scroll", sync, { passive: true });
  sync();
})();
