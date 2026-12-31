/* ==========================================================================
   Path of Exile 2 — Understanding Dropped Items & Crafting Bases Data
   Verified Patch Baseline: Path of Exile 2 Patch 1.0.1 (Dec 23, 2026)
   Classic non-module script (<script src="bases-data.js"></script>)
   ========================================================================== */

window.BASES_TOOLTIPS = {
  /* ==================== 1. BASE & DROP FUNDAMENTALS (14) ==================== */
  "base-item-chassis": {
    name: "Base Item (The Chassis)",
    subtitle: "Core Drop Mechanic — Permanent Item Template",
    category: "mechanic",
    patch: "0.2.0 / 1.0.0",
    props: ["Examples: Gemini Bow, Vile Robe, Tasalian Focus, Breach Ring", "No More 'Advanced' / 'Expert' Names (replaced 0.2.0)"],
    explicits: [
      "Fixes base weapon damage, attack speed, base crit, inherent granted skill, base Armour/Evasion/ES, Block Chance, hidden Move Speed penalty, and Implicit.",
      "Local % multipliers and Quality multiply directly off the base item's numbers — putting T1 mods on a weak Act 1 base yields a fraction of endgame power."
    ],
    note: "Patch 1.0.0 added Acts 5 & 6 with 120+ new endgame bases, 1H/2H Swords, Daggers, Traps, and reworked Tower/Crest/Targe/Buckler shields."
  },
  "item-level": {
    name: "Item Level (ilvl)",
    subtitle: "Hidden Power Ceiling — Hold Alt (PC) / R3 (Console)",
    category: "mechanic",
    patch: "0.1.0 – 1.0.1",
    props: ["Formula: Area Level (+1 Magic, +2 Rare/Unique)", "Key Floors: 30, 41, 73, 75, 78, 81, 82+"],
    explicits: [
      "Permanently stamped when an item drops and controls the MAXIMUM modifier tiers the item can ever roll when identified or crafted.",
      "Required Level ≠ Item Level! A Stellar Amulet always says 'Requires Level 24', yet an Act 2 ilvl 25 drop can NEVER roll +3 Skills (ilvl 75) or T1 Res (ilvl 82)."
    ],
    warnings: [
      "3-to-1 trades at the Forgemaster's Bench inherit the LOWEST ilvl of the 3 input items!"
    ],
    note: "If you memorize only ONE number in PoE2, memorize ilvl 82+ — the gold standard crafting threshold."
  },
  "unidentified-tier": {
    name: "Unidentified Drop Tier (Tier 2 – Tier 5)",
    subtitle: "Ground Loot Label — Higher Number Is BETTER",
    category: "rare",
    patch: "0.1.0 – 1.0.1",
    props: ["Applies To: Unidentified Magic (Blue) & Rare (Yellow) Drops", "Direction: Tier 5 > Tier 4 > Tier 3 > Tier 2"],
    explicits: [
      "Acts as a built-in 'lucky culling' filter upon identification, deleting the weakest low-tier filler mods from the initial roll pool.",
      "Never skip (Tier 4) or (Tier 5) Magic bases — they are the cheapest source of clean 1–2 T1-mod crafting starters!"
    ],
    warnings: [
      "Identification ONLY! The (Tier 2–5) bonus is consumed the instant you identify the item and NEVER carries over to Regals, Exalts, Chaos, or Essences."
    ],
    note: "Watch the Direction Flip: On the ground, Tier 5 is BEST; inside the Alt tooltip, T1 is BEST!"
  },
  "modifier-tier-t1": {
    name: "Identified Modifier Tier (T1 = BEST)",
    subtitle: "Alt-Tooltip Roll Rank — Reversed in Patch 0.2.1",
    category: "rare",
    patch: "0.2.1 Reversed",
    props: ["Scale: T1 (Strongest) → T2 → T3 → ... → T9 (Weakest)", "View: Hold Alt over any identified item"],
    explicits: [
      "Shows how close an individual modifier rolled to the absolute strongest bracket for that modifier family.",
      "T1 is ALWAYS the best tier possible (e.g., T1 Hellion's = 35% Move Speed; T1 Merciless = 170–179% Phys; T1 of Tzteosh = 41–45% Ele Res)."
    ],
    warnings: [
      "Ignore outdated late-2024 / early-2025 videos! Early Access 0.1.0 inverted tiers temporarily, but Patch 0.2.1 permanently restored T1 = BEST."
    ]
  },
  "exceptional-items": {
    name: "Exceptional Items",
    subtitle: "Endgame Jackpot Normal (White) Bases — Area Lvl 75+",
    category: "rare",
    patch: "0.3.0 / 0.5.0 Atlas",
    props: ["Minimum Area Level: 75+", "Bonus: 21%–30% Native Quality OR +1 Extra Augment Socket"],
    explicits: [
      "Rare Normal (white) endgame drops that naturally break standard 20% quality or normal socket limits right off the floor.",
      "On Physical martial weapons, near-30% quality is king (local MORE multiplier); on Body Armour/Gloves/Boots/Helmets, +1 extra socket is often even more prized!"
    ],
    note: "Boosted by Atlas nodes Environment of the Exceptional, Jado's Spycraft, and Trove Seekers. Using Orb of Chance on an Exceptional white preserves the bonus on Unique hit!"
  },
  "fractured-item": {
    name: "Fractured Item (Golden Locked Mod)",
    subtitle: "Permanent Crafting Anchor — Cannot Be Altered",
    category: "fractured",
    patch: "1.0.0 Rules",
    props: ["Created By: Fracturing Orb, Essence of the Breach, Varric's Reforging Bench", "Visual: Golden/tan modifier text"],
    fractured: "One explicit modifier is permanently bolted onto the item forever",
    explicits: [
      "Chaos Orbs, Orbs of Annulment, Divine Orbs, and Essences CANNOT remove, reroll, or change a Fractured modifier's numeric roll.",
      "Jackpot: T1 chase mod locked on an ilvl 81–82+ meta base. Bricked: low-tier junk locked in gold (wastes 1 of 6 slots permanently)."
    ],
    warnings: [
      "Always Divine a chase roll BEFORE fracturing! Patch 1.0.0 requires ≥4 ordinary fracturable mods for a Fracturing Orb (Desecrated mods don't count)."
    ]
  },
  "runeforged-base": {
    name: "Runeforged Base (Verisium Anvil)",
    subtitle: "Kalguuran Base Transformation — Adds Runic Ward",
    category: "magic",
    patch: "0.5.0 Added",
    props: ["Station: Verisium Anvil (NPC Farrow)", "Eligible: Body, Helm, Gloves, Boots, Shields, Focuses"],
    explicits: [
      "Stamps 'Runeforged' onto armour/focuses and adds Runic Ward (regenerates 5%/s base, protects you at 1 Life).",
      "Req. Lvl ≤ 55 bases gain Runic Ward for FREE; Req. Lvl 56+ bases trade part of base Armour/Ev/ES for a huge Runic Ward pool."
    ],
    warnings: [
      "CRITICAL HAZARD: Runeforging can WIPE existing Quality and Catalysts! Always Runeforge your base FIRST before applying Scraps or crafting currency."
    ]
  },
  "runic-ward": {
    name: "Runic Ward",
    subtitle: "Secondary Regenerating Hit Pool (Verisium)",
    category: "magic",
    patch: "0.5.0 Added",
    props: ["Base Regen: 5% per second", "Quality Currency: Armourer's Scrap (+1% MORE per 1% Q)"],
    explicits: [
      "Secondary local defence layer added via Verisium Anvil Runeforging or Runic Ward runes that absorbs fatal damage once your Life reaches 1 HP.",
      "Scales multiplicatively with Armourer's Scrap quality and local % increased Runic Ward prefixes."
    ],
    note: "Example: Runeforged Tasalian Focus trades 91 ES → 36 ES + 181 Runic Ward (poe2db.tw)."
  },
  "desecrated-item": {
    name: "Desecrated Item (Abyssal Crafting)",
    subtitle: "Exclusive Lich Modifier — Well of Souls",
    category: "sanctified",
    patch: "0.3.0 / 1.0.0 Rule",
    props: ["Limit: Max 1 Desecrated Mod per Item", "Lich Families: Amanamu, Kurgal, Ulaman"],
    explicits: [
      "Created by applying slot-matched Abyssal Bones to a Rare item (keep an open affix slot so it doesn't overwrite a good mod), then unveiling 1 of 3 choices at the Act 2 Well of Souls."
    ],
    warnings: [
      "Desecrated modifiers CANNOT be Fractured and no longer count toward a Fracturing Orb's 4-mod minimum as of Patch 1.0.0! Separate from the 1-Crafted-Modifier cap."
    ]
  },
  "corrupted-tag": {
    name: "Corrupted (Red Lock Tag)",
    subtitle: "Red-Flag Status — Normal Crafting Blocked",
    category: "corrupted",
    patch: "0.1.0 – 1.0.1",
    props: ["Sources: Vaal Orb, failed Vaal Infuser, Architect's Orb, Corrupted Drops"],
    corrupted: "Corrupted — Judge Purely As-Is for Normal Crafting",
    explicits: [
      "Permanently blocks Chaos, Exalt, Regal, Annul, Divine, Essence, Fracture, Whetstones/Scraps, Catalysts, and Mirror of Kalandra.",
      "ALLOWED Exceptions: You CAN still socket or overwrite non-limited Runes/Soul Cores, Salvage Corrupted gear at the Salvage Bench, Disenchant it, level Corrupted Skill Gems, or risk Architect's Orb."
    ],
    note: "Never buy a Corrupted item thinking you can fix its affixes or add quality later!"
  },
  "mirrored-tag": {
    name: "Mirrored (Frozen Copy Tag)",
    subtitle: "Red-Flag Status — Completely Frozen Duplicate",
    category: "corrupted",
    patch: "0.1.0 – 1.0.1",
    props: ["Source: Mirror of Kalandra or Mirror Drop Mechanics"],
    corrupted: "Mirrored — Wear As-Is Only, Never a Crafting Base",
    explicits: [
      "Exact frozen duplicate of a finished non-corrupted, non-sanctified master item.",
      "Cannot use any crafting currency, cannot Corrupt, cannot Sanctify, and cannot Mirror again."
    ],
    warnings: [
      "Verify rune-swapping behavior in-game before buying a Mirrored item with wrong Runes."
    ]
  },
  "sanctified-tag": {
    name: "Sanctified (Permanent Divine Lock)",
    subtitle: "Red-Flag Status — Omen of Sanctification Finisher",
    category: "sanctified",
    patch: "0.3.0+",
    props: ["Created By: Omen of Sanctification + Divine Orb on a Rare Item"],
    sanctified: "Sanctified — Mods Multiplied 0.78×–1.22× & Permanently Locked",
    explicits: [
      "Multiplies every non-fractured explicit modifier by 0.78× to 1.22× (capable of exceeding normal Tier 1 caps!), then permanently locks the item.",
      "Blocks all further currency crafting, Divining, Hinekora's Lock, and Mirror of Kalandra."
    ],
    warnings: [
      "Always finish Quality, Catalysts, Sockets, Runes, and Amulet Instills BEFORE Sanctifying!"
    ]
  },
  "open-affix-slot": {
    name: "Open Affix Slot ('Room to Craft')",
    subtitle: "Core Evaluation Principle — 4 Mods > 6 Bricked Mods",
    category: "mechanic",
    patch: "0.1.0 – 1.0.1",
    props: ["Standard Rare Max: 3 Prefixes + 3 Suffixes", "Jewel Rare Max: 2P + 2S | Flask/Charm: 1P + 1S"],
    explicits: [
      "A 4-mod Rare with 4 matching stats + 1 open Prefix & 1 open Suffix is FAR more valuable than a 6-mod Rare clogged with 2 dead filler rolls.",
      "Open slots let you safely finish with Exalted Orbs, Greater/Perfect Orbs, Abyssal Desecration, or Sinistral/Dextral Omens without risking your good rolls."
    ],
    note: "Always hold Alt to count [P] and [S] tags — a single Hybrid modifier prints 2 lines of text yet uses only ONE Prefix slot!"
  },
  "hybrid-modifier": {
    name: "Hybrid Modifier (2 Stats in 1 Prefix)",
    subtitle: "How Endgame Gear Stacks Past Single-Mod Caps",
    category: "rare",
    patch: "0.1.0 – 1.0.1",
    props: ["Examples: Dictator's (% Phys + Acc), Lich's (% more Spell + Mana), % Def + Life"],
    explicits: [
      "Bundles two related stats into ONE Prefix slot while belonging to a SEPARATE modifier family from pure % mods — so Pure % + Hybrid % + Flat stack together!",
      "Triple-Phys Weapon Dream: Merciless (170–179% Phys) + Dictator's (75–79% Phys + Acc, ilvl 81) + Flaring (Flat Phys) = ~255% local Phys × Quality!"
    ],
    note: "Same principle creates monster Triple-Defence ES/Armour chests, Double More-Spell Wands/Staves, and 200+ Spirit Sceptres."
  },

  /* ==================== 2. PREMIER & NOTABLE BASES (18) ==================== */
  "gemini-bow": {
    name: "Gemini Bow",
    subtitle: "Premier Endgame Bow Base — Extra Projectile Chassis",
    category: "rare",
    patch: "0.2.0 / 1.0.1",
    props: ["Requires Level 78, 163 Dex", "Category: Martial Weapon (Bow)"],
    implicits: ["Bow Attacks have +50% Surpassing chance to fire an additional Projectile"],
    explicits: [
      "Pairs with Bow suffix 'of the Multitude' (ilvl 82) for huge clear and single-target projectile scaling.",
      "Prime ilvl 82+ crafting base for both Physical and Elemental bow builds."
    ],
    note: "Replaced Early Access 'Expert Dualstring Bow' naming in Patch 0.2.0."
  },
  "warmonger-bow": {
    name: "Warmonger Bow",
    subtitle: "Premier Endgame Bow Base — Highest Raw Physical",
    category: "rare",
    patch: "0.2.0 / 1.0.1",
    props: ["Requires Level 77, 163 Dex", "Base Phys: 56–84 | 1.20 APS"],
    explicits: [
      "Top raw physical damage bow chassis — maximizes local % Phys, Hybrid % Phys, Flat Phys, and Blacksmith's Whetstone (MORE) quality scaling.",
      "Exceptional 21%–30% quality white drops at ilvl 81–82+ are multi-Divine crafting gold."
    ]
  },
  "cultist-bow": {
    name: "Cultist Bow (Pure Chaos Trap Base)",
    subtitle: "Martial Weapon Base — 0 Base Physical Damage",
    category: "warning",
    patch: "0.1.0 – 1.0.1",
    props: ["Base Damage: Pure Chaos (0 Base Physical)"],
    explicits: [
      "Because base Physical Damage is ZERO, rolling '% increased Physical Damage' or applying Blacksmith's Whetstones adds 0% base damage unless local flat Physical also rolls!"
    ],
    warnings: [
      "Beginner Trap: Never chase % Phys prefixes on a Cultist Bow — scale Chaos / flat added damage, Attack Speed, Crit, and +Projectile Skills instead."
    ]
  },
  "crackling-quarterstaff": {
    name: "Crackling Quarterstaff (Pure Lightning Trap)",
    subtitle: "Martial Weapon Base — 0 Base Physical Damage",
    category: "warning",
    patch: "0.1.0 – 1.0.1",
    props: ["Base Damage: Pure Lightning (0 Base Physical)"],
    explicits: [
      "Pure elemental base with 0 base Physical Damage — '% increased Physical Damage' multiplies 0 = 0, and Whetstones add 0% unless flat Phys rolls."
    ],
    warnings: [
      "Chase triple flat elemental damage, Attack Speed, Local % Crit, and +Melee Skills instead of % Phys!"
    ]
  },
  "druid-talisman": {
    name: "Druid Talisman (2H Martial Weapon)",
    subtitle: "2H STR/INT Shapeshifting Weapon — NOT a PoE1 Amulet!",
    category: "rare",
    patch: "0.4.0 Added",
    props: ["Weapon Class: Two-Handed Martial Weapon", "Quality: Blacksmith's Whetstone"],
    explicits: [
      "Powers Bear, Wolf, and Wyvern Druid shapeshifting builds.",
      "Chase Local Phys/Ele Prefixes + Attack Speed + Local Crit + up to +5 Melee Skills + Shapeshift % Bonus (20–30%+) & Maximum Rage (+13–18)."
    ],
    warnings: [
      "PoE1 Trap: Talismans in PoE2 are 2H melee weapons taking Whetstones — never corrupted amulets! Whetstones do NOT scale item-granted skills."
    ]
  },
  "mechanised-trap": {
    name: "Traps / Mechanised Trap (1.0.0 Shadow Class)",
    subtitle: "2H DEX/INT Shadow Weapon — Added Full Release 1.0.0",
    category: "rare",
    patch: "1.0.0 / 1.0.1",
    props: ["20+ Base Types (Endgame: Mechanised Trap)", "Base Trap Limit: 7 (Patch 1.0.1)", "Cannot Attack Directly"],
    implicits: ["Mechanised Trap: +1 Cooldown Use"],
    explicits: [
      "Chase Weapon Damage/Crit Prefixes + Suffixes: +1–2 to Trap Limit (ilvl 70+), +2–5 to Level of all Trap Skills (ilvl 81), Cooldown Recovery (15–38%), Arming/Detonation Time, and AoE."
    ],
    note: "Added alongside 1H/2H Swords (off-hand 1H Swords grant Parry) and high-crit Daggers in Patch 1.0.0."
  },
  "caster-inherent-skill": {
    name: "Inherent Granted Skills (Wands, Staves, Sceptres)",
    subtitle: "Permanent Drop-Stamped Skill Level — Un-Levelable!",
    category: "gem",
    patch: "0.2.0 / 1.0.1",
    props: ["Wands: Duelling / Siphoning / Attuned", "Staves: Gelid / Voltaic / Ashen", "Sceptres: Rattling / Stoic / Omen / Shrine"],
    explicits: [
      "Every caster base grants a built-in skill (e.g., Spellslinger, Power Siphon, Freezing Shards, Skeletal Warrior, Discipline, Malice).",
      "Inherent skills CANNOT be leveled with Uncut Skill Gems — their skill level (up to Level 20) is fixed permanently by the item's drop tier/ilvl!"
    ],
    warnings: [
      "Arcanist's Etcher adds quality ONLY to this inherent skill — it NEVER scales Sceptre Spirit (fixed 0.2.0) or Spell Damage affixes."
    ]
  },
  "vile-robe": {
    name: "Vile Robe & Premier Body Armours",
    subtitle: "Top Endgame Chest Chassis (Watch Move Speed Penalties!)",
    category: "rare",
    patch: "0.2.0 / 1.0.1",
    props: ["Vile Robe: 171 ES (-3% MS)", "Sacramental Robe: 153 ES + ES Recharge", "Slipstrike Vest: 519 Ev (-3% MS)", "Soldier/Ornate/Utzaal Cuirass: 496 Ar (-5% MS)"],
    explicits: [
      "Huge base defences multiply with Triple-Defence local prefixes + 20%–30% Armourer's Scrap MORE quality.",
      "Rare Body Armours are also one of only two regular armour/jewellery slots that naturally roll flat Spirit (+50–60+ Prefix)!"
    ],
    note: "Hidden Body Armour speed penalties: -3% Move Speed on Evasion/ES/Hybrid chests; -5% on heavy pure-Armour chests."
  },
  "falconers-jacket": {
    name: "Falconer's Jacket",
    subtitle: "Premier Hybrid Ev/ES Body Armour — Speed Implicit",
    category: "rare",
    patch: "0.2.0 / 1.0.1",
    props: ["Requires Level 75", "Defence Type: Hybrid Evasion / Energy Shield"],
    implicits: ["5% increased Movement Speed"],
    explicits: [
      "Offsets Body Armour's built-in -3% hidden movement penalty with a +5% Movement Speed implicit — huge mapping QoL for hybrid Ev/ES and Deflection builds."
    ]
  },
  "tasalian-focus": {
    name: "Tasalian Focus (Focus = Armour!)",
    subtitle: "Premier Lv 80 INT Off-Hand — Uses Armourer's Scrap",
    category: "magic",
    patch: "1.0.0 Reworked",
    props: ["Requires Level 80, 115 Int | Base ES: 91", "Quality Currency: Armourer's Scrap (NOT Etcher!)"],
    explicits: [
      "Patch 1.0.0 moved '+1 to Level of all Spell Skills' (and Amanamu's Minion) to PREFIX and converted spell damage prefixes to '% more Spell Damage' (up to 20–21%).",
      "Target +1 Skills + high % more Spell Damage + 250–400+ local ES + Cast Speed/Crit/Res."
    ],
    warnings: [
      "Focuses are classified as ARMOUR — always use Armourer's Scrap and Vaal Armourer's Infuser, NEVER Arcanist's Etcher!"
    ]
  },
  "targe-shield": {
    name: "Shields, Targes & Bucklers (1.0.0 Split)",
    subtitle: "4 Distinct Defensive Off-Hand Sub-Classes",
    category: "rare",
    patch: "1.0.0 Rework",
    props: ["Tower (STR): Raise Shield + Phys DR", "Crest (STR/INT): Raise Shield + ES", "Targe (STR/DEX): 25% Block + Parry", "Buckler (DEX): Evasion + Parry"],
    explicits: [
      "Patch 1.0.0 introduced Targes (e.g., Golden Targe, Lv 80) combining Armour/Evasion with active Parry synergy.",
      "Chase local % Block Chance, local Defences, Life, Additional Phys DR (up to 8% Tower), Deflection (Buckler/Targe), and high Res/Chaos Res."
    ],
    note: "Armourer's Scrap scales local Armour/Ev/ES/Runic Ward on shields, NEVER Block Chance."
  },
  "breach-ring": {
    name: "Breach Ring",
    subtitle: "Premier Endgame Ring — 40% Native Catalyst Cap",
    category: "rare",
    patch: "0.2.0 – 1.0.1",
    props: ["Base Catalyst Cap: 40%", "With Essence of the Breach: 60%", "With Vaal Catalysing Infuser: 70%*"],
    implicits: ["+20% to Maximum Quality"],
    explicits: [
      "Doubles normal 20% Catalyst scaling to 40% natively — turns 3 Attack Prefixes (Reaver), 3 Attributes (Adaptive), or Chaos/Ele Res rings into endgame monsters.",
      "Stacks multiplicatively with Ingenuity belt and Kalandra's Touch."
    ]
  },
  "refined-breach-ring": {
    name: "Refined Breach Ring",
    subtitle: "Genesis Tree Ring — 45% Native Catalyst Cap",
    category: "rare",
    patch: "0.5.0 Added",
    props: ["Base Catalyst Cap: 45%", "Source: 5% Genesis Tree birth (Refined Grip + Signet Wombgift)"],
    implicits: ["+25% to Maximum Quality"],
    explicits: [
      "Highest native Catalyst quality ring base in PoE2 — premier mirror-tier jewellery canvas."
    ]
  },
  "slot-shifter-rings": {
    name: "Dusk / Gloam / Penumbra / Tenebrous Rings",
    subtitle: "Special Affix-Shifting Ring Bases",
    category: "rare",
    patch: "0.5.0 / 1.0.1",
    props: ["Dusk: +1P / -1S (4P+2S)", "Gloam: -1P / +1S (2P+4S)", "Penumbra: +2P / -2S (5P+1S)", "Tenebrous: -2P / +2S (1P+5S)"],
    explicits: [
      "The ONLY standard gear bases that break the normal 3 Prefix + 3 Suffix limit!",
      "Use Dusk/Penumbra to stack extra Flat Damage/Life/Rarity Prefixes, or Gloam/Tenebrous to stack extra Resistances/Attributes/Cast Speed Suffixes."
    ]
  },
  "stellar-amulet": {
    name: "Stellar Amulet (Astramentis Chance Base)",
    subtitle: "Premier Attribute Amulet — Prime White Drop!",
    category: "rare",
    patch: "0.1.0 – 1.0.1",
    props: ["Requires Level: 24 (Check ilvl with Alt!)", "World-Drop Chance Target: Astramentis"],
    implicits: ["+(5–7) to all Attributes"],
    explicits: [
      "White Stellar Amulets are always valuable as Orb of Chance targets for Astramentis (especially 30% Exceptional white bases!).",
      "At ilvl 75–82+, also a premier crafting base for +3 Skill Levels, Spirit, and Attributes."
    ],
    note: "Classic ilvl lesson: an Act 2 ilvl 25 Stellar Amulet and a Map ilvl 82 Stellar Amulet look identical until you hold Alt!"
  },
  "solar-amulet": {
    name: "Solar Amulet",
    subtitle: "Premier Spirit Amulet Base",
    category: "rare",
    patch: "0.1.0 – 1.0.1",
    props: ["Pairs With: T1 Countess' +47–50 Spirit Prefix (60–65 Total Spirit!)"],
    implicits: ["+(10–15) to Spirit"],
    explicits: [
      "Solves Spirit bottlenecks for Minion, Herald, Archmage, and Meta-Gem builds in a single slot.",
      "Can also roll +3 Skill Levels (ilvl 75+ Suffix), Global % Defences, and hold a free Liquid Emotion Instilled Notable."
    ]
  },
  "enriched-amulets": {
    name: "Enriched Crimson & Enriched Bloodstone Amulets",
    subtitle: "Patch 1.0.1 Bloodbound Rogues Exclusive Bases",
    category: "rare",
    patch: "1.0.1 Added",
    props: ["Source: Bloodbound Rogues Hunting Grounds (Patch 1.0.1)"],
    implicits: [
      "Enriched Crimson Amulet: (1.5–3)% Life Regenerated per second",
      "Enriched Bloodstone Amulet: (5–7)% increased Maximum Life"
    ],
    explicits: [
      "Brand-new Patch 1.0.1 chase amulet bases offering rare percentage Life Regen and % Maximum Life implicits."
    ]
  },
  "belt-charm-slots": {
    name: "Belt Charm Slot Implicit (Patch 1.0.0 Cap)",
    subtitle: "+1–2 Implicit Charm Slots · Max 6 Equipped Charms",
    category: "mechanic",
    patch: "1.0.0 Standardized",
    props: ["Implicit Breakpoint: ilvl 30+", "Belt Implicit Roll: Has (1–2) Charm Slots (rerollable via Divine Orb)", "No Belt Catalysts in PoE2"],
    implicits: ["Has (1–2) Charm Slots (changed from 1–3 in Patch 1.0.0)"],
    explicits: [
      "Patch 1.0.0 standardized Belt implicits to +1–2 Charm Slots while DOUBLING max total equipped Charms from 3 → 6!",
      "Reach 3–6 equipped Charms via: 2-slot Belt + Act 2 Ancient Vows + Hunter's Talisman notable + Rune of Liberation + Idol of Maxarius + Bloodforged suffixes."
    ],
    warnings: [
      "PoE1 Trap: Heavy Belt's implicit in PoE2 is Stun Threshold (20–30%), NOT Strength! And Utility/Fine Belts CANNOT be Chanced into boss/Abyss drops Ingenuity or Darkness Enthroned."
    ]
  },

  /* ==================== 3. AFFIX MECHANICS & SKILL LEVELS (8) ==================== */
  "local-vs-global": {
    name: "Local vs. Global Modifiers ('Blue Numbers')",
    subtitle: "Why Local Mods Act Like Massive Multipliers",
    category: "mechanic",
    patch: "1.0.0 Updated",
    props: ["Visual Cue: Blue (augmented) headline stats at top of item card"],
    explicits: [
      "LOCAL mods (% Phys, Flat Weapon Dmg, Weapon Attack Speed, 1.0.0 Local % Crit, Local Armour/Ev/ES/Runic Ward/Block) directly alter the item's top blue stats and multiply with Quality and your entire passive tree.",
      "GLOBAL mods (% Elemental Damage with Attacks on weapons, conditional mods, flat damage on rings/gloves/quivers) add to your character's big global pool instead."
    ],
    warnings: [
      "#1 Weapon Trap: '% increased Elemental Damage with Attacks' on a weapon is GLOBAL — it is a nice bonus, NEVER a substitute for local flat/phys damage prefixes!"
    ]
  },
  "local-crit-100": {
    name: "Local % Increased Critical Hit Chance (1.0.0)",
    subtitle: "Martial Weapon Suffix Rework — T1 57–66% at ilvl 73",
    category: "rare",
    patch: "1.0.0 Changed",
    props: ["Slot: Martial Weapon Suffix", "T1 Roll: (57–66)% increased Local Crit (ilvl 73)"],
    explicits: [
      "Patch 1.0.0 changed Martial Weapon local crit from flat '+X.XX%' to local '% increased Critical Hit Chance' — multiplying the weapon's native base crit directly before global crit applies!",
      "Example: 60% increased local crit turns a 5% Sword into 8.0% base crit, or a 10% Shadow Dagger into an insane 16.0% base crit!"
    ],
    note: "Pre-1.0.0 legacy weapons in Standard retain old flat crit rolls; verify weapon-specific crit pools on poe2db.tw."
  },
  "caster-prefix-rework": {
    name: "Patch 1.0.0 Caster Weapon Prefix Rework",
    subtitle: "+Spell Skills Moved to Prefix + '% more Spell Damage'",
    category: "gem",
    patch: "1.0.0 Overhaul",
    props: ["Wands: +3 All Spell (P) & 52–57% more Spell (P)", "Staves: +4 All Spell (P) & 88–99% more Spell (P)", "Focuses: +1 All Spell (P) & 20–21% more Spell (P)"],
    explicits: [
      "Full Release 1.0.0 moved '+Level of all Spell Skills' on Wands, Staves, and Focuses (and Sceptre +4 Minion) from Suffix into PREFIX!",
      "Spell damage prefixes were upgraded to multiplicative '% more Spell Damage' — making them dramatically stronger than generic passive-tree 'increased' damage."
    ],
    note: "Amulets (+3), Helmets (+2 Minion), Gloves (+2 Melee), Quivers (+2 Proj), Bows/Spears (+4), and 2H Melee/Traps (+5) kept +Skill Levels as SUFFIXES!"
  },
  "double-rarity": {
    name: "Double Item Rarity (Prefix + Suffix Stacking)",
    subtitle: "Special PoE2 Affix Rule — Rings, Amulets & Helmets",
    category: "rare",
    patch: "0.1.0 – 1.0.1",
    props: ["Prefix Family: ItemFoundRarityIncreasePrefix (Pirate's / Hoarder's)", "Suffix Family: ItemFoundRarityIncrease (of Plunder → of Windfall)"],
    explicits: [
      "'% increased Rarity of Items found' can roll as BOTH a Prefix AND a Suffix on Rings, Amulets, and Helmets (Suffix-only on Gloves/Boots).",
      "Stacking both lets a single Helmet or Gold Ring hit 40%+ Item Rarity!"
    ],
    warnings: [
      "Item Rarity has NO Catalyst tag — Catalysts can never scale Item Rarity."
    ]
  },
  "ring-cast-speed": {
    name: "Ring Speed Quirk (Cast Speed Only!)",
    subtitle: "Rare Rings Roll Cast Speed, NOT Generic Attack Speed",
    category: "magic",
    patch: "0.1.0 – 1.0.1",
    props: ["Ring Suffix: up to ~21–24% Cast Speed", "Attack Speed Slots: Weapons, Gloves, Quivers"],
    explicits: [
      "Rare Rings can roll high Cast Speed as a Suffix, but CANNOT naturally roll generic Attack Speed as a standard explicit affix.",
      "Attack builds look for 2–3 Flat Added Attack Damage Prefixes + Resistances/Attributes/Life on Rings (especially Breach Rings with Reaver Catalysts)."
    ]
  },
  "surpassing-proj": {
    name: "Surpassing Additional Projectile (Bows)",
    subtitle: "Endgame Bow Multiplier — Gemini Implicit + ilvl 82 Suffix",
    category: "rare",
    patch: "1.0.0 / 1.0.1",
    props: ["Gemini Bow Implicit: +50% Surpassing chance", "Bow Suffix: of the Multitude (ilvl 82)", "Also rolls on Quivers"],
    explicits: [
      "Grants a Surpassing chance for Bow Attacks to fire an additional projectile (percentages above 100% guarantee +1 and give a chance for +2!)."
    ]
  },
  "time-lost-jewel": {
    name: "Jewels & Time-Lost Jewels (Max 4 Mods!)",
    subtitle: "Passive Tree Sockets — 2P + 2S Cap & Refined Catalysts",
    category: "magic",
    patch: "0.5.0 / 0.5.4b",
    props: ["Rare Cap: 4 Mods (2P + 2S) — NEVER 6!", "Base Types: Ruby (STR), Emerald (DEX), Sapphire (INT), Time-Lost"],
    explicits: [
      "Time-Lost Jewels boost allocated Small Passives and Notables in their tree radius.",
      "Golden Rule: Match 3–4 mods to ONE build AND ONE Refined Catalyst tag (20% cap, fixed for Time-Lost Jewels in 0.5.4b)."
    ],
    note: "Recycle mismatched 4-mod junk jewels 3-to-1 at the Forgemaster's Bench!"
  },
  "modifier-tags": {
    name: "Modifier Tags (Grey Alt-Tooltip Keywords)",
    subtitle: "How Catalysts, Essences & Omens Read Your Item",
    category: "mechanic",
    patch: "0.1.0 – 1.0.1",
    props: ["Examples: Physical, Fire, Cold, Lightning, Chaos, Attack, Caster, Life, Mana, Defences, Speed, Attribute, Minion"],
    explicits: [
      "Hold Alt to see the grey tags beside each modifier's tier header.",
      "Standard Catalysts (Rings/Amulets), Refined Catalysts (Jewels), and Omen of Catalysing Exaltation interact strictly with modifiers carrying their matching tag."
    ]
  },

  /* ==================== 4. CRAFTING CURRENCIES & GREATER/PERFECT ORBS (16) ==================== */
  "orb-of-transmutation": {
    name: "Orb of Transmutation",
    subtitle: "Tier 1 Starter Orb — Normal → 1-Mod Magic",
    category: "currency",
    patch: "0.3.0 Greater/Perfect",
    props: ["Standard: Min Mod Lvl 1", "Greater: Min Mod Lvl 44", "Perfect: Min Mod Lvl 70"],
    explicits: [
      "Upgrades a Normal (white) item into a Magic (blue) item with 1 random modifier.",
      "Use Greater or Perfect Transmutations on clean ilvl 81–82+ white bases to cut out low-tier filler mods right on step 1!"
    ],
    note: "No Orb of Alteration exists in PoE2 — test fresh white drops cheaply and move on if it misses."
  },
  "orb-of-augmentation": {
    name: "Orb of Augmentation",
    subtitle: "Tier 1 Starter Orb — 1-Mod Magic → 2-Mod Magic",
    category: "currency",
    patch: "0.3.0 Greater/Perfect",
    props: ["Standard: Min Mod Lvl 1", "Greater: Min Mod Lvl 44", "Perfect: Min Mod Lvl 70"],
    explicits: [
      "Adds a 2nd modifier (matching the open Prefix or Suffix slot) to a 1-mod Magic item.",
      "Pro Tip: Always Augment a promising 1-mod Magic item BEFORE applying a Lesser/Normal/Greater Essence so you enter Rare with 2 good mods!"
    ]
  },
  "regal-orb": {
    name: "Regal Orb",
    subtitle: "Tier 1 Starter Orb — Magic → 3-Mod Rare",
    category: "currency",
    patch: "0.3.0 Greater/Perfect",
    props: ["Standard: Min Mod Lvl 1", "Greater: Min Mod Lvl 35", "Perfect: Min Mod Lvl 50", "10 Regal Shards = 1 Orb"],
    explicits: [
      "Upgrades a Magic (blue) item into a Rare (yellow) item, preserving existing mods and adding 1 random modifier.",
      "Budget Rule: Only Regal a Magic base that already has 1–2 strong matching mods (or use a Lesser/Normal/Greater Essence for a guaranteed 3rd mod instead!)."
    ]
  },
  "exalted-orb": {
    name: "Exalted Orb",
    subtitle: "Core PoE2 Slam Orb — Adds 1 Mod to a Rare",
    category: "currency",
    patch: "0.3.0 Greater/Perfect",
    props: ["Standard: Min Mod Lvl 1", "Greater: Min Mod Lvl 35", "Perfect: Min Mod Lvl 50"],
    explicits: [
      "Adds 1 random modifier to a Rare item with an open Prefix or Suffix (up to 3P + 3S max on gear, 2P + 2S on jewels).",
      "Pairs with Omen of Sinistral/Dextral Exaltation (force P/S), Greater Exaltation (+2 mods), or Catalysing Exaltation (consumes Catalyst Q to weight tags)."
    ],
    note: "Follow the 3-Good-Mod Rule: don't burn Exalts on a 1-mod brick — check '/' The Market first!"
  },
  "orb-of-alchemy": {
    name: "Orb of Alchemy",
    subtitle: "Direct Rare Shortcut — Normal OR Magic → 4-Mod Rare",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Targets: Normal (White) OR Magic (Blue)", "No Greater/Perfect Alchemy Exists"],
    explicits: [
      "Upgrades a Normal or Magic item directly into a 4-modifier Rare item.",
      "On a Magic item, existing modifiers are discarded and freshly rolled — great for quickly rolling strong bases or Waystones."
    ]
  },
  "greater-perfect-orbs": {
    name: "Greater & Perfect Currency Orbs",
    subtitle: "Minimum Modifier Level Floors (Added Patch 0.3.0)",
    category: "currency",
    patch: "0.3.0 – 1.0.1",
    props: ["Transmute & Augment: Greater = Lvl 44 | Perfect = Lvl 70", "Regal, Exalt & Chaos: Greater = Lvl 35 | Perfect = Lvl 50"],
    explicits: [
      "Enforce a guaranteed Minimum Modifier Level FLOOR on the newly rolled stat, blocking low-level Act 1 filler rolls on endgame bases."
    ],
    warnings: [
      "Floor vs. Ceiling Rule: Your item's ilvl is still the CEILING — using a Perfect Orb on an ilvl 40 item cannot roll mods above ilvl 40! Beginners should sell Perfect Orbs on Ange's Currency Exchange early."
    ]
  },
  "poe2-chaos-orb": {
    name: "Chaos Orb (PoE2 Surgical Swap)",
    subtitle: "Removes 1 Random Mod & Adds 1 Random Mod — Never Wipes!",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Standard: Lvl 1+ | Greater: Lvl 35+ | Perfect: Lvl 50+", "Respects Fractured Golden Mods"],
    explicits: [
      "Unlike PoE1, a PoE2 Chaos Orb NEVER wipes an entire Rare item — it surgically removes 1 random non-fractured modifier and adds 1 random modifier.",
      "Combines with Omen of Whittling (removes lowest-lvl mod) or Sinistral/Dextral Erasure (removes Prefix/Suffix only)."
    ]
  },
  "orb-of-annulment": {
    name: "Orb of Annulment",
    subtitle: "Surgical Removal — Removes 1 Random Mod",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Respects Fractured Golden Mods", "Pairs With: Sinistral/Dextral Annulment & Omen of Light"],
    explicits: [
      "Removes 1 random non-fractured modifier from a Magic or Rare item to free up an open crafting slot.",
      "With Omen of Light active, removes ONLY the Desecrated modifier — creating a clean retry loop at the Well of Souls!"
    ]
  },
  "divine-orb": {
    name: "Divine Orb",
    subtitle: "Rerolls Numeric Values Within Current Tiers",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Never Changes Modifier Tiers or Fractured Values", "Pairs With: Omen of the Blessed / Omen of Sanctification"],
    explicits: [
      "Randomizes numeric rolls within each modifier's existing tier bracket (also rerolls ilvl 30+ Belt Charm Slots within 1–2).",
      "Always Divine a chase roll BEFORE Fracturing it! With Omen of the Blessed, rerolls implicits only; with Omen of Sanctification, multiplies mods 0.78×–1.22× and locks."
    ]
  },
  "orb-of-chance": {
    name: "Orb of Chance",
    subtitle: "Normal (White) → World-Drop Chase Unique Gamble",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["10 Chance Shards = 1 Orb (Disenchant junk Uniques!)", "Target: Normal (White) Items ONLY"],
    explicits: [
      "Attempts to transform a white base into a global world-drop Unique on that exact base (or destroys it): White Stellar Amulet → Astramentis; Heavy Belt → Headhunter; Gold Amulet → Eye of Chayula.",
      "Bonus: Chancing a 30% Exceptional white base preserves its over-quality or extra socket on hit!"
    ],
    warnings: [
      "CANNOT create boss-exclusive or league-restricted Uniques (like Ingenuity from King in the Mists or Abyss-drop Darkness Enthroned)!"
    ]
  },
  "fracturing-orb": {
    name: "Fracturing Orb (1.0.0 Rule)",
    subtitle: "Permanently Locks 1 Random Ordinary Modifier in Gold",
    category: "fractured",
    patch: "1.0.0 Updated",
    props: ["Minimum Requirement: ≥4 Ordinary Fracturable Modifiers", "Source: Corrupted/Cleansed Endgame Mechanics"],
    fractured: "Locks 1 random ordinary explicit mod permanently (25% shot on a 4-mod Rare)",
    explicits: [
      "Once locked in gold, no Chaos, Annul, Essence, or Divine Orb can ever alter that modifier."
    ],
    warnings: [
      "Patch 1.0.0 Rule: Desecrated modifiers CANNOT be fractured AND no longer count toward the 4-mod minimum (closing the old 3-ordinary + 1-Desecrated trick)!"
    ]
  },
  "artificers-orb": {
    name: "Artificer's Orb & Shards",
    subtitle: "Adds Augment / Rune Sockets to Gear",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["10 Artificer's Shards = 1 Orb", "Source: Salvage Bench (1 Shard per socket)"],
    explicits: [
      "Adds an Augment socket to martial weapons or armour up to standard limits (typically 1 on 1H/helm/gloves/boots; 2 on 2H/body armour).",
      "Drop Runes/Soul Cores directly into sockets to patch resists or add local % Phys/Defences while leveling."
    ],
    note: "Overwriting a socketed Rune destroys the old Rune (even on Corrupted gear!)."
  },
  "orb-of-extraction": {
    name: "Orb of Extraction",
    subtitle: "Recovers Valuable Non-Socket-Bound Augments",
    category: "currency",
    patch: "0.5.0 – 1.0.1",
    props: ["Trade-off: Destroys Host Item to Save Socketed Runes/Idols"],
    explicits: [
      "Destroys the equipped item to recover its socketed Runes, Soul Cores, or Azmeri Idols intact."
    ],
    warnings: [
      "Cannot recover Socket-Bound augments (such as Aldur's Legacy runes). Overwriting a Rune directly destroys the old Rune instead of the host item."
    ]
  },
  "vaal-orb": {
    name: "Vaal Orb (Final Corruption Gamble)",
    subtitle: "Irreversible Endgame Finisher — Stamps 'Corrupted'",
    category: "corrupted",
    patch: "0.1.0 – 1.0.1",
    props: ["Always Step 4 (Final Lock Step!)"],
    corrupted: "Corrupted — Permanently Blocks Normal Crafting",
    explicits: [
      "Unpredictably modifies an item: can add +1 Augment Socket (martial/armour), nudge quality ±10% clamped 0–23% (caster weapons/flasks/charms/gems), add a Corrupted Enchantment, or brick mods."
    ],
    note: "Corrupted items CAN still swap non-limited Runes, be Salvaged at the Salvage Bench, or be double-corrupted via Architect's Orb."
  },
  "architects-orb": {
    name: "Architect's Orb",
    subtitle: "Atziri's Temple — Double-Corrupt Already-Corrupted Gear",
    category: "corrupted",
    patch: "0.4.0+",
    props: ["Target: Already-Corrupted Gear or Jewels", "Odds: 50% Destroy / 50% Add 2nd Corrupted Enchantment"],
    corrupted: "High-Risk 50/50 Double-Corruption Finisher",
    explicits: [
      "Can even target gear that became Corrupted from a failed Vaal Infuser click."
    ]
  },
  "hinekoras-lock": {
    name: "Hinekora's Lock",
    subtitle: "Mirror-Tier Foresight Currency — Beginners: SELL IT!",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Effect: Previews Exact Outcome of Next Currency Click"],
    explicits: [
      "Lets mirror-tier crafters preview the exact result of their next Vaal Orb, Vaal Infuser, Fracturing Orb, or Sanctification before committing."
    ],
    warnings: [
      "Beginner Golden Tip: If a Hinekora's Lock ever drops for you, DO NOT click it on mid-tier gear — sell it via Ange's Currency Exchange to fund your entire build!"
    ]
  },

  /* ==================== 5. ESSENCES, ALLOYS, BONES, CATALYSTS & QUALITY (11) ==================== */
  "essences-rework": {
    name: "Reworked Essences (Magic → Rare ONLY!)",
    subtitle: "Guaranteed Fixed Modifiers — Overhauled Patch 0.3.0",
    category: "currency",
    patch: "0.3.0 / 0.5.0 Cap",
    props: ["Lesser / Normal / Greater: Magic → Rare ONLY", "Perfect / Corrupted: Swap 1 Mod on Rare", "Cap: 1 Crafted Modifier per Item"],
    explicits: [
      "Lesser, Normal, and Greater Essences ONLY work on Magic (blue) items — they upgrade Magic → Rare with a guaranteed slot-specific modifier (NOT on White bases!).",
      "Perfect & Corrupted Essences (Hysteria, Horror [60% Augment effect], Delirium, Insanity, Abyss, Breach) remove 1 random mod on a Rare and add an elite Crafted Modifier."
    ],
    warnings: [
      "1 Crafted Modifier Cap (0.5.0+): Essences and Alloys share ONE Crafted Modifier slot per item (separate from the 1-Desecrated-mod limit)."
    ],
    note: "Always Augment a 1-mod Magic item to 2 good mods BEFORE applying a Lesser/Normal/Greater Essence!"
  },
  "essence-of-the-breach": {
    name: "Essence of the Breach",
    subtitle: "Corrupted Essence — Fractured +20% Max Quality on Rare Jewellery",
    category: "fractured",
    patch: "1.0.0 Fractured",
    props: ["Target: Rare Rings & Amulets ONLY (Not Uniques)", "Req. Level: 57"],
    fractured: "Jewellery: +20% to Maximum Quality (Fractured in Patch 1.0.0)",
    explicits: [
      "Removes 1 random mod on a Rare Ring or Amulet and adds a Fractured +20% Max Quality prefix — unlocking 40% standard jewellery (pushing +3 Spell/Minion Skill amulets to +4 at ≥34% Catalyst Q!)."
    ]
  },
  "sanguar-essences": {
    name: "Bloodbound Essence & Essence of the Sanguar",
    subtitle: "Patch 1.0.1 Conquerors Corrupted Essences",
    category: "corrupted",
    patch: "1.0.1 Added",
    props: ["Target: Rare Weapons (Swaps 1 Random Mod)", "Shares 1-Crafted-Modifier Cap"],
    explicits: [
      "Bloodbound Essence (Rare Martial Weapon Suffix): Critical Hits inflict Corrupted Blood.",
      "Essence of the Sanguar (Rare Wand / Staff Suffix): Empowered Spells inflict Corrupted Blood."
    ],
    note: "Added in Patch 1.0.1; pairs with Omen of Dextral Crystallisation to target Suffixes safely."
  },
  "alloys-crafted-cap": {
    name: "Alloys & The 1-Crafted-Modifier Cap",
    subtitle: "Rare Mod-Swapping Currencies (Patch 0.5.0+)",
    category: "currency",
    patch: "0.5.0 / 1.0.0 Omen",
    props: ["Examples: Runic, Adaptive, & Celestial Alloys", "Target: Rare Items (Swaps 1 Random Mod)"],
    explicits: [
      "Work like Perfect Essences on Rare gear to swap 1 random modifier for a unique guaranteed Crafted Modifier.",
      "Patch 1.0.0 updated Omen of Sinistral/Dextral Crystallisation so it now works with Alloys as well as Perfect/Corrupted Essences!"
    ],
    warnings: [
      "Shares the strict 1-Crafted-Modifier limit with Essences — an item cannot hold both an Essence crafted mod and an Alloy crafted mod at once."
    ]
  },
  "abyssal-bones": {
    name: "Abyssal Bones (Desecration Crafting)",
    subtitle: "Gnawed (≤64) · Preserved (Uncapped) · Ancient (Endgame)",
    category: "sanctified",
    patch: "0.3.0 – 1.0.1",
    props: ["Jawbone: Weapons/Quivers | Rib: Armour | Collarbone: Jewellery | Cranium: Jewels"],
    explicits: [
      "Apply slot-matched Bones to a Rare item to infuse 1 hidden Desecrated modifier (keep an open slot so it doesn't overwrite a good stat!).",
      "Gnawed = ilvl ≤ 64; Preserved = uncapped standard endgame; Ancient = elite endgame drops (Vessel of Kulemak) guaranteeing high mod levels."
    ]
  },
  "well-of-souls": {
    name: "Well of Souls (Act 2 Unveiling)",
    subtitle: "Mastodon Badlands → Lightless Passage",
    category: "mechanic",
    patch: "0.3.0 – 1.0.1",
    props: ["Choice: Pick 1 of 3 Revealed Lich Modifiers", "Lich Pools: Amanamu, Kurgal, Ulaman"],
    explicits: [
      "Unveils hidden Abyssal Desecrated modifiers (e.g., 'of Kurgal' +(3–5)% Skill Quality on Amulets).",
      "Combine with Omen of Abyssal Echoes (reroll 3 choices once) and Omen of Light (Annul removes ONLY the Desecrated mod to retry safely)."
    ]
  },
  "catalysts-13": {
    name: "Standard Catalysts (13 Families — Genesis Tree)",
    subtitle: "Rings & Amulets ONLY — NOT Belts!",
    category: "currency",
    patch: "0.5.0 / 0.5.2 Necrotic",
    props: ["Cap: 20% Std / 40% Breach / 45% Refined Breach", "Farm: Exclusively Genesis Tree (0.5.0+)"],
    explicits: [
      "13 tag-specific families (incl. 0.5.2 Necrotic for Minions) add +1% increased magnitude per 1% Q (always floored down!).",
      "Flagship Breakpoint: ≥34% Sibilant (Caster) or Necrotic (Minion) Catalyst turns +3 Skill Amulets into +4!"
    ],
    warnings: [
      "Belts CANNOT take Catalysts! Applying a different Catalyst overwrites and resets existing Catalyst quality."
    ]
  },
  "refined-catalysts": {
    name: "Refined Catalysts (All 13 Jewel Families)",
    subtitle: "Regular & Time-Lost Jewels — Up to 20% Quality",
    category: "currency",
    patch: "0.5.0 / 0.5.4b Fixed",
    props: ["Targets: Regular & Time-Lost Jewels", "Farm: Exclusively Genesis Tree"],
    explicits: [
      "Scales every modifier sharing 1 matching tag on a Jewel up to 20% (making single-tag 3–4 mod jewels exponentially stronger).",
      "Patch 0.5.4b fixed Time-Lost Jewel passive tree scaling with Refined Catalysts."
    ]
  },
  "liquid-emotions": {
    name: "Liquid Emotions (fka Distilled Emotions)",
    subtitle: "Amulet Instilling (Anoints) & Jewel Crafting",
    category: "currency",
    patch: "0.3.0 / 0.4.0 Changed",
    props: ["Amulets: 3 Emotions → Free Instilled Notable", "Jewels: Single Emotion → Guaranteed Mod"],
    explicits: [
      "Instills a free Notable Passive directly onto an Amulet above the divider (does NOT consume Prefix/Suffix slots and can be freely overwritten later).",
      "Single Liquid Emotions craft guaranteed modifiers onto Jewels."
    ],
    warnings: [
      "Outdated Guide Trap: Liquid Emotions STOPPED instilling Waystones in Patch 0.4.0! Endgame Delirium maps use Precursor Tablets instead."
    ]
  },
  "quality-currencies": {
    name: "Standard Quality Currencies (Know Your Targets!)",
    subtitle: "Whetstone · Scrap · Etcher · Bauble (20% Standard Cap)",
    category: "currency",
    patch: "0.2.0 – 1.0.1",
    props: ["Whetstone: Martial + Talismans (+1% MORE Phys)", "Scrap: Armour + Shields + Focuses (+1% MORE Def/Ward)", "Etcher: Wands/Staves/Sceptres (Skill Q only)", "Bauble: Life/Mana Flasks ONLY (+1% MORE Recov)"],
    explicits: [
      "Weapon Phys, Armour/Focus Defences, and Flask Recovery quality are multiplicative MORE bonuses in PoE2!"
    ],
    warnings: [
      "Top Mis-Targets: Focuses take Armourer's Scrap (NOT Etcher); Talismans take Whetstones; Charms CANNOT take Baubles; Sceptre quality NEVER scales Spirit!"
    ]
  },
  "vaal-infusers": {
    name: "The 4 Split Vaal Infusers (Atziri's Temple)",
    subtitle: "Over-Quality Push (+10% Above Max Cap)",
    category: "corrupted",
    patch: "0.5.0 Split / 1.0.0 50%",
    props: ["4 Types: Blacksmith's, Armourer's, Arcanist's, Catalysing", "Requires: Item already at ≥ Max Quality"],
    corrupted: "Escalating Corruption Risk Above 20% (Never Bricks Mods)",
    explicits: [
      "Pushes quality +10% beyond standard cap (20% → 30%, or 40%-max 1H Maces → 50% under Patch 1.0.0's raised 50% cap).",
      "Failure simply stamps Corrupted without touching affixes — always Infuse blank/cheap bases BEFORE spending big currency on affixes!"
    ]
  },

  /* ==================== 6. BENCHES, NPCS, TRADE & FILTER TOOLS (10) ==================== */
  "salvage-bench": {
    name: "Salvage Bench (Act 1: Renly)",
    subtitle: "Recycle Quality & Socketed Gear — Including Corrupted!",
    category: "mechanic",
    patch: "0.1.1 / 0.5.0 Catalysts",
    props: ["Unlock: Act 1 'Finding the Forge'", "Quality Yield: floor(Q/5) + remainder chance", "Socket Yield: 1 Artificer's Shard / socket"],
    explicits: [
      "Accepts Normal, Magic, Rare, and CORRUPTED gear with Quality or Sockets, plus quality Flasks/Charms (0.1.1+) and Catalyzed Rings/Amulets (0.5.0+).",
      "Buy vendor items matching '\"quality\"' in town for Gold and Salvage them for cheap Whetstones/Scraps/Etchers!"
    ],
    warnings: [
      "REJECTS Gems! Permanently destroys the item AND socketed Runes with NO buyback — never accidentally Salvage an unwanted Unique (Disenchant it for Chance Shards!)."
    ]
  },
  "disenchanting": {
    name: "Disenchanting (Town Caster NPCs)",
    subtitle: "Una · Zarka · Servi — Turn Junk Uniques into Chance Shards!",
    category: "mechanic",
    patch: "0.1.0 – 1.0.1",
    props: ["Magic → 1 Transmute Shard", "Rare → 1–2 Regal Shards (2 if 6 mods)", "Unique → 1–2 Chance Shards (2 if 6+ mods)", "10 Shards = 1 Full Orb"],
    explicits: [
      "Always Disenchant unwanted Uniques to stockpile Chance Shards for Orb of Chance gambles on Exceptional bases (e.g., white Stellar Amulets & Heavy Belts)."
    ],
    warnings: [
      "Normal (white) items cannot be disenchanted. Only Disenchant Magic/Rare junk if you prefer shards over Gold."
    ]
  },
  "forgemasters-bench": {
    name: "Forgemaster's Bench (3-to-1 Station)",
    subtitle: "Act 3 'Treasures of Utzaal' — Renamed in Patch 1.0.0",
    category: "mechanic",
    patch: "1.0.0 Renamed",
    props: ["Input: 3 Identical Uncorrupted Same-Base & Rarity Items", "Waystones: 3 Same-Tier → +1 Tier Waystone"],
    explicits: [
      "Combines 3 matching items (Rings, Amulets, Rares, Jewels, Flasks, Charms) into 1 fresh rolled item, or upgrades 3 same-tier Waystones / Runes / Essences / Catalysts / Emotions."
    ],
    warnings: [
      "CRITICAL ilvl RULE: Output gear inherits the LOWEST ilvl of the 3 inputs! Mixing one ilvl 28 ring with two ilvl 82 rings bricks the result down to ilvl 28!"
    ],
    note: "Formerly called the Reforging Bench prior to 1.0.0 — distinct from Varric's new Reforging Bench!"
  },
  "varrics-reforging-bench": {
    name: "Varric's Reforging Bench (1.0.0 Conquerors)",
    subtitle: "Targeted Single-Item Fractured Reforging — Act 1 'Forged in Blood'",
    category: "fractured",
    patch: "1.0.0 / 1.0.0c",
    props: ["One-Shot Rule: Once per Item (Cannot Already Be Fractured)", "Distinct From 3-to-1 Forgemaster's Bench!"],
    fractured: "Marked unwanted mods are replaced with random permanently Fractured rolls",
    explicits: [
      "Apply Forgemarks, Sanguar upgrade materials (ilvl ≤ 35), or endgame Bloodvials (ilvl 65+ Suffix-only Bloodforged mods) to mark lines, then execute once at Varric's bench."
    ],
    note: "Apply ALL desired marks before hitting Reforge — the item cannot be reforged a second time."
  },
  "forgemarks-bloodvials": {
    name: "Forgemarks, Sanguar Materials & Bloodvials",
    subtitle: "Patch 1.0.0 / 1.0.0c Conquerors Bench Currencies",
    category: "fractured",
    patch: "1.0.0c Renamed",
    props: ["Reroll Marks: Crimson/Sovereign Iron, Scarlet Hide, Vermilion Gold", "Upgrade Marks (≤ilvl 35): Sanguar Resin / Thread / Oil", "Endgame (ilvl 65+): Bloodvials (Suffix-Only)"],
    explicits: [
      "Sanguar Resin (Weapons/Quivers), Sanguar Thread (Armour/Belts), and Sanguar Oil (Rings/Amulets) upgrade a chosen modifier's tier by +1 on ≤ilvl 35 gear before locking it.",
      "Bloodvials place a Bloodmark on a Suffix to roll exclusive Bloodforged modifiers (e.g., extra Charm slots on belts or unique granted skills)."
    ]
  },
  "verisium-anvil": {
    name: "Verisium Anvil (NPC Farrow)",
    subtitle: "Expedition Runeforging — Always Do Step 1 FIRST!",
    category: "warning",
    patch: "0.5.0 Added",
    props: ["Quest: Farrow's 'The Runeseeker'", "Cannot Target: Corrupted, Mirrored, or Sanctified Items"],
    explicits: [
      "Spends Verisium to add Runic Ward to armour/shields/focuses or upgrade low-level Uniques to higher-tier bases."
    ],
    warnings: [
      "WIPES EXISTING QUALITY & CATALYSTS! Always Runeforge FIRST, and double-check the preview window before Runeforging skill-granting Uniques."
    ]
  },
  "ange-merchant-tab": {
    name: "Ange — Merchant's Tabs & Currency Exchange",
    subtitle: "Act 4 / Hideout — Offline Async Trade & Instant Stackables",
    category: "mechanic",
    patch: "0.3.0 – 1.0.1",
    props: ["Quick Shop Hotkey: Ctrl + Alt + Click Ange", "Seller Gold Fee: 0 Gold! (Buyer Pays Gold Fee)"],
    explicits: [
      "Merchant's Tabs: List priced gear, Uniques, Jewels, and Waystones that buyers purchase INSTANTLY even while you are offline!",
      "Currency Exchange: Instant automated trading for all stackables (Orbs, Omens, Essences, Catalysts, Bones, Runes, Emotions)."
    ],
    note: "Beginner Wealth Rule: Liquidate rare crafting mats (Perfect Orbs, Omens, Ancient Bones, Locks) on Ange's Currency Exchange to buy guaranteed upgrades!"
  },
  "the-market-hotkey": {
    name: "The Market ('/' In-Game Browser)",
    subtitle: "Official Price-Checking & Instant Buying ('Secure Item')",
    category: "mechanic",
    patch: "0.3.0 – 1.0.1",
    props: ["Hotkey: Press '/' Anywhere In-Game", "Buy Action: 'Secure Item' → Auto-Teleport to Seller's Ange"],
    explicits: [
      "Search comparable bases + your top 2–3 stats in seconds to price-check drops before deciding to sell, craft, or disenchant.",
      "Buying a finished mid-tier upgrade via '/' is almost always 3×–5× cheaper than self-crafting early on!"
    ]
  },
  "mass-identify": {
    name: "Free Instant Mass-Identify (Ctrl + Left-Click)",
    subtitle: "The Hooded One (Campaign) · Doryani (Endgame/Hideout)",
    category: "mechanic",
    patch: "0.1.0 – 1.0.1",
    props: ["Hotkey: Ctrl + Left-Click NPC", "Cost: 0 Gold / 0 Scrolls of Wisdom"],
    explicits: [
      "Identifies every single unidentified item in your inventory in one instant click for FREE — stop burning Scrolls of Wisdom one by one in town!"
    ]
  },
  "filterblade-neversink": {
    name: "FilterBlade.xyz & NeverSink#3349",
    subtitle: "Cloud-Synced PoE2 Loot Filters — PC, PS5 & Xbox!",
    category: "mechanic",
    patch: "0.1.0 – 1.0.1",
    props: ["Enable In-Game: Options → Game → Guidance → Item Filter", "Progression: Regular/Semi-Strict → Strict → Very/Uber Strict"],
    explicits: [
      "Solves 80% of drop triage automatically by color-coding Tier 2–5 drops, Exceptional white bases, ilvl 81–82+ meta bases, Salvage fodder, and high-value Omens/Orbs.",
      "Follow NeverSink#3349 on pathofexile.com or sync via FilterBlade.xyz for automatic Patch 1.0.1 economy updates on PC and Consoles."
    ]
  },

  /* ==================== 7. KEY OMENS & REMOVED TRAPS (8) ==================== */
  "omen-of-whittling": {
    name: "Omen of Whittling",
    subtitle: "Active Ritual Omen — Surgical Low-Tier Chaos Removal",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Activation: Right-click in inventory (glowing red border)", "Pairs With: Next Chaos Orb"],
    explicits: [
      "Forces your next Chaos Orb to remove the LOWEST-level-requirement non-fractured modifier before adding a new random modifier."
    ],
    note: "Tip for beginners: High-value Ritual drop — sell via Ange's Currency Exchange unless you're finishing a near-BiS craft!"
  },
  "omen-sinistral-dextral": {
    name: "Sinistral vs. Dextral Omens (Prefix vs. Suffix)",
    subtitle: "Active Ritual Omens — Erasure · Annulment · Exaltation · Necromancy",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Memory Trick: SINISTRAL = Left = PREFIXES | DEXTRAL = Right = SUFFIXES"],
    explicits: [
      "Sinistral/Dextral Erasure (Chaos removes P/S), Annulment (Annul removes P/S), Exaltation (Exalt adds P/S), Necromancy (Desecration adds P/S), and Crystallisation (Essence/Alloy removes P/S)."
    ]
  },
  "omen-catalysing-exaltation": {
    name: "Omen of Catalysing Exaltation",
    subtitle: "Active Ritual Omen — Tag-Weighted Ring/Amulet Slam",
    category: "warning",
    patch: "Active 1.0.1",
    props: ["Pairs With: Next Exalted Orb (Std/Greater/Perfect) on Catalyzed Ring/Amulet"],
    explicits: [
      "CONSUMES all Catalyst quality on a Ring or Amulet to heavily weight your next Exalted Orb toward modifiers matching that Catalyst's tag."
    ],
    warnings: [
      "Remember to re-apply Catalysts afterward once your affixes are finished!"
    ]
  },
  "omen-crystallisation": {
    name: "Omen of Sinistral / Dextral Crystallisation",
    subtitle: "Active Ritual Omen — Safe Essence & Alloy Swaps",
    category: "currency",
    patch: "1.0.0 Alloy Support",
    props: ["Pairs With: Perfect Essence, Corrupted Essence, OR Alloy (added 1.0.0)"],
    explicits: [
      "Forces your next Perfect/Corrupted Essence or Alloy to remove a Prefix (Sinistral) or Suffix (Dextral) only when swapping in its guaranteed Crafted Modifier."
    ]
  },
  "omen-abyss-suite": {
    name: "Abyssal Omen Suite (Echoes · Light · Lich Omens)",
    subtitle: "Active Abyss Omens — Deterministic Well of Souls Control",
    category: "sanctified",
    patch: "Active 1.0.1",
    props: ["Omen of Abyssal Echoes: Reroll 3 choices once", "Omen of Light: Annul removes ONLY Desecrated mod", "Liege / Blackblooded / Sovereign: Force Amanamu / Kurgal / Ulaman (ilvl 65+)"],
    explicits: [
      "Turns Abyssal Desecration into one of PoE2's safest deterministic finishers — Omen of Light lets you cleanly wipe a missed reveal without touching your other 5 mods!"
    ]
  },
  "omen-of-sanctification": {
    name: "Omen of Sanctification",
    subtitle: "Active Ritual Omen — Irreversible 0.78×–1.22× Finisher",
    category: "sanctified",
    patch: "Active 1.0.1",
    props: ["Pairs With: Divine Orb on a Rare Item"],
    sanctified: "Multiplies explicit rolls by 78%–122% and permanently stamps Sanctified",
    warnings: [
      "Always finish Quality, Catalysts, Sockets, Runes, and Amulet Instills BEFORE Sanctifying!"
    ]
  },
  "removed-recombinator": {
    name: "REMOVED: Expedition Recombinator & Omen of Recombination",
    subtitle: "Outdated 0.2–0.4 Guide Trap — Deleted in Patch 0.5.0!",
    category: "corrupted",
    patch: "REMOVED 0.5.0",
    corrupted: "DISABLED / DELETED — Does NOT Exist in Patch 1.0.1",
    explicits: [
      "Grinding Gear Games disabled the Expedition Recombinator bench and deleted Omen of Recombination on login in Patch 0.5.0 (Return of the Ancients)."
    ],
    warnings: [
      "Do NOT hoard mediocre 1-mod Magic items expecting to recombine them — ignore older 0.2.0–0.4.0 YouTube guides!"
    ]
  },
  "removed-homogenising": {
    name: "REMOVED: Homogenising & Waystone Chaotic Omens",
    subtitle: "Outdated Crafting Guide Traps — Disabled 0.4.0 / 1.0.0",
    category: "corrupted",
    patch: "REMOVED 0.4.0 / 1.0.0",
    corrupted: "NO LONGER DROP IN PATCH 1.0.1",
    explicits: [
      "Omen of Homogenising Exaltation & Coronation were disabled from dropping in Patch 0.4.0 (legacy Standard copies only).",
      "Omen of Chaotic Rarity / Quantity / Monsters / Effectiveness (Waystone Omens) were removed in Patch 1.0.0's Atlas overhaul."
    ]
  }
};

