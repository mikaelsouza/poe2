/* ==========================================================================
   Path of Exile 2 — Understanding Dropped Items & Crafting Bases Data
   Verified Patch Baseline: Path of Exile 2 Patch 1.0.1 (Dec 23, 2026)
   Classic non-module script (<script src="bases-data.js"></script>)
   ========================================================================== */

window.BASES_TOOLTIPS = {
  /* ==================== 1. BASE & DROP FUNDAMENTALS (14) ==================== */
  "base-item-chassis": {
    name: "Base Item (The Chassis)",
    subtitle: "Core Drop Mechanic — Permanent Item Frame",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Examples: Gemini Bow, Vile Robe, Tasalian Focus, Breach Ring", "Endgame Variety: 120+ bases across Acts 5–6 & Maps"],
    explicits: [
      "Sets base damage, speed, crit chance, defences, built-in skill, Move Speed penalty, and top implicit stat.",
      "Local % stats and Quality scale off this frame. Top stats on an Act 1 base stay weak!"
    ],
    note: "Covers 1H/2H Swords, Daggers, Traps, 2H Druid Talismans, and 4 shield types: Tower, Crest, Targe, and Buckler."
  },
  "item-level": {
    name: "Item Level (ilvl)",
    subtitle: "Hidden Power Ceiling — Hold Alt (PC) / R3 (Console)",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Formula: Area Level (+1 Magic, +2 Rare/Unique)", "Key Floors: 30, 41, 73, 75, 78, 81, 82+"],
    explicits: [
      "Stamped when an item drops. It caps the highest stat tiers that item can ever roll.",
      "Required Level is NOT Item Level! An Act 2 ilvl 25 Stellar Amulet can never roll +3 Skills (75) or T1 Resists (82)."
    ],
    warnings: [
      "3-to-1 gear crafts at the Forgemaster's Bench always take the LOWEST item level of the 3 inputs!"
    ],
    note: "If you remember one number, remember item level 82+. It unlocks almost every top roll."
  },
  "unidentified-tier": {
    name: "Unidentified Drop Tier (Tier 2 – Tier 5)",
    subtitle: "Ground Loot Label — Raises Roll Floor, Never ilvl Ceiling",
    category: "rare",
    patch: "Patch 1.0.1",
    props: [
      "Applies To: Unidentified Magic (Blue) & Rare (Yellow) Drops",
      "Direction: Tier 5 > Tier 4 > Tier 3 > Tier 2 > Untiered",
      "Model: ilvl = Permanent Ceiling | Drop Tier = One-Time Floor"
    ],
    explicits: [
      "Prunes weaker low tiers inside each stat family on first identify (like Greater or Perfect orbs, without a printed floor level), while never raising, lowering, or limiting Item Level (ilvl).",
      "Never deletes an entire stat family! Even if all tiers sit below the floor, every family keeps at least its own T1 (so Tier 5 boots can still roll top 18.1–23 Life Regen/s instead of +3–5)."
    ],
    warnings: [
      "Fires on first identify ONLY! Once identified, the floor boost vanishes and later normal Regal, Exalt, or Chaos clicks draw from Lvl 1 again."
    ],
    note: "Watch the flip: on the ground, (Tier 5) is best. Inside Alt view, T1 is best — and ilvl 82+ (Tier 4–5) Magic drops make the cleanest 1–2 T1 starters!"
  },
  "modifier-tier-t1": {
    name: "Identified Modifier Tier (T1 = BEST)",
    subtitle: "Alt-Tooltip Roll Rank — Lower Number Is Better",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Scale: T1 (Best) → T2 → T3 → ... → T9 (Weakest)", "View: Hold Alt over any identified item"],
    explicits: [
      "Shows how close a stat rolled to the strongest bracket for that stat type.",
      "T1 is always the top tier. Examples: 35% Move Speed, 170–179% Phys, and 41–45% Ele Res."
    ],
    note: "Watch the flip: inside the Alt view, T1 is best. On the ground, (Tier 5) is best!"
  },
  "exceptional-items": {
    name: "Exceptional Items",
    subtitle: "Endgame Jackpot White Bases — Area Level 75+",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Minimum Area Level: 75+", "Bonus: 21%–30% Native Quality OR +1 Extra Rune Socket"],
    explicits: [
      "Rare White drops in Level 75+ zones that break past the normal 20% quality or socket caps right off the floor.",
      "Near-30% quality rules on physical weapons. On Body, Gloves, Boots, and Helms, +1 socket often wins!"
    ],
    note: "Boosted by Atlas nodes Environment of the Exceptional, Jado's Spycraft, and Trove Seekers. Chancing keeps the bonus on Unique hit!"
  },
  "fractured-item": {
    name: "Fractured Item (Golden Locked Stat)",
    subtitle: "Permanent Crafting Anchor — Cannot Be Changed",
    category: "fractured",
    patch: "Patch 1.0.1",
    props: ["Created By: Fracturing Orb, Essence of the Breach, Varric's Reforging Bench", "Visual: Golden stat text"],
    fractured: "One stat stays locked in gold for good",
    explicits: [
      "Chaos, Annul, Divine, and Essences can never remove, reroll, or change a Fractured stat.",
      "A T1 chase stat on an endgame base is gold. A weak T8 lock wastes 1 of 6 slots for good."
    ],
    warnings: [
      "Always Divine a top roll BEFORE fracturing! Fracturing Orb needs 4+ ordinary stats (Desecrated stats don't count)."
    ]
  },
  "runeforged-base": {
    name: "Runeforged Base (Verisium Anvil)",
    subtitle: "Kalguuran Base Upgrade — Adds Runic Ward",
    category: "magic",
    patch: "Patch 1.0.1",
    props: ["Station: Verisium Anvil (NPC Farrow)", "Eligible: Body, Helm, Gloves, Boots, Shields, Focuses"],
    explicits: [
      "Stamps Runeforged onto armour or focuses and adds Runic Ward (regens 5%/s base and shields you at 1 Life).",
      "Req. Lvl 55 or lower bases gain Runic Ward for free. Req. Lvl 56+ bases trade part of base defence for big Ward."
    ],
    warnings: [
      "Wipes existing Quality and Catalysts! Always Runeforge FIRST before using Scraps or crafting orbs."
    ]
  },
  "runic-ward": {
    name: "Runic Ward",
    subtitle: "Extra Regenerating Shield Pool (Verisium)",
    category: "magic",
    patch: "Patch 1.0.1",
    props: ["Base Regen: 5% per second", "Quality Orb: Armourer's Scrap (+1% MORE per 1% Q)"],
    explicits: [
      "An extra local defence layer from Runeforging or Runic Ward runes. It blocks lethal hits once your Life hits 1.",
      "Multiplies with Armourer's Scrap quality and local % increased Runic Ward prefixes."
    ],
    note: "Example: Runeforged Tasalian Focus swaps 91 ES into 36 ES + 181 Runic Ward."
  },
  "desecrated-item": {
    name: "Desecrated Item (Abyssal Crafting)",
    subtitle: "Exclusive Lich Stat — Well of Souls",
    category: "sanctified",
    patch: "Patch 1.0.1",
    props: ["Limit: Max 1 Desecrated Stat per Item", "Lich Pools: Amanamu, Kurgal, Ulaman"],
    explicits: [
      "Click slot-matched Abyssal Bones on a Rare with an open slot. Then pick 1 of 3 Lich stats at the Act 2 Well of Souls."
    ],
    warnings: [
      "Cannot be Fractured and does not count toward Fracturing Orb's 4-stat minimum. Separate from your 1 Crafted slot!"
    ]
  },
  "corrupted-tag": {
    name: "Corrupted (Red Lock Tag)",
    subtitle: "Red-Flag Status — Normal Crafting Blocked",
    category: "corrupted",
    patch: "Patch 1.0.1",
    props: ["Sources: Vaal Orb, failed Vaal Infuser, Architect's Orb, Corrupted Drops"],
    corrupted: "Corrupted — Judge Strictly As-Is for Normal Crafting",
    explicits: [
      "Blocks Chaos, Exalt, Regal, Annul, Divine, Essence, Fracture, Quality orbs, Catalysts, and Mirror of Kalandra.",
      "Still allowed: swap non-limited Runes or Soul Cores, use the Salvage Bench, Disenchant, level Skill Gems, or try Architect's Orb."
    ],
    note: "Never buy Corrupted gear hoping to fix its stats or add quality later!"
  },
  "mirrored-tag": {
    name: "Mirrored (Frozen Copy Tag)",
    subtitle: "Red-Flag Status — Frozen Exact Copy",
    category: "corrupted",
    patch: "Patch 1.0.1",
    props: ["Source: Mirror of Kalandra or Mirror Drop Mechanics"],
    corrupted: "Mirrored — Wear As-Is Only, Never Craft On It",
    explicits: [
      "An exact frozen clone of a finished item that is not Corrupted or Sanctified.",
      "Blocks all crafting orbs. You cannot Corrupt, Sanctify, or Mirror it again."
    ],
    warnings: [
      "Check rune-swapping rules in-game before buying a Mirrored piece with wrong Runes."
    ]
  },
  "sanctified-tag": {
    name: "Sanctified (Permanent Divine Lock)",
    subtitle: "Red-Flag Status — Omen of Sanctification Finisher",
    category: "sanctified",
    patch: "Patch 1.0.1",
    props: ["Created By: Omen of Sanctification + Divine Orb on a Rare Item"],
    sanctified: "Sanctified — Stats Scaled 0.78×–1.22× & Locked for Good",
    explicits: [
      "Multiplies every unlocked explicit stat by 0.78× to 1.22× (even past normal T1 caps!), then locks the item for good.",
      "Blocks all orbs, Divining, Hinekora's Lock, and Mirror of Kalandra."
    ],
    warnings: [
      "Finish Quality, Catalysts, Sockets, Runes, and Amulet Anoints BEFORE you Sanctify!"
    ]
  },
  "open-affix-slot": {
    name: "Open Affix Slot ('Room to Craft')",
    subtitle: "Why 4 Good Stats Beat 6 Crowded Stats",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Standard Rare Max: 3 Prefixes + 3 Suffixes", "Jewel Rare Max: 2P + 2S | Flask/Charm: 1P + 1S"],
    explicits: [
      "A 4-stat Rare with open slots beats a 6-stat Rare clogged with 2 weak filler stats.",
      "Open slots let you safely add Exalts, Greater Orbs, Desecration, or Omens without risking good stats."
    ],
    note: "Hold Alt to count [P] and [S] tags. One Hybrid stat prints 2 lines yet fills just 1 slot!"
  },
  "hybrid-modifier": {
    name: "Hybrid Modifier (2 Stats in 1 Prefix)",
    subtitle: "How Endgame Gear Stacks Past One-Mod Caps",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Examples: Dictator's (% Phys + Acc), Lich's (% more Spell + Mana), % Def + Life"],
    explicits: [
      "Packs two linked stats into 1 Prefix slot. It stacks right alongside pure % stats and flat stats!",
      "Triple-Phys Weapon: Merciless (170–179% Phys) + Dictator's (75–79% Phys + Acc, ilvl 81) + Flaring = ~255% local Phys!"
    ],
    note: "The same trick builds huge Triple-Defence chests, Double More-Spell wands, and 200+ Spirit sceptres."
  },

  /* ==================== 2. PREMIER & NOTABLE BASES (18) ==================== */
  "gemini-bow": {
    name: "Gemini Bow",
    subtitle: "Top Endgame Bow — Extra Arrow Frame",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Requires Level 78, 163 Dex", "Class: Martial Weapon (Bow)"],
    implicits: ["Bow Attacks have +50% Surpassing chance to fire an additional Projectile"],
    explicits: [
      "Pairs with Bow suffix 'of the Multitude' (ilvl 82) for huge clear and boss arrow scaling.",
      "Top item level 82+ crafting frame for both Physical and Elemental bow builds."
    ]
  },
  "warmonger-bow": {
    name: "Warmonger Bow",
    subtitle: "Top Endgame Bow — Highest Raw Physical",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Requires Level 77, 163 Dex", "Base Phys: 56–84 | 1.20 APS"],
    explicits: [
      "Highest raw Physical bow base. Gets huge gains from local % Phys, Flat Phys, and Whetstone quality.",
      "White Exceptional 21%–30% quality drops at item level 81–82+ sell for Divines."
    ]
  },
  "cultist-bow": {
    name: "Cultist Bow (Pure Chaos Trap Base)",
    subtitle: "Bow Base — Zero Base Physical Damage",
    category: "warning",
    patch: "Patch 1.0.1",
    props: ["Base Damage: Pure Chaos (0 Base Physical)"],
    explicits: [
      "Starts with ZERO base Physical damage. Rolling % Phys or using Whetstones adds 0% unless local flat Phys also rolls!"
    ],
    warnings: [
      "Skip % Phys prefixes on a Cultist Bow! Look for Chaos or flat damage, Attack Speed, Crit, and +Projectile Skills."
    ]
  },
  "crackling-quarterstaff": {
    name: "Crackling Quarterstaff (Pure Lightning Trap)",
    subtitle: "Quarterstaff Base — Zero Base Physical Damage",
    category: "warning",
    patch: "Patch 1.0.1",
    props: ["Base Damage: Pure Lightning (0 Base Physical)"],
    explicits: [
      "Starts with ZERO base Physical damage. % Phys multiplies 0 into 0, and Whetstones add 0% without flat Phys."
    ],
    warnings: [
      "Look for triple flat elemental damage, Attack Speed, Local Crit, and +Melee Skills instead of % Phys!"
    ]
  },
  "druid-talisman": {
    name: "Druid Talisman (2H Martial Weapon)",
    subtitle: "2H STR/INT Shapeshifting Weapon",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Weapon Class: Two-Handed Martial Weapon", "Quality Orb: Blacksmith's Whetstone"],
    explicits: [
      "Powers Bear, Wolf, and Wyvern Druid shapeshift builds.",
      "Look for Local Phys or Ele Prefixes, Attack Speed, Local Crit, +5 Melee Skills, Shapeshift % (20–30%+), and Max Rage (+13–18)."
    ],
    warnings: [
      "Whetstones boost local Physical damage only. Use Gemcutter's Prisms on shapeshift skill gems instead!"
    ]
  },
  "mechanised-trap": {
    name: "Traps / Mechanised Trap",
    subtitle: "2H DEX/INT Shadow Weapon",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["20+ Base Types (Endgame: Mechanised Trap)", "Base Trap Limit: 7 (Patch 1.0.1)", "Cannot Attack Directly"],
    implicits: ["Mechanised Trap: +1 Cooldown Use"],
    explicits: [
      "Look for Damage or Crit Prefixes plus +1–2 Trap Limit (ilvl 70+), +2–5 Trap Skills (ilvl 81), Cooldown Recovery (15–38%), Arming Speed, and Area."
    ],
    note: "Shadow weapon class alongside 1H/2H Swords (off-hand 1H Swords grant Parry) and high-crit Daggers."
  },
  "caster-inherent-skill": {
    name: "Inherent Granted Skills (Wands, Staves, Sceptres)",
    subtitle: "Built-In Drop Skill — Cannot Be Leveled!",
    category: "gem",
    patch: "Patch 1.0.1",
    props: ["Wands: Duelling / Siphoning / Attuned", "Staves: Gelid / Voltaic / Ashen", "Sceptres: Rattling / Stoic / Omen / Shrine"],
    explicits: [
      "Each caster base grants one built-in skill, like Spellslinger, Power Siphon, Freezing Shards, Skeletal Warrior, or Malice.",
      "You cannot level this skill with Uncut Gems! Its level (up to 20) is locked at drop by item level."
    ],
    warnings: [
      "Arcanist's Etcher adds quality ONLY to this built-in skill. It never boosts Sceptre Spirit or Spell Damage."
    ]
  },
  "vile-robe": {
    name: "Vile Robe & Premier Body Armours",
    subtitle: "Top Endgame Chests (Watch Move Speed Penalties!)",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Vile Robe: 171 ES (-3% MS)", "Sacramental Robe: 153 ES + ES Recharge", "Slipstrike Vest: 519 Ev (-3% MS)", "Soldier/Ornate/Utzaal Cuirass: 496 Ar (-5% MS)"],
    explicits: [
      "Huge base defences multiply with local defence prefixes and 20%–30% Armourer's Scrap quality.",
      "Rare Body Armours are also one of only two regular gear slots that roll flat Spirit (+50–60+ Prefix)!"
    ],
    note: "Hidden chest speed penalties: -3% Move Speed on Evasion, ES, and Hybrid chests; -5% on heavy Armour chests."
  },
  "falconers-jacket": {
    name: "Falconer's Jacket",
    subtitle: "Top Hybrid Evasion/ES Chest — Speed Implicit",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Requires Level 75", "Defence Type: Hybrid Evasion / Energy Shield"],
    implicits: ["5% increased Movement Speed"],
    explicits: [
      "Cancels out the chest -3% Move Speed penalty with +5% Move Speed built right in. Great mapping feel for Evasion/ES builds!"
    ]
  },
  "tasalian-focus": {
    name: "Tasalian Focus (Focus = Armour!)",
    subtitle: "Top Lv 80 INT Off-Hand — Uses Armourer's Scrap",
    category: "magic",
    patch: "Patch 1.0.1",
    props: ["Requires Level 80, 115 Int | Base ES: 91", "Quality Orb: Armourer's Scrap (NOT Etcher!)"],
    explicits: [
      "Rolls +1 to Level of all Spell Skills (or Amanamu's Minion) as a PREFIX beside 20–21% more Spell Damage.",
      "Look for +1 Skills, high % more Spell Damage, 250–400+ local Energy Shield, Cast Speed, Crit, or Resists."
    ],
    warnings: [
      "Focuses count as ARMOUR! Always use Armourer's Scrap and Vaal Armourer's Infuser, never Arcanist's Etcher."
    ]
  },
  "targe-shield": {
    name: "Shields, Targes & Bucklers",
    subtitle: "4 Distinct Defensive Off-Hand Classes",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Tower (STR): Raise Shield + Phys DR", "Crest (STR/INT): Raise Shield + ES", "Targe (STR/DEX): 25% Block + Parry", "Buckler (DEX): Evasion + Parry"],
    explicits: [
      "Targes (like Golden Targe, Lv 80) pair Armour and Evasion with active Parry play.",
      "Look for local Block Chance, local Defences, Life, Phys Damage Reduction (up to 8% Tower), Deflection, and Resists."
    ],
    note: "Armourer's Scrap boosts local Armour, Evasion, ES, or Runic Ward on shields — never Block Chance."
  },
  "breach-ring": {
    name: "Breach Ring",
    subtitle: "Top Endgame Ring — 40% Native Catalyst Cap",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Base Catalyst Cap: 40%", "With Essence of the Breach: 60%", "With Vaal Catalysing Infuser: 70%*"],
    implicits: ["+20% to Maximum Quality"],
    explicits: [
      "Doubles the normal 20% Catalyst cap to 40%. Makes Attack, Attribute, and Resist rings way stronger!",
      "Stacks on top of Ingenuity belt and Kalandra's Touch for huge endgame stats."
    ]
  },
  "refined-breach-ring": {
    name: "Refined Breach Ring",
    subtitle: "Genesis Tree Ring — 45% Native Catalyst Cap",
    category: "rare",
    patch: "Genesis Tree",
    props: ["Base Catalyst Cap: 45%", "Source: 5% Genesis Tree birth (Refined Grip + Signet Wombgift)"],
    implicits: ["+25% to Maximum Quality"],
    explicits: [
      "Highest native Catalyst ring cap in PoE2. A dream mirror-tier crafting base!"
    ]
  },
  "slot-shifter-rings": {
    name: "Dusk / Gloam / Penumbra / Tenebrous Rings",
    subtitle: "Special Prefix/Suffix Slot-Shifting Rings",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Dusk: +1P / -1S (4P+2S)", "Gloam: -1P / +1S (2P+4S)", "Penumbra: +2P / -2S (5P+1S)", "Tenebrous: -2P / +2S (1P+5S)"],
    explicits: [
      "The only regular gear bases that break the normal 3 Prefix + 3 Suffix limit!",
      "Use Dusk or Penumbra for extra Damage, Life, or Rarity Prefixes. Use Gloam or Tenebrous for extra Resists, Stats, or Cast Speed."
    ]
  },
  "stellar-amulet": {
    name: "Stellar Amulet (Astramentis Chance Base)",
    subtitle: "Top Attribute Amulet — Prize White Drop!",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Requires Level: 24 (Check ilvl with Alt!)", "World-Drop Chance Target: Astramentis"],
    implicits: ["+(5–7) to all Attributes"],
    explicits: [
      "White Stellar Amulets always have value as Orb of Chance targets for Astramentis (especially 30% Exceptional whites!).",
      "At item level 75–82+, also a premier crafting base for +3 Skills, Spirit, and Attributes."
    ],
    note: "Classic lesson: an Act 2 ilvl 25 drop and a Map ilvl 82 drop look identical until you hold Alt!"
  },
  "solar-amulet": {
    name: "Solar Amulet",
    subtitle: "Top Spirit Amulet Base",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Pairs With: T1 Countess' +47–50 Spirit Prefix (60–65 Total Spirit!)"],
    implicits: ["+(10–15) to Spirit"],
    explicits: [
      "Fixes Spirit shortages for Minion, Herald, Archmage, and Meta-Gem builds in one slot.",
      "Can also roll +3 Skills (ilvl 75+ Suffix), Global % Defences, and hold a free Liquid Emotion Anoint."
    ]
  },
  "enriched-amulets": {
    name: "Enriched Crimson & Enriched Bloodstone Amulets",
    subtitle: "Bloodbound Rogues Exclusive Amulets",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Source: Bloodbound Rogues Hunting Grounds (Patch 1.0.1)"],
    implicits: [
      "Enriched Crimson Amulet: (1.5–3)% Life Regenerated per second",
      "Enriched Bloodstone Amulet: (5–7)% increased Maximum Life"
    ],
    explicits: [
      "Chase Patch 1.0.1 amulet bases with rare % Life Regen or % Maximum Life built right in."
    ]
  },
  "belt-charm-slots": {
    name: "Belt Charm Slot Implicit",
    subtitle: "+1–2 Implicit Charm Slots · Max 6 Equipped Charms",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Breakpoint: ilvl 30+", "Belt Implicit: Has (1–2) Charm Slots (Divine can reroll)", "Belts have 0% Quality (No Catalysts)"],
    implicits: ["Has (1–2) Charm Slots"],
    explicits: [
      "Belts roll +1–2 Charm Slots above the line. You can wear up to 6 total Charms across all sources!",
      "Reach 3–6 Charms via a 2-slot Belt, Act 2 Ancient Vows, Hunter's Talisman, Rune of Liberation, Idol of Maxarius, or Bloodforged suffixes."
    ],
    warnings: [
      "Heavy Belt grants (20–30)% Stun Threshold and Chances into Headhunter. Utility and Fine Belts cannot Chance into Ingenuity or Darkness Enthroned!"
    ]
  },

  /* ==================== 3. AFFIX MECHANICS & SKILL LEVELS (8) ==================== */
  "local-vs-global": {
    name: "Local vs. Global Modifiers ('Blue Numbers')",
    subtitle: "Why Local Stats Act Like Big Multipliers",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Visual Cue: Blue top stats on your item card"],
    explicits: [
      "LOCAL stats raise the blue top weapon or armour numbers. Quality and your whole passive tree then multiply off that bigger base.",
      "GLOBAL stats (% Elemental Damage with Attacks, ring/glove flat damage, conditional stats) add into your shared character pool."
    ],
    warnings: [
      "#1 Weapon Trap: '% increased Elemental Damage with Attacks' on a weapon is GLOBAL. It is a bonus, never a stand-in for local flat damage!"
    ]
  },
  "local-crit-100": {
    name: "Local % Increased Critical Hit Chance",
    subtitle: "Martial Weapon Suffix — T1 57–66% at ilvl 73",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Slot: Martial Weapon Suffix", "T1 Roll: (57–66)% increased Local Crit (ilvl 73)"],
    explicits: [
      "Multiplies your weapon's base crit chance directly before global crit applies!",
      "Example: 60% local crit turns a 5% Sword into 8.0% base crit, or a 10% Dagger into 16.0% base crit."
    ],
    note: "Check weapon-specific crit pools on poe2db.tw."
  },
  "caster-prefix-rework": {
    name: "Caster Weapon Prefix Rules (+Skills & % More Spell)",
    subtitle: "+Spell Skills in Prefix + '% more Spell Damage'",
    category: "gem",
    patch: "Patch 1.0.1",
    props: ["Wands: +3 All Spell (P) & 52–57% more Spell (P)", "Staves: +4 All Spell (P) & 88–99% more Spell (P)", "Focuses: +1 All Spell (P) & 20–21% more Spell (P)"],
    explicits: [
      "On Wands, Staves, Focuses, and Sceptres (+4 Minion), +Skill Levels roll as PREFIXES!",
      "Weapon spell damage prefixes roll '% more Spell Damage' — multiplying your total spell damage instead of just adding to it."
    ],
    note: "Amulets (+3), Helms (+2 Minion), Gloves (+2 Melee), Quivers (+2 Proj), Bows/Spears (+4), and 2H Melee/Traps (+5) roll +Skills as SUFFIXES!"
  },
  "double-rarity": {
    name: "Double Item Rarity (Prefix + Suffix Stacking)",
    subtitle: "Special PoE2 Rule — Rings, Amulets & Helmets",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Prefix: Pirate's / Hoarder's", "Suffix: of Plunder → of Windfall"],
    explicits: [
      "'% increased Rarity of Items found' can roll as BOTH a Prefix and a Suffix on Rings, Amulets, and Helmets.",
      "Stacking both lets one Helmet or Gold Ring hit 40%+ Item Rarity!"
    ],
    warnings: [
      "Item Rarity has NO Catalyst tag. Catalysts can never scale Item Rarity."
    ]
  },
  "ring-cast-speed": {
    name: "Ring Speed Quirk (Cast Speed Only!)",
    subtitle: "Rare Rings Roll Cast Speed, Not Generic Attack Speed",
    category: "magic",
    patch: "Patch 1.0.1",
    props: ["Ring Suffix: up to ~21–24% Cast Speed", "Attack Speed Slots: Weapons, Gloves, Quivers"],
    explicits: [
      "Rare Rings can roll high Cast Speed as a Suffix, but never roll generic Attack Speed.",
      "Attack builds chase 2–3 Flat Attack Damage Prefixes plus Resists, Stats, or Life on Rings (especially Breach Rings)."
    ]
  },
  "surpassing-proj": {
    name: "Surpassing Additional Projectile (Bows)",
    subtitle: "Endgame Bow Multiplier — Gemini + ilvl 82 Suffix",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Gemini Bow Implicit: +50% Surpassing chance", "Bow Suffix: of the Multitude (ilvl 82)", "Also rolls on Quivers"],
    explicits: [
      "Gives a Surpassing chance to fire extra arrows. Above 100%, you always get +1 arrow plus a shot at +2!"
    ]
  },
  "time-lost-jewel": {
    name: "Jewels & Time-Lost Jewels (Max 4 Mods!)",
    subtitle: "Passive Tree Sockets — 2P + 2S Cap & Refined Catalysts",
    category: "magic",
    patch: "Patch 1.0.1",
    props: ["Rare Cap: 4 Mods (2P + 2S) — NEVER 6!", "Bases: Ruby (STR), Emerald (DEX), Sapphire (INT), Time-Lost"],
    explicits: [
      "Time-Lost Jewels boost allocated Small Passives and Notables inside their tree radius.",
      "Golden Rule: match 3–4 stats to ONE build AND ONE Refined Catalyst tag (20% cap)."
    ],
    note: "Recycle mismatched 4-stat junk jewels 3-to-1 at the Forgemaster's Bench!"
  },
  "modifier-tags": {
    name: "Modifier Tags (Grey Alt-Tooltip Keywords)",
    subtitle: "How Catalysts, Essences & Omens Read Your Gear",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Examples: Physical, Fire, Cold, Lightning, Chaos, Attack, Caster, Life, Mana, Defences, Speed, Attribute, Minion"],
    explicits: [
      "Hold Alt to read the grey tags beside each stat's tier header.",
      "Catalysts, Refined Catalysts, and Omen of Catalysing Exaltation only boost stats carrying their matching tag."
    ]
  },

  /* ==================== 4. CRAFTING CURRENCIES & GREATER/PERFECT ORBS (16) ==================== */
  "orb-of-transmutation": {
    name: "Orb of Transmutation",
    subtitle: "Starter Orb — White → 1-Mod Magic",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Standard: Min Lvl 1", "Greater: Min Lvl 44", "Perfect: Min Lvl 70"],
    explicits: [
      "Turns a White item into a Blue (Magic) item with 1 random stat.",
      "Use Greater or Perfect copies on item level 81–82+ white bases to skip weak filler rolls on step 1!"
    ],
    note: "Test fresh white drops cheaply and walk away fast if early rolls miss."
  },
  "orb-of-augmentation": {
    name: "Orb of Augmentation",
    subtitle: "Starter Orb — 1-Mod Magic → 2-Mod Magic",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Standard: Min Lvl 1", "Greater: Min Lvl 44", "Perfect: Min Lvl 70"],
    explicits: [
      "Adds a 2nd stat into the open Prefix or Suffix slot on a 1-stat Magic item.",
      "Always Augment a strong 1-stat Magic item BEFORE using a Lesser, Normal, or Greater Essence!"
    ]
  },
  "regal-orb": {
    name: "Regal Orb",
    subtitle: "Starter Orb — Magic → 3-Mod Rare",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Standard: Min Lvl 1", "Greater: Min Lvl 35", "Perfect: Min Lvl 50", "10 Regal Shards = 1 Orb"],
    explicits: [
      "Upgrades a Magic item to Rare, keeping its stats and adding 1 random stat.",
      "Only Regal a Magic base that already holds 1–2 strong matching stats — or use an Essence for a sure 3rd stat!"
    ]
  },
  "exalted-orb": {
    name: "Exalted Orb",
    subtitle: "Core Upgrade Orb — Adds 1 Stat to a Rare",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Standard: Min Lvl 1", "Greater: Min Lvl 35", "Perfect: Min Lvl 50"],
    explicits: [
      "Adds 1 random stat to a Rare item with an open slot (up to 6 on gear, 4 on jewels).",
      "Pairs with Sinistral or Dextral Exaltation (force P/S), Greater Exaltation (+2 stats), or Catalysing Exaltation."
    ],
    note: "Follow the 3-Good-Mod Rule. Don't burn Exalts on weak Rares — check '/' The Market first!"
  },
  "orb-of-alchemy": {
    name: "Orb of Alchemy",
    subtitle: "Rare Shortcut — White OR Magic → 4-Mod Rare",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Targets: Normal (White) OR Magic (Blue)", "No Greater/Perfect Alchemy Exists"],
    explicits: [
      "Turns a White or Magic item straight into a fresh 4-stat Rare.",
      "On Magic gear, it drops old stats and rolls 4 fresh ones. Great for quick Waystones or strong blank bases!"
    ]
  },
  "greater-perfect-orbs": {
    name: "Greater & Perfect Currency Orbs",
    subtitle: "Minimum Stat Level Floors (Preserves Each Family's T1)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Transmute & Augment: Greater = Lvl 44 | Perfect = Lvl 70", "Regal, Exalt & Chaos: Greater = Lvl 35 | Perfect = Lvl 50"],
    explicits: [
      "Prunes weaker lower tiers inside each stat family below the orb's level floor, blocking weak Act 1 rolls on endgame bases.",
      "Never deletes an entire stat family! Even if all tiers of a family sit below the floor (e.g. Light Radius or a Lvl 41 T1 unlock), at least its highest available tier (T1) stays in the pool."
    ],
    warnings: [
      "Item level is still the ceiling! A Perfect Orb on an ilvl 40 item cannot roll above level 40. Sell Perfect Orbs early on Ange!"
    ]
  },
  "poe2-chaos-orb": {
    name: "Chaos Orb (PoE2 Surgical Swap)",
    subtitle: "Removes 1 Stat & Adds 1 Stat — Never Wipes!",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Standard: Lvl 1+ | Greater: Lvl 35+ | Perfect: Lvl 50+", "Respects Golden Fractured Stats"],
    explicits: [
      "Never wipes a whole Rare item! It removes 1 random unlocked stat and adds 1 random stat.",
      "Pairs with Omen of Whittling (cuts lowest-level stat) or Sinistral/Dextral Erasure (cuts Prefix or Suffix only)."
    ]
  },
  "orb-of-annulment": {
    name: "Orb of Annulment",
    subtitle: "Targeted Removal — Cuts 1 Random Stat",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Respects Golden Fractured Stats", "Pairs With: Sinistral/Dextral Annulment & Omen of Light"],
    explicits: [
      "Removes 1 random unlocked stat from a Magic or Rare item to free up an open crafting slot.",
      "With Omen of Light active, cuts ONLY the Desecrated stat for a clean Well of Souls retry!"
    ]
  },
  "divine-orb": {
    name: "Divine Orb",
    subtitle: "Rerolls Numbers Inside Current Tiers",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Never Changes Tiers or Fractured Numbers", "Pairs With: Omen of the Blessed / Sanctification"],
    explicits: [
      "Rerolls numbers inside each stat's current tier range. Also rerolls ilvl 30+ Belt Charm Slots between 1 and 2.",
      "Always Divine BEFORE Fracturing! Pairs with Omen of the Blessed (implicits only) or Omen of Sanctification (0.78×–1.22× lock)."
    ]
  },
  "orb-of-chance": {
    name: "Orb of Chance",
    subtitle: "White Base → World-Drop Chase Unique Gamble",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["10 Chance Shards = 1 Orb (Disenchant junk Uniques!)", "Target: White Bases ONLY"],
    explicits: [
      "Tries to turn a white base into a world-drop Unique — or destroys it! Top targets: Stellar Amulet (Astramentis), Heavy Belt (Headhunter), Gold Amulet (Eye of Chayula).",
      "Chancing an Exceptional white base keeps its extra quality or socket if it hits Unique!"
    ],
    warnings: [
      "Cannot make boss-only or Abyss Uniques like Ingenuity or Darkness Enthroned!"
    ]
  },
  "fracturing-orb": {
    name: "Fracturing Orb",
    subtitle: "Locks 1 Random Ordinary Stat in Gold",
    category: "fractured",
    patch: "Patch 1.0.1",
    props: ["Minimum Needed: 4+ Ordinary Fracturable Stats", "Source: Corrupted/Cleansed Endgame"],
    fractured: "Locks 1 random ordinary stat for good (25% shot on a 4-stat Rare)",
    explicits: [
      "Once locked in gold, no Chaos, Annul, Essence, or Divine Orb can ever touch that stat."
    ],
    warnings: [
      "Desecrated stats cannot be locked and do not count toward the 4-stat minimum!"
    ]
  },
  "artificers-orb": {
    name: "Artificer's Orb & Shards",
    subtitle: "Adds Rune / Augment Sockets to Gear",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["10 Artificer's Shards = 1 Orb", "Source: Salvage Bench (1 Shard per socket)"],
    explicits: [
      "Adds a Rune socket up to normal limits (1 on 1H, helm, gloves, boots; 2 on 2H and body armour).",
      "Socket cheap Runes or Soul Cores to cap resists or boost local damage while leveling."
    ],
    note: "Placing a new Rune destroys the old Rune — even on Corrupted gear!"
  },
  "orb-of-extraction": {
    name: "Orb of Extraction",
    subtitle: "Saves Valuable Non-Socket-Bound Augments",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Trade-Off: Destroys Gear to Save Runes/Idols"],
    explicits: [
      "Destroys the gear piece so you get its socketed Runes, Soul Cores, or Azmeri Idols back intact."
    ],
    warnings: [
      "Cannot save Socket-Bound augments like Aldur's Legacy runes. Overwriting a Rune directly destroys the old Rune instead."
    ]
  },
  "vaal-orb": {
    name: "Vaal Orb (Final Corruption Gamble)",
    subtitle: "Final Lock Finisher — Stamps 'Corrupted'",
    category: "corrupted",
    patch: "Patch 1.0.1",
    props: ["Always Step 4 (Final Lock Step!)"],
    corrupted: "Corrupted — Blocks Normal Crafting for Good",
    explicits: [
      "Rolls a wild final gamble: +1 Rune socket (martial/armour), quality shift ±10% up to 23% (casters/flasks/charms/gems), a Corrupted Enchant, or ruined stats."
    ],
    note: "You can still swap non-limited Runes, Salvage Corrupted gear, or try an Architect's Orb."
  },
  "architects-orb": {
    name: "Architect's Orb",
    subtitle: "Atziri's Temple — Double-Corrupt Corrupted Gear",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Target: Already-Corrupted Gear or Jewels", "Odds: 50% Destroy / 50% Add 2nd Corrupted Enchant"],
    corrupted: "High-Risk 50/50 Final Gamble",
    explicits: [
      "Works even on gear that turned Corrupted from a failed Vaal Infuser click."
    ]
  },
  "hinekoras-lock": {
    name: "Hinekora's Lock",
    subtitle: "Mirror-Tier Preview Orb — Beginners: SELL IT!",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Effect: Previews Exact Result of Next Orb Click"],
    explicits: [
      "Lets mirror crafters peek at the exact outcome of their next Vaal Orb, Vaal Infuser, Fracturing Orb, or Sanctify before clicking."
    ],
    warnings: [
      "If one drops for you, DO NOT click it on normal gear! Sell it on Ange's Exchange to fund your whole build."
    ]
  },

  /* ==================== 5. ESSENCES, ALLOYS, BONES, CATALYSTS & QUALITY (11) ==================== */
  "essences-rework": {
    name: "Essences (Magic → Rare ONLY!)",
    subtitle: "Guaranteed Stats & 1-Crafted-Modifier Cap",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Lesser / Normal / Greater: Magic → Rare ONLY", "Perfect / Corrupted: Swap 1 Stat on Rare", "Cap: 1 Crafted Mod per Item"],
    explicits: [
      "Lesser, Normal, and Greater Essences work on Magic gear ONLY — turning Magic into Rare with one guaranteed stat.",
      "Perfect and Corrupted Essences (Hysteria, Horror [60% Augment effect], Delirium, Insanity, Abyss, Breach) swap 1 Rare stat for an elite Crafted Mod."
    ],
    warnings: [
      "1-Crafted-Modifier Cap: Essences and Alloys share ONE Crafted slot per item (separate from your 1 Desecrated slot)."
    ],
    note: "Always Augment a 1-stat Magic base to 2 good stats BEFORE using a Lesser, Normal, or Greater Essence!"
  },
  "essence-of-the-breach": {
    name: "Essence of the Breach",
    subtitle: "Corrupted Essence — Fractured +20% Max Quality on Rare Jewellery",
    category: "fractured",
    patch: "Patch 1.0.1",
    props: ["Target: Rare Rings & Amulets ONLY (Not Uniques)", "Req. Level: 57"],
    fractured: "Jewellery: +20% to Maximum Quality (Fractured)",
    explicits: [
      "Swaps 1 Rare stat on a Ring or Amulet for Fractured +20% Max Quality. Unlocks 40% quality and pushes +3 Skill amulets to +4 at 34%+!"
    ]
  },
  "sanguar-essences": {
    name: "Bloodbound Essence & Essence of the Sanguar",
    subtitle: "Conquerors Corrupted Essences (Patch 1.0.1)",
    category: "corrupted",
    patch: "Conquerors 1.0.1",
    props: ["Target: Rare Weapons (Swaps 1 Random Stat)", "Shares 1-Crafted-Modifier Cap"],
    explicits: [
      "Bloodbound Essence (Rare Martial Weapon Suffix): Critical Hits inflict Corrupted Blood.",
      "Essence of the Sanguar (Rare Wand / Staff Suffix): Empowered Spells inflict Corrupted Blood."
    ],
    note: "Pairs with Omen of Dextral Crystallisation to target Suffixes safely."
  },
  "alloys-crafted-cap": {
    name: "Alloys & The 1-Crafted-Modifier Cap",
    subtitle: "Rare Stat-Swapping Currencies",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Examples: Runic, Adaptive, & Celestial Alloys", "Target: Rare Items (Swaps 1 Random Stat)"],
    explicits: [
      "Work like Perfect Essences on Rare gear, swapping 1 random stat for a special Crafted Modifier.",
      "Omen of Sinistral or Dextral Crystallisation works with both Alloys and Perfect/Corrupted Essences!"
    ],
    warnings: [
      "Shares the strict 1-Crafted-Modifier cap with Essences. You cannot hold both an Essence and an Alloy Crafted stat at once."
    ]
  },
  "abyssal-bones": {
    name: "Abyssal Bones (Desecration Crafting)",
    subtitle: "Gnawed (≤64) · Preserved (Uncapped) · Ancient (Endgame)",
    category: "sanctified",
    patch: "Patch 1.0.1",
    props: ["Jawbone: Weapons/Quivers | Rib: Armour | Collarbone: Jewellery | Cranium: Jewels"],
    explicits: [
      "Click slot-matched Bones on a Rare item with an open slot to infuse 1 hidden Lich stat.",
      "Gnawed works up to ilvl 64. Preserved has no cap. Ancient drops from Vessel of Kulemak and guarantees high roll levels."
    ]
  },
  "well-of-souls": {
    name: "Well of Souls (Act 2 Reveal)",
    subtitle: "Mastodon Badlands → Lightless Passage",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Choice: Pick 1 of 3 Revealed Lich Stats", "Lich Pools: Amanamu, Kurgal, Ulaman"],
    explicits: [
      "Reveals hidden Abyssal stats, like 'of Kurgal' +(3–5)% Skill Quality on Amulets.",
      "Use Omen of Abyssal Echoes to reroll choices once, or Omen of Light so Annul removes ONLY the Desecrated stat."
    ]
  },
  "catalysts-13": {
    name: "Standard Catalysts (13 Families — Genesis Tree)",
    subtitle: "Rings & Amulets ONLY — NOT Belts!",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Cap: 20% Std / 40% Breach / 45% Refined Breach", "Farm: Genesis Tree Only"],
    explicits: [
      "13 tag-matched families (including Necrotic for Minions) boost matching stats by +1% per 1% Q (always rounded down!).",
      "Key Breakpoint: 34%+ Sibilant (Caster) or Necrotic (Minion) Catalyst turns +3 Skill Amulets into +4!"
    ],
    warnings: [
      "Belts CANNOT take Catalysts! Using a new Catalyst type wipes and resets old Catalyst quality."
    ]
  },
  "refined-catalysts": {
    name: "Refined Catalysts (All 13 Jewel Families)",
    subtitle: "Regular & Time-Lost Jewels — Up to 20% Quality",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Targets: Regular & Time-Lost Jewels", "Farm: Genesis Tree Only"],
    explicits: [
      "Boosts every stat sharing 1 matching tag on a Jewel up to 20%. Huge on single-tag 3–4 stat jewels!",
      "Scales both direct jewel stats and allocated passive nodes inside a Time-Lost Jewel radius."
    ]
  },
  "liquid-emotions": {
    name: "Liquid Emotions",
    subtitle: "Amulet Anointing & Basic Jewel Crafting",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Amulets: 3 Emotions → Free Notable Passive", "Jewels: 1 Emotion → Guaranteed Stat"],
    explicits: [
      "Adds a free Notable Passive above the line on an Amulet. Uses 0 Prefix or Suffix slots and can be replaced later.",
      "Single Liquid Emotions craft guaranteed stats onto Basic Jewels."
    ],
    note: "Delirium maps use Precursor Tablets. Save Liquid Emotions for Amulet Anoints and Basic Jewels!"
  },
  "quality-currencies": {
    name: "Standard Quality Currencies (Know Your Targets!)",
    subtitle: "Whetstone · Scrap · Etcher · Bauble (20% Cap)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Whetstone: Martial + Talismans (+1% MORE Phys)", "Scrap: Armour + Shields + Focuses (+1% MORE Def/Ward)", "Etcher: Wands/Staves/Sceptres (Skill Q only)", "Bauble: Life/Mana Flasks ONLY (+1% MORE Healing)"],
    explicits: [
      "Weapon Phys, Armour/Focus Defences, and Flask Healing quality multiply the whole stat total in PoE2!"
    ],
    warnings: [
      "Watch these traps: Focuses take Scrap (not Etcher); Talismans take Whetstone; Charms reject Baubles; Sceptre quality never scales Spirit!"
    ]
  },
  "vaal-infusers": {
    name: "The 4 Vaal Infusers (Atziri's Temple)",
    subtitle: "Bonus Quality Push (+10% Past Max Cap)",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["4 Types: Blacksmith's, Armourer's, Arcanist's, Catalysing", "Needs: Item Already at Max Quality"],
    corrupted: "Rising Corruption Risk Past 20% (Never Ruins Stats)",
    explicits: [
      "Pushes quality +10% past cap (20% → 30%, or 40%-max 1H Maces → 50% matching the 50% item quality cap).",
      "A failed click only stamps Corrupted without changing stats. Always Infuse cheap bases BEFORE big crafts!"
    ]
  },

  /* ==================== 6. BENCHES, NPCS, TRADE & FILTER TOOLS (10) ==================== */
  "salvage-bench": {
    name: "Salvage Bench (Act 1: Renly)",
    subtitle: "Recycle Quality & Socket Gear — Even Corrupted!",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Unlock: Act 1 'Finding the Forge'", "Quality Yield: floor(Q/5) + extra chance", "Socket Yield: 1 Artificer's Shard / socket"],
    explicits: [
      "Breaks down Normal, Magic, Rare, and CORRUPTED gear with Quality or Sockets, plus quality Flasks, Charms, and Catalyzed Jewellery.",
      "Search town vendors for 'quality' after each level-up, buy cheap gear with Gold, and Salvage it for orbs!"
    ],
    warnings: [
      "Rejects Gems and destroys items plus Runes with NO buyback. Never Salvage a junk Unique — Disenchant it!"
    ]
  },
  "disenchanting": {
    name: "Disenchanting (Town Caster NPCs)",
    subtitle: "Una · Zarka · Servi — Turn Junk Uniques into Chance Shards!",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Magic → 1 Transmute Shard", "Rare → 1–2 Regal Shards (2 if 6 mods)", "Unique → 1–2 Chance Shards (2 if 6+ mods)", "10 Shards = 1 Full Orb"],
    explicits: [
      "Always Disenchant junk Uniques to build Chance Shards for Orb of Chance gambles on white Stellar Amulets and Heavy Belts."
    ],
    warnings: [
      "White items cannot be disenchanted. Only Disenchant Magic or Rare junk when you want shards more than Gold."
    ]
  },
  "forgemasters-bench": {
    name: "Forgemaster's Bench (3-to-1 Station)",
    subtitle: "Act 3 'Treasures of Utzaal'",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Input: 3 Identical Uncorrupted Same-Base & Rarity Items", "Waystones: 3 Same-Tier → +1 Tier Waystone"],
    explicits: [
      "Combines 3 matching items (Rings, Amulets, Rares, Jewels, Flasks, Charms) into 1 fresh roll, or upgrades 3 Waystones, Runes, Essences, Catalysts, or Emotions."
    ],
    warnings: [
      "Gear output takes the LOWEST item level of the 3 inputs! Mixing one ilvl 28 ring with two ilvl 82 rings drops the result to ilvl 28!"
    ],
    note: "Separate from Act 1's Varric's Reforging Bench!"
  },
  "varrics-reforging-bench": {
    name: "Varric's Reforging Bench (Conquerors)",
    subtitle: "Single-Item Fractured Reforging — Act 1 'Forged in Blood'",
    category: "fractured",
    patch: "Conquerors 1.0.1",
    props: ["One-Shot Rule: Once per Item (Cannot Already Be Fractured)", "Separate From 3-to-1 Forgemaster's Bench!"],
    fractured: "Marked bad stats turn into random permanently Fractured stats",
    explicits: [
      "Use Forgemarks, Sanguar upgraders (ilvl 35 or less), or endgame Bloodvials (ilvl 65+ Suffix Bloodforged stats) to mark lines, then Reforge once."
    ],
    note: "Place EVERY mark before hitting Reforge. You can only use Varric's bench once per item."
  },
  "forgemarks-bloodvials": {
    name: "Forgemarks, Sanguar Materials & Bloodvials",
    subtitle: "Conquerors Reforging Currencies",
    category: "fractured",
    patch: "Conquerors 1.0.1",
    props: ["Reroll Marks: Crimson/Sovereign Iron, Scarlet Hide, Vermilion Gold", "Upgrade Marks (≤ilvl 35): Sanguar Resin / Thread / Oil", "Endgame (ilvl 65+): Bloodvials (Suffix-Only)"],
    explicits: [
      "Sanguar Resin (Weapons/Quivers), Thread (Armour/Belts), and Oil (Rings/Amulets) raise a stat tier by +1 on ilvl 35 or lower gear before locking it.",
      "Bloodvials mark a Suffix to roll exclusive Bloodforged stats, like extra Charm slots on belts or unique granted skills."
    ]
  },
  "verisium-anvil": {
    name: "Verisium Anvil (NPC Farrow)",
    subtitle: "Expedition Runeforging — Always Do Step 1 FIRST!",
    category: "warning",
    patch: "Patch 1.0.1",
    props: ["Quest: Farrow's 'The Runeseeker'", "Blocks: Corrupted, Mirrored, or Sanctified Gear"],
    explicits: [
      "Spends Verisium to add Runic Ward onto armour, shields, or focuses, or upgrade low-level Uniques to stronger bases."
    ],
    warnings: [
      "Wipes existing Quality and Catalysts! Always Runeforge FIRST, and check the preview window on skill-granting Uniques."
    ]
  },
  "ange-merchant-tab": {
    name: "Ange — Merchant's Tabs & Currency Exchange",
    subtitle: "Act 4 / Hideout — Offline Trade & Instant Stackables",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Quick Shop Hotkey: Ctrl + Alt + Click Ange", "Seller Gold Fee: 0 Gold! (Buyer Pays Gold Fee)"],
    explicits: [
      "Merchant's Tabs let buyers purchase your priced gear, Uniques, Jewels, and Waystones even while you are offline!",
      "Currency Exchange gives instant automated trades for all stackables like Orbs, Omens, Essences, Catalysts, Bones, and Runes."
    ],
    note: "Beginner Tip: sell rare crafting drops (Perfect Orbs, Omens, Ancient Bones, Locks) on Ange to buy sure gear upgrades!"
  },
  "the-market-hotkey": {
    name: "The Market ('/' In-Game Browser)",
    subtitle: "Official Price-Checking & Instant Buying ('Secure Item')",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Hotkey: Press '/' Anywhere In-Game", "Buy Action: 'Secure Item' → Auto-Port to Seller's Ange"],
    explicits: [
      "Search matching bases and your top 2–3 stats in seconds to price-check drops before you sell, craft, or disenchant.",
      "Buying a finished mid-tier upgrade via '/' is almost always 3×–5× cheaper than crafting it yourself!"
    ]
  },
  "mass-identify": {
    name: "Free Instant Mass-Identify (Ctrl + Left-Click)",
    subtitle: "The Hooded One (Acts) · Doryani (Endgame/Hideout)",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Hotkey: Ctrl + Left-Click NPC", "Cost: 0 Gold / 0 Scrolls of Wisdom"],
    explicits: [
      "Identifies every unidentified item in your bag in one instant click for FREE. Stop burning Scrolls in town!"
    ]
  },
  "filterblade-neversink": {
    name: "FilterBlade.xyz & NeverSink#3349",
    subtitle: "Cloud-Synced PoE2 Loot Filters — PC, PS5 & Xbox!",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Enable In-Game: Options → Game → Guidance → Item Filter", "Progression: Regular/Semi-Strict → Strict → Very/Uber Strict"],
    explicits: [
      "Handles 80% of drop sorting by coloring Tier 2–5 drops, Exceptional whites, endgame bases, Salvage gear, and big orbs.",
      "Follow NeverSink#3349 on pathofexile.com or sync via FilterBlade.xyz for auto Patch 1.0.1 updates on PC and Consoles."
    ]
  },

  /* ==================== 7. KEY ACTIVE OMENS (6) ==================== */
  "omen-of-whittling": {
    name: "Omen of Whittling",
    subtitle: "Active Ritual Omen — Cuts Lowest-Level Stat",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Activate: Right-click in bag (red border)", "Pairs With: Next Chaos Orb"],
    explicits: [
      "Makes your next Chaos Orb remove the lowest-level-requirement unlocked stat before adding a new random stat."
    ],
    note: "High-value Ritual drop! Newer players should sell it on Ange's Currency Exchange."
  },
  "omen-sinistral-dextral": {
    name: "Sinistral vs. Dextral Omens (Prefix vs. Suffix)",
    subtitle: "Active Ritual Omens — Erasure · Annul · Exalt · Necromancy",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Memory Trick: SINISTRAL = Left = PREFIXES | DEXTRAL = Right = SUFFIXES"],
    explicits: [
      "Locks your next Chaos (Erasure), Annul, Exalt, Desecration (Necromancy), or Essence/Alloy (Crystallisation) to Prefixes or Suffixes only."
    ]
  },
  "omen-catalysing-exaltation": {
    name: "Omen of Catalysing Exaltation",
    subtitle: "Active Ritual Omen — Tag-Weighted Ring/Amulet Exalt",
    category: "warning",
    patch: "Active 1.0.1",
    props: ["Pairs With: Next Exalted Orb on Catalyzed Ring or Amulet"],
    explicits: [
      "Uses up ALL Catalyst quality on a Ring or Amulet to heavily favor stats matching that Catalyst's tag on your next Exalt."
    ],
    warnings: [
      "Re-apply Catalysts afterward once your stats are done!"
    ]
  },
  "omen-crystallisation": {
    name: "Omen of Sinistral / Dextral Crystallisation",
    subtitle: "Active Ritual Omen — Safe Essence & Alloy Swaps",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Pairs With: Perfect Essence, Corrupted Essence, OR Alloy"],
    explicits: [
      "Makes your next Perfect Essence, Corrupted Essence, or Alloy remove a Prefix (Sinistral) or Suffix (Dextral) only."
    ]
  },
  "omen-abyss-suite": {
    name: "Abyssal Omen Suite (Echoes · Light · Lich Omens)",
    subtitle: "Active Abyss Omens — Well of Souls Control",
    category: "sanctified",
    patch: "Active 1.0.1",
    props: ["Echoes: Reroll 3 choices once", "Light: Annul cuts ONLY Desecrated stat", "Liege / Blackblooded / Sovereign: Force Amanamu / Kurgal / Ulaman (ilvl 65+)"],
    explicits: [
      "Makes Abyssal crafting super safe! Omen of Light wipes a missed reveal cleanly without touching your other 5 stats."
    ]
  },
  "omen-of-sanctification": {
    name: "Omen of Sanctification",
    subtitle: "Active Ritual Omen — Final 0.78×–1.22× Lock",
    category: "sanctified",
    patch: "Active 1.0.1",
    props: ["Pairs With: Divine Orb on a Rare Item"],
    sanctified: "Scales explicit stats by 78%–122% and locks the item as Sanctified",
    warnings: [
      "Finish Quality, Catalysts, Sockets, Runes, and Amulet Anoints BEFORE you Sanctify!"
    ]
  }
};

