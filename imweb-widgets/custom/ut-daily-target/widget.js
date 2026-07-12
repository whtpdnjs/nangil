(function () {
  var root = document.querySelector(".ut-daily");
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
    var goal = numVal(root.querySelector(".ut-goal")) * 10000;
    var days = numVal(root.querySelector(".ut-days")) || 1;
    var perDay = goal / days;
    root.querySelector(".ut-per-day").textContent = won(perDay);
    root.querySelector(".ut-per-week").textContent = won(perDay * 5);
    root.querySelector(".ut-alt").textContent = won(goal / 30);
  }
  root.querySelector(".ut-run").addEventListener("click", run);
  root.querySelector(".ut-goal").addEventListener("input", function () {
    numFmt(this);
    run();
  });
  root.querySelector(".ut-days").addEventListener("input", function () {
    numFmt(this);
    run();
  });
  numFmt(root.querySelector(".ut-goal"));
  run();
})();
