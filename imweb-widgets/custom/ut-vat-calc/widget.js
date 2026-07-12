(function () {
  var root = document.querySelector(".ut-vat");
  if (!root) return;
  function won(n) {
    return Math.round(n).toLocaleString("ko-KR") + "원";
  }
  function numVal(el) {
    return Number(String(el.value).replace(/[^\d]/g, "")) || 0;
  }
  function numFmt(el) {
    var n = String(el.value).replace(/[^\d]/g, "");
    el.value = n ? Number(n).toLocaleString("ko-KR") : "";
  }
  function run() {
    var total = numVal(root.querySelector(".ut-sales")) * 10000;
    var supply = total / 1.1;
    var vat = total - supply;
    root.querySelector(".ut-supply").textContent = won(supply);
    root.querySelector(".ut-vat-amt").textContent = won(vat);
    root.querySelector(".ut-quarter").textContent = won(vat * 3);
  }
  root.querySelector(".ut-run").addEventListener("click", run);
  root.querySelector(".ut-sales").addEventListener("input", function () {
    numFmt(this);
    run();
  });
  numFmt(root.querySelector(".ut-sales"));
  run();
})();