/* Helper for generating consistent uniform calm inline tooltip HTML */
window.basesTermHtml = function (key, labelOverride) {
  const entry = window.BASES_TOOLTIPS[key];
  if (!entry) return labelOverride || key;
  const text = labelOverride || entry.name;
  return `<span class="poe-term" data-tooltip="${key}" tabindex="0" role="button">${text}</span>`;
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
    when: "Clear upgrade in Damage, Life or Energy Shield, Resistances, Move Speed, or Spirit.",
    output: "Instant power and smoother clearing.",
    watchout: `Add sockets with ${bt("artificers-orb", "Artificer's Orbs")} and slot cheap Runes to cap resists while leveling.`
  },
  {
    num: 2,
    fate: "Craft / Improve",
    badgeClass: "badge-patch",
    when: `High-level or ${bt("exceptional-items", "Exceptional")} White base, 1–2 T1 Magic base, 3+ matching Rare with an ${bt("open-affix-slot", "open slot")}, or T1 ${bt("fractured-item", "Fractured")} base.`,
    output: "Turns clean drops into endgame upgrades or big sales.",
    watchout: "Follow the 5 Stop-Loss Guardrails in Chapter 7 and walk away early if early rolls miss."
  },
  {
    num: 3,
    fate: "Price-Check & Sell",
    badgeClass: "badge-verify",
    when: `Good Uniques, 3–5 matching Rares for other builds, ${bt("exceptional-items", "Exceptional bases")}, or top Fractured bases.`,
    output: `Exalts or Divines via ${bt("ange-merchant-tab", "Merchant's Tabs")} (offline trade via Ange).`,
    watchout: `Press ${bt("the-market-hotkey", "'/'")} in-game to price-check. Sellers pay <strong>0 Gold</strong>; buyers pay the fee.`
  },
  {
    num: 4,
    fate: bt("salvage-bench", "Salvage Bench"),
    badgeClass: "badge-yes",
    when: `Any gear with <strong>Quality</strong> or <strong>Sockets</strong> (even ${bt("corrupted-tag", "Corrupted")}), quality Flasks or Charms, and Catalyzed Jewellery.`,
    output: `<span class="mono">floor(Q/5)</span> + extra chance for ${bt("quality-currencies", "Quality Orbs")}; Catalysts; <strong>1 Artificer's Shard/socket</strong>.`,
    watchout: `<strong>Rejects Gems.</strong> Destroys items and Runes with <strong>no buyback</strong>. Never Salvage a junk Unique!`
  },
  {
    num: 5,
    fate: bt("disenchanting", "Disenchant"),
    badgeClass: "badge-warn",
    when: "Junk <strong>Uniques</strong>, or plain Magic and Rare drops when you want shards over Gold.",
    output: "Magic → 1 Transmute Shard; Rare → 1–2 Regal Shards; <strong>Unique → 1–2 Chance Shards</strong> (10 = 1 Orb).",
    watchout: `White items cannot be disenchanted. Always Disenchant junk Uniques for ${bt("orb-of-chance", "Chance Shards")}!`
  },
  {
    num: 6,
    fate: bt("forgemasters-bench", "Forgemaster's Bench (3-to-1)"),
    badgeClass: "badge-patch",
    when: "3 identical uncorrupted items (same base &amp; rarity), 3 same-tier Waystones, or 3 Runes, Essences, Catalysts, or Emotions.",
    output: "1 fresh item roll; 3 same-tier Waystones → <strong>+1 tier Waystone</strong>.",
    watchout: `Output gear takes the <strong>LOWEST item level</strong> of the 3 inputs. Never mix low drops with ilvl 82!`
  },
  {
    num: 7,
    fate: "Vendor for Gold / Leave",
    badgeClass: "badge-low",
    when: "Plain junk with no quality, no sockets, weak stats, and full shard stacks.",
    output: "<strong>Gold</strong> <em>(town vendors never give quality orbs)</em>.",
    watchout: "Gold pays trade buyer fees, Exchange taxes, respecs, and vendor 'quality' gear to Salvage."
  }
];