/* Helper for generating consistent inline tooltip HTML */
window.basesTermHtml = function (key, labelOverride) {
  const entry = window.BASES_TOOLTIPS[key];
  if (!entry) return labelOverride || key;
  const text = labelOverride || entry.name;
  return `<span class="poe-term cat-${entry.category}" data-tooltip="${key}" tabindex="0" role="button">${text}</span>`;
};

const bt = window.basesTermHtml;

/* ==========================================================================
   Section 1: Triage Wizard Beginner Presets & 7-Way Fate Matrix
   ========================================================================== */
window.TRIAGE_PRESETS = [
  {
    id: "t5-boots",
    label: "Tier 5 ilvl 82 Magic Boots",
    state: { status: "unlocked", rarity: "magic", goodBase: true, exceptional: false, tieredDrop: true, fractured: false, modState: "magic-t1", recycle: "plain" }
  },
  {
    id: "exceptional-bow",
    label: "30% Exceptional White Warmonger Bow",
    state: { status: "unlocked", rarity: "normal", goodBase: true, exceptional: true, tieredDrop: false, fractured: false, modState: "weak", recycle: "qual-sock" }
  },
  {
    id: "corrupted-junk",
    label: "Bricked Corrupted 15% Q Sword",
    state: { status: "locked-corrupted", rarity: "rare", goodBase: false, exceptional: false, tieredDrop: false, fractured: false, modState: "weak", recycle: "qual-sock" }
  },
  {
    id: "junk-unique",
    label: "Unwanted Low-Value Unique Ring",
    state: { status: "unlocked", rarity: "unique", goodBase: false, exceptional: false, tieredDrop: false, fractured: false, modState: "weak", recycle: "qual-sock" }
  },
  {
    id: "three-rings",
    label: "3× Bricked ilvl 82 Breach Rings",
    state: { status: "unlocked", rarity: "rare", goodBase: true, exceptional: false, tieredDrop: false, fractured: false, modState: "weak", recycle: "three-same" }
  }
];

