/* ==========================================================================
   Path of Exile 2 — Complete Currency & Gold Guide Data (Patch 1.0.1)
   Verified against poe2db.tw, poe2wiki.net, poe2scout.com & official 0.1.0 -> 1.0.1 notes
   Zero ES modules / Zero fetch() — 100% file:// & http:// compatible
   ========================================================================== */

window.CURRENCY_TOOLTIPS = {
  /* ==================== 1. CORE & TIERED AFFIX ORBS (16) ==================== */
  "scroll-of-wisdom": {
    name: "Scroll of Wisdom",
    subtitle: "Stackable Currency — Identification (Tier 1)",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 40", "Targets: Unidentified Magic, Rare, or Unique Items"],
    explicits: [
      "Identifies 1 unidentified item on the spot (including Waystones, Jewels, Flasks, and Charms)."
    ],
    note: "In town, Ctrl + Left-Click The Hooded One (Campaign) or Doryani (Endgame/Hideout) to mass-identify your entire inventory for FREE — zero Scrolls needed!"
  },
  "free-mass-id": {
    name: "Free Instant Mass-Identification",
    subtitle: "Town NPC Shortcut — Zero Scrolls, Zero Gold",
    category: "mechanic",
    patch: "0.1.0 – 1.0.1",
    props: ["Hotkey: Ctrl + Left-Click", "NPCs: The Hooded One (Acts 1–6) · Doryani (Endgame/Hideout)"],
    explicits: [
      "Instantly identifies every unidentified item in your inventory for 0 Scrolls and 0 Gold."
    ],
    note: "Keep only a few Scrolls of Wisdom in maps if you want to peek at a promising drop mid-zone."
  },
  "orb-of-transmutation": {
    name: "Orb of Transmutation",
    subtitle: "Core Affix Currency — Standard / Greater / Perfect (Tier 1–4)",
    category: "currency",
    patch: "0.3.0 Tiered",
    props: ["Stack Size: 40", "Target: Normal (White) Uncorrupted Item", "Min Mod Lvl: Std 1 · Greater 44 · Perfect 70"],
    explicits: [
      "Upgrades a Normal (White) item to Magic (Blue) with 1 random modifier.",
      "Greater (Min Mod Lvl 44) and Perfect (Min Mod Lvl 70) cull weaker low-level modifier tiers from the roll pool."
    ],
    warnings: [
      "Cannot be 3-to-1 upgraded to Greater or Perfect at the Forgemaster's Bench — higher tiers drop natively or trade via Ange."
    ],
    note: "10× Transmutation Shards automatically combine into 1 standard Orb of Transmutation."
  },
  "orb-of-augmentation": {
    name: "Orb of Augmentation",
    subtitle: "Core Affix Currency — Standard / Greater / Perfect (Tier 1–4)",
    category: "currency",
    patch: "0.3.0 Tiered",
    props: ["Stack Size: 30", "Target: 1-Mod Magic (Blue) Item", "Min Mod Lvl: Std 1 · Greater 44 · Perfect 70"],
    explicits: [
      "Adds a 2nd random modifier to a 1-mod Magic item (reaching the Magic cap of 1 Prefix + 1 Suffix).",
      "Greater (44) and Perfect (70) enforce minimum modifier level floors without overriding the item's ilvl ceiling."
    ],
    note: "Always Augment a good 1-mod Magic item BEFORE using a Regal Orb or Lesser/Normal/Greater Essence!"
  },
  "greater-perfect-transmute-aug": {
    name: "Greater & Perfect Transmute / Augment",
    subtitle: "Tiered Magic Starter Orbs — Min Mod Lvl 44 / 70",
    category: "magic",
    patch: "0.3.0 – 1.0.1",
    props: ["Transmute Stack: 40 · Augment Stack: 30", "Greater Floor: Lvl 44 · Perfect Floor: Lvl 70"],
    explicits: [
      "Culls every modifier tier below Required Modifier Level 44 (Greater) or 70 (Perfect) when rolling a Magic item.",
      "Because PoE2 has NO Alteration Orbs, clean ilvl 81–82+ White/Blue bases + Perfect Transmute/Augment are the premier starter crafting loop."
    ],
    warnings: [
      "Min Mod Level is a FLOOR, never a ceiling boost — it cannot roll mods above your item's ilvl, and never guarantees T1."
    ]
  },
  "regal-orb": {
    name: "Regal Orb",
    subtitle: "Core Affix Currency — Standard / Greater / Perfect (Tier 1–4)",
    category: "currency",
    patch: "0.3.0 Tiered",
    props: ["Stack Size: 20", "Target: Magic Gear, Jewels, Waystones (NOT Flasks/Charms)", "Min Mod Lvl: Std 1 · Greater 35 · Perfect 50"],
    explicits: [
      "Upgrades a Magic (Blue) item to Rare (Yellow), keeping all existing modifiers and adding 1 new random modifier."
    ],
    note: "10× Regal Shards (from Disenchanting Rares) combine into 1 standard Regal Orb. Flasks and Charms can never be Rare."
  },
  "orb-of-alchemy": {
    name: "Orb of Alchemy",
    subtitle: "Core Affix Currency — Standard Tier ONLY (Tier 2)",
    category: "currency",
    patch: "0.3.1 Magic Support",
    props: ["Stack Size: 20", "Target: Normal (White) OR Magic (Blue) Gear, Jewels, Waystones", "Greater/Perfect Variants: DO NOT EXIST"],
    explicits: [
      "Upgrades a Normal OR Magic item straight to a 4-modifier Rare (Yellow) item."
    ],
    warnings: [
      "Patch 0.3.1 Trap: Clicking an Orb of Alchemy on a Magic item DISCARDS its existing Magic modifiers and rolls 4 completely fresh random mods! Use a Regal Orb or Essence to keep Magic mods."
    ],
    note: "Confirmed: NO Greater or Perfect Orb of Alchemy exists, and NO Alchemy Shards exist in live PoE2 1.0.1."
  },
  "exalted-orb": {
    name: "Exalted Orb",
    subtitle: "Tier 3 Everyday Trade Backbone — PoE2's '$1 Bill'",
    category: "rare",
    patch: "0.3.0 Tiered / 1.0.1",
    props: ["Stack Size: 20", "Target: Rare Item (<6 Mods Gear / <4 Jewels)", "Min Mod Lvl: Std 1 · Greater 35 · Perfect 50"],
    explicits: [
      "Adds 1 new random modifier to a Rare item with an open Prefix or Suffix slot.",
      "Standard Exalted Orbs drop commonly from Act 1 onward, making 1 Exalted Orb PoE2's universal small-trade unit (replacing PoE1's Chaos Orb!)."
    ],
    warnings: [
      "Beginner #1 Trap: Stop blind-slamming Exalts onto mediocre leveling gear! Your first 20–50 Exalts buy massive finished upgrades on '/' The Market."
    ],
    note: "Greater Exalted Orb (Tier 4, floor 35) and Perfect Exalted Orb (Tier 5, floor 50 — ~2+ Divines in Week 3 1.0.1) should be price-checked before clicking!"
  },
  "chaos-orb": {
    name: "Chaos Orb",
    subtitle: "Redesigned Surgical Reroll Orb — Tier 4 (~14–25 ≈ 1 Div)",
    category: "currency",
    patch: "0.3.0 Tiered / 1.0.1",
    props: ["Stack Size: 20", "Target: Rare Item with ≥1 Non-Fractured Mod", "Min Mod Lvl: Std 1 · Greater 35 · Perfect 50"],
    explicits: [
      "Removes 1 random non-fractured modifier and adds 1 new random modifier.",
      "Unlike PoE1 (where Chaos wipes the entire item), PoE2 Chaos Orbs are rare surgical crafting tools worth multiple Exalts each."
    ],
    warnings: [
      "Do not blind-gamble Chaos Orbs on low-ilvl gear — sell them early for Exalts, or pair with Fractured anchors and Ritual Omens (Whittling, Erasure) in endgame."
    ]
  },
  "greater-perfect-regal-exalt-chaos": {
    name: "Greater & Perfect Regal / Exalt / Chaos",
    subtitle: "Tiered Rare Crafting Orbs — Min Mod Lvl 35 / 50",
    category: "rare",
    patch: "0.3.0 – 1.0.1",
    props: ["Stack Size: 20 each", "Greater Floor: Lvl 35 · Perfect Floor: Lvl 50", "3-to-1 Bench Upgrade: NOT ALLOWED"],
    explicits: [
      "Removes all weak modifier tiers below Required Modifier Level 35 (Greater) or 50 (Perfect) when adding a modifier.",
      "Perfect Exalted Orbs and Perfect Chaos Orbs are Tier 5 luxury crafting currencies (~2+ Divines each in Week 3 of 1.0.1)."
    ],
    warnings: [
      "NEVER blind-click a Perfect Exalted or Perfect Chaos Orb as a beginner — liquidate via Ange's Currency Exchange to gear your entire character!"
    ]
  },
  "orb-of-annulment": {
    name: "Orb of Annulment",
    subtitle: "Precision Removal Currency — Tier 4 (~3–5 ≈ 1 Div)",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 20", "Target: Magic or Rare Item with ≥1 Non-Fractured Mod"],
    explicits: [
      "Removes 1 random non-fractured modifier from a Magic or Rare item.",
      "Pairs with Omen of Sinistral/Dextral Annulment (Prefix/Suffix only) and Omen of Light (strips ONLY Desecrated mods)."
    ],
    warnings: [
      "Rarity Quirk: Annulment NEVER downgrades item rarity — stripping the last mod leaves a 0-mod Rare or 0-mod Magic item (cannot take Transmutation Orbs!)."
    ]
  },
  "divine-orb": {
    name: "Divine Orb",
    subtitle: "Tier 5 Macro Trade Anchor — PoE2's '$100 Bill'",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 10", "Week 3 1.0.1 Snapshot: ~300–420 Exalts (Volatile!)", "Target: Magic, Rare, or Unique Item"],
    explicits: [
      "Randomises the numeric values of all explicit modifiers within their current tiers (never changes which mods or tiers exist).",
      "With Omen of the Blessed: rerolls Implicit modifiers ONLY. With Omen of Sanctification: multiplies Rare explicits 0.78×–1.22× and permanently locks (Sanctified)."
    ],
    warnings: [
      "THE FIRST DIVINE RULE: Never click your first Divine Orb on leveling gear! Sell 1 Divine on Ange's Exchange for ~300–420 Exalts and buy an entire Tier 15 starter gear set on '/' The Market!"
    ]
  },
  "orb-of-chance": {
    name: "Orb of Chance",
    subtitle: "Unique Gambling Orb — Tier 2",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 10", "Target: Normal (White) Uncorrupted Base with a World-Drop Unique"],
    explicits: [
      "Heavily weighted gamble: either upgrades a Normal (White) base into a world-drop Unique of that EXACT base type, OR completely destroys the item.",
      "Preserves Exceptional over-quality (21–30%) and extra Augment sockets when it hits!"
    ],
    warnings: [
      "Boss & League Uniques (e.g., Ingenuity, Darkness Enthroned) CANNOT be Chanced! Pair with Omen of Chance to prevent destruction on miss."
    ],
    note: "10× Chance Shards (from Disenchanting unwanted Uniques) combine into 1 Orb of Chance."
  },
  "fracturing-orb": {
    name: "Fracturing Orb",
    subtitle: "Tier 5 Endgame Crafting Anchor (~3.5–5+ Divines)",
    category: "fractured",
    patch: "1.0.0 Rule Update",
    props: ["Stack Size: 20", "Source: Cleansed Atlas Maps (Corrupted Nexuses)", "Requirement: ≥4 Ordinary Fracturable Mods"],
    fractured: "Locks 1 random ordinary explicit modifier permanently in gold",
    explicits: [
      "Permanently Fractures 1 random ordinary explicit modifier on a Rare item so Chaos, Annul, Divine, and Essences can never alter or remove it."
    ],
    warnings: [
      "Patch 1.0.0 Rule: Desecrated modifiers DO NOT count toward the 4-modifier minimum and cannot be fractured! Cannot target already-Fractured, Corrupted, Mirrored, Sanctified, or Unique items."
    ]
  },
  "hinekoras-lock": {
    name: "Hinekora's Lock",
    subtitle: "Tier 6 Mythic Jackpot (~540–630+ Divines — STOP!)",
    category: "sanctified",
    patch: "0.3.0 – 1.0.1",
    props: ["Stack Size: 10", "Min Drop Level: 46", "Target: Non-Corrupted / Non-Mirrored / Non-Sanctified Item"],
    explicits: [
      "Applies divine foresight to an item so hovering ANY currency orb (Vaal, Chaos, Exalt, Sanctification, etc.) previews the EXACT outcome before spending it.",
      "Applying ANY modification (even quality or a cheap orb) consumes and clears the foresight."
    ],
    warnings: [
      "DO NOT CLICK AS A NEW PLAYER! Account-defining Tier 6 jackpot — stash safely, verify live prices on Ange + poe2scout.com, and fund your dream builds for the whole league."
    ]
  },
  "mirror-of-kalandra": {
    name: "Mirror of Kalandra",
    subtitle: "Tier 6 Ultimate Mythic Jackpot (~3,000–3,400+ Divines)",
    category: "rare",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 10", "Min Drop Level: 35", "Mirror Shards in PoE2: DO NOT EXIST"],
    explicits: [
      "Creates an exact, permanently frozen (Mirrored) duplicate of a non-Unique, non-Corrupted, non-Sanctified, non-Mirrored item.",
      "Preserves Exceptional/Infused over-quality, Catalysts, Fractured mods, sockets, and Runes — the copy can never be modified again."
    ],
    warnings: [
      "Rarest item in PoE2! Confirmed: NO Mirror Shards exist in live PoE2 1.0.1 (Mirrors only drop whole). Never accidentally right-click it on personal gear!"
    ]
  },

  /* ==================== 2. SHARDS & QUALITY ORBS (10) ==================== */
  "four-live-shards": {
    name: "The ONLY 4 Live Shards in PoE2",
    subtitle: "10 Shards → 1 Full Orb (Auto-Combines)",
    category: "mechanic",
    patch: "1.0.1 Verified",
    props: ["Live Shards: Transmutation · Regal · Chance · Artificer's", "Stack Size: 10 each"],
    explicits: [
      "Collecting 10 matching Shards automatically fuses them into 1 full currency orb.",
      "Transmutation, Regal, and Chance Shards come from Disenchanting (Una, Zarka, Servi, Rog); Artificer's Shards come from the Salvage Bench."
    ],
    warnings: [
      "DOES NOT EXIST in live PoE2 1.0.1: Mirror Shard, Exalted Shard, Chaos Shard, Alchemy Shard, Annulment Shard ('Not in game' leftovers), and Divine/Ancient/Horizon/Engineer's Shards!"
    ]
  },
  "transmutation-shard": {
    name: "Transmutation Shard",
    subtitle: "Live Shard #1 of 4 (10 → 1 Orb of Transmutation)",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 10 → 1 Orb of Transmutation", "Source: Disenchant Magic (Blue) Items"],
    explicits: ["Disenchanting any Magic item at Una, Zarka, Servi, or Rog (Act 4 Kingsmarch) yields 1 Transmutation Shard."]
  },
  "regal-shard": {
    name: "Regal Shard",
    subtitle: "Live Shard #2 of 4 (10 → 1 Regal Orb)",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 10 → 1 Regal Orb", "Source: Disenchant Rare (Yellow) Items"],
    explicits: ["Disenchanting a Rare item yields 1 Regal Shard (3–5 mods) or 2 Regal Shards (6+ mods)."],
    note: "In Trade League, vendoring plain junk Rares for Gold beats 1–2 cheap Regal Shards; Disenchant Rares mainly in early SSF."
  },
  "chance-shard": {
    name: "Chance Shard",
    subtitle: "Live Shard #3 of 4 (10 → 1 Orb of Chance)",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 10 → 1 Orb of Chance", "Source: Disenchant Unwanted Unique Items"],
    explicits: ["Disenchanting an unwanted Unique yields 1 Chance Shard (or 2 on certain multi-line Uniques like Painter's Servant or Slivertongue)."],
    warnings: ["NEVER Salvage an unwanted Unique — Salvaging destroys it with no buyback and yields 0 Chance Shards!"]
  },
  "artificers-shard": {
    name: "Artificer's Shard",
    subtitle: "Live Shard #4 of 4 (10 → 1 Artificer's Orb)",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 10 → 1 Artificer's Orb", "Source: Salvage Bench on Socketed Gear"],
    explicits: ["Salvaging any gear with Augment Sockets (including Corrupted gear!) yields 1 Artificer's Shard per socket."],
    note: "After every level-up, search town vendors for 'socket', buy cheap items with Gold, and Salvage them into tradeable Artificer's Shards!"
  },
  "blacksmiths-whetstone": {
    name: "Blacksmith's Whetstone",
    subtitle: "Standard Quality Orb — Martial Weapons (Tier 1)",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 20", "Targets: Martial Weapons (incl. 2H Druid Talismans & Traps)", "Std Cap: 20% (40% Serle's Grit)"],
    explicits: ["Each 1% Quality grants +1% MORE local Physical Damage (multiplicative after flat & % Phys mods!)."],
    warnings: ["Zero effect on pure Elemental/Chaos weapons (e.g., Crackling Quarterstaff, Cultist Bow) unless flat Physical Damage rolls on them!"]
  },
  "armourers-scrap": {
    name: "Armourer's Scrap",
    subtitle: "Standard Quality Orb — Armour & Focuses (Tier 1)",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 20", "Targets: Body, Helm, Gloves, Boots, Shields, Bucklers, Targes, FOCUSES", "Std Cap: 20%"],
    explicits: ["Each 1% Quality grants +1% MORE local Defences (Armour, Evasion, Energy Shield, Runic Ward)."],
    warnings: ["Focuses take Armourer's Scrap, NOT Arcanist's Etcher! Never scales Block Chance or Spirit."]
  },
  "arcanists-etcher": {
    name: "Arcanist's Etcher",
    subtitle: "Standard Quality Orb — Wands, Staves & Sceptres (Tier 1)",
    category: "currency",
    patch: "0.2.0 Spirit Fix",
    props: ["Stack Size: 20", "Targets: Wands, Staves, Sceptres ONLY", "Std Cap: 20%"],
    explicits: ["Each 1% Quality grants +1% Quality to the caster weapon's inherent granted skill."],
    warnings: ["NEVER scales Sceptre Spirit (fixed in Patch 0.2.0) and does NOT work on Focuses!"]
  },
  "glassblowers-bauble": {
    name: "Glassblower's Bauble",
    subtitle: "Standard Quality Orb — Life & Mana Flasks ONLY (Tier 1)",
    category: "currency",
    patch: "0.1.1+ Salvage",
    props: ["Stack Size: 20", "Targets: Life & Mana Flasks ONLY", "Std Cap: 20% (23% Vaal)"],
    explicits: ["Each 1% Quality grants +1% MORE Life or Mana recovery on Flasks."],
    warnings: ["CANNOT be applied to Charms! Charms only gain Quality from drops or Vaal Orbs — even though salvaging Quality Charms returns Baubles!"]
  },
  "gemcutters-prism": {
    name: "Gemcutter's Prism (GCP)",
    subtitle: "Skill Gem Quality Orb — +5% per Prism (Tier 2)",
    category: "gem",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 20", "Yield: +5% Quality per GCP (Only 4 GCPs = 20%!)", "Targets: Active Skill, Spirit, & Meta Gems"],
    explicits: [
      "Adds +5% Quality to a Skill, Persistent Buff/Spirit, or Meta Gem up to 20% (tailored bonus per skill).",
      "Quality persists permanently when upgrading gem level via Uncut Skill Gems!"
    ],
    warnings: ["Support Gems and Lineage Supports have NO quality and cannot accept GCPs. Gems cannot be Salvaged."]
  },

  /* ==================== 3. JEWELLER'S & EQUIPMENT SOCKETS (5) ==================== */
  "lesser-jewellers-orb": {
    name: "Lesser Jeweller's Orb",
    subtitle: "Skill Gem Sockets — Sets to 3 Sockets (Tier 1)",
    category: "gem",
    patch: "0.2.0 / 0.5.0",
    props: ["Stack Size: 20", "Min Drop Level: 25", "Result: 3 Support Sockets (4-Link Equivalent)"],
    explicits: [
      "Sets an uncorrupted Skill Gem (or Item-Granted Skill, 0.5.0+) with <3 sockets to 3 Support Sockets.",
      "Sockets persist when upgrading the gem's level with Uncut Skill Gems!"
    ],
    warnings: ["Cannot be 3-to-1 upgraded into Greater Jeweller's Orbs at the Forgemaster's Bench."]
  },
  "greater-jewellers-orb": {
    name: "Greater Jeweller's Orb",
    subtitle: "Skill Gem Sockets — Sets to 4 Sockets (Tier 4)",
    category: "gem",
    patch: "0.2.0 / 0.5.0",
    props: ["Stack Size: 20", "Min Drop Level: 45", "Result: 4 Support Sockets (5-Link Equivalent)"],
    explicits: [
      "Directly sets any <4-socket Skill Gem (even a fresh 2-socket gem!) or Item-Granted Skill to 4 Support Sockets."
    ],
    note: "Spend on your locked-in endgame main skill; sell extras on Ange if your other skills don't need 4 supports yet."
  },
  "perfect-jewellers-orb": {
    name: "Perfect Jeweller's Orb",
    subtitle: "Skill Gem Sockets — Direct Jump 2 → 5 Sockets! (Tier 5)",
    category: "gem",
    patch: "0.2.0 Skip / 0.5.0",
    props: ["Stack Size: 20", "Min Drop Level: 65", "Result: 5 Support Sockets (Max / 6-Link Equivalent)"],
    explicits: [
      "YES — skips directly from 2 → 5 Support Sockets in ONE click (no Lesser or Greater orb needed first!).",
      "Works on uncorrupted Skill Gems AND Item-Granted Skills (0.5.0+)."
    ],
    warnings: ["High-value Tier 5 drop! Only use on your permanent endgame main skill, or sell on Ange's Currency Exchange to gear your whole build first."]
  },
  "artificers-orb": {
    name: "Artificer's Orb",
    subtitle: "Equipment Augment Sockets (Tier 1)",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 20", "Max Std Sockets: 2 (2H / Body) · 1 (1H / Wand / Non-Body)", "10 Artificer's Shards = 1 Orb"],
    explicits: [
      "Adds 1 Augment Socket (for Runes, Soul Cores, or Azmeri Idols) to Martial Weapons, Wands, Staves, and Armour (incl. Focuses).",
      "Does not consume the orb if the item is already at its standard socket cap."
    ],
    note: "Verify hover compatibility on specific Sceptre bases in-game. Not usable on Quivers, Rings, Amulets, or standard Belts."
  },
  "orb-of-extraction": {
    name: "Orb of Extraction",
    subtitle: "Augment Recovery Tool — Destroys Gear! (Tier 2)",
    category: "warning",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 10", "Target: Gear with Non–Socket-Bound Augments"],
    explicits: [
      "Permanently DESTROYS the equipment item to recover all non–Socket-Bound Runes, Soul Cores, or Azmeri Idols inside it."
    ],
    warnings: [
      "Socket-Bound Augments (forged via Aldur's Legacy, e.g., Legacy of Serle's Grit) can NEVER be recovered by Orb of Extraction!"
    ]
  },

  /* ==================== 4. VAAL & ATZIRI'S TEMPLE CURRENCIES (9) ==================== */
  "vaal-orb": {
    name: "Vaal Orb",
    subtitle: "Corruption Finisher — Permanently Locks Item (Tier 2)",
    category: "corrupted",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 20", "Targets: Gear, Uniques, Skill Gems, Waystones, Jewels, Flasks & Charms"],
    explicits: [
      "Permanently Corrupts an item and rolls an unpredictable outcome: +1 Socket (Martial/Armour), ±10% Q clamped 0–23% (Caster/Flasks/Charms), 0.78×–1.22× Unique rolls, ±1 Lvl/Socket/23% Q on Gems, or T15 → T16 Waystones."
    ],
    corrupted: "Corrupted — Blocks all future crafting orbs & Mirroring",
    warnings: [
      "ONLY Vaal items you can afford to brick! Good news: Corrupted Skill Gems CAN still be leveled with Uncut Gems, and Corrupted gear can still accept non–Socket-Bound Runes & be Salvaged!"
    ],
    note: "The ONLY currency that can add Quality to Charms! Note: Omen of Corruption was drop-disabled in Patch 0.5.0."
  },
  "vaal-blacksmiths-infuser": {
    name: "Vaal Blacksmith's Infuser",
    subtitle: "Atziri's Temple Over-Quality — Martial Weapons (Tier 5)",
    category: "corrupted",
    patch: "0.5.0 Split / 1.0.0 50% Cap",
    props: ["Stack Size: 10", "Target: Martial Weapons at ≥Max Quality (20% or 40% Serle's Grit)", "Bonus: Up to +10% Above Max"],
    explicits: [
      "Pushes maxed Martial Weapons from 20% → 30% Quality (or 40% → 50% on Serle's Grit maces under 1.0.0's 50% cap) with escalating chance to stamp Corrupted."
    ],
    warnings: ["Non-bricking risk: Failure only stamps Corrupted (never rerolls mods or destroys the weapon). Infuse blank/cheap bases BEFORE affix crafting, or sell on Ange!"]
  },
  "vaal-armourers-infuser": {
    name: "Vaal Armourer's Infuser",
    subtitle: "Atziri's Temple Over-Quality — Armour & Focuses (Tier 5)",
    category: "corrupted",
    patch: "0.5.0 Split",
    props: ["Stack Size: 10", "Target: Armour, Shields, Bucklers, Targes, FOCUSES at ≥20% Q", "Bonus: 20% → 30%"],
    explicits: [
      "Pushes maxed Armour and defensive off-hands (including Focuses) up to +10% above max quality with escalating Corruption chance."
    ],
    note: "Apply BEFORE expensive affix crafting — or sell on Ange's Currency Exchange as a beginner."
  },
  "vaal-arcanists-infuser": {
    name: "Vaal Arcanist's Infuser",
    subtitle: "Atziri's Temple Over-Quality — Wands, Staves & Sceptres (Tier 5)",
    category: "corrupted",
    patch: "0.5.0 Split",
    props: ["Stack Size: 10", "Target: Wands, Staves, Sceptres at ≥20% Q", "Bonus: 20% → 30%"],
    explicits: [
      "Pushes maxed caster weapons from 20% → 30% Quality, scaling the weapon's inherent granted skill, with escalating Corruption chance."
    ],
    warnings: ["Does NOT scale Sceptre Spirit and does NOT work on Focuses."]
  },
  "vaal-catalysing-infuser": {
    name: "Vaal Catalysing Infuser",
    subtitle: "Atziri's Temple Over-Quality — Rings & Amulets (Tier 5)",
    category: "corrupted",
    patch: "0.5.0 Split / 1.0.0",
    props: ["Stack Size: 10", "Target: Max-Catalyzed Rings & Amulets (20% / 40% / 45%)", "Bonus: +10% Catalyst Q"],
    explicits: [
      "Pushes Catalyzed Rings and Amulets up to +10% above max Catalyst quality with escalating Corruption risk.",
      "Endgame key for hitting 34%+ Sibilant/Necrotic breakpoints (+3 → +4 Skill Amulets) or 50%+ rings."
    ],
    note: "No Vaal Infuser exists for Flasks or Skill Gems."
  },
  "crystallised-corruption": {
    name: "Crystallised Corruption",
    subtitle: "Atziri's Temple Gem Double-Corruption (Tier 5)",
    category: "corrupted",
    patch: "0.4.0 / 0.5.0 Core",
    props: ["Stack Size: 10", "Target: Already-Corrupted Skill Gem", "Outcome: 50% Survive Twice-Corrupted vs. 50% DESTROY"],
    explicits: [
      "Double-corrupts a Corrupted Skill Gem, eliminating BOTH 'No Change' and any outcome bucket previously hit on the gem."
    ],
    corrupted: "Twice-Corrupted — Prime path to Level 21 / 23% Quality!",
    note: "Pro Trick: Start from an already-23%-Quality corrupted gem so the Quality bucket is eliminated, dramatically boosting odds for +1 Gem Level!"
  },
  "architects-orb": {
    name: "Architect's Orb",
    subtitle: "Atziri's Temple Gear & Jewel Double-Corruption (Tier 5)",
    category: "corrupted",
    patch: "0.4.0 – 1.0.1",
    props: ["Stack Size: 10", "Source: Atziri's Temple (Locus of Corruption)", "Target: Already-Corrupted Gear or Jewels"],
    explicits: [
      "Exact poe2db.tw wording: 'Modifies a Corrupted Equipment or Jewel item unpredictably, or destroys it.'",
      "50/50 gamble between completely DESTROYING ('poofing') the item vs. surviving as Twice-Corrupted (cannot be applied a 3rd time)."
    ],
    warnings: ["Ultra-endgame min-max gamble — beginners should ALWAYS sell Architect's Orbs on Ange's Currency Exchange! Verify exact secondary outcome bounds in-game."]
  },
  "vaal-cultivation-orb": {
    name: "Vaal Cultivation Orb",
    subtitle: "Atziri's Temple Unique Transformer (Tier 5)",
    category: "corrupted",
    patch: "Atziri's Temple / 1.0.1",
    props: ["Stack Size: 10", "Target: Corrupted Vaal Uniques OR Any Other Unique"],
    explicits: [
      "On a Corrupted Vaal Unique: replaces up to 2 modifiers with exclusive Cultivated modifiers.",
      "On any other Unique: transforms it into a random Corrupted Unique of the same Item Class."
    ],
    warnings: ["High-variance endgame Unique gamble — beginners should sell on Ange's Currency Exchange unless targeting specific Cultivated Vaal Uniques."]
  },
  "vaal-siphoner": {
    name: "Vaal Siphoner",
    subtitle: "Atziri's Temple Corrupted Jewellery Finisher (Tier 5)",
    category: "corrupted",
    patch: "Atziri's Temple / 1.0.1",
    props: ["Stack Size: 10", "Target: Corrupted Rare Rings & Amulets", "Mechanic: 'Bathing in Blood' Kill Threshold"],
    explicits: [
      "Applies a 'Bathing in Blood' kill threshold to a Corrupted Rare Ring or Amulet.",
      "Once satisfied, downgrades 1 random explicit modifier by a tier while boosting and randomizing remaining explicits up to 110% of max tier value!"
    ],
    note: "Specialized endgame jewellery finisher — beginners should sell on Ange's Currency Exchange."
  },

  /* ==================== 5. ESSENCES & ALLOYS (13) ==================== */
  "upgrade-essences": {
    name: "Lesser / Normal / Greater Essences",
    subtitle: "Targeted Magic → Rare Upgrade Orbs (Tier 1–2)",
    category: "currency",
    patch: "0.3.0 Rework / 0.5.0 Cap",
    props: ["Target: MAGIC (Blue) Items ONLY!", "Cap: Shares 1-Crafted-Modifier Slot"],
    explicits: [
      "Upgrades a Magic item to Rare (like a targeted Regal Orb), injecting 1 guaranteed slot-specific Crafted Modifier."
    ],
    warnings: [
      "NEVER click on a 1-mod Magic item — always use an Orb of Augmentation first so you enter Rare with 2 good Magic mods + 1 guaranteed Essence mod!",
      "3-to-1 Warning: Check Forgemaster's Bench preview before recycling Essences (historic 3× Greater downgrade trap) — sell unwanted stacks on Ange instead!"
    ]
  },
  "perfect-essences": {
    name: "Perfect Essences",
    subtitle: "Elite Rare Mod-Swap Essences (Tier 4–5)",
    category: "rare",
    patch: "0.3.0 / 0.5.0 Cap",
    props: ["Target: RARE (Yellow) Items ONLY", "Cap: Shares 1-Crafted-Modifier Slot"],
    explicits: [
      "Removes 1 random modifier from a Rare item and injects an elite guaranteed Crafted Modifier.",
      "Pair with Omen of Sinistral or Dextral Crystallisation so it only strips a Prefix or Suffix you don't need."
    ]
  },
  "essence-of-hysteria": {
    name: "Essence of Hysteria",
    subtitle: "Corrupted Essence — Rare Mod-Swap (Tier 5)",
    category: "corrupted",
    patch: "0.3.0 – 1.0.1",
    props: ["Source: Vaal Orb on Imprisoned Essence Monster", "Target: Rare Gear (Slot-Specific)"],
    explicits: ["Removes 1 random mod on a Rare and injects build-defining exclusive mods (e.g., +1 to Level of all Minion Skills on Helmets)."]
  },
  "essence-of-horror": {
    name: "Essence of Horror",
    subtitle: "Corrupted Essence — 60% Socketed Augment Effect (Tier 5)",
    category: "corrupted",
    patch: "1.0.1 Verified (60%)",
    props: ["Source: Vaal Orb on Imprisoned Essence Monster", "Target: Rare Gloves / Boots (Slot-Specific)"],
    explicits: [
      "Removes 1 random mod and grants '60% increased effect of Socketed Augment Items' (massive multiplier for Runes and Soul Cores!)."
    ],
    warnings: ["Patch 1.0.1 Correction: Value is 60% increased effect (nerfed from its earlier 100% value on outdated guides)."]
  },
  "essence-of-delirium": {
    name: "Essence of Delirium",
    subtitle: "Corrupted Essence — Notable Passive on Body Armour (Tier 5)",
    category: "corrupted",
    patch: "0.3.0 – 1.0.1",
    props: ["Source: Corrupted Essence Monster", "Target: Rare Body Armour"],
    explicits: ["Removes 1 random mod and grants a random Notable Passive from the Passive Skill Tree directly on your Body Armour."]
  },
  "essence-of-insanity": {
    name: "Essence of Insanity",
    subtitle: "Corrupted Essence — Dual Corruption Enchant Belts (Tier 5)",
    category: "corrupted",
    patch: "0.3.0 – 1.0.1",
    props: ["Source: Corrupted Essence Monster", "Target: Rare Belts"],
    explicits: ["Removes 1 random mod on a Rare Belt and grants a Crafted Modifier causing the Belt to receive TWO Enchantments upon Corruption."]
  },
  "essence-of-the-abyss": {
    name: "Essence of the Abyss",
    subtitle: "Corrupted Essence — Abyssal Exclusive Mods (Tier 5)",
    category: "corrupted",
    patch: "0.3.0 – 1.0.1",
    props: ["Source: Abyss / Corrupted Essence", "Target: Rare Equipment"],
    explicits: ["Removes 1 random mod and injects high-tier Abyssal exclusive effects such as Mark of the Abyssal Lord."]
  },
  "essence-of-the-breach": {
    name: "Essence of the Breach",
    subtitle: "Corrupted Essence — Fractured +20% Max Quality (Tier 5)",
    category: "fractured",
    patch: "1.0.0 Fractured Upgrade",
    props: ["Target: Rare Rings & Amulets ONLY (Never Uniques)", "Patch 1.0.0: Applies as FRACTURED Crafted Mod!"],
    fractured: "Jewellery: +20% to Maximum Quality (Pushes 20% → 40%, Breach Rings → 60%+!)",
    explicits: ["Removes 1 random mod on a Rare Ring or Amulet and adds a permanently Fractured +20% Maximum Quality prefix."],
    note: "Verify in-game whether fractured Essence of the Breach consumes the 1-Crafted-Mod slot or bypasses 1.0.0's 50% standard cap on Breach Rings."
  },
  "bloodbound-essence": {
    name: "Bloodbound Essence",
    subtitle: "Patch 1.0.1 Conquerors Sanguar Essence — Martial Weapons (Tier 5)",
    category: "corrupted",
    patch: "1.0.1 Added",
    props: ["Source: Sanguar Essence Packs / Lattices of Blood", "Target: Rare Martial Weapons (incl. Talismans & Traps)"],
    explicits: ["Removes 1 random mod and grants: Critical Hits with this weapon inflict Corrupted Blood on Hit (DoT scaling off hit damage)."],
    note: "Shares the 1-Crafted-Modifier cap; works with Omen of Sinistral/Dextral Crystallisation."
  },
  "essence-of-the-sanguar": {
    name: "Essence of the Sanguar",
    subtitle: "Patch 1.0.1 Conquerors Sanguar Essence — Caster Weapons (Tier 5)",
    category: "corrupted",
    patch: "1.0.1 Added",
    props: ["Source: Sanguar Essence Packs / Lattices of Blood", "Target: Rare Staves & Wands"],
    explicits: ["Removes 1 random mod and grants: Empowered Spells inflict Corrupted Blood on Hit."]
  },
  "alloys-overview": {
    name: "Alloys (Runic / Aldur Alloys — 13 Total)",
    subtitle: "Kalguuran Rare Mod-Swap Currencies (Tier 4–5)",
    category: "currency",
    patch: "0.5.0 Added / 1.0.0c Tablets",
    props: ["Count: 13 Alloys (Runic → The Runefather's)", "Target: Rare Items ONLY", "Cap: Shares 1-Crafted-Mod Slot w/ Essences"],
    explicits: [
      "Think of Alloys as 'Expedition Perfect Essences': removes 1 random mod on a Rare item and injects a guaranteed Kalguuran Crafted Modifier.",
      "Farmed from Remnant encounters (after Farrow's Act 2 quest) and Expedition Tablet maps (1.0.0c+)."
    ],
    note: "Patch 1.0.0 confirmed Omen of Sinistral & Dextral Crystallisation work with ALL Alloys!"
  },
  "runic-adaptive-alloy": {
    name: "Runic & Adaptive Alloys",
    subtitle: "Early-to-Mid Tier Expedition Alloys (Drop Lvl 13–23+)",
    category: "currency",
    patch: "0.5.0 – 1.0.1",
    props: ["Tiers: Scrap/Chipped/Impure Verisium Band", "Target: Rare Gear"],
    explicits: [
      "Runic Alloy: Runic Ward jewellery scaling (+37–49 max Ward Rings, 6–10% Amulets, 15–20% Ward Regen Belts).",
      "Adaptive Alloy: Conditional combat mods (Extra Fire / Attack Speed while missing Runic Ward; Puppet Master stacks on Sceptres)."
    ]
  },
  "celestial-runefather-alloy": {
    name: "Celestial, Runebinder's & Runefather's Alloys",
    subtitle: "Endgame & Mythic Chase Alloys (Drop Lvl 65–70+)",
    category: "unique",
    patch: "1.0.0 Updated",
    props: ["Tiers: Endgame & Mythic Verisium Band", "Target: Rare Endgame Weapons & Gear"],
    explicits: [
      "Celestial Alloy: +1 to Level of all Spell Skills + Mana on Wands/Staves; Patch 1.0.0 updated Martial Weapons to increased Critical Hit Chance (replacing Attack Speed).",
      "The Runebinder's Alloy: Caster/Druid Nature's Archon & Plant Overgrowing mods.",
      "The Runefather's Alloy: Ultra-rare Martial exclusives (Mace Glory retention, Quarterstaff extra hits, Spear range)."
    ],
    warnings: ["Always price-check endgame Alloys on Ange's Exchange before clicking!"]
  },

  /* ==================== 6. CATALYSTS & LIQUID EMOTIONS (8) ==================== */
  "standard-catalysts": {
    name: "Standard Catalysts (13 Families)",
    subtitle: "Tag-Specific Quality for Rings & Amulets ONLY (Tier 2–4)",
    category: "currency",
    patch: "0.5.0 Genesis Tree / 0.5.2",
    props: ["Targets: Rings & Amulets ONLY (NEVER Belts!)", "Std Cap: 20% (+1% increased matching mod per 1%, floored)", "Source: Genesis Tree EXCLUSIVELY"],
    explicits: [
      "13 Families: Flesh (Life), Neural (Mana), Carapace (Defences), Uul-Netol's (Phys), Xoph's (Fire), Tul's (Cold), Esh's (Lightning), Chayula's (Chaos), Reaver (Attack), Sibilant (Caster), Skittering (Speed), Adaptive (Attribute), and Necrotic (Minion, 0.5.2)."
    ],
    note: "3 identical Standard Catalysts reroll into 1 random Catalyst at the Forgemaster's Bench. Salvaging Catalyzed Rings/Amulets returns a portion of Catalysts (0.5.0+)."
  },
  "refined-catalysts": {
    name: "Refined Catalysts (13 Families)",
    subtitle: "Tag-Specific Quality for Jewels & Time-Lost Jewels (Tier 2–4)",
    category: "rare",
    patch: "0.5.0 / 0.5.4b Time-Lost",
    props: ["Targets: Basic Jewels & Time-Lost Jewels", "Std Cap: 20%", "Source: Genesis Tree EXCLUSIVELY"],
    explicits: [
      "Mirrors all 13 Standard Catalyst families (including 0.5.2 Refined Necrotic Catalyst for Minions) specifically to scale matching tags on Jewels."
    ],
    warnings: ["Jewels cannot be Salvaged. Check live Forgemaster's Bench preview before assuming 3-to-1 rerolling works on Refined Catalysts."]
  },
  "necrotic-catalyst": {
    name: "Necrotic & Refined Necrotic Catalyst",
    subtitle: "13th Catalyst Family — Minion Tag (Patch 0.5.2+)",
    category: "currency",
    patch: "0.5.2 Added",
    props: ["Tag Scaled: Minion Modifiers", "Source: Genesis Tree (e.g., Lavish Wombgift)"],
    explicits: [
      "Adds Minion Quality to Rings/Amulets (Standard) or Jewels/Time-Lost Jewels (Refined).",
      "Key breakpoint: Reaching ≥34% Necrotic Quality on a +3 Minion Skills Amulet pushes it to +4 Minion Skills!"
    ]
  },
  "liquid-emotions-ladder": {
    name: "Liquid Emotions (10-Step Standard Ladder)",
    subtitle: "Delirium Currencies (fka Distilled Emotions — Tier 1–4)",
    category: "currency",
    patch: "0.3.0 Renamed / 0.4.0",
    props: ["Ladder: Diluted Ire (1) → Concentrated Isolation (10)", "3-to-1 Upgrade: 3^9 = 19,683 Ire = 1 Isolation!"],
    explicits: [
      "Amulet Instilling: Combine 3 Emotions at The Withered Willow / Decanter of Madness to anoint a Notable Passive onto an Amulet.",
      "Basic Jewel Crafting: Click 1 Emotion onto a Rare Basic Jewel to swap 1 mod for a Crafted Modifier (shares 1-Crafted-Mod cap)."
    ],
    warnings: [
      "WAYSTONE INSTILLING WAS REMOVED IN PATCH 0.4.0! Delirium mapping uses Precursor Tablets — never waste Liquid Emotions on Waystones."
    ]
  },
  "potent-liquid-emotions": {
    name: "Potent Liquid Emotions (3 Boss Drops)",
    subtitle: "Melancholy (Humanoid) · Ferocity (Beast) · Contempt (Construct)",
    category: "unique",
    patch: "0.5.0 Added",
    props: ["Source: Unique Bosses Inside Delirium Fog (NOT 3× Isolation!)", "Basic Jewel Craft Req: Inside a 50% Delirious Area"],
    explicits: [
      "Drops from specific boss types in Delirium: Melancholy (Humanoid), Ferocity (Beast), and Contempt (Construct).",
      "Unlocks secret off-tree Amulet Anoints at The Withered Willow (Paragon, Zarokh's Gift) and elite Rare Basic Jewel crafts."
    ],
    warnings: ["Per poe2db.tw, applying a Potent Liquid Emotion to a Rare Basic Jewel requires you to be inside a 50% Delirious area!"]
  },
  "potent-liquid-contempt": {
    name: "Potent Liquid Contempt",
    subtitle: "Construct Delirium Boss Drop — +1 Affix Limit on Jewels!",
    category: "unique",
    patch: "0.5.0 Added",
    props: ["Source: Construct Unique Bosses in Delirium", "Jewel Craft Req: 50% Delirious Area"],
    explicits: [
      "On a Rare Basic Jewel (inside 50% Delirious area): can inject '+1 to Prefix or Suffix Limit'!",
      "Amulet Anoint ingredient for Zarokh's Gift (Melancholy + Ferocity + Contempt)."
    ]
  },
  "paragon-anoint": {
    name: "Paragon & Zarokh's Gift (Hidden Anoints)",
    subtitle: "Secret Potent Liquid Amulet Instillments",
    category: "mechanic",
    patch: "0.5.0 – 1.0.1",
    props: ["Station: The Withered Willow / Decanter of Madness"],
    explicits: [
      "Paragon (+5% Quality of all Skills, +5 All Attributes): Potent Liquid Ferocity + Concentrated Liquid Isolation + Liquid Despair.",
      "Zarokh's Gift (Extra Jewel Socket / hidden notable): Potent Liquid Melancholy + Potent Liquid Ferocity + Potent Liquid Contempt."
    ]
  },
  "ancient-liquid-emotions": {
    name: "Ancient Liquid Emotions (13 Time-Lost Variants)",
    subtitle: "Rare Time-Lost Jewel Crafting Exclusive (Patch 0.5.0+)",
    category: "sanctified",
    patch: "0.5.0 Added",
    props: ["Count: 13 Mirrored Variants (Ancient Diluted Ire → Ancient Potent Contempt)", "Target: Rare Time-Lost Jewels ONLY"],
    explicits: [
      "Unlocked via Atlas Passives; exclusively crafts Rare Time-Lost Jewels (e.g., Ancient Potent Melancholy upgrades radius to Large/Very Large; Ancient Potent Contempt adds an extra affix slot as a fractured crafted mod)."
    ],
    warnings: ["CANNOT be used for standard Amulet Instilling! Check Forgemaster's Bench preview before assuming 3-to-1 applies."]
  },

  /* ==================== 7. ACTIVE & REMOVED OMENS (16) ==================== */
  "omen-of-whittling": {
    name: "Omen of Whittling",
    subtitle: "Active Ritual Crafting Omen — Tier 5",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Keep Active in Inventory (Red Border)", "Paired With: Chaos Orb"],
    explicits: ["Forces your next Chaos Orb to remove the LOWEST-LEVEL-REQUIREMENT non-fractured modifier before adding a new random mod."],
    warnings: ["Whittling checks the mod's required ilvl on poe2db.tw — NOT its visual T1/T4 badge! Always check exact mod levels before clicking!"]
  },
  "omen-sinistral-dextral-erasure": {
    name: "Omen of Sinistral / Dextral Erasure",
    subtitle: "Active Ritual Crafting Omens — Prefix / Suffix Chaos (Tier 5)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Sinistral = Prefix ONLY · Dextral = Suffix ONLY", "Paired With: Chaos Orb"],
    explicits: ["Forces your next Chaos Orb to remove only a Prefix (Sinistral) or only a Suffix (Dextral), then add a random modifier."]
  },
  "omen-sinistral-dextral-annulment": {
    name: "Omen of Sinistral / Dextral Annulment",
    subtitle: "Active Ritual Crafting Omens — Prefix / Suffix Annul (Tier 5)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Sinistral = Prefix ONLY · Dextral = Suffix ONLY", "Paired With: Orb of Annulment"],
    explicits: ["Forces your next Orb of Annulment to remove only a Prefix (Sinistral) or only a Suffix (Dextral)."]
  },
  "omen-sinistral-dextral-exaltation": {
    name: "Omen of Sinistral / Dextral Exaltation",
    subtitle: "Active Ritual Crafting Omens — Prefix / Suffix Exalt (Tier 4–5)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Sinistral = Prefix ONLY · Dextral = Suffix ONLY", "Paired With: Std / Greater / Perfect Exalted Orb"],
    explicits: ["Forces your next Exalted Orb to add only a Prefix (Sinistral) or only a Suffix (Dextral). Also exists as Omen of Greater Exaltation (+2 mods), Coronation (Regal), and Alchemy (max P/S)."]
  },
  "omen-catalysing-exaltation": {
    name: "Omen of Catalysing Exaltation",
    subtitle: "Active Ritual Crafting Omen — Consumes Catalysts (Tier 5)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Paired With: Exalted Orb on Catalyzed Ring / Amulet"],
    explicits: ["Your next Exalted Orb CONSUMES all Catalyst quality on a Ring or Amulet to heavily weight rolling a modifier matching that Catalyst's tag."],
    note: "Remember to re-apply Catalysts afterward to hit your endgame breakpoints!"
  },
  "omen-crystallisation": {
    name: "Omen of Sinistral / Dextral Crystallisation",
    subtitle: "Active Ritual Omen — Essences & Alloys (Tier 5)",
    category: "currency",
    patch: "1.0.0 Alloy Support",
    props: ["Sinistral = Prefix · Dextral = Suffix", "Paired With: Perfect/Corrupted Essences & Alloys"],
    explicits: ["Forces your next Alloy, Perfect Essence, or Corrupted Essence to remove only a Prefix (Sinistral) or only a Suffix (Dextral) when injecting its Crafted Modifier."]
  },
  "omen-of-light": {
    name: "Omen of Light",
    subtitle: "Active Abyss Crafting Omen — Clean Desecration Undo (Tier 5)",
    category: "sanctified",
    patch: "Active 1.0.1",
    props: ["Paired With: Orb of Annulment", "Source: Abyss / Ritual"],
    explicits: ["Forces your next Orb of Annulment to remove ONLY Desecrated modifiers — letting you safely undo a bad Well of Souls unveil without risking your other 5 mods!"]
  },
  "omen-of-the-blessed": {
    name: "Omen of the Blessed",
    subtitle: "Active Ritual Omen — PoE2's Blessed Orb Replacement (Tier 4)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Paired With: Divine Orb"],
    explicits: ["Forces your next Divine Orb to reroll ONLY the item's Implicit modifiers while leaving Explicit rolls completely untouched."]
  },
  "omen-of-sanctification": {
    name: "Omen of Sanctification",
    subtitle: "Active Ritual Finisher — 0.78×–1.22× + Permanent Lock (Tier 5)",
    category: "sanctified",
    patch: "Active 1.0.1",
    props: ["Paired With: Divine Orb on a Rare Item"],
    explicits: ["Causes your next Divine Orb to Sanctify a Rare item, multiplying all explicit rolls by 0.78×–1.22× (can surpass T1 caps!)."],
    sanctified: "Sanctified — Permanently locks the item from ALL further modification",
    warnings: ["Finish Quality, Catalysts, Sockets, Runes, and Amulet Instillment BEFORE Sanctifying!"]
  },
  "omen-of-amelioration": {
    name: "Omen of Amelioration",
    subtitle: "Active Survival Omen — 75% Death XP Shield (Tier 4)",
    category: "mechanic",
    patch: "Active 1.0.1",
    props: ["Keep Active in Inventory (Red Border)", "Effect: Prevents 75% of XP Loss on Death"],
    explicits: ["Consumed upon death to prevent 75% of your Experience loss — mandatory quality-of-life at Level 90+!"],
    warnings: [
      "1-COMBAT-OMEN-PER-INSTANCE TRAP: Never keep Omen of Resurgence (or Refreshment) active alongside Amelioration! If Resurgence procs on Low Life, your map's 1-combat-Omen slot is spent and BLOCKS Amelioration if you die later in that map!"
    ]
  },
  "omen-of-resurgence": {
    name: "Omen of Resurgence & Refreshment",
    subtitle: "Active Survival Omens — Low-Life Full Recovery (Tier 4)",
    category: "mechanic",
    patch: "Active 1.0.1",
    props: ["Trigger: Reaching Low Life", "Limit: 1 Combat/Survival Omen per Zone/Instance"],
    explicits: [
      "Omen of Resurgence: Instantly recovers full Life, Mana, and Energy Shield upon hitting Low Life.",
      "Omen of Refreshment: Instantly refills all Flask and Charm charges upon hitting Low Life."
    ],
    warnings: ["Do NOT run simultaneously with Omen of Amelioration — only 1 combat/survival Omen can trigger per map/zone!"]
  },
  "omen-of-gambling": {
    name: "Omen of Gambling",
    subtitle: "Active Utility Omen — 50% Free Gold Gamble (Tier 4)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Paired With: Town / Hideout Gambling ('Obscurities')"],
    explicits: ["Your next Gold Gamble purchase has a 50% chance to cost 0 Gold AND not consume the Omen!"],
    note: "Best saved for expensive endgame Amulet, Ring, or Belt bulk gambling sessions."
  },
  "omen-of-bartering": {
    name: "Omen of Bartering",
    subtitle: "Active Utility Omen — Vendor Gold Spike (Tier 4)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Paired With: Selling an Item to a Town Vendor"],
    explicits: ["The next item sold to a vendor has its Gold value incorrectly assessed — often spiking massive bonus Gold!"],
    note: "Used by rich Trade League players on high-ilvl Rares to quickly convert surplus currency into Gold."
  },
  "expedition-sagas": {
    name: "Expedition Sagas (5 Active Boss/Map Omens)",
    subtitle: "Aldur's · Medved's · Vorana's · Uhtred's · Olroth's Saga",
    category: "unique",
    patch: "0.5.0 Ocean Atlas",
    props: ["Item Class: Omen (Active in Inventory)", "Paired With: Ocean Atlas Logbooks / Grand Expeditions"],
    explicits: [
      "Aldur's Saga adds special modifiers to revealed Grand Expeditions.",
      "Medved's, Vorana's, Uhtred's, and Olroth's Saga GUARANTEE an encounter with that Expedition boss (incl. Olroth, Origin of the Fall)!"
    ]
  },
  "omen-of-corruption-removed": {
    name: "Omen of Corruption (DROP-DISABLED 0.5.0!)",
    subtitle: "Legacy Standard-League Exchange Only — Do NOT Hunt in 1.0.1",
    category: "corrupted",
    patch: "DISABLED 0.5.0",
    props: ["Status: Drop-Disabled since Patch 0.5.0", "Availability: Legacy Standard-league Currency Exchange ONLY"],
    explicits: [
      "Historically forced your next Vaal Orb to skip the 'No Change' bucket.",
      "Official Patch 0.5.0 notes: 'Omen of Corruption can no longer be obtained.'"
    ],
    warnings: ["Outdated 0.1–0.4 guides still tell players to farm or buy Omen of Corruption in challenge leagues — it no longer drops!"]
  },
  "removed-omens-suite": {
    name: "8 Removed / Drop-Disabled Omens (0.4.0–1.0.0)",
    subtitle: "Ignore Outdated Guides Citing These Omens!",
    category: "warning",
    patch: "0.4.0 / 0.5.0 / 1.0.0",
    props: ["Removed 0.4.0: Homogenising Exaltation & Coronation", "Deleted 0.5.0: Recombination · Disabled 0.5.0: Corruption", "Removed 1.0.0: 4 Waystone Chaotic Omens"],
    explicits: [
      "Homogenising Exaltation & Coronation (disabled 0.4.0); Omen of Recombination (deleted on login 0.5.0); Omen of Corruption (drop-disabled 0.5.0).",
      "Omen of Chaotic Rarity, Quantity, Monsters, & Effectiveness were all removed from Ritual drop tables in Patch 1.0.0."
    ]
  },

  /* ==================== 8. ABYSSAL BONES, AUGMENTS & VERISIUM (9) ==================== */
  "abyssal-bones": {
    name: "Abyssal Bones (Desecration — Separate Cap!)",
    subtitle: "Gnawed (≤64) · Preserved (Uncapped) · Ancient (Min 40)",
    category: "sanctified",
    patch: "0.3.0 / 0.5.0 / 1.0.0",
    props: ["Slots: Jawbone (Wpn/Quiv) · Rib (Armour) · Collarbone (Jewellery) · Cranium (Jewel) · Vertebrae (Waystone)", "Cap: 1 Desecrated Mod (SEPARATE from 1 Crafted Mod!)"],
    explicits: [
      "Adds 1 hidden Desecrated modifier to a Rare item (if already 6 mods, removes 1 random mod first), unveiled as pick-1-of-3 at the Act 2 Well of Souls.",
      "Pairs with Omen of Sinistral/Dextral Necromancy, Lich Omens (Liege/Blackblooded/Sovereign), Abyssal Echoes, and Omen of Light."
    ],
    warnings: ["Patch 1.0.0 Fracturing Rule: Desecrated modifiers DO NOT count toward Fracturing Orb's minimum 4 ordinary fracturable modifiers!"]
  },
  "ancient-bones": {
    name: "Ancient Jawbone / Rib / Collarbone",
    subtitle: "Tier 5 Endgame Abyssal Bones — Min Mod Lvl 40",
    category: "sanctified",
    patch: "0.3.0 – 1.0.1",
    props: ["Floor: Minimum Modifier Level 40", "Only Available for Jawbone, Rib, & Collarbone"],
    explicits: ["Culls weak low-level unveils below level 40 when desecrating Weapons/Quivers, Armour, or Jewellery."],
    warnings: ["Expensive chase bones — sell early on Ange's Currency Exchange unless finishing ilvl 81–82+ keeper gear!"]
  },
  "preserved-vertebrae": {
    name: "Preserved Cranium & Preserved Vertebrae",
    subtitle: "Jewel & Waystone Desecration Bones (Preserved Tier Only)",
    category: "sanctified",
    patch: "0.4.0 Core",
    props: ["Preserved Cranium: Rare Jewels", "Preserved Vertebrae: Endgame Waystones"],
    explicits: [
      "Only exist in the Preserved tier (no Gnawed or Ancient variants).",
      "Preserved Vertebrae adds high-reward Abyssal modifiers to endgame Waystones (replacing PoE1 Chisels & removed Chaotic Omens)."
    ]
  },
  "runes-tiers": {
    name: "Runes (Lesser → Normal → Greater → Perfect)",
    subtitle: "Plug-and-Play Gear Augments (Tier 1–4)",
    category: "currency",
    patch: "0.5.0 – 1.0.1",
    props: ["Req. Level: Lesser 5 · Normal 15 · Greater 30 · Perfect 50", "3-to-1 Bench: Lesser → Normal → Greater ONLY"],
    explicits: [
      "Socket into gear with Augment Sockets (from Artificer's Orbs) for instant Physical Damage, Spell Damage, Defences, or Resistances.",
      "Example (Iron Rune): Lesser 14% / Greater 18% / Perfect 20% Phys & Defences (25% / 50% / 60% Spell on Wands/Staves)."
    ],
    warnings: ["Perfect Runes DO NOT drop loose and CANNOT be 3-to-1 crafted — upgrade a socketed Greater Rune in place with a Masterwork Rune!"]
  },
  "masterwork-rune": {
    name: "Masterwork Rune",
    subtitle: "Huge Money-Saver — In-Place Greater → Perfect Upgrader!",
    category: "rare",
    patch: "0.5.0 – 1.0.1",
    props: ["Drop Level: 37+", "Target: An Already-Socketed Greater Rune"],
    explicits: [
      "Click directly onto a socketed Greater Rune inside your gear to upgrade it to a Perfect Rune in place!"
    ],
    note: "NEVER buy loose Perfect Runes on Ange (they're priced around expensive Orbs of Extraction!) — socket a cheap Greater Rune + Masterwork Rune instead!"
  },
  "soul-cores": {
    name: "Trial of Chaos Soul Cores",
    subtitle: "Specialized Limited-to-1 Endgame Augments (Tier 2–4)",
    category: "corrupted",
    patch: "0.1.0 – 1.0.1",
    props: ["Source: Trial of Chaos", "3-to-1 Forgemaster's Bench: 3 Identical → 1 Random Soul Core"],
    explicits: [
      "Provides rare stats regular Runes can't roll (Spirit, Chaos Res, Crit Damage, Damage Conversion, % Life/Mana), often tagged Limited to 1."
    ],
    note: "Check Ange's Exchange before 3-to-1 rerolling Soul Cores — selling 3 cheap ones often beats gambling!"
  },
  "azmeri-idols": {
    name: "Azmeri Idols & Bonded Modifiers",
    subtitle: "Renamed from Azmeri Talismans in Patch 0.4.0",
    category: "unique",
    patch: "0.4.0 Renamed",
    props: ["Examples: Fox Idol (+5% Skill Quality Bonded), Yeena, Greust, Maxarius"],
    explicits: [
      "Both Runes and Azmeri Idols show a secondary 'Bonded:' stat block — INACTIVE by default!",
      "Bonded stats turn on only via specific passives/ascendancies (Shaman's Wisdom of the Maji, Huntress's Spirit Walker) or socketing Fox Idol in Body Armour."
    ]
  },
  "aldurs-legacy": {
    name: "Aldur's Legacy (Socket-Bound Legacy Runes)",
    subtitle: "Destroys Kalguuran/Ezomyte Unique → Permanent Rune (Tier 5)",
    category: "unique",
    patch: "0.5.0 Added",
    props: ["Target: Uncorrupted Kalguuran/Ezomyte Unique w/ Empty Socket", "Output: Socket-Bound Legacy Rune (Req Lv 65)"],
    explicits: [
      "Socketing Aldur's Legacy destroys the Unique and forges a distilled Socket-Bound Legacy Rune (e.g., Legacy of Serle's Grit = Max Quality 40% on any 1H Mace!)."
    ],
    warnings: [
      "PERMANENTLY SOCKET-BOUND: Once placed in gear, Orb of Extraction CANNOT recover a Socket-Bound rune! Never put one in temporary leveling gear!"
    ]
  },
  "verisium-runeforging": {
    name: "Verisium & Exceptional Verisium",
    subtitle: "Verisium Anvil Runeforging Metal (Drop Lv 13+ / 65+)",
    category: "currency",
    patch: "0.5.0 Added",
    props: ["Station: Verisium Anvil (Unlocked via Farrow's Act 2 Quest)", "Farm: Expedition / Kalguuran Remnants"],
    explicits: [
      "Infuses gear with Runic Ward (free on ≤Lv 55 gear; trades partial base defences on Lv 56+).",
      "Verisium + Exceptional Verisium upgrades low-level Uniques (≤Lv 55) onto modern endgame bases and transforms Grasping Mail."
    ],
    warnings: [
      "WIPES QUALITY & CATALYSTS! ALWAYS Runeforge at the Verisium Anvil FIRST before spending Whetstones, Scraps, Catalysts, or Vaal Infusers!"
    ]
  },

  /* ==================== 9. CONQUERORS 1.0.1, BOSS KEYS, RETIRED & GOLD SYSTEMS (22) ==================== */
  "forgemarks-matrix": {
    name: "Conquerors Forgemarks (3×3 Matrix)",
    subtitle: "One-Shot Replacement → Permanent Fractured Mod (1.0.0 League)",
    category: "fractured",
    patch: "1.0.0 Conquerors",
    props: ["Station: Varric's Reforging Bench (Act 1)", "Normal ≤ilvl 64 · Greater Min 35 · Perfect Min 50"],
    fractured: "Replaces 1 chosen unwanted mod with a random permanently FRACTURED mod!",
    explicits: [
      "Weapons/Quivers: Crimson Iron · Sanguine Iron · Sovereign Iron.",
      "Armour/Belts: Scarlet Hide · Incurable Hide · Undying Hide.",
      "Rings/Amulets: Vermilion Gold · Auric Gold · Eternal Gold."
    ],
    warnings: ["One-shot per item — target Rare CANNOT already be Fractured!"]
  },
  "sanguar-upgraders": {
    name: "Sanguar Resin, Thread & Oil",
    subtitle: "Act 1–2 +1 Tier Upgraders (Renamed Patch 1.0.0c — Tier 4)",
    category: "rare",
    patch: "1.0.0c Renamed",
    props: ["Former Names: Crimson Copper / Leather / Silver", "Cap: ≤ ilvl 35 Items · Station: Varric's Bench"],
    explicits: [
      "Apply to a GOOD modifier of your choice — Varric's Reforging Bench upgrades that exact mod by +1 Tier!",
      "Sanguar Resin (Weapons/Quivers) · Sanguar Thread (Armour/Belts) · Sanguar Oil (Amulets/Rings)."
    ]
  },
  "bloodvials-conquerors": {
    name: "Bloodvials (Eldra · Komaki · Rithva · Sevira)",
    subtitle: "Tier 5 Endgame Warlord Suffix-Only Bloodforged Currencies",
    category: "corrupted",
    patch: "1.0.0 Conquerors",
    props: ["Requirement: ilvl 65+ Unfractured Rare · Suffix ONLY (Limit 1)", "Station: Varric's Reforging Bench"],
    fractured: "Replaces chosen Suffix with an exclusive FRACTURED Bloodforged mod (Min Lvl 65)!",
    explicits: [
      "Bloodvial of Eldra (Armour) · Komaki (Weapons) · Rithva (Amulets/Rings) · Sevira (Amulets/Belts — chase extra Charm slots & unique skill grants!)."
    ],
    warnings: ["Huge Tier 5 value — beginners should price-check and sell on Ange's Currency Exchange unless executing a planned endgame craft."]
  },
  "treasury-army-supplies": {
    name: "Treasury Keys & Army Supplies",
    subtitle: "Conquerors of Wraeclast Stronghold & Vault Currencies",
    category: "mechanic",
    patch: "1.0.0 / 1.0.0c",
    props: ["Army Supplies: Stronghold Buildings & Missions", "Treasury Keys: Castle Vaults (Perfect Forgemarks & Bloodvials)"],
    explicits: [
      "Army Supplies build/upgrade your ~23 Stronghold structures and launch missions (whereas recruiting/replacing troops uses GOLD — cut -50% in 1.0.0c!).",
      "Treasury Keys open Castle Treasury Rooms packed with Gold, Perfect Forgemarks, and Bloodvials."
    ]
  },
  "breachstone-loop": {
    name: "300 Breach Splinters → Breachstone",
    subtitle: "Patch 0.5.0+ Genesis Tree Loop (Realmgate REMOVED!)",
    category: "corrupted",
    patch: "0.5.0 Rework",
    props: ["Conversion: 300 Breach Splinters → 1 Revelatory Wombgift → Genesis Tree (+ Hiveblood) → 1 Breachstone"],
    explicits: [
      "Used on Atlas Breach Domains (Breach Hives / Sky Hives / Sky Fortresses) to challenge Xesht, We That Are One."
    ],
    warnings: ["The Realmgate (and 0.3.0's 50/100/150 direct splinter tiers) was REMOVED in Patch 0.5.0! Tip: If a 300-stack stalls, split 1 splinter off and re-merge."]
  },
  "simulacrum-loop": {
    name: "300 Simulacrum Splinters → Simulacrum",
    subtitle: "100% Delirious Atlas Map 7-Wave Gauntlet",
    category: "currency",
    patch: "0.5.0 / 1.0.0 Drops",
    props: ["Conversion: 300 Simulacrum Splinters → 1 Simulacrum", "Patch 1.0.0: Splinters now drop mid-encounter!"],
    explicits: [
      "Applied directly to a 100% Delirious Atlas Map to enter the 7-wave Simulacrum gauntlet (Kosis & Omniphobia)."
    ],
    note: "No longer launched via The Realmgate (removed in 0.5.0)."
  },
  "audience-with-the-king": {
    name: "An Audience with the King",
    subtitle: "Ritual Pinnacle Key — King in the Mists (0.5.0+)",
    category: "unique",
    patch: "0.5.0 Caer Tarth",
    props: ["Source: Fill 'Offer Tribute to the King' bar via Aoife at Caer Tarth", "Destination: Crux of Nothingness"],
    explicits: [
      "Keep in your CHARACTER INVENTORY (NOT your Stash!) to reveal Crux of Nothingness on the Atlas and fight The King in the Mists."
    ],
    note: "Replaced retired Petition Splinters in Patch 0.5.0."
  },
  "crisis-calamity-fragments": {
    name: "Crisis & Calamity Fragments (+ Kulemak & Fates)",
    subtitle: "Atlas Pinnacle, Uber Arbiter, Abyss & Trialmaster Keys",
    category: "unique",
    patch: "0.5.0 – 1.0.1",
    props: ["Arbiter of Ash: Ancient + Faded + Weathered Crisis Fragments (1-Attempt T15+ Citadels!)", "Uber Arbiter: 3 Calamity Fragments"],
    explicits: [
      "Kulemak's Invitation: Carry to Act 2 Well of Souls → 'Jump In' → Vessel of Kulemak.",
      "3 Fates (Cowardly, Deadly, Victorious): Final Trial of Chaos door → The Trialmaster.",
      "Reliquary Keys (Ancient, Timeworn, Vaal, Cosmic, etc.): Single-use Map Device vault for guaranteed foiled Uniques."
    ]
  },
  "retired-050-currencies": {
    name: "7 Retired Currencies (Patch 0.5.0 — Vendor for Gold!)",
    subtitle: "'This item is no longer usable' — Do NOT Farm!",
    category: "warning",
    patch: "RETIRED 0.5.0",
    props: ["Retired: 4 Expedition Artifacts · Exotic Coinage · Runic Splinter · Petition Splinter", "Also Removed: The Realmgate"],
    explicits: [
      "Black Scythe, Broken Circle, Order, and Sun Artifacts + Exotic Coinage + Runic Splinter + Petition Splinter were all retired in Patch 0.5.0 and removed from Ange's Exchange.",
      "Hideout Rog/Gwennen/Dannig/Tujen became non-interactable doodads (Act 4 Kingsmarch versions remain standard town vendors)."
    ],
    note: "Leftover Standard-league copies can simply be vendored for Gold."
  },
  "gold-currency": {
    name: "Gold (Account-Bound Town & Market Fuel)",
    subtitle: "Non-Tradeable · Auto-Looted · League-Shared",
    category: "mechanic",
    patch: "1.0.1 Updated",
    props: ["Tradeable: NO (Strictly Account-Bound)", "Direct Crafting: None", "PoE1 Kingsmarch Wages: DO NOT EXIST!"],
    explicits: [
      "Fuels 8 systems: Ange Exchange fees, '/' Async Trade buyer taxes, Passive/Ascendancy (5×) respecs & Gem Reshaping, Town Vendor Salvage loop + Doryani Waystones, Gambling, Ventor's Contraption, and Conquerors (-50% in 1.0.0c) armies."
    ],
    note: "Because Gold cannot be traded, bots cannot flip the market infinitely without actively playing the game!"
  },
  "ange-currency-exchange": {
    name: "Ange's Currency Exchange",
    subtitle: "Universal Instant Stackable Converter (Act 4 Pier + Hideout)",
    category: "mechanic",
    patch: "0.3.0 – 1.0.1",
    props: ["Unlock: Immediately at Act 4 Kingsmarch Pier ('Hostile Takeover' unlocks Shoreline Hideout)", "Hotkey: Ctrl + Left-Click Ange"],
    explicits: [
      "Converts ANY stackable currency into ANY other at live market ratios for an upfront Gold fee — zero whispering, zero scam risk, works offline!",
      "4 Hotkeys: Ctrl+Click (Exchange) · Ctrl+Alt+Click (Merchant's Tabs) · Alt+Click (Gamble) · '/' (The Market)."
    ],
    warnings: [
      "NO REFUND ON CANCEL: Manually canceling an unfilled Exchange order returns your orbs, but your upfront Gold fee is PERMANENTLY FORFEITED! Always hover the ratio to check Stock & Competing Offers."
    ]
  },
  "the-market-async": {
    name: "Asynchronous Trade ('/' The Market)",
    subtitle: "Instant Offline Gear Buying & 0-Gold Selling",
    category: "mechanic",
    patch: "0.3.0 – 1.0.1",
    props: ["Hotkey: Press '/' Anywhere In-Game", "Buyer Pays: Currency + Dynamic Gold Tax", "Seller Pays: 0 GOLD!"],
    explicits: [
      "Search non-stackable gear, Uniques, and bases in-game, click 'Secure Item' to teleport to the seller's hideout, and buy from their proxy Ange even while they're offline!"
    ],
    note: "Always check '/' Market before slamming Exalts — 1–10 Exalts buys massive starter endgame upgrades!"
  },
  "ventors-contraption": {
    name: "Ventor's Contraption (Unique Strongbox)",
    subtitle: "PoE2's #1 In-Map Gold Sink — 200 → ~2,000,000 Gold!",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    props: ["Opens: Up to 5 Total Pulls (1st + 4 Reopens)", "Escalation: +950% to +1,050% per Reopen"],
    explicits: [
      "Pull #1: 200 Gold → #2: ~2,000 → #3: ~20,000 → #4: ~200,000 → #5: ~2,000,000 Gold.",
      "Drops loot from Ventor's Trove (currencies, Perfect Jeweller's Orbs, Ventor's Gamble rings)."
    ],
    note: "Beginner Rule: Always click #1–#3; pull #4 (~200k) only with healthy Gold reserves; pull #5 (~2M) only if swimming in endgame Gold!"
  },
  "castaway-unique-map": {
    name: "Castaway (Unique Atlas Map — #1 Gold Printer!)",
    subtitle: "500,000 to 3,000,000+ Gold in a Single Map",
    category: "unique",
    patch: "Active 1.0.1",
    props: ["Biome: Water / Lake Atlas Biomes", "Boss: Torrek of the Drowned Fleet"],
    explicits: [
      "Rolls (500–1000)% increased Gold found + 'All items dropped are converted to Gold' + buried treasure (4 Treasure Bound Souls + Rotten Satchel Charge from boss)."
    ],
    note: "Juice with % increased Gold found, Pack Size, Quantity/Rarity Waystone mods, and a 6-player rotation for millions of Gold!"
  },
  "gem-reshaping": {
    name: "Gem Reshaping (Undo Cut Gems for Gold)",
    subtitle: "Revert Uncorrupted Gems Back to Uncut Gems",
    category: "gem",
    patch: "1.0.1 Verified",
    props: ["NPCs: The Hooded One (Campaign) · Doryani (Endgame)", "Cost: Small Gold Fee"],
    explicits: [
      "Converts an uncorrupted cut Skill, Support (non-Lineage), or Spirit gem back into an Uncut Gem of the exact same type and level."
    ],
    warnings: ["Strips ALL Gem Quality and resets extra support sockets back to baseline 2! Corrupted gems cannot be reshaped."]
  },
  "forgemasters-bench": {
    name: "Forgemaster's Bench (Act 3 — 3-to-1 Bench)",
    subtitle: "Renamed from 'Reforging Bench' in Patch 1.0.0!",
    category: "mechanic",
    patch: "1.0.0 Renamed",
    props: ["Unlock: Act 3 Molten Vault (Defeat Mektul → Hammer of Kamasa to Oswald)", "Rule: 3 Identical Uncorrupted Inputs → 1 Output"],
    explicits: [
      "Upgrades: 3× Lesser/Normal Runes, 3× Liquid Emotions (10-step ladder), 3× same-tier Waystones (+1 Tier).",
      "Rerolls: 3× same Catalysts, Soul Cores, Essences (check preview!), Jewels, Flasks, Charms, Uniques, & Gear."
    ],
    warnings: [
      "Output gear inherits the LOWEST ilvl of the 3 inputs! Core Tiered Orbs and Jeweller's Orbs CANNOT be 3-to-1 upgraded! Do not confuse with Act 1 Varric's Reforging Bench."
    ]
  },
  "varrics-reforging-bench": {
    name: "Varric's Reforging Bench (Act 1 — Conquerors 1.0.0)",
    subtitle: "One-Shot Fractured Forgemark / Sanguar / Bloodvial Station",
    category: "fractured",
    patch: "1.0.0 Conquerors",
    props: ["Unlock: Act 1 'Forged in Blood' Quest", "Limit: 1 Reforge per Unfractured Rare Item"],
    explicits: [
      "Resolves 9 Forgemarks (replace unwanted mod → Fractured mod), 3 Sanguar Tier-Upgraders (+1 tier on ≤ilvl 35), and 4 Bloodvials (Suffix-only Fractured Bloodforged mod on ilvl 65+)."
    ],
    note: "Separate from Act 3's 3-to-1 Forgemaster's Bench!"
  },
  "currency-stash-tab": {
    name: "Currency Stash Tab (#1 Stash Priority)",
    subtitle: "75 Points (Wait for ~3-Week Weekend Tab Sales!)",
    category: "mechanic",
    patch: "0.1.0 – 1.0.1",
    props: ["Price: 75 Points (~55–60 on Sale)", "Stack Limit: 5,000 per Slot"],
    explicits: [
      "Auto-sorts every core orb & shard via Stash Affinities and links cleanly with Ange's Currency Exchange.",
      "Single best quality-of-life purchase for any PoE2 player."
    ]
  },
  "merchants-tab": {
    name: "Merchant's Tab (#2 Stash Priority — Offline Selling)",
    subtitle: "40 Points (or 6 for 200 Points) · 0 Gold Seller Fee!",
    category: "mechanic",
    patch: "0.3.0 – 1.0.1",
    props: ["Price: 40 Points (6-Pack: 200 Points)", "Seller Gold Fee: 0 GOLD"],
    explicits: [
      "Drop gear in via Ange (Ctrl + Alt + Click), set a price, and buyers teleport to buy asynchronously while you map or sleep!"
    ],
    note: "Pre-0.3.0 Premium Stash Tabs convert into Merchant's Tabs for FREE at pathofexile.com/my-account/merchants-tabs!"
  },
  "salvage-bench": {
    name: "Salvage Bench (Act 1 Renly — Direct Full Orbs!)",
    subtitle: "Formula: floor(Q / 5) + (Q mod 5)/5 Chance + 1 Shard/Socket",
    category: "mechanic",
    patch: "0.5.0 Catalyst Salvage",
    props: ["Unlock: Act 1 'Finding the Forge' (Renly)", "Works on Corrupted Gear: YES!"],
    explicits: [
      "Returns FULL quality orbs (Whetstone, Scrap, Etcher, Bauble from Flasks & Charms, portion of Catalysts from Rings/Amulets) plus 1 Artificer's Shard per Augment Socket."
    ],
    warnings: ["Destroys items with NO buyback! Never Salvage Uniques (Disenchant them for Chance Shards!). Skill Gems cannot be salvaged."]
  },
  "genesis-tree": {
    name: "Genesis Tree (Monastery of the Keepers)",
    subtitle: "Exclusive Catalyst Farm & Breachstone Birthplace (0.5.0+)",
    category: "mechanic",
    patch: "0.5.0 – 1.0.1",
    props: ["Inputs: Hiveblood & Wombgifts (e.g., Revelatory / Lavish)", "Outputs: All 13×2 Catalysts & Breachstones"],
    explicits: [
      "Since Patch 0.5.0, regular Breach monsters no longer drop Catalysts — the Genesis Tree is the EXCLUSIVE source of all 13 Standard & Refined Catalysts!",
      "Matures Revelatory Wombgifts (from 300 Breach Splinters) into Breachstones for Xesht."
    ]
  },
  "well-of-souls": {
    name: "Well of Souls (Act 2 Abyssal Hub)",
    subtitle: "Unveil Desecrated Mods (Pick 1 of 3) & Fight Vessel of Kulemak",
    category: "sanctified",
    patch: "0.3.0 – 1.0.1",
    props: ["Location: Act 2", "Inputs: Desecrated Rares (Abyssal Bones) & Kulemak's Invitation"],
    explicits: [
      "Unveils 3 hidden Abyssal Lich choices on Desecrated items (rerollable once with Omen of Abyssal Echoes; cleanly removable with Omen of Light + Annulment).",
      "Carry Kulemak's Invitation and select 'Jump In' to challenge Vessel of Kulemak."
    ]
  }
};

