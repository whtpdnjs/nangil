/** 상담 팝업 + 구글시트 연동 JS
 * 아임웹에는 올리지 마세요. npm run build 시 all-in-one에 합쳐집니다.
 * SHEET_URL만 바꿔도 됩니다.
 */
(function () {
  var SHEET_URL = "https://script.google.com/macros/s/AKfycbw2G8HrWvs3LXK0SfdIKmzR4YkZW73VCVKf4L0LHTzeIWG177Nh7JJ7r-_Vd4O13msJ/exec";

  function getTopWin(win) {
    try {
      return win.top && win.top.document ? win.top : win;
    } catch (err) {
      return win;
    }
  }

  function syncConsultOpen(win) {
    var topWin = getTopWin(win || window);
    var doc = topWin.document;
    var root = doc.getElementById("sp-consult");
    if (!root) return;
    if (topWin.location.hash === "#sp-consult") {
      root.removeAttribute("hidden");
      root.classList.add("is-open");
    } else {
      root.classList.remove("is-open");
      root.setAttribute("hidden", "");
    }
  }

  function openConsultModal(win) {
    var topWin = getTopWin(win || window);
    topWin.location.hash = "sp-consult";
    var root = topWin.document.getElementById("sp-consult");
    if (root) {
      root.removeAttribute("hidden");
      root.classList.add("is-open");
      var dateInput = root.querySelector(".js-date");
      if (dateInput) {
        var d = new Date();
        dateInput.value =
          d.getFullYear() +
          "-" +
          String(d.getMonth() + 1).padStart(2, "0") +
          "-" +
          String(d.getDate()).padStart(2, "0");
      }
    }
  }

  function closeConsultModal(win) {
    var topWin = getTopWin(win || window);
    var root = topWin.document.getElementById("sp-consult");
    if (root) {
      root.classList.remove("is-open");
      root.setAttribute("hidden", "");
    }
    if (topWin.location.hash === "#sp-consult") {
      if (topWin.history && topWin.history.replaceState) {
        topWin.history.replaceState(null, "", topWin.location.pathname + topWin.location.search);
      } else {
        topWin.location.hash = "";
      }
    }
  }

  function bindCloseControls(root) {
    if (!root || root.getAttribute("data-sp-close-bound") === "1") return;
    root.setAttribute("data-sp-close-bound", "1");
    root.querySelectorAll(".sp-consult__close, .sp-consult__overlay").forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        closeConsultModal(window);
      });
    });
  }

  function mountConsultModal() {
    var topDoc = getTopWin(window).document;
    var root = topDoc.getElementById("sp-consult");
    if (!root) return null;
    if (topDoc.body && root.parentElement !== topDoc.body) {
      topDoc.body.appendChild(root);
    }
    root.setAttribute("data-sp-mounted", "1");
    bindCloseControls(root);
    return root;
  }

  function isConsultTrigger(el) {
    if (!el || el.tagName !== "A") return false;
    var href = el.getAttribute("href") || "";
    if (href === "#sp-consult") return true;
    if (el.classList.contains("js-sp-consult-open")) return true;
    if (el.classList.contains("pg-payways__btn") && el.closest(".pg-payways")) return true;
    if (el.classList.contains("pg-payall__btn") && el.closest(".pg-payall")) return true;
    if (el.classList.contains("is-main") && el.closest(".pg-sticky")) return true;
    return false;
  }

  function findConsultLink(e) {
    var path = e.composedPath ? e.composedPath() : [];
    for (var i = 0; i < path.length; i++) {
      if (isConsultTrigger(path[i])) return path[i];
    }
    if (e.target && e.target.closest) {
      var link = e.target.closest("a");
      if (link && isConsultTrigger(link)) return link;
    }
    return null;
  }

  function findConsultClose(e) {
    var path = e.composedPath ? e.composedPath() : [];
    for (var i = 0; i < path.length; i++) {
      var el = path[i];
      if (!el || !el.classList) continue;
      if (el.classList.contains("sp-consult__overlay") || el.classList.contains("sp-consult__close")) {
        return el;
      }
    }
    if (e.target && e.target.closest) {
      return e.target.closest(".sp-consult__overlay, .sp-consult__close");
    }
    return null;
  }

  function onDocumentClick(e) {
    var link = findConsultLink(e);
    if (link) {
      e.preventDefault();
      e.stopPropagation();
      openConsultModal(link.ownerDocument.defaultView || window);
      return;
    }
    var closeEl = findConsultClose(e);
    if (closeEl && closeEl.closest(".sp-consult")) {
      e.preventDefault();
      e.stopPropagation();
      closeConsultModal(closeEl.ownerDocument.defaultView || window);
    }
  }

  var boundRoots = typeof WeakSet !== "undefined" ? new WeakSet() : null;
  var boundFallback = "__spBound";

  function isBound(root) {
    if (boundRoots) return boundRoots.has(root);
    return !!(root && root[boundFallback]);
  }

  function markBound(root) {
    if (boundRoots) boundRoots.add(root);
    else if (root) root[boundFallback] = true;
  }

  function bindRoot(root) {
    if (!root || (root.nodeType !== 9 && root.nodeType !== 11) || isBound(root)) return;
    markBound(root);
    root.addEventListener("click", onDocumentClick, true);
    root.querySelectorAll("*").forEach(function (el) {
      if (el.shadowRoot) bindRoot(el.shadowRoot);
    });
  }

  function bindAllDocuments() {
    bindRoot(document);
    document.querySelectorAll("iframe").forEach(function (frame) {
      try {
        if (frame.contentDocument) bindRoot(frame.contentDocument);
      } catch (err) {}
    });
  }

  function onHashChange() {
    syncConsultOpen(window);
  }

  bindAllDocuments();
  mountConsultModal();
  syncConsultOpen(window);
  window.addEventListener("hashchange", onHashChange);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      bindAllDocuments();
      mountConsultModal();
      syncConsultOpen(window);
    });
  }
  window.addEventListener("load", function () {
    bindAllDocuments();
    mountConsultModal();
    syncConsultOpen(window);
  });
  setTimeout(function () {
    bindAllDocuments();
    mountConsultModal();
  }, 500);
  setTimeout(function () {
    bindAllDocuments();
    mountConsultModal();
  }, 1500);
  setTimeout(function () {
    bindAllDocuments();
    mountConsultModal();
  }, 3000);

  function boot() {
    mountConsultModal();
    var root = document.getElementById("sp-consult") || document.querySelector(".sp-consult");
    if (!root || root.getAttribute("data-sp-ready") === "1") return;
    root.setAttribute("data-sp-ready", "1");

    var form = root.querySelector(".js-form");
    var msg = root.querySelector(".js-msg");
    var submitBtn = root.querySelector(".js-submit");
    var successBox = root.querySelector(".js-success");
    var dateInput = root.querySelector(".js-date");
    var nameInput = root.querySelector(".js-name");
    var phoneInput = root.querySelector(".js-phone");
    var industryInput = root.querySelector(".js-industry");
    var industryOtherInput = root.querySelector(".js-industry-other");
    var privacyInput = root.querySelector(".js-privacy");

    function formatDate(d) {
      var y = d.getFullYear();
      var m = String(d.getMonth() + 1).padStart(2, "0");
      var day = String(d.getDate()).padStart(2, "0");
      return y + "-" + m + "-" + day;
    }

    function setMsg(text, type) {
      if (!msg) return;
      msg.textContent = text || "";
      msg.className = "sp-consult__msg js-msg" + (type ? " is-" + type : "");
    }

    function clearErrors() {
      [nameInput, phoneInput, industryInput, industryOtherInput].forEach(function (el) {
        if (el) el.classList.remove("is-error");
      });
    }

    function isOtherIndustry() {
      return industryInput && industryInput.value === "기타";
    }

    function toggleIndustryOther() {
      if (!industryOtherInput) return;
      var show = isOtherIndustry();
      industryOtherInput.classList.toggle("is-show", show);
      industryOtherInput.required = show;
      if (!show) {
        industryOtherInput.value = "";
        industryOtherInput.classList.remove("is-error");
      }
    }

    function getIndustryValue() {
      if (!industryInput) return "";
      if (isOtherIndustry()) {
        return (industryOtherInput && industryOtherInput.value.trim()) || "";
      }
      return industryInput.value;
    }

    function normalizePhone(v) {
      return String(v || "").replace(/[^\d]/g, "");
    }

    function formatPhoneDisplay(v) {
      var d = normalizePhone(v);
      if (d.length <= 3) return d;
      if (d.length <= 7) return d.slice(0, 3) + "-" + d.slice(3);
      if (d.length <= 10) return d.slice(0, 3) + "-" + d.slice(3, 6) + "-" + d.slice(6);
      return d.slice(0, 3) + "-" + d.slice(3, 7) + "-" + d.slice(7, 11);
    }

    function validate() {
      clearErrors();
      if (dateInput) dateInput.value = formatDate(new Date());
      var ok = true;
      if (!nameInput || !nameInput.value.trim()) {
        if (nameInput) nameInput.classList.add("is-error");
        ok = false;
      }
      var phone = phoneInput ? normalizePhone(phoneInput.value) : "";
      if (phone.length < 10 || phone.length > 11) {
        if (phoneInput) phoneInput.classList.add("is-error");
        ok = false;
      }
      if (!industryInput || !industryInput.value) {
        if (industryInput) industryInput.classList.add("is-error");
        ok = false;
      }
      if (isOtherIndustry()) {
        if (!industryOtherInput || !industryOtherInput.value.trim()) {
          if (industryOtherInput) industryOtherInput.classList.add("is-error");
          ok = false;
        }
      }
      if (!privacyInput || !privacyInput.checked) {
        ok = false;
        setMsg("개인정보 수집 이용 및 동의에 동의해 주세요.", "error");
        return false;
      }
      if (!ok) setMsg("필수 항목을 확인해 주세요.", "error");
      return ok;
    }

    function submitToSheet(payload) {
      var frameName = "spConsultFrame";
      var iframe = document.getElementById(frameName);
      if (!iframe) {
        iframe = document.createElement("iframe");
        iframe.name = frameName;
        iframe.id = frameName;
        iframe.style.display = "none";
        document.body.appendChild(iframe);
      }
      var tempForm = document.createElement("form");
      tempForm.method = "POST";
      tempForm.action = SHEET_URL;
      tempForm.target = frameName;
      tempForm.style.display = "none";
      Object.keys(payload).forEach(function (key) {
        var input = document.createElement("input");
        input.type = "hidden";
        input.name = key;
        input.value = payload[key];
        tempForm.appendChild(input);
      });
      document.body.appendChild(tempForm);
      tempForm.submit();
      document.body.removeChild(tempForm);
    }

    function refreshDate() {
      if (dateInput) dateInput.value = formatDate(new Date());
    }

    refreshDate();
    if (location.hash === "#sp-consult") {
      refreshDate();
      root.removeAttribute("hidden");
      root.classList.add("is-open");
    }

    if (industryInput) industryInput.addEventListener("change", toggleIndustryOther);

    if (phoneInput) {
      phoneInput.addEventListener("input", function () {
        phoneInput.value = formatPhoneDisplay(phoneInput.value);
      });
    }

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        setMsg("");
        if (!validate()) return;
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "전송 중…";
        }
        submitToSheet({
          date: dateInput ? dateInput.value : formatDate(new Date()),
          name: nameInput.value.trim(),
          phone: phoneInput.value.trim(),
          industry: getIndustryValue(),
          privacy: "동의"
        });
        form.reset();
        toggleIndustryOther();
        refreshDate();
        if (successBox) successBox.classList.add("is-show");
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "상담 신청하기";
        }
      });
    }

    var successBtn = root.querySelector(".sp-consult__success-btn");
    if (successBtn) {
      successBtn.addEventListener("click", function (e) {
        e.preventDefault();
        if (successBox) successBox.classList.remove("is-show");
        closeConsultModal(window);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
  setTimeout(boot, 500);
  setTimeout(boot, 1500);
})();