window.FATE_MATRIX_DATA = [
  {
    num: 1,
    fate: "Equip / Use Now",
    badgeClass: "badge-yes",
    when: "Clear upgrade in DPS, Life/ES, capped Resistances, Movement Speed, or Spirit.",
    output: "Immediate character power & smoother progression.",
    watchout: `Drop cheap Runes into empty sockets (${bt("artificers-orb", "Artificer's Orbs")}) to patch missing resists while leveling.`
  },
  {
    num: 2,
    fate: "Craft / Improve",
    badgeClass: "badge-patch",
    when: `High-${bt("item-level", "ilvl")} or ${bt("exceptional-items", "Exceptional")} White base, 1–2 T1 Magic base, 3+ matching-mod Rare with an ${bt("open-affix-slot", "open slot")}, or T1 ${bt("fractured-item", "Fractured")} base.`,
    output: "Turns strong drops into endgame upgrades or multi-Divine crafts.",
    watchout: "Follow the 5 Stop-Loss Guardrails in Section 06 — never chase sunk costs on a 1-mod brick!"
  },
  {
    num: 3,
    fate: "Price-Check & Sell",
    badgeClass: "badge-verify",
    when: `Good Uniques, 3–5 matching-mod Rares for other meta builds, ${bt("exceptional-items", "Exceptional bases")}, or high-ilvl Fractured bases.`,
    output: `Exalts / Divines via ${bt("ange-merchant-tab", "Merchant's Tabs")} (offline Async Trade via Ange).`,
    watchout: `Press ${bt("the-market-hotkey", "'/'")} in-game to price-check. Sellers pay <strong>0 Gold</strong>; buyers pay the Gold fee.`
  },
  {
    num: 4,
    fate: bt("salvage-bench", "Salvage Bench"),
    badgeClass: "badge-yes",
    when: `Any gear with <strong>Quality</strong> or <strong>Sockets</strong> (incl. ${bt("corrupted-tag", "Corrupted")}), quality Flasks/Charms (0.1.1+), and Catalyzed Rings/Amulets (0.5.0+).`,
    output: `<span class="mono">floor(Q/5)</span> + remainder chance for ${bt("quality-currencies", "Quality Currency")}; portion of Catalysts; <strong>1 Artificer's Shard/socket</strong>.`,
    watchout: `<strong>Gems are rejected.</strong> Permanently destroys item &amp; socketed Runes with <strong>no buyback</strong> — never Salvage a junk Unique!`
  },
  {
    num: 5,
    fate: bt("disenchanting", "Disenchant"),
    badgeClass: "badge-warn",
    when: "Unwanted <strong>Uniques</strong>, or plain Magic/Rare junk (no quality/sockets) when you need shards over Gold.",
    output: "Magic → 1 Transmute Shard; Rare → 1–2 Regal Shards; <strong>Unique → 1–2 Chance Shards</strong> (10 = 1 Orb).",
    watchout: `Normal (White) items cannot be disenchanted. Always Disenchant junk Uniques for ${bt("orb-of-chance", "Chance Shards")}!`
  },
  {
    num: 6,
    fate: bt("forgemasters-bench", "Forgemaster's Bench (3-to-1)"),
    badgeClass: "badge-patch",
    when: "3 identical uncorrupted items of the same base &amp; rarity, 3 same-tier Waystones, or 3 Runes / Essences / Catalysts / Emotions.",
    output: "1 fresh item roll; 3 same-tier Waystones → <strong>+1 tier Waystone</strong>.",
    watchout: `<strong>CRITICAL:</strong> Output gear inherits the <strong>LOWEST ilvl</strong> of the 3 inputs! Never mix a low-level item with two ilvl 82s.`
  },
  {
    num: 7,
    fate: "Vendor for Gold / Leave",
    badgeClass: "badge-low",
    when: "Plain junk with no quality, no sockets, no high-ilvl crafting potential, and healthy shard reserves.",
    output: "<strong>Gold</strong> <em>(no PoE1 40% quality vendor recipes!)</em>.",
    watchout: "Gold pays for Async Trade buyer fees, Currency Exchange fees, passive respecs, and buying '\"quality\"' vendor gear to Salvage."
  }
];