window.currTermHtml = function (key, label) {
  const entry = window.CURRENCY_TOOLTIPS[key];
  if (!entry) return label || key;
  const text = label || entry.name;
  const cat = entry.category || "currency";
  return `<span class="poe-term cat-${cat}" data-tooltip="${key}" tabindex="0" role="button">${text}</span>`;
};

const ct = window.currTermHtml;

/* ==========================================================================
   Section 2: Unified 6-Tier Economic Value Pyramid (Tier 6 Crown → Tier 1 Base)
   ========================================================================== */
window.VALUE_PYRAMID_TIERS = [
  {
    tier: 6,
    width: "52%",
    accent: "#f5e27a",
    name: "Mythic Jackpots",
    shortLabel: "STOP & PRICE-CHECK!",
    anchor: "Hinekora's Lock (~540–630+ Div) · Mirror (~3,000–3,400+ Div)",
    actionBadge: "HOLD OR SELL ON ANGE!",
    actionClass: "badge-no",
    summary: "Account-defining lottery jackpots worth hundreds to thousands of Divine Orbs. Many veterans play thousands of hours without seeing a single Mirror drop.",
    why: "Priced around mirror-tier crafting syndicates copying server-best items. Clicking one on normal personal gear throws away enough wealth to fund 10 endgame characters.",
    currencies: [
      { key: "hinekoras-lock", label: "Hinekora's Lock" },
      { key: "mirror-of-kalandra", label: "Mirror of Kalandra" }
    ],
    beginnerRule: "Move it straight to your Stash, triple-check live prices on Ange + poe2scout.com, and NEVER accidentally right-click it!"
  },
  {
    tier: 5,
    width: "64%",
    accent: "#c99eff",
    name: "High-End Anchors & Chase Craft",
    shortLabel: "DIVINE ORB ('$100 Bill')",
    anchor: "~0.5 to ~5+ Divines (1 Div ≈ ~300–420 Ex · Fracturing ~3.5–5+ Div)",
    actionBadge: "NEVER BLIND-CLICK!",
    actionClass: "badge-no",
    summary: "The big-ticket endgame store of value led by the Divine Orb (PoE2's '$100 Bill'), plus luxury crafting orbs that min-maxers sink dozens of Divines into.",
    why: "Low global drop rates + irreplaceable endgame crafting sinks create steep demand once players hit T15+ maps and start crafting ilvl 82+ gear.",
    currencies: [
      { key: "divine-orb", label: "Divine Orb ('$100 Bill')" },
      { key: "perfect-jewellers-orb", label: "Perfect Jeweller's Orb" },
      { key: "greater-perfect-regal-exalt-chaos", label: "Perfect Exalt / Chaos" },
      { key: "fracturing-orb", label: "Fracturing Orb" },
      { key: "vaal-blacksmiths-infuser", label: "4 Split Vaal Infusers" },
      { key: "vaal-cultivation-orb", label: "Vaal Cultivation Orb" },
      { key: "vaal-siphoner", label: "Vaal Siphoner" },
      { key: "crystallised-corruption", label: "Crystallised Corruption" },
      { key: "architects-orb", label: "Architect's Orb" },
      { key: "essence-of-the-breach", label: "Essence of the Breach" },
      { key: "bloodbound-essence", label: "Bloodbound / Sanguar Essences" },
      { key: "ancient-bones", label: "Ancient Bones" },
      { key: "bloodvials-conquerors", label: "Bloodvials" },
      { key: "omen-of-whittling", label: "Chase Omens (Whittling/Erasure/Light/Sanctify)" }
    ],
    beginnerRule: "The First Divine Rule: Sell your first Divine Orb on Ange for ~300–420 Exalts and buy a full resistance-capped Tier 15 starter gear set on '/' The Market!"
  },
  {
    tier: 4,
    width: "75%",
    accent: "#8888ff",
    name: "Mid-Endgame Currencies",
    shortLabel: "Chaos · Annul · Alloys · Mid Omens",
    anchor: "~15 to ~150+ Exalts (~14–25 Chaos ≈ 1 Div · ~3–5 Annuls ≈ 1 Div)",
    actionBadge: "PRICE-CHECK FIRST",
    actionClass: "badge-verify",
    summary: "Surgical endgame crafting tools, top-demand Catalysts/Emotions, Kalguuran Alloys, and survival Omens that carry real Exalt-to-Divine buying power.",
    why: "Unlike PoE1, PoE2's Chaos Orb removes 1 random mod + adds 1 random mod — making it far rarer and dramatically pricier than an Exalted Orb!",
    currencies: [
      { key: "chaos-orb", label: "Chaos Orb" },
      { key: "orb-of-annulment", label: "Orb of Annulment" },
      { key: "greater-perfect-regal-exalt-chaos", label: "Greater Exalt / Chaos" },
      { key: "greater-jewellers-orb", label: "Greater Jeweller's Orb" },
      { key: "greater-perfect-transmute-aug", label: "Perfect Transmute / Aug / Regal" },
      { key: "abyssal-bones", label: "Preserved Bones" },
      { key: "standard-catalysts", label: "Top Catalysts (Sibilant/Necrotic/Adaptive/Flesh)" },
      { key: "liquid-emotions-ladder", label: "Top Liquid Emotions" },
      { key: "alloys-overview", label: "Alloys (Runic / Aldur)" },
      { key: "sanguar-upgraders", label: "Sanguar Resin / Thread / Oil" },
      { key: "omen-of-amelioration", label: "Mid & Survival Omens (Amelioration/Resurgence/Gambling)" }
    ],
    beginnerRule: "Always price-check via Ctrl + Click on Ange before clicking! Use only on ilvl 75–82+ keeper gear, or liquidate early to fund big gear upgrades."
  },
  {
    tier: 3,
    width: "84%",
    accent: "#e6c982",
    name: "Everyday Trade Backbone",
    shortLabel: "EXALTED ORB ('$1 Bill')",
    anchor: "1 Exalted Orb = Baseline Small-Trade Unit",
    actionBadge: "USE SELECTIVELY (BUY GEAR FIRST!)",
    actionClass: "badge-warn",
    summary: "The single most important currency to recognize as a new player (and the #1 shock for PoE1 veterans): the Exalted Orb is PoE2's everyday '$1 Bill'!",
    why: "Exalted Orbs drop abundantly from Act 1 onward and are burned constantly on 3–6 mod Rares and Waystones. High supply + universal sink = ideal everyday money.",
    currencies: [
      { key: "exalted-orb", label: "Exalted Orb — Everyday '$1 Bill'" }
    ],
    beginnerRule: "Stop blind-slamming Exalts on leveling gear! 1–10 Exalts on '/' The Market buys huge finished upgrades (30% Move Speed boots, capped-resist armour, big weapons)."
  },
  {
    tier: 2,
    width: "92%",
    accent: "#4cc38a",
    name: "Early Workhorses",
    shortLabel: "Alchemy · Vaal · GCP (+5%) · Greater Essences",
    anchor: "~1 to ~15 Exalts (varies by orb & league week)",
    actionBadge: "USE PURPOSEFULLY OR SELL SURPLUS",
    actionClass: "badge-yes",
    summary: "Dependable progression orbs that roll Waystones, max main Skill Gem quality (4 GCPs = 20%), recover expensive augments, or corrupt spare gems.",
    why: "Common enough to use on real build upgrades, yet valuable enough that selling excess stacks on Ange funds dozens of Exalts for new players.",
    currencies: [
      { key: "orb-of-alchemy", label: "Orb of Alchemy" },
      { key: "orb-of-chance", label: "Orb of Chance" },
      { key: "vaal-orb", label: "Vaal Orb" },
      { key: "gemcutters-prism", label: "Gemcutter's Prism (+5%)" },
      { key: "orb-of-extraction", label: "Orb of Extraction" },
      { key: "greater-perfect-transmute-aug", label: "Greater Transmute / Aug / Regal" },
      { key: "upgrade-essences", label: "Greater Essences" },
      { key: "standard-catalysts", label: "Common Catalysts & Mid Runes/Liquids" }
    ],
    beginnerRule: "Use 4 GCPs on each core endgame skill; keep Vaal Orbs for spare gems or gear you can afford to brick; sell extra stacks on Ange."
  },
  {
    tier: 1,
    width: "100%",
    accent: "#94a3b8",
    name: "Pennies & Shards",
    shortLabel: "Scrolls · 4 Live Shards · Transmute · Lesser Jeweller's",
    anchor: "Fractions of 1 Exalt (<0.1–1 Ex; traded in bulk stacks)",
    actionBadge: "SPEND FREELY!",
    actionClass: "badge-yes",
    summary: "Campaign pocket change and raw shards designed to be clicked freely while leveling Acts 1–6 and starting early maps.",
    why: "Hoarding pennies in Act 2 makes the campaign dramatically harder for almost zero market value. Spend them on leveling weapons, 3-socket gems, and starter resists!",
    currencies: [
      { key: "scroll-of-wisdom", label: "Scroll of Wisdom" },
      { key: "four-live-shards", label: "4 Live Shards (10 → 1)" },
      { key: "orb-of-transmutation", label: "Transmute" },
      { key: "orb-of-augmentation", label: "Augment" },
      { key: "regal-orb", label: "Regal Orb" },
      { key: "lesser-jewellers-orb", label: "Lesser Jeweller's" },
      { key: "artificers-orb", label: "Artificer's Orb" },
      { key: "blacksmiths-whetstone", label: "Std Quality Orbs" },
      { key: "runes-tiers", label: "Starter Runes" },
      { key: "upgrade-essences", label: "Lesser / Normal Essences" },
      { key: "abyssal-bones", label: "Gnawed Bones" },
      { key: "liquid-emotions-ladder", label: "Diluted Liquids" }
    ],
    beginnerRule: "Spend freely while leveling! Remember to Ctrl + Left-Click The Hooded One / Doryani in town for FREE mass-ID instead of burning Scrolls."
  }
];

