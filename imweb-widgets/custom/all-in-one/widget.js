(function(){
  var root=document.querySelector(".n");
  if(!root)return;
  var data={
    food:{t:"PC 포스 + 터미널 맥스",d:"빠른 결제와 주방 주문이 필요한 매장",l:["전결제 영수증","배달앱 연동","리뷰 연동"],p:"주방프린터 웨이팅 추천"},
    cafe:{t:"터미널 + 미니 키오스크",d:"공간 아끼고 대기 줄이는 카페 조합",l:["무선 단말기","키오스크 절감","간편결제"],p:"피크타임 동시결제 추천"},
    retail:{t:"터미널 + 스캐너",d:"바코드 재고가 잦은 도소매 추천",l:["스캐너 모드","PC 호환","매출조회"],p:"인쇄형 터미널 권장"},
    mobile:{t:"미니",d:"이동 판매 사장님께 최적",l:["초경량 60g","폰 연동","휴대"],p:"보조배터리 함께 준비"}
  };
  var tabs=root.querySelectorAll(".tabs button");
  var jt=root.querySelector(".jt");
  var jd=root.querySelector(".jd");
  var jl=root.querySelector(".jl");
  var jp=root.querySelector(".jp");
  tabs.forEach(function(btn){
    btn.addEventListener("click",function(){
      tabs.forEach(function(b){b.classList.remove("on");});
      btn.classList.add("on");
      var k=btn.getAttribute("data-k");
      var x=data[k];
      if(!x)return;
      jt.textContent=x.t;
      jd.textContent=x.d;
      jp.textContent=x.p;
      jl.innerHTML=x.l.map(function(v){return "<li>"+v+"</li>";}).join("");
    });
  });
  function won(n){return Math.round(n).toLocaleString("ko-KR")+"원";}
  function run(){
    var r=Number(root.querySelector(".jr").value)||0;
    var d=Number(root.querySelector(".jdv").value)||0;
    var m=Number(root.querySelector(".jm").value)||1;
    var rt=r*m;
    root.querySelector(".jsv").textContent=won(Math.max(rt-d,0));
    root.querySelector(".jrt").textContent=won(rt);
    root.querySelector(".jbt").textContent=won(d);
    root.querySelector(".jbk").textContent=r>0?(Math.ceil(d/r)+"개월"):"-";
  }
  var runBtn=root.querySelector(".jrun");
  if(runBtn){
    runBtn.addEventListener("click",run);
    root.querySelectorAll(".jr,.jdv,.jm").forEach(function(el){el.addEventListener("change",run);});
    run();
  }
  var faqs=root.querySelectorAll(".fq details");
  faqs.forEach(function(d){
    d.addEventListener("toggle",function(){
      if(!d.open)return;
      faqs.forEach(function(o){if(o!==d)o.open=false;});
    });
  });
})();