/* ==========================================================================
   Section 2: Premier Endgame Bases & 3 Red-Flag Lock Tags
   ========================================================================== */
window.PREMIER_BASES_DATA = [
  {
    slot: "Bows",
    premier: `${bt("gemini-bow")} <em>(Lv 78, +50% Surpassing extra Proj)</em> · ${bt("warmonger-bow")} <em>(Lv 77, top raw Phys 56–84)</em>`,
    why: "Extra projectile implicit or top base Physical damage multiplying with local % Phys and Whetstone MORE quality.",
    trap: `Early Act 1–3 bows; ${bt("cultist-bow")} (pure Chaos — Whetstone adds <strong>0%</strong> damage unless flat Phys rolls!).`
  },
  {
    slot: "1.0.0 Martial & Traps",
    premier: `Top <strong>1H/2H Swords</strong> <em>(off-hand 1H grants Parry)</em> · High-crit <strong>Daggers</strong> · ${bt("mechanised-trap", "Mechanised Trap")} <em>(+1 Cooldown use)</em> · ${bt("druid-talisman", "2H Druid Talismans")}`,
    why: "High attack speed, huge base crit (multiplied by 1.0.0 local % crit), Parry utility, or Trap/Shapeshift scaling.",
    trap: `Campaign bases; <strong>PoE1 Trap:</strong> ${bt("druid-talisman", "Talismans")} are 2H melee weapons (Whetstones), NOT amulets! ${bt("crackling-quarterstaff")} is pure Lightning.`
  },
  {
    slot: "Caster Weapons",
    premier: `${bt("caster-inherent-skill", "Duelling / Siphoning / Attuned Wands")} · <strong>Gelid / Voltaic / Ashen Staves</strong> · <strong>Rattling / Stoic / Omen / Shrine Sceptres</strong>`,
    why: "Base picks your <strong>Inherent Granted Skill</strong> (cannot be leveled with Uncut Gems — high-ilvl Lv 19–20 drops are far stronger!).",
    trap: "Low-ilvl caster bases stuck with low-level inherent skills; expecting Etchers to scale Sceptre Spirit (fixed 0.2.0!)."
  },
  {
    slot: "Body Armours",
    premier: `${bt("vile-robe", "Vile Robe")} <em>(171 ES)</em> · <strong>Sacramental Robe</strong> <em>(153 ES + Recharge)</em> · <strong>Slipstrike Vest</strong> <em>(519 Ev)</em> · <strong>Soldier/Ornate/Utzaal Cuirass</strong> <em>(496 Ar)</em> · ${bt("falconers-jacket")} <em>(+5% MS!)</em>`,
    why: "Massive base defences multiplied by Armourer's Scrap, elite implicits, and natural flat Spirit prefixes (+50–60+).",
    trap: "Mid-campaign bases (e.g., Vaal Cuirass has ~40% less base Armour). Watch hidden Move Speed penalties: <strong>−3%</strong> Ev/ES/Hybrid, <strong>−5%</strong> heavy Armour."
  },
  {
    slot: "Off-Hands",
    premier: `${bt("tasalian-focus")} <em>(Lv 80, 91 ES)</em> · <strong>Primed / Visceral Quivers</strong> · ${bt("targe-shield", "Tower / Crest / Golden Targe / Bucklers")}`,
    why: "High base ES/Block, Parry synergy on Targes & Bucklers (1.0.0), or Attack Speed / Crit implicits on Quivers.",
    trap: "Trying to use Etchers on Focuses (use <strong>Armourer's Scrap</strong>!) or trying to put Quality on Quivers (0% cap)."
  },
  {
    slot: "Rings",
    premier: `${bt("breach-ring")} <em>(40% Q)</em> · ${bt("refined-breach-ring")} <em>(45% Q)</em> · <strong>Prismatic / Amethyst / Unset</strong> · ${bt("slot-shifter-rings", "Dusk / Gloam / Penumbra / Tenebrous")}`,
    why: "Rings have zero base defence — Implicits, elevated Catalyst caps, and custom P/S slot limits define endgame power.",
    trap: "Crafting big currency onto basic single-stat Iron or low-roll Ruby/Topaz rings instead of Breach or Prismatic/Amethyst bases."
  },
  {
    slot: "Amulets",
    premier: `${bt("stellar-amulet")} · ${bt("solar-amulet")} <em>(+10–15 Spirit)</em> · <strong>Gold Amulet</strong> · ${bt("enriched-amulets", "1.0.1 Enriched Crimson / Bloodstone")}`,
    why: "Solves Spirit/Attribute bottlenecks, boosts Magic Find, adds rare 1.0.1 % Max Life / Regen implicits, or Chances into Astramentis / Eye of Chayula.",
    trap: "Low-ilvl white/rare amulets (< ilvl 75 cannot roll +3 Skill Levels!)."
  },
  {
    slot: "Belts",
    premier: `${bt("belt-charm-slots", "ilvl 30+ 2-Charm-Slot Belts")}: <strong>Heavy Belt</strong> <em>(Stun Threshold; Headhunter Chance base)</em> · <strong>Utility Belt</strong> · <strong>Fine Belt</strong>`,
    why: "Hitting max <strong>+2 Charm Slots</strong> implicit (1.0.0 Belt cap; up to 6 equipped Charms via other sources) + flask/stun utility.",
    trap: "ilvl < 30 1-slot belts; Chancing Utility/Fine Belts for boss/Abyss drops (Ingenuity / Darkness Enthroned CANNOT be Chanced!); no Belt Catalysts!"
  }
];