/* ==========================================================================
   Section 3: Interactive "Should I USE, SAVE, or SELL This Currency?" Advisor
   ========================================================================== */
window.ADVISOR_CURRENCIES = [
  {
    id: "divine",
    label: "First Divine Orb",
    tooltipKey: "divine-orb",
    tier: "Tier 5 ($100 Bill)",
    stages: {
      campaign: {
        verdict: "HOLD OR SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "Hitting a Divine Orb in the Campaign is a massive jackpot! Clicking it on leveling gear wastes 99% of its value.",
        actions: [
          "Stash it safely until you reach the Act 4 Kingsmarch pier (where Ange's Currency Exchange unlocks immediately).",
          "Swap 1 Divine Orb for ~300–420 Exalted Orbs (Week 3 1.0.1 range) and buy a complete resistance-capped endgame starter set on '/' The Market!"
        ],
        pitfall: "Never right-click a Divine Orb to reroll low-tier leveling stats — numerical rerolls only matter on multi-Divine endgame gear."
      },
      "early-maps": {
        verdict: "SELL ON ANGE FOR EXALTS!",
        cls: "verdict-hold-sell",
        why: "In Tier 1–10 maps, 1 Divine Orb converts into hundreds of Exalts — enough to upgrade every single gear slot on '/' The Market at once.",
        actions: [
          "Ctrl + Left-Click Ange → swap 1 Divine into Exalts (check live Market Ratio first).",
          "Upgrade your main weapon, 30% Move Speed boots, capped resistances, and a 4–5 socket main skill first."
        ],
        pitfall: "Don't hoard your first Divine while struggling in T5 maps — liquidating it multiplies your clear speed immediately."
      },
      endgame: {
        verdict: "SAVE AS TRADE CAPITAL / ENDGAME ROLLS",
        cls: "verdict-craft",
        why: "In T15+ Endgame, Divine Orbs are your macro currency for multi-Divine weapons, chase Uniques, or perfecting T1 rolls before Fracturing/Sanctifying.",
        actions: [
          "Spend directly on '/' The Market for big-ticket upgrades or save for targeted endgame crafts.",
          "Remember: Divine Orbs only reroll Explicits — activate Omen of the Blessed if you need to reroll Implicits!"
        ],
        pitfall: "Always Divine a chase roll BEFORE Fracturing (Fractured mods lock permanently) and NEVER Sanctify until Catalysts & sockets are 100% done."
      }
    }
  },
  {
    id: "exalted",
    label: "Exalted Orb",
    tooltipKey: "exalted-orb",
    tier: "Tier 3 ($1 Bill)",
    stages: {
      campaign: {
        verdict: "SAVE MOST — BUY GEAR ON '/' MARKET!",
        cls: "verdict-craft",
        why: "Exalted Orbs are PoE2's everyday '$1 Bill'. While slamming 1–2 on a killer leveling weapon is fine, saving 5–15 Exalts lets you buy massive Act 4–6 upgrades instantly.",
        actions: [
          "Press '/' in-game: 1–3 Exalts buys huge campaign weapons, 25–30% Move Speed boots, or capped-resist gear.",
          "Only slam an Exalt yourself if an item already has 3+ strong matching stats and an open slot."
        ],
        pitfall: "Blind-slamming every Exalt you find onto mediocre 3-mod leveling Rares is the #1 way beginners stay broke."
      },
      "early-maps": {
        verdict: "SPEND ON '/' MARKET FIRST (USE SELECTIVELY)",
        cls: "verdict-craft",
        why: "Your first 20–50 Exalts buy dramatically stronger finished Tier 15 starter gear on '/' The Market than RNG slamming ever produces.",
        actions: [
          "Shop on '/' The Market to cap all Elemental Resistances, boost Life/ES, and upgrade your weapon.",
          "Use spare Exalts selectively to fill open affix slots on promising ilvl 75+ Rares or juice Waystones."
        ],
        pitfall: "Check '/' before clicking: if a finished item costs 5 Exalts, don't burn 6 Exalts trying to craft a worse one!"
      },
      endgame: {
        verdict: "USE SELECTIVELY / BULK TRADE",
        cls: "verdict-equip",
        why: "In T15+ maps, standard Exalted Orbs drop fast enough to use for Waystone juicing, targeted Omen slams, and converting into Divines via Ange.",
        actions: [
          "Pair with Omen of Sinistral/Dextral Exaltation or Catalysing Exaltation for targeted crafts.",
          "Batch surplus Exalts into Divine Orbs on Ange's Currency Exchange to hedge against mid-league Exalt inflation."
        ],
        pitfall: "Don't mix up standard Exalts (Tier 3) with Perfect Exalted Orbs (Tier 5, min mod lvl 50 — ~2+ Divines!)."
      }
    }
  },
  {
    id: "chaos",
    label: "Chaos Orb",
    tooltipKey: "chaos-orb",
    tier: "Tier 4 (~14–25 ≈ 1 Div)",
    stages: {
      campaign: {
        verdict: "HOLD OR SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "PoE2 redesigned Chaos Orbs into rare surgical 'remove 1 + add 1' orbs worth many Exalts each — NOT PoE1's cheap reroll pennies!",
        actions: [
          "Keep every Chaos Orb in your stash during Acts 1–6.",
          "Sell them on Ange's Exchange in Act 4 for a pile of Exalted Orbs to buy massive leveling gear."
        ],
        pitfall: "PoE1 veteran reflex: clicking a Chaos Orb expecting it to wipe a bad Rare only swaps 1 single mod and wastes ~15–25 Exalts of value!"
      },
      "early-maps": {
        verdict: "SELL FOR EXALTS (DON'T BLIND-GAMBLE)",
        cls: "verdict-hold-sell",
        why: "Early map gear gets replaced too quickly to justify burning multi-Exalt Chaos Orbs on RNG 1-for-1 mod swaps.",
        actions: [
          "Liquidate Chaos Orbs on Ange to fund guaranteed finished upgrades on '/' The Market.",
          "Hold a small stack only if you plan to craft around a T1 Fractured ilvl 81+ base soon."
        ],
        pitfall: "Chaos-spamming an unfractured ilvl 68 base burns currency with terrible odds."
      },
      endgame: {
        verdict: "USE SELECTIVELY (FRACTURE + OMENS)",
        cls: "verdict-craft",
        why: "Chaos Orbs shine in T15+ crafting when anchored by a golden Fractured mod or steered with Omen of Whittling / Sinistral & Dextral Erasure.",
        actions: [
          "Always verify mod required levels on poe2db.tw before combining with Omen of Whittling.",
          "Sell surplus Greater/Perfect Chaos Orbs unless crafting top ilvl 82+ bases."
        ],
        pitfall: "Remember: Perfect Chaos Orbs (floor 50) are Tier 5 (~2+ Divines) — never confuse them with standard Chaos Orbs!"
      }
    }
  },
  {
    id: "perfect-jeweller",
    label: "Perfect Jeweller's Orb",
    tooltipKey: "perfect-jewellers-orb",
    tier: "Tier 5 (5 Sockets)",
    stages: {
      campaign: {
        verdict: "HOLD / SELL EARLY (OR LOCK-IN MAIN SKILL)",
        cls: "verdict-hold-sell",
        why: "Minimum drop level is 65, so if you acquire one early it is worth a fortune in trade capital compared to your current gear.",
        actions: [
          "Sell on Ange if the rest of your gear is weak — upgrading all 9 gear slots beats a 5th support on Act 6 gear.",
          "Remember: When you DO use it, you can jump directly from 2 → 5 sockets (no Lesser/Greater needed first!)."
        ],
        pitfall: "Never spend a Perfect Jeweller's Orb on a temporary leveling skill you plan to respec out of!"
      },
      "early-maps": {
        verdict: "SELL TO GEAR UP — OR USE ON FOREVER MAIN SKILL",
        cls: "verdict-craft",
        why: "A 5th support socket (6-link equivalent) is a massive 30–40%+ damage multiplier, AND sockets persist when leveling with Uncut Gems!",
        actions: [
          "If your defences/weapon are already solid and you love your main skill, click it straight onto your main gem (skips 2 → 5 directly!).",
          "If you're dying in T5 maps with uncapped resists, sell it on Ange and fix your entire build first."
        ],
        pitfall: "Never Gem Reshape a 5-socket gem — Reshaping resets support sockets back to baseline 2!"
      },
      endgame: {
        verdict: "USE ON CORE SKILL(S) / SELL EXTRAS",
        cls: "verdict-equip",
        why: "In T15+ Endgame, getting 5 support sockets on your primary damage skill (or key Item-Granted Skill, 0.5.0+) is mandatory.",
        actions: [
          "Apply directly to your main uncorrupted Skill Gem (works on Item-Granted Skills too!).",
          "Sell extra Perfect Jeweller's Orbs on Ange's Currency Exchange."
        ],
        pitfall: "Cannot be 3-to-1 crafted from Greater Jeweller's Orbs — farm Lv 65+ maps or buy directly."
      }
    }
  },
  {
    id: "greater-jeweller",
    label: "Greater Jeweller's Orb",
    tooltipKey: "greater-jewellers-orb",
    tier: "Tier 4 (4 Sockets)",
    stages: {
      campaign: {
        verdict: "USE ON MAIN SKILL!",
        cls: "verdict-equip",
        why: "Drops from Lv 45+; unlocking a 4th support socket (5-link) on your main damage skill makes late Campaign and Act 6 bosses dramatically smoother.",
        actions: [
          "Click directly onto your locked-in main damage Skill Gem (can skip directly from 2 → 4!).",
          "Sockets persist permanently as you upgrade the gem with higher-level Uncut Skill Gems."
        ],
        pitfall: "Don't waste your first Greater Jeweller's on a low-impact utility buff."
      },
      "early-maps": {
        verdict: "USE ON MAIN & SECONDARY SKILLS",
        cls: "verdict-equip",
        why: "A 4-socket main skill comfortably clears T1–T15 maps on a budget.",
        actions: [
          "Upgrade your main damage skill and key Spirit/Meta setups to 4 support sockets.",
          "Sell extras on Ange once your core gems are 4-socketed."
        ],
        pitfall: "Remember: 3× Greater Jeweller's CANNOT be combined into a Perfect Jeweller's at the Forgemaster's Bench."
      },
      endgame: {
        verdict: "USE FREELY ON UTILITY / SELL SURPLUS",
        cls: "verdict-equip",
        why: "Affordable workhorse in Endgame for rounding out Spirit/Meta/movement links; liquidate extras on Ange.",
        actions: [
          "Socket up supporting skills or batch-sell extras on Ange's Currency Exchange."
        ],
        pitfall: "Skip straight to Perfect Jeweller's if you already plan to 5-socket a fresh skill gem."
      }
    }
  },
  {
    id: "lesser-jeweller",
    label: "Lesser Jeweller's Orb",
    tooltipKey: "lesser-jewellers-orb",
    tier: "Tier 1 (3 Sockets)",
    stages: {
      campaign: {
        verdict: "USE FREELY!",
        cls: "verdict-equip",
        why: "Drops commonly from Lv 25+. Getting 3 support sockets (4-link) on your active skills is one of the biggest free DPS spikes in the campaign.",
        actions: [
          "Immediately upgrade your main clear skill, single-target skill, and core Spirit buffs from 2 → 3 sockets."
        ],
        pitfall: "Hoarding Lesser Jeweller's Orbs hoping to 3-to-1 craft them into Greater orbs — 3-to-1 Jeweller upgrades DO NOT EXIST!"
      },
      "early-maps": {
        verdict: "USE FREELY!",
        cls: "verdict-equip",
        why: "Dirt cheap pocket change — socket every active and utility skill you touch to 3 sockets.",
        actions: ["Click on any 2-socket skill gem without hesitation."],
        pitfall: "Skip Lesser if you're immediately applying a Greater or Perfect Jeweller's Orb (they set sockets directly)."
      },
      endgame: {
        verdict: "USE FREELY (OR HIDE ON UBER-STRICT FILTER)",
        cls: "verdict-equip",
        why: "Near-zero unit value in T15+ Endgame; great for testing new skills or alts.",
        actions: ["Keep a small stack of 20 in your Currency Tab and ignore extras on strict loot filters."],
        pitfall: "None — spend freely!"
      }
    }
  },
  {
    id: "fracturing",
    label: "Fracturing Orb",
    tooltipKey: "fracturing-orb",
    tier: "Tier 5 (~3.5–5+ Div)",
    stages: {
      campaign: {
        verdict: "HOLD OR SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "Fracturing Orbs are multi-Divine Tier 5 endgame crafting anchors (~3.5–5+ Divines in Week 3 of 1.0.1).",
        actions: ["Stash safely and sell on Ange's Currency Exchange to buy an entire endgame build!"],
        pitfall: "Missing a 1-in-4 Fracture wipes hours of farming in 1 click."
      },
      "early-maps": {
        verdict: "HOLD OR SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "Selling 1 Fracturing Orb (~3.5–5+ Divines) funds massive guaranteed upgrades across every slot on '/' The Market.",
        actions: ["Liquidate via Ange unless you already own an ilvl 82+ Exceptional base with 2+ T1 chase mods."],
        pitfall: "Patch 1.0.0 Trap: Desecrated modifiers DO NOT count toward the 4-ordinary-mod minimum!"
      },
      endgame: {
        verdict: "USE ONLY ON ILVL 81–82+ CHASE BASES (OR SELL)",
        cls: "verdict-craft",
        why: "High-variance endgame crafting starter. Only worth clicking when 1–2 T1 chase mods give you a 25%–50% hit rate worth far more than the orb.",
        actions: [
          "Ensure ≥4 ordinary fracturable mods (Desecrated mods don't count!), Divine your chase roll first if needed, and ensure it isn't already Fractured/Corrupted."
        ],
        pitfall: "Remember Varric's Reforging Bench (1.0.0 Forgemarks/Bloodvials) also creates Fractured mods — compare costs first!"
      }
    }
  },
  {
    id: "vaal",
    label: "Vaal Orb",
    tooltipKey: "vaal-orb",
    tier: "Tier 2 (Corruption)",
    stages: {
      campaign: {
        verdict: "SAVE (OR VAAL SPARE GEMS ONLY)",
        cls: "verdict-craft",
        why: "Corrupting equipped campaign gear can brick your only good weapon or lock you out of adding sockets/quality.",
        actions: [
          "Save Vaal Orbs for endgame Waystones (T15 → T16) or cheap duplicate 20% Q Skill Gems.",
          "Great PoE2 quirk: Corrupted Skill Gems CAN still be leveled with Uncut Skill Gems!"
        ],
        pitfall: "Never Vaal an equipped piece of gear you cannot immediately afford to replace!"
      },
      "early-maps": {
        verdict: "USE SELECTIVELY (DUPLICATE GEMS & CHEAP UNIQUES)",
        cls: "verdict-craft",
        why: "Awesome for chasing +1 Socket or 1.22× rolls on cheap duplicate Uniques, +Quality on Charms, or Lv 21 Skill Gems.",
        actions: [
          "Finish Quality, Sockets, Runes, and Affixes BEFORE clicking a Vaal Orb.",
          "Note: Omen of Corruption was drop-disabled in Patch 0.5.0 — do not hunt for it in 1.0.1!"
        ],
        pitfall: "Do not Vaal your one-and-only main chest or amulet without a backup!"
      },
      endgame: {
        verdict: "USE FREELY ON T15 WAYSTONES & FINISHED DUPLICATES",
        cls: "verdict-equip",
        why: "Primary way to create Tier 16 Waystones from Tier 15s, push Charms toward 23% Q (check 0.1s truncation!), and prep gems for Crystallised Corruption.",
        actions: [
          "Alchemy/Exalt T15 Waystones first, then Vaal for T16s.",
          "Vaal 20% Q spare Skill Gems chasing 23% Q or +1 Level before using Uncut Lv 20 Gems."
        ],
        pitfall: "Rolling '+1 Socket' on an already-5-socket gem produces zero change."
      }
    }
  },
  {
    id: "vaal-infusers",
    label: "4 Split Vaal Infusers",
    tooltipKey: "vaal-blacksmiths-infuser",
    tier: "Tier 5 (+10% Over-Quality)",
    stages: {
      campaign: {
        verdict: "HOLD OR SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "Atziri's Temple Vaal Infusers (Blacksmith's, Armourer's, Arcanist's, Catalysing) are Tier 5 min-max tools priced around endgame crafters.",
        actions: ["Sell via Ange's Exchange for huge starter currency!"],
        pitfall: "Using an Infuser on leveling gear wastes multi-Exalt/Divine endgame value."
      },
      "early-maps": {
        verdict: "SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "Pushing a mid-tier chest from 20% → 25% adds far less power than selling the Infusers to buy an upgraded endgame base.",
        actions: ["Liquidate all 4 split Infuser types on Ange until your build is running T15+ comfortably."],
        pitfall: "Don't forget: Vaal Infusers carry escalating Corruption chance (though failure is non-bricking — it only stamps Corrupted)."
      },
      endgame: {
        verdict: "INFUSE BLANK BASES FIRST — OR SELL",
        cls: "verdict-craft",
        why: "Reaching uncorrupted 30% Quality (or 50% on Serle's Grit maces / 34%+ Catalysing Amulets) is huge for mirror/endgame crafting.",
        actions: [
          "Always infuse blank or cheap maxed (20%) bases BEFORE pouring Divines into affixes so a Corruption hit doesn't ruin a finished craft.",
          "Remember: Runeforge at Verisium Anvil BEFORE Infusing (Runeforging wipes quality!)."
        ],
        pitfall: "Community tests show ~9%–15% cumulative odds of hitting uncorrupted 30% — budget accordingly!"
      }
    }
  },
  {
    id: "gcp",
    label: "Gemcutter's Prism (GCP)",
    tooltipKey: "gemcutters-prism",
    tier: "Tier 2 (+5% per Prism)",
    stages: {
      campaign: {
        verdict: "SAVE FOR PERMANENT MAIN SKILL",
        cls: "verdict-craft",
        why: "Each GCP adds +5% Quality (only 4 GCPs = 20%!), AND Quality persists when leveling with Uncut Skill Gems — super efficient once you lock in your main skill.",
        actions: [
          "Use 4 GCPs on your main Active Skill if you plan to carry it into maps.",
          "Hold off if you're still experimenting with different skills."
        ],
        pitfall: "Support Gems cannot take GCPs, and Gem Reshaping strips ALL Quality!"
      },
      "early-maps": {
        verdict: "USE ON CORE ACTIVE, SPIRIT & META GEMS",
        cls: "verdict-equip",
        why: "4 GCPs maxes a core skill to 20% Quality — one of the highest DPS/utility-per-Exalt upgrades in early maps.",
        actions: [
          "Max your main damage gem first, then your strongest Spirit & Meta gems.",
          "Sell surplus GCPs on Ange once your main gems hit 20%."
        ],
        pitfall: "Double-check each gem's exact quality bonus (hover in-game) before spending 4 GCPs on a minor utility gem."
      },
      endgame: {
        verdict: "USE ON CORE & VAAL-PROJECT GEMS / SELL EXTRAS",
        cls: "verdict-equip",
        why: "Essential for prepping batches of 20% Q spare gems to Vaal for 23% Q / Lv 21.",
        actions: ["Max any new build gems or batch-sell extras via Ange."],
        pitfall: "Never use GCPs on a gem you intend to Gem Reshape."
      }
    }
  },
  {
    id: "lesser-essence",
    label: "Lesser / Normal / Greater Essence",
    tooltipKey: "upgrade-essences",
    tier: "Tier 1–2 (Magic → Rare)",
    stages: {
      campaign: {
        verdict: "USE FREELY ON 2-MOD MAGIC BASES!",
        cls: "verdict-equip",
        why: "Lesser & Normal Essences are guaranteed-stat campaign workhorses — hoarding them only slows your Acts 1–6 leveling.",
        actions: [
          "ALWAYS click an Orb of Augmentation on a good 1-mod Magic base first so it enters Rare with 2 good Magic mods + 1 guaranteed Essence mod!",
          "Use Greater Essences on strong late-campaign bases or sell popular ones on Ange."
        ],
        pitfall: "Never try to click Lesser/Normal/Greater Essences on White or Rare items — since Patch 0.3.0 they upgrade MAGIC → RARE ONLY!"
      },
      "early-maps": {
        verdict: "USE ON GOOD ILVL 75+ MAGIC BASES / SELL SURPLUS",
        cls: "verdict-craft",
        why: "Awesome for converting clean 2-mod Magic (Tier 4–5) drops into 3-mod Rare starters.",
        actions: [
          "Remember the Patch 0.5.0 1-Crafted-Modifier Cap (shared with Alloys & Jewel Liquid crafts).",
          "Sell unwanted stacks on Ange instead of blindly feeding 3× Greater Essences into the Forgemaster's Bench!"
        ],
        pitfall: "Watch out for the historic 3× Greater Essence Forgemaster's Bench downgrade trap — always inspect live preview!"
      },
      endgame: {
        verdict: "USE ON ILVL 82+ MAGIC BASES OR LIQUIDATE",
        cls: "verdict-craft",
        why: "Greater Essences remain clean Magic → Rare starters on Exceptional/high-ilvl bases; Perfect & Corrupted Essences swap mods on Rares.",
        actions: [
          "Pair Perfect / Corrupted Essences (Horror 60%, Breach, Bloodbound, Sanguar) with Omen of Sinistral/Dextral Crystallisation."
        ],
        pitfall: "Never stack an Essence Crafted Mod with an Alloy Crafted Mod — they share 1 single Crafted Mod slot!"
      }
    }
  },
  {
    id: "masterwork-rune",
    label: "Masterwork Rune",
    tooltipKey: "masterwork-rune",
    tier: "Tier 4 (Money-Saver!)",
    stages: {
      campaign: {
        verdict: "SAVE FOR ENDGAME GEAR!",
        cls: "verdict-hold-sell",
        why: "Drops from Level 37+ and upgrades any already-socketed Greater Rune directly into a Perfect Rune in place!",
        actions: [
          "Save it until you have a long-term endgame weapon or chest — never burn it on Act 5 leveling gear you'll replace in 2 hours."
        ],
        pitfall: "Never buy loose Perfect Runes on Ange — socket a cheap Greater Rune + Masterwork Rune instead!"
      },
      "early-maps": {
        verdict: "SAVE FOR KEEPER GEAR (OR SELL ON ANGE)",
        cls: "verdict-craft",
        why: "Huge money-saver once you equip a real endgame weapon/armour, or quick profit if sold on Ange.",
        actions: [
          "Socket a cheap Greater Rune into your keeper gear, then click your Masterwork Rune onto that occupied socket to upgrade it to Perfect!"
        ],
        pitfall: "Remember: overwriting an upgraded Perfect Rune later destroys it unless you destroy the gear with an Orb of Extraction."
      },
      endgame: {
        verdict: "USE IN-PLACE ON KEEPER GEAR!",
        cls: "verdict-equip",
        why: "Cheapest way in Patch 1.0.1 to install Perfect Runes across your endgame weapons and armour.",
        actions: [
          "Buy Greater Runes + Masterwork Runes rather than paying the Orb-of-Extraction premium on loose Perfect Runes."
        ],
        pitfall: "Confirm your item is not being replaced before masterworking its sockets."
      }
    }
  },
  {
    id: "amelioration",
    label: "Omen of Amelioration",
    tooltipKey: "omen-of-amelioration",
    tier: "Tier 4 (XP Shield)",
    stages: {
      campaign: {
        verdict: "SAVE FOR LEVEL 90+ (OR SELL EARLY)",
        cls: "verdict-craft",
        why: "Campaign XP penalties are tiny and easy to recover — Omen of Amelioration shines at Level 90+ where a single death wipes hours of mapping!",
        actions: ["Stash it for late Endgame, or sell on Ange early if you need Exalts right now."],
        pitfall: "Don't leave it toggled ON (red border) during cheap campaign deaths."
      },
      "early-maps": {
        verdict: "HOLD FOR LV 90+ / PINNACLE BOSSES",
        cls: "verdict-craft",
        why: "In Lv 70–85 maps, XP flows fast enough that you don't need to burn an Omen on minor deaths.",
        actions: ["Bank 2–3 in your stash for when you hit Lv 90+ or attempt 1-attempt Citadels."],
        pitfall: "1-Combat-Omen-Per-Instance Warning: NEVER run Omen of Resurgence alongside Amelioration!"
      },
      endgame: {
        verdict: "MUST-HAVE AT LV 90+ (TOGGLE RED BORDER ON!)",
        cls: "verdict-equip",
        why: "Prevents 75% of XP loss on death — essential insurance when pushing Lv 92–100 or juiced T15–T16 maps!",
        actions: [
          "Keep 1 in your inventory (NOT stash) and right-click it for the glowing red active border.",
          "Make sure Omen of Resurgence / Refreshment are OFF so they don't steal your map's 1-combat-Omen trigger!"
        ],
        pitfall: "If Resurgence triggers on Low Life in a map, Amelioration is BLOCKED for the rest of that instance!"
      }
    }
  },
  {
    id: "chase-omens",
    label: "Omen of Whittling / Chase Omen",
    tooltipKey: "omen-of-whittling",
    tier: "Tier 5 (Crafting Omens)",
    stages: {
      campaign: {
        verdict: "HOLD OR SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "Chase Ritual/Abyss Omens (Whittling, Sinistral/Dextral Erasure/Annulment/Crystallisation, Light, Sanctification) are priced around multi-Divine endgame crafting.",
        actions: ["Sell on Ange's Currency Exchange in Act 4 to buy massive guaranteed gear upgrades."],
        pitfall: "Don't accidentally leave a crafting Omen toggled active (red border) in your inventory while clicking random orbs!"
      },
      "early-maps": {
        verdict: "SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "One chase Omen drop from Ritual can fund multiple endgame slots immediately.",
        actions: ["Price-check via Ctrl + Click Ange (check Stock & Competing Offers!) and liquidate for Exalts/Divines."],
        pitfall: "Watch out for low-liquidity scam ratios on niche Omens — verify against poe2scout.com!"
      },
      endgame: {
        verdict: "USE IN PLANNED RECIPES — OR SELL",
        cls: "verdict-craft",
        why: "The backbone of deterministic T15+ crafting once you have a high-ilvl Fractured or Exceptional base.",
        actions: [
          "Whittling: verify exact mod required level on poe2db.tw first.",
          "Sanctification: finish Quality, Catalysts, Sockets, Runes, and Anoint BEFORE clicking Divine!"
        ],
        pitfall: "Remember: 8 old Omens (Homogenising, Recombination, Corruption, 4 Waystone Chaotic) are removed/disabled — ignore outdated guides!"
      }
    }
  },
  {
    id: "ancient-bloodvial",
    label: "Ancient Bone / Bloodvial / Breach Essence",
    tooltipKey: "bloodvials-conquerors",
    tier: "Tier 5 (Endgame Finishers)",
    stages: {
      campaign: {
        verdict: "HOLD OR SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "Ancient Bones (min mod lvl 40), Conquerors Bloodvials (ilvl 65+ Suffix Bloodforged), and Essence of the Breach (Fractured +20% Max Q) are pure endgame chase items.",
        actions: ["Stash safely and sell on Ange once unlocked to turbocharge your build."],
        pitfall: "Bloodvials cannot be used below ilvl 65 or on already-Fractured items."
      },
      "early-maps": {
        verdict: "SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "Far more profitable to sell to T15+ crafters than to burn on mid-tier ilvl 70 gear.",
        actions: ["Liquidate via Ange and upgrade your main gear on '/' The Market."],
        pitfall: "Remember: Varric's Reforging Bench is ONE-SHOT per unfractured Rare item!"
      },
      endgame: {
        verdict: "USE ON ILVL 81–82+ KEEPER BASES (OR SELL)",
        cls: "verdict-craft",
        why: "Unlocks endgame-exclusive power: Bloodvial of Sevira extra Charm slots, Fractured +20% Max Quality jewellery, and culled Lv 40+ Lich unveils!",
        actions: [
          "Remember: An item can hold 1 Crafted Mod (Essence/Alloy) AND 1 Desecrated Mod (Abyssal Bone) at the same time!",
          "Use Omen of Light + Annulment to safely reset a bad Well of Souls unveil."
        ],
        pitfall: "Desecrated mods do NOT count toward Fracturing Orb's 1.0.0 minimum of 4 ordinary mods."
      }
    }
  },
  {
    id: "temple-gambles",
    label: "Architect's / Cultivation / Siphoner",
    tooltipKey: "architects-orb",
    tier: "Tier 5 (Temple Gambles)",
    stages: {
      campaign: {
        verdict: "HOLD OR SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "Atziri's Temple double-corruption and Unique-cultivation currencies are ultra-high-variance endgame gambles (Architect's & Crystallised Corruption have a 50% DESTROY risk!).",
        actions: ["Sell on Ange's Currency Exchange for safe, guaranteed build power."],
        pitfall: "Architect's Orb has a 50% chance to completely delete ('poof') your Corrupted item!"
      },
      "early-maps": {
        verdict: "ALWAYS SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "You cannot afford to destroy or brick equipped gear in early maps — min-maxers will gladly pay top currency for these.",
        actions: ["Sell all Architect's Orbs, Vaal Cultivation Orbs, Vaal Siphoners, and Crystallised Corruptions via Ange."],
        pitfall: "Do not gamble your only good Ring/Amulet with Vaal Siphoner or Unique with Vaal Cultivation Orb!"
      },
      endgame: {
        verdict: "SELL — OR MIN-MAX SPARE DUPLICATES ONLY",
        cls: "verdict-craft",
        why: "Only worth clicking once your main build is finished and you are chasing Lv 21/23% gems, Cultivated Vaal Uniques, or 110%-max jewellery.",
        actions: [
          "For Crystallised Corruption: start from a 23% Q corrupted gem to eliminate the Quality bucket and boost +1 Level odds!",
          "Only use Architect's Orb on Corrupted items you can afford to see destroyed."
        ],
        pitfall: "Never click Architect's Orb on an irreplaceable mirror-tier item without checking secondary outcome bounds!"
      }
    }
  },
  {
    id: "lock-mirror",
    label: "Hinekora's Lock / Mirror of Kalandra",
    tooltipKey: "mirror-of-kalandra",
    tier: "Tier 6 (Mythic Jackpot!)",
    stages: {
      campaign: {
        verdict: "STOP! STASH & PRICE-CHECK — NEVER CLICK!",
        cls: "verdict-hold-sell",
        why: "Congratulations — you hit a literal lottery jackpot worth ~540–630+ Divines (Lock) or ~3,000–3,400+ Divines (Mirror) in Patch 1.0.1!",
        actions: [
          "Put it immediately in a safe Stash Tab away from your everyday orbs.",
          "Check live rates on Ange's Currency Exchange AND poe2scout.com before making ANY trade — never accept unsolicited private whisper lowballs!"
        ],
        pitfall: "Accidentally right-clicking a Hinekora's Lock or Mirror on leveling gear is the saddest misclick in ARPG history!"
      },
      "early-maps": {
        verdict: "STOP! SELL ON ANGE — FUND EVERYTHING!",
        cls: "verdict-hold-sell",
        why: "Worth hundreds to thousands of Divines — easily funds multiple complete endgame builds for the entire league.",
        actions: [
          "Verify live exchange spread and Stock carefully on Ange + poe2scout.com.",
          "Sell cleanly via Ange's Currency Exchange (zero trade-window scam risk!)."
        ],
        pitfall: "Never fall for direct-trade 'swap' scams — Ange's Currency Exchange is 100% automated and scam-proof!"
      },
      endgame: {
        verdict: "SELL FOR HUNDREDS/THOUSANDS OF DIVINES — OR MIRROR SERVICE",
        cls: "verdict-hold-sell",
        why: "Only spend a Hinekora's Lock on mirror-tier crafting projects, or spend a Mirror of Kalandra to copy a server-best item via mirror service.",
        actions: [
          "Lock reminder: ANY change to the item (even 1 Whetstone!) consumes Hinekora's foresight.",
          "Mirror reminder: Confirmed NO Mirror Shards exist in live PoE2 1.0.1!"
        ],
        pitfall: "Double-check every zero on the Exchange ratio before clicking Place Order!"
      }
    }
  }
];

