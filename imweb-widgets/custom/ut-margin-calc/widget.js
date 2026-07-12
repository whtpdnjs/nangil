(function () {
  var root = document.querySelector(".ut-margin");
  if (!root) return;
  function won(n) {
    return Math.round(n).toLocaleString("ko-KR") + "원";
  }
  function numVal(el) {
    return Number(String(el.value).replace(/[^\d]/g, "")) || 0;
  }
  function decVal(el) {
    return Number(String(el.value).replace(/[^\d.]/g, "")) || 0;
  }
  function numFmt(el) {
    var n = String(el.value).replace(/[^\d]/g, "");
    el.value = n ? Number(n).toLocaleString("ko-KR") : "";
  }
  function run() {
    var cost = numVal(root.querySelector(".ut-cost"));
    var rate = decVal(root.querySelector(".ut-rate"));
    if (rate >= 100) rate = 99;
    var price = rate > 0 ? cost / (1 - rate / 100) : cost;
    var profit = price - cost;
    root.querySelector(".ut-price").textContent = won(price);
    root.querySelector(".ut-profit").textContent = won(profit);
    root.querySelector(".ut-check").textContent = (price > 0 ? profit / price * 100 : 0).toFixed(1) + "%";
  }
  root.querySelector(".ut-run").addEventListener("click", run);
  root.querySelector(".ut-cost").addEventListener("input", function () {
    numFmt(this);
    run();
  });
  root.querySelector(".ut-rate").addEventListener("input", run);
  numFmt(root.querySelector(".ut-cost"));
  run();
})();
