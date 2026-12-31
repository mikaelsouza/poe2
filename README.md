# Path of Exile 2 — Interactive Companion Guides (Patch 1.0.1)

A zero-build, static interactive web companion for **Path of Exile 2 (Patch 1.0.1 — *Conquerors of Wraeclast*)** featuring authentic PoE2-style hover/click-to-pin item tooltips, interactive calculators, a drop triage wizard, and beginner-to-endgame references.

## Included Guides

1. **Complete Guide to Quality (`index.html`)**
   - Filterable **Can / Cannot Have Quality** master matrix across every live PoE2 item class.
   - Six Quality Ceiling Tiers (`20%` → `23%` → `30%` → `50%` → `70%/75%*` → `54%–62%+`).
   - **5 Live Calculators:** Weapon & Armour (*Local More*), Catalyst Breakpoints, Charm `0.1s` Truncation Checker, Skill Gem Quality Stacker, and Salvage Bench Yield Calculator.
   - 13×2 Catalyst families (Standard & Refined, including *Necrotic*), Flasks & Charms, Gems, Crafting Order Checklist, and 12 Common Quality Pitfalls & Quick Rules.
   - **85 interactive PoE2 tooltips** + searchable Tooltip Codex.

2. **Understanding Dropped Items & Crafting Bases (`crafting-bases.html`)**
   - **5-Step Drop Triage Wizard** (Equip / Craft / Price-Check & Sell / Salvage / Disenchant / Forgemaster's 3-to-1 / Vendor).
   - **Interactive `Alt`-Expanded Item Anatomy Explorer** (4 Patch `1.0.1` item presets).
   - **Interactive Item Level (`ilvl 1–84`) Breakpoint Explorer**.
   - **12-Slot Drop Cheat Sheet**, Beginner-to-Endgame Crafting Ladder, Active Ritual & Abyss Omens filter, Top 10 Beginner Mistakes, and Loot Filter setup.
   - **83 interactive PoE2 tooltips** + searchable Tooltip Codex.

3. **Complete Guide to Currency & Gold (`currency.html`)**
   - **Interactive 6-Tier Economic Value Pyramid (`Tier 1 → Tier 6`)** highlighting `Exalted Orb` (`$1 Bill`), `Divine Orb` (`$100 Bill`), `Hinekora's Lock`, and `Mirror of Kalandra`.
   - **Interactive "Should I USE, SAVE, or SELL This Currency?" Advisor** across Campaign, Early Maps, and Endgame T15+ progression + the 5-Second Spend Checklist.
   - **3-Tab Conversion & Disassembly Hub:** 4 Live Shards (`10 → 1`) + Salvage Yield Calculator, Forgemaster's Bench (`3-to-1`) + 10-Step Liquid Emotion Calculator (`19,683` Ire → Isolation) & `Masterwork Rune` Money-Saver, and Greater/Perfect Min-Mod-Level Matrix (`44/70` vs `35/50`) + Jeweller's Direct `2 → 5` Socket Stepper.
   - **Searchable & Filterable Complete Currency Encyclopedia** covering Core Orbs, all 6 Atziri's Temple Vaal currencies, Essences (`Horror` 60%, `Breach`, `Bloodbound`, `Sanguar`), 13 Alloys, 13×2 Catalysts, Liquid/Potent/Ancient Emotions, Active Ritual & Abyss Omens, Abyssal Bones, Runes/Verisium, Conquerors Forgemarks/Bloodvials, and Boss & Pinnacle Keys.
   - **Gold vs. Currency Comparison**, **Interactive `Ventor's Contraption` Escalating Gold Simulator** (`200 → ~2M Gold`), all 7 Patch `1.0.1` Gold Uses, Ange's Currency Exchange walkthrough, and Top 10 Beginner Currency & Gold Mistakes.
   - **105 interactive PoE2 tooltips** + searchable Tooltip Codex.

## Deployment (Cloudflare Workers Static Assets)

Live site: **https://poe2.webmikas.com**

Configured via `wrangler.jsonc` and `.assetsignore` for zero-build deployment on Cloudflare Workers Builds:

- **Build command:** *(leave empty)*
- **Deploy command:** `npx wrangler deploy`
- **Custom Domain:** `poe2.webmikas.com`
- **Internal Historical Archive:** `docs/removed-history.md` preserves retired/removed item & patch history for maintainer reference and is excluded from public deployment via `.assetsignore`.

## Local Preview

Open `index.html` directly in any browser, or run any static file server from the repository root:

```bash
py -m http.server 8765
```