/* ==========================================================================
   Section 4: Conversion & Disassembly Datasets (Shards, Forgemaster, Ladder, Floors)
   ========================================================================== */
window.LIVE_SHARDS_DATA = [
  {
    shard: ct("transmutation-shard", "Transmutation Shard"),
    ratio: "10 → 1",
    result: ct("orb-of-transmutation", "Orb of Transmutation"),
    farm: "<strong>Disenchant</strong> Magic (Blue) items at <strong>Una</strong>, <strong>Zarka</strong>, <strong>Servi</strong>, or <strong>Rog</strong> (Act 4 Kingsmarch) → <strong>1</strong> shard."
  },
  {
    shard: ct("regal-shard", "Regal Shard"),
    ratio: "10 → 1",
    result: ct("regal-orb", "Regal Orb"),
    farm: "<strong>Disenchant</strong> Rare (Yellow) items → <strong>1</strong> shard (3–5 mods) or <strong>2</strong> shards (6+ mods)."
  },
  {
    shard: ct("chance-shard", "Chance Shard"),
    ratio: "10 → 1",
    result: ct("orb-of-chance", "Orb of Chance"),
    farm: "<strong>Disenchant</strong> unwanted Uniques → <strong>1</strong> shard (<strong>2</strong> on multi-mod Uniques). <em>Never Salvage Uniques!</em>"
  },
  {
    shard: ct("artificers-shard", "Artificer's Shard"),
    ratio: "10 → 1",
    result: ct("artificers-orb", "Artificer's Orb"),
    farm: `${ct("salvage-bench", "Salvage Bench")} (Act 1 Renly) on socketed gear (incl. <strong>Corrupted</strong>!) → <strong>1</strong> shard per Augment socket.`
  }
];