/* ==========================================================================
   Section 2: Premier Endgame Bases & 3 Red-Flag Lock Tags
   ========================================================================== */
window.PREMIER_BASES_DATA = [
  {
    slot: "Bows",
    premier: `${bt("gemini-bow")} <em>(Lv 78, +50% extra arrow)</em> · ${bt("warmonger-bow")} <em>(Lv 77, 56–84 Phys)</em>`,
    why: "Extra arrow implicit or highest raw Physical base for huge local % Phys and Whetstone scaling.",
    trap: `Early Act 1–3 bows; ${bt("cultist-bow", "Cultist Bow")} (pure Chaos — Whetstones add <strong>0%</strong> without flat Phys!).`
  },
  {
    slot: "Martial & Traps",
    premier: `Top <strong>1H/2H Swords</strong> <em>(off-hand Parry)</em> · High-crit <strong>Daggers</strong> · ${bt("mechanised-trap", "Mechanised Trap")} · ${bt("druid-talisman", "2H Druid Talismans")}`,
    why: "Fast attack speed, high base crit, Parry utility, or top Trap and Shapeshift scaling.",
    trap: `Act 1–3 bases; ${bt("crackling-quarterstaff", "Crackling Quarterstaff")} (0 base Phys); using Whetstones on ${bt("druid-talisman", "Talismans")} for skills.`
  },
  {
    slot: "Caster Weapons",
    premier: `${bt("caster-inherent-skill", "Duelling / Siphoning / Attuned Wands")} · <strong>Gelid / Voltaic / Ashen Staves</strong> · <strong>Rattling / Stoic / Omen / Shrine Sceptres</strong>`,
    why: "Base sets your <strong>Built-In Skill</strong> (cannot level with Uncut Gems — aim for Lv 19–20 drops!).",
    trap: "Low-level bases stuck with weak built-in skills; using Etchers expecting Sceptre Spirit to rise."
  },
  {
    slot: "Body Armours",
    premier: `${bt("vile-robe", "Vile Robe")} <em>(171 Energy Shield)</em> · <strong>Sacramental Robe</strong> · <strong>Slipstrike Vest</strong> <em>(519 Evasion)</em> · <strong>Soldier / Ornate / Utzaal Cuirass</strong> <em>(496 Armour)</em> · ${bt("falconers-jacket")} <em>(+5% Move Speed!)</em>`,
    why: "Huge base defences boosted by Armourer's Scrap, top implicits, and flat Spirit (+50–60+ Prefix).",
    trap: "Mid-act chests (Vaal Cuirass has ~40% less Armour). Watch speed penalties: <strong>−3%</strong> Evasion/Shield, <strong>−5%</strong> heavy Armour."
  },
  {
    slot: "Off-Hands",
    premier: `${bt("tasalian-focus", "Tasalian Focus")} <em>(Lv 80, 91 ES)</em> · <strong>Primed / Visceral Quivers</strong> · ${bt("targe-shield", "Tower / Crest / Golden Targe / Bucklers")}`,
    why: "High Energy Shield or Block, active Parry on Targes and Bucklers, or Attack Speed and Crit Quivers.",
    trap: "Using Etchers on Focuses (use <strong>Armourer's Scrap</strong>!) or trying to put Quality on Quivers (0% cap)."
  },
  {
    slot: "Rings",
    premier: `${bt("breach-ring")} <em>(40% Q)</em> · ${bt("refined-breach-ring")} <em>(45% Q)</em> · <strong>Prismatic / Amethyst / Unset</strong> · ${bt("slot-shifter-rings", "Dusk / Gloam / Penumbra / Tenebrous")}`,
    why: "Rings have zero base defence. Implicits, 40–45% Catalyst caps, and shifted stat slots rule endgame.",
    trap: "Spending heavy orbs on plain Iron or weak single-resist rings instead of Breach or Prismatic bases."
  },
  {
    slot: "Amulets",
    premier: `${bt("stellar-amulet", "Stellar Amulet")} · ${bt("solar-amulet")} <em>(+10–15 Spirit)</em> · <strong>Gold Amulet</strong> · ${bt("enriched-amulets", "Enriched Crimson / Bloodstone")}`,
    why: "Fixes Spirit or Attributes, adds rare 1.0.1 % Life or Regen, or Chances into Astramentis / Eye of Chayula.",
    trap: "Low-level amulets (below item level 75 cannot roll +3 Skill Levels!)."
  },
  {
    slot: "Belts",
    premier: `${bt("belt-charm-slots", "ilvl 30+ 2-Charm Belts")}: <strong>Heavy Belt</strong> <em>(Stun; Headhunter base)</em> · <strong>Utility Belt</strong> · <strong>Fine Belt</strong>`,
    why: "Rolls max <strong>+2 Charm Slots</strong> implicit (up to 6 equipped Charms total) plus flask or stun help.",
    trap: "1-slot belts; Chancing Utility/Fine Belts for boss Uniques (Ingenuity / Darkness Enthroned); no Belt Catalysts!"
  }
];

