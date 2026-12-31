/* ==========================================================================
   Path of Exile 2 — Complete Quality Guide Interactive Logic (Patch 1.0.1)
   Zero ES modules / Zero fetch() — Works natively via file:// & http://
   ========================================================================== */

(function () {
  "use strict";

  const TOOLTIPS = window.POE2_TOOLTIPS || {};

  /* ========================================================================
     UTILITIES
     ======================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function stripHtml(html) {
    return String(html).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  }

  function getItemIconSrc(key) {
    return (window.POE2_ITEM_ICONS && key && window.POE2_ITEM_ICONS[key]) || "";
  }

  function inlineIconHtml(key) {
    const src = getItemIconSrc(key);
    if (!src) return "";
    return `<img class="poe-inline-icon" src="${escapeHtml(src)}" alt="" aria-hidden="true" loading="lazy" decoding="async" onerror="this.remove()">`;
  }

  function decorateItemIcons(root) {
    if (!root || !window.POE2_ITEM_ICONS) return;
    const list = [];
    if (root.nodeType === 1 && root.matches(".poe-term[data-tooltip]")) {
      list.push(root);
    }
    if (root.querySelectorAll) {
      const found = root.querySelectorAll(".poe-term[data-tooltip]");
      for (let i = 0; i < found.length; i++) list.push(found[i]);
    }
    for (let i = 0; i < list.length; i++) {
      const el = list[i];
      if (el.classList.contains("no-inline-icon")) continue;
      if (el.querySelector(".poe-inline-icon")) continue;
      const iconKey = el.getAttribute("data-icon") || el.getAttribute("data-tooltip");
      const iconSrc = getItemIconSrc(iconKey);
      if (!iconSrc) continue;
      const img = document.createElement("img");
      img.className = "poe-inline-icon";
      img.src = iconSrc;
      img.alt = "";
      img.setAttribute("aria-hidden", "true");
      img.loading = "lazy";
      img.decoding = "async";
      img.onerror = function () {
        const wrap = this.parentNode;
        if (wrap && wrap.classList && wrap.classList.contains("poe-icon-word")) {
          this.remove();
          while (wrap.firstChild) wrap.parentNode.insertBefore(wrap.firstChild, wrap);
          wrap.remove();
        } else {
          this.remove();
        }
      };
      const first = el.firstChild;
      if (first && first.nodeType === 3) {
        const match = first.nodeValue.match(/^(\s*\S+)([\s\S]*)$/);
        if (match) {
          const wrap = document.createElement("span");
          wrap.className = "poe-icon-word";
          wrap.appendChild(img);
          wrap.appendChild(document.createTextNode(match[1]));
          first.nodeValue = match[2];
          el.insertBefore(wrap, first);
          if (!first.nodeValue) first.remove();
          continue;
        }
      }
      el.insertBefore(img, first);
    }
  }

  function initItemIconObserver() {
    if (!window.POE2_ITEM_ICONS || typeof MutationObserver === "undefined") return;
    const pending = new Set();
    let scheduled = false;

    function flush() {
      scheduled = false;
      pending.forEach((node) => {
        if (node.isConnected) decorateItemIcons(node);
      });
      pending.clear();
    }

    const obs = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        if (!m.addedNodes || !m.addedNodes.length) continue;
        if (m.target && m.target.closest && (m.target.closest("#poe-tooltip") || m.target.closest("#codex-modal"))) {
          continue;
        }
        for (let j = 0; j < m.addedNodes.length; j++) {
          const n = m.addedNodes[j];
          if (n.nodeType !== 1) continue;
          if (n.classList && (n.classList.contains("poe-inline-icon") || n.classList.contains("poe-icon-word"))) continue;
          pending.add(n);
        }
      }
      if (pending.size && !scheduled) {
        scheduled = true;
        Promise.resolve().then(flush);
      }
    });

    obs.observe(document.body, { childList: true, subtree: true });
  }

  function buildTooltipInnerHtml(entry, isPinned, showPinHint, iconKey) {
    const sections = [];

    if (entry.props && entry.props.length) {
      sections.push(
        `<div class="tt-section">${entry.props
          .map((p) => {
            const idx = p.indexOf(":");
            if (idx > -1) {
              const label = escapeHtml(p.slice(0, idx + 1));
              const val = escapeHtml(p.slice(idx + 1).trim());
              return `<div class="tt-prop">${label} <strong>${val}</strong></div>`;
            }
            return `<div class="tt-prop"><strong>${escapeHtml(p)}</strong></div>`;
          })
          .join("")}</div>`
      );
    }

    if (entry.implicits && entry.implicits.length) {
      sections.push(
        `<div class="tt-section">${entry.implicits
          .map((line) => `<div class="tt-implicit">${escapeHtml(line)}</div>`)
          .join("")}</div>`
      );
    }

    if (entry.fractured) {
      sections.push(
        `<div class="tt-section"><div class="tt-fractured">${escapeHtml(entry.fractured)}</div></div>`
      );
    }

    if (entry.explicits && entry.explicits.length) {
      sections.push(
        `<div class="tt-section">${entry.explicits
          .map((line) => `<div class="tt-explicit">${escapeHtml(line)}</div>`)
          .join("")}</div>`
      );
    }

    if (entry.sanctified) {
      sections.push(
        `<div class="tt-section"><div class="tt-sanctified">${escapeHtml(entry.sanctified)}</div></div>`
      );
    }

    if (entry.corrupted) {
      sections.push(
        `<div class="tt-section"><div class="tt-corrupted">${escapeHtml(entry.corrupted)}</div></div>`
      );
    }

    if (entry.warnings && entry.warnings.length) {
      sections.push(
        `<div class="tt-section">${entry.warnings
          .map((w) => `<div class="tt-warning"><strong>⚠ Warning:</strong> ${escapeHtml(w)}</div>`)
          .join("")}</div>`
      );
    }

    if (entry.note) {
      sections.push(
        `<div class="tt-section"><div class="tt-note">${escapeHtml(entry.note)}</div></div>`
      );
    }

    const hintText = showPinHint
      ? isPinned
        ? "Pinned · Click outside or press Esc"
        : "Click term to pin tooltip"
      : "Patch 1.0.1 Verified";

    const iconSrc = getItemIconSrc(iconKey);
    const iconHtml = iconSrc
      ? `<div class="tt-icon-wrap"><div class="tt-icon-slot"><img class="tt-icon-img" src="${escapeHtml(iconSrc)}" alt="" loading="lazy" decoding="async" onerror="this.closest('.tt-icon-wrap')?.remove()"></div></div>`
      : "";

    return `
      <div class="tt-header">
        <div class="tt-name">${escapeHtml(entry.name)}</div>
        <div class="tt-subtitle">${escapeHtml(entry.subtitle || "")}</div>
        ${showPinHint ? `<button type="button" class="tt-close-btn" aria-label="Close pinned tooltip">&times;</button>` : ""}
      </div>
      ${iconHtml}
      <div class="tt-body">
        ${sections.join('<div class="tt-divider"></div>')}
      </div>
      <div class="tt-footer">
        <span>${hintText}</span>
        <span class="tt-patch-badge">${escapeHtml(entry.patch || "1.0.1")}</span>
      </div>
    `;
  }

  /* ========================================================================
     1. AUTHENTIC POE2 TOOLTIP ENGINE (HOVER + FOCUS + CLICK-TO-PIN + CLAMP)
     ======================================================================== */
  const tooltipEl = document.getElementById("poe-tooltip");
  let activeTrigger = null;
  let activeKey = null;
  let isPinned = false;

  function positionTooltip(triggerEl) {
    if (!triggerEl || !tooltipEl) return;
    const pad = 10;
    const gap = 10;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Reset max constraints before measuring
    tooltipEl.style.left = "0px";
    tooltipEl.style.top = "0px";
    const tRect = triggerEl.getBoundingClientRect();
    const tipRect = tooltipEl.getBoundingClientRect();

    // Horizontal: center over trigger, then clamp cleanly inside viewport
    let left = tRect.left + tRect.width / 2 - tipRect.width / 2;
    if (left + tipRect.width > vw - pad) {
      left = vw - pad - tipRect.width;
    }
    if (left < pad) {
      left = pad;
    }

    // Vertical: prefer above trigger if space allows, else below, else clamp
    let top = tRect.top - tipRect.height - gap;
    if (top < pad) {
      const belowTop = tRect.bottom + gap;
      if (belowTop + tipRect.height <= vh - pad) {
        top = belowTop;
      } else {
        // Place where there is more space and clamp within viewport
        top = tRect.top > vh - tRect.bottom
          ? Math.max(pad, tRect.top - tipRect.height - gap)
          : Math.min(vh - pad - tipRect.height, belowTop);
      }
    }
    if (top + tipRect.height > vh - pad) {
      top = Math.max(pad, vh - pad - tipRect.height);
    }
    if (top < pad) {
      top = pad;
    }

    tooltipEl.style.left = Math.round(left) + "px";
    tooltipEl.style.top = Math.round(top) + "px";
  }

  function showTooltip(triggerEl, key, pin) {
    const entry = TOOLTIPS[key];
    if (!entry) return;
    activeTrigger = triggerEl;
    activeKey = key;
    isPinned = Boolean(pin);

    tooltipEl.setAttribute("data-cat", entry.category || "currency");
    const iconKey = (triggerEl && triggerEl.getAttribute("data-icon")) || key;
    tooltipEl.innerHTML = buildTooltipInnerHtml(entry, isPinned, true, iconKey);
    tooltipEl.classList.add("visible");
    tooltipEl.classList.toggle("pinned", isPinned);
    tooltipEl.setAttribute("aria-hidden", "false");

    positionTooltip(triggerEl);

    if (isPinned) {
      const closeBtn = tooltipEl.querySelector(".tt-close-btn");
      if (closeBtn) {
        closeBtn.addEventListener("click", function (ev) {
          ev.stopPropagation();
          hideTooltip(true);
        });
      }
    }
  }

  function hideTooltip(force) {
    if (isPinned && !force) return;
    isPinned = false;
    activeTrigger = null;
    activeKey = null;
    tooltipEl.classList.remove("visible", "pinned");
    tooltipEl.setAttribute("aria-hidden", "true");
    tooltipEl.style.left = "0px";
    tooltipEl.style.top = "0px";
  }

  // Event delegation across whole document for .poe-term
  document.addEventListener("mouseover", function (e) {
    if (isPinned) return;
    const term = e.target.closest(".poe-term");
    if (!term) return;
    const key = term.getAttribute("data-tooltip");
    if (key && key !== activeKey) {
      showTooltip(term, key, false);
    }
  });

  document.addEventListener("mouseout", function (e) {
    if (isPinned) return;
    const term = e.target.closest(".poe-term");
    if (!term) return;
    const toEl = e.relatedTarget;
    if (toEl && term.contains(toEl)) return;
    hideTooltip(false);
  });

  document.addEventListener("focusin", function (e) {
    if (isPinned) return;
    const term = e.target.closest(".poe-term");
    if (!term) return;
    const key = term.getAttribute("data-tooltip");
    if (key) showTooltip(term, key, false);
  });

  document.addEventListener("focusout", function (e) {
    if (isPinned) return;
    const term = e.target.closest(".poe-term");
    if (!term) return;
    hideTooltip(false);
  });

  document.addEventListener("click", function (e) {
    const term = e.target.closest(".poe-term");
    if (term) {
      e.preventDefault();
      e.stopPropagation();
      const key = term.getAttribute("data-tooltip");
      if (isPinned && activeTrigger === term && activeKey === key) {
        hideTooltip(true);
      } else if (key) {
        showTooltip(term, key, true);
      }
      return;
    }

    if (isPinned && !tooltipEl.contains(e.target)) {
      hideTooltip(true);
    }
  });

  document.addEventListener("keydown", function (e) {
    const term = document.activeElement && document.activeElement.closest(".poe-term");
    if (term && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      const key = term.getAttribute("data-tooltip");
      if (isPinned && activeTrigger === term) {
        hideTooltip(true);
      } else if (key) {
        showTooltip(term, key, true);
      }
      return;
    }

    if (e.key === "Escape") {
      if (isPinned) hideTooltip(true);
      closeCodex();
      closeSearchDropdown();
      closeMobileDrawer();
    }
  });

  window.addEventListener("resize", function () {
    if (activeTrigger && tooltipEl.classList.contains("visible")) {
      positionTooltip(activeTrigger);
    }
  });

  window.addEventListener("scroll", function () {
    if (activeTrigger && tooltipEl.classList.contains("visible")) {
      const rect = activeTrigger.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) {
        hideTooltip(true);
      } else {
        positionTooltip(activeTrigger);
      }
    }
  }, { passive: true });

  /* ========================================================================
     2. RENDER DYNAMIC SECTIONS (MATRIX, TIERS, CATALYSTS, FLASKS, CHARMS,
        CHECKLIST, MYTHS, PATCH TIMELINE, EDGE CASES)
     ======================================================================== */

  // --- Section 1: Master Matrix ---
  let currentMatrixFilter = "all";
  let currentMatrixSearch = "";

  function renderMatrix() {
    const tbody = document.getElementById("matrix-tbody");
    const q = currentMatrixSearch.trim().toLowerCase();

    const rows = window.MASTER_MATRIX_DATA.filter((row) => {
      if (currentMatrixFilter === "can" && !row.canHave) return false;
      if (currentMatrixFilter === "cannot" && row.canHave) return false;
      if (
        ["gear", "jewellery", "flasks", "gems", "endgame"].includes(currentMatrixFilter) &&
        row.group !== currentMatrixFilter
      ) {
        return false;
      }
      if (q) {
        const hay = (
          row.category + " " +
          stripHtml(row.classes) + " " +
          stripHtml(row.currency) + " " +
          stripHtml(row.effect) + " " +
          stripHtml(row.stdCap) + " " +
          stripHtml(row.maxCap) + " " +
          stripHtml(row.salvage) + " " +
          row.search
        ).toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; color:var(--text-muted); padding:22px;">No matrix entries match your current filter.</td></tr>`;
      return;
    }

    tbody.innerHTML = rows
      .map(
        (r, idx) => `
      <tr data-matrix-row="${idx}">
        <td><span class="status-badge ${r.canHave ? "badge-yes" : "badge-no"}">${r.canHave ? "CAN" : "CANNOT"}</span></td>
        <td><strong>${r.category}</strong></td>
        <td>${r.classes}</td>
        <td>${r.currency}</td>
        <td>${r.effect}</td>
        <td class="mono">${r.stdCap}</td>
        <td>${r.maxCap}</td>
        <td>${r.salvage}</td>
      </tr>`
      )
      .join("");
  }

  document.getElementById("matrix-filters").addEventListener("click", function (e) {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    currentMatrixFilter = btn.getAttribute("data-filter");
    this.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
    renderMatrix();
  });

  document.getElementById("matrix-search").addEventListener("input", function (e) {
    currentMatrixSearch = e.target.value;
    renderMatrix();
  });

  // --- Section 2: 6-Tier Quality Ceiling ---
  let activeTierId = 4; // Highlight 50% Patch 1.0.0 Hard Cap by default
  let tiersRendered = false;

  function renderTiers() {
    const grid = document.getElementById("tiers-grid");
    const panel = document.getElementById("tier-detail-panel");

    if (!tiersRendered) {
      grid.innerHTML = window.CEILING_TIERS.map(
        (t) => `
        <button type="button" class="tier-card ${t.id === activeTierId ? "active" : ""}" data-tier-id="${t.id}">
          <span class="tier-step">${t.step}</span>
          <span class="tier-cap-num" style="color:${t.color};">${t.cap}</span>
          <span class="tier-label">${t.label}</span>
          <div class="tier-bar-track"><div class="tier-bar-fill" style="width:${t.barPct}%; background:${t.color};"></div></div>
        </button>`
      ).join("");
      tiersRendered = true;
    } else {
      grid.querySelectorAll(".tier-card").forEach((btn) => {
        btn.classList.toggle("active", Number(btn.getAttribute("data-tier-id")) === activeTierId);
      });
    }

    const active = window.CEILING_TIERS.find((t) => t.id === activeTierId) || window.CEILING_TIERS[0];
    panel.innerHTML = `
      <div class="tier-detail-header">
        <h3 class="tier-detail-title">${active.title}</h3>
        <span class="status-badge badge-patch">${active.badge}</span>
      </div>
      <p style="margin:0;">${active.body}</p>
    `;
  }

  document.getElementById("tiers-grid").addEventListener("click", function (e) {
    const card = e.target.closest(".tier-card");
    if (!card) return;
    activeTierId = Number(card.getAttribute("data-tier-id"));
    renderTiers();
  });

  // --- Section 4: 13 Catalyst Families ---
  function renderCatalysts(filterStr) {
    const tbody = document.getElementById("catalyst-tbody");
    const q = (filterStr || "").trim().toLowerCase();

    const list = window.CATALYST_FAMILIES.filter((c) => {
      if (!q) return true;
      return `${c.std} ${c.ref} ${c.tag} ${c.patch} ${c.note}`.toLowerCase().includes(q);
    });

    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted); padding:18px;">No matching Catalyst family found.</td></tr>`;
      return;
    }

    tbody.innerHTML = list
      .map(
        (c) => `
      <tr>
        <td class="mono">${c.num}</td>
        <td>${window.poeTermHtml(c.key, c.std)}</td>
        <td>${window.poeTermHtml("refined-catalysts", c.ref).replace('data-tooltip="refined-catalysts"', `data-tooltip="refined-catalysts" data-icon="refined-${c.key}"`)}</td>
        <td><span class="tag-chip">${c.tag}</span></td>
        <td class="mono">${c.patch}</td>
        <td>${c.note}</td>
      </tr>`
      )
      .join("");
  }

  document.getElementById("catalyst-search").addEventListener("input", function (e) {
    renderCatalysts(e.target.value);
  });

  // --- Section 5: Unique Flasks & Unique Charms ---
  function renderFlasksAndCharms() {
    const fBody = document.getElementById("flasks-tbody");
    fBody.innerHTML = window.UNIQUE_FLASKS_DATA.map((f) => {
      const badgeClass =
        f.value === "High" ? "badge-high" : f.value === "Verify" ? "badge-verify" : "badge-low";
      return `
        <tr>
          <td>${window.poeTermHtml(f.key)}</td>
          <td>${f.base}</td>
          <td><span class="status-badge ${badgeClass}">${f.value}</span></td>
          <td>${f.effects}</td>
          <td>${f.interaction}</td>
        </tr>`;
    }).join("");

    const cBody = document.getElementById("charms-tbody");
    cBody.innerHTML = window.UNIQUE_CHARMS_DATA.map(
      (c) => `
      <tr>
        <td><strong>${c.name}</strong></td>
        <td>${c.base}</td>
        <td class="mono">${c.lvl}</td>
        <td>${c.note}</td>
      </tr>`
    ).join("");
  }

  // --- Section 7: Interactive Golden Crafting Checklist ---
  const CHECKLIST_STORAGE_KEY = "poe2_quality_crafting_checklist_v1";
  let checkedSteps = {};

  try {
    const saved = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (saved) checkedSteps = JSON.parse(saved) || {};
  } catch (_) {
    checkedSteps = {};
  }

  function saveChecklist() {
    try {
      localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedSteps));
    } catch (_) {
      /* Ignore storage restrictions on file:// */
    }
  }

  function renderChecklist() {
    const container = document.getElementById("checklist-items");
    const steps = window.CRAFTING_CHECKLIST_STEPS;
    let doneCount = 0;

    container.innerHTML = steps
      .map((s) => {
        const isChecked = Boolean(checkedSteps[s.id]);
        if (isChecked) doneCount++;
        return `
        <label class="checklist-step ${isChecked ? "checked" : ""}" data-step-id="${s.id}">
          <input type="checkbox" ${isChecked ? "checked" : ""}>
          <div>
            <div><span class="step-phase">${s.phase}</span><span class="step-title">${s.title}</span></div>
            <div class="step-desc">${s.desc}</div>
          </div>
        </label>`;
      })
      .join("");

    document.getElementById("checklist-progress").textContent = `${doneCount} / ${steps.length} Completed`;
  }

  document.getElementById("checklist-items").addEventListener("change", function (e) {
    const row = e.target.closest(".checklist-step");
    if (!row) return;
    const id = row.getAttribute("data-step-id");
    checkedSteps[id] = e.target.checked;
    saveChecklist();
    renderChecklist();
  });

  document.getElementById("checklist-reset-btn").addEventListener("click", function () {
    checkedSteps = {};
    saveChecklist();
    renderChecklist();
  });

  // --- Section 8: Myths & Patch Timeline ---
  function renderMyths() {
    const grid = document.getElementById("myths-grid");
    grid.innerHTML = window.MYTHS_DATA.map(
      (m) => `
      <article class="myth-card" id="myth-${m.num}">
        <div class="myth-top">
          <span class="myth-tag">Myth #${m.num}</span>
          <div class="myth-quote">"${escapeHtml(m.myth)}"</div>
        </div>
        <div class="myth-bottom">
          <span class="reality-tag">PoE2 Patch 1.0.1 Reality</span>
          <div class="myth-reality">${m.reality}</div>
        </div>
      </article>`
    ).join("");
  }

  let currentPatchFilter = "all";

  function renderPatchTimeline() {
    const list = document.getElementById("patch-timeline");
    const items = window.PATCH_TIMELINE_DATA.filter(
      (p) => currentPatchFilter === "all" || p.tags.includes(currentPatchFilter)
    );

    const tagNames = {
      gear: "Gear",
      jewellery: "Jewellery",
      flasks: "Flasks & Charms",
      gems: "Gems",
      endgame: "Endgame & Caps"
    };

    list.innerHTML = items
      .map(
        (p) => `
      <div class="timeline-item ${p.major ? "major" : ""}" id="patch-${p.version.replace(/\./g, "-")}">
        <div class="timeline-head">
          <span class="timeline-version">Patch ${p.version}</span>
          <span class="timeline-name">${p.name}</span>
          <span class="timeline-date">${p.date}</span>
        </div>
        <div class="timeline-body">${p.body}</div>
        <div class="timeline-tags">
          ${p.tags.map((t) => `<span class="tag-chip">${tagNames[t] || t}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");
  }

  document.getElementById("patch-filters").addEventListener("click", function (e) {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    currentPatchFilter = btn.getAttribute("data-patch-filter");
    this.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
    renderPatchTimeline();
  });

  // --- Section 9: Flagged Edge Cases ---
  function renderEdgeCases() {
    const container = document.getElementById("edge-cases-grid");
    container.innerHTML = window.EDGE_CASES_DATA.map(
      (ec) => `
      <article class="edge-case-card" id="edge-case-${ec.num}">
        <div class="edge-case-head">
          <h3 class="edge-case-title">${ec.num}. ${ec.title}</h3>
          <span class="status-badge badge-verify">Verify In-Game</span>
        </div>
        <div style="font-size:13.5px; color:var(--text-primary);">${ec.body}</div>
      </article>`
    ).join("");
  }

  /* ========================================================================
     3. INTERACTIVE CALCULATORS HUB (5 LIVE TABBED TOOLS)
     ======================================================================== */
  document.getElementById("calc-tabs").addEventListener("click", function (e) {
    const btn = e.target.closest(".calc-tab-btn");
    if (!btn) return;
    const target = btn.getAttribute("data-calc");
    this.querySelectorAll(".calc-tab-btn").forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    document.querySelectorAll(".calc-pane").forEach((pane) => {
      pane.classList.toggle("active", pane.id === `calc-pane-${target}`);
    });
  });

  // --- Calc 1: Weapon / Armour (More vs PoE1 Additive) ---
  let c1Mode = "weapon";

  function updateCalc1() {
    const base = Math.max(0, Number(document.getElementById("c1-base").value) || 0);
    const flat = Math.max(0, Number(document.getElementById("c1-flat").value) || 0);
    const inc = Math.max(0, Number(document.getElementById("c1-inc").value) || 0);
    const qual = Math.max(0, Math.min(50, Number(document.getElementById("c1-qual").value) || 0));

    document.getElementById("c1-base-readout").textContent = base;
    document.getElementById("c1-flat-readout").textContent = "+" + flat;
    document.getElementById("c1-inc-readout").textContent = inc + "%";
    document.getElementById("c1-qual-readout").textContent = qual + "%";

    const sumBase = base + flat;
    const preQual = sumBase * (1 + inc / 100);
    const poe2Val = preQual * (1 + qual / 100);
    const poe1Val = sumBase * (1 + (inc + qual) / 100);
    const diff = poe2Val - poe1Val;
    const diffPct = poe1Val > 0 ? (diff / poe1Val) * 100 : 0;

    document.getElementById("c1-poe2-val").textContent = poe2Val.toFixed(1);
    document.getElementById("c1-poe2-sub").textContent = `${(1 + qual / 100).toFixed(2)}× over ${preQual.toFixed(1)}`;
    document.getElementById("c1-poe1-val").textContent = poe1Val.toFixed(1);
    document.getElementById("c1-poe1-sub").textContent = `${inc + qual}% total local inc.`;
    document.getElementById("c1-diff-val").textContent = (diff >= 0 ? "+" : "") + diff.toFixed(1);
    document.getElementById("c1-diff-pct").textContent = `+${diffPct.toFixed(1)}% vs PoE1`;

    const maxBar = Math.max(poe2Val, poe1Val, 1);
    document.getElementById("c1-bar-poe2").style.width = `${(poe2Val / maxBar) * 100}%`;
    document.getElementById("c1-bar-poe1").style.width = `${(poe1Val / maxBar) * 100}%`;
    document.getElementById("c1-bar-poe2-txt").textContent = poe2Val.toFixed(1);
    document.getElementById("c1-bar-poe1-txt").textContent = poe1Val.toFixed(1);

    document.getElementById("c1-formula-live").innerHTML =
      `(${base} + ${flat}) × (1 + ${inc}%) × <span class="f-gold">(1 + ${qual}%)</span> = <span class="f-hi">${poe2Val.toFixed(1)}</span>`;

    const noteEl = document.getElementById("c1-note-box");
    if (c1Mode === "armour" && qual > 30) {
      noteEl.className = "callout callout-warning";
      noteEl.innerHTML = `<div class="callout-title">Armour Cap Reminder</div><p>Standard Armour, Shields, Bucklers, and Focuses cap at <strong>30%</strong> (via Exceptional bases or Vaal Armourer's Infuser). 40%–50% applies to 40%-max One-Hand Maces (${window.poeTermHtml("serles-grit")} / ${window.poeTermHtml("legacy-of-serles-grit")}).</p>`;
    } else if (c1Mode === "weapon") {
      noteEl.className = "callout callout-note";
      noteEl.innerHTML = `<div class="callout-title">Local Physical Only</div><p>Because PoE2 quality multiplies local <strong>% increased Phys + Iron Runes</strong>, the higher your local % rolls, the bigger the PoE2 advantage over pre-3.25 PoE1. Pure elemental bases (${window.poeTermHtml("crackling-quarterstaff")}, ${window.poeTermHtml("cultist-bow")}) have 0 base Physical Damage.</p>`;
    } else {
      noteEl.className = "callout callout-note";
      noteEl.innerHTML = `<div class="callout-title">Local Defences + Runic Ward</div><p>Applies identically to Armour, Evasion Rating, Energy Shield (incl. ${window.poeTermHtml("focus", "Focuses")}), and ${window.poeTermHtml("runic-ward")}. Does NOT scale Block Chance, Spirit, Life, or Resistances.</p>`;
    }
  }

  document.getElementById("c1-mode-group").addEventListener("click", function (e) {
    const btn = e.target.closest("[data-c1-mode]");
    if (!btn) return;
    c1Mode = btn.getAttribute("data-c1-mode");
    this.querySelectorAll("[data-c1-mode]").forEach((b) => b.classList.toggle("active", b === btn));
    if (c1Mode === "weapon") {
      document.getElementById("c1-base-label").textContent = "Base Physical Damage";
      document.getElementById("c1-flat-label").textContent = "Local Flat Added Physical Damage";
      document.getElementById("c1-base").value = 120;
      document.getElementById("c1-flat").value = 45;
    } else {
      document.getElementById("c1-base-label").textContent = "Base Defence (Armour / Evasion / ES / Runic Ward)";
      document.getElementById("c1-flat-label").textContent = "Local Flat Added Defence";
      document.getElementById("c1-base").value = 400;
      document.getElementById("c1-flat").value = 120;
      if (Number(document.getElementById("c1-qual").value) > 30) {
        document.getElementById("c1-qual").value = 30;
      }
    }
    updateCalc1();
  });

  ["c1-base", "c1-flat", "c1-inc", "c1-qual"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateCalc1);
  });

  document.querySelectorAll("[data-c1-inc]").forEach((btn) => {
    btn.addEventListener("click", function () {
      document.getElementById("c1-inc").value = this.getAttribute("data-c1-inc");
      updateCalc1();
    });
  });

  document.querySelectorAll("[data-c1-qual]").forEach((btn) => {
    btn.addEventListener("click", function () {
      document.getElementById("c1-qual").value = this.getAttribute("data-c1-qual");
      updateCalc1();
    });
  });

  // --- Calc 2: Catalyst & Breakpoint Calculator ---
  function updateCalc2() {
    const base = Math.max(0.1, Number(document.getElementById("c2-base").value) || 1);
    const qual = Math.max(0, Math.min(75, Number(document.getElementById("c2-qual").value) || 0));
    const ingEnabled = document.getElementById("c2-ing-toggle").checked;
    const ingSlider = document.getElementById("c2-ing-pct");
    ingSlider.disabled = !ingEnabled;
    const ingPct = Number(ingSlider.value) || 25;

    document.getElementById("c2-base-readout").textContent = "+" + base;
    document.getElementById("c2-qual-readout").textContent = qual + "%";
    document.getElementById("c2-ing-readout").textContent = "+" + ingPct + "%";

    const raw = (base * (100 + qual)) / 100;
    const floored = Math.floor(raw + 1e-9);
    const gained = floored - Math.floor(base + 1e-9);

    // Exact next integer breakpoint: smallest integer q > qual where floor(base*(100+q)/100) >= floored + 1
    const nextTarget = floored + 1;
    let nextBp = Math.ceil((nextTarget * 100) / base - 1e-9) - 100;
    if (nextBp <= qual) nextBp = qual + 1;
    const neededDelta = nextBp - qual;

    document.getElementById("c2-floored").textContent = "+" + floored;
    document.getElementById("c2-gain-sub").textContent =
      gained > 0 ? `+${gained} gained over base` : "No integer gain yet (floored down)";
    document.getElementById("c2-raw").textContent = raw.toFixed(2);
    document.getElementById("c2-next-bp").textContent = nextBp + "%";
    document.getElementById("c2-next-sub").textContent =
      nextBp <= 75
        ? `For +${nextTarget} (+${neededDelta}% more Q)`
        : `For +${nextTarget} (exceeds 75% ceiling)`;

    document.getElementById("c2-formula-live").innerHTML =
      `<span class="f-hi">floor</span>(${base} × (1 + ${qual}%)) = floor(${raw.toFixed(2)}) = <span class="f-gold">+${floored}</span>`;

    const ingResultEl = document.getElementById("c2-ing-result");
    if (ingEnabled) {
      const ingRaw = (floored * (100 + ingPct)) / 100;
      const ingFinal = Math.floor(ingRaw + 1e-9);
      ingResultEl.style.display = "block";
      ingResultEl.innerHTML = `<div class="callout-title">With ${window.poeTermHtml("ingenuity")} (+${ingPct}% Ring Bonus)</div><p>Ingenuity multiplies your Catalyst-boosted ring value again: <span class="mono">floor(${floored} × ${(1 + ingPct / 100).toFixed(2)}) = <strong>+${ingFinal}</strong></span> (raw ${ingRaw.toFixed(2)}, total <strong>+${ingFinal - Math.floor(base)}</strong> above base).</p>`;
    } else {
      ingResultEl.style.display = "none";
    }

    const capWarn = document.getElementById("c2-cap-warning");
    if (qual > 50) {
      capWarn.style.display = "block";
      capWarn.innerHTML = `<div class="callout-title">Section 9 Verification Note (&gt;50% Alternate Quality)</div><p>Reaching <strong>${qual}%</strong> requires a ${window.poeTermHtml("breach-ring")} / ${window.poeTermHtml("refined-breach-ring")} + ${window.poeTermHtml("essence-of-the-breach")} (+20% Fractured) + ${window.poeTermHtml("vaal-catalysing-infuser")} (+10%). Verify in-game whether any 1.0.x hotfix clamps Alternate Quality at 50%.</p>`;
    } else {
      capWarn.style.display = "none";
    }
  }

  ["c2-base", "c2-qual", "c2-ing-pct"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateCalc2);
  });
  document.getElementById("c2-ing-toggle").addEventListener("change", updateCalc2);

  document.querySelectorAll("[data-c2-base]").forEach((btn) => {
    btn.addEventListener("click", function () {
      document.getElementById("c2-base").value = this.getAttribute("data-c2-base");
      updateCalc2();
    });
  });

  document.querySelectorAll("[data-c2-qual]").forEach((btn) => {
    btn.addEventListener("click", function () {
      document.getElementById("c2-qual").value = this.getAttribute("data-c2-qual");
      updateCalc2();
    });
  });

  // --- Calc 3: Charm 0.1s Truncation Checker ---
  function calcCharmDuration(baseSec, modPct, qPct) {
    const mult = Math.max(0.1, (100 + modPct + qPct) / 100);
    const raw = baseSec * mult;
    const truncated = Math.floor(raw * 10 + 1e-9) / 10;
    return { raw, truncated };
  }

  function updateCalc3() {
    const base = Math.max(0.5, Number(document.getElementById("c3-base").value) || 4.0);
    const bijouOn = document.getElementById("c3-bijou-toggle").checked;
    const bijouSlider = document.getElementById("c3-bijou-val");
    bijouSlider.disabled = !bijouOn;
    const bijouPenalty = bijouOn ? -(Number(bijouSlider.value) || 50) : 0;
    const otherMod = Number(document.getElementById("c3-other").value) || 0;
    const totalNonQ = bijouPenalty + otherMod;

    document.getElementById("c3-base-readout").textContent = base.toFixed(1) + "s";
    document.getElementById("c3-bijou-readout").textContent = "-" + bijouSlider.value + "%";
    document.getElementById("c3-other-readout").textContent = (otherMod >= 0 ? "+" : "") + otherMod + "%";

    const d0 = calcCharmDuration(base, totalNonQ, 0);
    const d20 = calcCharmDuration(base, totalNonQ, 20);
    const d23 = calcCharmDuration(base, totalNonQ, 23);

    document.getElementById("c3-q0").textContent = d0.truncated.toFixed(1) + "s";
    document.getElementById("c3-q0-raw").textContent = `Raw: ${d0.raw.toFixed(2)}s`;
    document.getElementById("c3-q20").textContent = d20.truncated.toFixed(1) + "s";
    document.getElementById("c3-q20-raw").textContent = `Raw: ${d20.raw.toFixed(2)}s`;
    document.getElementById("c3-q23").textContent = d23.truncated.toFixed(1) + "s";
    document.getElementById("c3-q23-raw").textContent = `Raw: ${d23.raw.toFixed(2)}s`;

    const vaalGain = Number((d23.truncated - d20.truncated).toFixed(1));
    const q23Box = document.getElementById("c3-q23-box");
    const verdictEl = document.getElementById("c3-verdict");

    if (vaalGain > 0) {
      q23Box.className = "kpi-box gem";
      verdictEl.className = "callout callout-tip";
      verdictEl.innerHTML = `<div class="callout-title">20% → 23% Vaal Orb Verdict: +${vaalGain.toFixed(1)}s GAINED</div><p>At <strong>${base.toFixed(1)}s</strong> base (${totalNonQ >= 0 ? "+" : ""}${totalNonQ}% non-Q mods), hitting 23% via ${window.poeTermHtml("vaal-orb")} crosses a 0.1s boundary (<span class="mono">${d20.truncated.toFixed(1)}s → ${d23.truncated.toFixed(1)}s</span>). Remember: ${window.poeTermHtml("glassblowers-bauble", "Baubles")} CANNOT be used on Charms!</p>`;
    } else {
      q23Box.className = "kpi-box danger";
      verdictEl.className = "callout callout-warning";
      verdictEl.innerHTML = `<div class="callout-title">20% → 23% Vaal Orb Verdict: 0.0s WASTED!</div><p>Because Charm duration truncates down to 0.1s, <span class="mono">${d23.raw.toFixed(2)}s</span> truncates right back to <strong>${d23.truncated.toFixed(1)}s</strong> — identical to 20% quality (<span class="mono">${d20.truncated.toFixed(1)}s</span>). Do NOT risk bricking a 20% Charm with a Vaal Orb solely for +3% quality!</p>`;
    }

    const bijouWarn = document.getElementById("c3-bijou-warning");
    if (bijouOn) {
      const slowDown = Number((d20.truncated - d0.truncated).toFixed(1));
      bijouWarn.style.display = "block";
      bijouWarn.innerHTML = `<div class="callout-title">Bijouloop Re-Trigger Warning (${window.poeTermHtml("bijouborne")} + ${window.poeTermHtml("beiras-anguish")})</div><p>Charm quality (+1% <em>increased</em> duration) stacks additively against Bijouborne's ${bijouPenalty}% reduced duration. Running 20% quality makes your charm last <strong>+${slowDown.toFixed(1)}s longer</strong> (<span class="mono">${d0.truncated.toFixed(1)}s → ${d20.truncated.toFixed(1)}s</span>), which <strong>slows down</strong> self-ignite re-trigger loops — prefer <strong>0% quality</strong> for max trigger rate!</p>`;
    } else {
      bijouWarn.style.display = "none";
    }
  }

  ["c3-base", "c3-bijou-val", "c3-other"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateCalc3);
  });
  document.getElementById("c3-bijou-toggle").addEventListener("change", updateCalc3);

  document.querySelectorAll("[data-c3-base]").forEach((btn) => {
    btn.addEventListener("click", function () {
      document.getElementById("c3-base").value = this.getAttribute("data-c3-base");
      updateCalc3();
    });
  });

  // --- Calc 4: Skill Gem Quality Stacker ---
  let c4BaseQ = 23;

  function updateCalc4() {
    const ascRadio = document.querySelector('input[name="c4-asc"]:checked');
    const asc = ascRadio ? ascRadio.value : "none";
    const monkVal = Number(document.getElementById("c4-monk-val").value) || 12;
    const ascQ = asc === "gemling" ? 6 : asc === "monk" ? monkVal : 0;

    const paragonQ = document.getElementById("c4-paragon").checked ? 5 : 0;
    const kurgalQ = document.getElementById("c4-kurgal").checked
      ? Number(document.getElementById("c4-kurgal-val").value) || 5
      : 0;
    const loreQ = document.getElementById("c4-loreweave").checked
      ? Number(document.getElementById("c4-loreweave-val").value) || 5
      : 0;
    const foxQ = document.getElementById("c4-fox").checked ? 5 : 0;
    const diallaQ = document.getElementById("c4-dialla").checked ? 5 : 0;

    const externalQ = ascQ + paragonQ + kurgalQ + loreQ + foxQ + diallaQ;
    const totalQ = c4BaseQ + externalQ;

    document.getElementById("c4-total-q").textContent = totalQ + "%";
    document.getElementById("c4-breakdown").textContent = `${c4BaseQ}% base + ${externalQ}% external (uncapped by 1.0.0)`;
    document.getElementById("c4-mult").textContent = (totalQ / 20).toFixed(2) + "×";

    const thaumEl = document.getElementById("c4-thaum-badge");
    if (asc === "gemling") {
      thaumEl.className = "callout callout-tip";
      thaumEl.innerHTML = `<div class="callout-title">Advanced Thaumaturgy Active (+6% Minor Nodes)</div><p>Every socketed skill gem ALSO gains its <strong>second unique quality effect</strong> scaled to <strong>${totalQ}%</strong> (hold Alt on any gem). <em>Crystalline Potential was removed in Patch 0.5.0.</em></p>`;
    } else if (asc === "monk") {
      thaumEl.className = "callout callout-note";
      thaumEl.innerHTML = `<div class="callout-title">Monk Martial Artist — Fists of Stone (+${monkVal}%)</div><p>Highest single global skill quality source (mutually exclusive with Gemling Legionnaire). Glove Armourer's Scrap quality is preserved.</p>`;
    } else {
      thaumEl.className = "callout callout-note";
      thaumEl.innerHTML = `<div class="callout-title">Patch 1.0.0 External Quality Clarification</div><p>Patch 1.0.0's 50% hard cap applies only to quality <em>on the item itself</em> — external global/support quality stacks additively past 50%.</p>`;
    }

    // Integer & continuous breakpoints
    const projCount = Math.floor(totalQ / 20);
    const nextProjQ = (projCount + 1) * 20;

    const chainCount = Math.floor((totalQ * 3) / 20 + 1e-9);
    const nextChainQ = Math.ceil(((chainCount + 1) * 20) / 3 - 1e-9);

    const metaEnergy = (totalQ * 0.75).toFixed(2).replace(/\.00$/, "");
    const resEff = (totalQ * 0.5).toFixed(1).replace(/\.0$/, "");
    const estSpirit = Math.floor(100 / (1 + (totalQ * 0.5) / 100));
    const radiusM = (totalQ * 0.02).toFixed(2);

    document.getElementById("c4-breakpoints").innerHTML = `
      <div class="breakpoint-item">
        <div><strong>+(0–1) Projectiles / 20% Q</strong><div style="font-size:11.5px; color:var(--text-secondary);">e.g. Freezing Shards (discrete floored)</div></div>
        <div class="breakpoint-val">+${projCount} Proj<span class="breakpoint-next">Next (+${projCount + 1}) at ${nextProjQ}% Q</span></div>
      </div>
      <div class="breakpoint-item">
        <div><strong>+(0–3) Chains / 20% Q</strong><div style="font-size:11.5px; color:var(--text-secondary);">e.g. ${window.poeTermHtml("orb-of-storms")} (discrete floored)</div></div>
        <div class="breakpoint-val">+${chainCount} Chains<span class="breakpoint-next">Next (+${chainCount + 1}) at ${nextChainQ}% Q</span></div>
      </div>
      <div class="breakpoint-item">
        <div><strong>(0–15)% Meta Energy Gained / 20% Q</strong><div style="font-size:11.5px; color:var(--text-secondary);">e.g. ${window.poeTermHtml("cast-on-elemental-ailment")}</div></div>
        <div class="breakpoint-val">+${metaEnergy}% Energy<span class="breakpoint-next">0.75% per 1% Q (continuous)</span></div>
      </div>
      <div class="breakpoint-item">
        <div><strong>(0–10)% Reservation Efficiency / 20% Q</strong><div style="font-size:11.5px; color:var(--text-secondary);">e.g. ${window.poeTermHtml("archmage")} / Cast on Critical (100 Spirit base)</div></div>
        <div class="breakpoint-val">+${resEff}% Eff.<span class="breakpoint-next">~${estSpirit} Spirit est. (verify rounding in-game)</span></div>
      </div>
      <div class="breakpoint-item">
        <div><strong>+(0–0.4)m Radius / 20% Q</strong><div style="font-size:11.5px; color:var(--text-secondary);">e.g. Herald of Ice / Wind Dancer</div></div>
        <div class="breakpoint-val">+${radiusM} m<span class="breakpoint-next">0.02m per 1% Q (continuous)</span></div>
      </div>
    `;
  }

  document.getElementById("c4-base-group").addEventListener("click", function (e) {
    const btn = e.target.closest("[data-c4-base]");
    if (!btn) return;
    c4BaseQ = Number(btn.getAttribute("data-c4-base"));
    this.querySelectorAll("[data-c4-base]").forEach((b) => b.classList.toggle("active", b === btn));
    updateCalc4();
  });

  document.querySelectorAll('input[name="c4-asc"]').forEach((r) => r.addEventListener("change", updateCalc4));
  ["c4-monk-val", "c4-paragon", "c4-kurgal", "c4-kurgal-val", "c4-loreweave", "c4-loreweave-val", "c4-fox", "c4-dialla"].forEach(
    (id) => {
      document.getElementById(id).addEventListener("change", updateCalc4);
    }
  );

  // --- Calc 5: Salvage Bench Yield Calculator ---
  function updateCalc5() {
    const type = document.getElementById("c5-type").value;
    const qual = Math.max(0, Math.min(50, Number(document.getElementById("c5-qual").value) || 0));
    const sockets = Math.max(0, Math.min(3, Number(document.getElementById("c5-sockets").value) || 0));

    document.getElementById("c5-qual-readout").textContent = qual + "%";
    document.getElementById("c5-sockets-readout").textContent = sockets + (sockets === 1 ? " Socket" : " Sockets");

    const hasSockets = ["martial", "armour", "caster"].includes(type);
    document.getElementById("c5-sockets-group").style.opacity = hasSockets ? "1" : "0.4";
    document.getElementById("c5-sockets").disabled = !hasSockets;

    const out = document.getElementById("c5-results");

    if (type === "gem") {
      out.innerHTML = `
        <div class="kpi-box danger" style="margin-bottom:14px;">
          <div class="kpi-label">Salvage Bench Result</div>
          <div class="kpi-value">REJECTED</div>
          <div class="kpi-sub">Skill, Spirit, Meta, and Support Gems CANNOT be salvaged!</div>
        </div>
        <div class="callout callout-danger" style="margin-bottom:0;">
          <div class="callout-title">No GCP Vendor Recipe Either</div>
          <p>PoE2 has <strong>no Salvage Bench conversion for Gems</strong> and <strong>no PoE1 40% combined-quality vendor recipe</strong>. Town vendors pay Gold ONLY. Obtain ${window.poeTermHtml("gemcutters-prism", "GCPs")} from world drops (ilvl 12+), bosses, strongboxes, or the Currency Exchange.</p>
        </div>`;
      return;
    }

    if (type === "jewellery") {
      out.innerHTML = `
        <div class="kpi-box primary" style="margin-bottom:14px;">
          <div class="kpi-label">Salvage Output (Patch 0.5.0+)</div>
          <div class="kpi-value">Portion of Catalysts</div>
          <div class="kpi-sub">Returns a portion of the Breach Catalysts used on this ${qual}% ring/amulet</div>
        </div>
        <div class="callout callout-note" style="margin-bottom:0;">
          <div class="callout-title">Exact Divisor Unpublished (Section 9)</div>
          <p>Official Patch 0.5.0 notes confirm Alternate Quality jewellery salvages into <em>"a portion of the Catalysts used"</em> without publishing a fixed 5% divisor. <strong>Unique Warning:</strong> Never salvage unwanted Uniques if you want Chance Shards — Disenchant them at Una/Zarka/Servi instead!</p>
        </div>`;
      return;
    }

    const currencyMap = {
      martial: { key: "blacksmiths-whetstone", name: "Blacksmith's Whetstone" },
      armour: { key: "armourers-scrap", name: "Armourer's Scrap" },
      caster: { key: "arcanists-etcher", name: "Arcanist's Etcher" },
      flask: { key: "glassblowers-bauble", name: "Glassblower's Bauble" },
      charm: { key: "glassblowers-bauble", name: "Glassblower's Bauble" }
    };

    const cur = currencyMap[type];
    const guaranteed = Math.floor(qual / 5);
    const rem = qual % 5;
    const remChance = rem * 20;
    const avg = (qual / 5).toFixed(2);
    const shards = hasSockets ? sockets : 0;

    let extraNote = `Corrupted gear with quality or sockets <strong>CAN</strong> be salvaged at the ${window.poeTermHtml("salvage-bench")}. <strong>Never salvage unwanted Uniques</strong> if you want Chance Shards — Disenchant them at Una/Zarka/Servi (no buyback!).`;
    if (type === "charm") {
      extraNote = `<strong>PoE2 Irony:</strong> Salvaging a quality Charm returns ${window.poeTermHtml("glassblowers-bauble", "Glassblower's Baubles")} (since 0.1.1), even though Baubles CANNOT be applied back onto Charms!`;
    } else if (hasSockets && shards > 0) {
      extraNote += ` Do not assume socketed Runes or Soul Cores are refunded when salvaging for ${window.poeTermHtml("artificers-orb", "Artificer's Shards")}.`;
    }

    out.innerHTML = `
      <div class="result-kpi-grid">
        <div class="kpi-box primary">
          <div class="kpi-label">Guaranteed Yield</div>
          <div class="kpi-value">${guaranteed}×</div>
          <div class="kpi-sub">${window.poeTermHtml(cur.key, cur.name)}</div>
        </div>
        <div class="kpi-box gem">
          <div class="kpi-label">Remainder +1 Chance</div>
          <div class="kpi-value">${remChance}%</div>
          <div class="kpi-sub">${rem > 0 ? `From ${rem}% leftover (avg ${avg})` : `Exact multiple of 5% (avg ${avg})`}</div>
        </div>
        <div class="kpi-box">
          <div class="kpi-label">Artificer's Shards</div>
          <div class="kpi-value">${shards}</div>
          <div class="kpi-sub">${hasSockets ? `${(shards / 10).toFixed(1)} Artificer's Orb` : "N/A on Flasks/Charms"}</div>
        </div>
      </div>
      <div class="formula-box">
        Guaranteed = floor(${qual} / 5) = <span class="f-gold">${guaranteed}</span> &nbsp;|&nbsp; Remainder = (${qual} mod 5) × 20% = <span class="f-hi">${remChance}%</span> chance for +1
      </div>
      <div class="callout callout-warning" style="margin-bottom:0;">
        <div class="callout-title">Salvage Bench Reminder</div>
        <p>${extraNote}</p>
      </div>
    `;
  }

  ["c5-type", "c5-qual", "c5-sockets"].forEach((id) => {
    document.getElementById(id).addEventListener("input", updateCalc5);
    document.getElementById(id).addEventListener("change", updateCalc5);
  });

  document.querySelectorAll("[data-c5-qual]").forEach((btn) => {
    btn.addEventListener("click", function () {
      document.getElementById("c5-qual").value = this.getAttribute("data-c5-qual");
      updateCalc5();
    });
  });

  /* ========================================================================
     4. TOOLTIP CODEX MODAL (BROWSE & SEARCH ALL 86 POE2 ITEM CARDS)
     ======================================================================== */
  const codexModal = document.getElementById("codex-modal");
  const codexGrid = document.getElementById("codex-grid");
  const codexSearchInput = document.getElementById("codex-search");
  let codexCategory = "all";
  let codexFocusKey = null;

  const tooltipKeys = Object.keys(TOOLTIPS);
  document.getElementById("codex-count").textContent = tooltipKeys.length;

  function matchesCodexCategory(cat, filter) {
    if (filter === "all") return true;
    if (filter === "rare-magic") return cat === "rare" || cat === "magic";
    if (filter === "special") return cat === "warning" || cat === "sanctified" || cat === "fractured";
    return cat === filter;
  }

  function renderCodex() {
    const q = (codexSearchInput.value || "").trim().toLowerCase();
    const matched = tooltipKeys.filter((k) => {
      const e = TOOLTIPS[k];
      if (!matchesCodexCategory(e.category, codexCategory)) return false;
      if (!q) return true;
      const hay = [
        e.name,
        e.subtitle,
        e.patch,
        (e.props || []).join(" "),
        (e.implicits || []).join(" "),
        (e.explicits || []).join(" "),
        (e.warnings || []).join(" "),
        e.fractured || "",
        e.corrupted || "",
        e.sanctified || "",
        e.note || ""
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (!matched.length) {
      codexGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:36px; color:var(--text-muted);">No PoE2 item cards match your search.</div>`;
      return;
    }

    codexGrid.innerHTML = matched
      .map((k) => {
        const entry = TOOLTIPS[k];
        const focused = codexFocusKey === k ? "codex-focus" : "";
        return `<div class="poe-tooltip codex-card ${focused}" data-cat="${entry.category}" id="codex-item-${k}">${buildTooltipInnerHtml(entry, false, false, k)}</div>`;
      })
      .join("");

    if (codexFocusKey) {
      const el = document.getElementById(`codex-item-${codexFocusKey}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function openCodex(focusKey) {
    hideTooltip(true);
    codexFocusKey = focusKey || null;
    if (focusKey && TOOLTIPS[focusKey]) {
      codexCategory = "all";
      codexSearchInput.value = "";
      document.querySelectorAll("#codex-cat-filters .filter-pill").forEach((b) => {
        b.classList.toggle("active", b.getAttribute("data-codex-cat") === "all");
      });
    }
    codexModal.classList.add("open");
    document.body.style.overflow = "hidden";
    renderCodex();
    if (!focusKey) codexSearchInput.focus();
  }

  function closeCodex() {
    if (!codexModal.classList.contains("open")) return;
    codexModal.classList.remove("open");
    document.body.style.overflow = "";
    codexFocusKey = null;
  }

  document.getElementById("open-codex-btn").addEventListener("click", () => openCodex(null));
  document.getElementById("hero-open-codex").addEventListener("click", () => openCodex(null));
  document.getElementById("codex-close-btn").addEventListener("click", closeCodex);
  codexModal.addEventListener("click", function (e) {
    if (e.target === codexModal) closeCodex();
  });

  codexSearchInput.addEventListener("input", function () {
    codexFocusKey = null;
    renderCodex();
  });

  document.getElementById("codex-cat-filters").addEventListener("click", function (e) {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    codexCategory = btn.getAttribute("data-codex-cat");
    codexFocusKey = null;
    this.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
    renderCodex();
  });

  /* ========================================================================
     5. GLOBAL QUICK-SEARCH (SECTIONS, MATRIX, CATALYSTS, MYTHS, TOOLTIPS)
     ======================================================================== */
  const globalSearchInput = document.getElementById("global-search");
  const searchDropdown = document.getElementById("search-results");
  const searchClearBtn = document.getElementById("search-clear-btn");
  const searchKbd = document.getElementById("search-kbd");
  let searchFlatResults = [];
  let searchActiveIndex = -1;

  const GUIDE_SECTIONS_INDEX = [
    { id: "sec-matrix", title: "01. Master Matrix: What Can & Cannot Have Quality", snippet: "Weapons, Armour, Focuses, Quivers, Belts, Catalysts, Jewels, Flasks, Charms, Gems, Waystones, Strongboxes" },
    { id: "sec-tiers", title: "02. The Six Quality Ceiling Tiers", snippet: "20% standard, 23% Vaal, 30% Exceptional/Infusers, 50% Patch 1.0.0 hard cap, 70%/75%* Breach, 54-62%+ external skill Q" },
    { id: "sec-calculators", title: "Interactive Calculators Hub (5 Tools)", snippet: "Weapon/Armour More vs PoE1, Catalyst Breakpoint, Charm 0.1s Truncation, Skill Gem Stacker, Salvage Bench Yield" },
    { id: "sec-equipment", title: "03. Equipment & Gear Quality", snippet: "Blacksmith's Whetstone, Serle's Grit 50%, Armourer's Scrap, Focuses, Runic Ward, Arcanist's Etcher, Sceptre Spirit fix, Quivers" },
    { id: "sec-jewellery", title: "04. Jewellery, Jewels & Breach Catalysts", snippet: "13 Catalyst families, Refined Catalysts, Necrotic, Genesis Tree, +3 to +4 Skill Amulets, Breach Ring, Ingenuity, Omen of Catalysing Exaltation" },
    { id: "sec-flasks", title: "05. Flasks & Charms", snippet: "Glassblower's Bauble 1% more recovery, all 7 Unique Flasks, all 12 Unique Charms, no Baubles on Charms, 0.1s truncation, Bijouborne" },
    { id: "sec-gems", title: "06. Gems & Skills Quality", snippet: "GCP +5%, Vaal 23%, Crystallised Corruption, Gemling Advanced Thaumaturgy, Fists of Stone, Paragon, of Kurgal, Loreweave, Fox Idol, Dialla's Desire" },
    { id: "sec-crafting", title: "07. Crafting, Vaal Infusers, Farming & Salvage", snippet: "4 split Vaal Infusers, Golden Crafting Order Checklist, Verisium Anvil Runeforging wipe, Sanctification, Atlas Exceptional, Salvage Bench 5% rule" },
    { id: "sec-myths", title: "08. PoE1 Myths, 0.1.0 Traps & Patch History", snippet: "12 Myth vs Reality cards and filterable Patch 0.1.0 through 1.0.1 timeline" },
    { id: "sec-edge-cases", title: "09. Explicitly Flagged Edge Cases", snippet: "Per-click increments, 50% vs 70%/75% Breach Ring, Unique Jewels, Catalyst salvage ratio, Loreweave 7%, Darkness Enthroned, Cradle of Blood" }
  ];

  function jumpToElement(elId) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    el.classList.remove("flash-highlight");
    void el.offsetWidth;
    el.classList.add("flash-highlight");
  }

  function runGlobalSearch(rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    searchClearBtn.classList.toggle("visible", q.length > 0);
    searchKbd.style.display = q.length > 0 ? "none" : "";

    if (!q) {
      closeSearchDropdown();
      return;
    }

    const groups = [];

    // 1. Tooltips
    const ttMatches = tooltipKeys
      .map((k) => ({ key: k, e: TOOLTIPS[k] }))
      .filter(({ e }) =>
        `${e.name} ${e.subtitle} ${(e.explicits || []).join(" ")} ${(e.warnings || []).join(" ")} ${e.note || ""}`
          .toLowerCase()
          .includes(q)
      )
      .slice(0, 6)
      .map(({ key, e }) => ({
        title: e.name,
        snippet: e.subtitle || (e.explicits && e.explicits[0]) || "",
        badge: "Tooltip",
        iconKey: key,
        action: () => openCodex(key)
      }));
    if (ttMatches.length) groups.push({ label: "PoE2 Item & Mechanic Tooltips", items: ttMatches });

    // 2. Guide Sections
    const secMatches = GUIDE_SECTIONS_INDEX.filter((s) =>
      (s.title + " " + s.snippet).toLowerCase().includes(q)
    )
      .slice(0, 4)
      .map((s) => ({
        title: s.title,
        snippet: s.snippet,
        badge: "Section",
        action: () => jumpToElement(s.id)
      }));
    if (secMatches.length) groups.push({ label: "Guide Sections", items: secMatches });

    // 3. Master Matrix rows
    const matMatches = window.MASTER_MATRIX_DATA.filter((r) =>
      (
        r.category + " " +
        stripHtml(r.classes) + " " +
        stripHtml(r.currency) + " " +
        stripHtml(r.effect) + " " +
        stripHtml(r.stdCap) + " " +
        stripHtml(r.maxCap) + " " +
        stripHtml(r.salvage) + " " +
        r.search
      ).toLowerCase().includes(q)
    )
      .slice(0, 4)
      .map((r) => ({
        title: stripHtml(r.category),
        snippet: `${r.canHave ? "CAN have quality" : "CANNOT have quality"} — ${stripHtml(r.effect)}`,
        badge: r.canHave ? "Matrix: CAN" : "Matrix: NO",
        action: () => {
          currentMatrixFilter = "all";
          currentMatrixSearch = stripHtml(r.category).split(" ")[0];
          document.querySelectorAll("#matrix-filters .filter-pill").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-filter") === "all");
          });
          document.getElementById("matrix-search").value = currentMatrixSearch;
          renderMatrix();
          jumpToElement("sec-matrix");
        }
      }));
    if (matMatches.length) groups.push({ label: "Master Matrix Rows", items: matMatches });

    // 4. Myths & Edge Cases
    const mythMatches = window.MYTHS_DATA.filter((m) =>
      (m.myth + " " + stripHtml(m.reality)).toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((m) => ({
        title: `Myth #${m.num}: "${m.myth}"`,
        snippet: stripHtml(m.reality),
        badge: "Myth",
        action: () => jumpToElement(`myth-${m.num}`)
      }));
    if (mythMatches.length) groups.push({ label: "PoE1 Myths & Traps", items: mythMatches });

    // 5. Patch Timeline
    const patchMatches = window.PATCH_TIMELINE_DATA.filter((p) =>
      (p.version + " " + p.name + " " + stripHtml(p.body)).toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((p) => ({
        title: `Patch ${p.version} — ${p.name}`,
        snippet: stripHtml(p.body),
        badge: "Patch",
        action: () => {
          currentPatchFilter = "all";
          document.querySelectorAll("#patch-filters .filter-pill").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-patch-filter") === "all");
          });
          renderPatchTimeline();
          jumpToElement(`patch-${p.version.replace(/\./g, "-")}`);
        }
      }));
    if (patchMatches.length) groups.push({ label: "Patch History", items: patchMatches });

    searchFlatResults = [];
    searchActiveIndex = -1;

    if (!groups.length) {
      searchDropdown.innerHTML = `<div class="search-empty">No matches for "<strong>${escapeHtml(rawQuery)}</strong>". Try searching e.g. <em>Focus</em>, <em>Sibilant</em>, <em>Charm</em>, <em>Gemling</em>, or <em>50%</em>.</div>`;
      searchDropdown.classList.add("open");
      return;
    }

    let html = "";
    groups.forEach((g) => {
      html += `<div class="search-group-header">${escapeHtml(g.label)}</div>`;
      g.items.forEach((item) => {
        const idx = searchFlatResults.length;
        searchFlatResults.push(item);
        html += `
          <button type="button" class="search-result-item" data-search-idx="${idx}" role="option">
            <span class="search-result-main">
              <span class="search-result-title">${item.iconKey ? inlineIconHtml(item.iconKey) : ""}${escapeHtml(item.title)}</span>
              <span class="search-result-snippet">${escapeHtml(item.snippet)}</span>
            </span>
            <span class="search-result-badge">${escapeHtml(item.badge)}</span>
          </button>`;
      });
    });

    searchDropdown.innerHTML = html;
    searchDropdown.classList.add("open");
  }

  function closeSearchDropdown() {
    searchDropdown.classList.remove("open");
    searchActiveIndex = -1;
  }

  globalSearchInput.addEventListener("input", function (e) {
    runGlobalSearch(e.target.value);
  });

  globalSearchInput.addEventListener("focus", function () {
    if (this.value.trim()) runGlobalSearch(this.value);
  });

  globalSearchInput.addEventListener("keydown", function (e) {
    if (!searchDropdown.classList.contains("open") || !searchFlatResults.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      searchActiveIndex = (searchActiveIndex + 1) % searchFlatResults.length;
      updateSearchSelection();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      searchActiveIndex = (searchActiveIndex - 1 + searchFlatResults.length) % searchFlatResults.length;
      updateSearchSelection();
    } else if (e.key === "Enter") {
      e.preventDefault();
      const idx = searchActiveIndex >= 0 ? searchActiveIndex : 0;
      if (searchFlatResults[idx]) {
        searchFlatResults[idx].action();
        closeSearchDropdown();
      }
    }
  });

  function updateSearchSelection() {
    searchDropdown.querySelectorAll(".search-result-item").forEach((el, i) => {
      el.classList.toggle("active", i === searchActiveIndex);
      if (i === searchActiveIndex) el.scrollIntoView({ block: "nearest" });
    });
  }

  searchDropdown.addEventListener("click", function (e) {
    const btn = e.target.closest(".search-result-item");
    if (!btn) return;
    const idx = Number(btn.getAttribute("data-search-idx"));
    if (searchFlatResults[idx]) {
      searchFlatResults[idx].action();
      closeSearchDropdown();
    }
  });

  searchClearBtn.addEventListener("click", function () {
    globalSearchInput.value = "";
    runGlobalSearch("");
    globalSearchInput.focus();
  });

  document.addEventListener("click", function (e) {
    if (!document.getElementById("search-wrapper").contains(e.target)) {
      closeSearchDropdown();
    }
  });

  document.addEventListener("keydown", function (e) {
    const tag = (e.target && e.target.tagName) || "";
    const isEditing = ["INPUT", "TEXTAREA", "SELECT"].includes(tag);
    if ((e.key === "/" && !isEditing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault();
      globalSearchInput.focus();
      globalSearchInput.select();
    }
  });

  /* ========================================================================
     6. SIDEBAR TOC SCROLL-SPY & MOBILE DRAWER
     ======================================================================== */
  const sidebarToc = document.getElementById("sidebar-toc");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");

  function openMobileDrawer() {
    sidebarToc.classList.add("open");
    drawerBackdrop.classList.add("open");
    mobileMenuBtn.setAttribute("aria-expanded", "true");
  }

  function closeMobileDrawer() {
    sidebarToc.classList.remove("open");
    drawerBackdrop.classList.remove("open");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
  }

  mobileMenuBtn.addEventListener("click", openMobileDrawer);
  document.getElementById("toc-close-btn").addEventListener("click", closeMobileDrawer);
  drawerBackdrop.addEventListener("click", closeMobileDrawer);

  document.getElementById("toc-list").addEventListener("click", function (e) {
    if (e.target.closest(".toc-link")) closeMobileDrawer();
  });

  // Scroll-Spy via IntersectionObserver + scroll fallback
  const tocLinks = Array.from(document.querySelectorAll("#toc-list .toc-link"));
  const trackedSections = tocLinks
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  function setActiveToc(sectionId) {
    tocLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + sectionId);
    });
  }

  if ("IntersectionObserver" in window && trackedSections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          setActiveToc(visible[0].target.id);
        }
      },
      { rootMargin: "-90px 0px -60% 0px", threshold: 0 }
    );
    trackedSections.forEach((sec) => observer.observe(sec));
  }

  /* ========================================================================
     7. INITIALIZE EVERYTHING ON LOAD
     ======================================================================== */
  renderMatrix();
  renderTiers();
  renderCatalysts("");
  renderFlasksAndCharms();
  renderChecklist();
  renderMyths();
  renderPatchTimeline();
  renderEdgeCases();

  updateCalc1();
  updateCalc2();
  updateCalc3();
  updateCalc4();
  updateCalc5();

  decorateItemIcons(document.body);
  initItemIconObserver();
})();