window.LIQUID_EMOTION_LADDER = [
  { tier: 1, name: "Diluted Liquid Ire", group: "Diluted" },
  { tier: 2, name: "Diluted Liquid Guilt", group: "Diluted" },
  { tier: 3, name: "Diluted Liquid Greed", group: "Diluted" },
  { tier: 4, name: "Liquid Paranoia", group: "Standard" },
  { tier: 5, name: "Liquid Envy", group: "Standard" },
  { tier: 6, name: "Liquid Disgust", group: "Standard" },
  { tier: 7, name: "Liquid Despair", group: "Standard" },
  { tier: 8, name: "Concentrated Liquid Fear", group: "Concentrated" },
  { tier: 9, name: "Concentrated Liquid Suffering", group: "Concentrated" },
  { tier: 10, name: "Concentrated Liquid Isolation", group: "Concentrated" }
];

window.FORGEMASTER_BENCH_DATA = [
  {
    input: `<strong>3× identical Runes</strong> (${ct("runes-tiers", "Lesser / Normal")})`,
    allowed: "yes",
    badge: "YES · UPGRADE",
    result: "<code>3 Lesser → 1 Normal</code> · <code>3 Normal → 1 Greater</code>",
    watchout: `<strong>Perfect Runes</strong> do NOT come from 3-to-1 — upgrade a socketed Greater Rune in place with a ${ct("masterwork-rune")}!`
  },
  {
    input: `<strong>3× identical ${ct("liquid-emotions-ladder", "Liquid Emotions")}</strong> (10-step ladder)`,
    allowed: "yes",
    badge: "YES · UPGRADE",
    result: "Steps up +1 Tier (<code>Diluted Ire → Concentrated Isolation</code>)",
    watchout: "Exponential (3<sup>9</sup> = <strong>19,683</strong> Ire = 1 Isolation) — trade on Ange instead of climbing &gt;2 tiers! <em>(Waystone instilling removed 0.4.0.)</em>"
  },
  {
    input: "<strong>3× same-tier uncorrupted Waystones</strong>",
    allowed: "yes",
    badge: "YES · UPGRADE",
    result: "<code>1× Waystone</code> of <strong>+1 Tier</strong>",
    watchout: "Corrupted Waystones are rejected. Great paired with Doryani's Gold Waystone shop!"
  },
  {
    input: `<strong>3× identical Standard ${ct("standard-catalysts", "Catalysts")} or ${ct("soul-cores", "Soul Cores")}</strong>`,
    allowed: "yes",
    badge: "YES · REROLL",
    result: "<code>1× random</code> Catalyst or Soul Core",
    watchout: "Check Ange first! Verify Refined Catalysts in live bench preview before assuming 3-to-1."
  },
  {
    input: `<strong>3× identical ${ct("upgrade-essences", "Essences")}</strong>`,
    allowed: "warn",
    badge: "REROLL · CHECK PREVIEW",
    result: "Rerolls (historic ~1–2.5% upgrade + <code>3× Greater</code> downgrade trap!)",
    watchout: "<strong>ALWAYS check live output preview!</strong> Sell unwanted Essences on Ange instead."
  },
  {
    input: "<strong>3× identical uncorrupted Gear / Uniques / Jewels / Flasks / Charms</strong>",
    allowed: "yes",
    badge: "YES · FRESH ROLL",
    result: "<code>1× fresh rolled copy</code> (3 identical Uniques = pseudo-Divine!)",
    watchout: "<strong>CRITICAL:</strong> Output gear inherits the <strong>LOWEST ilvl</strong> of the 3 inputs! Corrupted items rejected."
  },
  {
    input: `<strong>Core Tiered Orbs</strong> (${ct("orb-of-transmutation", "Transmute/Aug/Regal/Exalt/Chaos")})`,
    allowed: "no",
    badge: "NO 3-TO-1!",
    result: "<strong>Cannot be 3-to-1 upgraded to Greater / Perfect</strong>",
    watchout: "Drop natively in maps or convert via Ange's Currency Exchange."
  },
  {
    input: `<strong>${ct("lesser-jewellers-orb", "Jeweller's Orbs")}</strong> (Lesser / Greater / Perfect)`,
    allowed: "no",
    badge: "NO 3-TO-1!",
    result: "<strong>Cannot be 3-to-1 upgraded!</strong>",
    watchout: "#1 beginner myth! Drop natively (Lv 25 / 45 / 65+) or buy on Ange."
  },
  {
    input: `<strong>300× Breach Splinters</strong> → ${ct("breachstone-loop", "Revelatory Wombgift")}`,
    allowed: "yes",
    badge: "DIRECT 300-STACK",
    result: `Mature in ${ct("genesis-tree")} (+ Hiveblood) → <strong>1× Breachstone</strong>`,
    watchout: "Used on <strong>Atlas Breach Domains</strong> → <em>Xesht</em>. <strong>The Realmgate was REMOVED in 0.5.0!</strong>"
  },
  {
    input: `<strong>300× ${ct("simulacrum-loop", "Simulacrum Splinters")}</strong>`,
    allowed: "yes",
    badge: "DIRECT 300-STACK",
    result: "<strong>1× Simulacrum</strong> (applied to 100% Delirious Atlas Map)",
    watchout: "7-wave gauntlet (<em>Kosis &amp; Omniphobia</em>); Patch 1.0.0 drops splinters mid-encounter."
  }
];

