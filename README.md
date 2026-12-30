# Path of Exile 2 — Interactive Companion Guides (Patch 1.0.1)

A zero-build, static interactive web companion for **Path of Exile 2 (Patch 1.0.1 — *Conquerors of Wraeclast*)** featuring authentic PoE2-style hover/click-to-pin item tooltips, interactive calculators, a drop triage wizard, and beginner-to-endgame references.

## Included Guides

1. **Complete Guide to Quality (`index.html`)**
   - Filterable **Can / Cannot Have Quality** master matrix across every PoE2 item class.
   - Six Quality Ceiling Tiers (`20%` → `23%` → `30%` → `50%` → `70%/75%*` → `54%–62%+`).
   - **5 Live Calculators:** Weapon & Armour (*Local More*), Catalyst Breakpoints, Charm `0.1s` Truncation Checker, Skill Gem Quality Stacker, and Salvage Bench Yield Calculator.
   - 13×2 Catalyst families (Standard & Refined, including *Necrotic*), Flasks & Charms, Gems, Crafting Order Checklist, PoE1 Myths, and `0.1.0 → 1.0.1` Patch Timeline.
   - **86 interactive PoE2 tooltips** + searchable Tooltip Codex.

2. **Understanding Dropped Items & Crafting Bases (`crafting-bases.html`)**
   - **5-Step Drop Triage Wizard** (Equip / Craft / Price-Check & Sell / Salvage / Disenchant / Forgemaster's 3-to-1 / Vendor).
   - **Interactive `Alt`-Expanded Item Anatomy Explorer** (4 Patch `1.0.1` item presets).
   - **Interactive Item Level (`ilvl 1–84`) Breakpoint Explorer**.
   - **12-Slot Drop Cheat Sheet**, Beginner-to-Endgame Crafting Ladder, Active vs. Removed Omens filter, Top 10 Beginner Traps, and Loot Filter setup.
   - **85 interactive PoE2 tooltips** + searchable Tooltip Codex.

## Deployment (Cloudflare Workers Static Assets)

Live site: **https://poe2.webmikas.com**

Configured via `wrangler.jsonc` and `.assetsignore` for zero-build deployment on Cloudflare Workers Builds:

- **Build command:** *(leave empty)*
- **Deploy command:** `npx wrangler deploy`
- **Custom Domain:** `poe2.webmikas.com`

## Local Preview

Open `index.html` directly in any browser, or run any static file server from the repository root:

```bash
py -m http.server 8765
```