window.LOCK_TAGS_DATA = [
  {
    tag: bt("corrupted-tag", "Corrupted (Red)"),
    how: `${bt("vaal-orb", "Vaal Orb")}, failed ${bt("vaal-infusers", "Vaal Infuser")}, ${bt("architects-orb")}, or Corrupted drop`,
    locked: "Blocks all normal crafting orbs, Essences, Quality, Catalysts, Fracturing, and Mirroring.",
    exceptions: `<strong>Still OK:</strong> Swap normal Runes · ${bt("salvage-bench", "Salvage")} quality/sockets · Disenchant · Level Skill Gems · Try ${bt("architects-orb")}.`
  },
  {
    tag: bt("mirrored-tag", "Mirrored"),
    how: "Cloned by Mirror of Kalandra or Mirror drop mechanics.",
    locked: "Frozen copy — blocks all crafting orbs, Corrupting, Sanctifying, and re-Mirroring.",
    exceptions: "Wear strictly as-is. Never craft on it. Check rune-swapping in-game before buying."
  },
  {
    tag: bt("sanctified-tag", "Sanctified"),
    how: `${bt("omen-of-sanctification")} + ${bt("divine-orb")} on a Rare item.`,
    locked: "Scales explicit stats by <strong>0.78×–1.22×</strong> (past T1 caps!) and locks crafting, Divines, Locks, and Mirroring.",
    exceptions: "Final click only! Finish Quality, Catalysts, Sockets, Runes, and Amulet Anoints FIRST."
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
    title: "Belt +2 Charm Slots Implicit",
    mod: `Has (1–2) Charm Slots implicit (reroll with ${bt("divine-orb")})`,
    why: "Belts roll +1–2 Charm Slots. Reach up to 6 equipped Charms via Ancient Vows, notables, runes, idols, or Bloodforged suffixes."
  },
  {
    ilvl: 41,
    slotGroup: "offhand",
    slotLabel: "Quivers & Gloves",
    title: "Quiver +2 Projectile & Glove +2 Melee Skills",
    mod: "Quiver: +2 Projectile Skills (of the Fletcher) · Gloves: +2 Melee Skills",
    why: "Huge early skill-level power spikes that stay strong from Act 3 all the way into Maps."
  },
  {
    ilvl: 58,
    slotGroup: "armour",
    slotLabel: "Helmets",
    title: "T1 Helmet Global Critical Hit Chance",
    mod: "of Ruin: (30–34)% increased Critical Hit Chance (Suffix)",
    why: "Helmets and Amulets are your top non-weapon slots for global Critical Hit Chance."
  },
  {
    ilvl: 70,
    slotGroup: "weapons",
    slotLabel: "Traps",
    title: "T1 Trap Limit Suffix (+1–2 Max Traps)",
    mod: "of Preparation / Scheming: +1–2 to Trap Limit",
    why: `Huge Shadow ${bt("mechanised-trap", "Trap")} damage boost on top of Patch 1.0.1's base Trap Limit of 7.`
  },
  {
    ilvl: 73,
    slotGroup: "weapons",
    slotLabel: "Martial Weapons",
    title: "T1 Local Weapon Critical Hit Chance",
    mod: `${bt("local-crit-100", "(57–66)% increased Local Critical Hit Chance")} (Suffix)`,
    why: "Early-map swords, daggers, bows, and staves can already roll top local crit!"
  },
  {
    ilvl: 75,
    slotGroup: "all-special",
    slotLabel: "All Equipment",
    title: "Exceptional Items Begin Dropping (Area Lvl 75+)",
    mod: `${bt("exceptional-items", "21%–30% Native Quality OR +1 Extra Rune Socket")}`,
    why: "First big endgame floor. Never skip white Exceptional drops in T1+ Maps!"
  },
  {
    ilvl: 75,
    slotGroup: "jewellery",
    slotLabel: "Amulets",
    title: "T1 +3 to Level of all Skills on Amulets",
    mod: "of the Sharpshooter / +3 Spell, Melee, Projectile, Minion, or Trap Skills (Suffix)",
    why: "Biggest damage jump on Amulets! Pushes to +4 at 34%+ Sibilant or Necrotic Catalyst quality."
  },
  {
    ilvl: 75,
    slotGroup: "weapons",
    slotLabel: "Weapons, Wands & Chests",
    title: "T1 Flat Phys (Flaring), Wand +4 Ele Spell & High Life/ES%",
    mod: "Flaring (T1 Flat Phys) · T2 Flat Fire/Cold · Wand +4 Ele Spell Prefix · Body Life (+200–224) & ES% (101–110%)",
    why: "Major crafting threshold across martial weapons, wands, body armours, and shields."
  },
  {
    ilvl: 77,
    slotGroup: "weapons",
    slotLabel: "Martial Weapons",
    title: "T1 Local Attack Speed (of Celebration)",
    mod: "of Celebration: (26–28)% increased local Attack Speed (Suffix)",
    why: "Raises blue Attacks per Second directly, scaling all attack speed from your tree and gloves."
  },
  {
    ilvl: 78,
    slotGroup: "offhand",
    slotLabel: "Staves & Sceptres",
    title: "T1 Staff +4 All Spell & Sceptre +4 Minion Prefixes",
    mod: `${bt("caster-prefix-rework", "Sorceror's (+4 All Spell Prefix)")} · +4 Minion Skills (Sceptre Prefix)`,
    why: "Caster weapon +Skills roll as Prefixes. Level 78 unlocks top Staff and Sceptre tiers."
  },
  {
    ilvl: 79,
    slotGroup: "armour",
    slotLabel: "INT Armour & ES Gear",
    title: "T1 Flat Maximum Energy Shield (Resplendent)",
    mod: "Resplendent: +(91–96) Flat Local Energy Shield (Body Armour Prefix)",
    why: `Key crafting target for pure Energy Shield endgame chests like ${bt("vile-robe", "Vile Robe")}.`
  },
  {
    ilvl: 81,
    slotGroup: "weapons",
    slotLabel: "Weapons & Staves",
    title: "T1 Hybrid % Phys (Dictator's) & +4/+5 Weapon Skills",
    mod: "Dictator's (75–79% Phys + 175–200 Acc) · +4/+5 Melee/Proj/Trap Suffixes · Staff +5 Ele Spell Prefix",
    why: "Big value jump over level 80 for endgame martial weapons and caster staves."
  },
  {
    ilvl: 81,
    slotGroup: "jewellery",
    slotLabel: "Armour, Rings & Amulets",
    title: "T1 Chaos Resistance (of Bameth) & T1 Attributes",
    mod: "of Bameth: +(24–27)% Chaos Resistance · of the Genius: +(34–36) Attributes",
    why: "Fixes endgame Chaos Resistance and steep gem attribute costs in fewer Suffix slots."
  },
  {
    ilvl: 82,
    slotGroup: "armour",
    slotLabel: "Boots, Weapons, Armour & Jewellery",
    title: "THE GOLD STANDARD: 35% Move Speed, T1 % Phys, T1 Ele Res & Bow Proj",
    mod: "Hellion's (35% Move Speed) · Merciless (170–179% Phys) · of Tzteosh (41–45% Ele Res) · of the Multitude (Bow Proj)",
    why: "<strong>Remember one number: item level 82+!</strong> Unlocks almost every top T1 stat in Patch 1.0.1."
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
        title: "Rare Name + Base Item Frame",
        badge: "Step 1 · Chassis",
        what: "<strong>BRIMSTONE EDGE</strong> is just a random Rare name. <strong>Gothic Two-Handed Sword</strong> is the permanent Base Item that sets base damage, crit, speed, and implicit.",
        why: "Local % stats and Whetstone quality multiply off this base. Endgame swords hit far harder than act bases!",
        rule: "Always check <strong>Line 2 (Base Name)</strong> first, never the random Rare name."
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
        what: "Top numbers turn <strong>BLUE</strong> once Local stats and Quality (+1% MORE Phys per 1%) are baked straight into the weapon.",
        why: "Your skill tree and support gems multiply off these blue top numbers. Local weapon stats beat global ones!",
        rule: "On martial weapons, <strong>blue Physical Damage, Attack Speed, and Local Crit</strong> are king!"
      },
      {
        id: "ilvl",
        kind: "ilvl",
        text: "Item Level: 82",
        title: "Item Level 82 (Gold Standard)",
        badge: "Hidden Gatekeeper",
        what: "Hold <strong>Alt</strong> (or R3) to see this hidden number. It is stamped on drop and separate from Requires Level.",
        why: "Level 82 unlocks every top weapon roll: T1 % Phys (82), Hybrid (81), +5 Skills (81), Speed (77), and Crit (73).",
        rule: "Save heavy crafting orbs for endgame weapons at <strong>item level 81–82+</strong>."
      },
      {
        id: "implicit",
        kind: "implicit",
        text: "+20% to Accuracy Rating",
        title: "Implicit Stat (Above the Divider)",
        badge: "Built Into Base",
        what: "Sits above the divider line. Built right into the base item and uses zero Prefix or Suffix slots.",
        why: "Corrupted Enchants and Amulet Anoints sit here too. Chaos and Annul Orbs never wipe your Implicit.",
        rule: "Above the line = free base bonus. Below the line = your 3 Prefix + 3 Suffix slots."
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
        what: "<strong>[P1]</strong> uses 1 of 3 Prefix slots. <strong>(T2)</strong> means 2nd-best tier (T1 is best!). Grey tags show how orbs read it.",
        why: "Local % Phys boosts Base + Flat Phys and multiplies again with 20% Whetstone quality.",
        rule: "Range <code>(155–169)</code> shows where this roll landed inside T2. 165 is near the top!"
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
        what: "<strong>T1 Flaring</strong> (level 75) adds big flat Physical straight to the weapon before % Phys and 1.20× Quality scale it.",
        why: "Flat Phys plus % Phys is the core damage engine of every physical weapon.",
        rule: "<strong>T1 is ALWAYS best!</strong> Don't mix up Alt tooltip <code>T1</code> with ground <code>(Tier 5)</code>."
      },
      {
        id: "p3",
        kind: "open",
        slot: "P3",
        text: "<OPEN PREFIX SLOT — Room for Hybrid % Phys + Acc!>",
        title: "[P3] Open Prefix Slot ('Room to Craft!')",
        badge: "Open Slot Goldmine",
        what: "Only 2 of 3 Prefixes are filled. You have a clean open Prefix ready for an Exalt or Abyssal Bone!",
        why: "A 4-stat Rare with 2 open slots beats a 6-stat Rare clogged with weak filler stats.",
        rule: "Count <code>[P]</code> and <code>[S]</code> tags under Alt. One Hybrid stat prints 2 lines yet takes 1 slot!"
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
        what: "Suffixes hold speed, crit, skill levels, and resists. <strong>of Celebration</strong> (level 77) directly lifts blue Attacks per Second.",
        why: "Local weapon speed multiplies on top of all Attack Speed from your gloves and skill tree.",
        rule: "Memory trick: <strong>Sinistral = Left = Prefix</strong> · <strong>Dextral = Right = Suffix</strong>."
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
        title: "[S2] Suffix #2 — Local % Crit Chance",
        badge: "Local Crit",
        what: "Martial weapons roll <strong>local % increased Crit Chance</strong> (T1 <code>57–66%</code> at item level 73).",
        why: "Multiplies base crit straight on the card (5.0% → 8.10% blue!) before global crit applies.",
        rule: "High base-crit bases (Daggers, Swords, Staves, Traps) get huge value from local crit!"
      },
      {
        id: "s3",
        kind: "open",
        slot: "S3",
        text: "<OPEN SUFFIX SLOT — Room for +5 Melee Skills / Crit Dmg!>",
        title: "[S3] Open Suffix Slot",
        badge: "Open Suffix",
        what: "One clean Suffix slot stays open (3 Suffixes max on standard Rare gear).",
        why: "Safe room for <code>+5 Melee Skills</code>, Crit Damage, or a Lich Suffix without risking T1 Speed or Crit!",
        rule: "Four top matching stats plus two open slots is a multi-Divine crafting project."
      }
    ]
  },

  wand: {
    tabLabel: "2. Caster Wand (Prefix +Skills)",
    itemName: "AETHER SPIRE",
    baseName: "Duelling Wand",
    parts: [
      {
        id: "header",
        kind: "header",
        title: "Caster Base Picks Your Built-In Skill",
        badge: "Caster Chassis",
        what: "<strong>Duelling Wand</strong> grants <em>Spellslinger</em>. <em>Siphoning Wand</em> grants <em>Power Siphon</em>, and <em>Attuned Wand</em> grants <em>Mana Drain</em>.",
        why: "Built-in skills cannot level with Uncut Gems. Their level locks on drop based on item level!",
        rule: "Check the built-in skill level (aim for Level 19–20 in Maps) before spending orbs."
      },
      {
        id: "local",
        kind: "stats",
        lines: [
          `Quality: <span class="blue-num">+20% (Arcanist's Etcher → Skill Q ONLY)</span>`,
          `Grants Skill: <span class="white-num">Level 20 Spellslinger (+20% Q)</span>`
        ],
        title: "Arcanist's Etcher Quality & Built-In Skill",
        badge: "Caster Quality Rule",
        what: "On Wands, Staves, and Sceptres, <strong>Arcanist's Etcher</strong> adds quality ONLY to the built-in skill — never Spell Damage or Spirit.",
        why: "Don't waste Etchers expecting Spell Damage to rise. Remember: Focuses take <strong>Armourer's Scrap</strong>, not Etchers!",
        rule: "Hold Alt on the granted skill card to see what its quality actually boosts."
      },
      {
        id: "ilvl",
        kind: "ilvl",
        text: "Item Level: 81",
        title: "Item Level 81 Caster Threshold",
        badge: "Caster Breakpoints",
        what: "High-level caster weapons roll top <code>% more Spell Damage</code>, <code>+3/+4/+5</code> Skill Prefixes, Cast Speed, and Lv 19–20 built-in skills.",
        why: "Staves unlock <code>+4 All Spell</code> at 78 and <code>+5 Ele Spell</code> at 81. Wands hit top tiers at 75+.",
        rule: "Use act wands while leveling, then save big crafts for item level 78–82+."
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
        title: "[P1] Caster Weapons Roll +Spell Skills as a PREFIX!",
        badge: "Caster Prefix",
        what: "On <strong>Wands (+3), Staves (+4), and Focuses (+1)</strong>, <code>+Level of all Spell Skills</code> sits in the <strong>PREFIX</strong> pool!",
        why: "It shares Prefixes with <code>% more Spell Damage</code>, freeing Suffixes for Cast Speed, Crit, and Extra Projectiles!",
        rule: "Wands, Staves, Focuses, and Sceptres roll +Skills as Prefixes. Amulets roll +3 as a Suffix."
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
        title: "[P2] '% more Spell Damage' Multiplier",
        badge: "MORE Multiplier",
        what: "Caster weapons roll <strong>MORE Spell Damage</strong> (T1 52–57% Wands; 88–99% Staves; 20–21% Focuses).",
        why: "<em>More</em> multiplies your whole skill tree instead of just adding to it. One T1 Runic roll is huge!",
        rule: "A Wand missing BOTH <code>+Spell Skills</code> and <code>% more Spell Damage</code> is instant junk."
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
        title: "[P3] Hybrid Prefix (2 Lines = 1 Slot!)",
        badge: "Hybrid Stacking",
        what: "Prints two lines (<code>% more Spell Damage</code> + <code>Mana</code>) yet fills only <strong>1 Prefix slot</strong> beside pure <em>Runic</em>!",
        why: "Stacking <code>+3 Skills</code> + Pure <code>% more</code> + Hybrid <code>% more</code> (or Gain Extra) is the dream caster setup.",
        rule: "Never count text lines — check <code>[P1]/[P2]/[P3]</code> tags under Alt!"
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
        what: "Makes spells fire faster and sits cleanly beside Spell Crit now that +Skills live in Prefixes.",
        why: "Boosts both smooth clearing and boss damage for every self-cast spell build.",
        rule: "Keep stats matched to your element — Fire rolls on a Cold wand waste slots!"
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
        title: "[S2] Spell Crit Suffix",
        badge: "Suffix · Crit",
        what: "Raises how often your spells land critical hits.",
        why: "Spell Crit Chance and Crit Damage Suffixes are top endgame damage scalers on caster gear.",
        rule: "Watch for the <em>% chance for Spell Skills to fire an Additional Projectile</em> suffix too!"
      },
      {
        id: "s3",
        kind: "open",
        slot: "S3",
        text: "<OPEN SUFFIX SLOT — Room for Spell Crit Dmg / Int / Extra Proj>",
        title: "[S3] Open Suffix Slot",
        badge: "Crafting Room",
        what: "Three top Prefixes, two top Suffixes, and one clean open Suffix slot!",
        why: "Ready for <em>Omen of Dextral Necromancy</em> Desecration or a Perfect Exalt click.",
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
        title: "Endgame Pure Energy Shield Boots",
        badge: "Armour Chassis",
        what: "A high-level Energy Shield base scales hard with local Flat ES, % ES, and Armourer's Scrap.",
        why: "On boots, one rule beats everything else: <strong>Movement Speed is King</strong>.",
        rule: "Rare Boots with 0% Movement Speed and 3 full Prefixes are instant Salvage or Vendor!"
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
        what: "Armourer's Scrap gives <strong>+1% MORE local Energy Shield, Evasion, Armour, or Runic Ward</strong> per 1% quality.",
        why: "Never boosts Life, Resistances, or Movement Speed — only the blue defence number at the top.",
        rule: "An Exceptional 2-socket boot base often beats 30% quality for endgame Runes and Idols."
      },
      {
        id: "ilvl",
        kind: "ilvl",
        text: "Item Level: 82",
        title: "Item Level 82 — Required for 35% Move Speed!",
        badge: "Critical Breakpoint",
        what: "Boots need <strong>item level 82+</strong> to roll T1 <em>Hellion's</em> (<strong>35% Movement Speed</strong>) and T1 <em>of Tzteosh</em> (<strong>41–45% Resists</strong>).",
        why: "Item level 81 boots cap at 30% Movement Speed forever!",
        rule: "Always check <strong>item level 82+</strong> before crafting endgame boots."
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
        title: "[P1] T1 35% Movement Speed (Must-Have Boot Stat!)",
        badge: "Slot-Defining T1",
        what: "The #1 stat on every pair of Boots in PoE2 (25%, 30%, and T1 35% at level 82).",
        why: "Helps you dodge boss hits, clear maps faster, and earn more loot per hour.",
        rule: "Campaign goal: 20–25% Move Speed. Endgame goal: <strong>30–35% Move Speed</strong>."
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
        what: "Adds flat Energy Shield straight onto the boots, turning the top number blue.",
        why: "Stacks with % Energy Shield and Armourer's Scrap for huge survival.",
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
        title: "[P3] Local % Increased ES (All 3 Prefixes Done!)",
        badge: "Prefix · Full 3/3",
        what: "Fills all 3 Prefix slots with pure matching stats: 35% Move Speed, Flat ES, and % ES.",
        why: "Zero wasted Prefix slots. You never need to touch Prefixes again!",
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
        what: "Top elemental resistance roll (41–45%, unlocks at item level 82).",
        why: "One T1 roll frees up Rune sockets and Suffix slots on the rest of your gear.",
        rule: "Endgame boots want <strong>70%+ combined Resistances or Chaos Resistance</strong>."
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
        what: "Chaos Resistance rolls lower per slot than elemental resists (T1 is <code>24–27%</code> at level 81) and is rarer.",
        why: "High Chaos Resistance stops sudden one-shots in juiced endgame maps.",
        rule: "Always prize T1–T2 Chaos Resistance on armour and jewellery!"
      },
      {
        id: "s3",
        kind: "open",
        slot: "S3",
        text: "<OPEN SUFFIX SLOT — Room for 2nd Ele Res / Deflection / Rarity>",
        title: "[S3] Open Suffix Slot",
        badge: "Crafting Room",
        what: "One clean Suffix slot stays open for an Exalt or Abyssal Bone.",
        why: "Even unfinished, 5-mod level 82 boots with 35% Speed, high ES, and T1 Resists sell for Divines!",
        rule: "Always price-check via <code>/</code> before selling!"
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
        title: "Breach Ring Frame (40% Catalyst Scaling!)",
        badge: "Jewellery Base",
        what: "Rings have zero base defence, so the Implicit matters most. <strong>Breach Rings</strong> double your Catalyst cap to <strong>40%</strong> (45% on Refined Breach Rings)!",
        why: "When 3–5 stats share one Catalyst tag, Breach Rings crush normal rings and scale with Ingenuity belt!",
        rule: "Keep high-level Breach Rings even with bad rolls — 3-to-1 them at the Forgemaster's Bench!"
      },
      {
        id: "local",
        kind: "stats",
        lines: [
          `Quality (Attack Modifiers): <span class="blue-num">+40% (Reaver Catalyst)</span>`
        ],
        title: "40% Reaver Catalyst Quality (Attack Tag)",
        badge: "Tag-Matched Q",
        what: "Boosts every stat carrying the grey <strong>Attack</strong> tag by <strong>+40%</strong> (always rounded down).",
        why: "Catalysts work on Rings and Amulets (never Belts). Refined Catalysts work on Jewels. Swapping types resets quality.",
        rule: "Check grey tags under Alt so your Catalyst boosts at least 2–3 key lines!"
      },
      {
        id: "ilvl",
        kind: "ilvl",
        text: "Item Level: 82",
        title: "Item Level 82 Ring Ceiling",
        badge: "ilvl 82+",
        what: "Unlocks T1 Elemental Resists (82), T1 Chaos Resist (81), T1 Attributes (81), and top Flat Attack Damage.",
        why: "Standard Rings hold <strong>3P + 3S</strong>. Only Dusk, Gloam, Penumbra, and Tenebrous Rings shift that split!",
        rule: "Item level 81–82+ Breach Rings are always worth picking up."
      },
      {
        id: "implicit",
        kind: "implicit",
        text: "+20% to Maximum Quality",
        title: "Breach Ring Implicit (+20% Max Quality)",
        badge: "Above the Line",
        what: "Raises the 20% Catalyst cap to <strong>40%</strong> natively. Can climb even higher with Essence of the Breach and Vaal Infusers.",
        why: "Sits above the divider line and uses zero Prefix or Suffix slots.",
        rule: "Wait to apply Catalysts until you know which tag boosts the most lines."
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
        title: "[P1] Global Flat Attack Damage (Attack Tag)",
        badge: "Prefix · Global",
        what: "Flat added damage on Rings, Gloves, and Quivers is <strong>GLOBAL</strong> — adding to all your attacks.",
        why: "Because it carries the <strong>Attack</strong> tag, 40% Reaver Catalyst multiplies this whole line by 1.40×!",
        rule: "Attack rings can hold up to 3 flat added damage Prefixes at once!"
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
        badge: "Tag Stack",
        what: "Also carries the <strong>Attack</strong> tag — so one Reaver Catalyst boosts both P1 and P2 at once!",
        why: "Stacking multiple stats under one Catalyst tag is how endgame Breach Rings reach huge damage.",
        rule: "Tag matching is the #1 secret to pricing Breach Rings and Jewels."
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
        what: "Strong T1 Life roll. It carries the <em>Life</em> tag, so Flesh Catalyst boosts it instead of Reaver.",
        why: "Balances raw attack power with safe endgame survival.",
        rule: "If your build needs survival over damage, Flesh or Chaos Catalysts work great too."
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
        what: "Top Chaos Resistance roll (unlocks at item level 81).",
        why: "Rings are one of the easiest slots to cap Chaos and Elemental resistances.",
        rule: "Ring Quirk: Rare Rings roll <strong>Cast Speed</strong> (up to ~24%), never generic Attack Speed!"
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
        what: "High single or All-Attribute rolls solve steep endgame gem and gear stat needs.",
        why: "Attribute-stackers love triple-Attribute Breach Rings paired with 40% Adaptive Catalysts.",
        rule: "Never ignore T1 Attribute Suffixes on rings and amulets!"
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
        title: "[S3] Item Rarity Suffix (Can Double-Dip!)",
        badge: "Double Rarity Rule",
        what: "On Rings, Amulets, and Helmets, <code>% Item Rarity</code> can roll as <strong>BOTH a Prefix and a Suffix</strong> at once!",
        why: "Notice the tag: <strong>Item Rarity has NO Catalyst tag</strong>, so Catalysts never scale it.",
        rule: "Higher Item Rarity also improves Unidentified (Tier 2–5) ground drops!"
      }
    ]
  }
};