window.TIERED_ORBS_MATRIX = [
  { orb: ct("orb-of-transmutation"), stack: "40", std: "Lvl 1+", greater: "44", perfect: "70", effect: "Normal (White) → Magic (Blue) with 1 random mod" },
  { orb: ct("orb-of-augmentation"), stack: "30", std: "Lvl 1+", greater: "44", perfect: "70", effect: "Adds 2nd random mod to a 1-mod Magic item" },
  { orb: ct("regal-orb"), stack: "20", std: "Lvl 1+", greater: "35", perfect: "50", effect: "Magic → Rare (keeps existing mods + adds 1)" },
  { orb: ct("exalted-orb"), stack: "20", std: "Lvl 1+", greater: "35", perfect: "50", effect: "Adds 1 random mod to Rare (max 6 gear / 4 Jewel)" },
  { orb: ct("chaos-orb"), stack: "20", std: "Lvl 1+", greater: "35", perfect: "50", effect: "<strong>Removes 1 random non-fractured mod + adds 1 mod</strong>" },
  { orb: ct("orb-of-alchemy"), stack: "20", std: "Lvl 1+", greater: "None", perfect: "None", effect: "Normal <strong>OR Magic</strong> (0.3.1+) → 4-mod Rare (<strong>DISCARDS Magic mods!</strong>)" }
];

/* ==========================================================================
   Section 5: Complete Searchable Currency Encyclopedia (Core + 9 Specialized Families)
   ========================================================================== */