window.LOCK_TAGS_DATA = [
  {
    tag: bt("corrupted-tag", "Corrupted (Red)"),
    how: `${bt("vaal-orb")}, failed ${bt("vaal-infusers", "Vaal Infuser")}, ${bt("architects-orb")}, or Corrupted drop`,
    locked: "Blocks ALL normal crafting orbs, Essences, Quality, Catalysts, Fracturing, and Mirroring.",
    exceptions: `<strong>YES:</strong> Socket or overwrite non-limited Runes/Soul Cores · ${bt("salvage-bench", "Salvage")} quality/sockets · Disenchant · Level Corrupted Skill Gems · Risk ${bt("architects-orb")}.`
  },
  {
    tag: bt("mirrored-tag", "Mirrored"),
    how: "Duplicated via Mirror of Kalandra (or mirror drop mechanics).",
    locked: "Completely frozen exact copy — no crafting orbs, no Corrupting, no Sanctifying, no re-Mirroring.",
    exceptions: "Treat strictly as 'wear as-is, never a crafting base.' Verify rune-swapping behavior in-game before buying."
  },
  {
    tag: bt("sanctified-tag", "Sanctified"),
    how: `${bt("omen-of-sanctification")} + ${bt("divine-orb")} on a Rare item (0.3.0+).`,
    locked: "Multiplies explicit mods by <strong>0.78×–1.22×</strong> (can exceed T1 caps!) and permanently locks crafting, Divining, Locks &amp; Mirroring.",
    exceptions: "Irreversible final finisher — finish Quality, Catalysts, Sockets, Runes, and Amulet Instills FIRST!"
  }
];

/* ==========================================================================
   Section 3: Interactive Item Level (ilvl) Breakpoints (14 Verified Milestones)
   ========================================================================== */
window.ILVL_BREAKPOINTS_DATA = [
  {
    ilvl: 30,
    slotGroup: "jewellery",
    slotLabel: "Belts",
    title: "Belt +2 Charm Slots Implicit (1.0.0 Cap)",
    mod: `Has (1–2) Charm Slots implicit (rerollable via ${bt("divine-orb")})`,
    why: "Patch 1.0.0 standardized Belt implicits to +1–2 Charm Slots (reach 6 total Charms via Ancient Vows, Hunter's Talisman, Rune of Liberation, Idol of Maxarius, or Bloodforged suffixes)."
  },
  {
    ilvl: 41,
    slotGroup: "offhand",
    slotLabel: "Quivers & Gloves",
    title: "Quiver +2 Projectile & Glove +2 Melee Skills",
    mod: "Quiver: +2 Projectile Skills (of the Fletcher) · Gloves: +2 Melee Skills",
    why: "Huge early skill-level power spikes that stay endgame-viable from Act 3 onward."
  },
  {
    ilvl: 58,
    slotGroup: "armour",
    slotLabel: "Helmets",
    title: "T1 Helmet Global Critical Hit Chance",
    mod: "of Ruin: (30–34)% increased Critical Hit Chance (Suffix)",
    why: "Helmets and Amulets are the premier non-weapon armour slots for global Crit Chance."
  },
  {
    ilvl: 70,
    slotGroup: "weapons",
    slotLabel: "Traps (1.0.0)",
    title: "T1 Trap Limit Suffix (+1–2 Max Traps)",
    mod: "of Preparation / Scheming: +1–2 to Trap Limit",
    why: `Major Shadow ${bt("mechanised-trap", "Trap")} damage multiplier on top of Patch 1.0.1's base Trap Limit of 7.`
  },
  {
    ilvl: 73,
    slotGroup: "weapons",
    slotLabel: "Martial Weapons",
    title: "T1 Local Weapon Critical Hit Chance (1.0.0)",
    mod: `${bt("local-crit-100", "(57–66)% increased Local Critical Hit Chance")} (Suffix)`,
    why: "Early-map swords, daggers, bows, and quarterstaves can already roll top local crit!"
  },
  {
    ilvl: 75,
    slotGroup: "all-special",
    slotLabel: "All Equipment",
    title: "Exceptional Items Begin Dropping (Area Lvl 75+)",
    mod: `${bt("exceptional-items", "21%–30% Native Over-Quality OR +1 Extra Augment Socket")}`,
    why: "First major endgame loot floor — never ignore white Exceptional drops in T1+ maps!"
  },
  {
    ilvl: 75,
    slotGroup: "jewellery",
    slotLabel: "Amulets",
    title: "T1 +3 to Level of all Skills on Amulets",
    mod: "of the Sharpshooter / +3 Spell, Melee, Projectile, Minion, or Trap Skills (Suffix)",
    why: "Biggest single DPS jump on Amulets — pushes to +4 at ≥34% Sibilant/Necrotic Catalyst quality!"
  },
  {
    ilvl: 75,
    slotGroup: "weapons",
    slotLabel: "Weapons, Wands & Chests",
    title: "T1 Flat Phys (Flaring), Wand +4 Ele Spell & High Life/ES%",
    mod: "Flaring (T1 Flat Phys) · T2 Flat Fire/Cold · Wand +4 Element Spell Prefix · High Body Life (+200–224) & ES% (101–110%)",
    why: "Major crafting threshold across martial weapons, wands, body armours, and shields."
  },
  {
    ilvl: 77,
    slotGroup: "weapons",
    slotLabel: "Martial Weapons",
    title: "T1 Local Attack Speed (of Celebration)",
    mod: "of Celebration: (26–28)% increased local Attack Speed (Suffix)",
    why: "Directly raises blue Attacks per Second, multiplying all global attack speed on your tree & gloves."
  },
  {
    ilvl: 78,
    slotGroup: "offhand",
    slotLabel: "Staves & Sceptres",
    title: "T1 Staff +4 All Spell & Sceptre +4 Minion Prefixes",
    mod: `${bt("caster-prefix-rework", "Sorceror's (+4 All Spell Prefix)")} · +4 Minion Skills (Sceptre Prefix)`,
    why: "Patch 1.0.0 moved caster weapon +Skills into Prefixes — ilvl 78 unlocks top Staff & Sceptre skill tiers."
  },
  {
    ilvl: 79,
    slotGroup: "armour",
    slotLabel: "INT Armour & ES Gear",
    title: "T1 Flat Maximum Energy Shield (Resplendent)",
    mod: "Resplendent: +(91–96) Flat Local Energy Shield (Body Armour Prefix)",
    why: `Key crafting threshold for pure-ES endgame bases like ${bt("vile-robe", "Vile Robe")}.`
  },
  {
    ilvl: 81,
    slotGroup: "weapons",
    slotLabel: "Weapons & Staves",
    title: "T1 Hybrid % Phys (Dictator's) & +4/+5 Weapon Skills",
    mod: "Dictator's (75–79% Phys + 175–200 Acc) · +4/+5 Melee/Proj/Trap Suffixes · Staff +5 Ele Spell Prefix",
    why: "Massive value jump over ilvl 80 for endgame weapons and caster staves."
  },
  {
    ilvl: 81,
    slotGroup: "jewellery",
    slotLabel: "Armour, Rings & Amulets",
    title: "T1 Chaos Resistance (of Bameth) & T1 Attributes",
    mod: "of Bameth: +(24–27)% Chaos Res · of the Genius: +(34–36) Attributes",
    why: "Solves endgame Chaos Res and steep attribute requirements in fewer suffix slots."
  },
  {
    ilvl: 82,
    slotGroup: "armour",
    slotLabel: "Boots, Weapons, Armour & Jewellery",
    title: "THE GOLD STANDARD: 35% Move Speed, T1 % Phys, T1 Ele Res & Bow Proj",
    mod: "Hellion's (35% MS Boots) · Merciless (170–179% Phys) · of Tzteosh (41–45% Ele Res) · of the Multitude (Bow Surpassing Proj)",
    why: "<strong>If you memorize only ONE number, memorize ilvl 82+!</strong> Unlocks virtually every pinnacle T1 modifier in Patch 1.0.1."
  }
];

/* ==========================================================================
   Section 4: Interactive Alt-Expanded PoE2 Item Anatomy Explorer (4 Presets)
   ========================================================================== */
