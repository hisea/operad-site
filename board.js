/* operad.io — theme switcher, screenshot view tabs, and interactive Tasks well.
 * Zero external requests, zero tracking, progressive enhancement.
 */
(function () {
  var root = document.documentElement;
  var zh = /^zh/i.test(root.lang);

  /* ---------- Four themes (light, dark, paper, paper-dark) ---------- */
  var swatches = document.querySelectorAll("[data-set-theme]");
  function currentTheme() {
    var explicit = root.getAttribute("data-theme");
    if (explicit) return explicit;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function syncSwatches() {
    var active = currentTheme();
    swatches.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-theme") === active ? "true" : "false");
    });
  }
  swatches.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-set-theme");
      if (!next) return;
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("operad-theme", next); } catch (e) {}
      syncSwatches();
    });
  });
  var mq = window.matchMedia("(prefers-color-scheme: dark)");
  if (mq.addEventListener) mq.addEventListener("change", syncSwatches);
  syncSwatches();

  /* ---------- Hero screenshot view switcher (Inbox / Wiki) ---------- */
  var shotTabs = document.querySelectorAll("[data-shot-tab]");
  var shotPanels = document.querySelectorAll("[data-shot-panel]");
  var shotCap = document.getElementById("shot-caption");
  shotTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var target = tab.getAttribute("data-shot-tab");
      shotTabs.forEach(function (t) {
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      shotPanels.forEach(function (p) {
        p.hidden = p.getAttribute("data-shot-panel") !== target;
      });
      if (shotCap && tab.getAttribute("data-caption")) {
        shotCap.textContent = tab.getAttribute("data-caption");
      }
    });
  });

  /* ---------- Interactive Tasks well (ADR 0002 D2 exact words) ---------- */
  var filterTabs = document.querySelectorAll("[data-task-filter]");
  var taskItems = document.querySelectorAll(".task-item");
  var taskCount = document.getElementById("tasks-count");

  function applyFilter(filter) {
    var visible = 0;
    taskItems.forEach(function (item) {
      var match = item.getAttribute("data-filter") === filter;
      item.hidden = !match;
      if (match) visible += 1;
    });
    if (taskCount) taskCount.textContent = String(visible);
  }

  filterTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var filter = tab.getAttribute("data-task-filter");
      if (!filter) return;
      filterTabs.forEach(function (t) {
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      applyFilter(filter);
    });
  });

  taskItems.forEach(function (item) {
    var row = item.querySelector(".task-row");
    if (!row) return;
    row.addEventListener("click", function () {
      var open = item.classList.contains("is-open");
      taskItems.forEach(function (other) {
        other.classList.remove("is-open");
        var b = other.querySelector(".task-row");
        if (b) b.setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("is-open");
        row.setAttribute("aria-expanded", "true");
      }
    });
  });

  var T = zh
    ? {
        done: "完成",
        runningChecks: "工作中，测试中",
        checksPassed: "通过",
        mergedNotice: "已合并。合并后 261221-d2a8 开始。",
        recheckDone: "测试通过，审查没有发现问题。",
        mergedAnyway: "已由你确认并在测试未通过的情况下合并。",
      }
    : {
        done: "Done",
        runningChecks: "Working, Running checks",
        checksPassed: "passed",
        mergedNotice: "Merging. When it is merged, 261221-d2a8 starts.",
        recheckDone: "Checks passed. Review found no issues.",
        mergedAnyway: "Merged past failed checks by your confirmation.",
      };

  /* Pending task with checks passed: Done / Run checks again */
  var readyTask = document.getElementById("task-ready");
  if (readyTask) {
    var readyState = document.getElementById("task-ready-state");
    var readySteps = document.getElementById("task-ready-steps");
    var readyNotice = document.getElementById("task-ready-notice");
    var readyActs = document.getElementById("task-ready-acts");
    if (readyActs) {
      readyActs.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-action]");
        if (!btn) return;
        var act = btn.getAttribute("data-action");
        if (act === "done") {
          if (readyState) {
            readyState.textContent = T.done;
            readyState.className = "task-state is-ok";
          }
          if (readySteps) {
            readySteps.innerHTML = '<i class="past"></i><i class="past"></i><i class="past"></i><i class="past"></i>';
          }
          if (readyNotice) {
            readyNotice.textContent = T.mergedNotice;
            readyNotice.className = "task-notice";
            readyNotice.hidden = false;
          }
          readyActs.hidden = true;
        } else if (act === "recheck") {
          if (readyState) {
            readyState.textContent = T.runningChecks;
            readyState.className = "task-state is-pending";
          }
          if (readySteps) {
            readySteps.innerHTML = '<i class="past"></i><i class="past"></i><i class="now pulse"></i><i></i>';
          }
          setTimeout(function () {
            if (readyState) {
              readyState.textContent = zh ? "待处理" : "Pending";
              readyState.className = "task-state is-pending";
            }
            if (readySteps) {
              readySteps.innerHTML = '<i class="past"></i><i class="past"></i><i class="past"></i><i></i>';
            }
            if (readyNotice) {
              readyNotice.textContent = T.recheckDone;
              readyNotice.className = "task-notice";
              readyNotice.hidden = false;
            }
          }, 950);
        }
      });
    }
  }

  /* Checks-failed task: Done asks before Done anyway (ADR 0002 D5) */
  var failTask = document.getElementById("task-fail");
  if (failTask) {
    var failState = document.getElementById("task-fail-state");
    var failSteps = document.getElementById("task-fail-steps");
    var failRisk = document.getElementById("task-fail-risk");
    var failNotice = document.getElementById("task-fail-notice");
    var failActs = document.getElementById("task-fail-acts");
    failTask.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-fail-action]");
      if (!btn) return;
      var act = btn.getAttribute("data-fail-action");
      if (act === "ask-done") {
        if (failRisk) failRisk.hidden = false;
      } else if (act === "cancel") {
        if (failRisk) failRisk.hidden = true;
      } else if (act === "done-anyway") {
        if (failRisk) failRisk.hidden = true;
        if (failActs) failActs.hidden = true;
        if (failState) {
          failState.textContent = T.done;
          failState.className = "task-state is-ok";
        }
        if (failSteps) {
          failSteps.innerHTML = '<i class="past"></i><i class="past"></i><i class="err"></i><i class="past"></i>';
        }
        if (failNotice) {
          failNotice.textContent = T.mergedAnyway;
          failNotice.hidden = false;
        }
      }
    });
  }
})();
