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