window.ANATOMY_PRESETS = {
  weapon: {
    tabLabel: "1. Martial Weapon (2H Sword)",
    itemName: "BRIMSTONE EDGE",
    baseName: "Gothic Two-Handed Sword",
    parts: [
      {
        id: "header",
        kind: "header",
        title: "Rare Name + Base Item Chassis",
        badge: "Step 1 · Chassis",
        what: "<strong>BRIMSTONE EDGE</strong> is the random Rare flavor name (meaningless). <strong>Gothic Two-Handed Sword</strong> is the permanent <strong>Base Item Type</strong> (the chassis) that fixes base physical damage, crit, attack speed, and implicit.",
        why: "Because local % mods and Whetstone quality multiply directly off the base's numbers, an endgame sword base delivers vastly more DPS than a campaign base with identical mods.",
        rule: "Always judge the <strong>2nd line (Base Type)</strong> first, never the random Rare name!"
      },
      {
        id: "local",
        kind: "stats",
        lines: [
          `Quality: <span class="blue-num">+20% (augmented)</span>`,
          `Physical Damage: <span class="blue-num">248–412 (augmented)</span>`,
          `Critical Hit Chance: <span class="blue-num">8.10% (augmented)</span>`,
          `Attacks per Second: <span class="blue-num">1.56 (augmented)</span>`
        ],
        title: "Blue (Augmented) Local Stats",
        badge: "Local Multipliers",
        what: "When headline numbers at the top of the card turn <strong>BLUE</strong>, the game has already baked <strong>Local Modifiers</strong> and <strong>Quality (+1% MORE Phys per 1%)</strong> directly into the weapon's base profile.",
        why: "Every passive tree node and support gem on your character multiplies off these blue top-card numbers — making local weapon mods far stronger than global mods.",
        rule: "On martial weapons, <strong>blue Physical Damage, Attack Speed, and Local Crit</strong> are king!"
      },
      {
        id: "ilvl",
        kind: "ilvl",
        text: "Item Level: 82",
        title: "Item Level (ilvl 82 — Gold Standard)",
        badge: "Hidden Gatekeeper",
        what: "Revealed by holding <strong>Alt</strong> (or R3 on controller). Permanently stamped when dropped — completely separate from 'Requires Level'.",
        why: "At <strong>ilvl 82</strong>, this sword can roll every pinnacle weapon mod: T1 <em>Merciless</em> % Phys (82), T1 <em>Dictator's</em> Hybrid (81), +5 Melee Skills (81), T1 Attack Speed (77), and T1 Local Crit (73).",
        rule: "Never invest heavy crafting currency into an endgame weapon base below <strong>ilvl 81–82</strong>."
      },
      {
        id: "implicit",
        kind: "implicit",
        text: "+20% to Accuracy Rating",
        title: "Implicit Modifier (Above the Divider)",
        badge: "Built Into Base",
        what: "Sits above the horizontal divider line. Built permanently into the Base Item Type — does <strong>not</strong> use any of your 3 Prefix or 3 Suffix slots.",
        why: "Corrupted Enchantments and Amulet Instills also sit above the line. Even if you Chaos or Annul the item, the Implicit stays intact.",
        rule: "Above the line = Free permanent base bonus. Below the line = Random 3P + 3S explicit pool."
      },
      {
        id: "p1",
        kind: "mod",
        slot: "P1",
        slotType: "p",
        name: "Tyrant's",
        tier: "T2",
        tags: ["Physical", "Damage"],
        text: "165% increased Physical Damage (155–169)",
        title: "[P1] Prefix #1 — Local % Phys (Tier 2)",
        badge: "Prefix · Local",
        what: "<strong>[P1]</strong> uses 1 of 3 Prefix slots. <strong>(T2)</strong> means 2nd-best tier in PoE2 (<strong>T1 is BEST</strong> since Patch 0.2.1!). Grey tags <em>Physical, Damage</em> show how crafting systems classify it.",
        why: "Local % Phys multiplies Base + Flat Phys and stacks multiplicatively with 20% Whetstone quality.",
        rule: "Roll range <code>(155–169)</code> shows how high this roll landed inside T2 (165 is near the top!)."
      },
      {
        id: "p2",
        kind: "mod",
        slot: "P2",
        slotType: "p",
        name: "Flaring",
        tier: "T1",
        tags: ["Physical", "Damage", "Attack"],
        text: "Adds 38 to 64 Physical Damage (35–42 to 60–68)",
        title: "[P2] Prefix #2 — T1 Flat Physical Damage",
        badge: "Prefix · T1 Best!",
        what: "<strong>T1 Flaring</strong> (unlocks ilvl 75) adds huge flat Physical Damage directly to the weapon's base before <code>165% increased</code> and <code>1.20× Quality</code> multiply it!",
        why: "Pairing Flat Phys + % Phys creates exponential local DPS scaling — the core engine of every physical weapon.",
        rule: "<strong>T1 = ALWAYS BEST!</strong> Don't confuse tooltip <code>T1</code> with ground drop label <code>(Tier 5)</code>."
      },
      {
        id: "p3",
        kind: "open",
        slot: "P3",
        text: "<OPEN PREFIX SLOT — Room for Hybrid % Phys + Acc!>",
        title: "[P3] Open Prefix Slot ('Room to Craft!')",
        badge: "Open Affix Goldmine",
        what: "Because only 2 of 3 Prefixes are filled, this sword has a completely clean <strong>Open Prefix</strong> ready for an Exalted Orb, Abyssal Desecration (<em>Omen of Sinistral Necromancy</em>), or hybrid slam.",
        why: "A 4-mod Rare with 2 open slots is FAR more valuable than a 6-mod Rare clogged with low-tier Mana or Light Radius!",
        rule: "Always count <code>[P]</code> and <code>[S]</code> slots under Alt — Hybrid mods print 2 lines yet use only 1 slot!"
      },
      {
        id: "s1",
        kind: "mod",
        slot: "S1",
        slotType: "s",
        name: "of Celebration",
        tier: "T1",
        tags: ["Attack", "Speed"],
        text: "26% increased Attack Speed (25–27)",
        title: "[S1] Suffix #1 — T1 Local Attack Speed",
        badge: "Suffix · Local Speed",
        what: "Suffixes hold speed, crit, skill levels, resistances, and utility. <strong>of Celebration</strong> (ilvl 77) directly boosts the sword's blue Attacks per Second.",
        why: "Local weapon Attack Speed acts as a true multiplier on top of all Attack Speed from your gloves and passive tree.",
        rule: "Remember: <strong>Sinistral = Left = Prefix</strong> · <strong>Dextral = Right = Suffix</strong>."
      },
      {
        id: "s2",
        kind: "mod",
        slot: "S2",
        slotType: "s",
        name: "of Incision",
        tier: "T1",
        tags: ["Attack", "Critical"],
        text: "62% increased Critical Hit Chance (57–66)",
        title: "[S2] Suffix #2 — Patch 1.0.0 Local % Crit Chance",
        badge: "Patch 1.0.0 Change",
        what: "<strong>Changed in Full Release 1.0.0!</strong> Martial weapon local crit switched from flat <code>+X.XX%</code> to <strong>local % increased Crit Chance</strong> (T1 <code>57–66%</code>, ilvl 73).",
        why: "Multiplies the weapon's native base crit directly (5.0% → 8.10% blue!) before all global crit scaling applies.",
        rule: "High base-crit bases (Daggers, Swords, Quarterstaves, Traps) scale ridiculously well with 1.0.0 local % crit!"
      },
      {
        id: "s3",
        kind: "open",
        slot: "S3",
        text: "<OPEN SUFFIX SLOT — Room for +5 Melee Skills / Crit Dmg!>",
        title: "[S3] Open Suffix Slot",
        badge: "Open Suffix",
        what: "One completely open Suffix slot remaining (3 Suffixes max on standard gear).",
        why: "Safe room to target <code>+5 Melee Skills</code>, <code>Crit Damage Bonus</code>, or an Abyssal Lich Suffix without risking your T1 Attack Speed or Local Crit!",
        rule: "4 matching T1–T2 mods + 2 open slots = instant multi-Divine crafting project."
      }
    ]
  },

  wand: {
    tabLabel: "2. Patch 1.0.0 Caster Wand",
    itemName: "AETHER SPIRE",
    baseName: "Duelling Wand",
    parts: [
      {
        id: "header",
        kind: "header",
        title: "Caster Base Picks Your Inherent Skill",
        badge: "Caster Chassis",
        what: "<strong>Duelling Wand</strong> permanently grants the built-in <em>Spellslinger</em> skill (whereas <em>Siphoning Wand</em> grants <em>Power Siphon</em> and <em>Attuned Wand</em> grants <em>Mana Drain</em>).",
        why: "Inherent skills <strong>cannot be leveled with Uncut Skill Gems</strong> — their level is fixed at drop based on drop tier/ilvl!",
        rule: "Check the inherent skill's level (target Lv 19–20 in endgame) before investing currency!"
      },
      {
        id: "local",
        kind: "stats",
        lines: [
          `Quality: <span class="blue-num">+20% (Arcanist's Etcher → Skill Q ONLY)</span>`,
          `Grants Skill: <span class="white-num">Level 20 Spellslinger (+20% Q)</span>`
        ],
        title: "Arcanist's Etcher Quality & Inherent Skill",
        badge: "Caster Quality Rule",
        what: "On Wands, Staves, and Sceptres, <strong>Arcanist's Etcher</strong> adds quality ONLY to the weapon's inherent granted skill — it does NOT boost Spell Damage, Cast Speed, or Sceptre Spirit.",
        why: "Never waste Etchers expecting Spell Damage to go up (and remember: Focuses take <strong>Armourer's Scrap</strong>, NOT Etchers!).",
        rule: "Hold Alt on the granted skill card to see what its quality actually scales."
      },
      {
        id: "ilvl",
        kind: "ilvl",
        text: "Item Level: 81",
        title: "Item Level 81 Caster Threshold",
        badge: "Caster Breakpoints",
        what: "High-ilvl caster weapons roll top <code>% more Spell Damage</code>, <code>+3/+4/+5</code> Skill Prefixes, top Cast Speed, and Lv 19–20 inherent skills.",
        why: "Staves hit <code>+4 All Spell</code> at ilvl 78 and <code>+5 Element Spell</code> at ilvl 81; Wands unlock top <code>+3 All / +4 Element</code> Spell Prefixes from ilvl 75+.",
        rule: "Low-ilvl campaign wands are great early upgrades, but save big crafts for ilvl 78–82+."
      },
      {
        id: "p1",
        kind: "mod",
        slot: "P1",
        slotType: "p",
        name: "Archmage's",
        tier: "T1",
        tags: ["Caster", "Gem"],
        text: "+3 to Level of all Spell Skills",
        title: "[P1] Patch 1.0.0 Shift: +Spell Skills Is Now a PREFIX!",
        badge: "1.0.0 Rework!",
        what: "In Full Release <strong>1.0.0</strong>, GGG moved <code>+Level of all Spell Skills</code> on <strong>Wands (+3 cap), Staves (+4 cap), and Focuses (+1 cap)</strong> from Suffix into <strong>PREFIX</strong>!",
        why: "It now competes directly in the 3-Prefix budget with <code>% more Spell Damage</code> and <code>Gain % Extra</code> — freeing up Suffixes for Cast Speed, Spell Crit, and Extra Projectiles!",
        rule: "Ignore pre-1.0.0 guides calling Wand/Staff +Spell Skills a Suffix! (Amulets still roll +3 as a Suffix.)"
      },
      {
        id: "p2",
        kind: "mod",
        slot: "P2",
        slotType: "p",
        name: "Runic",
        tier: "T1",
        tags: ["Caster", "Damage"],
        text: "56% more Spell Damage (52–57)",
        title: "[P2] Multiplicative '% more Spell Damage'",
        badge: "1.0.0 MORE Mod",
        what: "Patch 1.0.0 upgraded caster weapon spell damage prefixes from additive <em>increased</em> to multiplicative <strong>MORE Spell Damage</strong> (T1 52–57% on Wands; 88–99% on Staves; 20–21% on Focuses).",
        why: "Because <em>more</em> multiplies your entire passive tree instead of adding to it, a single T1 Runic prefix is a colossal DPS multiplier.",
        rule: "A Wand missing BOTH <code>+Spell Skills</code> and <code>% more Spell Damage</code> is almost always instant vendor/disenchant fodder."
      },
      {
        id: "p3",
        kind: "mod",
        slot: "P3",
        slotType: "p",
        name: "Lich's (Hybrid)",
        tier: "T1",
        tags: ["Caster", "Damage", "Mana"],
        text: "28% more Spell Damage · +54 to Maximum Mana",
        title: "[P3] Hybrid Prefix (2 Lines = 1 Prefix Slot!)",
        badge: "Hybrid Stacking",
        what: "Prints two lines of text (<code>% more Spell Damage</code> + <code>Maximum Mana</code>) yet uses only <strong>1 Prefix slot</strong> — and stacks right alongside pure <em>Runic</em>!",
        why: "Combining <code>+3 Spell Skills</code> + Pure <code>% more</code> + Hybrid <code>% more</code> (or <code>Gain % as Extra Ele</code>) is the ultimate 3-Prefix caster dream.",
        rule: "Never count visible text lines — always check <code>[P1]/[P2]/[P3]</code> under Alt!"
      },
      {
        id: "s1",
        kind: "mod",
        slot: "S1",
        slotType: "s",
        name: "of Finesse",
        tier: "T1",
        tags: ["Caster", "Speed"],
        text: "26% increased Cast Speed",
        title: "[S1] Cast Speed Suffix",
        badge: "Suffix · Speed",
        what: "Boosts casting fluidity and DPS directly; now sits cleanly alongside Spell Crit since +Spell Skills moved to Prefixes.",
        why: "Smooths clear speed and boss DPS for every self-cast spell archetype.",
        rule: "Always match your element and archetype — Fire mods on a Cold caster wand break synergy!"
      },
      {
        id: "s2",
        kind: "mod",
        slot: "S2",
        slotType: "s",
        name: "of Arcane Fury",
        tier: "T1",
        tags: ["Caster", "Critical"],
        text: "84% increased Critical Hit Chance for Spells",
        title: "[S2] Spell Crit Suffix (Extra Valuable in 1.0.0!)",
        badge: "Suffix · Crit",
        what: "Raises spell critical strike consistency.",
        why: "Because Patch 1.0.0 pruned several passive-tree spell crit nodes, high Spell Crit & Crit Damage suffixes on Wands, Staves, and Focuses are worth more than ever.",
        rule: "Also watch for 1.0.0's new <em>% chance for Spell Skills to fire an Additional Projectile</em> suffix!"
      },
      {
        id: "s3",
        kind: "open",
        slot: "S3",
        text: "<OPEN SUFFIX SLOT — Room for Spell Crit Dmg / Int / Extra Proj>",
        title: "[S3] Open Suffix Slot",
        badge: "Crafting Room",
        what: "3 full god-tier Prefixes + 2 god-tier Suffixes + 1 clean Open Suffix!",
        why: "Safe target for <em>Omen of Dextral Necromancy</em> Desecration or a Perfect Exalt slam.",
        rule: "This is a textbook mirror-tier endgame caster base."
      }
    ]
  },

  boots: {
    tabLabel: "3. Endgame Boots (ilvl 82)",
    itemName: "TEMPEST STRIDE",
    baseName: "Endgame Pure-ES Shoes",
    parts: [
      {
        id: "header",
        kind: "header",
        title: "Endgame Pure-ES Boot Base",
        badge: "Armour Chassis",
        what: "High-tier endgame Energy Shield base multiplies dramatically with local Flat ES, % ES, and Armourer's Scrap quality.",
        why: "On boots, one single Prefix rule overrides everything else: <strong>Movement Speed is King</strong>.",
        rule: "If Rare Boots have 0% Move Speed and 3 FULL Prefixes, salvage/vendor them immediately!"
      },
      {
        id: "local",
        kind: "stats",
        lines: [
          `Quality: <span class="blue-num">+20% (Armourer's Scrap → +20% MORE ES)</span>`,
          `Energy Shield: <span class="blue-num">246 (augmented)</span>`
        ],
        title: "Blue Local Defences (Multiplied by Scrap)",
        badge: "Local Defence",
        what: "Armourer's Scrap grants <strong>+1% MORE local Energy Shield / Evasion / Armour / Runic Ward</strong> per 1% quality.",
        why: "Does NOT scale Life, Resistances, or Movement Speed — only the blue defence value at the top.",
        rule: "An Exceptional 2-socket boot base is often worth even more than 30% quality for endgame Runes/Idols."
      },
      {
        id: "ilvl",
        kind: "ilvl",
        text: "Item Level: 82",
        title: "ilvl 82 — Mandatory for 35% Movement Speed!",
        badge: "Critical Breakpoint",
        what: "Boots require <strong>ilvl 82+</strong> to unlock T1 <em>Hellion's</em> (<strong>35% Movement Speed</strong>) AND T1 <em>of Tzteosh</em> (<strong>41–45% Elemental Resistances</strong>).",
        why: "An ilvl 81 pair of boots is capped at 30% Movement Speed forever!",
        rule: "Always verify <strong>ilvl 82+</strong> before crafting endgame boots."
      },
      {
        id: "p1",
        kind: "mod",
        slot: "P1",
        slotType: "p",
        name: "Hellion's",
        tier: "T1",
        tags: ["Speed"],
        text: "35% increased Movement Speed",
        title: "[P1] T1 35% Movement Speed (Mandatory Boot Prefix!)",
        badge: "Slot-Defining T1",
        what: "The single most important modifier on every pair of Boots in Path of Exile 2 (25% / 30% / T1 35% at ilvl 82).",
        why: "Directly boosts survival (dodging boss slams), clear speed, and loot per hour.",
        rule: "Campaign target: 20–25% MS. Endgame target: <strong>30–35% MS</strong>."
      },
      {
        id: "p2",
        kind: "mod",
        slot: "P2",
        slotType: "p",
        name: "Resplendent",
        tier: "T1",
        tags: ["Defences"],
        text: "+48 to Maximum Energy Shield",
        title: "[P2] Local Flat Energy Shield",
        badge: "Prefix · Local ES",
        what: "Adds flat ES directly to the base boots, turning the top Energy Shield stat blue.",
        why: "Combines with Hybrid % ES and Armourer's Scrap for huge survival.",
        rule: "Life builds look for <code>Maximum Life (100–120+)</code> here instead."
      },
      {
        id: "p3",
        kind: "mod",
        slot: "P3",
        slotType: "p",
        name: "Unfaltering",
        tier: "T1",
        tags: ["Defences"],
        text: "96% increased Energy Shield",
        title: "[P3] Local % Increased ES (Full Prefixes Done!)",
        badge: "Prefix · Full 3/3",
        what: "Completes all 3 Prefix slots with 100% synergistic stats (35% MS + Flat ES + % ES).",
        why: "Zero wasted prefix slots — you never need to touch Prefixes again!",
        rule: "With Prefixes finished, use <strong>Dextral</strong> Omens to finish Suffixes safely."
      },
      {
        id: "s1",
        kind: "mod",
        slot: "S1",
        slotType: "s",
        name: "of Tzteosh",
        tier: "T1",
        tags: ["Elemental", "Fire", "Resistance"],
        text: "+44% to Fire Resistance (41–45)",
        title: "[S1] T1 Elemental Resistance (ilvl 82)",
        badge: "Suffix · T1 Res",
        what: "Top-tier elemental resistance roll (41–45%, unlocks at ilvl 82).",
        why: "One T1 roll frees up sockets and suffix slots across the rest of your gear.",
        rule: "Endgame boots want <strong>70%+ combined Res / Chaos Res</strong>."
      },
      {
        id: "s2",
        kind: "mod",
        slot: "S2",
        slotType: "s",
        name: "of Bameth",
        tier: "T1",
        tags: ["Chaos", "Resistance"],
        text: "+26% to Chaos Resistance (24–27)",
        title: "[S2] T1 Chaos Resistance (ilvl 81)",
        badge: "Suffix · Chase Res",
        what: "Chaos Resistance caps lower per roll than elemental resists (T1 is <code>24–27%</code> at ilvl 81) and is much rarer.",
        why: "High Chaos Res prevents sudden one-shots in juiced endgame maps.",
        rule: "Always prize T1–T2 Chaos Resistance on armour and jewellery!"
      },
      {
        id: "s3",
        kind: "open",
        slot: "S3",
        text: "<OPEN SUFFIX SLOT — Room for 2nd Ele Res / Deflection / Rarity>",
        title: "[S3] Open Suffix Slot",
        badge: "Crafting Room",
        what: "1 clean open Suffix slot left to Exalt, Desecrate, or craft.",
        why: "Even if you don't craft it, a 5-mod ilvl 82 35% MS + High ES + T1 Fire + T1 Chaos boot with an open suffix sells for a fortune.",
        rule: "Price-check via <code>/</code> before selling!"
      }
    ]
  },

  ring: {
    tabLabel: "4. Breach Ring (40% Catalysts)",
    itemName: "VORTEX BAND",
    baseName: "Breach Ring",
    parts: [
      {
        id: "header",
        kind: "header",
        title: "Breach Ring Chassis (No Defensive Implicit — Pure Scaling!)",
        badge: "Jewellery Base",
        what: "Rings have zero base armour/ES, so their <strong>Implicit</strong> is everything. <strong>Breach Rings</strong> trade away a resistance implicit to double your Catalyst ceiling to <strong>40%</strong> (45% on <em>Refined Breach Rings</em>)!",
        why: "When 3–5 mods share a single Catalyst tag, a Breach Ring vastly outperforms normal rings — and stacks multiplicatively with <em>Ingenuity</em> belt!",
        rule: "Keep high-ilvl white/blue/rare Breach Rings even if they roll bad mods (3-to-1 them at the Forgemaster's Bench!)."
      },
      {
        id: "local",
        kind: "stats",
        lines: [
          `Quality (Attack Modifiers): <span class="blue-num">+40% (Reaver Catalyst)</span>`
        ],
        title: "40% Reaver Catalyst Quality (Attack Tag)",
        badge: "Tag-Matched Q",
        what: "Applies <strong>+40% increased magnitude (floored)</strong> strictly to every modifier carrying the grey <strong>Attack</strong> tag.",
        why: "Catalysts only work on <strong>Rings &amp; Amulets</strong> (NOT Belts!) and Refined Catalysts work on Jewels. Applying a different Catalyst overwrites the current one.",
        rule: "Check the grey tags under Alt to ensure your Catalyst matches at least 2–3 key lines!"
      },
      {
        id: "ilvl",
        kind: "ilvl",
        text: "Item Level: 82",
        title: "Item Level 82 Ring Ceiling",
        badge: "ilvl 82+",
        what: "Unlocks T1 Elemental Res (82), T1 Chaos Res (81), T1 Attributes (81), and pinnacle Flat Attack Damage prefixes.",
        why: "Standard Rings hold <strong>3P + 3S</strong> (except Dusk/Gloam/Penumbra/Tenebrous rings which shift the split by ±1/±2!).",
        rule: "ilvl 81–82+ Breach Rings are always worth picking up."
      },
      {
        id: "implicit",
        kind: "implicit",
        text: "+20% to Maximum Quality",
        title: "Breach Ring Implicit (+20% Max Quality)",
        badge: "Above the Line",
        what: "Pushes standard 20% Catalyst cap → <strong>40%</strong> natively (and can go even higher with Fractured <em>Essence of the Breach</em> + <em>Vaal Catalysing Infuser</em>).",
        why: "Sits above the divider line and never consumes a Prefix or Suffix slot.",
        rule: "Only Catalyst a ring AFTER checking which single tag scales the most lines."
      },
      {
        id: "p1",
        kind: "mod",
        slot: "P1",
        slotType: "p",
        name: "Flaring",
        tier: "T1",
        tags: ["Physical", "Damage", "Attack"],
        text: "Adds 15 to 26 Physical Damage to Attacks (Scaled by Reaver!)",
        title: "[P1] Global Flat Added Attack Damage (Attack Tag)",
        badge: "Prefix · Global",
        what: "Flat added damage on Rings, Gloves, and Quivers is <strong>GLOBAL</strong> — added to all your attacks.",
        why: "Because it carries the <strong>Attack</strong> tag, 40% Reaver Catalyst multiplies this entire line by 1.40× (floored)!",
        rule: "Attack rings can roll up to 3 flat added damage prefixes at once!"
      },
      {
        id: "p2",
        kind: "mod",
        slot: "P2",
        slotType: "p",
        name: "Electrocuting",
        tier: "T1",
        tags: ["Elemental", "Lightning", "Damage", "Attack"],
        text: "Adds 4 to 68 Lightning Damage to Attacks (Scaled by Reaver!)",
        title: "[P2] Second Attack-Tagged Flat Damage Prefix",
        badge: "Synergy Stack",
        what: "Also carries the <strong>Attack</strong> tag — so the SAME Reaver Catalyst boosts both P1 and P2 simultaneously!",
        why: "Stacking multiple mods under one Catalyst tag is how endgame Breach Rings reach absurd DPS.",
        rule: "Multi-tag synergy is the #1 secret to valuing Breach Rings and Jewels."
      },
      {
        id: "p3",
        kind: "mod",
        slot: "P3",
        slotType: "p",
        name: "Virile",
        tier: "T1",
        tags: ["Life"],
        text: "+112 to Maximum Life",
        title: "[P3] Maximum Life Prefix",
        badge: "Prefix · Survival",
        what: "Solid T1 survival prefix (carries the <em>Life</em> tag — not boosted by Reaver Catalyst, would be boosted by Flesh Catalyst).",
        why: "Balances raw offensive damage with endgame survivability.",
        rule: "If your build needs survival over DPS, Flesh or Chaos Catalysts are viable alternatives."
      },
      {
        id: "s1",
        kind: "mod",
        slot: "S1",
        slotType: "s",
        name: "of Bameth",
        tier: "T1",
        tags: ["Chaos", "Resistance"],
        text: "+25% to Chaos Resistance (24–27)",
        title: "[S1] T1 Chaos Resistance Suffix",
        badge: "Suffix · Survival",
        what: "Top-tier Chaos Resistance (ilvl 81).",
        why: "Rings are one of the easiest slots to cap Chaos and Elemental resistances.",
        rule: "Note the Ring Quirk: Rare Rings can roll <strong>Cast Speed</strong> (up to ~24%), NOT generic Attack Speed!"
      },
      {
        id: "s2",
        kind: "mod",
        slot: "S2",
        slotType: "s",
        name: "of the Genius",
        tier: "T1",
        tags: ["Attribute"],
        text: "+35 to Intelligence (34–36)",
        title: "[S2] T1 Attribute Suffix (ilvl 81)",
        badge: "Suffix · Stats",
        what: "High single or All-Attribute rolls solve steep endgame gem and gear requirements.",
        why: "Attribute-stackers love triple-Attribute Breach Rings paired with 40% Adaptive Catalysts.",
        rule: "Never underestimate T1 Attribute suffixes on rings and amulets!"
      },
      {
        id: "s3",
        kind: "mod",
        slot: "S3",
        slotType: "s",
        name: "of Windfall",
        tier: "T1",
        tags: ["(No Catalyst Tag)"],
        text: "24% increased Rarity of Items found",
        title: "[S3] Item Rarity Suffix (Can Double-Dip With Prefix!)",
        badge: "Double Rarity Rule",
        what: "On Rings, Amulets, and Helmets, <code>% Item Rarity</code> can legally roll as <strong>BOTH a Prefix AND a Suffix</strong> at the same time!",
        why: "Notice the tag: <strong>Item Rarity has NO Catalyst tag</strong> — Catalysts can never scale Rarity.",
        rule: "Higher Item Rarity boosts Unidentified (Tier 2–5) drop quality too!"
      }
    ]
  }
};

