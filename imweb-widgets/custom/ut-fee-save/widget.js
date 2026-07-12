(function () {
  var root = document.querySelector(".ut-fee");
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
    var sales = numVal(root.querySelector(".ut-sales"));
    var oldF = decVal(root.querySelector(".ut-old"));
    var newF = decVal(root.querySelector(".ut-new"));
    var amount = sales * 10000;
    var oldCost = amount * oldF / 100;
    var newCost = amount * newF / 100;
    var save = Math.max(oldCost - newCost, 0);
    root.querySelector(".ut-save").textContent = won(save);
    root.querySelector(".ut-old-cost").textContent = won(oldCost);
    root.querySelector(".ut-new-cost").textContent = won(newCost);
    root.querySelector(".ut-year-save").textContent = won(save * 12);
  }
  root.querySelector(".ut-run").addEventListener("click", run);
  root.querySelector(".ut-sales").addEventListener("input", function () {
    numFmt(this);
    run();
  });
  root.querySelectorAll(".ut-old,.ut-new").forEach(function (el) {
    el.addEventListener("input", run);
  });
  numFmt(root.querySelector(".ut-sales"));
  run();
})();
