(function () {
  var root = document.querySelector(".ut-hub");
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
  function q(sel) {
    return root.querySelector(sel);
  }
  function bindFmt(sel, fn) {
    var el = q(sel);
    if (!el) return;
    el.addEventListener("input", function () {
      numFmt(el);
      fn();
    });
    numFmt(el);
  }
  function bindDec(sel, fn) {
    var el = q(sel);
    if (!el) return;
    el.addEventListener("input", fn);
  }
  root.querySelectorAll("[data-ut-tab]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-ut-tab");
      root.querySelectorAll("[data-ut-tab]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-selected", on ? "true" : "false");
      });
      root.querySelectorAll("[data-ut-panel]").forEach(function (p) {
        var show = p.getAttribute("data-ut-panel") === id;
        p.classList.toggle("is-on", show);
        if (show) p.removeAttribute("hidden");
        else p.setAttribute("hidden", "");
      });
    });
  });
  function runDaily() {
    var goal = numVal(q(".js-d-goal")) * 10000;
    var days = numVal(q(".js-d-days")) || 1;
    var perDay = goal / days;
    q(".js-d-day").textContent = won(perDay);
    q(".js-d-week").textContent = won(perDay * 5);
    q(".js-d-alt").textContent = won(goal / 30);
  }
  function runFee() {
    var sales = numVal(q(".js-f-sales"));
    var oldF = decVal(q(".js-f-old"));
    var newF = decVal(q(".js-f-new"));
    var amount = sales * 10000;
    var oldCost = amount * oldF / 100;
    var newCost = amount * newF / 100;
    var save = Math.max(oldCost - newCost, 0);
    q(".js-f-save").textContent = won(save);
    q(".js-f-oldc").textContent = won(oldCost);
    q(".js-f-newc").textContent = won(newCost);
    q(".js-f-year").textContent = won(save * 12);
  }
  function runVat() {
    var total = numVal(q(".js-v-sales")) * 10000;
    var supply = total / 1.1;
    var vat = total - supply;
    q(".js-v-sup").textContent = won(supply);
    q(".js-v-vat").textContent = won(vat);
    q(".js-v-q").textContent = won(vat * 3);
  }
  function runBe() {
    var fixed = numVal(q(".js-b-fix")) * 10000;
    var profit = numVal(q(".js-b-profit")) || 1;
    var days = numVal(q(".js-b-days")) || 26;
    var count = Math.ceil(fixed / profit);
    q(".js-b-count").textContent = count.toLocaleString("ko-KR") + "건";
    q(".js-b-daily").textContent = Math.ceil(count / days).toLocaleString("ko-KR") + "건";
    q(".js-b-sales").textContent = won(count * profit);
  }
  function runMargin() {
    var cost = numVal(q(".js-m-cost"));
    var rate = decVal(q(".js-m-rate"));
    var qty = numVal(q(".js-m-qty")) || 1;
    if (rate >= 100) rate = 99;
    var price = rate > 0 ? cost / (1 - rate / 100) : cost;
    var profit = price - cost;
    var totalProfit = profit * qty;
    q(".js-m-qty-label").textContent = qty.toLocaleString("ko-KR") + "개 판매 시 총 마진";
    q(".js-m-total").textContent = won(totalProfit);
    q(".js-m-price").textContent = won(price);
    q(".js-m-profit").textContent = won(profit);
    q(".js-m-sales").textContent = won(price * qty);
  }
  q(".js-run-daily").addEventListener("click", runDaily);
  q(".js-run-fee").addEventListener("click", runFee);
  q(".js-run-vat").addEventListener("click", runVat);
  q(".js-run-be").addEventListener("click", runBe);
  q(".js-run-margin").addEventListener("click", runMargin);
  bindFmt(".js-d-goal", runDaily);
  bindFmt(".js-d-days", runDaily);
  bindFmt(".js-f-sales", runFee);
  bindDec(".js-f-old", runFee);
  bindDec(".js-f-new", runFee);
  bindFmt(".js-v-sales", runVat);
  bindFmt(".js-b-fix", runBe);
  bindFmt(".js-b-profit", runBe);
  bindFmt(".js-b-days", runBe);
  bindFmt(".js-m-cost", runMargin);
  bindDec(".js-m-rate", runMargin);
  bindFmt(".js-m-qty", runMargin);
  runDaily();
  runFee();
  runVat();
  runBe();
  runMargin();
})();
