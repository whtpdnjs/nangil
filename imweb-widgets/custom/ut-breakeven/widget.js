(function () {
  var root = document.querySelector(".ut-be");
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
    var fixed = numVal(root.querySelector(".ut-fixed")) * 10000;
    var profit = numVal(root.querySelector(".ut-profit")) || 1;
    var days = numVal(root.querySelector(".ut-days")) || 26;
    var count = Math.ceil(fixed / profit);
    var daily = Math.ceil(count / days);
    root.querySelector(".ut-count").textContent = count.toLocaleString("ko-KR") + "건";
    root.querySelector(".ut-daily").textContent = daily.toLocaleString("ko-KR") + "건";
    root.querySelector(".ut-sales").textContent = won(count * profit);
  }
  root.querySelector(".ut-run").addEventListener("click", run);
  root.querySelector(".ut-fixed").addEventListener("input", function () {
    numFmt(this);
    run();
  });
  root.querySelector(".ut-profit").addEventListener("input", function () {
    numFmt(this);
    run();
  });
  root.querySelector(".ut-days").addEventListener("input", run);
  numFmt(root.querySelector(".ut-fixed"));
  numFmt(root.querySelector(".ut-profit"));
  run();
})();
