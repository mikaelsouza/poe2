/* ==========================================================================
   Path of Exile 2 — Item Evaluation & Crafting Bases Interactive Engine
   Zero ES modules / Zero fetch() — Works natively via file:// & http://
   ========================================================================== */

(function () {
  "use strict";

  const TOOLTIPS = window.BASES_TOOLTIPS || {};
  const bt = window.basesTermHtml || function (k, l) { return l || k; };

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
     2. WIDGET 1 — INTERACTIVE 5-STEP DROP TRIAGE WIZARD
     ======================================================================== */
  const triageState = {
    status: "unlocked",
    rarity: "magic",
    goodBase: true,
    exceptional: false,
    tieredDrop: true,
    fractured: false,
    modState: "magic-t1",
    recycle: "plain"
  };

  function syncTriageUI() {
    document.querySelectorAll("[data-triage-status]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-triage-status") === triageState.status);
    });
    document.querySelectorAll("[data-triage-rarity]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-triage-rarity") === triageState.rarity);
    });
    document.querySelectorAll("[data-triage-mod]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-triage-mod") === triageState.modState);
    });
    document.querySelectorAll("[data-triage-recycle]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-triage-recycle") === triageState.recycle);
    });

    const checks = [
      ["tw-good-base", "goodBase"],
      ["tw-exceptional", "exceptional"],
      ["tw-tiered", "tieredDrop"],
      ["tw-fractured", "fractured"]
    ];
    checks.forEach(([id, prop]) => {
      const cb = document.getElementById(id);
      if (cb) {
        cb.checked = triageState[prop];
        cb.closest(".triage-toggle-chip").classList.toggle("checked", triageState[prop]);
      }
    });
  }

  function evaluateTriageVerdict() {
    const s = triageState;
    const isLocked = s.status !== "unlocked";
    const isCorrupted = s.status === "locked-corrupted";

    const pills = [
      isLocked ? (isCorrupted ? "Corrupted" : "Mirrored / Sanctified") : "Unlocked",
      s.rarity.charAt(0).toUpperCase() + s.rarity.slice(1)
    ];
    if (s.goodBase) pills.push("Meta Base / High ilvl");
    if (s.exceptional) pills.push("Exceptional");
    if (s.tieredDrop) pills.push("Tier 4–5 Drop");
    if (s.fractured) pills.push("T1 Fractured");

    let cls = "verdict-vendor";
    let fateNum = "Fate #7";
    let headline = "Vendor for Gold (or Leave on Ground)";
    let why = "This drop doesn't offer an immediate upgrade, a worthwhile crafting canvas, trade value, or quality/socket recycling materials.";
    let steps = [
      "Sell to any town vendor for <strong>Gold</strong> (needed for Async Trade buyer fees, Currency Exchange, respecs, and buying '\"quality\"' vendor items to Salvage).",
      "In endgame maps, let a <strong>Strict / Very Strict</strong> FilterBlade loot filter hide drops like this automatically."
    ];
    let alertHtml = "";

    // Decision logic strictly mirrors the Section 1 Flowchart & 7-Way Fate Matrix
    if (s.modState === "upgrade") {
      cls = "verdict-equip";
      fateNum = "Fate #1 · Equip Now";
      headline = "EQUIP / USE IMMEDIATELY";
      why = isLocked
        ? "Even though this item is permanently locked from normal crafting, its stats are already a direct upgrade for your character right now — judge locked items strictly as-is!"
        : "It improves your current DPS, Life/ES, capped Resistances, Movement Speed, or Spirit right away.";
      steps = isLocked
        ? [
            "Equip it right away and compare tooltip DPS / defences.",
            isCorrupted
              ? `Bonus: On ${bt("corrupted-tag", "Corrupted")} gear, you <strong>CAN</strong> still socket or overwrite non-limited Runes/Soul Cores to patch resists!`
              : "Mirrored and Sanctified items are completely frozen — wear as-is until replaced."
          ]
        : [
            `Add Augment sockets with ${bt("artificers-orb", "Artificer's Orbs")} and slot cheap Runes to cap resists while leveling.`,
            `Max standard ${bt("quality-currencies", "Quality")} (20%) if it's a long-term upgrade, or safely Exalt if it has open affix slots and 3+ matching mods.`
          ];
    } else if (s.modState === "other-build") {
      cls = "verdict-sell";
      fateNum = "Fate #3 · Liquidate";
      headline = "PRICE-CHECK & SELL (MERCHANT'S TAB)";
      why = "An item with strong synergistic stats for a popular meta build (or a valuable Unique) is worth far more as liquid Exalts/Divines than collecting dust in your stash.";
      steps = [
        `Press ${bt("the-market-hotkey", "'/' (The Market)")} in-game and search similar bases + your top 2–3 stats to price-check in seconds.`,
        `List it in a ${bt("ange-merchant-tab", "Merchant's Tab via Ange")} for offline Asynchronous Trade — <strong>sellers pay 0 Gold</strong>!`
      ];
      if (isLocked) {
        alertHtml = `<div class="editorial-note" style="margin-top:14px; margin-bottom:0;"><div class="editorial-note-title">Locked item pricing note</div><div>Price-check strictly against other <strong>as-is</strong> items — buyers cannot fix missing stats on Corrupted, Mirrored, or Sanctified gear.</div></div>`;
      }
    } else if (
      !isLocked &&
      s.rarity !== "unique" &&
      (s.exceptional ||
        s.fractured ||
        (s.goodBase && (s.modState === "rare-3mod" || s.modState === "magic-t1" || s.rarity === "normal" || s.tieredDrop)))
    ) {
      cls = "verdict-craft";
      fateNum = "Fate #2 · Crafting Goldmine";
      if (s.exceptional) {
        headline = "CRAFT OR SELL THIS EXCEPTIONAL BASE!";
        why = `${bt("exceptional-items", "Exceptional bases")} (21%–30% native over-quality or +1 extra Augment socket) are rare endgame jackpots — never vendor or salvage them!`;
        steps = [
          `Verify exact ${bt("item-level", "ilvl")} with <span class="inline-code">Alt</span> (ilvl 81–82+ multiplies value massively).`,
          s.rarity === "normal"
            ? `Either use ${bt("greater-perfect-orbs", "Greater/Perfect Transmutation + Augmentation")} to start crafting, ${bt("orb-of-chance", "Orb of Chance")} (world-drop bases preserve the Exceptional bonus!), or price-check &amp; sell blank via <span class="inline-code">'/'</span>.`
            : "Craft carefully following the Golden Crafting Order — or sell to endgame crafters via Merchant's Tabs!"
        ];
      } else if (s.fractured) {
        headline = "CRAFT AROUND THIS GOLDEN FRACTURED ANCHOR!";
        why = `A T1 ${bt("fractured-item", "Fractured modifier")} locked in gold can never be altered by Chaos, Annul, Essence, or Divine Orbs — giving you a permanent foundation.`;
        steps = [
          `Annul or ${bt("poe2-chaos-orb", "Chaos Orb")} freely around your golden anchor until you hit 2–3 matching partner stats.`,
          `Or press ${bt("the-market-hotkey", "'/'")} to sell the Fractured base directly to endgame crafters if you prefer instant currency!`
        ];
      } else if (s.rarity === "normal") {
        headline = "KEEP & TEST THIS CLEAN WHITE BASE";
        why = "Because PoE2 crafts <strong>ground-up from fresh bases</strong>, clean ilvl 81–82+ Normal meta bases are prime starting canvases (and world-drop bases like Stellar Amulets / Heavy Belts are Orb of Chance targets!).";
        steps = [
          `Test cheaply with ${bt("orb-of-transmutation")} + ${bt("orb-of-augmentation")} (or Greater/Perfect versions on top ilvl 82+ bases).`,
          `If it rolls 1–2 matching T1/T2 stats, upgrade Magic → Rare with a ${bt("essences-rework", "Lesser/Normal/Greater Essence")} or Regal. If it bricks, walk away immediately!`
        ];
      } else if (s.rarity === "magic" && (s.modState === "magic-t1" || s.tieredDrop)) {
        headline = "CRAFT UP FROM THIS STRONG MAGIC BASE";
        why = s.tieredDrop
          ? `High-${bt("item-level", "ilvl")} ${bt("unidentified-tier", "(Tier 4–5)")} Magic drops are the cheapest way in PoE2 to land 1–2 T1 mods cleanly!`
          : "A clean Magic base with 1–2 matching T1 stats is the exact launchpad PoE2's Essence &amp; Regal crafting was designed around.";
        steps = [
          `If it only has 1 mod, click an ${bt("orb-of-augmentation")} first so you enter Rare with 2 good mods.`,
          `Upgrade Magic → Rare using a matching ${bt("essences-rework", "Lesser / Normal / Greater Essence")} (guaranteed 3rd stat!) or Greater/Perfect ${bt("regal-orb")}. Stop immediately if the 3rd roll bricks it!`
        ];
      } else {
        headline = "CRAFT / FINISH THIS PROMISING RARE";
        why = `3+ matching modifiers on a strong base (ideally with an ${bt("open-affix-slot", "open Prefix or Suffix")}) passes the <strong>3-Good-Mod Rule</strong>!`;
        steps = [
          `Hold <span class="inline-code">Alt</span> to confirm which <span class="mono">[P]</span> or <span class="mono">[S]</span> slots are open.`,
          `Finish safely with ${bt("exalted-orb", "Exalted Orbs")}, ${bt("abyssal-bones", "Abyssal Desecration")} (${bt("well-of-souls")}), or ${bt("varrics-reforging-bench")} — and check <span class="inline-code">'/'</span> first so you don't overspend!`
        ];
      }
      alertHtml = `<div class="editorial-note" style="margin-top:14px; margin-bottom:0;"><div class="editorial-note-title">Budget stop-loss check</div><div>Not ready to craft yourself? Clean high-ilvl, Exceptional, and Fractured bases sell fast for pure currency on ${bt("ange-merchant-tab", "Ange's Merchant's Tabs")}.</div></div>`;
    } else if (s.rarity === "unique") {
      // Unwanted Unique -> ALWAYS Disenchant for Chance Shards BEFORE Salvage!
      cls = "verdict-disenchant";
      fateNum = "Fate #5 · Disenchant Unique";
      headline = "DISENCHANT FOR CHANCE SHARDS!";
      why = "Always check <span class='inline-code'>'/'</span> first in case it's a chase Unique — otherwise, unwanted Uniques should ALWAYS be Disenchanted at Una / Zarka / Servi for <strong>1–2 Chance Shards</strong> (10 = 1 Orb of Chance)!";
      steps = [
        `Double-check price via ${bt("the-market-hotkey", "'/'")} first (especially if it's a high-roll or high-quality Unique Charm/Flask).`,
        `Bring unwanted Uniques to a town caster NPC to ${bt("disenchanting", "Disenchant")} into Chance Shards — save those Chance Orbs for Exceptional white bases!`
      ];
      if (s.recycle === "qual-sock") {
        alertHtml = `<div class="editorial-note is-warning" style="margin-top:14px; margin-bottom:0;"><div class="editorial-note-title">Never accidentally salvage a Unique</div><div>Even if this Unique has Quality or Sockets, the ${bt("salvage-bench")} destroys it permanently with <strong>no buyback</strong> and yields 0 Chance Shards. Disenchant Uniques unless you deliberately want Scraps or Whetstones more than Chance Shards.</div></div>`;
      }
    } else if (s.recycle === "qual-sock") {
      cls = "verdict-salvage";
      fateNum = "Fate #4 · Salvage Bench";
      headline = "SALVAGE BENCH (QUALITY & SOCKETS)";
      why = `Any unwanted gear with Quality or Augment Sockets — <strong>including ${bt("corrupted-tag", "Corrupted")} gear</strong>, quality Flasks/Charms, and Catalyzed Jewellery — converts directly into valuable crafting currency!`;
      steps = [
        `Drop it into Renly's ${bt("salvage-bench")} (Act 1 <em>Finding the Forge</em> / Hideout).`,
        `Collect <span class="mono">floor(Q/5)</span> + remainder chance for Whetstones/Scraps/Etchers/Baubles (or Catalysts) + <strong>1 Artificer's Shard per socket</strong>.`
      ];
      alertHtml = `<div class="editorial-note is-warning" style="margin-top:14px; margin-bottom:0;"><div class="editorial-note-title">Salvage Bench warning</div><div>Permanently destroys the item and any socketed Runes or Soul Cores with <strong>no buyback</strong>. Skill and Support Gems are rejected.</div></div>`;
    } else if (s.recycle === "three-same" && !isLocked) {
      cls = "verdict-forge3";
      fateNum = "Fate #6 · Forgemaster's 3-to-1";
      headline = "FORGEMASTER'S BENCH (3-TO-1 REROLL)";
      why = `Three identical <strong>uncorrupted</strong> items of the exact same base &amp; rarity (e.g., 3 bricked ilvl 82 Breach Rings, Jewels, or same-tier Waystones) combine into 1 fresh roll!`;
      steps = [
        `Take all 3 matching items to the Act 3 ${bt("forgemasters-bench")}.`,
        "For 3 same-tier Waystones, you get a guaranteed <strong>+1 tier Waystone</strong>."
      ];
      alertHtml = `<div class="editorial-note is-warning" style="margin-top:14px; margin-bottom:0;"><div class="editorial-note-title">Critical lowest-ilvl rule</div><div>The output gear always inherits the <strong>lowest <span class="mono">ilvl</span></strong> of the 3 input items. Never mix one low-level drop with two <span class="mono">ilvl 82</span> bases.</div></div>`;
    } else if (s.rarity === "rare" || s.rarity === "magic") {
      cls = "verdict-vendor";
      fateNum = "Fate #7 (or #5 Shards)";
      headline = "VENDOR FOR GOLD (OR DISENCHANT FOR SHARDS)";
      why = isLocked
        ? "This locked item has weak stats and no Quality or Sockets to Salvage — turn it into Gold (or shards if you need Regals)."
        : "This plain item has weak/mismatched mods and no Quality or Sockets — convert it cleanly into Gold or Regal/Transmutation Shards.";
      steps = [
        "<strong>Vendor for Gold</strong> if your shard stash is healthy — Gold pays for Async Trade buyer fees, Currency Exchange, respecs, and buying '\"quality\"' vendor items to Salvage!",
        `<strong>Or ${bt("disenchanting", "Disenchant")}</strong> if you specifically need Regal Shards (1–2 from Rare) or Transmutation Shards (1 from Magic).`
      ];
    }

    const card = document.getElementById("triage-verdict");
    card.className = `verdict-card ${cls}`;
    card.innerHTML = `
      <div class="verdict-eyebrow">${fateNum} · Patch 1.0.1 Recommendation</div>
      <h3 class="verdict-headline">${headline}</h3>
      <div class="verdict-summary-pills">
        ${pills.map((p) => `<span class="tag-chip">${escapeHtml(p)}</span>`).join("")}
      </div>
      <div class="verdict-why">${why}</div>
      <div style="font-size:12.5px; font-weight:600; color:var(--accent-primary, #dbb160); margin-bottom:6px;">Exact next steps</div>
      <ul class="verdict-steps-list">
        ${steps.map((st) => `<li>${st}</li>`).join("")}
      </ul>
      ${alertHtml}
    `;
  }

  function initTriageWizard() {
    const presetBar = document.getElementById("triage-presets");
    presetBar.innerHTML =
      `<span class="triage-preset-label">Try an Example:</span>` +
      window.TRIAGE_PRESETS.map(
        (p) => `<button type="button" class="preset-btn" data-triage-preset="${p.id}">${escapeHtml(p.label)}</button>`
      ).join("");

    presetBar.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-triage-preset]");
      if (!btn) return;
      const preset = window.TRIAGE_PRESETS.find((p) => p.id === btn.getAttribute("data-triage-preset"));
      if (!preset) return;
      Object.assign(triageState, preset.state);
      presetBar.querySelectorAll(".preset-btn").forEach((b) => b.classList.toggle("active", b === btn));
      syncTriageUI();
      evaluateTriageVerdict();
    });

    document.getElementById("triage-status-group").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-triage-status]");
      if (!btn) return;
      triageState.status = btn.getAttribute("data-triage-status");
      syncTriageUI();
      evaluateTriageVerdict();
    });

    document.getElementById("triage-rarity-group").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-triage-rarity]");
      if (!btn) return;
      triageState.rarity = btn.getAttribute("data-triage-rarity");
      if (triageState.rarity === "normal" && triageState.modState === "magic-t1") {
        triageState.modState = "weak";
      }
      syncTriageUI();
      evaluateTriageVerdict();
    });

    document.getElementById("triage-mod-group").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-triage-mod]");
      if (!btn) return;
      triageState.modState = btn.getAttribute("data-triage-mod");
      syncTriageUI();
      evaluateTriageVerdict();
    });

    document.getElementById("triage-recycle-group").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-triage-recycle]");
      if (!btn) return;
      triageState.recycle = btn.getAttribute("data-triage-recycle");
      syncTriageUI();
      evaluateTriageVerdict();
    });

    [
      ["tw-good-base", "goodBase"],
      ["tw-exceptional", "exceptional"],
      ["tw-tiered", "tieredDrop"],
      ["tw-fractured", "fractured"]
    ].forEach(([id, prop]) => {
      document.getElementById(id).addEventListener("change", function (e) {
        triageState[prop] = e.target.checked;
        syncTriageUI();
        evaluateTriageVerdict();
      });
    });

    syncTriageUI();
    evaluateTriageVerdict();
  }

  /* ========================================================================
     3. WIDGET 2 — INTERACTIVE ITEM LEVEL (ILVL) BREAKPOINT EXPLORER
     ======================================================================== */
  let currentIlvl = 82;
  let currentIlvlSlot = "all";

  function getIlvlBracketLabel(lv) {
    if (lv >= 82) return "Gold Standard Endgame (T15+ / Pinnacle)";
    if (lv >= 81) return "Endgame Sweet Spot #1 (ilvl 81)";
    if (lv >= 75) return "Endgame Gateway (Exceptional & +3 Amulets)";
    if (lv >= 73) return "Early Endgame Maps (Local Crit Unlocked)";
    if (lv >= 41) return "Mid-to-Late Campaign (Acts 3–6)";
    if (lv >= 30) return "Act 2–3 Belt 2-Charm Threshold";
    return "Early Campaign (Acts 1–2)";
  }

  function renderIlvlExplorer() {
    document.getElementById("ilvl-slider").value = currentIlvl;
    document.getElementById("ilvl-slider-label").textContent = `ilvl ${currentIlvl}`;
    document.getElementById("ilvl-big-num").textContent = currentIlvl;
    document.getElementById("ilvl-tier-label").textContent = getIlvlBracketLabel(currentIlvl);

    document.querySelectorAll("[data-ilvl-preset]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.getAttribute("data-ilvl-preset")) === currentIlvl);
    });

    const filtered = window.ILVL_BREAKPOINTS_DATA.filter((bp) => {
      if (currentIlvlSlot === "all") return true;
      if (bp.slotGroup === "all-special") return true;
      return bp.slotGroup === currentIlvlSlot;
    });

    const unlocked = filtered.filter((bp) => currentIlvl >= bp.ilvl);
    const locked = filtered.filter((bp) => currentIlvl < bp.ilvl);

    document.getElementById("ilvl-counts-sub").textContent = `${unlocked.length} of ${filtered.length} filtered milestones unlocked`;
    document.getElementById("ilvl-unlocked-count").textContent = unlocked.length;
    document.getElementById("ilvl-locked-count").textContent = locked.length;

    const uList = document.getElementById("ilvl-unlocked-list");
    if (!unlocked.length) {
      uList.innerHTML = `<div style="padding:14px; color:var(--text-tertiary, #8f939e); font-size:13.5px;">No major breakpoints unlocked yet at ilvl ${currentIlvl}. Slide up to <strong>30+</strong> for Belt 2-Charm Slots or <strong>75–82+</strong> for endgame crafting.</div>`;
    } else {
      uList.innerHTML = unlocked
        .slice()
        .reverse()
        .map(
          (bp) => `
        <div class="ilvl-item-card unlocked-card">
          <div class="ilvl-item-top">
            <strong style="color:var(--text-heading, #f2f1ed);">${bp.title}</strong>
            <span class="ilvl-req-pill unlocked">ilvl ${bp.ilvl}+ ✓</span>
          </div>
          <div style="font-size:12.5px; color:var(--viz-sky, #56b4e9); margin-bottom:4px;">${bp.mod}</div>
          <div style="font-size:12.5px; color:var(--text-secondary, #b0b3be);"><span class="tag-chip" style="margin-right:6px;">${escapeHtml(bp.slotLabel)}</span>${bp.why}</div>
        </div>`
        )
        .join("");
    }

    const lList = document.getElementById("ilvl-locked-list");
    if (!locked.length) {
      lList.innerHTML = `<div style="padding:14px; color:var(--viz-teal, #22b58b); font-size:13.5px;"><strong>All filtered Patch 1.0.1 breakpoints unlocked.</strong> An ilvl ${currentIlvl} base can roll virtually every pinnacle modifier in this category.</div>`;
    } else {
      lList.innerHTML = locked
        .map(
          (bp) => `
        <div class="ilvl-item-card locked-card">
          <div class="ilvl-item-top">
            <strong style="color:var(--text-heading, #f2f1ed);">${bp.title}</strong>
            <span class="ilvl-req-pill locked">Needs ilvl ${bp.ilvl} (+${bp.ilvl - currentIlvl})</span>
          </div>
          <div style="font-size:12.5px; color:var(--viz-amber, #f0a830); margin-bottom:4px;">${bp.mod}</div>
          <div style="font-size:12.5px; color:var(--text-secondary, #b0b3be);"><span class="tag-chip" style="margin-right:6px;">${escapeHtml(bp.slotLabel)}</span>${bp.why}</div>
        </div>`
        )
        .join("");
    }
  }

  function initIlvlExplorer() {
    document.getElementById("ilvl-slider").addEventListener("input", function (e) {
      currentIlvl = Number(e.target.value) || 1;
      renderIlvlExplorer();
    });

    document.getElementById("ilvl-preset-row").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-ilvl-preset]");
      if (!btn) return;
      currentIlvl = Number(btn.getAttribute("data-ilvl-preset"));
      renderIlvlExplorer();
    });

    document.getElementById("ilvl-slot-filters").addEventListener("click", function (e) {
      const btn = e.target.closest("[data-ilvl-slot]");
      if (!btn) return;
      currentIlvlSlot = btn.getAttribute("data-ilvl-slot");
      this.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
      renderIlvlExplorer();
    });

    renderIlvlExplorer();
  }

  /* ========================================================================
     4. WIDGET 3 — INTERACTIVE ALT-EXPANDED POE2 ITEM ANATOMY EXPLORER
     ======================================================================== */
  let currentAnatomyPreset = "weapon";
  let currentAnatomyPartId = "p2";

  function renderAnatomyInspector() {
    const preset = window.ANATOMY_PRESETS[currentAnatomyPreset];
    if (!preset) return;
    const part = preset.parts.find((p) => p.id === currentAnatomyPartId) || preset.parts[0];
    currentAnatomyPartId = part.id;

    document.querySelectorAll("#anatomy-card-container .poe-card-part").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-part-id") === currentAnatomyPartId);
    });

    document.getElementById("anatomy-inspector-panel").innerHTML = `
      <span class="inspector-badge">${escapeHtml(part.badge)}</span>
      <h3 class="inspector-title">${part.title}</h3>
      <div class="inspector-block">
        <div style="font-size:12.5px; font-weight:600; color:var(--accent-primary, #dbb160); margin-bottom:3px;">What this part means</div>
        <div>${part.what}</div>
      </div>
      <div class="inspector-block">
        <div style="font-size:12.5px; font-weight:600; color:var(--accent-primary, #dbb160); margin-bottom:3px;">Why it matters in Patch 1.0.1</div>
        <div>${part.why}</div>
      </div>
      <div class="inspector-rule">
        <strong>Beginner Rule of Thumb:</strong> ${part.rule}
      </div>
      <div style="margin-top:12px; font-size:12.5px; color:var(--text-tertiary, #8f939e);">
        Tip: Click or hover any other line on the PoE2 item card to inspect it.
      </div>
    `;
  }

  function renderAnatomyCard() {
    const preset = window.ANATOMY_PRESETS[currentAnatomyPreset];
    if (!preset) return;

    const container = document.getElementById("anatomy-card-container");
    let html = "";

    preset.parts.forEach((p, idx) => {
      const activeCls = p.id === currentAnatomyPartId ? "active" : "";
      if (p.kind === "header") {
        html += `
          <button type="button" class="poe-card-part poe-card-header-part ${activeCls}" data-part-id="${p.id}">
            <div class="poe-card-item-name">${escapeHtml(preset.itemName)}</div>
            <div class="poe-card-base-name">${escapeHtml(preset.baseName)}</div>
          </button>`;
      } else if (p.kind === "stats") {
        html += `
          <button type="button" class="poe-card-part ${activeCls}" data-part-id="${p.id}">
            ${p.lines.map((l) => `<div class="poe-card-stat-line">${l}</div>`).join("")}
          </button>`;
      } else if (p.kind === "ilvl") {
        html += `
          <button type="button" class="poe-card-part ${activeCls}" data-part-id="${p.id}">
            <div class="poe-card-ilvl-line">${escapeHtml(p.text)}</div>
          </button>
          <div class="poe-card-divider"></div>`;
      } else if (p.kind === "implicit") {
        html += `
          <button type="button" class="poe-card-part ${activeCls}" data-part-id="${p.id}">
            <div class="poe-card-mod-meta"><span class="affix-slot-pill affix-open">IMPLICIT</span><span>Above Divider Line</span></div>
            <div class="poe-card-implicit-line">${escapeHtml(p.text)}</div>
          </button>
          <div class="poe-card-divider"></div>`;
      } else if (p.kind === "mod") {
        const slotCls = p.slotType === "p" ? "affix-p" : "affix-s";
        const tierCls = p.tier === "T1" ? "tier-badge-t1" : "tier-badge-t2";
        html += `
          <button type="button" class="poe-card-part ${activeCls}" data-part-id="${p.id}">
            <div class="poe-card-mod-meta">
              <span class="affix-slot-pill ${slotCls}">[${p.slot}]</span>
              <span>${escapeHtml(p.name)}</span>
              <span class="${tierCls}">${escapeHtml(p.tier)}</span>
              <span class="poe-card-tags-row">${p.tags.map((t) => `<span class="poe-grey-tag">${escapeHtml(t)}</span>`).join("")}</span>
            </div>
            <div class="poe-card-mod-text">${escapeHtml(p.text)}</div>
          </button>`;
      } else if (p.kind === "open") {
        html += `
          <button type="button" class="poe-card-part ${activeCls}" data-part-id="${p.id}">
            <div class="poe-card-mod-meta">
              <span class="affix-slot-pill affix-open">[${p.slot} OPEN]</span>
              <span>Room to Craft</span>
            </div>
            <div class="poe-card-open-text">${escapeHtml(p.text)}</div>
          </button>`;
      }
      if (idx === preset.parts.length - 1) {
        html += `<div style="padding:4px;"></div>`;
      }
    });

    container.innerHTML = html;
    renderAnatomyInspector();
  }

  const ANATOMY_SHORT_LABELS = {
    weapon: "1. 2H Sword (Martial)",
    wand: "2. Caster Wand (+3)",
    boots: "3. Endgame Boots (35% MS)",
    ring: "4. Breach Ring (40% Q)"
  };

  function initAnatomyExplorer() {
    const tabsEl = document.getElementById("anatomy-preset-tabs");
    const keys = Object.keys(window.ANATOMY_PRESETS);
    tabsEl.innerHTML = keys
      .map((k) => {
        const active = k === currentAnatomyPreset;
        const label = ANATOMY_SHORT_LABELS[k] || window.ANATOMY_PRESETS[k].tabLabel;
        return `<button type="button" class="calc-tab-btn ${active ? "active" : ""}" role="tab" aria-selected="${active ? "true" : "false"}" data-anatomy-preset="${k}">${escapeHtml(label)}</button>`;
      })
      .join("");

    tabsEl.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-anatomy-preset]");
      if (!btn) return;
      currentAnatomyPreset = btn.getAttribute("data-anatomy-preset");
      const defaultFocus = { weapon: "p2", wand: "p1", boots: "p1", ring: "p1" };
      currentAnatomyPartId = defaultFocus[currentAnatomyPreset] || "header";
      this.querySelectorAll("[data-anatomy-preset]").forEach((b) => {
        const act = b === btn;
        b.classList.toggle("active", act);
        b.setAttribute("aria-selected", act ? "true" : "false");
      });
      renderAnatomyCard();
    });

    const cardEl = document.getElementById("anatomy-card-container");
    cardEl.addEventListener("click", function (e) {
      const partBtn = e.target.closest(".poe-card-part");
      if (!partBtn) return;
      currentAnatomyPartId = partBtn.getAttribute("data-part-id");
      renderAnatomyInspector();
    });

    cardEl.addEventListener("mouseover", function (e) {
      const partBtn = e.target.closest(".poe-card-part");
      if (!partBtn) return;
      const pid = partBtn.getAttribute("data-part-id");
      if (pid && pid !== currentAnatomyPartId) {
        currentAnatomyPartId = pid;
        renderAnatomyInspector();
      }
    });

    renderAnatomyCard();
  }

  /* ========================================================================
     5. RENDER STATIC & FILTERABLE TABLES, 12-SLOT CARDS, OMENS, CHECKLIST, MISTAKES
     ======================================================================== */
  function renderStaticTables() {
    document.getElementById("fate-tbody").innerHTML = window.FATE_MATRIX_DATA.map(
      (f) => `
      <tr>
        <td class="mono"><strong>${f.num}</strong></td>
        <td><span class="status-badge ${f.badgeClass}" style="white-space:normal;">${f.fate}</span></td>
        <td>${f.when}</td>
        <td>${f.output}</td>
        <td>${f.watchout}</td>
      </tr>`
    ).join("");

    document.getElementById("premier-bases-tbody").innerHTML = window.PREMIER_BASES_DATA.map(
      (b) => `
      <tr>
        <td><strong>${b.slot}</strong></td>
        <td>${b.premier}</td>
        <td>${b.why}</td>
        <td>${b.trap}</td>
      </tr>`
    ).join("");

    document.getElementById("lock-tags-tbody").innerHTML = window.LOCK_TAGS_DATA.map(
      (l) => `
      <tr>
        <td><strong>${l.tag}</strong></td>
        <td>${l.how}</td>
        <td>${l.locked}</td>
        <td>${l.exceptions}</td>
      </tr>`
    ).join("");

    document.getElementById("local-global-tbody").innerHTML = window.LOCAL_VS_GLOBAL_DATA.map(
      (row) => `
      <tr>
        <td>${row.mod}</td>
        <td><span class="status-badge ${row.badge}">${row.scope}</span></td>
        <td>${row.note}</td>
      </tr>`
    ).join("");

    document.getElementById("skill-levels-tbody").innerHTML = window.SKILL_LEVEL_SLOTS_DATA.map(
      (row) => `
      <tr>
        <td><strong>${row.slot}</strong></td>
        <td>${row.mod}</td>
        <td><span class="status-badge ${row.isPrefix ? "badge-yes" : "badge-verify"}">${row.type}</span></td>
        <td class="mono">${row.cap}</td>
      </tr>`
    ).join("");

    const orbsTbody = document.getElementById("orbs-floor-tbody");
    if (orbsTbody) {
      orbsTbody.innerHTML = window.GREATER_PERFECT_ORBS_DATA.map(
        (o) => `
        <tr>
          <td>${o.orb}</td>
          <td class="num">${o.std}</td>
          <td class="num" style="color:var(--accent-primary, #dbb160);"><strong>${o.greater}</strong></td>
          <td class="num" style="color:var(--viz-teal, #22b58b);"><strong>${o.perfect}</strong></td>
          <td>${o.effect}</td>
        </tr>`
      ).join("");
    }

    const mistakesEl = document.getElementById("bases-mistakes-list");
    if (mistakesEl) {
      mistakesEl.innerHTML = window.BASES_MISTAKES_DATA.map(
        (m) => `
        <li id="mistake-${m.num}" style="padding:14px 0; border-bottom:1px solid var(--border-hairline, rgba(255,255,255,0.09));">
          <div style="color:var(--text-heading, #f2f1ed); font-weight:600; margin-bottom:5px;">Mistake ${m.num}: "${escapeHtml(m.myth)}"</div>
          <div style="color:var(--text-prose, #e6e4de);">${m.reality}</div>
        </li>`
      ).join("");
    }

    const edgeEl = document.getElementById("bases-edge-cases-grid");
    if (edgeEl) {
      edgeEl.innerHTML = window.BASES_EDGE_CASES_DATA.map(
        (ec) => `
        <article class="edge-case-item" id="bases-edge-${ec.num}">
          <h3>${ec.num}. ${ec.title}</h3>
          <div>${ec.body}</div>
        </article>`
      ).join("");
    }
  }

  // --- Section 8: 12-Slot Filterable Cheat Sheet (Single-Column Stacked Reference) ---
  let currentSlotGroup = "all";
  let currentSlotSearch = "";

  function renderSlotCards() {
    const list = document.getElementById("slot-reference-list");
    if (!list) return;
    const q = currentSlotSearch.trim().toLowerCase();

    const matched = window.SLOT_GUIDE_DATA.filter((s) => {
      if (currentSlotGroup !== "all" && s.group !== currentSlotGroup) return false;
      if (!q) return true;
      const hay = `${s.title} ${s.subtitle} ${stripHtml(s.prefixes)} ${stripHtml(s.suffixes)} ${stripHtml(s.campaign)} ${stripHtml(s.endgame)} ${stripHtml(s.redFlag)}`.toLowerCase();
      return hay.includes(q);
    });

    if (!matched.length) {
      list.innerHTML = `<div style="text-align:center; padding:24px; color:var(--text-tertiary, #8f939e);">No equipment slots match your search filter.</div>`;
      return;
    }

    list.innerHTML = matched
      .map(
        (s) => `
      <article class="slot-entry" id="${s.id}">
        <div style="margin-bottom:10px;">
          <h4 style="margin:0 0 2px; font-size:1.02rem; color:var(--text-heading, #f2f1ed);">${s.title}</h4>
          <div style="font-size:13px; color:var(--text-secondary, #b0b3be);">${s.subtitle}</div>
        </div>
        <div style="display:flex; flex-direction:column; gap:7px; font-size:14.5px; line-height:1.6;">
          <div><strong style="color:var(--viz-teal, #22b58b);">Top Prefixes [P]:</strong> ${s.prefixes}</div>
          <div><strong style="color:var(--viz-sky, #56b4e9);">Top Suffixes [S]:</strong> ${s.suffixes}</div>
          <div><strong style="color:var(--accent-primary, #dbb160);">Campaign &amp; Early Maps:</strong> ${s.campaign}</div>
          <div><strong style="color:var(--text-heading, #f2f1ed);">Endgame Keep or Sell:</strong> ${s.endgame}</div>
          <div style="color:var(--text-prose, #e6e4de); border-left:2px solid var(--viz-vermilion, #e8684a); padding-left:10px; margin-top:2px;"><strong style="color:var(--viz-vermilion, #e8684a);">Instant Trash / Red Flag:</strong> ${s.redFlag}</div>
        </div>
      </article>`
      )
      .join("");
  }

  document.getElementById("slot-filters").addEventListener("click", function (e) {
    const btn = e.target.closest("[data-slot-group]");
    if (!btn) return;
    currentSlotGroup = btn.getAttribute("data-slot-group");
    this.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
    renderSlotCards();
  });

  document.getElementById("slot-search").addEventListener("input", function (e) {
    currentSlotSearch = e.target.value;
    renderSlotCards();
  });

  // --- Section 6: Filterable Ritual & Abyss Omens Table ---
  let currentOmenFilter = "all";
  let currentOmenSearch = "";

  function renderOmensTable() {
    const tbody = document.getElementById("omens-tbody");
    const q = currentOmenSearch.trim().toLowerCase();

    const rows = window.OMENS_TABLE_DATA.filter((o) => {
      if (currentOmenFilter === "ritual" && o.group !== "ritual") return false;
      if (currentOmenFilter === "abyss" && o.group !== "abyss") return false;
      if (q) {
        const hay = `${stripHtml(o.name)} ${o.patch} ${stripHtml(o.effect)} ${o.group}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!rows.length) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding:20px; color:var(--text-tertiary, #8f939e);">No Omens match your current filter.</td></tr>`;
      return;
    }

    tbody.innerHTML = rows
      .map((o) => {
        const badge =
          o.group === "abyss"
            ? `<span class="status-badge badge-verify">ABYSS · ACTIVE</span>`
            : `<span class="status-badge badge-yes">RITUAL · ACTIVE</span>`;
        return `
          <tr>
            <td>${badge}</td>
            <td>${o.name}</td>
            <td class="mono">${o.patch}</td>
            <td>${o.effect}</td>
          </tr>`;
      })
      .join("");
  }

  document.getElementById("omens-filters").addEventListener("click", function (e) {
    const btn = e.target.closest("[data-omen-filter]");
    if (!btn) return;
    currentOmenFilter = btn.getAttribute("data-omen-filter");
    this.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
    renderOmensTable();
  });

  document.getElementById("omens-search").addEventListener("input", function (e) {
    currentOmenSearch = e.target.value;
    renderOmensTable();
  });

  // --- Section 6: Interactive Golden Crafting Order Checklist ---
  const CHECKLIST_KEY = "poe2_bases_crafting_checklist_v1";
  let checkedSteps = {};

  try {
    const saved = localStorage.getItem(CHECKLIST_KEY);
    if (saved) checkedSteps = JSON.parse(saved) || {};
  } catch (_) {
    checkedSteps = {};
  }

  function saveChecklist() {
    try {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checkedSteps));
    } catch (_) {
      /* Ignore file:// storage constraints */
    }
  }

  function renderChecklist() {
    const container = document.getElementById("bases-checklist-items");
    const steps = window.BASES_CHECKLIST_STEPS;
    let done = 0;

    container.innerHTML = steps
      .map((s) => {
        const isChecked = Boolean(checkedSteps[s.id]);
        if (isChecked) done++;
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

    document.getElementById("bases-checklist-progress").textContent = `${done} / ${steps.length} Completed`;
  }

  document.getElementById("bases-checklist-items").addEventListener("change", function (e) {
    const row = e.target.closest(".checklist-step");
    if (!row) return;
    checkedSteps[row.getAttribute("data-step-id")] = e.target.checked;
    saveChecklist();
    renderChecklist();
  });

  document.getElementById("bases-checklist-reset").addEventListener("click", function () {
    checkedSteps = {};
    saveChecklist();
    renderChecklist();
  });

  /* ========================================================================
     6. TOOLTIP CODEX MODAL (BROWSE & SEARCH ALL 83 POE2 CARDS)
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
      codexGrid.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:36px; color:var(--text-tertiary, #8f939e);">No PoE2 cards match your search.</div>`;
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
  const heroCodexBtn = document.getElementById("hero-open-codex");
  if (heroCodexBtn) heroCodexBtn.addEventListener("click", () => openCodex(null));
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
     7. GLOBAL QUICK-SEARCH ('/' HOTKEY)
     ======================================================================== */
  const globalSearchInput = document.getElementById("global-search");
  const searchDropdown = document.getElementById("search-results");
  const searchClearBtn = document.getElementById("search-clear-btn");
  const searchKbd = document.getElementById("search-kbd");
  let searchFlatResults = [];
  let searchActiveIndex = -1;

  const SECTIONS_INDEX = [
    { id: "sec-bases", title: "1. Base Items First: Why Line 2 Decides Everything", snippet: "Gemini Bow, Warmonger, Vile Robe, Falconer's Jacket, Acts 5-6 bases, Tier 5 vs T1, Exceptional, Fractured, Runeforged, Desecrated, Corrupted, Mirrored, Sanctified" },
    { id: "sec-anatomy", title: "2. Reading an Item With Alt: Prefixes, Suffixes & Blue Local Stats", snippet: "Alt-Tooltip Anatomy Explorer, Prefixes, Suffixes, Open Slots, Local vs Global blue numbers, Hybrid stacking, Caster +Skill Prefixes" },
    { id: "sec-ilvl", title: "3. Item Level (ilvl) vs. Required Level", snippet: "Stellar Amulet ilvl 25 vs 82, ilvl 30 Belt 2-Charm, 41 Quiver, 73 Local Crit, 75 Exceptional +3, 78 Staff/Sceptre +4, 81 Chaos Res Dictator's, 82 35% Move Speed" },
    { id: "sec-drop-tiers", title: "4. Unidentified Drop Tiers: How (Tier 2)–(Tier 5) Raise the Roll Floor", snippet: "Tier 2 Tier 3 Tier 4 Tier 5 unidentified drop floor vs ilvl ceiling, T1 preservation exception, stat family pruning, Life Regeneration 18.1-23, Perfect Orb of Transmutation Lvl 70 analogy, Sekhema Sandals, Warmonger Bow, ilvl 40 ceiling, Magic Tier 4-5 crafting bases" },
    { id: "sec-triage", title: "5. Everyday Loot Triage: The 5-Step Wizard & 7-Way Fate Matrix", snippet: "5-step triage wizard, Equip, Craft, Sell, Salvage Bench, Disenchant, Forgemaster's 3-to-1, Vendor Gold" },
    { id: "sec-filters", title: "6. Loot Filters & 5 Essential In-Game Hotkeys", snippet: "FilterBlade.xyz, NeverSink#3349, Ctrl+Left-Click Hooded One/Doryani, Alt, '/' Market, Ange Merchant Tabs, poe2db.tw" },
    { id: "sec-crafting", title: "7. Beginner-to-Endgame Crafting Ladder, Two Benches & Stop-Loss Rules", snippet: "Greater/Perfect Orbs 44/70 35/50, Essences Magic-to-Rare, Alloys 1-Crafted Cap, Forgemaster's vs Varric's Reforging Bench, 13 Active Ritual & Abyss Omens, 5 Stop-Loss Guardrails" },
    { id: "sec-mistakes", title: "8. Top 10 Beginner Item & Crafting Mistakes", snippet: "Ground-up crafting, T1 vs Tier 5, skipping whites/blues, open affix slots, sunk cost, lowest ilvl 3-to-1, Runeforge wipe" },
    { id: "sec-slots", title: "9. Reference Appendix: Premier Bases & 12-Slot Drop Cheat Sheet", snippet: "Premier vs Trap Bases, Martial Weapons, Traps, Wands, Staves, Sceptres, Quivers, Focuses, Shields, Body, Boots, Gloves, Helmets, Amulets, Rings, Belts, Jewels, Flasks, Charms" },
    { id: "sec-edge-cases", title: "10. Flagged Patch 1.0.1 Edge Cases", snippet: "Conquerors permanence, per-base ilvl nuances, Verisium Anvil preview, Catalyst salvage ratio" }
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

    // 3. Slot Cards
    const slotMatches = window.SLOT_GUIDE_DATA.filter((s) =>
      `${s.title} ${s.subtitle} ${stripHtml(s.prefixes)} ${stripHtml(s.suffixes)} ${stripHtml(s.redFlag)}`
        .toLowerCase()
        .includes(q)
    )
      .slice(0, 4)
      .map((s) => ({
        title: s.title,
        snippet: stripHtml(s.endgame),
        badge: "Slot Guide",
        action: () => {
          currentSlotGroup = "all";
          currentSlotSearch = "";
          document.getElementById("slot-search").value = "";
          document.querySelectorAll("#slot-filters .filter-pill").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-slot-group") === "all");
          });
          renderSlotCards();
          jumpToElement(s.id);
        }
      }));
    if (slotMatches.length) groups.push({ label: "12-Slot Evaluation Cheat Sheet", items: slotMatches });

    // 4. Omens
    const omenMatches = window.OMENS_TABLE_DATA.filter((o) =>
      `${stripHtml(o.name)} ${stripHtml(o.effect)} ${o.patch}`.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((o) => ({
        title: stripHtml(o.name),
        snippet: stripHtml(o.effect),
        badge: "Omen",
        action: () => {
          currentOmenFilter = "all";
          currentOmenSearch = stripHtml(o.name).replace(/^Omen of /i, "").split(" ")[0];
          document.getElementById("omens-search").value = currentOmenSearch;
          document.querySelectorAll("#omens-filters .filter-pill").forEach((b) => {
            b.classList.toggle("active", b.getAttribute("data-omen-filter") === "all");
          });
          renderOmensTable();
          const omensDetails = document.getElementById("omens-tbody") && document.getElementById("omens-tbody").closest("details");
          if (omensDetails) omensDetails.open = true;
          jumpToElement("omens-deep-dive");
        }
      }));
    if (omenMatches.length) groups.push({ label: "Ritual & Abyss Omens", items: omenMatches });

    // 5. Beginner Mistakes
    const mistakeMatches = window.BASES_MISTAKES_DATA.filter((m) =>
      (m.myth + " " + stripHtml(m.reality)).toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((m) => ({
        title: `Mistake #${m.num}: ${m.myth}`,
        snippet: stripHtml(m.reality),
        badge: "Trap",
        action: () => jumpToElement(`mistake-${m.num}`)
      }));
    if (mistakeMatches.length) groups.push({ label: "Top 10 Beginner Mistakes", items: mistakeMatches });

    searchFlatResults = [];
    searchActiveIndex = -1;

    if (!groups.length) {
      searchDropdown.innerHTML = `<div class="search-empty">No matches for "<strong>${escapeHtml(rawQuery)}</strong>". Try searching e.g. <em>ilvl 82</em>, <em>Exceptional</em>, <em>Boots</em>, <em>Whittling</em>, or <em>Varric</em>.</div>`;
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
     8. SIDEBAR TOC SCROLL-SPY & MOBILE DRAWER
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
     9. INITIALIZE EVERYTHING ON LOAD
     ======================================================================== */
  initTriageWizard();
  initIlvlExplorer();
  initAnatomyExplorer();
  renderStaticTables();
  renderSlotCards();
  renderOmensTable();
  renderChecklist();

  decorateItemIcons(document.body);
  initItemIconObserver();
})();
