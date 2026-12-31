/* ==========================================================================
   Path of Exile 2 — Currency & Gold Guide Interactive Engine (Patch 1.0.1)
   Zero ES modules / Zero fetch() — Works natively via file:// & http://
   ========================================================================== */

(function () {
  "use strict";

  const TOOLTIPS = window.CURRENCY_TOOLTIPS || {};
  const ct = window.currTermHtml || function (k, l) { return l || k; };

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

    tooltipEl.style.left = "0px";
    tooltipEl.style.top = "0px";
    const tRect = triggerEl.getBoundingClientRect();
    const tipRect = tooltipEl.getBoundingClientRect();

    let left = tRect.left + tRect.width / 2 - tipRect.width / 2;
    if (left + tipRect.width > vw - pad) left = vw - pad - tipRect.width;
    if (left < pad) left = pad;

    let top = tRect.top - tipRect.height - gap;
    if (top < pad) {
      const belowTop = tRect.bottom + gap;
      if (belowTop + tipRect.height <= vh - pad) {
        top = belowTop;
      } else {
        top = tRect.top > vh - tRect.bottom
          ? Math.max(pad, tRect.top - tipRect.height - gap)
          : Math.min(vh - pad - tipRect.height, belowTop);
      }
    }
    if (top + tipRect.height > vh - pad) top = Math.max(pad, vh - pad - tipRect.height);
    if (top < pad) top = pad;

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

  document.addEventListener("mouseover", function (e) {
    if (isPinned) return;
    const term = e.target.closest(".poe-term");
    if (!term) return;
    const key = term.getAttribute("data-tooltip");
    if (key && key !== activeKey) showTooltip(term, key, false);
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
     2. WIDGET 1 — INTERACTIVE 6-TIER ECONOMIC VALUE PYRAMID
     ======================================================================== */
  let activePyramidTier = 3;

  function renderPyramid() {
    const stackEl = document.getElementById("pyramid-stack");
    const detailEl = document.getElementById("pyramid-detail-panel");
    const tiers = window.VALUE_PYRAMID_TIERS || [];
    if (!stackEl || !detailEl) return;

    stackEl.innerHTML = tiers
      .map((t) => {
        const isActive = t.tier === activePyramidTier;
        const rightTag =
          t.tier === 3 ? "$1 bill" : t.tier === 5 ? "$100 bill" : t.tier === 6 ? "Jackpot" : "Inspect";
        return `
        <button type="button"
                class="pyramid-tier-btn ${isActive ? "active" : ""}"
                role="tab"
                aria-selected="${isActive ? "true" : "false"}"
                data-pyramid-tier="${t.tier}"
                style="--tier-w:${t.width}; --tier-accent:${t.accent};">
          <div class="pyramid-tier-left">
            <span class="pyramid-tier-num">Tier ${t.tier}</span>
            <div style="min-width:0;">
              <div class="pyramid-tier-title">${escapeHtml(t.name)}</div>
              <div class="pyramid-tier-sub">${escapeHtml(t.shortLabel)}</div>
            </div>
          </div>
          <span class="pyramid-tier-right">${rightTag}</span>
        </button>`;
      })
      .join("");

    const selected = tiers.find((t) => t.tier === activePyramidTier) || tiers[0];
    if (!selected) return;

    detailEl.style.borderLeftColor = selected.accent;
    detailEl.style.borderTopColor = selected.accent;
    detailEl.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
        <span class="tier-pill tier-pill-${selected.tier}">Tier ${selected.tier} · ${escapeHtml(selected.name)}</span>
        <span class="status-badge ${selected.actionClass}">${escapeHtml(selected.actionBadge)}</span>
      </div>
      <h3 style="margin:0 0 8px; font-size:1.15rem; color:var(--text-heading, #f2f1ed);">${escapeHtml(selected.shortLabel)}</h3>
      <div style="padding:9px 12px; border-radius:4px; background:var(--bg-recessed, #101216); border:1px solid var(--border-hairline, rgba(255,255,255,0.09)); font-family:var(--font-mono); font-size:12.5px; color:var(--accent-primary, #dbb160); margin-bottom:12px;">
        <strong>Week 3 1.0.1 anchor (volatile):</strong> ${escapeHtml(selected.anchor)}
      </div>
      <p style="font-size:14px; margin:0 0 10px; color:var(--text-prose, #e6e4de);">${escapeHtml(selected.summary)}</p>
      <p style="font-size:13.5px; color:var(--text-secondary, #b0b3be); margin:0 0 14px;"><strong>Why it holds this tier:</strong> ${escapeHtml(selected.why)}</p>
      <div style="font-size:12px; font-weight:600; color:var(--text-secondary, #b0b3be); margin-bottom:6px;">Key currencies (hover or click for PoE2 card)</div>
      <div class="pyramid-currency-pills">
        ${selected.currencies.map((c) => `<span class="pyramid-currency-chip">${ct(c.key, c.label)}</span>`).join("")}
      </div>
      <div class="tool-note" style="margin-top:12px; padding:10px 12px; border-left:3px solid var(--accent-primary, #dbb160); background:rgba(255,255,255,0.025); font-size:13.5px; color:var(--text-prose, #e6e4de);">
        <strong>Beginner rule:</strong> ${escapeHtml(selected.beginnerRule)}
      </div>
    `;
  }

  function initPyramid() {
    const stackEl = document.getElementById("pyramid-stack");
    if (!stackEl) return;
    activePyramidTier = 3;
    stackEl.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-pyramid-tier]");
      if (!btn) return;
      activePyramidTier = Number(btn.getAttribute("data-pyramid-tier"));
      renderPyramid();
    });
    renderPyramid();
  }

  /* ========================================================================
     3. WIDGET 2 — "SHOULD I USE, SAVE, OR SELL THIS CURRENCY?" ADVISOR
     ======================================================================== */
  let advisorCurrencyId = "divine";
  let advisorStage = "campaign";
  let advisorSearchQuery = "";

  function renderAdvisorGrid() {
    const grid = document.getElementById("advisor-currency-grid");
    const countLabel = document.getElementById("advisor-count-label");
    const list = window.ADVISOR_CURRENCIES || [];
    if (!grid) return;
    const q = advisorSearchQuery.trim().toLowerCase();

    const filtered = list.filter((c) => {
      if (!q) return true;
      return `${c.label} ${c.tier}`.toLowerCase().includes(q);
    });

    if (countLabel) {
      countLabel.textContent = `${filtered.length} of ${list.length}`;
    }

    if (!filtered.length) {
      grid.innerHTML = `<div style="padding:10px; color:var(--text-secondary, #b0b3be); font-size:13px;">No matching currencies. Try <em>Divine</em>, <em>Exalt</em>, <em>Chaos</em>, <em>Jeweller</em>, or <em>Lock</em>.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (c) => `
      <button type="button" class="advisor-currency-btn ${c.id === advisorCurrencyId ? "active" : ""}" data-adv-id="${c.id}">
        ${inlineIconHtml(c.tooltipKey)}${escapeHtml(c.label)}
      </button>`
      )
      .join("");
  }

  function renderAdvisorVerdict() {
    const list = window.ADVISOR_CURRENCIES || [];
    const item = list.find((c) => c.id === advisorCurrencyId) || list[0];
    const card = document.getElementById("advisor-verdict-card");
    if (!item || !card) return;

    const stageLabels = {
      campaign: "Campaign (Acts 1–6)",
      "early-maps": "Early Maps (Tier 1–10)",
      endgame: "Endgame (Tier 15+)"
    };
    const info = item.stages[advisorStage] || item.stages.campaign;

    card.className = `verdict-card ${info.cls}`;
    card.innerHTML = `
      <div style="font-family:var(--font-mono); font-size:12px; color:var(--text-secondary, #b0b3be); margin-bottom:6px;">${escapeHtml(item.tier)} · ${escapeHtml(stageLabels[advisorStage])}</div>
      <h3 class="verdict-headline" style="margin:0 0 10px; font-size:1.18rem;">${escapeHtml(info.verdict)}</h3>
      <div class="verdict-summary-pills" style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:12px;">
        <span class="tag-chip">${ct(item.tooltipKey, item.label)}</span>
        <span class="tag-chip">${escapeHtml(stageLabels[advisorStage])}</span>
      </div>
      <p style="font-size:14px; color:var(--text-prose, #e6e4de); margin:0 0 12px;">${escapeHtml(info.why)}</p>
      <div style="font-size:12.5px; font-weight:600; color:var(--text-heading, #f2f1ed); margin-bottom:6px;">Recommended next steps</div>
      <ul class="verdict-steps-list" style="margin:0 0 12px; padding-left:18px; font-size:13.5px; color:var(--text-prose, #e6e4de);">
        ${info.actions.map((a) => `<li style="margin-bottom:4px;">${escapeHtml(a)}</li>`).join("")}
      </ul>
      <div class="tool-note" style="padding:10px 12px; border-left:3px solid var(--viz-vermilion, #e8684a); background:rgba(255,255,255,0.025); font-size:13.2px; color:var(--text-prose, #e6e4de);">
        <strong>Pitfall to avoid:</strong> ${escapeHtml(info.pitfall)}
      </div>
    `;
  }

  function initAdvisor() {
    const searchEl = document.getElementById("advisor-search");
    const gridEl = document.getElementById("advisor-currency-grid");
    const stageEl = document.getElementById("advisor-stage-group");
    if (!searchEl || !gridEl || !stageEl) return;

    searchEl.addEventListener("input", function (e) {
      advisorSearchQuery = e.target.value;
      renderAdvisorGrid();
    });

    gridEl.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-adv-id]");
      if (!btn) return;
      advisorCurrencyId = btn.getAttribute("data-adv-id");
      renderAdvisorGrid();
      renderAdvisorVerdict();
    });

    stageEl.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-advisor-stage]");
      if (!btn) return;
      advisorStage = btn.getAttribute("data-advisor-stage");
      this.querySelectorAll("[data-advisor-stage]").forEach((b) => b.classList.toggle("active", b === btn));
      renderAdvisorVerdict();
    });

    renderAdvisorGrid();
    renderAdvisorVerdict();
  }

  /* ========================================================================
     4. WIDGET 3 — 3-TAB CONVERSION & DISASSEMBLY HUB
     ======================================================================== */
  // --- Tab 1: Salvage Bench Mini-Simulator ---
  function updateSalvageSimulator() {
    const qSlider = document.getElementById("salvage-q-slider");
    const sSlider = document.getElementById("salvage-s-slider");
    const typeSel = document.getElementById("salvage-type-select");
    const box = document.getElementById("salvage-result-box");
    if (!qSlider || !sSlider || !typeSel || !box) return;

    const q = Number(qSlider.value) || 0;
    const s = Number(sSlider.value) || 0;
    const type = typeSel.value;

    document.getElementById("salvage-q-val").textContent = `${q}%`;
    document.getElementById("salvage-s-val").textContent = `${s} Socket${s === 1 ? "" : "s"}`;

    const orbMap = {
      martial: { key: "blacksmiths-whetstone", name: "Blacksmith's Whetstone", note: "Applies to all Martial Weapons, including two-handed Druid Talismans and Traps." },
      armour: { key: "armourers-scrap", name: "Armourer's Scrap", note: "Covers Body, Helm, Gloves, Boots, Shields, Bucklers, Targes, and Focuses." },
      caster: { key: "arcanists-etcher", name: "Arcanist's Etcher", note: "Applies strictly to Wands, Staves, and Sceptres (Focuses use Armourer's Scrap)." },
      flask: { key: "glassblowers-bauble", name: "Glassblower's Bauble", note: "Both quality Flasks and quality Charms salvage into Baubles, even though Baubles cannot be clicked onto Charms." },
      jewellery: { key: "standard-catalysts", name: "Catalysts (portion)", note: "Salvaging Catalyzed Rings and Amulets returns a portion of Catalysts applied (exact divisor unpublished; Jewels cannot be salvaged)." }
    };
    const info = orbMap[type] || orbMap.martial;

    const guaranteed = Math.floor(q / 5);
    const rem = q % 5;
    const remChance = rem * 20;
    const expected = (q / 5).toFixed(2);
    const canHaveSockets = type === "martial" || type === "armour" || type === "caster";
    const shardsReturned = canHaveSockets ? s : 0;

    const qualityReadout =
      type === "jewellery"
        ? `Portion of Catalysts applied`
        : `${guaranteed}${rem > 0 ? `–${guaranteed + 1}` : ""} (${guaranteed} guaranteed${rem > 0 ? ` + ${remChance}% for +1, avg ${expected}` : ", exact 5% multiple"})`;

    const shardReadout = canHaveSockets
      ? `${shardsReturned} shard${shardsReturned === 1 ? "" : "s"}${shardsReturned > 0 ? ` (${shardsReturned}/10 of an Artificer's Orb)` : ""}`
      : "0 (slot has no Augment sockets)";

    box.innerHTML = `
      <div style="font-size:13px; font-weight:600; color:var(--text-heading, #f2f1ed); margin-bottom:10px;">Expected Salvage Bench return</div>
      <dl class="tool-kv-list" style="margin:0 0 12px; display:grid; gap:8px;">
        <div style="display:flex; justify-content:space-between; gap:12px; padding-bottom:8px; border-bottom:1px solid var(--border-hairline, rgba(255,255,255,0.09));">
          <dt style="color:var(--text-secondary, #b0b3be); font-size:13px;">Quality orb yield</dt>
          <dd style="margin:0; font-family:var(--font-mono); font-size:13px; color:var(--accent-primary, #dbb160); text-align:right; font-variant-numeric:tabular-nums;">${qualityReadout}</dd>
        </div>
        <div style="display:flex; justify-content:space-between; gap:12px; padding-bottom:8px; border-bottom:1px solid var(--border-hairline, rgba(255,255,255,0.09));">
          <dt style="color:var(--text-secondary, #b0b3be); font-size:13px;">Artificer's Shards</dt>
          <dd style="margin:0; font-family:var(--font-mono); font-size:13px; color:var(--viz-sky, #56b4e9); text-align:right; font-variant-numeric:tabular-nums;">${shardReadout}</dd>
        </div>
        <div style="display:flex; justify-content:space-between; gap:12px;">
          <dt style="color:var(--text-secondary, #b0b3be); font-size:13px;">Output currency</dt>
          <dd style="margin:0; font-size:13.5px; color:var(--text-prose, #e6e4de); text-align:right;">${ct(info.key, info.name)}${shardsReturned > 0 ? ` + ${ct("artificers-shard", `${shardsReturned}× Artificer's Shard`)}` : ""}</dd>
        </div>
      </dl>
      <p style="font-size:13.2px; color:var(--text-secondary, #b0b3be); margin:0 0 10px;">${info.note}</p>
      <div class="tool-note" style="padding:9px 12px; border-left:3px solid var(--viz-vermilion, #e8684a); background:rgba(255,255,255,0.025); font-size:13px; color:var(--text-prose, #e6e4de);">
        <strong>Safety rule:</strong> Salvaging works on Corrupted gear, but Skill Gems cannot be salvaged — and never Salvage unwanted Uniques (no buyback; Disenchant them for Chance Shards instead).
      </div>
    `;
  }

  // --- Tab 2: 10-Step Liquid Emotion 3-to-1 Calculator ---
  function updateEmotionCalculator() {
    const ladder = window.LIQUID_EMOTION_LADDER || [];
    const srcSel = document.getElementById("emo-source-select");
    const tgtSel = document.getElementById("emo-target-select");
    const qtySlider = document.getElementById("emo-qty-slider");
    const resBox = document.getElementById("emo-calc-result");
    if (!srcSel || !tgtSel || !qtySlider || !resBox) return;

    const qty = Number(qtySlider.value) || 1;
    document.getElementById("emo-qty-label").textContent = String(qty);

    let srcTier = Number(srcSel.value) || 1;
    let tgtTier = Number(tgtSel.value) || 10;
    if (tgtTier <= srcTier) {
      tgtTier = Math.min(10, srcTier + 1);
      tgtSel.value = String(tgtTier);
    }

    const steps = tgtTier - srcTier;
    const perOne = Math.pow(3, steps);
    const totalNeeded = perOne * qty;
    const srcItem = ladder.find((l) => l.tier === srcTier);
    const tgtItem = ladder.find((l) => l.tier === tgtTier);

    const isHuge = steps >= 3;
    const trailHtml = ladder
      .map((l) => {
        const inRange = l.tier >= srcTier && l.tier <= tgtTier;
        return `<span class="emotion-step-pill ${inRange ? "in-range" : ""}">${l.tier}. ${escapeHtml(l.name.replace("Diluted Liquid ", "Dil. ").replace("Concentrated Liquid ", "Conc. ").replace("Liquid ", ""))}</span>`;
      })
      .join("");

    resBox.innerHTML = `
      <dl class="tool-kv-list" style="margin:0 0 12px; display:grid; gap:8px;">
        <div style="display:flex; justify-content:space-between; gap:12px; padding-bottom:8px; border-bottom:1px solid var(--border-hairline, rgba(255,255,255,0.09));">
          <dt style="color:var(--text-secondary, #b0b3be); font-size:13px;">Source emotions required</dt>
          <dd style="margin:0; font-family:var(--font-mono); font-size:16px; font-weight:700; color:${isHuge ? "var(--viz-vermilion, #e8684a)" : "var(--accent-primary, #dbb160)"}; font-variant-numeric:tabular-nums;">${totalNeeded.toLocaleString()}</dd>
        </div>
        <div style="display:flex; justify-content:space-between; gap:12px; padding-bottom:8px; border-bottom:1px solid var(--border-hairline, rgba(255,255,255,0.09));">
          <dt style="color:var(--text-secondary, #b0b3be); font-size:13px;">3-to-1 steps climbed</dt>
          <dd style="margin:0; font-family:var(--font-mono); font-size:13.5px; color:var(--text-prose, #e6e4de); font-variant-numeric:tabular-nums;">${steps} step${steps === 1 ? "" : "s"} (3<sup>${steps}</sup> = ${perOne.toLocaleString()} per 1)</dd>
        </div>
      </dl>
      <div style="font-size:13.5px; margin-bottom:8px; color:var(--text-prose, #e6e4de);">
        <strong>${totalNeeded.toLocaleString()}×</strong> ${escapeHtml(srcItem.name)} &rarr; <strong>${qty}×</strong> ${escapeHtml(tgtItem.name)}
      </div>
      <div class="emotion-ladder-trail">${trailHtml}</div>
      <div class="tool-note" style="margin-top:12px; padding:9px 12px; border-left:3px solid ${isHuge ? "var(--viz-vermilion, #e8684a)" : "var(--viz-teal, #22b58b)"}; background:rgba(255,255,255,0.025); font-size:13px; color:var(--text-prose, #e6e4de);">
        <strong>${isHuge ? "Use Ange's Exchange instead:" : "Safe short climb:"}</strong> ${
          isHuge
            ? `Climbing ${steps} tiers consumes <strong>${perOne.toLocaleString()}×</strong> source emotions per target. Sell lower stacks on ${ct("ange-currency-exchange", "Ange")} and buy <strong>${escapeHtml(tgtItem.name)}</strong> directly.`
            : `One-step (3×) and two-step (9×) climbs are quick on the Forgemaster's Bench. Boss-drop ${ct("potent-liquid-emotions", "Potent Liquids")} never craft from 3× Isolation.`
        }
      </div>
    `;
  }

  // --- Tab 3: Jeweller's Direct 2 -> 5 Socket Stepper ---
  let jewCurrent = 2;
  let jewTarget = 5;

  function renderJewellerStepper() {
    const resBox = document.getElementById("jew-stepper-result");
    if (!resBox) return;

    if (jewTarget <= jewCurrent) {
      jewTarget = Math.min(5, jewCurrent + 1);
    }

    document.getElementById("jew-cur-label").textContent = `${jewCurrent} Sockets`;
    document.getElementById("jew-tgt-label").textContent = `${jewTarget} Sockets${jewTarget === 5 ? " (Max)" : ""}`;

    document.querySelectorAll("[data-jew-cur]").forEach((b) => {
      b.classList.toggle("active", Number(b.getAttribute("data-jew-cur")) === jewCurrent);
    });
    document.querySelectorAll("[data-jew-tgt]").forEach((b) => {
      const v = Number(b.getAttribute("data-jew-tgt"));
      b.classList.toggle("active", v === jewTarget);
      b.disabled = v <= jewCurrent;
      b.style.opacity = v <= jewCurrent ? "0.4" : "1";
    });

    const orbInfo = {
      3: { key: "lesser-jewellers-orb", name: "Lesser Jeweller's Orb", dropLv: 25, link: "4-Link Equivalent" },
      4: { key: "greater-jewellers-orb", name: "Greater Jeweller's Orb", dropLv: 45, link: "5-Link Equivalent" },
      5: { key: "perfect-jewellers-orb", name: "Perfect Jeweller's Orb", dropLv: 65, link: "6-Link Equivalent (Max)" }
    }[jewTarget];

    const skipped = jewTarget - jewCurrent > 1;
    let socketsHtml = "";
    for (let i = 1; i <= 5; i++) {
      let cls = "";
      if (i <= jewCurrent) cls = "existing";
      else if (i <= jewTarget) cls = "added";
      socketsHtml += `<span class="gem-socket-circle ${cls}" title="Support Socket ${i}">${i}</span>`;
    }

    resBox.innerHTML = `
      <dl class="tool-kv-list" style="margin:0 0 12px; display:grid; gap:8px;">
        <div style="display:flex; justify-content:space-between; gap:12px; padding-bottom:8px; border-bottom:1px solid var(--border-hairline, rgba(255,255,255,0.09));">
          <dt style="color:var(--text-secondary, #b0b3be); font-size:13px;">Exact orb needed (1 click)</dt>
          <dd style="margin:0; font-size:14px; font-weight:600; color:var(--text-heading, #f2f1ed); text-align:right;">${ct(orbInfo.key, orbInfo.name)} <span style="font-family:var(--font-mono); font-size:12px; color:var(--text-secondary, #b0b3be);">(Drop Lv ${orbInfo.dropLv}+)</span></dd>
        </div>
        <div style="display:flex; justify-content:space-between; gap:12px;">
          <dt style="color:var(--text-secondary, #b0b3be); font-size:13px;">Direct skip allowed?</dt>
          <dd style="margin:0; font-family:var(--font-mono); font-size:13px; color:var(--accent-primary, #dbb160); text-align:right;">${skipped ? `Yes — jump ${jewCurrent} → ${jewTarget} in 1 click` : `1-step set to ${jewTarget} sockets`} (${orbInfo.link})</dd>
        </div>
      </dl>
      <div class="socket-visual-row" aria-label="Support Socket Progression">${socketsHtml}</div>
      <div style="font-size:12.5px; color:var(--text-secondary, #b0b3be); margin-bottom:10px; text-align:center;">
        <span style="color:var(--viz-teal, #22b58b);">● Existing (${jewCurrent})</span> &nbsp;·&nbsp; <span style="color:var(--accent-primary, #dbb160);">● Added now (+${jewTarget - jewCurrent})</span> &nbsp;·&nbsp; <span style="color:var(--text-tertiary, #8f939e);">○ Locked (${5 - jewTarget})</span>
      </div>
      <div class="tool-note" style="padding:9px 12px; border-left:3px solid var(--viz-teal, #22b58b); background:rgba(255,255,255,0.025); font-size:13px; color:var(--text-prose, #e6e4de);">
        <strong>Patch 1.0.1 socket rules:</strong> One Perfect Jeweller's Orb jumps straight from <code>2 → 5</code>, works on Item-Granted Skills too, and persists when leveling with Uncut Skill Gems. Jeweller's Orbs cannot be 3-to-1 upgraded at the Forgemaster's Bench.
      </div>
    `;
  }

  function initConversionHub() {
    const convTabs = document.getElementById("conv-tabs");
    if (!convTabs) return;

    convTabs.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-conv-tab]");
      if (!btn) return;
      const tab = btn.getAttribute("data-conv-tab");
      this.querySelectorAll("[data-conv-tab]").forEach((b) => {
        const act = b === btn;
        b.classList.toggle("active", act);
        b.setAttribute("aria-selected", act ? "true" : "false");
      });
      document.querySelectorAll("#sec-conversion .calc-pane").forEach((pane) => {
        pane.classList.toggle("active", pane.id === `conv-pane-${tab}`);
      });
    });

    // Tab 1: Shards table + Salvage simulator
    document.getElementById("shards-tbody").innerHTML = window.LIVE_SHARDS_DATA.map(
      (r) => `
      <tr>
        <td><strong>${r.shard}</strong></td>
        <td class="num mono" style="color:var(--accent-primary, #dbb160);"><strong>${r.ratio}</strong></td>
        <td>${r.result}</td>
        <td>${r.farm}</td>
      </tr>`
    ).join("");

    ["salvage-q-slider", "salvage-s-slider", "salvage-type-select"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", updateSalvageSimulator);
        el.addEventListener("change", updateSalvageSimulator);
      }
    });
    updateSalvageSimulator();

    // Tab 2: Liquid Emotion ladder dropdowns + Forgemaster table
    const ladder = window.LIQUID_EMOTION_LADDER || [];
    const srcSel = document.getElementById("emo-source-select");
    const tgtSel = document.getElementById("emo-target-select");
    srcSel.innerHTML = ladder
      .slice(0, 9)
      .map((l) => `<option value="${l.tier}">Tier ${l.tier} — ${escapeHtml(l.name)}</option>`)
      .join("");
    tgtSel.innerHTML = ladder
      .slice(1)
      .map((l) => `<option value="${l.tier}" ${l.tier === 10 ? "selected" : ""}>Tier ${l.tier} — ${escapeHtml(l.name)}</option>`)
      .join("");

    ["emo-source-select", "emo-target-select", "emo-qty-slider"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener("input", updateEmotionCalculator);
        el.addEventListener("change", updateEmotionCalculator);
      }
    });
    updateEmotionCalculator();

    document.getElementById("forgemaster-tbody").innerHTML = window.FORGEMASTER_BENCH_DATA.map((f) => {
      const badgeCls = f.allowed === "yes" ? "badge-yes" : f.allowed === "warn" ? "badge-warn" : "badge-no";
      return `
        <tr>
          <td>${f.input}</td>
          <td><span class="status-badge ${badgeCls}">${escapeHtml(f.badge)}</span></td>
          <td>${f.result}</td>
          <td>${f.watchout}</td>
        </tr>`;
    }).join("");

    // Tab 3: Jeweller's Stepper + Tiered Orbs matrix
    document.getElementById("jew-cur-btns").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-jew-cur]");
      if (!btn) return;
      jewCurrent = Number(btn.getAttribute("data-jew-cur"));
      renderJewellerStepper();
    });
    document.getElementById("jew-tgt-btns").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-jew-tgt]");
      if (!btn || btn.disabled) return;
      jewTarget = Number(btn.getAttribute("data-jew-tgt"));
      renderJewellerStepper();
    });
    renderJewellerStepper();

    document.getElementById("tiered-orbs-tbody").innerHTML = window.TIERED_ORBS_MATRIX.map(
      (o) => `
      <tr>
        <td><strong>${o.orb}</strong></td>
        <td class="num mono">${o.stack}</td>
        <td class="num mono">${o.std}</td>
        <td class="num mono" style="color:${o.greater === "None" ? "var(--viz-vermilion, #e8684a)" : "var(--accent-primary, #dbb160)"};"><strong>${o.greater === "None" ? "None" : "Lvl " + o.greater}</strong></td>
        <td class="num mono" style="color:${o.perfect === "None" ? "var(--viz-vermilion, #e8684a)" : "var(--viz-teal, #22b58b)"};"><strong>${o.perfect === "None" ? "None" : "Lvl " + o.perfect}</strong></td>
        <td>${o.effect}</td>
      </tr>`
    ).join("");
  }

  /* ========================================================================
     5. WIDGET 4 — COMPLETE SEARCHABLE CURRENCY ENCYCLOPEDIA
     ======================================================================== */
  let encFilter = "all";
  let encSearch = "";

  function renderEncyclopedia() {
    const tbody = document.getElementById("enc-tbody");
    if (!tbody) return;
    const q = encSearch.trim().toLowerCase();

    const rows = (window.CURRENCY_ENCYCLOPEDIA_DATA || []).filter((item) => {
      if (encFilter !== "all" && item.group !== encFilter) return false;
      if (!q) return true;
      const hay = `${item.tier} ${stripHtml(item.name)} ${item.targets} ${stripHtml(item.effect)} ${item.status} ${item.group}`.toLowerCase();
      return hay.includes(q);
    });

    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:22px; color:var(--text-secondary, #b0b3be);">No currencies match your filter. Try clearing the search box or switching to <strong>All</strong>.</td></tr>`;
      return;
    }

    tbody.innerHTML = rows
      .map(
        (r) => `
      <tr>
        <td><span class="tier-pill ${r.tierClass}">${escapeHtml(r.tier)}</span></td>
        <td><strong>${r.name}</strong></td>
        <td class="num mono">${escapeHtml(r.stack)}</td>
        <td>${r.targets}</td>
        <td>${r.effect}</td>
        <td><span class="status-badge badge-patch">${escapeHtml(r.status)}</span></td>
      </tr>`
      )
      .join("");
  }

  function initEncyclopedia() {
    const filtersEl = document.getElementById("enc-filters");
    const searchEl = document.getElementById("enc-search");
    if (!filtersEl || !searchEl) return;

    filtersEl.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-enc-filter]");
      if (!btn) return;
      encFilter = btn.getAttribute("data-enc-filter");
      this.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
      renderEncyclopedia();
    });

    searchEl.addEventListener("input", function (e) {
      encSearch = e.target.value;
      renderEncyclopedia();
    });

    renderEncyclopedia();
  }

  /* ========================================================================
     6. WIDGET 5 — VENTOR'S CONTRAPTION GOLD SIMULATOR
     ======================================================================== */
  let activeVentorPull = 3;

  function renderVentorSimulator() {
    const pulls = window.VENTOR_PULLS_DATA || [];
    const rowEl = document.getElementById("ventor-pulls-row");
    const panelEl = document.getElementById("ventor-result-panel");
    if (!rowEl || !panelEl) return;

    rowEl.innerHTML = pulls
      .map(
        (p) => `
      <button type="button" class="ventor-pull-btn ${p.pull === activeVentorPull ? "active" : ""}" data-ventor-pull="${p.pull}">
        <span class="ventor-pull-num">Pull #${p.pull}</span>
        <span class="ventor-pull-cost">${escapeHtml(p.costText)}</span>
      </button>`
      )
      .join("");

    const sel = pulls.find((p) => p.pull === activeVentorPull) || pulls[0];
    if (!sel) return;

    const barsHtml = pulls
      .map((p) => {
        const isCurrent = p.pull === activeVentorPull;
        const barColor =
          p.pull <= 3
            ? "var(--viz-teal, #22b58b)"
            : p.pull === 4
            ? "var(--viz-amber, #f0a830)"
            : "var(--viz-vermilion, #e8684a)";
        return `
        <div class="ventor-bar-row" style="opacity:${p.pull <= activeVentorPull ? "1" : "0.45"};">
          <span style="color:${isCurrent ? "var(--text-heading, #f2f1ed)" : "var(--text-secondary, #b0b3be)"}; font-weight:${isCurrent ? "600" : "400"};">Pull #${p.pull}</span>
          <div class="bar-track"><div style="height:100%; width:${p.barPct}%; background:${barColor}; border-radius:999px;"></div></div>
          <span style="text-align:right; color:${isCurrent ? "var(--accent-primary, #dbb160)" : "var(--text-secondary, #b0b3be)"}; font-variant-numeric:tabular-nums;">${escapeHtml(p.costText)}</span>
        </div>`;
      })
      .join("");

    panelEl.innerHTML = `
      <div class="ventor-readout" style="display:grid; gap:16px;">
        <div>
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
            <strong style="font-size:1.02rem; color:var(--text-heading, #f2f1ed);">${escapeHtml(sel.label)}</strong>
            <span class="status-badge ${sel.verdictClass}">${escapeHtml(sel.verdictBadge)}</span>
          </div>
          <dl class="tool-kv-list" style="margin:0 0 12px; display:grid; gap:8px;">
            <div style="display:flex; justify-content:space-between; gap:12px; padding-bottom:8px; border-bottom:1px solid var(--border-hairline, rgba(255,255,255,0.09));">
              <dt style="color:var(--text-secondary, #b0b3be); font-size:13px;">This pull cost</dt>
              <dd style="margin:0; font-family:var(--font-mono); font-size:15px; font-weight:700; color:var(--accent-primary, #dbb160); font-variant-numeric:tabular-nums;">${escapeHtml(sel.costText)}</dd>
            </div>
            <div style="display:flex; justify-content:space-between; gap:12px; padding-bottom:8px; border-bottom:1px solid var(--border-hairline, rgba(255,255,255,0.09));">
              <dt style="color:var(--text-secondary, #b0b3be); font-size:13px;">Cumulative spent (Pulls 1–${sel.pull})</dt>
              <dd style="margin:0; font-family:var(--font-mono); font-size:15px; font-weight:600; color:var(--text-heading, #f2f1ed); font-variant-numeric:tabular-nums;">${escapeHtml(sel.cumText)}</dd>
            </div>
          </dl>
          <p style="font-size:13.8px; margin:0; color:var(--text-prose, #e6e4de);">${escapeHtml(sel.advice)}</p>
        </div>
        <div style="padding-top:12px; border-top:1px solid var(--border-hairline, rgba(255,255,255,0.09));">
          <div style="font-size:12px; color:var(--text-secondary, #b0b3be); margin-bottom:8px;">Relative cost scale (+950%–1,050% per reopen)</div>
          ${barsHtml}
        </div>
      </div>
    `;
  }

  function initVentorSimulator() {
    const rowEl = document.getElementById("ventor-pulls-row");
    if (!rowEl) return;
    rowEl.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-ventor-pull]");
      if (!btn) return;
      activeVentorPull = Number(btn.getAttribute("data-ventor-pull"));
      renderVentorSimulator();
    });
    renderVentorSimulator();
  }

  /* ========================================================================
     7. RENDER STATIC REFERENCE TABLES & SINGLE-COLUMN LISTS
     ======================================================================== */
  function renderStaticSections() {
    const stationsEl = document.getElementById("stations-tbody");
    if (stationsEl) {
      stationsEl.innerHTML = window.CRAFTING_STATIONS_DATA.map(
        (s) => `
        <tr>
          <td><strong>${s.station}</strong></td>
          <td>${s.where}</td>
          <td>${s.currencies}</td>
          <td>${s.note}</td>
        </tr>`
      ).join("");
    }

    const alloysEl = document.getElementById("alloys-13-tbody") || document.getElementById("alloys-13-grid");
    if (alloysEl) {
      alloysEl.innerHTML = window.ALLOYS_13_DATA.map(
        (a) => `
        <tr>
          <td class="num mono">${a.num}</td>
          <td><strong>${escapeHtml(a.name)}</strong></td>
          <td class="mono">${escapeHtml(a.band)}</td>
          <td>${escapeHtml(a.theme)}</td>
        </tr>`
      ).join("");
    }

    const catalystsEl = document.getElementById("catalysts-13-tbody") || document.getElementById("catalysts-13-grid");
    if (catalystsEl) {
      catalystsEl.innerHTML = window.CATALYSTS_13_DATA.map((c) => {
        const stdKey = c.std.toLowerCase().replace(/'/g, "").replace(/\s+/g, "-");
        const refKey = `refined-${stdKey}`;
        return `
        <tr>
          <td class="num mono">${c.num}</td>
          <td>${inlineIconHtml(stdKey)}<strong>${escapeHtml(c.std)}</strong></td>
          <td>${inlineIconHtml(refKey)}${escapeHtml(c.ref)}</td>
          <td>${escapeHtml(c.tag)}</td>
          <td class="mono">${escapeHtml(c.patch)}</td>
        </tr>`;
      }).join("");
    }

    const gambleEl = document.getElementById("gambling-npcs-tbody");
    if (gambleEl) {
      gambleEl.innerHTML = window.GAMBLING_NPCS_DATA.map(
        (g) => `
        <tr>
          <td class="mono"><strong>${g.stage}</strong></td>
          <td>${g.hub}</td>
          <td>${g.npc}</td>
          <td>${g.cap}</td>
        </tr>`
      ).join("");
    }

    const trapsEl = document.getElementById("currency-traps-grid");
    if (trapsEl) {
      trapsEl.innerHTML = window.CURRENCY_TRAPS_DATA.map(
        (m) => `
        <article class="pitfall-item" id="trap-${m.num}">
          <div class="myth-top">
            <span class="myth-tag">Mistake #${m.num}</span>
            <span class="myth-quote">&ldquo;${escapeHtml(m.myth)}&rdquo;</span>
          </div>
          <div class="myth-bottom">
            <span class="reality-tag">Patch 1.0.1 rule</span>
            <span class="myth-reality">${m.reality}</span>
          </div>
        </article>`
      ).join("");
    }

    const edgeEl = document.getElementById("currency-edge-cases-grid");
    if (edgeEl) {
      edgeEl.innerHTML = window.CURRENCY_EDGE_CASES_DATA.map(
        (ec) => `
        <article class="edge-case-item" id="curr-edge-${ec.num}">
          <div class="edge-case-head">
            <h4 class="edge-case-title">${ec.num}. ${ec.title}</h4>
            <span class="status-badge badge-verify">Verify in-game</span>
          </div>
          <div style="font-size:14.5px; color:var(--text-prose, #e6e4de); line-height:1.65;">${ec.body}</div>
        </article>`
      ).join("");
    }
  }

  /* ========================================================================
     8. TOOLTIP CODEX MODAL (BROWSE & SEARCH ALL 105 VERIFIED CARDS)
     ======================================================================== */
  const codexModal = document.getElementById("codex-modal");
  const codexGrid = document.getElementById("codex-grid");
  const codexSearchInput = document.getElementById("codex-search");
  let codexCategory = "all";
  let codexFocusKey = null;

  const tooltipKeys = Object.keys(TOOLTIPS);
  const codexCountEl = document.getElementById("codex-count");
  if (codexCountEl) codexCountEl.textContent = tooltipKeys.length;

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
      codexGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:36px; color:var(--text-secondary, #b0b3be);">No PoE2 cards match your search.</div>`;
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

  const openCodexBtn = document.getElementById("open-codex-btn");
  if (openCodexBtn) openCodexBtn.addEventListener("click", () => openCodex(null));
  const heroOpenCodexBtn = document.getElementById("hero-open-codex");
  if (heroOpenCodexBtn) heroOpenCodexBtn.addEventListener("click", () => openCodex(null));
  const closeCodexBtn = document.getElementById("codex-close-btn");
  if (closeCodexBtn) closeCodexBtn.addEventListener("click", closeCodex);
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
     9. GLOBAL QUICK-SEARCH ('/' HOTKEY)
     ======================================================================== */
  const globalSearchInput = document.getElementById("global-search");
  const searchDropdown = document.getElementById("search-results");
  const searchClearBtn = document.getElementById("search-clear-btn");
  const searchKbd = document.getElementById("search-kbd");
  let searchFlatResults = [];
  let searchActiveIndex = -1;

  const SECTIONS_INDEX = [
    { id: "sec-economy", title: "How PoE2's Dual Economy Works: Orbs vs. Gold", snippet: "Tradeable crafting orbs vs account-bound Gold, Exalt $1 bill, Divine $100 bill, Chaos 1-mod swap, Castaway Gold farming" },
    { id: "sec-pyramid", title: "The 6-Tier Economic Value Pyramid", snippet: "Log-scale currency spectrum, interactive 6-tier inspector, First Divine Orb walkthrough, Hinekora's Lock & Mirror" },
    { id: "sec-advisor", title: "Everyday Spending: USE, SAVE, or SELL Advisor", snippet: "17 currency presets across Campaign, Early Maps & Endgame T15+, plus 5-gate spending checklist" },
    { id: "sec-conversion", title: "Conversion, Disassembly & Sockets", snippet: "Only 4 live shards 10-to-1, Salvage Bench formula, Forgemaster's 3-to-1, 19683 Liquid Emotion calc, Masterwork Rune, 44/70 floors, 2-to-5 Jeweller's skip" },
    { id: "sec-gold", title: "All 7 Uses of Gold & Ventor's Contraption Gambling", snippet: "Ventor's Contraption 200 to 2M Gold curve & 5-pull simulator, vendor salvage loop, 3-step loot disposal, Gambling NPCs, Conquerors troops" },
    { id: "sec-ange", title: "Ange's Currency Exchange, Merchant's Tabs & Stash Tabs", snippet: "Act 4 Kingsmarch pier unlock, Shoreline Hideout, 0-Gold seller listing, upfront Gold fee forfeit on cancel, 4 hotkeys, Stock: 1 trap, Currency & Merchant's Tab priority" },
    { id: "sec-specialized", title: "Endgame Specialized Systems: 2 Golden Caps & 6 Stations", snippet: "1 Crafted Mod vs 1 Desecrated Mod cap, Act 3 Forgemaster's vs Act 1 Varric's Bench, Sinistral/Dextral Omens, Level 92 1-combat-Omen cap, 13 Alloys, 13x2 Catalysts, Forgemarks & Bloodvials" },
    { id: "sec-traps", title: "Top 10 Beginner Currency & Gold Mistakes + Volatile Details", snippet: "First Divine rule, Chaos vs Exalt, Masterwork Rune, 1-Combat-Omen trap, Ange fee forfeit, Ventor's Pull 5, Week 3 volatile ratios" },
    { id: "sec-encyclopedia", title: "Reference Appendix: Complete Searchable Currency Encyclopedia", snippet: "Filterable 46-row Patch 1.0.1 currency table covering Core, Vaal Temple, Essences, Alloys, Catalysts, Emotions, Omens, Bones, Conquerors & Boss Keys" }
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
    if (ttMatches.length) groups.push({ label: "PoE2 Currency & System Tooltips", items: ttMatches });

    // 2. Guide Sections
    const secMatches = SECTIONS_INDEX.filter((s) =>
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

    // 3. Encyclopedia rows
    const encMatches = (window.CURRENCY_ENCYCLOPEDIA_DATA || [])
      .filter((r) =>
        `${stripHtml(r.name)} ${r.targets} ${stripHtml(r.effect)} ${r.status}`.toLowerCase().includes(q)
      )
      .slice(0, 4)
      .map((r) => ({
        title: stripHtml(r.name),
        snippet: stripHtml(r.effect),
        badge: r.tier,
        action: () => {
          encFilter = "all";
          encSearch = rawQuery.trim();
          document.getElementById("enc-search").value = encSearch;
          document.querySelectorAll("#enc-filters .filter-pill").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-enc-filter") === "all");
          });
          renderEncyclopedia();
          jumpToElement("sec-encyclopedia");
        }
      }));
    if (encMatches.length) groups.push({ label: "Currency Encyclopedia", items: encMatches });

    // 4. Beginner Mistakes
    const trapMatches = (window.CURRENCY_TRAPS_DATA || [])
      .filter((m) => (m.myth + " " + stripHtml(m.reality)).toLowerCase().includes(q))
      .slice(0, 3)
      .map((m) => ({
        title: `Mistake #${m.num}: ${m.myth}`,
        snippet: stripHtml(m.reality),
        badge: "Mistake",
        action: () => jumpToElement(`trap-${m.num}`)
      }));
    if (trapMatches.length) groups.push({ label: "Top 10 Beginner Currency & Gold Mistakes", items: trapMatches });

    searchFlatResults = [];
    searchActiveIndex = -1;

    if (!groups.length) {
      searchDropdown.innerHTML = `<div class="search-empty">No matches for "<strong>${escapeHtml(rawQuery)}</strong>". Try searching e.g. <em>Divine</em>, <em>Shard</em>, <em>Ventor</em>, <em>Masterwork</em>, <em>Bloodvial</em>, or <em>Ange</em>.</div>`;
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
     10. SIDEBAR TOC SCROLL-SPY & MOBILE DRAWER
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
        if (visible.length) setActiveToc(visible[0].target.id);
      },
      { rootMargin: "-90px 0px -60% 0px", threshold: 0 }
    );
    trackedSections.forEach((sec) => observer.observe(sec));
  }

  /* ========================================================================
     11. INITIALIZE EVERYTHING ON LOAD
     ======================================================================== */
  initPyramid();
  initAdvisor();
  initConversionHub();
  initEncyclopedia();
  initVentorSimulator();
  renderStaticSections();

  decorateItemIcons(document.body);
  initItemIconObserver();
})();