/* ==========================================================================
   Section 4 Supporting Tables: Local vs Global & +Level of Skills Split
   ========================================================================== */
window.LOCAL_VS_GLOBAL_DATA = [
  { mod: "Adds X–Y Phys / Ele / Chaos Damage <em>(on Weapons)</em>", scope: "LOCAL", badge: "badge-yes", note: "Directly raises the weapon's blue top-card Damage numbers." },
  { mod: "% increased Physical Damage <em>(on Weapons)</em>", scope: "LOCAL", badge: "badge-yes", note: "Multiplies Base + Flat Phys AND multiplies with Whetstone MORE quality!" },
  { mod: "% increased Attack Speed <em>(on Weapons)</em>", scope: "LOCAL", badge: "badge-yes", note: "Directly raises blue Attacks per Second (multiplies all global attack speed!)." },
  { mod: `${bt("local-crit-100", "% increased Critical Hit Chance")} <em>(Martial Weapons, T1 57–66%, ilvl 73)</em>`, scope: "LOCAL (1.0.0)", badge: "badge-yes", note: "<strong>Changed in 1.0.0!</strong> Multiplies weapon base crit directly (e.g., 10% Dagger → 16%) before global crit applies." },
  { mod: "Flat & % Armour / Ev / ES / Runic Ward / Block <em>(Armour, Shields, Focuses)</em>", scope: "LOCAL", badge: "badge-yes", note: "Raises blue top defences and multiplies with Armourer's Scrap MORE quality (except Block)." },
  { mod: "% increased Elemental Damage with Attacks <em>(on Weapons)</em>", scope: "GLOBAL", badge: "badge-warn", note: "<strong>#1 Beginner Trap!</strong> Does NOT change top weapon numbers — adds to your big global pool. Bonus only, never replaces local flat!" },
  { mod: "+X% to Critical Damage Bonus <em>(on Weapons)</em>", scope: "BASE-UPGRADING", badge: "badge-patch", note: "Adds flat to your base 100% crit damage bonus (100% → 130%) before global % increased Crit Damage multiplies it." },
  { mod: `${bt("caster-prefix-rework", "% more Spell Damage")} &amp; Gain % Extra <em>(Wands, Staves, Focuses)</em>`, scope: "MORE (Spells)", badge: "badge-yes", note: "Upgraded to multiplicative <strong>MORE</strong> Spell Damage in Patch 1.0.0 — huge multiplier over passive-tree increased!" },
  { mod: "Adds X–Y Damage to Attacks <em>(Rings/Gloves/Quivers)</em> · % Defences <em>(Amulets)</em>", scope: "GLOBAL", badge: "badge-low", note: "Applies globally to all attacks or your total character defence pool." },
  { mod: "Any Conditional Mod <em>('Recently', 'on Low Life', 'against Ignited')</em>", scope: "ALWAYS GLOBAL", badge: "badge-low", note: "Universal PoE2 rule: if a modifier has a condition, it is always global." }
];

window.SKILL_LEVEL_SLOTS_DATA = [
  { slot: "Staves", mod: "+ to Level of all Spell Skills", type: "PREFIX (1.0.0)", isPrefix: true, cap: "+4 (ilvl 78+; Ele +5 at 81*)" },
  { slot: "Wands", mod: "+ to Level of all Spell Skills", type: "PREFIX (1.0.0)", isPrefix: true, cap: "+3 (Ele +4 at 75*)" },
  { slot: "Focuses (Foci)", mod: "+ to Level of all Spell / Minion (Amanamu's) Skills", type: "PREFIX (1.0.0)", isPrefix: true, cap: "+1" },
  { slot: "Sceptres", mod: "+ to Level of all Minion Skills", type: "PREFIX", isPrefix: true, cap: "+4 (ilvl 78+)" },
  { slot: "Amulets", mod: "+ to Level of all Spell / Melee / Proj / Minion / Trap Skills", type: "SUFFIX", isPrefix: false, cap: "+3 (ilvl 75+; +4 at ≥34% Catalyst!)" },
  { slot: "Helmets", mod: "+ to Level of all Minion Skills", type: "SUFFIX", isPrefix: false, cap: "+2" },
  { slot: "Gloves", mod: "+ to Level of all Melee Skills", type: "SUFFIX", isPrefix: false, cap: "+2 (starts ilvl 41)" },
  { slot: "Quivers", mod: "+ to Level of all Projectile Skills (of the Fletcher)", type: "SUFFIX", isPrefix: false, cap: "+2 (starts ilvl 41)" },
  { slot: "Bows & Spears", mod: "+ to Level of all Projectile Skills (of the Sniper)", type: "SUFFIX", isPrefix: false, cap: "+4 (ilvl 81)" },
  { slot: "2H Melee, Talismans, Crossbows, Traps", mod: "+ to Level of all Melee / Projectile / Trap Skills", type: "SUFFIX", isPrefix: false, cap: "+5 (ilvl 81)" },
  { slot: "1H Melee (Swords, Daggers, Maces)", mod: "+ to Level of all Melee Skills", type: "SUFFIX", isPrefix: false, cap: "+3 to +4* (Essence of Battle: +2 1H / +3 2H)" }
];

/* ==========================================================================
   Section 5: Complete Slot-by-Slot "Is My Drop Good?" Cheat Sheet (All 12 Categories / 15 Cards)
   ========================================================================== */
window.SLOT_GUIDE_DATA = [
  {
    id: "slot-martial",
    group: "weapons",
    title: "Martial Weapons & Traps (1.0.0)",
    subtitle: "Swords · Daggers · Bows · Crossbows · Maces · Spears · Quarterstaves · Traps · 2H Druid Talismans",
    prefixes: `<strong>Phys:</strong> Local <code>% Phys</code> + Flat Phys + ${bt("hybrid-modifier", "Hybrid % Phys/Acc")}<br><strong>Ele:</strong> 2–3 High Flat Ele + <code>% Ele w/ Attacks</code>`,
    suffixes: `Local <strong>Attack Speed</strong> (25–28%), ${bt("local-crit-100", "Local % Crit")} (T1 57–66%, ilvl 73), +Crit Dmg, <strong>+4–5 Skills</strong>; Bows: ${bt("surpassing-proj", "Surpassing +1 Proj")}; ${bt("mechanised-trap", "Traps")}: <strong>+1–2 Trap Limit</strong>, CDR/AoE; ${bt("druid-talisman", "Talismans")}: Shapeshift % / Max Rage`,
    campaign: "2 matching high-tier local damage prefixes + Attack Speed or Local Crit.",
    endgame: "3 matching high prefixes (or 2 T1–T2 + open Prefix) AND 2 of {Attack Speed, Local Crit/Crit Dmg, +4–5 Skills} on a top base.",
    redFlag: `Zero local damage prefixes; <code>% Phys</code> on pure-Ele/Chaos bases (${bt("crackling-quarterstaff")}, ${bt("cultist-bow")}); T5+ low flat blocking all 3 prefixes.`
  },
  {
    id: "slot-wands-staves",
    group: "weapons",
    title: "Wands & Staves (1.0.0 Caster Rework)",
    subtitle: "Inherent Granted Skill Base · Arcanist's Etcher = Skill Quality Only",
    prefixes: `${bt("caster-prefix-rework", "+3 Wand / +4 Staff Spell Skills (PREFIX!)")}, <strong>% more Spell Damage</strong> (52–57% Wand / 88–99% Staff), Hybrid <code>% more + Mana</code> or <code>Gain % Extra Ele</code>`,
    suffixes: `<strong>Cast Speed</strong>, <strong>Spell Crit Chance / Crit Damage</strong> (extra valuable in 1.0.0!), <code>% Spell Extra Projectile</code>, Intelligence, Mana Regen`,
    campaign: "+1–2 (Wand) / +2–3 (Staff) Spell Skills + 1 % more Spell prefix + Cast Speed.",
    endgame: "<strong>+3 Wand / +4 Staff</strong> + high <code>% more Spell Damage</code> + 3rd offensive prefix + Cast Speed &amp; Spell Crit.",
    redFlag: "Missing BOTH <code>+Spell Skills</code> and <code>% more Spell Damage</code>; mismatched elemental damage types."
  },
  {
    id: "slot-sceptres",
    group: "weapons",
    title: "Sceptres (Minion / Aura / Spirit)",
    subtitle: "100 Base Spirit · Etcher Quality NEVER Scales Spirit!",
    prefixes: `<strong>+4 Minion Skills</strong> (Prefix, ilvl 78+), <strong>% inc. Spirit</strong> (61–65%) + <strong>Hybrid % Spirit + Mana</strong> (35–38%), <code>Allies in Presence % Damage</code> (up to 119%)`,
    suffixes: "Allies in Presence Attack/Cast Speed, Crit Chance, Resistances, Life Regen, Intelligence / Strength.",
    campaign: "130+ total Spirit + +1–2 Minion Skills or Presence Damage.",
    endgame: "<strong>+4 Minion Skills</strong> + <strong>160–200+ total Spirit</strong> (Pure + Hybrid Spirit prefixes) + high Presence buffs.",
    redFlag: "Zero <code>% Spirit</code> AND zero <code>+Minion Skills</code>."
  },
  {
    id: "slot-quivers",
    group: "offhand",
    title: "Quivers (Bows Only — No Quality)",
    subtitle: "Primed / Visceral / Toxic Bases · 0% Quality Cap",
    prefixes: "<code>% Damage w/ Bow Skills</code> (T1 41–45% in 1.0.0), Flat Added Phys to Attacks, Maximum Life, <code>% Projectile Speed</code> (36–40%).",
    suffixes: "<strong>+2 Projectile Skills</strong> (<em>of the Fletcher</em>, ilvl 41!), Attack Speed, Crit Chance / Crit Dmg, Bow Surpassing Proj, Dex / Pierce / Leech.",
    campaign: "% Bow Damage + Flat Damage or Life + Attack Speed or Crit.",
    endgame: "<strong>35%+ Bow Damage</strong> + Life/Flat + <strong>+2 Projectile Skills</strong> + Attack Speed + Crit.",
    redFlag: "No Bow Damage, no +2 Projectile Skills, no Attack Speed, and no Crit. <em>(Note: 1.0.0 removed T1 flat elemental prefixes from Quivers.)</em>"
  },
  {
    id: "slot-focuses",
    group: "offhand",
    title: "Focuses (INT Off-Hand — Armourer's Scrap!)",
    subtitle: "Classified as ARMOUR · 1.0.0 +1 Skills Prefix Rework",
    prefixes: `${bt("tasalian-focus", "+1 Spell / Minion Skills (PREFIX in 1.0.0)")}, <strong>% more Spell Damage</strong> (20–21%), Local Flat + <code>% Energy Shield</code> (scales with Scrap!).`,
    suffixes: "Cast Speed, Spell Crit Chance / Crit Damage, Ele &amp; Chaos Resistances, Intelligence, Faster Start of ES Recharge.",
    campaign: "100+ ES + % more Spell Damage or +1 Skills + 1 useful Suffix.",
    endgame: "<strong>+1 Skills</strong> + <strong>15–21% more Spell</strong> + <strong>250–400+ ES</strong> + Cast Speed / Crit / Resistances.",
    redFlag: "Low Energy Shield with neither +1 Skills nor % more Spell Damage."
  },
  {
    id: "slot-shields",
    group: "offhand",
    title: "Shields & Bucklers (1.0.0 4-Class Split)",
    subtitle: "Tower (STR) · Crest (STR/INT) · Targe (STR/DEX Parry) · Buckler (DEX Parry)",
    prefixes: `Local <strong>% Block Chance</strong>, Local Flat + <code>%</code> + Hybrid Defences (Armour / Ev / ES / ${bt("runic-ward")}), Maximum Life (150+).`,
    suffixes: "<strong>Additional Phys DR</strong> (up to 8%, Tower!), High Ele &amp; Chaos Res, All Res, <strong>Deflection</strong> (Buckler/Targe), Parry / Attributes / ES Recharge.",
    campaign: "High base Block + Life + 60%+ combined Resistances.",
    endgame: "<strong>35%+ Block</strong> + high local Defences + Life + <strong>80%+ Res</strong> / Chaos Res / Phys DR / Deflection.",
    redFlag: "Low defences, no Block, no Life, and junk filler suffixes."
  },
  {
    id: "slot-body",
    group: "armour",
    title: "Body Armour",
    subtitle: "#1 Defensive Anchor · Naturally Rolls Flat Spirit Prefix!",
    prefixes: `Triple Local Defences (Flat + <code>%</code> + Hybrid <strong>ES / Ev / Armour / Runic Ward</strong>), High <strong>Life</strong> (170–200+), Flat <strong>Spirit</strong> (+50–60+).`,
    suffixes: "Double/Triple High Ele Res (41–45%) &amp; <strong>Chaos Res</strong> (24–27%), <strong>Deflection %</strong> (24–26% on Ev), Phys DR (Armour), Attributes, Life Regen.",
    campaign: "80+ Life (or strong ES) + 50%+ total Resistances (or +30+ Spirit if needed).",
    endgame: "<strong>Massive Defences</strong> (600–1000+ ES, 1800–2500+ Ev/Ar) OR High Life (130+) / Spirit (50+) + 2+ T1–T2 Res / Deflection.",
    redFlag: "Zero Defences, zero Life, AND zero Spirit — even triple T1 resistances rarely rescue an empty chest."
  },
  {
    id: "slot-boots",
    group: "armour",
    title: "Boots (Movement Speed Is King!)",
    subtitle: "ilvl 82+ Required for T1 35% Move Speed (Hellion's)",
    prefixes: "<strong>% increased Movement Speed</strong> (25% / 30% / <strong>T1 35% at ilvl 82!</strong>), Maximum Life (100–120+), Local Defences (ES / Ev / Ar / Ward).",
    suffixes: "High Ele Res (35–45%) &amp; Chaos Res (20–27%), Attributes, Deflection, Item Rarity (Suffix), Reduced Slow / Freeze Threshold.",
    campaign: "20–25% Movement Speed + Life or 1 good Resistance.",
    endgame: "<strong>30–35% Movement Speed</strong> + Life/Defences + <strong>70%+ Res / Chaos Res</strong>.",
    redFlag: "<strong>0%–15% Movement Speed with 3 FULL Prefixes!</strong> Instant salvage/vendor no matter how nice the suffixes look."
  },
  {
    id: "slot-gloves",
    group: "armour",
    title: "Gloves (Sneaky-Huge Attack DPS Slot)",
    subtitle: "Melee Skills · Attack Speed · Flat Added Attack Damage",
    prefixes: "<strong>Flat Added Attack Damage</strong> (Phys / Fire / Cold / Lightning to Attacks), Maximum Life, Local Defences.",
    suffixes: "<strong>+2 Melee Skills</strong> (starts ilvl 41!), <strong>Attack Speed</strong> (T1 14–16%), Crit Damage Bonus*, Ele/Chaos Res, Attributes, Accuracy, Leech, Rarity.",
    campaign: "Life/ES + 1 Flat Damage or Attack Speed + 1 Resistance.",
    endgame: "<strong>Attack:</strong> +2 Melee + 12–16% AS + Flat Dmg/Life. <strong>Caster:</strong> High ES/Def + Life + 2–3 High Res/Stats.",
    redFlag: "Attack gloves with 3 weak defensive prefixes and zero Attack Speed, +Melee, Flat Damage, or Res."
  },
  {
    id: "slot-helmets",
    group: "armour",
    title: "Helmets (ES · +2 Minion · Crit · Double Rarity)",
    subtitle: "Can Stack Both Prefix + Suffix Item Rarity (40%+!)",
    prefixes: `High Local Defences (especially <strong>Energy Shield</strong>!), Life/Mana, ${bt("double-rarity", "Item Rarity (Prefix)")}.`,
    suffixes: `<strong>+2 Minion Skills</strong>, <strong>Global Crit Chance</strong> (T1 30–34%, ilvl 58+), High Ele/Chaos Res, ${bt("double-rarity", "Item Rarity (Suffix)")}, Attributes, Deflection.`,
    campaign: "Life (or 120+ ES) + 45%+ Res (or +1 Minion Skills for Summoners).",
    endgame: "<strong>300–450+ ES</strong> OR <strong>+2 Minion</strong> OR <strong>25–34% Crit</strong> OR <strong>35%+ Double Rarity</strong> + Life + 2 Res/Chaos Res.",
    redFlag: "Low defences, no Life, no +Minion/Crit/Rarity, and weak single resistances."
  },
  {
    id: "slot-amulets",
    group: "jewellery",
    title: "Amulets (+3/+4 Skills · Spirit · Free Instill)",
    subtitle: "Highest-Ceiling Jewellery Slot · Catalysts + Liquid Emotion Anoint",
    prefixes: `Flat <strong>Spirit</strong> (T1 Countess' +47–50), <strong>Global % ES / Ev / Armour</strong>, Life/Mana, <code>% Spell Damage</code>, ${bt("double-rarity", "Rarity (Prefix)")}.`,
    suffixes: `<strong>+3 Skill Levels</strong> (ilvl 75+; <strong>+4</strong> at ≥34% ${bt("catalysts-13", "Catalyst Q")}!), All/Single Attributes, Crit Chance/Dmg, Cast Speed, All/Chaos Res, Rarity (Suffix).`,
    campaign: "+1–2 matching Skill Levels OR 30+ Spirit OR 40+ Attributes + Life/Res.",
    endgame: "<strong>+3 matching Skills</strong> (or 45–50 Spirit + % Global Def) + 2–3 high synergistic mods + free Liquid Emotion Instill.",
    redFlag: "No +Skills, no Spirit, no % Global Defences, and no high Attributes/Crit/Rarity."
  },
  {
    id: "slot-rings",
    group: "jewellery",
    title: "Rings (Breach Rings & Cast Speed Quirk)",
    subtitle: "Rare Rings Roll Cast Speed, NOT Attack Speed!",
    prefixes: `<strong>Flat Added Attack Damage</strong> (stack up to 3!), Life/Mana, <code>% Ele/Chaos Dmg</code>, ${bt("double-rarity", "Rarity (Prefix)")}.`,
    suffixes: `High Ele Res (41–45%) &amp; <strong>Chaos Res</strong> (24–27%), ${bt("ring-cast-speed", "Cast Speed (~21–24%)")}, Attributes, Rarity (Suffix), Accuracy, Leech, Mana Regen.`,
    campaign: "50+ Life (or Mana/Damage) + 50%+ total Resistances or needed Attributes.",
    endgame: `<strong>90–120%+ Res/Chaos Res</strong> + Life <strong>OR</strong> 2–3 High Flat Attack Dmg / Cast Speed / Double Rarity <em>(supercharged on ${bt("breach-ring", "Breach Rings")}!)</em>.`,
    redFlag: "<30% total Res + low Life + no Flat Damage, no Cast Speed, no Attributes, and no Rarity."
  },
  {
    id: "slot-belts",
    group: "jewellery",
    title: "Belts (No Catalysts — Check Charm Slots First!)",
    subtitle: "Patch 1.0.0 Implicit Cap: +1–2 Charm Slots (ilvl 30+)",
    prefixes: `${bt("belt-charm-slots", "IMPLICIT FIRST: +2 Charm Slots")}, High <strong>Maximum Life</strong> (160–179), Mana/Armour, Charm Effect Duration (Prefix), Flask Recovery.`,
    suffixes: "High Ele &amp; Chaos Res, <strong>Strength</strong> <em>(Heavy Belt implicit is Stun Threshold, NOT Str!)</em>, <strong>Flask &amp; Charm Charges Gained / Reduced Used</strong>.",
    campaign: "2 Charm Slots (Act 3+ / ilvl 30+) + 70+ Life + 40%+ total Res.",
    endgame: "<strong>2 Charm Slots</strong> + <strong>120+ Life</strong> + 2–3 High Res/Chaos Res + Strength or Flask/Charm sustain.",
    redFlag: "1 Charm Slot in endgame (unless an ilvl 30+ god-roll worth Divining up to 2 slots) or zero Life."
  },
  {
    id: "slot-jewels",
    group: "utility",
    title: "Jewels & Time-Lost Jewels (Max 4 Mods!)",
    subtitle: "2P + 2S Cap · Single-Archetype + Single Refined Catalyst Tag",
    prefixes: `2 synergistic build mods matching 1 ${bt("refined-catalysts", "Refined Catalyst")} tag (or ${bt("time-lost-jewel", "Time-Lost")} passive radius bonus).`,
    suffixes: "2 more synergistic mods for the <strong>EXACT same build &amp; tag</strong> (Ruby = STR/Melee/Fire, Emerald = DEX/Attack/Speed, Sapphire = INT/Spell/ES/Minion).",
    campaign: "2 strong matching mods (Magic or 2-hit Rare).",
    endgame: "<strong>3–4 matching high-roll mods</strong> sharing 1 Refined Catalyst tag, or strong 2-radius Time-Lost Jewel.",
    redFlag: `4 scattered stats for 4 different builds → combine 3-to-1 at the ${bt("forgemasters-bench", "Forgemaster's Bench")}!`
  },
  {
    id: "slot-flasks-charms",
    group: "utility",
    title: "Flasks & Charms (Magic 1P+1S or Unique ONLY!)",
    subtitle: "Never Rare · Flasks = Baubles · Charms = Drops/Vaal Only",
    prefixes: "<strong>Flasks:</strong> Instant / Partial Instant Recovery (28–30%), % Amount Recovered (93–100%), Faster Recovery.<br><strong>Charms:</strong> Useful Immunity (<em>Thawing/Stone/Staunching/Golden</em>) + Duration.",
    suffixes: "<strong>Flasks:</strong> <code>0.25 Charges/s</code> (boss king!), Reduced Charges Used, Increased Charges Gained.<br><strong>Charms:</strong> Charges Gained/s, Reduced Used, Guard/Recovery.",
    campaign: "Up-to-date Life/Mana Flask + Thawing (Freeze) &amp; Stone (Stun) Charms.",
    endgame: "20% Ultimate Flasks w/ 1 Recovery P + 1 Sustain S; rolled immunity/Golden Charms filling all active slots (up to 6 in 1.0.0).",
    redFlag: "Low-level campaign flasks in Maps; running empty Charm slots; unrolled white Charms."
  }
];

