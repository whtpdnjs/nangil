(function () {
  var root = document.querySelector(".cw-tools");
  if (!root) return;
  function won(n) {
    return Math.round(n).toLocaleString("ko-KR") + "원";
  }
  function run() {
    var rent = Number(root.querySelector(".js-rent").value) || 0;
    var device = Number(root.querySelector(".js-device").value) || 0;
    var months = Number(root.querySelector(".js-months").value) || 1;
    var rentTotal = rent * months;
    var save = Math.max(rentTotal - device, 0);
    var breakEven = rent > 0 ? Math.ceil(device / rent) : "-";
    root.querySelector(".js-save").textContent = won(save);
    root.querySelector(".js-rent-total").textContent = won(rentTotal);
    root.querySelector(".js-buy-total").textContent = won(device);
    root.querySelector(".js-break").textContent =
      typeof breakEven === "number" ? breakEven + "개월 후 구매형 유리" : "-";
  }
  root.querySelector(".js-run").addEventListener("click", run);
  root.querySelectorAll(".js-rent,.js-device,.js-months").forEach(function (el) {
    el.addEventListener("change", run);
  });
  run();
})();
