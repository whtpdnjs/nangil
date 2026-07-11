/* 난길 단말기 page2 | JS칸 */
/* 07-calc — JS칸 */
(function () {
  function won(n) {
    return Math.round(n).toLocaleString("ko-KR") + "원";
  }

  function run() {
    var rent = Number(document.getElementById("ng-calc-rent").value) || 0;
    var device = Number(document.getElementById("ng-calc-device").value) || 0;
    var months = Number(document.getElementById("ng-calc-months").value) || 1;
    var rentTotal = rent * months;
    var save = rentTotal - device;
    var breakEven = rent > 0 ? Math.ceil(device / rent) : "-";

    document.getElementById("ng-calc-save").textContent = won(Math.max(save, 0));
    document.getElementById("ng-calc-rent-total").textContent = won(rentTotal);
    document.getElementById("ng-calc-buy-total").textContent = won(device);
    document.getElementById("ng-calc-break").textContent =
      typeof breakEven === "number" ? breakEven + "개월 이후 구매형이 유리" : "-";
  }

  var btn = document.getElementById("ng-calc-run");
  if (!btn) return;
  btn.addEventListener("click", run);
  ["ng-calc-rent", "ng-calc-device", "ng-calc-months"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("change", run);
  });
  run();
})();

/* 09-faq — JS (한 번에 하나만 열기, 선택) */
(function () {
  var root = document.getElementById("ng-faq");
  if (!root) return;
  var items = root.querySelectorAll("details.ng-faq__item");
  items.forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (!d.open) return;
      items.forEach(function (other) {
        if (other !== d) other.open = false;
      });
    });
  });
})();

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

