/* 난길 단말기 ALL-IN-ONE 위젯 | JS칸에 붙여넣기 */
(function () {
  if (window.__NG_ALL_INIT__) return;
  window.__NG_ALL_INIT__ = true;
})();

/* 01-hero — JS칸 (선택) */
(function () {
  var root = document.getElementById("ng-hero");
  if (!root) return;
  root.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
})();

/* 05-industry — JS칸 */
(function () {
  var data = {
    food: {
      title: "PC 포스 + 터미널 맥스",
      desc: "빠른 결제와 주방 주문 처리가 필요한 매장에 추천해요.",
      list: ["모든 결제·영수증 출력", "배달앱·대행사 연동", "리뷰·플레이스 연동"],
      tip: "주방 프린터 · 웨이팅으로 회전율을 높이세요."
    },
    cafe: {
      title: "터미널 + 미니 키오스크",
      desc: "공간은 아끼고, 주문 대기열은 줄이는 카페·베이커리 조합입니다.",
      list: ["고속 충전 무선 단말기", "키오스크로 인건비 절감", "간편결제·리뷰 연동"],
      tip: "피크타임엔 키오스크 + 카운터 동시 결제가 효과적이에요."
    },
    retail: {
      title: "터미널 + 스캐너 모드",
      desc: "바코드·재고 흐름이 잦은 도소매·뷰티에 맞춰 추천합니다.",
      list: ["스캐너·키오스크 모드", "모바일·PC 호환", "재고·매출 조회"],
      tip: "영수증·교환 증빙이 많은 매장은 인쇄형 터미널을 권장해요."
    },
    mobile: {
      title: "난길 미니",
      desc: "플리마켓·푸드트럭·직접 배달처럼 이동이 많은 사장님께 최적.",
      list: ["초경량 60g", "휴대폰 연동 결제", "목걸이·파우치 휴대"],
      tip: "야외·이동 판매는 배터리 보조팩과 함께 준비하세요."
    }
  };

  var root = document.getElementById("ng-industry");
  if (!root) return;
  var tabs = root.querySelectorAll(".ng-industry__tab");
  var title = document.getElementById("ng-ind-title");
  var desc = document.getElementById("ng-ind-desc");
  var list = document.getElementById("ng-ind-list");
  var tip = document.getElementById("ng-ind-tip");

  function render(key) {
    var item = data[key];
    if (!item) return;
    title.textContent = item.title;
    desc.textContent = item.desc;
    tip.textContent = item.tip;
    list.innerHTML = item.list.map(function (t) {
      return "<li>" + t + "</li>";
    }).join("");
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      render(tab.getAttribute("data-key"));
    });
  });
})();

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

/* 10-cta — JS (스크롤 시 sticky 표시 제어, 선택) */
(function () {
  var sticky = document.getElementById("ng-sticky-cta");
  var consult = document.getElementById("ng-consult");
  if (!sticky || !consult || window.matchMedia("(min-width: 861px)").matches) return;

  function sync() {
    var rect = consult.getBoundingClientRect();
    var nearCta = rect.top < window.innerHeight && rect.bottom > 0;
    sticky.style.opacity = nearCta ? "0" : "1";
    sticky.style.pointerEvents = nearCta ? "none" : "auto";
  }

  window.addEventListener("scroll", sync, { passive: true });
  sync();
})();