/* ==========================================================================
   Section 4 Supporting Tables: Local vs Global & +Level of Skills Split
   ========================================================================== */
window.LOCAL_VS_GLOBAL_DATA = [
  { mod: "Adds X–Y Phys / Ele / Chaos Damage <em>(on Weapons)</em>", scope: "LOCAL", badge: "badge-yes", note: "Directly raises the weapon's blue top Damage numbers." },
  { mod: "% increased Physical Damage <em>(on Weapons)</em>", scope: "LOCAL", badge: "badge-yes", note: "Boosts Base + Flat Phys and multiplies with Whetstone quality!" },
  { mod: "% increased Attack Speed <em>(on Weapons)</em>", scope: "LOCAL", badge: "badge-yes", note: "Raises blue Attacks per Second and scales all global Attack Speed." },
  { mod: `${bt("local-crit-100", "% increased Critical Hit Chance")} <em>(Weapons, T1 57–66%, ilvl 73)</em>`, scope: "LOCAL", badge: "badge-yes", note: "Multiplies weapon base crit directly (10% Dagger → 16%) before global crit." },
  { mod: "Flat & % Armour / Ev / ES / Runic Ward / Block <em>(Armour, Shields, Focuses)</em>", scope: "LOCAL", badge: "badge-yes", note: "Raises blue defences and multiplies with Scrap quality (except Block)." },
  { mod: "% increased Elemental Damage with Attacks <em>(on Weapons)</em>", scope: "GLOBAL", badge: "badge-warn", note: "<strong>#1 Trap!</strong> Adds to your global pool, never top numbers. Bonus only!" },
  { mod: "+X% to Critical Damage Bonus <em>(on Weapons)</em>", scope: "BASE-UPGRADING", badge: "badge-patch", note: "Adds flat to your 100% base crit bonus before global Crit Damage scales it." },
  { mod: `${bt("caster-prefix-rework", "% more Spell Damage")} &amp; Gain % Extra <em>(Wands, Staves, Focuses)</em>`, scope: "MORE (Spells)", badge: "badge-yes", note: "Multiplies total Spell Damage — far stronger than tree 'increased' stats!" },
  { mod: "Adds X–Y Damage to Attacks <em>(Rings/Gloves/Quivers)</em> · % Defences <em>(Amulets)</em>", scope: "GLOBAL", badge: "badge-low", note: "Applies globally to all attacks or your total defence pool." },
  { mod: "Any Conditional Stat <em>('Recently', 'on Low Life', 'against Ignited')</em>", scope: "ALWAYS GLOBAL", badge: "badge-low", note: "Simple rule: if a stat has a condition, it is always global." }
];

