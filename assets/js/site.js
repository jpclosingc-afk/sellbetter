/* How To Close — Shared UI Interactions (Mobile Nav, Objection Switcher, 2027 Checklist) */
(function () {
  "use strict";

  // 1. Mobile Navigation Drawer
  var navToggle = document.querySelector("[data-nav-toggle]");
  var mobileDrawer = document.getElementById("mobile-nav-drawer");
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileDrawer.classList.toggle("is-open", !isOpen);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        navToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.classList.remove("is-open");
        navToggle.focus();
      }
    });
  }

  // 2. 5-Tab Interactive Objection-Response Switcher (/handle-price-objections/)
  var tabList = document.querySelector("[data-objection-tabs]");
  if (tabList) {
    var tabs = Array.prototype.slice.call(tabList.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (tab) {
      return document.getElementById(tab.getAttribute("aria-controls"));
    });

    function activateTab(index, moveFocus) {
      tabs.forEach(function (t, i) {
        var active = i === index;
        t.setAttribute("aria-selected", String(active));
        t.setAttribute("tabindex", active ? "0" : "-1");
        if (panels[i]) {
          panels[i].hidden = !active;
        }
      });
      if (moveFocus && tabs[index]) {
        tabs[index].focus();
      }
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener("click", function () {
        activateTab(idx, false);
      });
      tab.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          activateTab((idx + 1) % tabs.length, true);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          activateTab((idx - 1 + tabs.length) % tabs.length, true);
        } else if (e.key === "Home") {
          e.preventDefault();
          activateTab(0, true);
        } else if (e.key === "End") {
          e.preventDefault();
          activateTab(tabs.length - 1, true);
        }
      });
    });
  }

  // 3. 8-Point Interactive 2027 Sales Diagnostic Checklist (/2027-sales-reset/)
  var checklist = document.querySelector("[data-sales-checklist]");
  if (checklist) {
    var items = Array.prototype.slice.call(checklist.querySelectorAll('[role="checkbox"]'));
    var scoreDisplay = document.getElementById("diagnostic-score-value");
    var resultBox = document.getElementById("diagnostic-result-box");
    var bandLabel = document.getElementById("diagnostic-band-label");
    var bandTitle = document.getElementById("diagnostic-band-title");
    var bandBody = document.getElementById("diagnostic-band-body");

    var BANDS = {
      low: {
        label: "0–3 TICKED · PRIORITY RESET NEEDED",
        title: "Your biggest Q1 2027 win is tightening structure, not chasing more leads.",
        body: "Good conversations are likely slipping away between discovery, pricing, and follow-up. Recommended next step: Take the free 24-question DISC Sales Test and book a free 15-minute call with a real person to work out your first fix."
      },
      mid: {
        label: "4–6 TICKED · SOLID BASE, CLEAR CONVERSION LEAKS",
        title: "Your fundamentals are working, but two or three friction points are capping your close rate.",
        body: "You are doing a lot right already. Map your current sales patterns with the free DISC Sales Test, tighten your objection and follow-up habits, and get real human feedback on a free 15-minute call with a real person."
      },
      high: {
        label: "7–8 TICKED · HIGH-DISCIPLINE OPERATOR",
        title: "Your sales process is tight — your 2027 edge is sharper behavioural calibration.",
        body: "With strong process discipline already in place, lifting average deal quality and adapting to tougher buyer styles will make the biggest difference. Book a free 15-minute call with a real person to fine-tune your top-end closing edge."
      }
    };

    function updateChecklist() {
      var count = items.filter(function (btn) {
        return btn.getAttribute("aria-checked") === "true";
      }).length;

      if (scoreDisplay) {
        scoreDisplay.textContent = count + " / " + items.length + " ticked";
      }

      var key = count <= 3 ? "low" : (count <= 6 ? "mid" : "high");
      var band = BANDS[key];
      if (resultBox) resultBox.setAttribute("data-band", key);
      if (bandLabel) bandLabel.textContent = band.label;
      if (bandTitle) bandTitle.textContent = band.title;
      if (bandBody) bandBody.textContent = band.body;
    }

    items.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var checked = btn.getAttribute("aria-checked") === "true";
        btn.setAttribute("aria-checked", String(!checked));
        updateChecklist();
      });
    });

    updateChecklist();
  }
})();
