(function () {
  var root = document.querySelector(".ut-inst");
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
    var amount = numVal(root.querySelector(".ut-amount"));
    var base = decVal(root.querySelector(".ut-base"));
    var extra = decVal(root.querySelector(".ut-extra"));
    var months = numVal(root.querySelector(".ut-months")) || 1;
    var lump = amount * base / 100;
    var instRate = base + extra * Math.min(months, 12) / 12;
    var instFee = amount * instRate / 100;
    var diff = Math.max(instFee - lump, 0);
    root.querySelector(".ut-lump").textContent = won(lump);
    root.querySelector(".ut-inst-fee").textContent = won(instFee);
    root.querySelector(".ut-diff").textContent = won(diff);
  }
  root.querySelector(".ut-run").addEventListener("click", run);
  root.querySelector(".ut-amount").addEventListener("input", function () {
    numFmt(this);
    run();
  });
  root.querySelector(".ut-months").addEventListener("input", function () {
    numFmt(this);
    run();
  });
  root.querySelectorAll(".ut-base,.ut-extra").forEach(function (el) {
    el.addEventListener("input", run);
  });
  numFmt(root.querySelector(".ut-amount"));
  run();
})();