window.SKILL_LEVEL_SLOTS_DATA = [
  { slot: "Staves", mod: "+ to Level of all Spell Skills", type: "PREFIX", isPrefix: true, cap: "+4 (ilvl 78+; Ele +5 at 81*)" },
  { slot: "Wands", mod: "+ to Level of all Spell Skills", type: "PREFIX", isPrefix: true, cap: "+3 (Ele +4 at 75*)" },
  { slot: "Focuses (Foci)", mod: "+ to Level of all Spell / Minion (Amanamu's) Skills", type: "PREFIX", isPrefix: true, cap: "+1" },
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
    title: "Martial Weapons & Traps",
    subtitle: "Swords · Daggers · Bows · Crossbows · Maces · Spears · Quarterstaves · Traps · 2H Druid Talismans",
    prefixes: `<strong>Physical:</strong> Local <code>% Physical</code>, Flat Physical, ${bt("hybrid-modifier", "Hybrid % Phys + Accuracy")}<br><strong>Elemental:</strong> 2–3 High Flat Elemental + Attack Elemental`,
    suffixes: `<strong>Attack Speed</strong> (25–28%), ${bt("local-crit-100", "Local Crit")} (57–66%), <strong>+4–5 Skills</strong>; Bows: ${bt("surpassing-proj", "+1 Arrow")}; ${bt("mechanised-trap", "Traps")}: +1–2 Limit, Cooldown; ${bt("druid-talisman", "Talismans")}: Shapeshift / Rage`,
    campaign: "2 matching local damage Prefixes plus Attack Speed or Local Crit.",
    endgame: "3 matching high Prefixes (or 2 T1–T2 + open slot) plus 2 of Speed, Crit, or +4–5 Skills.",
    redFlag: `Zero local damage; <code>% Phys</code> on ${bt("crackling-quarterstaff", "Crackling Quarterstaff")} or ${bt("cultist-bow", "Cultist Bow")}; low-tier flat blocking all 3 Prefixes.`
  },
  {
    id: "slot-wands-staves",
    group: "weapons",
    title: "Wands & Staves (Caster Weapons)",
    subtitle: "Built-In Skill Base · Arcanist's Etcher = Skill Quality Only",
    prefixes: `${bt("caster-prefix-rework", "+3 Wand / +4 Staff Spell Skills (PREFIX!)")}, <strong>% more Spell Damage</strong> (52–57% / 88–99%), Hybrid or Gain Extra Elemental`,
    suffixes: `<strong>Cast Speed</strong>, <strong>Spell Crit Chance</strong>, Crit Damage, Extra Spell Projectile, Intelligence, Mana Regen.`,
    campaign: "+1–2 (Wand) or +2–3 (Staff) Spell Skills, 1 % more Spell stat, and Cast Speed.",
    endgame: "<strong>+3 Wand or +4 Staff</strong>, high <code>% more Spell Damage</code>, 3rd damage Prefix, Cast Speed, and Spell Crit.",
    redFlag: "Missing BOTH <code>+Spell Skills</code> and <code>% more Spell Damage</code>, or mixed mismatched elements."
  },
  {
    id: "slot-sceptres",
    group: "weapons",
    title: "Sceptres (Minion / Aura / Spirit)",
    subtitle: "100 Base Spirit · Etcher Quality NEVER Scales Spirit!",
    prefixes: `<strong>+4 Minion Skills</strong> (Prefix, ilvl 78+), <strong>% Spirit</strong> (61–65%), <strong>Hybrid % Spirit + Mana</strong> (35–38%), Allies in Presence Damage (up to 119%)`,
    suffixes: "Allies Attack or Cast Speed, Crit Chance, Resistances, Life Regen, Intelligence, or Strength.",
    campaign: "130+ total Spirit plus +1–2 Minion Skills or Presence Damage.",
    endgame: "<strong>+4 Minion Skills</strong>, <strong>160–200+ total Spirit</strong> (Pure + Hybrid Spirit), and strong Presence buffs.",
    redFlag: "Zero <code>% Spirit</code> AND zero <code>+Minion Skills</code>."
  },
  {
    id: "slot-quivers",
    group: "offhand",
    title: "Quivers (Bows Only — No Quality)",
    subtitle: "Primed / Visceral / Toxic Bases · 0% Quality Cap",
    prefixes: "<code>% Damage with Bow Skills</code> (T1 41–45%), Flat Physical to Attacks, Maximum Life, Projectile Speed (36–40%).",
    suffixes: "<strong>+2 Projectile Skills</strong> (ilvl 41!), Attack Speed, Crit Chance, Crit Damage, Extra Bow Arrow, Dexterity, Pierce, or Leech.",
    campaign: "% Bow Damage plus Flat Damage or Life, plus Attack Speed or Crit.",
    endgame: "<strong>35%+ Bow Damage</strong>, Life or Flat Damage, <strong>+2 Projectile Skills</strong>, Attack Speed, and Crit.",
    redFlag: "No Bow Damage, no +2 Projectile Skills, no Attack Speed, and no Crit."
  },
  {
    id: "slot-focuses",
    group: "offhand",
    title: "Focuses (INT Off-Hand — Armourer's Scrap!)",
    subtitle: "Counts as ARMOUR · +1 Skills in Prefix",
    prefixes: `${bt("tasalian-focus", "+1 Spell / Minion Skills (PREFIX)")}, <strong>% more Spell Damage</strong> (20–21%), Local Flat + <code>% Energy Shield</code> (scales with Scrap!).`,
    suffixes: "Cast Speed, Spell Crit Chance, Crit Damage, Elemental and Chaos Resistances, Intelligence, Faster Shield Recharge.",
    campaign: "100+ Energy Shield plus % more Spell Damage or +1 Skills and 1 useful Suffix.",
    endgame: "<strong>+1 Skills</strong>, <strong>15–21% more Spell</strong>, <strong>250–400+ Energy Shield</strong>, Cast Speed, Crit, or Resistances.",
    redFlag: "Low Energy Shield with neither +1 Skills nor % more Spell Damage."
  },
  {
    id: "slot-shields",
    group: "offhand",
    title: "Shields & Bucklers (4 Sub-Classes)",
    subtitle: "Tower (STR) · Crest (STR/INT) · Targe (STR/DEX Parry) · Buckler (DEX Parry)",
    prefixes: `Local <strong>% Block Chance</strong>, Local Flat + % Defences (Armour, Evasion, Energy Shield, ${bt("runic-ward")}), Maximum Life (150+).`,
    suffixes: "<strong>Physical Damage Reduction</strong> (up to 8% Tower), Elemental and Chaos Resistances, <strong>Deflection</strong> (Buckler/Targe), Parry, or Attributes.",
    campaign: "High base Block plus Life and 60%+ combined Resistances.",
    endgame: "<strong>35%+ Block</strong>, high local Defences, Life, and <strong>80%+ Resistances</strong>, Phys Reduction, or Deflection.",
    redFlag: "Low defences, no Block, no Life, and weak filler Suffixes."
  },
  {
    id: "slot-body",
    group: "armour",
    title: "Body Armour",
    subtitle: "#1 Defence Piece · Naturally Rolls Flat Spirit Prefix!",
    prefixes: `Triple Local Defences (<strong>Energy Shield, Evasion, Armour, or Runic Ward</strong>), High <strong>Life</strong> (170–200+), Flat <strong>Spirit</strong> (+50–60+).`,
    suffixes: "Double or Triple Elemental Resistances (41–45%), <strong>Chaos Resistance</strong> (24–27%), <strong>Deflection</strong> (24–26%), Phys Reduction, or Attributes.",
    campaign: "80+ Life (or strong Energy Shield) plus 50%+ total Resistances or +30+ Spirit.",
    endgame: "<strong>Huge Defences</strong> (600–1000+ Energy Shield, 1800–2500+ Evasion/Armour) OR High Life (130+) / Spirit (50+) + 2+ Top Resists.",
    redFlag: "Zero Defences, zero Life, AND zero Spirit — even three T1 resists rarely save an empty chest."
  },
  {
    id: "slot-boots",
    group: "armour",
    title: "Boots (Movement Speed Is King!)",
    subtitle: "Item Level 82+ Needed for T1 35% Movement Speed (Hellion's)",
    prefixes: "<strong>Movement Speed</strong> (25% / 30% / <strong>T1 35% at ilvl 82!</strong>), Maximum Life (100–120+), Local Defences (Armour, Evasion, Energy Shield, Ward).",
    suffixes: "Elemental Resistances (35–45%), Chaos Resistance (20–27%), Attributes, Deflection, Item Rarity, Reduced Slow.",
    campaign: "20–25% Movement Speed plus Life or 1 good Resistance.",
    endgame: "<strong>30–35% Movement Speed</strong> plus Life or Defences and <strong>70%+ Resistances / Chaos Resistance</strong>.",
    redFlag: "<strong>0%–15% Movement Speed with 3 FULL Prefixes!</strong> Instant Salvage or Vendor no matter the Suffixes."
  },
  {
    id: "slot-gloves",
    group: "armour",
    title: "Gloves (Huge Attack Damage Slot)",
    subtitle: "Melee Skills · Attack Speed · Flat Added Attack Damage",
    prefixes: "<strong>Flat Added Attack Damage</strong> (Physical, Fire, Cold, or Lightning to Attacks), Maximum Life, Local Defences.",
    suffixes: "<strong>+2 Melee Skills</strong> (ilvl 41!), <strong>Attack Speed</strong> (14–16%), Crit Damage*, Elemental/Chaos Resistances, Attributes, Accuracy, Leech, Rarity.",
    campaign: "Life or Energy Shield plus Flat Damage or Attack Speed and 1 Resistance.",
    endgame: "<strong>Attack:</strong> +2 Melee, 12–16% Attack Speed, Flat Damage/Life. <strong>Caster:</strong> High Energy Shield/Defences, Life, 2–3 Resists.",
    redFlag: "Attack gloves with 3 weak defence Prefixes and zero Attack Speed, +Melee, Flat Damage, or Resistances."
  },
  {
    id: "slot-helmets",
    group: "armour",
    title: "Helmets (Energy Shield · +2 Minion · Crit · Double Rarity)",
    subtitle: "Can Stack Both Prefix + Suffix Item Rarity (40%+!)",
    prefixes: `High Local Defences (especially <strong>Energy Shield</strong>!), Life or Mana, ${bt("double-rarity", "Item Rarity (Prefix)")}.`,
    suffixes: `<strong>+2 Minion Skills</strong>, <strong>Global Crit Chance</strong> (30–34%, ilvl 58+), Elemental/Chaos Resistances, ${bt("double-rarity", "Item Rarity (Suffix)")}, Attributes, Deflection.`,
    campaign: "Life (or 120+ Energy Shield) plus 45%+ Resistances, or +1 Minion Skills for Summoners.",
    endgame: "<strong>300–450+ Energy Shield</strong> OR <strong>+2 Minion</strong> OR <strong>25–34% Crit</strong> OR <strong>35%+ Rarity</strong> + Life + 2 Resists.",
    redFlag: "Low defences, no Life, no +Minion, Crit, or Rarity, and weak single Resistances."
  },
  {
    id: "slot-amulets",
    group: "jewellery",
    title: "Amulets (+3/+4 Skills · Spirit · Free Anoint)",
    subtitle: "Highest-Ceiling Jewellery Slot · Catalysts + Liquid Emotion Anoint",
    prefixes: `Flat <strong>Spirit</strong> (T1 +47–50), <strong>Global % Defences</strong>, Life or Mana, <code>% Spell Damage</code>, ${bt("double-rarity", "Item Rarity (Prefix)")}.`,
    suffixes: `<strong>+3 Skill Levels</strong> (ilvl 75+; <strong>+4</strong> at 34%+ ${bt("catalysts-13", "Catalyst")}!), Attributes, Crit, Cast Speed, All/Chaos Resistances, Rarity.`,
    campaign: "+1–2 matching Skill Levels OR 30+ Spirit OR 40+ Attributes plus Life or Resistances.",
    endgame: "<strong>+3 matching Skills</strong> (or 45–50 Spirit + % Global Defences) + 2–3 matching stats + free Anoint.",
    redFlag: "No +Skills, no Spirit, no % Global Defences, and no high Attributes, Crit, or Rarity."
  },
  {
    id: "slot-rings",
    group: "jewellery",
    title: "Rings (Breach Rings & Cast Speed Quirk)",
    subtitle: "Rare Rings Roll Cast Speed, NOT Generic Attack Speed!",
    prefixes: `<strong>Flat Added Attack Damage</strong> (stack up to 3!), Life or Mana, Elemental/Chaos Damage, ${bt("double-rarity", "Item Rarity (Prefix)")}.`,
    suffixes: `Elemental Resistances (41–45%), <strong>Chaos Resistance</strong> (24–27%), ${bt("ring-cast-speed", "Cast Speed (~21–24%)")}, Attributes, Rarity, Accuracy, Leech, Mana Regen.`,
    campaign: "50+ Life (or Mana/Damage) plus 50%+ total Resistances or needed Attributes.",
    endgame: `<strong>90–120%+ Resistances</strong> + Life <strong>OR</strong> 2–3 High Flat Damage / Cast Speed / Double Rarity on ${bt("breach-ring", "Breach Rings")}!`,
    redFlag: "Under 30% total Resistances, low Life, and no Flat Damage, Cast Speed, Attributes, or Rarity."
  },
  {
    id: "slot-belts",
    group: "jewellery",
    title: "Belts (No Catalysts — Check Charm Slots First!)",
    subtitle: "Implicit Cap: +1–2 Charm Slots (ilvl 30+; max 6 total Charms)",
    prefixes: `${bt("belt-charm-slots", "Check First: +2 Charm Slots")}, High <strong>Maximum Life</strong> (160–179), Mana or Armour, Charm Duration, Flask Recovery.`,
    suffixes: "Elemental and Chaos Resistances, <strong>Strength</strong> <em>(Heavy Belt implicit is Stun Threshold)</em>, Flask and Charm Charges.",
    campaign: "2 Charm Slots (Act 3+ / ilvl 30+) plus 70+ Life and 40%+ total Resistances.",
    endgame: "<strong>2 Charm Slots</strong>, <strong>120+ Life</strong>, 2–3 High Resistances or Chaos Resistance, plus Strength or Flask sustain.",
    redFlag: "1 Charm Slot in Maps (unless ilvl 30+ god-roll worth Divining to 2 slots) or zero Life."
  },
  {
    id: "slot-jewels",
    group: "utility",
    title: "Jewels & Time-Lost Jewels (Max 4 Mods!)",
    subtitle: "2P + 2S Cap · One Build + One Refined Catalyst Tag",
    prefixes: `2 matching build stats sharing 1 ${bt("refined-catalysts", "Refined Catalyst")} tag, or a ${bt("time-lost-jewel", "Time-Lost")} tree radius bonus.`,
    suffixes: "2 more stats for the <strong>same build &amp; tag</strong> (Ruby = Strength/Fire, Emerald = Dexterity/Speed, Sapphire = Intelligence/Spell/Shield/Minion).",
    campaign: "2 strong matching stats (Magic or 2-hit Rare).",
    endgame: "<strong>3–4 matching high stats</strong> sharing 1 Refined Catalyst tag, or a strong Time-Lost Jewel.",
    redFlag: `4 scattered stats for 4 different builds — recycle 3-to-1 at the ${bt("forgemasters-bench", "Forgemaster's Bench")}!`
  },
  {
    id: "slot-flasks-charms",
    group: "utility",
    title: "Flasks & Charms (Magic 1P+1S or Unique ONLY!)",
    subtitle: "Never Rare · Flasks = Baubles · Charms = Drops/Vaal Only",
    prefixes: "<strong>Flasks:</strong> Instant / Partial Instant (28–30%), % Amount (93–100%), Faster Healing.<br><strong>Charms:</strong> Immunity (<em>Thawing/Stone/Staunching/Golden</em>) + Duration.",
    suffixes: "<strong>Flasks:</strong> <code>0.25 Charges/s</code> (boss king!), Reduced Used, Charges Gained.<br><strong>Charms:</strong> Charges Gained/s, Reduced Used, Guard.",
    campaign: "Up-to-date Life and Mana Flasks plus Thawing (Freeze) and Stone (Stun) Charms.",
    endgame: "20% Ultimate Flasks (1 Healing + 1 Sustain); rolled immunity or Golden Charms filling all slots (up to 6).",
    redFlag: "Low-level campaign flasks in Maps, empty Charm slots, or unrolled white Charms."
  }
];