window.CURRENCY_ENCYCLOPEDIA_DATA = [
  /* --- Core & Tiered --- */
  {
    group: "core",
    tier: "Tier 1",
    tierClass: "tier-pill-1",
    name: ct("scroll-of-wisdom"),
    stack: "40",
    targets: "Unid Magic / Rare / Unique",
    effect: "Identifies 1 item. In town, <strong>Ctrl + Left-Click</strong> The Hooded One or Doryani for FREE mass-ID!",
    status: "Active 1.0.1"
  },
  {
    group: "core",
    tier: "Tier 1–4",
    tierClass: "tier-pill-2",
    name: `${ct("orb-of-transmutation")} &amp; ${ct("orb-of-augmentation")}`,
    stack: "40 / 30",
    targets: "Normal / 1-Mod Magic",
    effect: "Normal → Magic (1 mod) &amp; 1-Mod → 2-Mod Magic. <strong>Greater Min Lvl 44 · Perfect Min Lvl 70</strong>. No 3-to-1 upgrade.",
    status: "Tiered 0.3.0+"
  },
  {
    group: "core",
    tier: "Tier 1–4",
    tierClass: "tier-pill-2",
    name: ct("regal-orb"),
    stack: "20",
    targets: "Magic Gear / Jewels / Waystones",
    effect: "Magic → Rare keeping existing mods + adding 1 mod. <strong>Greater Min Lvl 35 · Perfect Min Lvl 50</strong>. (NOT Flasks/Charms!)",
    status: "Tiered 0.3.0+"
  },
  {
    group: "core",
    tier: "Tier 2",
    tierClass: "tier-pill-2",
    name: ct("orb-of-alchemy"),
    stack: "20",
    targets: "Normal OR Magic (0.3.1+)",
    effect: "Turns Normal or Magic straight into a 4-mod Rare (<strong>discards existing Magic mods!</strong>). <strong>NO Greater/Perfect variants!</strong>",
    status: "0.3.1 Updated"
  },
  {
    group: "core",
    tier: "Tier 3–5",
    tierClass: "tier-pill-3",
    name: `${ct("exalted-orb")} (Std / Greater / Perfect)`,
    stack: "20",
    targets: "Rare w/ Open Affix Slot",
    effect: "Adds 1 random mod. <strong>Standard Exalt = PoE2's everyday '$1 Bill'!</strong> Greater (35) &amp; Perfect (50, ~2+ Div) cull low tiers.",
    status: "Trade Backbone"
  },
  {
    group: "core",
    tier: "Tier 4–5",
    tierClass: "tier-pill-4",
    name: `${ct("chaos-orb")} (Std / Greater / Perfect)`,
    stack: "20",
    targets: "Rare (≥1 Non-Fractured Mod)",
    effect: "<strong>Removes 1 random non-fractured mod + adds 1 mod</strong> (NOT a full wipe!). Greater (35) / Perfect (50). ~14–25 Std ≈ 1 Div.",
    status: "Redesigned PoE2"
  },
  {
    group: "core",
    tier: "Tier 4",
    tierClass: "tier-pill-4",
    name: ct("orb-of-annulment"),
    stack: "20",
    targets: "Magic or Rare (≥1 Non-Fractured)",
    effect: "Removes 1 random non-fractured mod (never downgrades rarity — can leave 0-mod Rare/Magic!). Pairs w/ Sinistral/Dextral &amp; Light.",
    status: "Active 1.0.1"
  },
  {
    group: "core",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("divine-orb"),
    stack: "10",
    targets: "Magic, Rare, or Unique",
    effect: "<strong>PoE2's '$100 Bill'</strong> (~300–420 Ex Week 3 1.0.1). Rerolls explicit numeric ranges within current tiers (Implicits need Omen of the Blessed).",
    status: "Macro Anchor"
  },
  {
    group: "core",
    tier: "Tier 2",
    tierClass: "tier-pill-2",
    name: ct("orb-of-chance"),
    stack: "10",
    targets: "Normal (White) World-Drop Base",
    effect: "Gambles White → world-drop Unique of exact base (preserves Exceptional Q/sockets!) OR destroys item. Boss Uniques CANNOT be Chanced!",
    status: "Active 1.0.1"
  },
  {
    group: "core",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("fracturing-orb"),
    stack: "20",
    targets: "Rare w/ ≥4 Ordinary Mods",
    effect: "Permanently locks 1 random ordinary mod in gold (~3.5–5+ Div). <strong>1.0.0 Rule: Desecrated mods do NOT count toward 4-mod min!</strong>",
    status: "1.0.0 Rule"
  },
  {
    group: "core",
    tier: "Tier 1–2",
    tierClass: "tier-pill-1",
    name: `5 Standard Quality Orbs (${ct("blacksmiths-whetstone", "Whetstone")} · ${ct("armourers-scrap", "Scrap")} · ${ct("arcanists-etcher", "Etcher")} · ${ct("glassblowers-bauble", "Bauble")} · ${ct("gemcutters-prism", "GCP")})`,
    stack: "20",
    targets: "Gear / Flasks / Skill Gems",
    effect: "1% more local Phys (Martial/Talismans) or Defences (Armour/<strong>Focuses</strong>); Etcher = caster granted skill (NOT Spirit); Bauble = Flasks ONLY (NOT Charms); <strong>GCP = +5%/prism</strong> (no Support Q).",
    status: "Active 1.0.1"
  },
  {
    group: "core",
    tier: "Tier 6",
    tierClass: "tier-pill-6",
    name: `${ct("hinekoras-lock")} &amp; ${ct("mirror-of-kalandra")}`,
    stack: "10",
    targets: "Unlocked Gear / Jewels / Gems",
    effect: "<strong>Lock (DropLv 46):</strong> Previews exact next orb result (~540–630+ Div). <strong>Mirror (DropLv 35):</strong> Clones non-Unique unlocked item (~3,000–3,400+ Div). <strong>NO Mirror Shards!</strong>",
    status: "Mythic Jackpot"
  },

  /* --- Vaal & Corruption --- */
  {
    group: "vaal",
    tier: "Tier 2",
    tierClass: "tier-pill-2",
    name: ct("vaal-orb"),
    stack: "20",
    targets: "Gear, Uniques, Gems, Waystones, Jewels, Flasks/Charms",
    effect: "Permanently Corrupts (+1 Socket Martial/Armour; ±10% Q 0–23% Caster/Flasks/<strong>ONLY Charm Q orb</strong>; 0.78×–1.22× Uniques; ±1 Lvl/Socket/23% Q Gems — still levelable!; T15→T16 Waystones).",
    status: "Active 1.0.1"
  },
  {
    group: "vaal",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: `4 Split Vaal Infusers (${ct("vaal-blacksmiths-infuser", "Blacksmith's")} · ${ct("vaal-armourers-infuser", "Armourer's")} · ${ct("vaal-arcanists-infuser", "Arcanist's")} · ${ct("vaal-catalysing-infuser", "Catalysing")})`,
    stack: "10",
    targets: "Already-Maxed Gear & Jewellery",
    effect: "Pushes already-maxed items <strong>+10% above max</strong> (20%→30%; 40% Serle's Grit→50%) with escalating non-bricking Corruption risk. No Flask/Gem Infuser exists.",
    status: "0.5.0 Split"
  },
  {
    group: "vaal",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("crystallised-corruption"),
    stack: "10",
    targets: "Already-Corrupted Skill Gem",
    effect: "Double-corrupts Corrupted Skill Gem (50% destroy vs. Twice-Corrupted eliminating prior buckets) — prime path to <strong>Lv 21 / 23% Q</strong>!",
    status: "Atziri's Temple"
  },
  {
    group: "vaal",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("architects-orb"),
    stack: "10",
    targets: "Already-Corrupted Gear or Jewels",
    effect: "Double-corrupts Corrupted Equipment/Jewels: 50% completely DESTROYS item vs. survives as <strong>Twice-Corrupted</strong>. Beginners should sell!",
    status: "Atziri's Temple"
  },
  {
    group: "vaal",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("vaal-cultivation-orb"),
    stack: "10",
    targets: "Corrupted Vaal Uniques / Any Unique",
    effect: "Replaces up to 2 mods on Corrupted Vaal Uniques with exclusive <em>Cultivated</em> mods, OR transforms any other Unique into a random Corrupted Unique of the same class.",
    status: "Atziri's Temple"
  },
  {
    group: "vaal",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("vaal-siphoner"),
    stack: "10",
    targets: "Corrupted Rare Rings & Amulets",
    effect: "Applies <em>'Bathing in Blood'</em> kill threshold → downgrades 1 random explicit tier while boosting &amp; randomizing remaining explicits up to <strong>110% of max tier</strong>!",
    status: "Atziri's Temple"
  },

  /* --- Jeweller & Sockets --- */
  {
    group: "sockets",
    tier: "Tier 1 / 4 / 5",
    tierClass: "tier-pill-4",
    name: `${ct("lesser-jewellers-orb", "Lesser")} · ${ct("greater-jewellers-orb", "Greater")} · ${ct("perfect-jewellers-orb", "Perfect Jeweller's Orb")}`,
    stack: "20",
    targets: "Uncorrupted Skill Gems & Item-Granted Skills (0.5.0+)",
    effect: "Sets Support Sockets directly to <strong>3 / 4 / 5</strong> (Drop Lvl 25 / 45 / 65). <strong>YES — skips 2 → 5 directly!</strong> Persists on Uncut leveling. <strong>NO 3-to-1 bench upgrade!</strong>",
    status: "0.2.0 / 0.5.0"
  },
  {
    group: "sockets",
    tier: "Tier 1",
    tierClass: "tier-pill-1",
    name: ct("artificers-orb"),
    stack: "20",
    targets: "Martial Wpns, Wands, Staves, Armour (incl. Focuses)",
    effect: "Adds 1 Augment Socket (max 2 on 2H/Body; 1 on 1H/Wand/non-Body). 10 Artificer's Shards = 1 Orb.",
    status: "Active 1.0.1"
  },
  {
    group: "sockets",
    tier: "Tier 2",
    tierClass: "tier-pill-2",
    name: ct("orb-of-extraction"),
    stack: "10",
    targets: "Gear w/ Non–Socket-Bound Augments",
    effect: "<strong>Permanently DESTROYS the gear</strong> to recover non–Socket-Bound Runes, Soul Cores, or Idols. Cannot recover Aldur's Legacy Socket-Bound runes!",
    status: "Active 1.0.1"
  },
  {
    group: "sockets",
    tier: "Tier 1",
    tierClass: "tier-pill-1",
    name: ct("four-live-shards", "4 Live Shards (Transmute · Regal · Chance · Artificer's)"),
    stack: "10",
    targets: "Auto-Combines 10 → 1 Orb",
    effect: "ONLY 4 currency Shards exist in live PoE2 1.0.1! Disenchant Magic/Rare/Unique (Una/Zarka/Servi/Rog) or Salvage socketed gear.",
    status: "ONLY 4 Live"
  },

  /* --- Essences & Alloys --- */
  {
    group: "essences-alloys",
    tier: "Tier 1–2",
    tierClass: "tier-pill-2",
    name: ct("upgrade-essences", "Lesser / Normal / Greater Essences"),
    stack: "20",
    targets: "MAGIC (Blue) Items ONLY!",
    effect: "Upgrades Magic → Rare w/ 1 guaranteed Crafted Modifier (always Augment to 2 Magic mods first!). Shares <strong>1-Crafted-Mod cap</strong>.",
    status: "0.3.0 Rework"
  },
  {
    group: "essences-alloys",
    tier: "Tier 4–5",
    tierClass: "tier-pill-5",
    name: `${ct("perfect-essences")} &amp; 5 Classic Corrupted (${ct("essence-of-hysteria", "Hysteria")} · ${ct("essence-of-horror", "Horror 60%")} · ${ct("essence-of-delirium", "Delirium")} · ${ct("essence-of-insanity", "Insanity")} · ${ct("essence-of-the-abyss", "Abyss")})`,
    stack: "20",
    targets: "RARE (Yellow) Items ONLY",
    effect: "Removes 1 random mod on Rare &amp; injects elite Crafted Mod. <strong>Essence of Horror = 60%</strong> socketed Augment effect (nerfed from 100%). Pair w/ Crystallisation Omens.",
    status: "1.0.1 Verified"
  },
  {
    group: "essences-alloys",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("essence-of-the-breach"),
    stack: "20",
    targets: "Rare Rings & Amulets ONLY",
    effect: "Injects <strong>Fractured +20% to Maximum Quality</strong> (Patch 1.0.0 Fractured upgrade!) pushing standard jewellery to 40% &amp; Breach Rings to 60%+.",
    status: "1.0.0 Fractured"
  },
  {
    group: "essences-alloys",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: `${ct("bloodbound-essence")} &amp; ${ct("essence-of-the-sanguar")}`,
    stack: "20",
    targets: "Rare Martial / Caster Weapons",
    effect: "<strong>Patch 1.0.1 Conquerors Essences:</strong> Bloodbound (Martial Crits → Corrupted Blood); Sanguar (Empowered Spells on Wands/Staves → Corrupted Blood).",
    status: "NEW 1.0.1"
  },
  {
    group: "essences-alloys",
    tier: "Tier 4–5",
    tierClass: "tier-pill-4",
    name: ct("alloys-overview", "13 Alloys (Runic / Aldur Alloys)"),
    stack: "20",
    targets: "RARE (Yellow) Items ONLY",
    effect: "Kalguuran Rare mod-swappers (<em>Runic → Celestial → Runebinder's / Runefather's</em>). Drop from Remnants &amp; Expedition Tablets (1.0.0c+). Share 1-Crafted-Mod cap; work w/ Crystallisation Omens (1.0.0+).",
    status: "0.5.0 / 1.0.0c"
  },

  /* --- Catalysts & Liquid Emotions --- */
  {
    group: "catalysts-emotions",
    tier: "Tier 2–4",
    tierClass: "tier-pill-4",
    name: `${ct("standard-catalysts", "13 Standard Catalysts")} &amp; ${ct("refined-catalysts", "13 Refined Catalysts")}`,
    stack: "20",
    targets: "Rings/Amulets (Std) · Jewels/Time-Lost (Refined)",
    effect: `Tag-specific Quality (incl. 0.5.2 ${ct("necrotic-catalyst", "Necrotic")} for Minions). <strong>NEVER Belts!</strong> Farmed <strong>exclusively via Genesis Tree</strong> (0.5.0+). Salvaging Catalyzed Rings/Amulets refunds Catalysts.`,
    status: "Genesis Tree"
  },
  {
    group: "catalysts-emotions",
    tier: "Tier 1–4",
    tierClass: "tier-pill-2",
    name: ct("liquid-emotions-ladder", "10 Standard Liquid Emotions (Ire → Isolation)"),
    stack: "20",
    targets: "Amulet Instilling (3) &amp; Rare Basic Jewels (1)",
    effect: "10-step 3-to-1 ladder (19,683 Diluted Ire = 1 Concentrated Isolation). <strong>Waystone Instilling REMOVED in 0.4.0!</strong> Jewel craft shares 1-Crafted-Mod cap.",
    status: "0.4.0 Updated"
  },
  {
    group: "catalysts-emotions",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: `${ct("potent-liquid-emotions", "3 Boss-Drop Potent Liquids")} (Melancholy · Ferocity · ${ct("potent-liquid-contempt", "Contempt")})`,
    stack: "20",
    targets: "Hidden Amulet Anoints &amp; Basic Jewels (50% Delirious!)",
    effect: `Drop from Humanoid / Beast / Construct Delirium bosses (NOT 3× Isolation!). Basic Jewel craft requires <strong>50% Delirious area</strong> (Contempt = +1 Affix Limit!). Unlocks ${ct("paragon-anoint", "Paragon &amp; Zarokh's Gift")}.`,
    status: "0.5.0 Boss Drops"
  },
  {
    group: "catalysts-emotions",
    tier: "Tier 4–5",
    tierClass: "tier-pill-5",
    name: ct("ancient-liquid-emotions", "13 Ancient Liquid Emotions"),
    stack: "20",
    targets: "Rare Time-Lost Jewels ONLY",
    effect: "Atlas-unlocked counterparts exclusively crafting Rare Time-Lost Jewels (e.g., Ancient Potent Melancholy upgrades radius; Contempt adds fractured extra affix slot). Cannot instill Amulets!",
    status: "0.5.0 Time-Lost"
  },

  /* --- Omens (Active & Removed) --- */
  {
    group: "omens",
    tier: "Tier 4–5",
    tierClass: "tier-pill-5",
    name: `Active Crafting Omens (${ct("omen-of-whittling", "Whittling")} · ${ct("omen-sinistral-dextral-erasure", "Erasure")} · ${ct("omen-sinistral-dextral-annulment", "Annulment")} · ${ct("omen-sinistral-dextral-exaltation", "Exaltation")} · ${ct("omen-catalysing-exaltation", "Catalysing")} · ${ct("omen-crystallisation", "Crystallisation")} · ${ct("omen-of-light", "Light")} · ${ct("omen-of-the-blessed", "Blessed")} · ${ct("omen-of-sanctification", "Sanctification")})`,
    stack: "1",
    targets: "Active in Inventory (Red Border)",
    effect: "<strong>Sinistral = Prefix · Dextral = Suffix.</strong> Includes Greater Exaltation, Coronation, Alchemy, Chance, Ancients, Abyssal Necromancy/Echoes/Putrefaction, and Lich Omens (Liege/Blackblooded/Sovereign).",
    status: "Active 1.0.1"
  },
  {
    group: "omens",
    tier: "Tier 4",
    tierClass: "tier-pill-4",
    name: `Active Survival &amp; Utility Omens (${ct("omen-of-amelioration", "Amelioration")} · ${ct("omen-of-resurgence", "Resurgence / Refreshment")} · ${ct("omen-of-gambling", "Gambling")} · ${ct("omen-of-bartering", "Bartering")})`,
    stack: "1",
    targets: "Active in Inventory (Red Border)",
    effect: "Amelioration (-75% death XP loss!), Resurgence/Refreshment (Low-Life refill), Gambling (50% free), Bartering (vendor Gold spike), Answered Prayers, Secret Compartments, Reinforcements. <strong>MAX 1 COMBAT OMEN PER ZONE!</strong>",
    status: "1/Zone Cap!"
  },
  {
    group: "omens",
    tier: "Tier 4–5",
    tierClass: "tier-pill-4",
    name: ct("expedition-sagas", "5 Expedition Sagas (Aldur's · Medved's · Vorana's · Uhtred's · Olroth's)"),
    stack: "1",
    targets: "Ocean Atlas Logbooks / Grand Expeditions",
    effect: "Omen-class Logbook modifiers guaranteeing Medved, Vorana, Uhtred, or <strong>Olroth, Origin of the Fall</strong> (or extra modifiers via Aldur's Saga)!",
    status: "0.5.0 Ocean"
  },
  {
    group: "omens",
    tier: "REMOVED",
    tierClass: "tier-pill-retired",
    name: `<span style="text-decoration:line-through;">8 Removed / Drop-Disabled Omens</span> (${ct("omen-of-corruption-removed", "Omen of Corruption")} · ${ct("removed-omens-suite", "Homogenising · Recombination · 4 Waystone Chaotic")})`,
    stack: "—",
    targets: "DO NOT HUNT IN 1.0.1!",
    effect: "<strong>Omen of Corruption</strong> drop-disabled 0.5.0 (legacy Standard Exchange only); Homogenising Exalt/Coronation removed 0.4.0; Recombination deleted on login 0.5.0; 4 Waystone Chaotic Omens removed 1.0.0!",
    status: "REMOVED"
  },

  /* --- Abyssal Bones --- */
  {
    group: "bones",
    tier: "Tier 1 / 4 / 5",
    tierClass: "tier-pill-4",
    name: `${ct("abyssal-bones", "Gnawed / Preserved")} &amp; ${ct("ancient-bones", "Ancient Bones")} (Jawbone · Rib · Collarbone)`,
    stack: "20",
    targets: "Rare Weapons/Quivers · Armour · Jewellery",
    effect: `<strong>Gnawed</strong> (≤ilvl 64) · <strong>Preserved</strong> (uncapped) · <strong>Ancient</strong> (min mod lvl 40). Unveil 1 of 3 at Act 2 ${ct("well-of-souls")}. Separate <strong>1-Desecrated-Mod slot</strong>! 1.0.0: Don't count toward Fracture 4-mod min.`,
    status: "Active 1.0.1"
  },
  {
    group: "bones",
    tier: "Tier 4",
    tierClass: "tier-pill-4",
    name: ct("preserved-vertebrae", "Preserved Cranium &amp; Preserved Vertebrae"),
    stack: "20",
    targets: "Rare Jewels (Cranium) · Waystones (Vertebrae)",
    effect: "Only exist in Preserved tier. Cranium desecrates Rare Jewels; Vertebrae adds high-reward Abyssal mods to endgame Waystones.",
    status: "0.4.0 Core"
  },

  /* --- Runes & Verisium --- */
  {
    group: "runes-verisium",
    tier: "Tier 1–4",
    tierClass: "tier-pill-2",
    name: `${ct("runes-tiers", "Runes (Lesser → Greater)")} + ${ct("masterwork-rune")}`,
    stack: "20",
    targets: "Equipment Augment Sockets",
    effect: "3× Lesser → 1 Normal → 1 Greater at Forgemaster's Bench. <strong>Money-Saver:</strong> Upgrade a socketed Greater Rune → <strong>Perfect</strong> in place with a <strong>Masterwork Rune</strong> (Drop Lv 37+)!",
    status: "Money-Saver"
  },
  {
    group: "runes-verisium",
    tier: "Tier 2–4",
    tierClass: "tier-pill-4",
    name: `${ct("soul-cores", "Trial of Chaos Soul Cores")} &amp; ${ct("azmeri-idols", "Azmeri Idols")}`,
    stack: "10",
    targets: "Equipment Augment Sockets",
    effect: "Soul Cores (often Limited to 1; 3-to-1 rerollable). Azmeri Idols (renamed 0.4.0; <strong>Bonded:</strong> mods require Shaman/Huntress/Fox Idol activation).",
    status: "Active 1.0.1"
  },
  {
    group: "runes-verisium",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("aldurs-legacy", "Aldur's Legacy (Socket-Bound Legacy Runes)"),
    stack: "10",
    targets: "Uncorrupted Kalguuran/Ezomyte Unique w/ Socket",
    effect: "Destroys the Unique → permanent <strong>Socket-Bound</strong> Legacy Rune (e.g., <em>Legacy of Serle's Grit</em> = 40% max Q 1H Maces). <strong>Orb of Extraction CANNOT recover Socket-Bound runes!</strong>",
    status: "Socket-Bound!"
  },
  {
    group: "runes-verisium",
    tier: "Tier 2–4",
    tierClass: "tier-pill-4",
    name: ct("verisium-runeforging", "Verisium &amp; Exceptional Verisium"),
    stack: "20",
    targets: "Verisium Anvil Runeforging (Farrow Act 2)",
    effect: "Adds Runic Ward or upgrades ≤Lv 55 Uniques onto modern endgame bases. <strong>WARNING: Wipes Quality &amp; Catalysts — ALWAYS Runeforge FIRST!</strong>",
    status: "0.5.0 Anvil"
  },

  /* --- Conquerors 1.0.1 --- */
  {
    group: "conquerors",
    tier: "Tier 2–5",
    tierClass: "tier-pill-4",
    name: ct("forgemarks-matrix", "9 Conquerors Forgemarks (Iron · Hide · Gold)"),
    stack: "20",
    targets: "Unfractured Rare @ Varric's Reforging Bench",
    effect: "One-shot replacement of an unwanted mod → permanent <strong>Fractured</strong> mod! Normal ≤64 (Crimson/Scarlet/Vermilion) · Greater Min 35 (Sanguine/Incurable/Auric) · Perfect Min 50 (Sovereign/Undying/Eternal).",
    status: "1.0.0 League"
  },
  {
    group: "conquerors",
    tier: "Tier 4",
    tierClass: "tier-pill-4",
    name: ct("sanguar-upgraders", "Sanguar Resin · Sanguar Thread · Sanguar Oil"),
    stack: "20",
    targets: "≤ ilvl 35 Gear @ Varric's Reforging Bench",
    effect: "<strong>Renamed in Patch 1.0.0c</strong> (fka Crimson Copper/Leather/Silver). Upgrades 1 GOOD chosen modifier by <strong>+1 Tier</strong> (Resin = Wpn/Quiv, Thread = Armour/Belt, Oil = Jewellery).",
    status: "1.0.0c Renamed"
  },
  {
    group: "conquerors",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("bloodvials-conquerors", "4 Bloodvials (Eldra · Komaki · Rithva · Sevira)"),
    stack: "10",
    targets: "ilvl 65+ Unfractured Rare Suffix ONLY",
    effect: "Warlord drops replacing 1 chosen Suffix → exclusive Fractured <strong>Bloodforged</strong> mod (Min Lvl 65) at Varric's Bench (Eldra=Armour, Komaki=Wpns, Rithva=Rings/Amulets, Sevira=Amulets/Belts).",
    status: "1.0.0 Warlords"
  },
  {
    group: "conquerors",
    tier: "League",
    tierClass: "tier-pill-2",
    name: ct("treasury-army-supplies", "Treasury Keys &amp; Army Supplies"),
    stack: "—",
    targets: "Stronghold &amp; Castle Treasuries",
    effect: "Army Supplies construct ~23 Stronghold buildings &amp; launch conquest missions; Treasury Keys open Castle Vaults for Gold, Perfect Forgemarks &amp; Bloodvials.",
    status: "1.0.0 League"
  },

  /* --- Boss Keys & Retired --- */
  {
    group: "boss-retired",
    tier: "Boss Keys",
    tierClass: "tier-pill-4",
    name: `${ct("breachstone-loop", "Breachstone")} · ${ct("simulacrum-loop", "Simulacrum")} · ${ct("audience-with-the-king", "Audience with the King")} · Logbooks+Sagas`,
    stack: "1 / 300",
    targets: "Xesht · Kosis/Omniphobia · King in the Mists · Olroth",
    effect: "300 Breach Splinters → Revelatory Wombgift → Genesis Tree → Breachstone (Atlas Breach Domains); 300 Simulacrum Splinters → 100% Delirious Map; Caer Tarth Tribute → Audience (keep in inventory!); Logbooks+Sagas → Ocean bosses.",
    status: "0.5.0+ Active"
  },
  {
    group: "boss-retired",
    tier: "Pinnacle",
    tierClass: "tier-pill-5",
    name: ct("crisis-calamity-fragments", "3 Crisis · 3 Calamity · Kulemak's Invitation · 3 Fates · Reliquary Keys"),
    stack: "1",
    targets: "Arbiter / Uber Arbiter / Kulemak / Trialmaster / Vault",
    effect: "Ancient/Faded/Weathered Crisis Fragments (1-attempt T15+ Citadels → Arbiter); 3 Calamity (Uber Arbiter); Kulemak's Invitation (Well of Souls); 3 Fates (Trialmaster); Reliquary Keys (Foiled Uniques).",
    status: "Active 1.0.1"
  },
  {
    group: "boss-retired",
    tier: "RETIRED",
    tierClass: "tier-pill-retired",
    name: `<span style="text-decoration:line-through;">7 Retired 0.5.0 Currencies + The Realmgate</span> (${ct("retired-050-currencies", "4 Artifacts · Exotic Coinage · Runic &amp; Petition Splinters")})`,
    stack: "—",
    targets: "Standard Vendor for Gold ONLY",
    effect: "<strong>'This item is no longer usable'</strong> since Patch 0.5.0! Black Scythe/Broken Circle/Order/Sun Artifacts, Exotic Coinage, Runic Splinter, Petition Splinter, and <strong>The Realmgate</strong> were ALL retired!",
    status: "RETIRED 0.5.0"
  }
];

/* ==========================================================================
   Supplemental Quick Reference Data (6 Stations, 13 Alloys, 13x2 Catalysts, Conquerors)
   ========================================================================== */
