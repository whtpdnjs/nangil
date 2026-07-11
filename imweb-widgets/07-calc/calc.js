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