/* ==========================================================================
   Section 6: Crafting Ladder Tables, Active Omens & Checklist
   ========================================================================== */
window.GREATER_PERFECT_ORBS_DATA = [
  { orb: bt("orb-of-transmutation"), std: "Lvl 1+", greater: "Lvl 44", perfect: "Lvl 70", effect: "Normal (White) → 1-Mod Magic (Blue)" },
  { orb: bt("orb-of-augmentation"), std: "Lvl 1+", greater: "Lvl 44", perfect: "Lvl 70", effect: "1-Mod Magic → 2-Mod Magic" },
  { orb: bt("regal-orb"), std: "Lvl 1+", greater: "Lvl 35", perfect: "Lvl 50", effect: "Magic → 3-Mod Rare (Yellow)" },
  { orb: bt("exalted-orb"), std: "Lvl 1+", greater: "Lvl 35", perfect: "Lvl 50", effect: "Adds 1 random stat to a Rare (max 6 / 4 Jewels)" },
  { orb: bt("poe2-chaos-orb", "Chaos Orb"), std: "Lvl 1+", greater: "Lvl 35", perfect: "Lvl 50", effect: "Removes 1 random unlocked stat, then adds 1 random stat" }
];

window.OMENS_TABLE_DATA = [
  { name: bt("omen-of-whittling", "Omen of Whittling"), status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Chaos Orb removes the <strong>lowest-level</strong> unlocked stat before adding a new stat." },
  { name: bt("omen-sinistral-dextral", "Omen of Sinistral / Dextral Erasure"), status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Chaos Orb removes a <strong>Prefix</strong> (Sinistral) or <strong>Suffix</strong> (Dextral) only, then adds 1 stat." },
  { name: bt("omen-sinistral-dextral", "Omen of Sinistral / Dextral Annulment"), status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Orb of Annulment removes a <strong>Prefix</strong> or <strong>Suffix</strong> only." },
  { name: bt("omen-sinistral-dextral", "Omen of Sinistral / Dextral Exaltation"), status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Exalted Orb (Std, Greater, or Perfect) adds a <strong>Prefix</strong> or <strong>Suffix</strong> only." },
  { name: "<strong>Omen of Greater Exaltation</strong>", status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Exalted Orb adds <strong>2 random stats</strong> instead of 1." },
  { name: bt("omen-catalysing-exaltation"), status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Exalt <strong>uses up ALL Catalyst quality</strong> on a Ring or Amulet to favor matching-tag stats." },
  { name: bt("omen-crystallisation"), status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next <strong>Perfect/Corrupted Essence or Alloy</strong> removes a Prefix or Suffix only when swapping stats." },
  { name: bt("omen-sinistral-dextral", "Omen of Sinistral / Dextral Necromancy"), status: "active", group: "abyss", patch: "Active 1.0.1", effect: "Next Abyssal Desecration adds a <strong>Prefix</strong> or <strong>Suffix</strong> only." },
  { name: bt("omen-abyss-suite", "Omen of the Liege / Blackblooded / Sovereign"), status: "active", group: "abyss", patch: "Active 1.0.1", effect: "Next Weapon or Jewellery Desecration (ilvl 65+) guarantees an <strong>Amanamu</strong>, <strong>Kurgal</strong>, or <strong>Ulaman</strong> stat." },
  { name: bt("omen-abyss-suite", "Omen of Abyssal Echoes"), status: "active", group: "abyss", patch: "Active 1.0.1", effect: "Lets you <strong>reroll the 3 revealed choices once</strong> at the Act 2 Well of Souls." },
  { name: bt("omen-abyss-suite", "Omen of Light"), status: "active", group: "abyss", patch: "Active 1.0.1", effect: "Forces your next Orb of Annulment to remove <strong>ONLY the Desecrated stat</strong> (clean retry!)." },
  { name: bt("omen-of-sanctification"), status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Divine Orb on a Rare scales explicit stats by <strong>78%–122%</strong> and locks (<strong>Sanctified</strong>)!" },
  { name: "<strong>Omen of the Blessed</strong>", status: "active", group: "ritual", patch: "Active 1.0.1", effect: "Next Divine Orb rerolls <strong>Implicit</strong> stats only, leaving explicit stats untouched." }
];

window.BASES_CHECKLIST_STEPS = [
  {
    id: "bstep-1",
    phase: "Phase 1 · Base Prep",
    title: `Pick an ilvl 81–82+ / ${bt("exceptional-items", "Exceptional")} / ${bt("breach-ring")} base &amp; ${bt("verisium-anvil", "Runeforge FIRST")}`,
    desc: "Check item level with Alt and make sure it has zero lock tags. If adding Runic Ward at the Verisium Anvil, always Runeforge FIRST so you never wipe Quality!"
  },
  {
    id: "bstep-2",
    phase: "Phase 2 · Quality & Push",
    title: `Max standard ${bt("quality-currencies", "Quality")} (+ ${bt("essence-of-the-breach")} if Rare Jewellery) → ${bt("vaal-infusers", "Vaal Infuser")}`,
    desc: "Push bonus quality (20% → 30%) on a blank or cheap base first. That way a failed Corrupt click never ruins expensive crafted stats."
  },
  {
    id: "bstep-3",
    phase: "Phase 3 · Craft Stats",
    title: `Build core stats (${bt("greater-perfect-orbs", "Greater/Perfect Orbs")}, ${bt("essences-rework", "Essences/Alloys")}, ${bt("abyssal-bones", "Desecration")}, ${bt("varrics-reforging-bench", "Varric's Bench")}, Omens)`,
    desc: "Follow the 2-Good-Mod and 3-Good-Mod stop-loss rules. Watch the 1-Crafted-Modifier cap (Essences + Alloys), and Divine top rolls BEFORE Fracturing!"
  },
  {
    id: "bstep-4",
    phase: "Phase 3b · Re-Catalyze",
    title: `Re-apply ${bt("catalysts-13", "Catalysts")} if spent on ${bt("omen-catalysing-exaltation")}`,
    desc: "Check round-down breakpoints — like 34%+ Sibilant or Necrotic Catalyst to jump +3 Skill Amulets up to +4!"
  },
  {
    id: "bstep-5",
    phase: "Phase 4a · Sockets & Anoint",
    title: `Add ${bt("artificers-orb", "Sockets")}, slot final Runes/Idols, &amp; Anoint Amulet (${bt("liquid-emotions")})`,
    desc: "Finish every Rune socket and your Amulet Notable before touching any locking orb."
  },
  {
    id: "bstep-6",
    phase: "Phase 4b · Final Lock",
    title: `Optional Finisher: ${bt("omen-of-sanctification")} + Divine OR ${bt("vaal-orb", "Vaal Orb")} / ${bt("architects-orb")}`,
    desc: "Permanent final lock! Only Sanctify or Vaal after every earlier step is 100% done."
  }
];

/* ==========================================================================
   Section 7: Top 10 Beginner Mistakes (Live Patch 1.0.1)
   ========================================================================== */
window.BASES_MISTAKES_DATA = [
  {
    num: 1,
    myth: "Hoarding weak Rares instead of starting fresh on clean high-level bases.",
    reality: `<strong>PoE2 crafts ground-up!</strong> Loot clean White and Magic bases and test early rolls cheaply. Walk away fast if rolls miss, patch resists with Runes, and use the ${bt("salvage-bench", "Salvage Bench")} for quality or socket gear.`
  },
  {
    num: 2,
    myth: "Mixing up ground (Tier 5) drop labels with Alt-tooltip T1 stat ranks.",
    reality: `Remember the flip! On the ground before ID, ${bt("unidentified-tier", "(Tier 5) is BEST")} (first ID only — never carries to crafting). Inside the Alt view, ${bt("modifier-tier-t1", "T1 is ALWAYS BEST")}!`
  },
  {
    num: 3,
    myth: "Skipping White (Normal) and Blue (Magic) drops once you reach Maps.",
    reality: `Level 75+ ${bt("exceptional-items")} (21–30% quality or +1 socket), level 81–82+ meta whites, and 1–2 T1 Magic drops often beat random Rares!`
  },
  {
    num: 4,
    myth: "Picking 6-stat Rares over clean 4-stat Rares with Open Slots.",
    reality: `A 4-stat Rare with matching stats and an ${bt("open-affix-slot", "Open Slot")} beats a 6-stat Rare clogged with junk. Open slots let you safely add Exalts, Desecration, or Omens!`
  },
  {
    num: 5,
    myth: "Pouring Chaos or Exalts into a low-level base or 1-stat fail.",
    reality: `Stop early and save your orbs! Press ${bt("the-market-hotkey", "'/' (The Market)")} first. Buying a finished mid-tier upgrade is almost always <strong>3×–5× cheaper</strong> than self-crafting.`
  },
  {
    num: 6,
    myth: "Keeping nice Resistances while missing a slot's core stat.",
    reality: `Even triple T1 Resists won't save <strong>0% Move Speed full-Prefix Boots</strong>, a Wand without ${bt("caster-prefix-rework", "+Skills / % more Spell")}, a zero-damage Weapon, or a 1-slot Belt.`
  },
  {
    num: 7,
    myth: "Salvaging junk Uniques — or Vendoring Corrupted gear with quality.",
    reality: `Always ${bt("disenchanting", "Disenchant")} junk Uniques for <strong>Chance Shards</strong>! Meanwhile, the ${bt("salvage-bench", "Salvage Bench")} accepts <strong>Corrupted</strong> quality or socket gear, quality Flasks, Charms, and Catalyzed Jewellery.`
  },
  {
    num: 8,
    myth: "Mixing one low-level item into a 3-to-1 Forgemaster's Bench recipe.",
    reality: `${bt("forgemasters-bench", "Forgemaster's Bench")} gear output takes the <strong>LOWEST item level</strong> of the 3 inputs! One level 28 ring plus two level 82 rings drops the result to level 28.`
  },
  {
    num: 9,
    myth: "Runeforging after Quality — or Locking gear before finishing Sockets.",
    reality: `${bt("verisium-anvil", "Verisium Anvil Runeforging")} wipes Quality and Catalysts, so always Runeforge FIRST! ${bt("sanctified-tag", "Sanctify")} and ${bt("corrupted-tag", "Corrupt")} lock items for good — always save them for your final click!`
  },
  {
    num: 10,
    myth: "Using the wrong orb on the wrong slot (Focuses, Charms, Belts, Whites).",
    reality: `Six quick rules: <strong>Focuses</strong> take Scrap; ${bt("druid-talisman", "Talismans")} take Whetstones; <strong>Charms</strong> reject Baubles; <strong>Belts</strong> reject Catalysts (Jewels take ${bt("refined-catalysts", "Refined Catalysts")}). Lesser, Normal, and Greater ${bt("essences-rework", "Essences")} work on <strong>Magic ONLY</strong>, and ${bt("desecrated-item", "Desecrated")} stats don't count for ${bt("fracturing-orb")}.`
  }
];

/* ==========================================================================
   Section 9: Flagged Patch 1.0.1 Edge Cases
   ========================================================================== */
window.BASES_EDGE_CASES_DATA = [
  {
    num: 1,
    title: "Conquerors of Wraeclast League Permanence (Patch 1.0.1)",
    body: `${bt("varrics-reforging-bench", "Varric's Reforging Bench")} (${bt("forgemarks-bloodvials", "Forgemarks, Sanguar Resin/Thread/Oil, Bloodvials")}) and ${bt("sanguar-essences", "Bloodbound / Sanguar Essences")} are live <strong>Conquerors of Wraeclast</strong> league mechanics. Check future patch notes to see if they go core unchanged.`
  },
  {
    num: 2,
    title: "Per-Base Item Level & Tier Cap Nuances (Check poe2db.tw First)",
    body: `<ul style="margin:6px 0 0; padding-left:18px;">
      <li><strong>Built-In Skill Levels (Lv 18–20):</strong> Exact item level cutoffs vary by Wand, Staff, and Sceptre base. Always read the skill level right on the card!</li>
      <li><strong>Elemental Caster &amp; 1H Melee Caps:</strong> Confirm exact element-only Wand/Staff caps versus generic <code>+3/+4/+1</code>, and 1H Sword, Dagger, and Mace <code>+3</code> versus <code>+4</code> caps per base.</li>
      <li><strong>Slot Pool Borders:</strong> Verify exact Body Spirit and flat elemental weapon level floors, Glove <code>Crit Damage Bonus</code> pools, and Quiver prefixes on <code>poe2db.tw</code>.</li>
    </ul>`
  },
  {
    num: 3,
    title: "Verisium Anvil, Catalyst Salvaging & Locked-Gear Rune Swaps",
    body: `Check the live preview before ${bt("verisium-anvil", "Runeforging")} skill-granting Uniques (players reported a skill-level drop edge case). Catalyst ${bt("salvage-bench", "Salvaging")} has no published fixed ratio. Finish Runes <em>before</em> ${bt("sanctified-tag", "Sanctifying")} or ${bt("mirrored-tag", "Mirroring")} — ${bt("corrupted-tag", "Corrupted")} gear is confirmed to allow rune swaps.`
  }
];
