/* 10-cta — JS (스크롤 시 sticky 표시 제어, 선택) */
(function () {
  var sticky = document.getElementById("ng-sticky-cta");
  var consult = document.getElementById("ng-consult");
  if (!sticky || !consult || window.matchMedia("(min-width: 861px)").matches) return;

  function sync() {
    var rect = consult.getBoundingClientRect();
    var nearCta = rect.top < window.innerHeight && rect.bottom > 0;
    sticky.style.opacity = nearCta ? "0" : "1";
    sticky.style.pointerEvents = nearCta ? "none" : "auto";
  }

  window.addEventListener("scroll", sync, { passive: true });
  sync();
})();
