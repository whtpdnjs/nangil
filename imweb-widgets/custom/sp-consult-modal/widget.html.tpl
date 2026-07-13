{{!-- @name brandColor @type color-picker @default #2E5BFF @label "브랜드색" --}}
{{!-- @name termsUrl @type outlined-textfield @default / @label "약관페이지" --}}

<div class="sp-consult" id="sp-consult" style="--sp-brand:{{brandColor}};">
  <a class="sp-consult__overlay" href="#"></a>
  <div class="sp-consult__dialog">
    <a class="sp-consult__close" href="#" aria-label="닫기">×</a>

    <div class="sp-consult__head">
      <p class="sp-consult__brand">솔루션페이</p>
      <h2 class="sp-consult__title">무료 상담 신청</h2>
      <p class="sp-consult__sub">PG단말기 전문가가 맞춤 상담을 도와드립니다.</p>
    </div>

    <form class="sp-consult__form js-form">
      <div class="sp-consult__field">
        <label>작성일</label>
        <input type="text" class="js-date" name="date" readonly>
      </div>
      <div class="sp-consult__field">
        <label>이름 <span class="sp-consult__req">*</span></label>
        <input type="text" class="js-name" name="name" placeholder="이름을 입력해 주세요" required>
      </div>
      <div class="sp-consult__field">
        <label>연락처 <span class="sp-consult__req">*</span></label>
        <input type="tel" class="js-phone" name="phone" placeholder="010-0000-0000" required>
      </div>
      <div class="sp-consult__field">
        <label>업종 <span class="sp-consult__req">*</span></label>
        <select class="js-industry" name="industry" required>
          <option value="" disabled selected>업종을 선택해 주세요</option>
          <option value="음식점/카페">음식점/카페</option>
          <option value="소매/유통">소매/유통</option>
          <option value="미용/뷰티">미용/뷰티</option>
          <option value="학원/교육">학원/교육</option>
          <option value="의료/병원">의료/병원</option>
          <option value="프리랜서/개인">프리랜서/개인</option>
          <option value="기타">기타</option>
        </select>
        <input type="text" class="sp-consult__industry-other js-industry-other" name="industryOther" placeholder="업종을 직접 입력해 주세요">
      </div>
      <div class="sp-consult__privacy">
        <label class="sp-consult__check">
          <input type="checkbox" class="js-privacy" name="privacy" value="동의" required>
          <span><strong>[필수]</strong> 개인정보 수집 및 이용에 동의합니다.</span>
        </label>
        <details class="sp-consult__privacy-detail">
          <summary>개인정보 수집 자세히</summary>
          <div class="sp-consult__terms">
            <p class="sp-consult__terms-head">개인정보 수집 및 이용 안내</p>
            <p><b>수집 항목</b> 이름, 연락처, 업종</p>
            <p><b>수집 목적</b> PG단말기 상담 및 견적 안내</p>
            <p><b>보유 기간</b> 상담 완료 후 1년 또는 관련 법령에 따른 기간</p>
            <p>이용약관 전문은 <a class="sp-consult__terms-link" href="{{termsUrl}}">약관 페이지</a>에서 확인하세요.</p>
            __SP_TERMS_EXTRA__
          </div>
        </details>
      </div>
      <p class="sp-consult__msg js-msg"></p>
      <button type="submit" class="sp-consult__submit js-submit">상담 신청하기</button>
    </form>

    <div class="sp-consult__success js-success">
      <p class="sp-consult__success-title">상담 신청이 완료되었습니다.</p>
      <p class="sp-consult__success-desc">빠른 시일 내에 답변드릴 예정입니다.</p>
      <a class="sp-consult__success-btn" href="#">확인</a>
    </div>
  </div>
</div>