window.CRAFTING_STATIONS_DATA = [
  {
    station: ct("forgemasters-bench", "Forgemaster's Bench"),
    where: "<strong>Act 3</strong> (<em>Treasures of Utzaal</em> — defeat Mektul)",
    currencies: "Runes, Liquid Emotions, Essences*, Catalysts, Soul Cores, Waystones, 3 matching items",
    note: "<strong>3-to-1 recycling &amp; tier-upgrade bench</strong> (renamed from Reforging Bench in 1.0.0; inherits <strong>lowest ilvl</strong>!)."
  },
  {
    station: ct("varrics-reforging-bench", "Varric's Reforging Bench"),
    where: "<strong>Act 1</strong> (<em>Forged in Blood</em> quest — Conquerors 1.0.0)",
    currencies: "9 Forgemarks, 3 Sanguar (Resin/Thread/Oil), 4 Bloodvials",
    note: "<strong>One-shot Fractured / +1 Tier / Bloodforged bench</strong> (target item cannot already be Fractured)."
  },
  {
    station: ct("well-of-souls", "Well of Souls"),
    where: "<strong>Act 2</strong> (Abyssal Hub)",
    currencies: "Abyssal Bones (Desecration unveil) &amp; Kulemak's Invitation",
    note: "Pick <strong>1 of 3</strong> hidden Lich modifiers (or jump in to fight <em>Vessel of Kulemak</em>)."
  },
  {
    station: "<strong>The Withered Willow / Decanter of Madness</strong>",
    where: "Endgame / Hideout Instilling UI",
    currencies: "Liquid Emotions (3-emotion Amulet Instilling)",
    note: "Permanently anoints a <strong>Notable Passive Skill</strong> onto an Amulet (incl. hidden <em>Paragon</em> &amp; <em>Zarokh's Gift</em>)."
  },
  {
    station: ct("genesis-tree", "Genesis Tree"),
    where: "<strong>Monastery of the Keepers</strong> (Atlas Breach Hub)",
    currencies: "Hiveblood &amp; Wombgifts (<em>Revelatory / Lavish</em>)",
    note: "<strong>Exclusive Catalyst farm</strong> (all 13×2 Standard &amp; Refined) + births <strong>Breachstones</strong>."
  },
  {
    station: "<strong>Verisium Anvil</strong>",
    where: "Unlocked via <strong>Farrow's Act 2 quest</strong> (Hideout)",
    currencies: `${ct("verisium-runeforging", "Verisium &amp; Exceptional Verisium")}`,
    note: "Adds <strong>Runic Ward</strong> or upgrades ≤Lv 55 Uniques (<strong>WARNING: wipes Quality/Catalysts — do FIRST!</strong>)."
  }
];

window.ALLOYS_13_DATA = [
  { num: 1, name: "Runic Alloy", band: "Early (~Lv 13+)", theme: "Runic Ward jewellery scaling (+max Ward / Regen)" },
  { num: 2, name: "Adaptive Alloy", band: "Early-Mid (~Lv 23+)", theme: "Missing-Ward Fire/Atk Speed; Sceptre Puppet Master" },
  { num: 3, name: "Protective Alloy", band: "Mid", theme: "Defensive & survivability guaranteed modifiers" },
  { num: 4, name: "Expansive Alloy", band: "Mid", theme: "Area / scaling / utility modifiers" },
  { num: 5, name: "Swift Alloy", band: "Mid-Late", theme: "Speed, movement & flask generation (1.0.0 adjusted)" },
  { num: 6, name: "Cyclonic Alloy", band: "Late", theme: "High-tier combat / elemental / mobility scaling" },
  { num: 7, name: "Prismatic Alloy", band: "Late", theme: "Elemental & multi-stat scaling modifiers" },
  { num: 8, name: "Mystic Alloy", band: "Endgame", theme: "High-end caster & magical utility modifiers" },
  { num: 9, name: "Sovereign Alloy", band: "Endgame", theme: "High-tier sovereign combat / equipment modifiers" },
  { num: 10, name: "Celestial Alloy", band: "Endgame (~Lv 65+)", theme: "+1 All Spell Skills + Mana; 1.0.0 Martial Crit Chance" },
  { num: 11, name: "Transcendent Alloy", band: "Endgame", theme: "Top-tier endgame archetype modifiers" },
  { num: 12, name: "The Runebinder's Alloy", band: "Mythic", theme: "Caster/Druid Nature's Archon & Plants Overgrowing" },
  { num: 13, name: "The Runefather's Alloy", band: "Mythic", theme: "Mace Glory retention, Quarterstaff extra hits, Spear range" }
];

window.CATALYSTS_13_DATA = [
  { num: 1, std: "Flesh Catalyst", ref: "Refined Flesh", tag: "Life", patch: "0.1 / 0.5" },
  { num: 2, std: "Neural Catalyst", ref: "Refined Neural", tag: "Mana", patch: "0.1 / 0.5" },
  { num: 3, std: "Carapace Catalyst", ref: "Refined Carapace", tag: "Defences", patch: "0.1 / 0.5" },
  { num: 4, std: "Uul-Netol's Catalyst", ref: "Refined Uul-Netol's", tag: "Physical", patch: "0.1 / 0.5" },
  { num: 5, std: "Xoph's Catalyst", ref: "Refined Xoph's", tag: "Fire", patch: "0.1 / 0.5" },
  { num: 6, std: "Tul's Catalyst", ref: "Refined Tul's", tag: "Cold", patch: "0.1 / 0.5" },
  { num: 7, std: "Esh's Catalyst", ref: "Refined Esh's", tag: "Lightning", patch: "0.1 / 0.5" },
  { num: 8, std: "Chayula's Catalyst", ref: "Refined Chayula's", tag: "Chaos", patch: "0.1 / 0.5" },
  { num: 9, std: "Reaver Catalyst", ref: "Refined Reaver", tag: "Attack", patch: "0.1 / 0.5" },
  { num: 10, std: "Sibilant Catalyst", ref: "Refined Sibilant", tag: "Caster", patch: "0.1 / 0.5" },
  { num: 11, std: "Skittering Catalyst", ref: "Refined Skittering", tag: "Speed", patch: "0.1 / 0.5" },
  { num: 12, std: "Adaptive Catalyst", ref: "Refined Adaptive", tag: "Attribute", patch: "0.1 / 0.5" },
  { num: 13, std: "Necrotic Catalyst", ref: "Refined Necrotic", tag: "Minion", patch: "0.5.2 NEW" }
];

/* ==========================================================================
   Section 6: Ventor's Contraption Simulator & Gambling NPC Table
   ========================================================================== */
window.VENTOR_PULLS_DATA = [
  {
    pull: 1,
    label: "Pull #1 (Initial Open)",
    costText: "200 Gold",
    costNum: 200,
    cumText: "200 Gold",
    barPct: 4,
    verdictBadge: "ALWAYS CLICK!",
    verdictClass: "badge-yes",
    advice: "Virtually free (200 Gold) — always open Pull #1 for instant currency/gem loot from Ventor's Trove!"
  },
  {
    pull: 2,
    label: "Pull #2 (Reopen 1)",
    costText: "~2,000 Gold",
    costNum: 2000,
    cumText: "~2,200 Gold",
    barPct: 14,
    verdictBadge: "ALWAYS CLICK!",
    verdictClass: "badge-yes",
    advice: "Escalates +950%–1,050% (~10×), still pocket change — huge average return relative to cost."
  },
  {
    pull: 3,
    label: "Pull #3 (Reopen 2)",
    costText: "~20,000 Gold",
    costNum: 20000,
    cumText: "~22,200 Gold",
    barPct: 34,
    verdictBadge: "CLICK IN MAPS!",
    verdictClass: "badge-yes",
    advice: "Worth clicking every time once you're in Endgame maps (roughly 1–2 vendored Rares worth of Gold)."
  },
  {
    pull: 4,
    label: "Pull #4 (Reopen 3)",
    costText: "~200,000 Gold",
    costNum: 200000,
    cumText: "~222,200 Gold",
    barPct: 64,
    verdictBadge: "ONLY IF GOLD-RICH",
    verdictClass: "badge-warn",
    advice: "Big jump! Only pull #4 if you have a comfortable Gold cushion for respecs, Conquerors troops, and '/' Market buyer taxes."
  },
  {
    pull: 5,
    label: "Pull #5 (Final Reopen 4)",
    costText: "~2,000,000 Gold",
    costNum: 2000000,
    cumText: "~2,222,200 Gold",
    barPct: 100,
    verdictBadge: "HIGH-ROLLER GAMBLE!",
    verdictClass: "badge-no",
    advice: "Massive ~2 MILLION Gold sink! Only pull if you've been printing Gold in Castaway maps and are 100% okay potentially rolling a low-tier orb!"
  }
];

window.GAMBLING_NPCS_DATA = [
  { stage: "Act 1", hub: "Clearfell Encampment", npc: "<strong>Finn</strong>", cap: "Campaign purchase cap (refreshes on Unique kills)" },
  { stage: "Act 2", hub: "Ardura Caravan", npc: "<strong>Risu</strong>", cap: "Campaign cap · Act zone ilvl limit" },
  { stage: "Act 3", hub: "Ziggurat Encampment", npc: "<strong>Alva</strong>", cap: "Campaign cap · Act zone ilvl limit" },
  { stage: "Act 4", hub: "Kingsmarch", npc: "<strong>Tujen</strong> (verified poe2db.tw)", cap: "Campaign cap · Act 4 Kingsmarch hub" },
  { stage: "Acts 5 &amp; 6", hub: "The Hideaway / All That Remains", npc: "<em>None natively present*</em>", cap: "Waypoint back to Act 1–4 or use Hideout gambler" },
  { stage: "Endgame / Hideout", hub: "Hideout / Refuge", npc: `<strong>${ct("ange-currency-exchange", "Ange")} (Alt + Click)</strong> / <strong>Alva</strong>`, cap: "<strong>UNCAPPED!</strong> Scales w/ char level (~ilvl 79–80+); pair w/ Omen of Gambling!" }
];

/* ==========================================================================
   Section 8: PoE1 Non-Existent Currencies + Top 10 Beginner Traps
   ========================================================================== */
window.POE1_NONEXISTENT_DATA = [
  { poe1: "<strong>Orb of Alteration</strong>", replaced: `Ground-up drop crafting: clean high-ilvl White/Blue drops, <code>(Tier 2–5)</code> drops, &amp; ${ct("greater-perfect-transmute-aug", "Greater/Perfect Transmute &amp; Augment")} (44/70).` },
  { poe1: "<strong>Orb of Scouring</strong>", replaced: `No cheap 'wipe back to white' button — modify Rares with ${ct("chaos-orb", "Chaos")}, ${ct("orb-of-annulment", "Annul")} + Omens, Essences/Alloys, or 3-to-1 three bricks at ${ct("forgemasters-bench")}.` },
  { poe1: "<strong>Orb of Fusing</strong>", replaced: `Support sockets live directly on Skill Gems and are automatically linked — expand with ${ct("lesser-jewellers-orb", "Lesser/Greater/Perfect Jeweller's")} (3/4/5)!` },
  { poe1: "<strong>Chromatic Orb</strong>", replaced: "Sockets are completely colorless! Any Support Gem fits any Skill Gem socket (governed only by attributes)." },
  { poe1: "<strong>Blessed Orb</strong>", replaced: `${ct("omen-of-the-blessed")} + ${ct("divine-orb")} — rerolls Implicits ONLY without touching Explicits.` },
  { poe1: "<strong>Cartographer's Chisel</strong>", replaced: `Waystones have no Quality — scale maps with Rare mods, Precursor Tablets, ${ct("preserved-vertebrae")}, &amp; ${ct("vaal-orb", "Vaal Orbs")} (T15→T16).` },
  { poe1: "<strong>Engineer's Orb</strong>", replaced: "Strongboxes have no manual quality orb; Rare Strongboxes instead roll <code>Contained Items have (15–20)% Quality</code>." },
  { poe1: "<strong>Mirror / Chaos / Exalt / Alchemy / Annul / Divine Shards</strong>", replaced: `<strong>ONLY 4 Shards exist in live PoE2 1.0.1:</strong> ${ct("four-live-shards", "Transmutation, Regal, Chance, &amp; Artificer's")}! High orbs drop whole only.` },
  { poe1: "<strong>40% Quality Vendor Recipes</strong> (and Lv 20 Gem + GCP)", replaced: `Vendors pay Gold ONLY — recycle Quality at the ${ct("salvage-bench")} (<code>floor(Q/5)</code> + remainder chance). Gems cannot be salvaged!` },
  { poe1: "<strong>Hideout Crafting Bench</strong>", replaced: `Replaced by Augment Sockets + ${ct("runes-tiers", "Runes / Soul Cores / Idols")}, Essences &amp; Alloys, ${ct("abyssal-bones", "Abyssal Desecration")}, &amp; ${ct("varrics-reforging-bench")}.` },
  { poe1: "<strong>Portal Scroll &amp; Orb of Regret</strong>", replaced: "Every character has a free built-in Town Portal skill, and passive respecs cost <strong>Gold</strong> at The Hooded One or Doryani!" }
];

window.CURRENCY_TRAPS_DATA = [
  {
    num: 1,
    myth: "Click your first Divine Orb (or Perfect Orb) onto your weapon/Unique — and blind-slam every Exalt on leveling gear!",
    reality: `<strong>The First Divine Rule:</strong> Sell your first ${ct("divine-orb")} on ${ct("ange-currency-exchange", "Ange")} (~300–420 Exalts in Week 3 1.0.1) and buy a complete Tier 15 starter set on ${ct("the-market-async", "'/' The Market")}! Your first 20–50 ${ct("exalted-orb", "Exalts")} buy far stronger finished gear than blind-slamming.`
  },
  {
    num: 2,
    myth: "Chaos Orbs are PoE2's everyday '$1 Bill' (and wipe all mods on a Rare like PoE1).",
    reality: `PoE2 flipped the standard! ${ct("exalted-orb", "Exalted Orbs")} are the everyday '$1 Bill', while ${ct("chaos-orb", "Chaos Orbs")} surgically <strong>remove 1 + add 1</strong> random mod — making them far rarer and worth ~15–25 Exalts each!`
  },
  {
    num: 3,
    myth: "Use Lesser/Normal/Greater Essences on 1-mod Magic gear (or click Orb of Alchemy on a good Magic item to upgrade it).",
    reality: `Always ${ct("orb-of-augmentation", "Augment")} to 2 good Magic mods before clicking a ${ct("upgrade-essences", "Lesser/Normal/Greater Essence")}! And NEVER click ${ct("orb-of-alchemy")} on a Magic item you like — since 0.3.1 it <strong>DISCARDS existing Magic mods</strong>!`
  },
  {
    num: 4,
    myth: "Combine 3× Lesser Jeweller's Orbs (or 3× Exalts) at the Forgemaster's Bench — or buy loose Perfect Runes on Ange!",
    reality: `<strong>NO 3-to-1 exists</strong> for Core Tiered Orbs or Jeweller's Orbs! And never pay the Extraction premium on loose Perfect Runes — socket a cheap Greater Rune and upgrade it in-place with a ${ct("masterwork-rune")}!`
  },
  {
    num: 5,
    myth: "Stack an Essence Crafted Mod AND an Alloy Crafted Mod on the same item — or instill Waystones with Liquid Emotions.",
    reality: `Since 0.5.0, Essences, ${ct("alloys-overview", "Alloys")}, and Jewel Liquid crafts share <strong>1 single Crafted Mod slot</strong> (use ${ct("abyssal-bones", "Abyssal Bones")} for a separate 2nd deterministic Desecrated slot!). And Waystone instilling was <strong>REMOVED in 0.4.0</strong>!`
  },
  {
    num: 6,
    myth: "Keep BOTH Omen of Resurgence AND Omen of Amelioration active at Lv 90+ for double safety!",
    reality: `<strong>1-Combat-Omen-Per-Instance Trap:</strong> Only ONE combat/survival Omen can trigger per map/zone! If ${ct("omen-of-resurgence")} procs on Low Life, it <strong>BLOCKS ${ct("omen-of-amelioration")}</strong> from saving 75% of your XP if you die later in that map!`
  },
  {
    num: 7,
    myth: "Runeforge at the Verisium Anvil AFTER applying Quality/Catalysts — or socket an Aldur's Legacy rune into temporary gear.",
    reality: `${ct("verisium-runeforging", "Verisium Anvil Runeforging")} can <strong>WIPE Quality &amp; Catalysts</strong> (always Runeforge FIRST!). And ${ct("aldurs-legacy")} creates <strong>Socket-Bound</strong> runes that ${ct("orb-of-extraction")} can NEVER recover!`
  },
  {
    num: 8,
    myth: "Cancel and repost Ange Exchange orders freely (or blow all your Gold gambling in early maps!).",
    reality: `Manually canceling an unfilled ${ct("ange-currency-exchange", "Ange Exchange")} order <strong>PERMANENTLY FORFEITS your upfront Gold fee!</strong> Keep a Gold reserve for '/' Market buyer taxes, Passive respecs, Doryani Waystones, and Conquerors troops.`
  },
  {
    num: 9,
    myth: "Confuse Act 3 Forgemaster's Bench with Act 1 Varric's Reforging Bench — or mix low-ilvl items into a 3-to-1 craft.",
    reality: `Patch 1.0.0 renamed the Act 3 3-to-1 station to ${ct("forgemasters-bench")} (inherits the <strong>LOWEST ilvl</strong> of the 3 inputs!), while Act 1's ${ct("varrics-reforging-bench")} is the one-shot Conquerors Fractured Forgemark/Bloodvial bench.`
  },
  {
    num: 10,
    myth: "Follow 0.1–0.4 guides telling you to hunt Omen of Corruption, use The Realmgate (50/100/150), farm Exotic Coinage, or pay Kingsmarch worker wages!",
    reality: `ALL retired or false in 1.0.1! ${ct("omen-of-corruption-removed", "Omen of Corruption")} was drop-disabled in 0.5.0; ${ct("retired-050-currencies", "7 Expedition/Ritual currencies + The Realmgate")} were retired in 0.5.0; ${ct("removed-omens-suite", "Homogenising/Recombination/Waystone Chaotic Omens")} were removed; and PoE2 has <strong>NO PoE1 Kingsmarch offline worker wages</strong>!`
  }
];

/* ==========================================================================
   Section 9: Flagged Volatile & Patch-Sensitive Edge Cases (Verify In-Game)
   ========================================================================== */
window.CURRENCY_EDGE_CASES_DATA = [
  {
    num: 1,
    title: "League-Volatile Currency Exchange Ratios (Week 3 Conquerors 1.0.1 Snapshots)",
    body: `Every dynamic order-of-magnitude anchor in this guide (e.g., <code>1 Divine ≈ ~300–420 Exalts</code>, <code>~14–25 Chaos ≈ 1 Div</code>, <code>~3–5 Annuls ≈ 1 Div</code>, <code>Fracturing ~3.5–5+ Div</code>, <code>Lock ~540–630+ Div</code>, <code>Mirror ~3,000–3,400+ Div</code>) reflects <strong>Week 3 <em>Conquerors of Wraeclast</em> (late-December 2026, Patch 1.0.1)</strong>. Ratios move hourly — always verify live via <strong>Ctrl + Left-Click Ange</strong> and <code>poe2scout.com</code>!`
  },
  {
    num: 2,
    title: "Unpublished Dynamic Server-Computed Gold Fee Formulas",
    body: `GGG does not publish exact algebraic formulas for ${ct("the-market-async", "'/' Market")} buyer Gold taxes (scales by rarity, drop level, quality, and mod count), per-unit ${ct("ange-currency-exchange", "Exchange")} Gold weights (subject to silent server hotfixes), or any recipe-specific supplementary Gold fee at the Verisium Anvil. Always inspect the live confirmation UI before clicking!`
  },
  {
    num: 3,
    title: "Forgemaster's Bench 3-to-1 Behavior on Essences & Newer 0.5.0+ Stackables",
    body: `Classic 3-to-1 recipes (<code>Lesser/Normal Runes</code>, standard <code>Liquid Emotions</code>, <code>Waystones</code>, standard <code>Catalysts</code>, <code>Soul Cores</code>) are rock-solid. However, check the live ${ct("forgemasters-bench")} preview slot before confirming <strong>Essences</strong> (historic random reroll + <code>3× Greater</code> downgrade risk vs. post-0.3.0 claims), <strong>Refined Catalysts</strong>, <strong>Ancient Liquid Emotions</strong>, <strong>Greater Runes</strong>, <strong>Alloys</strong>, or <strong>Forgemarks</strong>.`
  },
  {
    num: 4,
    title: "Niche Quality, Cap & Tooltip Interactions (Synced With Companion Guides)",
    body: `Verify in-game: ${ct("artificers-orb")} hover compatibility on specific Sceptre bases; whether fractured ${ct("essence-of-the-breach")} still consumes the 1-Crafted-Mod slot or stacks past 1.0.0's 50% hard cap on Breach Rings (70%/75% Alternate Quality); exact Catalyst Salvage divisor; community-tested ${ct("vaal-blacksmiths-infuser", "Vaal Infuser")} corruption curve (~9–15% uncorrupted 30%); and exact secondary outcome bounds on ${ct("architects-orb")}.`
  },
  {
    num: 5,
    title: "Act 5 & Act 6 Native Gambling Vendors & Core Atlas Respec Evolution",
    body: `Community reports conflict on whether dream-restored Act 6 NPCs offer native gambling (use Act 1–4 <code>Finn/Risu/Alva/Tujen</code> or Hideout <strong>Ange</strong> <code>Alt + Click</code>). Also watch future <code>1.0.x/1.1.0</code> notes in case GGG adds a full reset option for Patch 1.0.0's non-refundable 75-point Core Atlas tree (currently multi-choice toggles &amp; Master swaps cost 0 Gold).`
  },
  {
    num: 6,
    title: "Conquerors of Wraeclast (1.0.0 / 1.0.1) Challenge-League Permanence",
    body: `${ct("varrics-reforging-bench")} (${ct("forgemarks-matrix", "Forgemarks")}, ${ct("sanguar-upgraders", "Sanguar Resin/Thread/Oil")}, ${ct("bloodvials-conquerors", "Bloodvials")}), 1.0.1's ${ct("bloodbound-essence")} / ${ct("essence-of-the-sanguar")}, ${ct("treasury-army-supplies", "Treasury Keys / Army Supplies")}, and Conquerors troop Gold sinks / Map Owner Gold Caches are active <strong>1.0.x challenge league</strong> features subject to 1.1.0 core-retention decisions.`
  }
];