/* ==========================================================================
   Section 6: Crafting Ladder Tables, Active/Removed Omens & Checklist
   ========================================================================== */
window.GREATER_PERFECT_ORBS_DATA = [
  { orb: bt("orb-of-transmutation"), std: "Lvl 1+", greater: "Lvl 44", perfect: "Lvl 70", effect: "Normal (White) → 1-Mod Magic (Blue)" },
  { orb: bt("orb-of-augmentation"), std: "Lvl 1+", greater: "Lvl 44", perfect: "Lvl 70", effect: "1-Mod Magic → 2-Mod Magic" },
  { orb: bt("regal-orb"), std: "Lvl 1+", greater: "Lvl 35", perfect: "Lvl 50", effect: "Magic → 3-Mod Rare (Yellow)" },
  { orb: bt("exalted-orb"), std: "Lvl 1+", greater: "Lvl 35", perfect: "Lvl 50", effect: "Adds 1 random mod to a Rare (max 6 / 4 Jewels)" },
  { orb: bt("poe2-chaos-orb"), std: "Lvl 1+", greater: "Lvl 35", perfect: "Lvl 50", effect: "Removes 1 random non-fractured mod, then adds 1 random mod" }
];

window.OMENS_TABLE_DATA = [
  { name: bt("omen-of-whittling", "Omen of Whittling"), status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Chaos Orb removes the <strong>lowest-level-requirement</strong> non-fractured mod before adding a random mod." },
  { name: bt("omen-sinistral-dextral", "Omen of Sinistral / Dextral Erasure"), status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Chaos Orb removes a <strong>Prefix</strong> (Sinistral) or <strong>Suffix</strong> (Dextral) only, then adds a random mod." },
  { name: bt("omen-sinistral-dextral", "Omen of Sinistral / Dextral Annulment"), status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Orb of Annulment removes a <strong>Prefix</strong> or <strong>Suffix</strong> only." },
  { name: bt("omen-sinistral-dextral", "Omen of Sinistral / Dextral Exaltation"), status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Exalted Orb (Std/Greater/Perfect) adds a <strong>Prefix</strong> or <strong>Suffix</strong> only." },
  { name: "<strong>Omen of Greater Exaltation</strong>", status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Exalted Orb adds <strong>2 random modifiers</strong> instead of 1." },
  { name: bt("omen-catalysing-exaltation"), status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Exalted Orb <strong>consumes ALL Catalyst quality</strong> on a Ring/Amulet to heavily weight matching-tag modifiers." },
  { name: bt("omen-crystallisation"), status: "active", group: "ritual", patch: "1.0.0 Alloys", effect: "Next <strong>Perfect/Corrupted Essence or Alloy</strong> removes a Prefix/Suffix only when swapping in its Crafted Modifier." },
  { name: bt("omen-sinistral-dextral", "Omen of Sinistral / Dextral Necromancy"), status: "active", group: "abyss", patch: "Active 1.0.1", effect: "Next Abyssal Desecration adds a <strong>Prefix</strong> or <strong>Suffix</strong> only." },
  { name: bt("omen-abyss-suite", "Omen of the Liege / Blackblooded / Sovereign"), status: "active", group: "abyss", patch: "Active 1.0.1", effect: "Next Weapon/Jewellery Desecration (ilvl 65+) guarantees an <strong>Amanamu</strong> / <strong>Kurgal</strong> / <strong>Ulaman</strong> Lich-family modifier." },
  { name: bt("omen-abyss-suite", "Omen of Abyssal Echoes"), status: "active", group: "abyss", patch: "Active 1.0.1", effect: "Lets you <strong>reroll the 3 revealed choices once</strong> at the Act 2 Well of Souls." },
  { name: bt("omen-abyss-suite", "Omen of Light"), status: "active", group: "abyss", patch: "Active 1.0.1", effect: "Forces your next Orb of Annulment to remove <strong>ONLY the Desecrated modifier</strong> (clean retry loop!)." },
  { name: bt("omen-of-sanctification"), status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Divine Orb on a Rare multiplies each explicit mod by <strong>78%–122%</strong> and permanently locks (<strong>Sanctified</strong>)!" },
  { name: "<strong>Omen of the Blessed</strong>", status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Divine Orb rerolls <strong>Implicit</strong> modifiers only (leaving explicit rolls untouched)." },
  { name: "<strong>Omen of Corruption</strong>", status: "removed", group: "removed", patch: "DISABLED 0.5.0", effect: "<strong>Drop-disabled in Patch 0.5.0</strong> (<em>'can no longer be obtained'</em>; legacy Standard-league Currency Exchange only — do not hunt it in 1.0.1 challenge leagues!)." },
  { name: bt("removed-homogenising", "Omen of Homogenising Exaltation & Coronation"), status: "removed", group: "removed", patch: "REMOVED 0.4.0", effect: "<strong>Disabled from dropping in Patch 0.4.0</strong> (legacy Standard copies only). Ignore older 0.3 crafting recipes that depend on it!" },
  { name: bt("removed-recombinator", "Omen of Recombination"), status: "removed", group: "removed", patch: "REMOVED 0.5.0", effect: "<strong>Deleted on login in Patch 0.5.0</strong> alongside the Expedition Recombinator bench." },
  { name: bt("removed-homogenising", "Omen of Chaotic Rarity / Quantity / Monsters / Effectiveness"), status: "removed", group: "removed", patch: "REMOVED 1.0.0", effect: "<strong>Waystone Chaotic Omens removed in Patch 1.0.0</strong> as part of the Core Atlas overhaul." }
];

window.BASES_CHECKLIST_STEPS = [
  {
    id: "bstep-1",
    phase: "Phase 1 · Base Prep",
    title: `Pick an ilvl 81–82+ / ${bt("exceptional-items", "Exceptional")} / ${bt("breach-ring")} base &amp; ${bt("verisium-anvil", "Runeforge FIRST")}`,
    desc: "Verify ilvl with Alt and ensure zero lock tags (Corrupted/Mirrored/Sanctified). If adding Runic Ward at the Verisium Anvil, ALWAYS Runeforge BEFORE adding quality or Catalysts (it wipes them!)."
  },
  {
    id: "bstep-2",
    phase: "Phase 2 · Quality & Over-Quality",
    title: `Max standard ${bt("quality-currencies", "Quality")} (+ ${bt("essence-of-the-breach")} if Rare Jewellery) → ${bt("vaal-infusers", "Vaal Infuser")}`,
    desc: "Gamble Vaal Infuser over-quality (20% → 30%) on a blank or cheap base before pouring Divines into affixes so a corruption stamp never wastes a finished craft."
  },
  {
    id: "bstep-3",
    phase: "Phase 3 · Affix Craft",
    title: `Build core mods (${bt("greater-perfect-orbs", "Greater/Perfect Orbs")}, ${bt("essences-rework", "Essences/Alloys")}, ${bt("abyssal-bones", "Desecration")}, ${bt("varrics-reforging-bench", "Varric's Bench")}, Omens)`,
    desc: "Follow the 2-Good-Mod and 3-Good-Mod stop-loss rules. Respect the 1-Crafted-Modifier cap (Essences + Alloys), and remember to Divine a chase roll BEFORE Fracturing!"
  },
  {
    id: "bstep-4",
    phase: "Phase 3b · Re-Catalyze",
    title: `Re-apply ${bt("catalysts-13", "Catalysts")} if spent on ${bt("omen-catalysing-exaltation")}`,
    desc: "Check integer flooring breakpoints (e.g., ≥34% Sibilant or Necrotic Catalyst to jump +3 Skill Amulets up to +4!)."
  },
  {
    id: "bstep-5",
    phase: "Phase 4a · Sockets & Instill",
    title: `Add ${bt("artificers-orb", "Sockets")}, slot final Runes/Idols, &amp; Instill Amulet (${bt("liquid-emotions")})`,
    desc: "Finalize your exact socket augments and Notable Passive instillment before touching any locking currency."
  },
  {
    id: "bstep-6",
    phase: "Phase 4b · Permanent Lock",
    title: `Optional Finisher: ${bt("omen-of-sanctification")} + Divine OR ${bt("vaal-orb")} / ${bt("architects-orb")}`,
    desc: "Irreversible final lock! Only Sanctify or Vaal once every single previous step is 100% finished."
  }
];

/* ==========================================================================
   Section 7: Top 10 Beginner Mistakes & PoE1 Traps (Myth vs. Reality)
   ========================================================================== */
window.BASES_MISTAKES_DATA = [
  {
    num: 1,
    myth: "Waiting for PoE1 Scouring Orbs, Alteration Orbs, Hideout Crafting Bench, or 40% Vendor Recipes.",
    reality: `<strong>NONE exist in PoE2!</strong> You craft ground-up on fresh Normal/Magic bases, patch resists via Runes, recycle quality/sockets at the ${bt("salvage-bench")}, and town vendors pay <strong>Gold only</strong>.`
  },
  {
    num: 2,
    myth: "Reading identified Modifier Tiers backwards (from old 0.1.0 guides) — or confusing Ground Drop Tier with Mod Tier.",
    reality: `Since <strong>Patch 0.2.1</strong>, inside the Alt tooltip ${bt("modifier-tier-t1", "T1 is ALWAYS BEST")}! On the ground before identifying, ${bt("unidentified-tier", "(Tier 5) is BEST")} (ID culling only — never carries to crafting).`
  },
  {
    num: 3,
    myth: "Skipping White (Normal) and Blue (Magic) drops once you reach Endgame Maps.",
    reality: `With no Scouring Orbs, ilvl 75+ ${bt("exceptional-items")} (21–30% Q or +1 socket), ilvl 81–82+ meta bases, and 1–2 T1-mod Magic drops are often worth <strong>more</strong> than random Rares!`
  },
  {
    num: 4,
    myth: "Following outdated 0.2–0.4 crafting guides using Expedition Recombinators or Homogenising Omens.",
    reality: `${bt("removed-homogenising", "Homogenising Omens")} were <strong>disabled in Patch 0.4.0</strong> and the ${bt("removed-recombinator", "Expedition Recombinator + Omen of Recombination")} were <strong>deleted in Patch 0.5.0</strong>. Neither drops in 1.0.1!`
  },
  {
    num: 5,
    myth: "Sunk-cost crafting on a low-ilvl base or pouring Chaos/Exalts into a 1-mod brick.",
    reality: `Cut your losses immediately! Press ${bt("the-market-hotkey", "'/' (The Market)")} first — buying a finished mid-tier upgrade from a Merchant's Tab is usually <strong>3×–5× cheaper</strong> than self-crafting early on.`
  },
  {
    num: 6,
    myth: "Keeping gear with nice resistances while ignoring mandatory slot-defining stats.",
    reality: `Even triple T1 Res won't save <strong>0% Move Speed full-prefix Boots</strong>, a Caster weapon without ${bt("caster-prefix-rework", "+Skills / % more Spell")}, a Martial weapon with zero local damage prefixes, or a 1-slot endgame Belt.`
  },
  {
    num: 7,
    myth: "Accidentally Salvaging unwanted Uniques — or Vendoring Corrupted / quality gear.",
    reality: `Always ${bt("disenchanting", "Disenchant")} junk Uniques for <strong>Chance Shards</strong>! Meanwhile, the ${bt("salvage-bench")} accepts <strong>Corrupted</strong> quality/socket gear, quality Flasks/Charms, and Catalyzed Jewellery.`
  },
  {
    num: 8,
    myth: "Mixing one low-ilvl drop into a 3-to-1 Forgemaster's Bench recipe.",
    reality: `${bt("forgemasters-bench")} gear output inherits the <strong>LOWEST ilvl</strong> of the 3 inputs! Mixing one ilvl 28 ring with two ilvl 82 rings bricks your result down to ilvl 28.`
  },
  {
    num: 9,
    myth: "Runeforging after applying Quality — or Sanctifying/Corrupting before finishing sockets & instills.",
    reality: `${bt("verisium-anvil", "Verisium Anvil Runeforging")} can <strong>wipe existing Quality &amp; Catalysts</strong> (always Runeforge FIRST!). ${bt("sanctified-tag", "Sanctification")} &amp; ${bt("corrupted-tag", "Corruption")} permanently lock items — always save them for the very last click!`
  },
  {
    num: 10,
    myth: "Mis-targeting currencies (Etchers on Focuses, Baubles on Charms, Catalysts on Belts, Essences on Whites).",
    reality: `Memorize the 6 rules: <strong>Focuses</strong> = Scrap; ${bt("druid-talisman", "Talismans")} = Whetstone; <strong>Charms</strong> ≠ Baubles; <strong>Belts</strong> ≠ Catalysts (Jewels take ${bt("refined-catalysts")}); Lesser/Normal/Greater ${bt("essences-rework", "Essences")} = <strong>Magic ONLY</strong>; and ${bt("desecrated-item", "Desecrated")} mods don't count toward ${bt("fracturing-orb")}'s 4-mod minimum.`
  }
];

/* ==========================================================================
   Section 9: Flagged Patch 1.0.1 Edge Cases
   ========================================================================== */
window.BASES_EDGE_CASES_DATA = [
  {
    num: 1,
    title: "Conquerors of Wraeclast League Permanence (1.0.x → 1.1.0)",
    body: `${bt("varrics-reforging-bench")} (${bt("forgemarks-bloodvials", "Forgemarks, Sanguar Resin/Thread/Oil, Bloodvials")}) and Patch 1.0.1's ${bt("sanguar-essences")} are current live <strong>1.0.x Conquerors of Wraeclast</strong> league mechanics — check future 1.1.0 notes for whether they go core unchanged.`
  },
  {
    num: 2,
    title: "Per-Base ilvl & Tier Cap Nuances (Verify on poe2db.tw Before Mirror Crafts)",
    body: `<ul style="margin:6px 0 0; padding-left:18px;">
      <li><strong>Inherent Granted Skill Levels (Lv 18–20):</strong> Exact integer ilvl cutoffs on Wands/Staves/Sceptres vary — always read the granted skill level directly on the weapon tooltip!</li>
      <li><strong>Element-Specific Caster Caps &amp; 1H Melee +Skills:</strong> Verify exact 1.0.1 ceilings for element-specific Wand/Staff prefixes vs. generic <code>+3/+4/+1</code>, and 1H Sword/Dagger/Mace <code>+3</code> vs. <code>+4</code> caps per base class.</li>
      <li><strong>Slot Pool Boundaries:</strong> Confirm exact T1 Body Armour flat Spirit / T1 flat elemental weapon ilvl cutoffs per base, Glove <code>Crit Damage Bonus</code> natural drop vs. Essence pool, and remaining lower-tier elemental Quiver prefixes after Patch 1.0.0's T1 removal.</li>
    </ul>`
  },
  {
    num: 3,
    title: "Verisium Anvil, Salvage Catalyst Ratio & Locked-Gear Rune Swaps",
    body: `Check the live preview carefully before ${bt("verisium-anvil", "Runeforging")} skill-granting Uniques (community-reported skill-level drop edge case); official 0.5.0+ notes do not publish a fixed divisor for Catalyst ${bt("salvage-bench", "Salvaging")}; and finalize Runes <em>before</em> ${bt("sanctified-tag", "Sanctifying")} or ${bt("mirrored-tag", "Mirroring")} (while ${bt("corrupted-tag", "Corrupted")} gear is confirmed to allow rune overwriting).`
  },
  {
    num: 4,
    title: "Legacy Standard League Exceptions",
    body: `Pre-0.4.0 legacy ${bt("removed-homogenising", "Homogenising Omens")} and pre-1.0.0 flat-crit weapons exist only in permanent Standard leagues (whereas ${bt("removed-recombinator", "Omen of Recombination")} was deleted on login in Patch 0.5.0).`
  }
];
