/* 03-products — JS (선택: 카드 등장 애니메이션) */
(function () {
  var root = document.getElementById("ng-products");
  if (!root || !("IntersectionObserver" in window)) return;
  var cards = root.querySelectorAll(".ng-product");
  cards.forEach(function (c, i) {
    c.style.opacity = "0";
    c.style.transform = "translateY(16px)";
    c.style.transition = "opacity 0.45s ease " + i * 0.08 + "s, transform 0.45s ease " + i * 0.08 + "s";
  });
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.opacity = "1";
        e.target.style.transform = "translateY(0)";
        io.unobserve(e.target);
      });
    },
    { threshold: 0.15 }
  );
  cards.forEach(function (c) {
    io.observe(c);
  });
})();
