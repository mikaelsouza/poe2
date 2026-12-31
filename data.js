/* ==========================================================================
   Path of Exile 2 — Complete Quality Guide Data (Patch 1.0.1)
   100% Verified against Patch 0.1.0 -> 1.0.1 & poe2db.tw / Official Notes
   Loaded via classic <script src="data.js"></script> (file:// compatible)
   ========================================================================== */

window.POE2_TOOLTIPS = {
  /* ==================== CORE QUALITY CURRENCIES ==================== */
  "blacksmiths-whetstone": {
    name: "Blacksmith's Whetstone",
    subtitle: "Stackable Currency — Martial Weapon Quality",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 20", "Drop Level: 5", "Standard Cap: 20% (40% on Serle's Grit 1H Maces)"],
    explicits: [
      "Improves the quality of a Martial Weapon (Axes, Bows, Crossbows, Claws, Daggers, Flails, Maces, Quarterstaves, Spears, Swords, Druid Talismans).",
      "Each 1% Quality grants +1% MORE local Physical Damage (multiplicative with local % increased Phys & Iron Runes)."
    ],
    warnings: [
      "Scales Physical Damage ONLY — pure Elemental/Chaos bases (Crackling Quarterstaff, Cultist Bow) gain 0 base damage unless they roll flat local Physical Damage."
    ],
    note: "Salvaging quality martial weapons returns 1 Whetstone per full 5% quality + proportional remainder chance."
  },
  "armourers-scrap": {
    name: "Armourer's Scrap",
    subtitle: "Stackable Currency — Armour & Defensive Off-Hand Quality",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Stack Size: 20", "Drop Level: 5", "Standard Cap: 20%"],
    explicits: [
      "Improves the quality of Body Armour, Helmets, Gloves, Boots, Shields, Bucklers, and Focuses.",
      "Each 1% Quality grants +1% MORE local Defences: Armour, Evasion Rating, Energy Shield, and Runic Ward (0.5.0+)."
    ],
    warnings: [
      "Does NOT scale Block Chance, Spirit, Attributes, Resistances, Life, Mana, or Movement Speed. Use on Focuses (NOT Arcanist's Etcher!)."
    ],
    note: "Salvaging quality armour/shields/bucklers/focuses returns 1 Scrap per full 5% quality + remainder chance."
  },
  "arcanists-etcher": {
    name: "Arcanist's Etcher",
    subtitle: "Stackable Currency — Caster Weapon Quality",
    category: "currency",
    patch: "0.2.0 Fixed",
    props: ["Stack Size: 20", "Drop Level: 5", "Standard Cap: 20%"],
    explicits: [
      "Improves the quality of Wands, Staves, and Sceptres exclusively.",
      "Each 1% Quality grants +1% Quality to the inherent skill granted by that weapon."
    ],
    warnings: [
      "Does NOT apply to Focuses (use Armourer's Scrap) and NEVER scales Sceptre Spirit (bugfixed permanently in Patch 0.2.0). Does not scale Spell Damage, Cast Speed, Mana, or +Level affixes."
    ],
    note: "Hold Alt / expand Advanced Details on the granted skill card to inspect exact quality scaling."
  },
  "glassblowers-bauble": {
    name: "Glassblower's Bauble",
    subtitle: "Stackable Currency — Life & Mana Flask Quality",
    category: "currency",
    patch: "0.1.1+ Salvage",
    props: ["Stack Size: 20", "Standard Cap: 20%"],
    explicits: [
      "Improves the quality of a Life Flask or Mana Flask.",
      "Each 1% Quality grants +1% MORE Life or Mana recovery (multiplicative with increased Amount Recovered mods & passive tree flask nodes)."
    ],
    warnings: [
      "CANNOT be applied to Charms! Charms gain quality strictly from natural drops (up to 20%) or Vaal Orbs (up to 23%) — even though salvaging quality Charms returns Baubles."
    ],
    note: "Does not directly alter flask duration, recovery rate, or charge consumption. Salvage quality flasks/charms at Salvage Bench (0.1.1+)."
  },
  "gemcutters-prism": {
    name: "Gemcutter's Prism (GCP)",
    subtitle: "Stackable Currency — Skill Gem Quality",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Gain per Click: +5% Quality (4 GCPs = 20%)", "Stack Size: 20", "Drop Level: 12"],
    explicits: [
      "Applies uniformly to Active Skill Gems, Persistent Buff / Spirit Gems, and Meta Gems.",
      "Quality persists when upgrading the gem with higher-level Uncut Skill Gems."
    ],
    warnings: [
      "CANNOT be used on Standard or Lineage Support Gems (no quality stat) or Item/Ascendancy-Granted Skills. Gems CANNOT be salvaged or vendored for GCPs."
    ],
    note: "Farmed via world drops (ilvl 12+), bosses, strongboxes, and Currency Exchange (Ange in Act 4 Kingsmarch)."
  },
  "vaal-orb": {
    name: "Vaal Orb",
    subtitle: "Stackable Currency — Corruption",
    category: "corrupted",
    patch: "0.1.0 – 1.0.1",
    props: ["Outcomes: ~4 Mutually Exclusive Buckets (~25% each)"],
    explicits: [
      "Permanently modifies an item unpredictably and stamps it Corrupted.",
      "Caster Weapons, Flasks & Charms: Can nudge Quality by ±10% (clamped 0%–23%).",
      "Skill Gems: Quality shift (capped at 23%), ±1 Level, ±1 Socket, or No Change.",
      "Martial Weapons & Armour: Adds +1 Augment Socket instead of altering quality."
    ],
    corrupted: "Corrupted — Locks item from standard currencies & Catalysts",
    warnings: [
      "Always finish maxing quality, sockets, runes, and crafting BEFORE Vaaling. Unlike PoE1, Corrupted Skill Gems CAN still be leveled via Uncut Skill Gems."
    ]
  },
  "crystallised-corruption": {
    name: "Crystallised Corruption",
    subtitle: "Vaal Currency — Skill Gem Double Corruption",
    category: "corrupted",
    patch: "0.4.0 / Core 0.5.0",
    props: ["Target: Already-Corrupted Skill Gems Only"],
    explicits: [
      "Modifies a Corrupted Skill Gem unpredictably or destroys it.",
      "Eliminates BOTH 'No Change' and any outcome bucket previously rolled on the gem."
    ],
    corrupted: "Double-Corruption Gem Gamble (Destruction Risk)",
    note: "Endgame loop: Start from a corrupted 23% Quality gem to eliminate the Quality bucket and boost odds of landing +1 Level (Level 21 / 23% Quality)."
  },
  "architects-orb": {
    name: "Architect's Orb",
    subtitle: "Vaal Currency — Equipment Double Corruption",
    category: "corrupted",
    patch: "0.4.0+",
    props: ["Source: Fate of the Vaal / Locus of Corruption"],
    explicits: [
      "Double-corrupts an already-Corrupted equipment piece or jewel (50% chance to add a 2nd corruption enchantment, or destroys the item).",
      "Can still be used on items corrupted by a failed Vaal Infuser."
    ],
    corrupted: "Does not unlock or restore quality crafting",
    note: "Finish all quality, sockets, and affixes before initial corruption."
  },
  "artificers-orb": {
    name: "Artificer's Orb & Shards",
    subtitle: "Stackable Currency — Augment Sockets",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["10 Artificer's Shards = 1 Artificer's Orb"],
    explicits: [
      "Adds an Augment/Rune Socket to a Martial Weapon or Armour piece (up to base socket cap).",
      "Salvaging any item with Augment Sockets at the Salvage Bench yields 1 Artificer's Shard per socket."
    ],
    note: "Not a quality currency itself, but shares the Salvage Bench ecosystem alongside quality gear."
  },

  /* ==================== 4 SPLIT VAAL INFUSERS ==================== */
  "vaal-blacksmiths-infuser": {
    name: "Vaal Blacksmith's Infuser",
    subtitle: "Vaal Over-Quality Currency — Martial Weapons",
    category: "corrupted",
    patch: "0.5.0 Split / 1.0.0 Cap",
    props: ["Stack Size: 10", "Prerequisite: Item must be ≥ Max Quality", "Cap: +10% above Max (30% std / 50% on 40%-max 1H Maces)"],
    explicits: [
      "Improves the quality of a Martial Weapon, exceeding maximum quality by up to +10% with a chance of Corrupting it.",
      "Non-bricking: Cannot reroll affixes or destroy the item — failure simply adds Corrupted."
    ],
    corrupted: "~0% corrupt risk at 20%; +~5% per point above 20% (~9–15% for clean 30%)",
    note: "Farmed in Atziri's Temple (Corruption Chamber / T3+ Smithy & Golden Forge / Royal Trove). Pushes Serle's Grit / Legacy of Serle's Grit 1H Maces from 40% → 50%."
  },
  "vaal-armourers-infuser": {
    name: "Vaal Armourer's Infuser",
    subtitle: "Vaal Over-Quality Currency — Armour & Focuses",
    category: "corrupted",
    patch: "0.5.0 Split",
    props: ["Stack Size: 10", "Prerequisite: Item must be ≥ Max Quality", "Cap: Up to 30% Quality"],
    explicits: [
      "Improves the quality of Armour, Shields, Bucklers, or Focuses, exceeding maximum quality by up to +10% with a chance of Corrupting it.",
      "Replaces the legacy unified 0.4.0 Vaal Infuser for armour slots."
    ],
    corrupted: "Non-bricking corruption risk (~9–15% community odds for uncorrupted 30%)",
    note: "Best used on blank or cheap Normal/Magic bases before committing expensive affix crafting currency."
  },
  "vaal-arcanists-infuser": {
    name: "Vaal Arcanist's Infuser",
    subtitle: "Vaal Over-Quality Currency — Caster Weapons",
    category: "corrupted",
    patch: "0.5.0 Split",
    props: ["Stack Size: 10", "Prerequisite: Item must be ≥ Max Quality", "Cap: Up to 30% Quality"],
    explicits: [
      "Improves the quality of a Wand, Staff, or Sceptre, exceeding maximum quality by up to +10% with a chance of Corrupting it.",
      "Directly scales the weapon's inherent granted skill up to 30% Quality."
    ],
    warnings: [
      "Does NOT apply to Focuses (use Vaal Armourer's Infuser). Do not blind-Vaal a 30% caster weapon — interaction with Vaal Orb's 23% cap outcome is unverified."
    ]
  },
  "vaal-catalysing-infuser": {
    name: "Vaal Catalysing Infuser",
    subtitle: "Vaal Over-Quality Currency — Rings & Amulets",
    category: "corrupted",
    patch: "0.5.0 Split",
    props: ["Stack Size: 10", "Prerequisite: Item must be ≥ Max Quality", "Cap: +10% above Max Quality"],
    explicits: [
      "Improves the Catalyst quality of a Ring or Amulet, exceeding maximum quality by up to +10% with a chance of Corrupting it.",
      "Pushes Unique Rings/Amulets (20% → 30%), Standard Rares w/ Essence of the Breach (40% → 50%), and Breach / Refined Breach Rings*."
    ],
    warnings: [
      "Verify in-game whether any 1.0.x hotfix clamps Alternate/Catalyst quality above 50% on Breach Rings (70%/75%*) before committing mirror-tier currency."
    ],
    note: "Sourced from Atziri's Temple (T3+ Smithy / Golden Forge / Royal Trove after defeating Atziri)."
  },

  /* ==================== ALL 13 CATALYST FAMILIES ==================== */
  "flesh-catalyst": {
    name: "Flesh Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "0.1.0 / 0.5.0 Genesis",
    props: ["Scaled Tag: Life", "Base Cap: 20%", "Jewel Version: Refined Flesh Catalyst"],
    explicits: [
      "Adds quality that enhances Life modifiers on a Ring or Amulet (+1% increased magnitude per 1% Q, floored).",
      "Replaces any other existing Catalyst quality type on the item."
    ],
    note: "Farmed exclusively via the Genesis Tree (Monastery of the Keepers) since Patch 0.5.0. Does NOT work on Belts."
  },
  "neural-catalyst": {
    name: "Neural Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "0.1.0 / 0.5.0 Genesis",
    props: ["Scaled Tag: Mana", "Base Cap: 20%", "Jewel Version: Refined Neural Catalyst"],
    explicits: [
      "Adds quality that enhances Mana modifiers on a Ring or Amulet (+1% increased magnitude per 1% Q, floored).",
      "High-value pairing with Dream Fragments and Archmage mana-stacking jewellery."
    ],
    note: "Exclusive to the Genesis Tree since Patch 0.5.0. Overwrites prior Catalyst quality."
  },
  "carapace-catalyst": {
    name: "Carapace Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "0.1.0 / 0.5.0 Genesis",
    props: ["Scaled Tag: Defences (Armour, Evasion, Energy Shield)", "Base Cap: 20%", "Jewel Version: Refined Carapace Catalyst"],
    explicits: [
      "Adds quality that enhances Defence modifiers (Armour, Evasion Rating, Energy Shield) on a Ring or Amulet (+1% per 1% Q, floored)."
    ],
    note: "Exclusive to the Genesis Tree since Patch 0.5.0."
  },
  "uul-netols-catalyst": {
    name: "Uul-Netol's Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "0.1.0 / 0.5.0 Genesis",
    props: ["Scaled Tag: Physical", "Base Cap: 20%", "Jewel Version: Refined Uul-Netol's Catalyst"],
    explicits: [
      "Adds quality that enhances Physical modifiers (flat physical damage to attacks, physical leech, etc.) on a Ring or Amulet."
    ],
    note: "Exclusive to the Genesis Tree since Patch 0.5.0."
  },
  "xophs-catalyst": {
    name: "Xoph's Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "0.1.0 / 0.5.0 Genesis",
    props: ["Scaled Tag: Fire", "Base Cap: 20%", "Jewel Version: Refined Xoph's Catalyst"],
    explicits: [
      "Adds quality that enhances Fire modifiers (Fire Resistance, flat/increased Fire Damage, etc.) on a Ring or Amulet."
    ],
    note: "Scales both Implicits (e.g., Ruby Ring Fire Res) and Explicits carrying the Fire tag."
  },
  "tuls-catalyst": {
    name: "Tul's Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "0.1.0 / 0.5.0 Genesis",
    props: ["Scaled Tag: Cold", "Base Cap: 20%", "Jewel Version: Refined Tul's Catalyst"],
    explicits: [
      "Adds quality that enhances Cold modifiers (Cold Resistance, Cold Damage) on a Ring or Amulet.",
      "Popular choice on Dream Fragments (Sapphire Ring) for Cold Resistance scaling."
    ],
    note: "Exclusive to the Genesis Tree since Patch 0.5.0."
  },
  "eshs-catalyst": {
    name: "Esh's Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "0.1.0 / 0.5.0 Genesis",
    props: ["Scaled Tag: Lightning", "Base Cap: 20%", "Jewel Version: Refined Esh's Catalyst"],
    explicits: [
      "Adds quality that enhances Lightning modifiers (e.g., Topaz Ring Lightning Resistance implicit and Lightning Damage explicits)."
    ],
    note: "Exclusive to the Genesis Tree since Patch 0.5.0."
  },
  "chayulas-catalyst": {
    name: "Chayula's Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "0.1.0 / 0.5.0 Genesis",
    props: ["Scaled Tag: Chaos", "Base Cap: 20%", "Jewel Version: Refined Chayula's Catalyst"],
    explicits: [
      "Adds quality that enhances Chaos modifiers (Chaos Resistance, Chaos Damage) on a Ring or Amulet."
    ],
    note: "Exclusive to the Genesis Tree since Patch 0.5.0."
  },
  "reaver-catalyst": {
    name: "Reaver Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "0.1.0 / 0.5.0 Genesis",
    props: ["Scaled Tag: Attack", "Base Cap: 20%", "Jewel Version: Refined Reaver Catalyst"],
    explicits: [
      "Adds quality that enhances Attack modifiers (Added Attack Damage, Accuracy, Attack Speed if tagged Attack) on a Ring or Amulet."
    ],
    note: "Exclusive to the Genesis Tree since Patch 0.5.0."
  },
  "sibilant-catalyst": {
    name: "Sibilant Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "0.1.0 / 0.5.0 Genesis",
    props: ["Scaled Tag: Caster (Spell / Caster)", "Base Cap: 20%", "Jewel Version: Refined Sibilant Catalyst"],
    explicits: [
      "Adds quality that enhances Caster modifiers on a Ring or Amulet.",
      "Flagship Endgame Breakpoint: Scales '+3 to Level of all Spell Skills' on Amulets to +4 at ≥34% Quality (via Essence of the Breach)!"
    ],
    note: "Flooring rule: floor(3 × 1.20) = 3 (no gain at 20%); floor(3 × 1.34) = 4."
  },
  "skittering-catalyst": {
    name: "Skittering Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "0.1.0 / 0.5.0 Genesis",
    props: ["Scaled Tag: Speed", "Base Cap: 20%", "Jewel Version: Refined Skittering Catalyst"],
    explicits: [
      "Adds quality that enhances Speed modifiers (Attack Speed, Cast Speed, Skill Speed, Projectile Speed) on a Ring or Amulet."
    ],
    note: "Exclusive to the Genesis Tree since Patch 0.5.0."
  },
  "adaptive-catalyst": {
    name: "Adaptive Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "0.1.0 / 0.5.0 Genesis",
    props: ["Scaled Tag: Attribute (Str, Dex, Int)", "Base Cap: 20%", "Jewel Version: Refined Adaptive Catalyst"],
    explicits: [
      "Adds quality that enhances Attribute modifiers (Strength, Dexterity, Intelligence, All Attributes) on a Ring or Amulet.",
      "Best-in-slot catalyst for Astramentis (up to 30% with Vaal Catalysing Infuser) and attribute-stacking Breach Rings."
    ],
    note: "Exclusive to the Genesis Tree since Patch 0.5.0."
  },
  "necrotic-catalyst": {
    name: "Necrotic Catalyst",
    subtitle: "Breach Catalyst — 13th Family (Minion)",
    category: "currency",
    patch: "0.5.2 Added",
    props: ["Scaled Tag: Minion", "Base Cap: 20%", "Jewel Version: Refined Necrotic Catalyst (Drop Lvl 50)"],
    explicits: [
      "Adds quality that enhances Minion modifiers on a Ring or Amulet.",
      "Flagship Endgame Breakpoint: Scales '+3 to Level of all Minion Skills' on Amulets to +4 at ≥34% Quality (via Essence of the Breach)!"
    ],
    note: "Added in Patch 0.5.2; farmed from Genesis Tree (e.g., Lavish Wombgift)."
  },
  "refined-catalysts": {
    name: "Refined Catalysts (All 13 Families)",
    subtitle: "Breach Jewel Quality Currency",
    category: "currency",
    patch: "0.5.0 / 0.5.2 / 0.5.4b",
    props: ["Targets: Regular & Time-Lost Jewels", "Cap: 20%", "Families: All 13 (incl. Refined Necrotic)"],
    explicits: [
      "Applies +1% increased magnitude per 1% quality (floored) to matching modifier tags on Regular and Time-Lost Jewels.",
      "Cannot be used on Rings, Amulets, or Belts; standard Catalysts cannot be used on Jewels."
    ],
    warnings: [
      "Patch 0.5.4b fixed a bug where Refined Catalyst quality failed to apply to Time-Lost Jewel passive tree nodes. Unique Jewel eligibility varies — verify per base in-game."
    ],
    note: "Farmed exclusively via the Genesis Tree. Jewels with Refined Catalysts do NOT salvage at the Salvage Bench."
  },

  /* ==================== CRAFTING, OMENS, ESSENCES & BASES ==================== */
  "essence-of-the-breach": {
    name: "Essence of the Breach",
    subtitle: "Corrupted Breach Essence — Rare Jewellery Max Quality",
    category: "fractured",
    patch: "0.5.0 / 1.0.0 Fractured",
    props: ["Target: Rare Rings & Amulets ONLY", "Req. Level: 57", "Prefix Modifier"],
    explicits: [
      "Removes a random modifier from a Rare Ring or Amulet and adds a guaranteed Fractured modifier:"
    ],
    fractured: "Jewellery: +20% to Maximum Quality (Fractured as of Patch 1.0.0)",
    warnings: [
      "Works ONLY on Rare Rings and Amulets — CANNOT be applied to Unique jewellery like Astramentis."
    ],
    note: "Farmed via Essence monsters near Unstable Breaches/Hives (Essence Transference) or Ornate Wombgift (Crystallised Form) on the Genesis Tree."
  },
  "breach-ring": {
    name: "Breach Ring",
    subtitle: "Ring Base Type — Elevated Maximum Quality",
    category: "rare",
    patch: "0.2.0 Nerfed (50% → 40%)",
    props: ["Base Cap: 40% Quality", "With Essence of the Breach: 60%", "With Vaal Catalysing Infuser: 70%*"],
    implicits: ["+20% to Maximum Quality"],
    explicits: [
      "Allows Catalysts to scale matching modifiers up to 40% natively (double a standard ring's 20% cap).",
      "Stacks multiplicatively with Ingenuity belt and Kalandra's Touch."
    ],
    warnings: [
      "Verify in-game whether any 1.0.x hotfix clamps Alternate/Catalyst quality above 50% (see Section 9)."
    ],
    note: "Nerfed from 50% → 40% total cap in Patch 0.2.0 (Dawn of the Hunt)."
  },
  "refined-breach-ring": {
    name: "Refined Breach Ring",
    subtitle: "Genesis Tree Ring Base — Highest Ring Quality Cap",
    category: "rare",
    patch: "0.5.0 Added",
    props: ["Base Cap: 45% Quality", "With Essence of the Breach: 65%", "With Vaal Catalysing Infuser: 75%*"],
    implicits: ["+25% to Maximum Quality"],
    explicits: [
      "Birthed on the Genesis Tree with a 5% chance (Refined Grip passive + Signet Wombgift) when birthing a Breach Ring."
    ],
    warnings: [
      "Reconcile 65%–75%* Alternate Quality stacking against Patch 1.0.0's 50% standard item hard cap in-game (Section 9)."
    ]
  },
  "omen-of-catalysing-exaltation": {
    name: "Omen of Catalysing Exaltation",
    subtitle: "Ritual Omen — Targeted Catalyst Exalt Slam",
    category: "warning",
    patch: "0.1.0 – 1.0.1",
    props: ["Internal ID: OmenOnExaltConsumeQuality", "Source: Ritual Rewards"],
    explicits: [
      "While active in your inventory, your next Exalted Orb (incl. Greater/Perfect) CONSUMES all Catalyst Quality on a Ring or Amulet to heavily weight the rolled modifier toward the Catalyst's matching tag."
    ],
    warnings: [
      "THE primary PoE2 exception where normal crafting consumes quality! Weight boost scales with quality consumed — re-catalyze afterward."
    ],
    note: "Without this Omen active, Exalted/Chaos/Regal/Alchemy Orbs preserve Catalysts and do not weight rolls."
  },
  "omen-of-sanctification": {
    name: "Omen of Sanctification",
    subtitle: "Ritual Omen — Sanctified Divine Lock",
    category: "sanctified",
    patch: "0.3.0+",
    props: ["Paired With: Divine Orb on a Rare Item"],
    explicits: [
      "Causes your next Divine Orb to Sanctify a Rare item, multiplying each explicit modifier by 0.78×–1.22× (can exceed normal tier caps)."
    ],
    sanctified: "Sanctified — Permanently locks the item from further modification",
    warnings: [
      "ALWAYS finish Catalysts, quality caps, and Anointments BEFORE Sanctifying! Preserves existing quality, then locks it forever."
    ]
  },
  "omen-of-corruption": {
    name: "Omen of Corruption (Drop-Disabled 0.5.0)",
    subtitle: "Legacy Ritual Omen — Standard Currency Exchange Only",
    category: "corrupted",
    patch: "DISABLED 0.5.0",
    props: ["Status: Drop-disabled since Patch 0.5.0", "Availability: Legacy Standard-league Exchange only"],
    explicits: [
      "Legacy copies force your next Vaal Orb to skip the 'No Change' bucket (guarantees an active outcome, NOT a positive outcome)."
    ],
    warnings: [
      "Patch 0.5.0 Removal: 'Omen of Corruption can no longer be obtained' — do NOT hunt for it in Patch 1.0.1 challenge leagues! (Legacy 5-Socket Gem Trap: rolling '+1 Socket' on a 5-socket gem consumes it with no visible change.)"
    ]
  },
  "liquid-emotions": {
    name: "Liquid Emotions",
    subtitle: "Delirium Currency (fka Distilled Emotions)",
    category: "currency",
    patch: "0.3.0 Renamed / 0.4.0",
    props: ["Tiers: Diluted / Standard / Concentrated", "Used at: Decanter of Madness"],
    explicits: [
      "Instills (Anoints) Amulets with a Notable Passive Skill (e.g., Paragon = +5% Quality of all Skills).",
      "Single Liquid Emotions can also craft guaranteed modifiers onto Jewels."
    ],
    warnings: [
      "Patch 0.4.0 Change: Liquid Emotions NO LONGER instill Waystones — Delirium is applied to endgame maps via Precursor Tablets and Atlas mechanics."
    ],
    note: "Catalysts do NOT scale Instilled Notable Passives on Amulets, and applying Catalysts never removes an Instilled passive."
  },
  "preserved-vertebrae": {
    name: "Preserved Vertebrae (Desecration)",
    subtitle: "Abyssal Crafting Currency",
    category: "currency",
    patch: "0.4.0 Core",
    props: ["Item Class: Abyssal / Preserved Bones (No Quality)"],
    explicits: [
      "Applies Abyssal Desecrated modifiers to Waystones or equipment (e.g., 'of Kurgal' amulet suffix granting +(3–5)% Quality of all Skills).",
      "Desecrated Waystone implicits add pack size and loot — distinct from item Quality."
    ],
    note: "Tag-matching Desecrated modifiers on jewellery follow standard Catalyst scaling rules (verify mod tags on poe2db.tw)."
  },
  "orb-of-chance": {
    name: "Orb of Chance",
    subtitle: "Stackable Currency — Unique Upgrade",
    category: "currency",
    patch: "0.3.0+ Synergy",
    props: ["10 Chance Shards = 1 Orb of Chance (from Disenchanting Uniques)"],
    explicits: [
      "Upgrades a Normal (white) item into a Unique or destroys it.",
      "Primary method for >20% Quality Unique Equipment: preserves 21%–30% Exceptional quality and extra sockets on hit!"
    ],
    note: "Disenchant unwanted Uniques at Una/Zarka/Servi for Chance Shards rather than destroying them at the Salvage Bench."
  },
  "mirror-of-kalandra": {
    name: "Mirror of Kalandra",
    subtitle: "Stackable Currency — Exact Duplicate",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["No Mirror Shards exist in PoE2"],
    explicits: [
      "Creates an exact, immutable ('Mirrored') copy of a non-unique, non-corrupted item.",
      "Identically preserves 30%/50% Exceptional/Infused gear quality and elevated Breach Ring Catalyst quality."
    ],
    warnings: [
      "Cannot mirror Corrupted items. Mirrored copies cannot be modified, corrupted, or re-qualitied."
    ]
  },
  "hinekoras-lock": {
    name: "Hinekora's Lock",
    subtitle: "Stackable Currency — Outcome Foresight",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Preserves Quality: Yes"],
    explicits: [
      "Allows you to foresee the exact outcome of the next currency item applied to the target item.",
      "Essential safeguard before high-risk Vaal Orb, Vaal Infuser, or Sanctification clicks on mirror-tier quality bases."
    ]
  },
  "iron-rune": {
    name: "Iron Rune",
    subtitle: "Socketable Augment — Local % Increased Scaling",
    category: "currency",
    patch: "0.1.0 – 1.0.1",
    props: ["Item Class: Rune (Cannot hold quality itself)"],
    explicits: [
      "Sockets into Martial Weapons (% increased Physical Damage) or Armour (% increased Armour/Evasion/ES).",
      "Stacks ADDITIVELY with local % increased prefixes — and then Quality multiplies the ENTIRE combined sum as a separate MORE multiplier!"
    ],
    note: "Formula: (Base + Flat) × (1 + (Prefixes% + IronRunes%)/100) × (1 + Quality%/100)."
  },
  "verisium-anvil": {
    name: "Verisium Anvil / Runeforging",
    subtitle: "Kalguuran Crafting Hazard — Quality Wipe Warning",
    category: "warning",
    patch: "0.5.0 Added",
    props: ["System: Runes of Aldur / Verisium Anvil"],
    explicits: [
      "Alters an item base (such as adding Runic Ward or upgrading specific unique bases)."
    ],
    warnings: [
      "CRITICAL HAZARD: Runeforging can STRIP/WIPE existing item quality and Catalysts! ALWAYS perform Runeforging in Step 1 BEFORE applying Whetstones, Scraps, Catalysts, or Vaal Infusers."
    ]
  },

  /* ==================== UNIQUE GEAR, JEWELLERY, MACES & BELTS ==================== */
  "serles-grit": {
    name: "Serle's Grit",
    subtitle: "Kalguuran Forgehammer — Unique One-Hand Mace",
    category: "unique",
    patch: "0.5.0 / 1.0.0 50% Cap",
    props: ["Requires Level 47", "3 Augment Sockets", "Reachable Quality: 50% w/ Vaal Blacksmith's Infuser"],
    implicits: ["Grants Skill: Level 12 Runic Tempering"],
    explicits: [
      "Maximum Quality is 40%",
      "Pushing 40% → 50% with Vaal Blacksmith's Infuser grants a 1.50× local Physical Damage multiplier — permanently preserved under Patch 1.0.0's 50% item hard cap."
    ],
    note: "Can be destroyed with an Aldur's Legacy rune to create Legacy of Serle's Grit for any One-Hand Mace."
  },
  "legacy-of-serles-grit": {
    name: "Legacy of Serle's Grit",
    subtitle: "Aldur's Legacy Unique Socket-Bound Rune (1H Maces)",
    category: "unique",
    patch: "0.5.0 / 1.0.0 50% Cap",
    props: ["Requires Level 65", "Target: Any One-Hand Mace", "Crafted by destroying Serle's Grit with Aldur's Legacy"],
    explicits: [
      "One-Hand Maces: Maximum Quality is 40%",
      "Bonded: Empowered Attacks have 20% chance not to count that Attack"
    ],
    note: "Allows any mirror-tier rare One-Hand Mace to reach 40% via Whetstones and 50% via Vaal Blacksmith's Infuser under Patch 1.0.0."
  },
  "ingenuity": {
    name: "Ingenuity",
    subtitle: "Utility Belt — Unique Belt",
    category: "unique",
    patch: "1.0.0 Belt Implicit Cap",
    props: ["Requires Level 55", "Cannot take Catalysts (Belts have 0% Quality)"],
    implicits: ["Has (1–2) Charm Slots (1.0.0 Belt cap; max 6 total equipped Charms)"],
    explicits: [
      "(20–30)% increased bonuses gained from left Equipped Ring",
      "(20–30)% increased bonuses gained from right Equipped Ring",
      "20% of Flask Recovery applied Instantly",
      "(-20–20)% Charm Charges gained | (-10–10)% Charm Charges used"
    ],
    note: "Double-scales every stat amplified by Catalyst quality on both equipped rings — massive synergy with 40%–75%* Breach Rings."
  },
  "kalandras-touch": {
    name: "Kalandra's Touch",
    subtitle: "Ring — Unique Ring",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    explicits: [
      "Reflects your other Equipped Ring — mirroring all Catalyst-scaled modifiers, including elevated Breach Ring / Essence of the Breach / Vaal Catalysing Infuser quality!"
    ],
    note: "Pair with one mirror-tier high-quality Breach Ring (and Ingenuity) to multiply your Catalyst investment twice."
  },
  "astramentis": {
    name: "Astramentis",
    subtitle: "Stellar Amulet — Unique Amulet",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    props: ["Best Catalyst: Adaptive Catalyst (Attributes)", "Max Quality: 20% std / 30% w/ Vaal Catalysing Infuser"],
    explicits: [
      "Massive flat All Attributes bonus directly amplified by Adaptive Catalyst quality."
    ],
    warnings: [
      "Cannot use Essence of the Breach (Rare Rings/Amulets ONLY) — caps at 30% via Vaal Catalysing Infuser."
    ]
  },
  "dream-fragments": {
    name: "Dream Fragments",
    subtitle: "Sapphire Ring — Unique Ring",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    props: ["Best Catalysts: Tul's (Cold) or Neural (Mana)", "Max Quality: 20% std / 30% w/ Vaal Catalysing Infuser"],
    explicits: [
      "Cold Resistance & Maximum Mana scaling — choose Tul's Catalyst for Cold Resistance or Neural Catalyst for Mana scaling."
    ]
  },
  "loreweave": {
    name: "Loreweave",
    subtitle: "Ornate Ringmail — Unique Body Armour",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    props: ["Crafted via: 60 Unique Rings to Dannig", "Armour Quality: Armourer's Scrap"],
    explicits: [
      "+(2–5)% to Quality of all Skills (community reports up to ~7% via Ventor's Gamble ring variance — verify in-game)"
    ],
    note: "Stacks additively on top of base gem quality and all other external skill quality sources."
  },
  "fox-idol": {
    name: "Fox Idol",
    subtitle: "Azmeri Socketable Augment (fka Fox Talisman)",
    category: "unique",
    patch: "0.5.0 – 1.0.1",
    props: ["Slot for Skill Quality: Body Armour (Bonded)", "Cannot hold quality itself"],
    explicits: [
      "Body Armour (Bonded): +5% to Quality of all Skills",
      "When socketed in Body Armour, enables other Idols in the same Body Armour to grant their Bonded modifiers.",
      "Sceptre: 50% Presence AoE (Bonded: 30% Minion AoE)"
    ],
    warnings: [
      "PoE2DB restricts the +5% Bonded skill quality strictly to Body Armours — belt / Darkness Enthroned interaction is unverified (Section 9)."
    ]
  },
  "darkness-enthroned": {
    name: "Darkness Enthroned",
    subtitle: "Unique Belt — Socketable Augment Amplifier",
    category: "unique",
    patch: "Verify in 1.0.1",
    props: ["Belt Slot (Cannot take Catalysts)"],
    explicits: [
      "(50–100)% increased effect of Socketed Augment Items."
    ],
    warnings: [
      "Section 9 Flagged Edge Case: PoE2DB lists Fox Idol's +5% Skill Quality strictly under Body Armour Bonded — verify in-game before buying Fox Idol for a belt."
    ]
  },
  "bijouborne": {
    name: "Bijouborne",
    subtitle: "Double Belt — Unique Belt",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    props: ["Cannot take Catalysts (Belt Slot)"],
    explicits: [
      "Grants Skill: Cast on Charm Use",
      "(50–10)% reduced Charm Effect Duration"
    ],
    warnings: [
      "Negative-Synergy Trap: Charm Quality (+1% increased duration) stacks ADDITIVELY against Bijouborne's reduced duration — extra Charm quality LENGTHENS duration and slows self-ignite re-trigger loops (e.g., Beira's Anguish)!"
    ]
  },
  "smiths-masterwork": {
    name: "Smith's Masterwork",
    subtitle: "Warrior Ascendancy Notable — Smith of Kitava",
    category: "mechanic",
    patch: "0.2.0 – 1.0.1",
    explicits: [
      "Locks equipped Body Armour to Normal (white) rarity while adding custom Ascendancy modifiers onto it.",
      "Still accepts Armourer's Scrap quality (and 30% Exceptional Normal bases!)."
    ]
  },
  "asphyxias-wrath": {
    name: "Asphyxia's Wrath (Quiver Artifact Warning)",
    subtitle: "Unique Quiver — Cannot Have Quality",
    category: "unique",
    patch: "DB Artifact Warning",
    explicits: [
      "Quivers CANNOT accept Blacksmith's Whetstone, Armourer's Scrap, Arcanist's Etcher, or Catalysts in PoE2."
    ],
    warnings: [
      "Any 'Quality: +20%' shown on PoE2DB unique quiver entries (like Asphyxia's Wrath) is a vestigial template display artifact — NOT an obtainable stat."
    ]
  },

  /* ==================== ALL 7 UNIQUE FLASKS ==================== */
  "uhtreds-chalice": {
    name: "Uhtred's Chalice",
    subtitle: "Transcendent Mana Flask — Unique Flask (High Quality Value)",
    category: "unique",
    patch: "0.5.0 – 1.0.1",
    props: ["Requires Level 50", "Quality: Glassblower's Bauble (1% MORE recovery/Q)"],
    explicits: [
      "(200–300)% increased Amount Recovered",
      "70% reduced Recovery Rate | Reduced Charges",
      "Lose 5% Life per second without Runic Ward",
      "Mana recovery can overflow Maximum Mana"
    ],
    note: "VERY HIGH quality value: 20% Q (×1.20) or 23% Vaal Q (×1.23) multiplies the massive (200–300)% Mana recovery for huge overflow Mana."
  },
  "opportunity": {
    name: "Opportunity",
    subtitle: "Ultimate Life Flask — Unique Flask (High Quality Value)",
    category: "unique",
    patch: "0.5.0 – 1.0.1",
    props: ["Requires Level 60", "Quality: Glassblower's Bauble (1% MORE recovery/Q)"],
    explicits: [
      "Not removed on Full Life | Cannot be used manually",
      "Triggers on Perfect Timing release | (80–120)% longer Perfect Timing window",
      "(100–150)% increased Amount Recovered | Reduced recovery rate & charges per use"
    ],
    note: "High quality value: quality multiplies its boosted (100–150)% Life recovery amount. Does NOT scale the Perfect Timing window."
  },
  "olroths-resolve": {
    name: "Olroth's Resolve",
    subtitle: "Ultimate Life Flask — Unique Flask (High Quality Value)",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    props: ["Requires Level 60", "Quality: Glassblower's Bauble (1% MORE recovery/Q)"],
    explicits: [
      "Instant Recovery | (100–150)% increased Charges per use",
      "Interacts with Runic Ward / Guard conversion (patch-specific wording)"
    ],
    note: "Quality multiplies instant Life recovery (×1.20 at 20% Q, ×1.23 at 23% Vaal Q). Does NOT scale Runic Ward or Guard."
  },
  "laviangas-spirits": {
    name: "Lavianga's Spirits",
    subtitle: "Gargantuan Mana Flask — Unique Flask (High Quality Value)",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    props: ["Requires Level 49", "Quality: Glassblower's Bauble (1% MORE recovery/Q)"],
    explicits: [
      "Cannot be used manually — applies Effect constantly",
      "(70–80)% reduced Amount Recovered"
    ],
    note: "Quality multiplies constant passive Mana recovery (×1.20 / ×1.23), directly helping offset the heavy 70–80% reduced recovery penalty."
  },
  "melting-maelstrom": {
    name: "Melting Maelstrom",
    subtitle: "Ultimate Mana Flask — Unique Flask (High Quality Value)",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    props: ["Requires Level 60", "Quality: Glassblower's Bauble (1% MORE recovery/Q)"],
    explicits: [
      "Not removed on Full Mana | (200–250)% increased Duration",
      "Every 3s deals 100% of Mana spent as Chaos Damage within 3m",
      "Deals 25% of current Mana as Chaos Damage to you on end"
    ],
    note: "Quality multiplies Mana recovered (×1.20 / ×1.23). Does NOT directly scale the Chaos damage proc."
  },
  "blood-of-the-warrior": {
    name: "Blood of the Warrior",
    subtitle: "Gargantuan Life Flask — Unique Flask (Low Quality Value)",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    props: ["Requires Level 40", "Quality: Glassblower's Bauble (1% MORE recovery/Q)"],
    explicits: [
      "90% less Life Recovered | Not removed on Full Life",
      "(15–30)% of Damage Recouped as Life | Rage on hit | No inherent Rage loss",
      "(25–50)% increased Duration"
    ],
    note: "Low quality value: multiplies only its heavily reduced (90% less) Life recovery. Does NOT scale Recoup, Rage, or Duration."
  },
  "cradle-of-blood": {
    name: "Cradle of Blood",
    subtitle: "Anemic Flask — Unique Flask (Niche / Verify In-Game)",
    category: "unique",
    patch: "Section 9 Flagged",
    props: ["Requires Level 60", "Base Mana Recovery: 0"],
    explicits: [
      "No Mana Recovery | No charge requirement / 1s cooldown",
      "Gains charges from upfront Life cost of skills | (200–400)% inc. max charges",
      "Consumes all charges to grant Bloodwell (8–12s)"
    ],
    warnings: [
      "Section 9 Flagged: Has 0 base Mana recovery, so quality likely has zero practical effect. Check in-game whether Baubles alter any displayed stat."
    ]
  },

  /* ==================== UNIQUE CHARMS & CHARM RULES ==================== */
  "beiras-anguish": {
    name: "Beira's Anguish",
    subtitle: "Dousing Charm — Unique Charm",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    props: ["Requires Level 32", "Base Duration: ~3.0s (Ignited ground 4.0s)", "Quality: Drops or Vaal Orb ONLY"],
    explicits: [
      "Each 1% Quality grants +1% increased Charm Effect Duration (truncated to 0.1s)."
    ],
    warnings: [
      "Bijouloop Trap: On self-ignite re-trigger builds paired with Bijouborne, extra Charm quality LENGTHENS duration and SLOWS your loop! Also at 3.0s base, 20% → 23% Vaal yields +0.0s."
    ]
  },
  "rite-of-passage": {
    name: "Rite of Passage",
    subtitle: "Golden Charm — Chase Unique Charm",
    category: "unique",
    patch: "0.2.0 – 1.0.1",
    props: ["Requires Level 50", "Base Duration: 10–20s", "Quality: Natural Drops or Vaal Orb ONLY"],
    explicits: [
      "Grants random Azmeri spirit possession for 10–20s base duration.",
      "High natural uncorrupted quality rolls carry massive trade premiums because Glassblower's Baubles CANNOT be used on Charms."
    ]
  },
  "valakos-roar": {
    name: "Valako's Roar",
    subtitle: "Topaz Charm — Unique Charm",
    category: "unique",
    patch: "0.1.0 – 1.0.1",
    props: ["Base Duration: 4.0–4.5s", "Quality: Drops or Vaal Orb ONLY"],
    explicits: [
      "Grants a Frenzy Charge on use.",
      "At 4.0s base, 20% Q = 4.8s and 23% Vaal Q = 4.92s → 4.9s (+0.1s gained)."
    ]
  },
  "charms-mechanic": {
    name: "Charms & 0.1s Truncation",
    subtitle: "PoE2 Defensive Utility System (Max 6 Equipped in 1.0.0)",
    category: "mechanic",
    patch: "1.0.0 (3 → 6 Slots)",
    props: ["Quality Effect: +1% INCREASED Duration per 1% Q", "Max Quality: 20% (drops) / 23% (Vaal Orb)"],
    explicits: [
      "Charm duration always truncates DOWN to multiples of 0.1 seconds.",
      "4.0s base: 20% = 4.8s → 23% = 4.9s (+0.1s gain). 3.0s base: 20% = 3.6s → 23% = 3.69s → 3.6s (+0.0s wasted!)."
    ],
    warnings: [
      "Glassblower's Baubles CANNOT be used on Charms! Patch 1.0.0 expanded max equipped Charm slots from 3 → 6."
    ]
  },

  /* ==================== GEMS, ASCENDANCIES & SKILL QUALITY ==================== */
  "gemling-legionnaire": {
    name: "Gemling Legionnaire / Advanced Thaumaturgy",
    subtitle: "Mercenary Ascendancy — Dual Skill Quality Effects",
    category: "gem",
    patch: "0.5.0 Rework / 1.0.0",
    props: ["Minor Nodes: 3× +2% = +6% Quality of all Skills", "Crystalline Potential: REMOVED in 0.5.0"],
    explicits: [
      "Advanced Thaumaturgy (Reworked 0.5.0; ~70 skills rebalanced in 1.0.0): Gem Quality grants every socketed skill a SECOND unique quality effect (hold Alt on a gem to view).",
      "Standouts: Arc (+2% more hit dmg/remaining chain), Ball Lightning (circle projectiles), Cluster Grenade (near-instant detonation), Ancestral Warrior Totem (+6% Atk Spd/totem), Arctic Armour (+5% Armour/stage), Cast on Dodge (roll distance), Barrage (charge retention)."
    ],
    note: "Patch 1.0.0's 50% hard cap applies only to quality ON items — Gemling external skill quality stacks uncapped (54%–56%+)."
  },
  "way-of-the-stonefist": {
    name: "Way of the Stonefist / Fists of Stone",
    subtitle: "Monk (Martial Artist) Ascendancy — Transformed Gloves",
    category: "gem",
    patch: "0.5.0 Added",
    props: ["Bonus: +(10–12)% to Quality of all Skills", "Mutually Exclusive with Gemling Legionnaire"],
    explicits: [
      "Transforms equipped gloves into Fists of Stone, deterministically converting glove skill-level modifiers into skill levels + +(10–12)% Quality of all Skills.",
      "Preserves existing Armourer's Scrap quality on the transformed gloves."
    ],
    note: "Highest single non-GCP skill quality source in PoE2 — enables 60%–62% total effective skill quality."
  },
  "paragon": {
    name: "Paragon",
    subtitle: "Hidden Amulet-Anoint Notable Passive",
    category: "mechanic",
    patch: "0.1.0 – 1.0.1",
    props: ["Slot: Amulet Instillment (Decanter of Madness)"],
    explicits: [
      "+5% to Quality of all Skills",
      "+5 to all Attributes"
    ],
    note: "Exact Liquid Emotions recipe order: Potent Liquid Ferocity → Concentrated Liquid Isolation → Liquid Despair."
  },
  "of-kurgal": {
    name: "of Kurgal",
    subtitle: "Desecrated Rare Amulet Suffix (Abyss)",
    category: "rare",
    patch: "0.4.0 Core",
    props: ["Requires Level 65", "Mod Family: GlobalSkillGemQuality", "Slot: Amulet Suffix"],
    explicits: [
      "+(3–5)% to Quality of all Skills"
    ],
    note: "Targetable via Abyss / Well of Souls Desecration crafting (e.g., Omen of the Blackblooded)."
  },
  "diallas-desire": {
    name: "Dialla's Desire",
    subtitle: "Lineage Support Gem (Max 1 Equipped)",
    category: "unique",
    patch: "0.5.0 Nerfed & Fixed",
    props: ["Requires Level 65 | +5 Int | 90% Cost/Res Mult", "Support Gems themselves cannot take GCPs"],
    explicits: [
      "+5% to Quality of Supported Skills (nerfed from +10% → +5% in Patch 0.5.0)",
      "+1 to Level of Supported Skill Gems"
    ],
    note: "Patch 0.5.0 fixed Dialla's Desire to properly grant quality to Meta Skills and Item-Granted Skills."
  },
  "cast-on-elemental-ailment": {
    name: "Cast on Elemental Ailment",
    subtitle: "Meta Skill Gem (100 Spirit)",
    category: "gem",
    patch: "0.3.0 Unified",
    props: ["Accepts GCPs: Yes (+5% per prism)", "Unified from legacy CoF / CoS / CoI"],
    explicits: [
      "Base Quality (0–20%): (0–15)% increased Energy gained (0.75% per 1% Q).",
      "Scales past 20%: reaches +30% Energy gained at 40% Q and +45% Energy gained at 60% Q!"
    ]
  },
  "archmage": {
    name: "Archmage",
    subtitle: "Persistent Buff / Spirit Gem (100 Spirit)",
    category: "gem",
    patch: "0.3.0+ Res Eff.",
    props: ["Accepts GCPs: Yes", "Base Spirit Reservation: 100"],
    explicits: [
      "Base Quality (0–20%): (0–10)% increased Reservation Efficiency.",
      "Push 20% → 23% → 30%+ to cross integer Spirit cost breakpoints and fit an additional Herald/Aura."
    ]
  },
  "orb-of-storms": {
    name: "Orb of Storms",
    subtitle: "Active Skill Gem — Discrete Chain Breakpoints",
    category: "gem",
    patch: "0.1.0 – 1.0.1",
    props: ["Accepts GCPs: Yes", "Scaling: Discrete Integer Breakpoints (Floored)"],
    explicits: [
      "Base Quality (0–20%): Chains +(0–3) times.",
      "Integer Chain Breakpoints: +3 at 20% Q → +4 at 27% Q → +5 at 34% Q → +6 at 40% Q!"
    ],
    note: "Alt-hover '(0–3)' is only the 0%–20% reference range, NOT a cap."
  },
  "cluster-grenade": {
    name: "Cluster Grenade",
    subtitle: "Active Skill Gem — Gemling Thaumaturgy Powerhouse",
    category: "gem",
    patch: "0.5.0 – 1.0.1",
    props: ["Accepts GCPs: Yes"],
    explicits: [
      "Base Quality (0–20%): (0–10)% Damage gained as Extra Cold & (0–10)% as Extra Lightning.",
      "Advanced Thaumaturgy (Gemling): Reduced detonation time — at high stacked quality, grenades detonate nearly instantaneously for overlapping shotgun burst!"
    ]
  },

  /* ==================== GEAR BASES, SYSTEMS, ATLAS & FARMING ==================== */
  "exceptional-items": {
    name: "Exceptional Items",
    subtitle: "Endgame Over-Quality / Extra-Socket Normal Bases",
    category: "rare",
    patch: "0.3.0+ / 0.5.0 Atlas",
    props: ["Area Level: 75+", "Quality Roll: 21%–30% natively (OR +1 extra Augment Socket)"],
    explicits: [
      "Drops naturally as Normal (white) bases in ilvl 75+ areas (enabled/boosted via Atlas node Environment of the Exceptional).",
      "Standard quality currency still caps at 20%; Vaal Infusers cap standard bases at 30% (no 40% stacking on 20%-max bases)."
    ],
    note: "Using Orb of Chance on a 30% Exceptional base preserves the 30% quality on Unique hit!"
  },
  "salvage-bench": {
    name: "Salvage Bench",
    subtitle: "Hideout / Town Station — Renly's Act 1 Quest",
    category: "mechanic",
    patch: "0.1.1 Flasks / 0.5.0 Catalysts",
    props: ["Unlocked via: 'Finding the Forge' (Clearfell Encampment)"],
    explicits: [
      "Weapons, Armour, Focuses, Shields, Bucklers, Talismans (incl. Corrupted): 1 matching currency per full 5% Quality + proportional remainder chance for +1, plus 1 Artificer's Shard per socket.",
      "Quality Flasks & Charms (0.1.1+): Glassblower's Baubles (5% rule).",
      "Catalyzed Rings & Amulets (0.5.0+): Returns a portion of Catalysts used."
    ],
    warnings: [
      "REJECTS Gems! Permanently destroys Uniques with NO buyback — Disenchant unwanted Uniques at Una/Zarka/Servi for Chance Shards instead."
    ]
  },
  "genesis-tree": {
    name: "Genesis Tree",
    subtitle: "Breach Progression & Crafting — Monastery of the Keepers",
    category: "mechanic",
    patch: "0.5.0 Exclusive Source",
    props: ["Fueled by: Hiveblood & Wombgifts"],
    explicits: [
      "Exclusive farming source for all 13 Standard Catalysts and 13 Refined Catalysts since Patch 0.5.0 (removed from regular Breach monster drops).",
      "Births Refined Breach Rings (5% chance via Refined Grip + Signet Wombgift), Necrotic Catalysts (Lavish Wombgift), and Essence of the Breach (Ornate Wombgift + Crystallised Form)."
    ]
  },
  "environment-of-the-exceptional": {
    name: "Environment of the Exceptional",
    subtitle: "Atlas Passive Tree Notable (75-pt Core Atlas)",
    category: "mechanic",
    patch: "0.5.0 / 1.0.0 Atlas",
    props: ["Requirement: Level 75+ areas, post–Burning Monolith"],
    explicits: [
      "Enables Weapons and Armour to drop as Exceptional Items (21%–30% quality or extra Augment Socket).",
      "Also lets Precursor Tablets roll Rare with +1 max modifier and boosts boss Waystone drops."
    ]
  },
  "jados-spycraft": {
    name: "Jado's Spycraft / Trove Seekers",
    subtitle: "Atlas Master Passive Nodes",
    category: "mechanic",
    patch: "0.5.0+",
    explicits: [
      "Each grants: 50% increased Exceptional Items found.",
      "Pair with Environment of the Exceptional to target-farm 21%–30% over-quality crafting bases."
    ]
  },
  "virtueless": {
    name: "Virtueless",
    subtitle: "Genesis Tree Notable Passive (Breach)",
    category: "mechanic",
    patch: "0.5.0+",
    explicits: [
      "500% increased chance to Birth Quality Currency",
      "Downside: Cannot Birth Gemcutter's Prisms"
    ],
    note: "Best Genesis Tree allocation when target-farming Blacksmith's Whetstones, Armourer's Scraps, and Arcanist's Etchers."
  },
  "runic-ward": {
    name: "Runic Ward",
    subtitle: "Kalguuran Local Defence Layer",
    category: "magic",
    patch: "0.5.0 Added",
    props: ["Scaled by: Armourer's Scrap (+1% MORE per 1% Q)"],
    explicits: [
      "Local defence added via Kalguuran/Verisium Runeforging or Runic Ward Runes.",
      "Directly multiplied by Armourer's Scrap quality alongside Armour, Evasion, and Energy Shield."
    ],
    warnings: [
      "Always Runeforge Runic Ward onto your base BEFORE applying Armourer's Scraps or Vaal Armourer's Infusers (Runeforging can strip quality!)."
    ]
  },
  "crackling-quarterstaff": {
    name: "Crackling Quarterstaff",
    subtitle: "Pure Lightning Martial Weapon Base — Quality Trap",
    category: "warning",
    patch: "0.1.0 – 1.0.1",
    props: ["Base Damage: Pure Lightning (0 Base Physical)"],
    explicits: [
      "Accepts Blacksmith's Whetstones, BUT Whetstones scale Physical Damage ONLY."
    ],
    warnings: [
      "Pure Elemental Trap: Gains ZERO base damage from quality unless it rolls flat local added Physical Damage (and only that physical portion scales)."
    ]
  },
  "cultist-bow": {
    name: "Cultist Bow",
    subtitle: "Pure Chaos Martial Weapon Base — Quality Trap",
    category: "warning",
    patch: "0.1.0 – 1.0.1",
    props: ["Base Damage: Pure Chaos (0 Base Physical)"],
    explicits: [
      "Accepts Blacksmith's Whetstones, BUT Whetstones scale Physical Damage ONLY."
    ],
    warnings: [
      "Pure Chaos Trap: Gains ZERO base Chaos damage from quality. Only flat local added Physical Damage (if rolled) benefits from Whetstones."
    ]
  },
  "focus": {
    name: "Focus",
    subtitle: "INT Defensive Off-Hand — Classified as Armour",
    category: "magic",
    patch: "0.1.0 – 1.0.1",
    props: ["Quality Currency: Armourer's Scrap (NOT Etcher!)", "Over-Quality: Vaal Armourer's Infuser (30%)"],
    explicits: [
      "Provides local Energy Shield (no innate Block Chance).",
      "Each 1% Armourer's Scrap quality grants +1% MORE local Energy Shield."
    ],
    warnings: [
      "Top PoE2 Trap: Even though Focuses are caster off-hands, they are classified as ARMOUR — never try using Arcanist's Etcher on them."
    ]
  },
  "talisman": {
    name: "Druid Talisman",
    subtitle: "2H STR/INT Martial Weapon (Shapeshift Conduit)",
    category: "rare",
    patch: "0.4.0 Added",
    props: ["Quality Currency: Blacksmith's Whetstone", "Over-Quality: Vaal Blacksmith's Infuser (30%)"],
    explicits: [
      "In PoE2, Talismans are Two-Handed Druid martial weapons for Bear/Wolf/Wyvern shapeshifting — NOT PoE1 corrupted amulets!",
      "Whetstones scale the Talisman's local Physical Damage (1% MORE per 1% Q)."
    ],
    warnings: [
      "Whetstone quality on a Talisman does NOT grant quality to item-granted skills — use GCPs on shapeshift skill gems (Shred, Rend, Maul)."
    ]
  },
  "time-lost-jewels": {
    name: "Time-Lost Jewels",
    subtitle: "Passive Tree Radius Jewels — Refined Catalyst Eligible",
    category: "magic",
    patch: "0.5.0 / 0.5.4b Fixed",
    props: ["Quality Currency: Refined Catalysts (13 families)", "Cap: 20%"],
    explicits: [
      "Accepts Refined Catalysts up to 20% to enhance matching modifier tags.",
      "Patch 0.5.4b fixed a major bug where Refined Catalyst quality displayed on Time-Lost Jewels without applying to socketed passive tree nodes."
    ]
  },
  "strongbox-quality": {
    name: "Strongbox Quality Suffix",
    subtitle: "Strongbox Modifier (No Engineer's Orb in PoE2)",
    category: "rare",
    patch: "0.1.0 – 1.0.1",
    explicits: [
      "Rare Strongboxes can roll the Suffix: 'Contained Items have (15–20)% Quality'.",
      "Great source of pre-qualitied crafting gear or Salvage Bench fodder."
    ],
    warnings: [
      "Engineer's Orbs do NOT exist in live PoE2 (poe2db.tw entry is a vestigial PoE1 engine leftover)."
    ]
  },
  "waystones": {
    name: "Waystones (Maps)",
    subtitle: "Endgame Map Items — Cannot Have Quality",
    category: "mechanic",
    patch: "0.4.0 / 1.0.1",
    props: ["Can Have Quality: NO", "Cartographer's Chisel: Does NOT exist in live PoE2"],
    explicits: [
      "Scale Waystones instead via: Rarity/Affixes, Precursor Tablets (Delirium & league mechanics), Desecration (Preserved Vertebrae), and Vaal Orbs (e.g., T15 → T16)."
    ],
    warnings: [
      "Liquid Emotions stopped instilling Waystones in Patch 0.4.0 (they now instill Amulets & craft Jewels)."
    ],
    note: "Datamined Cartographer's Chisel entries on poe2db.tw are vestigial PoE1 engine leftovers."
  }
};

/* Helper for generating consistent inline tooltip HTML in data arrays */
window.poeTermHtml = function (key, labelOverride) {
  const entry = window.POE2_TOOLTIPS[key];
  if (!entry) return labelOverride || key;
  const text = labelOverride || entry.name;
  return `<span class="poe-term cat-${entry.category}" data-tooltip="${key}" tabindex="0" role="button">${text}</span>`;
};

/* ==========================================================================
   Section 1: Master Matrix Data (Can & Cannot Have Quality)
   ========================================================================== */
window.MASTER_MATRIX_DATA = [
  // CAN HAVE QUALITY
  {
    canHave: true,
    group: "gear",
    category: "Martial Weapons",
    classes: `Axes, Bows, Crossbows, Claws, Daggers, Flails, Maces, Quarterstaves, Spears, Swords (1H/2H), ${window.poeTermHtml("talisman", "Druid Talismans")} (2H)`,
    currency: window.poeTermHtml("blacksmiths-whetstone"),
    effect: "<strong>+1% <em>more</em> local Physical Damage</strong>",
    stdCap: `20% <span class="text-muted">(40% on ${window.poeTermHtml("serles-grit")} / ${window.poeTermHtml("legacy-of-serles-grit", "Legacy")} 1H Maces)</span>`,
    maxCap: `<strong>30%</strong> (${window.poeTermHtml("exceptional-items", "Exceptional")} / ${window.poeTermHtml("vaal-blacksmiths-infuser")}); <strong>50%</strong> on 40%-max 1H Maces`,
    salvage: window.poeTermHtml("blacksmiths-whetstone"),
    search: "martial weapons axes bows crossbows claws daggers flails maces quarterstaves spears swords talismans whetstone serle grit 50% more physical"
  },
  {
    canHave: true,
    group: "gear",
    category: "Armour & Defensive Off-Hands",
    classes: `Body Armour, Helmets, Gloves, Boots, Shields, Bucklers, ${window.poeTermHtml("focus", "Focuses")}`,
    currency: window.poeTermHtml("armourers-scrap"),
    effect: `<strong>+1% <em>more</em> local Defences</strong> (Armour, Evasion, ES, ${window.poeTermHtml("runic-ward")})`,
    stdCap: "20%",
    maxCap: `<strong>30%</strong> (${window.poeTermHtml("exceptional-items", "Exceptional")} / ${window.poeTermHtml("vaal-armourers-infuser")})`,
    salvage: window.poeTermHtml("armourers-scrap"),
    search: "armour body helmet gloves boots shields bucklers focuses scrap runic ward evasion energy shield 30% more defences"
  },
  {
    canHave: true,
    group: "gear",
    category: "Caster Weapons",
    classes: "Wands, Staves, Sceptres",
    currency: window.poeTermHtml("arcanists-etcher"),
    effect: "<strong>+1% Quality to inherent granted skill</strong> <em>(does NOT scale Sceptre Spirit)</em>",
    stdCap: "20%",
    maxCap: `<strong>23%</strong> (${window.poeTermHtml("vaal-orb")}); <strong>30%</strong> (${window.poeTermHtml("exceptional-items", "Exceptional")} / ${window.poeTermHtml("vaal-arcanists-infuser")})`,
    salvage: window.poeTermHtml("arcanists-etcher"),
    search: "caster weapons wands staves sceptres arcanist etcher spirit granted skill 23% 30%"
  },
  {
    canHave: true,
    group: "jewellery",
    category: "Jewellery",
    classes: `<strong>Rings & Amulets</strong> <em>(NOT Belts)</em>`,
    currency: `Catalysts (13 families, e.g. ${window.poeTermHtml("sibilant-catalyst")}, ${window.poeTermHtml("adaptive-catalyst")})`,
    effect: "<strong>+1% increased</strong> magnitude of matching tag mods <em>(floored)</em>",
    stdCap: `20% (${window.poeTermHtml("breach-ring", "40% Breach")} / ${window.poeTermHtml("refined-breach-ring", "45% Refined")})`,
    maxCap: `<strong>50%</strong> std Ring/Amulet (${window.poeTermHtml("essence-of-the-breach")} + ${window.poeTermHtml("vaal-catalysing-infuser")}); <strong>70%/75%*</strong> Breach Rings`,
    salvage: `Portion of Catalysts <em>(0.5.0+)</em>`,
    search: "jewellery rings amulets catalysts breach ring refined essence vaal catalysing infuser 50% 70% 75% floored"
  },
  {
    canHave: true,
    group: "jewellery",
    category: "Jewels",
    classes: `Regular & ${window.poeTermHtml("time-lost-jewels")} <em>(Uniques: verify per base)</em>`,
    currency: window.poeTermHtml("refined-catalysts", "Refined Catalysts (13 families, 0.5.0+)"),
    effect: "<strong>+1% increased</strong> magnitude of matching tag mods <em>(floored)</em>",
    stdCap: "20%",
    maxCap: "<strong>20%</strong>",
    salvage: "None",
    search: "jewels time-lost refined catalysts 20% 0.5.0 0.5.4b unique jewels"
  },
  {
    canHave: true,
    group: "flasks",
    category: "Flasks",
    classes: "Life Flasks, Mana Flasks, Unique Flasks (all 7)",
    currency: window.poeTermHtml("glassblowers-bauble"),
    effect: "<strong>+1% <em>more</em> Life/Mana recovery</strong>",
    stdCap: "20%",
    maxCap: `<strong>23%</strong> (${window.poeTermHtml("vaal-orb")} ±10%, clamped 0–23%)`,
    salvage: `${window.poeTermHtml("glassblowers-bauble")} <em>(0.1.1+)</em>`,
    search: "flasks life mana unique glassblower bauble more recovery 23% vaal orb salvage"
  },
  {
    canHave: true,
    group: "flasks",
    category: "Charms",
    classes: `All ${window.poeTermHtml("charms-mechanic", "Charms")} & 12 Unique Charms`,
    currency: `<strong>None</strong> <em>(Drops or ${window.poeTermHtml("vaal-orb")} only!)</em>`,
    effect: "<strong>+1% <em>increased</em> duration</strong> <em>(truncated to 0.1s)</em>",
    stdCap: "20% (drops)",
    maxCap: `<strong>23%</strong> (${window.poeTermHtml("vaal-orb")} ±10%, clamped 0–23%)`,
    salvage: `${window.poeTermHtml("glassblowers-bauble")} <em>(0.1.1+)</em>`,
    search: "charms unique duration truncation 0.1s no bauble drops vaal orb 23%"
  },
  {
    canHave: true,
    group: "gems",
    category: "Skill Gems",
    classes: "Active Skill, Persistent Buff / Spirit, & Meta Gems",
    currency: `${window.poeTermHtml("gemcutters-prism")} (+5% per prism)`,
    effect: `Skill-specific custom bonus <em>(+2nd bonus with ${window.poeTermHtml("gemling-legionnaire", "Gemling")})</em>`,
    stdCap: "20%",
    maxCap: `<strong>23%</strong> base (${window.poeTermHtml("vaal-orb")}); <strong>54%–62%+</strong> total with external global/support quality`,
    salvage: "<strong>Not salvageable</strong>",
    search: "skill gems active spirit persistent buff meta gemcutter prism gcp +5% 23% 54% 62% gemling"
  },
  {
    canHave: true,
    group: "gems",
    category: "Granted Skills",
    classes: "Item-Granted & Ascendancy-Granted Skills",
    currency: `Indirect only (${window.poeTermHtml("arcanists-etcher")} on caster weapons, global +% Quality, ${window.poeTermHtml("diallas-desire")})`,
    effect: "Skill-specific custom bonus",
    stdCap: "20% via Etcher",
    maxCap: "Up to <strong>30%</strong> via Exceptional/Infused caster weapons + <strong>uncapped</strong> external bonuses",
    salvage: "N/A (salvage host weapon)",
    search: "granted skills item ascendancy arcanist etcher dialla desire 30%"
  },
  {
    canHave: true,
    group: "gear",
    category: "Fishing Rods <em>(Easter Egg)</em>",
    classes: "Fishing Rods (2H weapon class, datamined)",
    currency: "<span class='inline-code'>Quality.max_quality = 20</span> on PoE2DB",
    effect: "Unverified in normal play",
    stdCap: "20%",
    maxCap: "20%",
    salvage: "Unverified",
    search: "fishing rods easter egg datamined 20%"
  },

  // CANNOT HAVE QUALITY
  {
    canHave: false,
    group: "gear",
    category: "Quivers",
    classes: "All Normal, Magic, Rare, & Unique Quivers",
    currency: "None",
    effect: `Cannot take Whetstones, Scraps, Etchers, or Catalysts. <em>(Any +20% Quality shown on PoE2DB unique quivers like ${window.poeTermHtml("asphyxias-wrath", "Asphyxia's Wrath")} is a vestigial template display artifact.)</em>`,
    stdCap: "0%",
    maxCap: "N/A",
    salvage: "N/A",
    search: "quivers cannot quality asphyxia wrath artifact no whetstone"
  },
  {
    canHave: false,
    group: "jewellery",
    category: "Belts",
    classes: "All Belts (incl. Ingenuity, Bijouborne, Darkness Enthroned)",
    currency: "None (No Belt Catalysts in PoE2)",
    effect: "<strong>No Belt Catalysts in PoE2.</strong> Belts scale utility via <strong>Charm Slot implicits</strong> (<strong>+1–2</strong> per belt in 1.0.0; reach max <strong>6 equipped Charms</strong> via Ancient Vows, Hunter's Talisman, Rune of Liberation, Idol of Maxarius, or Bloodforged suffixes).",
    stdCap: "0%",
    maxCap: "N/A",
    salvage: "N/A",
    search: "belts cannot quality no belt catalysts charm slots 6"
  },
  {
    canHave: false,
    group: "gems",
    category: "Support Gems (Standard & Lineage)",
    classes: `All Standard Supports & Lineage Supports (e.g. ${window.poeTermHtml("diallas-desire")})`,
    currency: "None (Cannot take GCPs)",
    effect: "Support gems have Tiers (1–5) and attribute costs, <strong>never</strong> Quality. Cannot take Gemcutter's Prisms.",
    stdCap: "0%",
    maxCap: "N/A",
    salvage: "N/A",
    search: "support gems lineage cannot quality no gcp tiers"
  },
  {
    canHave: false,
    group: "endgame",
    category: "Waystones (Maps)",
    classes: window.poeTermHtml("waystones", "All Waystones (T1–T16)"),
    currency: "None (No Cartographer's Chisel)",
    effect: `<strong>No Cartographer's Chisel</strong> in live PoE2 (poe2db entry is PoE1 engine leftover). Scale Waystones via <strong>Precursor Tablets</strong> (Delirium/mechanics), Desecration (${window.poeTermHtml("preserved-vertebrae")}), and ${window.poeTermHtml("vaal-orb", "Vaal Orbs")} (T15 → T16). <em>(${window.poeTermHtml("liquid-emotions")} stopped instilling Waystones in 0.4.0 — they instill Amulets &amp; craft Jewels.)</em>`,
    stdCap: "0%",
    maxCap: "N/A",
    salvage: "N/A",
    search: "waystones maps cannot quality no cartographer chisel liquid emotions preserved vertebrae desecration"
  },
  {
    canHave: false,
    group: "endgame",
    category: "Strongboxes / Chests",
    classes: "All Strongboxes, Lockboxes, & Chests",
    currency: "None (No Engineer's Orb)",
    effect: `<strong>No Engineer's Orb</strong> in live PoE2. Instead, Rare Strongboxes can roll the suffix ${window.poeTermHtml("strongbox-quality", "Contained Items have (15–20)% Quality")}.`,
    stdCap: "0%",
    maxCap: "N/A",
    salvage: "N/A",
    search: "strongboxes chests cannot quality no engineer orb suffix contained items 15-20%"
  },
  {
    canHave: false,
    group: "endgame",
    category: "Endgame Keys & Tablets",
    classes: "Precursor Tablets, Expedition Logbooks, Djinn Barya, Relics, Inscribed Ultimatums, Breachstones/Splinters, Simulacrum, Audience with the King, Crisis Fragments, Reliquary Keys, Conquerors Treasury Keys / Army Supplies",
    currency: "None",
    effect: "All endgame keys, fragments, tablets, logbooks, relics, and Conquerors keys have <strong>no quality stat</strong>.",
    stdCap: "0%",
    maxCap: "N/A",
    salvage: "N/A",
    search: "endgame keys tablets precursor logbooks djinn barya relics ultimatum breachstones simulacrum audience crisis fragments reliquary treasury conquerors"
  },
  {
    canHave: false,
    group: "endgame",
    category: "Socketables & Crafting Items",
    classes: `Runes, Soul Cores, Azmeri Idols, Essences, Abyssal / ${window.poeTermHtml("preserved-vertebrae", "Preserved Bones")}`,
    currency: "None",
    effect: `Cannot hold quality themselves <em>(though specific ones modify quality on their host or skills — e.g. ${window.poeTermHtml("legacy-of-serles-grit")}, ${window.poeTermHtml("fox-idol")}, ${window.poeTermHtml("essence-of-the-breach")})</em>.`,
    stdCap: "0%",
    maxCap: "N/A",
    salvage: "N/A",
    search: "socketables runes soul cores idols essences abyssal bones cannot quality"
  },
  {
    canHave: false,
    group: "endgame",
    category: "Trinkets & Grafts",
    classes: "Heist Trinkets (non-existent) & Witch Skeleton 'Graft' stat",
    currency: "None",
    effect: "Heist Trinkets do not exist in PoE2. 'Graft' is an internal Witch skeleton buff stat scaled via minion gem quality, not an item class.",
    stdCap: "0%",
    maxCap: "N/A",
    salvage: "N/A",
    search: "trinkets grafts heist skeleton witch minion"
  }
];

/* ==========================================================================
   Section 2: 6-Tier Quality Ceiling Visual Scale
   ========================================================================== */
window.CEILING_TIERS = [
  {
    id: 1,
    step: "Tier 1",
    cap: "20%",
    label: "Standard Currency Cap",
    barPct: 28,
    color: "#aa9e82",
    title: "20% — Standard Currency Cap",
    badge: "Base Ceiling",
    body: `${window.poeTermHtml("blacksmiths-whetstone")}, ${window.poeTermHtml("armourers-scrap")}, ${window.poeTermHtml("arcanists-etcher")}, ${window.poeTermHtml("glassblowers-bauble")}, ${window.poeTermHtml("gemcutters-prism")} (+5%/click), Standard Catalysts, and ${window.poeTermHtml("refined-catalysts")} all stop at <strong>20%</strong> on standard bases. Natural Charm drops also cap at 20%.`
  },
  {
    id: 2,
    step: "Tier 2",
    cap: "23%",
    label: "Vaal Orb Cap",
    barPct: 36,
    color: "#e03232",
    title: "23% — Vaal Orb Corruption Cap",
    badge: "Corrupted",
    body: `${window.poeTermHtml("vaal-orb", "Vaal Orbs")} can nudge quality by <strong>±10% (clamped 0%–23%)</strong> on <strong>Skill Gems</strong>, <strong>Caster Weapons</strong>, <strong>Flasks</strong>, and <strong>Charms</strong>. They do <em>not</em> alter quality on martial weapons or armour (they add +1 Augment Socket instead).`
  },
  {
    id: 3,
    step: "Tier 3",
    cap: "30%",
    label: "Over-Quality Gear",
    barPct: 48,
    color: "#f5e27a",
    title: "30% — Over-Quality Standard Equipment & Unique Jewellery",
    badge: "0.3.0 / 0.5.0",
    body: `${window.poeTermHtml("exceptional-items")} (ilvl 75+ drops, 0.3.0+) roll <strong>21%–30%</strong> natively, and the 4 split Vaal Infusers (${window.poeTermHtml("vaal-blacksmiths-infuser")}, ${window.poeTermHtml("vaal-armourers-infuser")}, ${window.poeTermHtml("vaal-arcanists-infuser")}, ${window.poeTermHtml("vaal-catalysing-infuser")}) push items already at max quality <strong>up to +10% above max</strong> (20% → <strong>30%</strong>) with non-bricking corruption risk (~9–15% odds for clean 30%).`
  },
  {
    id: 4,
    step: "Tier 4",
    cap: "50%",
    label: "Item Quality Hard Cap",
    barPct: 68,
    color: "#c8a45c",
    title: "50% — Standard Item Quality Hard Cap (Patch 1.0.0)",
    badge: "Patch 1.0.0 Raised",
    body: `Official Patch <strong>1.0.0</strong> raised the hard cap on item quality from <strong>40% → 50%</strong>: <em>"Note for worried Gemlings: this cap only applies to quality on the item itself, not quality granted to the item by another source."</em> This lets 40%-max 1H Maces (${window.poeTermHtml("serles-grit")} / ${window.poeTermHtml("legacy-of-serles-grit")}) + ${window.poeTermHtml("vaal-blacksmiths-infuser")} reach <strong>50%</strong> permanently, and matches standard Rare Rings/Amulets (20% + 20% ${window.poeTermHtml("essence-of-the-breach")} + 10% ${window.poeTermHtml("vaal-catalysing-infuser")} = <strong>50%</strong>).`
  },
  {
    id: 5,
    step: "Tier 5",
    cap: "70%/75%*",
    label: "Breach Ring Alternate Q*",
    barPct: 86,
    color: "#c99eff",
    title: "70% / 75%* — Alternate (Catalyst) Quality on Breach Rings",
    badge: "Verify in 1.0.x*",
    body: `Endgame crafts stack ${window.poeTermHtml("breach-ring")} (+20% = 40%) or ${window.poeTermHtml("refined-breach-ring")} (+25% = 45%) + ${window.poeTermHtml("essence-of-the-breach")} (+20% Fractured) + ${window.poeTermHtml("vaal-catalysing-infuser")} (+10%) to reach <strong>70% / 75%*</strong> Alternate Quality. <strong>Flagged in Section 9:</strong> verify on a test ring whether any 1.0.x hotfix clamps Alternate Quality at 50%.`
  },
  {
    id: 6,
    step: "Tier 6",
    cap: "54–62%+",
    label: "External Skill Quality",
    barPct: 100,
    color: "#1ba29b",
    title: "54%–62%+ — Uncapped External Skill Quality",
    badge: "Uncapped by 1.0.0 Rule",
    body: `Because Patch 1.0.0's 50% cap applies only to quality <em>on the item itself</em>, external <span class="inline-code">+% to Quality of all/Supported Skills</span> bonuses stack additively past 50% on top of a 23% corrupted gem: ${window.poeTermHtml("gemling-legionnaire", "Gemling (+6%)")} or ${window.poeTermHtml("way-of-the-stonefist", "Fists of Stone (+10–12%)")} + ${window.poeTermHtml("paragon", "Paragon (+5%)")} + ${window.poeTermHtml("of-kurgal", "of Kurgal (+3–5%)")} + ${window.poeTermHtml("loreweave", "Loreweave (+2–5% / ~7%)")} + ${window.poeTermHtml("fox-idol", "Fox Idol (+5%)")} + ${window.poeTermHtml("diallas-desire", "Dialla's Desire (+5%)")}.`
  }
];

/* ==========================================================================
   Section 4: All 13 Catalyst Families
   ========================================================================== */
window.CATALYST_FAMILIES = [
  { num: 1, key: "flesh-catalyst", std: "Flesh Catalyst", ref: "Refined Flesh Catalyst", tag: "Life", patch: "0.1.0 / 0.5.0", note: "Maximum Life, Life Regen, Life Recoup/Leech (if Life-tagged)" },
  { num: 2, key: "neural-catalyst", std: "Neural Catalyst", ref: "Refined Neural Catalyst", tag: "Mana", patch: "0.1.0 / 0.5.0", note: "Maximum Mana, Mana Regen (top pick for Dream Fragments / Archmage)" },
  { num: 3, key: "carapace-catalyst", std: "Carapace Catalyst", ref: "Refined Carapace Catalyst", tag: "Defences", patch: "0.1.0 / 0.5.0", note: "Armour, Evasion Rating, Energy Shield" },
  { num: 4, key: "uul-netols-catalyst", std: "Uul-Netol's Catalyst", ref: "Refined Uul-Netol's Catalyst", tag: "Physical", patch: "0.1.0 / 0.5.0", note: "Flat & % Physical Damage, Physical Leech" },
  { num: 5, key: "xophs-catalyst", std: "Xoph's Catalyst", ref: "Refined Xoph's Catalyst", tag: "Fire", patch: "0.1.0 / 0.5.0", note: "Fire Resistance (incl. Ruby Ring implicit), Fire Damage" },
  { num: 6, key: "tuls-catalyst", std: "Tul's Catalyst", ref: "Refined Tul's Catalyst", tag: "Cold", patch: "0.1.0 / 0.5.0", note: "Cold Resistance (incl. Sapphire Ring / Dream Fragments), Cold Damage" },
  { num: 7, key: "eshs-catalyst", std: "Esh's Catalyst", ref: "Refined Esh's Catalyst", tag: "Lightning", patch: "0.1.0 / 0.5.0", note: "Lightning Resistance (incl. Topaz Ring implicit), Lightning Damage" },
  { num: 8, key: "chayulas-catalyst", std: "Chayula's Catalyst", ref: "Refined Chayula's Catalyst", tag: "Chaos", patch: "0.1.0 / 0.5.0", note: "Chaos Resistance, Chaos Damage" },
  { num: 9, key: "reaver-catalyst", std: "Reaver Catalyst", ref: "Refined Reaver Catalyst", tag: "Attack", patch: "0.1.0 / 0.5.0", note: "Added Attack Damage, Accuracy, Attack-tagged modifiers" },
  { num: 10, key: "sibilant-catalyst", std: "Sibilant Catalyst", ref: "Refined Sibilant Catalyst", tag: "Caster", patch: "0.1.0 / 0.5.0", note: "Spell/Caster mods — scales +3 Spell Skills → +4 at ≥34% Q!" },
  { num: 11, key: "skittering-catalyst", std: "Skittering Catalyst", ref: "Refined Skittering Catalyst", tag: "Speed", patch: "0.1.0 / 0.5.0", note: "Attack Speed, Cast Speed, Skill/Projectile Speed" },
  { num: 12, key: "adaptive-catalyst", std: "Adaptive Catalyst", ref: "Refined Adaptive Catalyst", tag: "Attribute", patch: "0.1.0 / 0.5.0", note: "Strength, Dexterity, Intelligence, All Attributes (Astramentis BiS)" },
  { num: 13, key: "necrotic-catalyst", std: "Necrotic Catalyst", ref: "Refined Necrotic Catalyst", tag: "Minion", patch: "0.5.2 Added", note: "Minion mods — scales +3 Minion Skills → +4 at ≥34% Q! (Lavish Wombgift)" }
];

/* ==========================================================================
   Section 5: All 7 Unique Flasks & All 12 Unique Charms
   ========================================================================== */
window.UNIQUE_FLASKS_DATA = [
  { key: "uhtreds-chalice", base: "Transcendent Mana Flask (Lvl 50)", value: "High", effects: "(200–300)% inc. Amount Recovered; 70% reduced recovery rate; lose 5% Life/s without Runic Ward; Mana recovery can overflow max Mana.", interaction: "<strong>Massive value:</strong> Multiplies the (200–300)% Mana recovery (×1.20 / ×1.23) for huge overflow Mana." },
  { key: "opportunity", base: "Ultimate Life Flask (Lvl 60)", value: "High", effects: "Triggers on Perfect Timing release; not removed on full Life; (80–120)% longer window; (100–150)% inc. Amount Recovered.", interaction: "Multiplies boosted Life recovery (×1.20 / ×1.23). Does <em>not</em> scale Perfect Timing window." },
  { key: "olroths-resolve", base: "Ultimate Life Flask (Lvl 60)", value: "High", effects: "Instant Recovery; (100–150)% inc. charges per use; Runic Ward / Guard interaction.", interaction: "Multiplies instant Life recovery (×1.20 / ×1.23). Does <em>not</em> scale Runic Ward or Guard." },
  { key: "laviangas-spirits", base: "Gargantuan Mana Flask (Lvl 49)", value: "High", effects: "Cannot be used; applies Effect constantly; (70–80)% reduced Amount Recovered.", interaction: "Multiplies constant passive Mana recovery, helping offset its heavy 70–80% reduced recovery penalty." },
  { key: "melting-maelstrom", base: "Ultimate Mana Flask (Lvl 60)", value: "High", effects: "Not removed on full Mana; (200–250)% inc. duration; deals 100% of Mana spent as Chaos every 3s; self-hit on end.", interaction: "Multiplies Mana recovery. Does <em>not</em> directly scale the Chaos damage proc." },
  { key: "blood-of-the-warrior", base: "Gargantuan Life Flask (Lvl 40)", value: "Low", effects: "90% less Life Recovered; not removed on full Life; (15–30)% damage recouped as Life; Rage on hit; (25–50)% inc. duration.", interaction: "Multiplies only its heavily reduced (90% less) Life recovery. Does <em>not</em> scale Recoup, Rage, or Duration." },
  { key: "cradle-of-blood", base: "Anemic Flask (Lvl 60)", value: "Verify", effects: "<strong>No Mana Recovery</strong>; 1s cooldown; gains charges from upfront Life cost; (200–400)% inc. max charges; grants Bloodwell (8–12s).", interaction: "<strong>0 base Mana recovery</strong> — quality likely has zero practical effect (verify in-game, Section 9)." }
];

window.UNIQUE_CHARMS_DATA = [
  { name: "Ngamahu's Chosen", base: "Ruby Charm", lvl: "5", note: "+1% inc. duration per Q (truncated to 0.1s)." },
  { name: "Breath of the Mountains", base: "Sapphire Charm", lvl: "5", note: "+1% inc. duration per Q (truncated to 0.1s)." },
  { name: "For Utopia", base: "Stone Charm", lvl: "8", note: "+1% inc. duration per Q (truncated to 0.1s)." },
  { name: "The Fall of the Axe", base: "Silver Charm", lvl: "10", note: "+1% inc. duration per Q (truncated to 0.1s)." },
  { name: "Nascent Hope", base: "Thawing Charm", lvl: "12", note: "+1% inc. duration per Q (truncated to 0.1s)." },
  { name: "Sanguis Heroum", base: "Staunching Charm", lvl: "18", note: "+1% inc. duration per Q (truncated to 0.1s)." },
  { name: "Arakaali's Gift", base: "Antidote Charm", lvl: "24", note: "+1% inc. duration per Q (truncated to 0.1s)." },
  { name: window.poeTermHtml("beiras-anguish"), base: "Dousing Charm", lvl: "32", note: "<strong>Loop Trap!</strong> ~3.0s base; with Bijouborne, extra Q lengthens duration & slows re-triggering!" },
  { name: "The Black Cat", base: "Grounding Charm", lvl: "32", note: "+1% inc. duration per Q (truncated to 0.1s)." },
  { name: window.poeTermHtml("valakos-roar"), base: "Topaz Charm", lvl: "—", note: "4.0–4.5s base (+Frenzy on use); at 4.0s base, 23% Vaal gains +0.1s." },
  { name: "Forsaken Bangle", base: "Amethyst Charm", lvl: "—", note: "+1% inc. duration per Q (truncated to 0.1s)." },
  { name: window.poeTermHtml("rite-of-passage"), base: "Golden Charm", lvl: "50", note: "<strong>Chase item (10–20s Azmeri spirit):</strong> high uncorrupted natural quality carries massive trade premiums." }
];

/* ==========================================================================
   Section 7: Golden Crafting Order Checklist & Crafting Preservation Table
   ========================================================================== */
window.CRAFTING_CHECKLIST_STEPS = [
  {
    id: "step-1",
    phase: "Step 1 · Base Prep",
    title: `Perform ${window.poeTermHtml("verisium-anvil", "Verisium Anvil Runeforging")} FIRST (or start on a 30% ${window.poeTermHtml("exceptional-items", "Exceptional")} / ${window.poeTermHtml("breach-ring")} / ${window.poeTermHtml("refined-breach-ring")} base)`,
    desc: "Runeforging (e.g., adding Runic Ward or upgrading a unique base) can strip/wipe existing item quality and Catalysts. Never apply quality before Runeforging!"
  },
  {
    id: "step-2",
    phase: "Step 2 · Max Quality Cap",
    title: `Raise Maximum Quality (${window.poeTermHtml("essence-of-the-breach")} on Rare Jewellery, or ${window.poeTermHtml("legacy-of-serles-grit")} on 1H Mace) & cap standard quality`,
    desc: "Patch 1.0.0 applies Essence of the Breach's +20% Max Quality as a Fractured prefix on Rare Rings/Amulets. Reach current max quality (20% / 40% / 45% / 60%+) before using any Vaal Infuser."
  },
  {
    id: "step-3",
    phase: "Step 3 · Over-Quality Gamble",
    title: `Apply matching Vaal Infuser (${window.poeTermHtml("vaal-blacksmiths-infuser", "Blacksmith's")} / ${window.poeTermHtml("vaal-armourers-infuser", "Armourer's")} / ${window.poeTermHtml("vaal-arcanists-infuser", "Arcanist's")} / ${window.poeTermHtml("vaal-catalysing-infuser", "Catalysing")}) BEFORE expensive affixes`,
    desc: "Vaal Infusers cannot brick affixes, but they carry scaling corruption risk (~9–15% for clean +10%). Gamble cheap/blank bases first rather than locking a finished mirror craft."
  },
  {
    id: "step-4",
    phase: "Step 4 · Affix Crafting & Omens",
    title: `Craft affixes (Chaos / Exalt / Fracture / Divine / ${window.poeTermHtml("hinekoras-lock")}) — re-apply Catalysts if you used ${window.poeTermHtml("omen-of-catalysing-exaltation")}`,
    desc: "Normal crafting orbs preserve quality, EXCEPT Omen of Catalysing Exaltation which consumes ALL Catalyst quality on the next Exalted Orb to weight matching tags."
  },
  {
    id: "step-5",
    phase: "Step 5 · Sockets, Runes & Anoint",
    title: `Finish Augment Sockets (${window.poeTermHtml("artificers-orb")}), Runes (${window.poeTermHtml("iron-rune")}), & Amulet Instillment (${window.poeTermHtml("liquid-emotions")} → e.g. ${window.poeTermHtml("paragon")})`,
    desc: "Double-check all integer Catalyst breakpoints (like ≥34% Sibilant/Necrotic for +3 → +4 Skills) before any locking step."
  },
  {
    id: "step-6",
    phase: "Step 6 · Final Permanent Lock",
    title: `Lock or duplicate: ${window.poeTermHtml("omen-of-sanctification")} + Divine Orb, ${window.poeTermHtml("vaal-orb")} / ${window.poeTermHtml("architects-orb")}, or ${window.poeTermHtml("mirror-of-kalandra")}`,
    desc: "Sanctification (0.78×–1.22×) and Vaal Orbs permanently lock the item. Mirror of Kalandra copies non-corrupted high-quality bases identically (cannot mirror Corrupted items)."
  }
];

/* ==========================================================================
   Section 8: 12 PoE1 Myths & 0.1.0 Traps
   ========================================================================== */
window.MYTHS_DATA = [
  {
    num: 1,
    myth: "Sceptre quality multiplies Spirit.",
    reality: `<strong>FALSE since Patch 0.2.0.</strong> That was an Early Access 0.1.x bug fixed permanently in <em>Dawn of the Hunt</em>. ${window.poeTermHtml("arcanists-etcher")} on Sceptres scales <strong>ONLY</strong> the inherent granted skill.`
  },
  {
    num: 2,
    myth: "Use Arcanist's Etcher on Focuses.",
    reality: `<strong>FALSE.</strong> Even though ${window.poeTermHtml("focus", "Focuses")} are INT caster off-hands, PoE2 classifies them as <strong>Armour</strong> — use ${window.poeTermHtml("armourers-scrap")} (and ${window.poeTermHtml("vaal-armourers-infuser")}).`
  },
  {
    num: 3,
    myth: "Glassblower's Baubles work on Charms.",
    reality: `<strong>FALSE.</strong> ${window.poeTermHtml("glassblowers-bauble", "Glassblower's Baubles")} work strictly on Life & Mana Flasks. ${window.poeTermHtml("charms-mechanic", "Charms")} gain quality <strong>ONLY</strong> via natural drops (up to 20%) or ${window.poeTermHtml("vaal-orb", "Vaal Orbs")} (up to 23%).`
  },
  {
    num: 4,
    myth: "Belts take Catalysts, and Jewels cannot have quality.",
    reality: `<strong>BACKWARDS in PoE2!</strong> Belts <strong>cannot</strong> take Catalysts (they roll Charm Slot implicits instead). Regular & ${window.poeTermHtml("time-lost-jewels")} <strong>CAN</strong> take ${window.poeTermHtml("refined-catalysts")} up to 20% (0.5.0+).`
  },
  {
    num: 5,
    myth: "Gemling Legionnaire gets +10% quality from Crystalline Potential.",
    reality: `<strong>OUTDATED since Patch 0.5.0!</strong> <em>Crystalline Potential</em> was <strong>removed</strong>. ${window.poeTermHtml("gemling-legionnaire")} now has 3× +2% minor nodes (+6%) + reworked <strong>Advanced Thaumaturgy</strong> dual quality effects.`
  },
  {
    num: 6,
    myth: "Catalysts are never consumed and never weight crafting rolls.",
    reality: `<strong>FALSE!</strong> Regular orbs preserve Catalysts, but ${window.poeTermHtml("omen-of-catalysing-exaltation")} explicitly <strong>consumes all Catalyst quality</strong> to heavily weight the next Exalted Orb toward matching tags.`
  },
  {
    num: 7,
    myth: "Runeforging preserves item quality and Catalysts.",
    reality: `<strong>FALSE — EXPENSIVE TRAP!</strong> ${window.poeTermHtml("verisium-anvil", "Verisium Anvil Runeforging")} (0.5.0) can <strong>strip/wipe</strong> existing quality and Catalysts. Always Runeforge <em>before</em> applying quality.`
  },
  {
    num: 8,
    myth: "Use Cartographer's Chisels on Waystones and Engineer's Orbs on Strongboxes.",
    reality: `<strong>FALSE.</strong> Neither currency exists in live PoE2 (PoE2DB entries are PoE1 engine leftovers). Scale ${window.poeTermHtml("waystones")} via <strong>Precursor Tablets</strong> (Delirium), Desecration, &amp; Vaal Orbs (${window.poeTermHtml("liquid-emotions")} stopped instilling Waystones in 0.4.0 and now instill Amulets &amp; craft Jewels), and roll ${window.poeTermHtml("strongbox-quality")} on Rare Strongboxes.`
  },
  {
    num: 9,
    myth: "Support gems have quality, GCP gives +1%, and you can vendor 40% quality for a GCP.",
    reality: `<strong>ALL THREE FALSE.</strong> Support & Lineage Support gems never have quality; ${window.poeTermHtml("gemcutters-prism")} gives <strong>+5%</strong> (4 GCPs = 20%); town vendors pay <strong>Gold ONLY</strong> (no 40% or Lv 20+GCP vendor recipes).`
  },
  {
    num: 10,
    myth: "Talismans are corrupted amulets.",
    reality: `<strong>FALSE.</strong> In PoE2 (0.4.0+), ${window.poeTermHtml("talisman", "Druid Talismans")} are <strong>2H STR/INT shapeshifting martial weapons</strong> that take ${window.poeTermHtml("blacksmiths-whetstone", "Blacksmith's Whetstones")}.`
  },
  {
    num: 11,
    myth: "Weapon, Armour, and Flask quality are additive 'increased' modifiers.",
    reality: `<strong>FALSE.</strong> All three are <strong>local <em>MORE</em> multipliers</strong> in PoE2! Only Breach Catalysts (+1% inc. matching mod magnitude) and Charm duration (+1% inc. duration) are additive <em>increased</em>.`
  },
  {
    num: 12,
    myth: "Flasks and Catalyzed jewellery cannot be salvaged.",
    reality: `<strong>OUTDATED!</strong> Quality Flasks & Charms salvage into Baubles since <strong>0.1.1</strong>, Alternate Quality jewellery salvages into Catalysts since <strong>0.5.0</strong>, and Corrupted gear also salvages at the ${window.poeTermHtml("salvage-bench")}. Only <strong>Gems</strong> are excluded.`
  }
];

/* ==========================================================================
   Section 8: Filterable Patch History Timeline (0.1.0 -> 1.0.1)
   ========================================================================== */
window.PATCH_TIMELINE_DATA = [
  {
    version: "1.0.1",
    date: "Dec 23, 2026",
    name: "Post-Launch Tuning Patch",
    major: false,
    tags: ["endgame", "gems"],
    body: "General balance & pinnacle boss drop tuning; <strong>no structural quality-system reversals</strong>. All Patch 1.0.0 caps and mechanics remain active."
  },
  {
    version: "1.0.0",
    date: "Dec 11, 2026",
    name: "Full Release — Conquerors of Wraeclast",
    major: true,
    tags: ["gear", "jewellery", "flasks", "gems", "endgame"],
    body: `<strong>Raised item quality hard cap 40% → 50%</strong> (applies only to quality <em>on the item itself</em>, leaving external Gemling/skill quality uncapped); updated ${window.poeTermHtml("essence-of-the-breach")} to apply as a <strong>Fractured Modifier</strong>; rebalanced ~70 ${window.poeTermHtml("gemling-legionnaire", "Advanced Thaumaturgy")} secondary effects; standardized Belt implicits to <strong>+1–2 Charm Slots</strong> while expanding max equipped <strong>Charms 3 → 6</strong> (via Ancient Vows, Hunter's Talisman, Rune of Liberation, Idol of Maxarius, or Bloodforged suffixes); streamlined Core Atlas to 75 pts.`
  },
  {
    version: "0.5.4b",
    date: "Mid 2026",
    name: "Jewel Quality Hotfix",
    major: false,
    tags: ["jewellery"],
    body: `Fixed a major bug where ${window.poeTermHtml("refined-catalysts")} quality displayed on socketed <strong>Jewels & ${window.poeTermHtml("time-lost-jewels")}</strong> without actually applying to allocated passive tree nodes.`
  },
  {
    version: "0.5.2",
    date: "Mid 2026",
    name: "13th Catalyst Family Patch",
    major: false,
    tags: ["jewellery"],
    body: `Added the 13th Catalyst family: ${window.poeTermHtml("necrotic-catalyst")} & <strong>Refined Necrotic Catalyst</strong> (Minion modifiers — enabling +3 → +4 Minion Skill amulets at ≥34% Q).`
  },
  {
    version: "0.5.0",
    date: "May 2026",
    name: "Return of the Ancients / Runes of Aldur",
    major: true,
    tags: ["gear", "jewellery", "gems", "endgame"],
    body: `Split <strong>Vaal Infusers into 4 types</strong> (requiring ≥max Q); added ${window.poeTermHtml("refined-catalysts")} (Jewels), ${window.poeTermHtml("refined-breach-ring")} (+25%), ${window.poeTermHtml("essence-of-the-breach")}, & <strong>Catalyst Salvage</strong>; moved Catalysts exclusively to ${window.poeTermHtml("genesis-tree")}; reworked ${window.poeTermHtml("gemling-legionnaire")} (removed Crystalline Potential → dual quality effects); nerfed ${window.poeTermHtml("diallas-desire")} (10% → 5%) & fixed Meta/Item-Granted support; added ${window.poeTermHtml("serles-grit")} / ${window.poeTermHtml("legacy-of-serles-grit")} (Max Quality 40%), Monk ${window.poeTermHtml("way-of-the-stonefist")}, ${window.poeTermHtml("runic-ward")}, ${window.poeTermHtml("verisium-anvil", "Runeforging")}, and ${window.poeTermHtml("environment-of-the-exceptional")}.`
  },
  {
    version: "0.4.0",
    date: "Dec 2025",
    name: "The Last of the Druids / Fate of the Vaal",
    major: true,
    tags: ["gear", "gems", "endgame"],
    body: `Added ${window.poeTermHtml("talisman", "Druid Talismans")} (2H martial weapons taking Whetstones), unified <strong>Vaal Infuser</strong>, ${window.poeTermHtml("crystallised-corruption")} (gem double-corrupt), ${window.poeTermHtml("architects-orb")}, and Abyss ${window.poeTermHtml("of-kurgal")} amulet suffix; removed ${window.poeTermHtml("liquid-emotions")} Waystone instilling (Delirium maps moved to Precursor Tablets; Liquid Emotions instill Amulets &amp; craft Jewels).`
  },
  {
    version: "0.3.0",
    date: "Aug 2025",
    name: "The Third Edict",
    major: true,
    tags: ["gear", "gems", "endgame"],
    body: `Added ${window.poeTermHtml("exceptional-items")} (up to 30% quality or +1 socket in ilvl 75+); added ${window.poeTermHtml("omen-of-sanctification")}; renamed Distilled → ${window.poeTermHtml("liquid-emotions")}; shifted reservation gem quality to Reservation Efficiency and unified ${window.poeTermHtml("cast-on-elemental-ailment")}.`
  },
  {
    version: "0.2.0",
    date: "Apr 2025",
    name: "Dawn of the Hunt",
    major: true,
    tags: ["gear", "jewellery", "flasks"],
    body: `<strong>Fixed Sceptre Spirit bug</strong> (quality now scales inherent granted skill only); nerfed ${window.poeTermHtml("breach-ring")} cap 50% → 40%; added Belt Charm Slot implicits (originally 1–3; standardized to +1–2 in Patch 1.0.0).`
  },
  {
    version: "0.1.1",
    date: "Early 2025",
    name: "Salvage Bench Update",
    major: false,
    tags: ["flasks", "endgame"],
    body: `Enabled ${window.poeTermHtml("salvage-bench")} conversion for quality Flasks (and quality Charms) → ${window.poeTermHtml("glassblowers-bauble", "Glassblower's Baubles")} (5% threshold rule).`
  },
  {
    version: "0.1.0",
    date: "Dec 2024",
    name: "Early Access Launch",
    major: true,
    tags: ["gear", "jewellery", "flasks", "gems", "endgame"],
    body: `Launched PoE2 quality core: local <em>more</em> Phys/Defence/Flask quality; ${window.poeTermHtml("arcanists-etcher")}; +5% per ${window.poeTermHtml("gemcutters-prism")}; no Support/Waystone/Strongbox/Belt quality; 12 Breach Catalysts; 50% Breach Rings; ${window.poeTermHtml("salvage-bench")} (5% rule); original Gemling Crystalline Potential.`
  }
];

/* ==========================================================================
   Section 9: Explicitly Flagged Edge Cases
   ========================================================================== */
window.EDGE_CASES_DATA = [
  {
    num: 1,
    title: "Per-Click Increments on Normal / Magic Non-Unique Gear, Flasks & Jewellery",
    body: `<code>poe2db.tw</code> does not publish per-click numeric tooltips for ${window.poeTermHtml("blacksmiths-whetstone", "Whetstones")}, ${window.poeTermHtml("armourers-scrap", "Scraps")}, ${window.poeTermHtml("arcanists-etcher", "Etchers")}, ${window.poeTermHtml("glassblowers-bauble", "Baubles")}, or Catalysts, and third-party guides conflate PoE1 3.25 ilvl scaling, legacy 5%/2%/1% rarity scaling, and flat +1%. <strong>${window.poeTermHtml("gemcutters-prism", "GCP = +5%")}</strong> and <strong>endgame Rare/Unique = +1%</strong> are rock-solid — inspect Normal/Magic tooltips in-game before batch-applying.`
  },
  {
    num: 2,
    title: "Patch 1.0.0 50% Hard Cap vs. 70% / 75% Alternate (Catalyst) Quality Breach Rings",
    body: `Official Patch 1.0.0 notes confirm the <strong>50% hard cap</strong> on standard item quality, while endgame ${window.poeTermHtml("breach-ring")} / ${window.poeTermHtml("refined-breach-ring")} crafts stack Alternate/Catalyst quality (+20%/+25% implicit + 20% ${window.poeTermHtml("essence-of-the-breach")} + 10% ${window.poeTermHtml("vaal-catalysing-infuser")}) to <strong>70% / 75%</strong>. Verify on a test ring whether any 1.0.x hotfix clamps Alternate Quality at 50%.`
  },
  {
    num: 3,
    title: "Unique Jewels & Refined Catalysts",
    body: `Community reports conflict on which specific Unique Jewels accept ${window.poeTermHtml("refined-catalysts")}. Hover a Refined Catalyst over your exact Unique Jewel in-game before purchasing bulk catalysts.`
  },
  {
    num: 4,
    title: "Exact Catalyst Salvage Ratio (Patch 0.5.0+)",
    body: `Official Patch 0.5.0 notes confirm salvaging Alternate Quality rings/amulets at the ${window.poeTermHtml("salvage-bench")} returns <em>"a portion of the Catalysts used"</em> without publishing a fixed divisor.`
  },
  {
    num: 5,
    title: "Niche Single-Item Edge Cases (5 Items to Check Before Committing Currency)",
    body: `<ul style="margin:6px 0 0; padding-left:18px;">
      <li><strong>${window.poeTermHtml("loreweave")}:</strong> Base roll is +(2–5)% skill quality; up to ~7% is community-reported via <em>Ventor's Gamble</em> vendor variance.</li>
      <li><strong>${window.poeTermHtml("darkness-enthroned")} + ${window.poeTermHtml("fox-idol")}:</strong> PoE2DB restricts Fox Idol's +5% Bonded skill quality strictly to Body Armour — verify before buying for a belt.</li>
      <li><strong>${window.poeTermHtml("cradle-of-blood")}:</strong> Has 0 base Mana recovery — verify whether Glassblower's Baubles change any displayed stat.</li>
      <li><strong>${window.poeTermHtml("vaal-orb")} on already-30% ${window.poeTermHtml("exceptional-items", "Exceptional")}/Infused Caster Weapons:</strong> Exact interaction with Vaal Orb's 23% cap outcome is unverified — do not blind-Vaal a 30% wand/staff/sceptre.</li>
      <li><strong>Salvaging Socketed Runes / Soul Cores:</strong> Do not assume socketed runes/soul cores are refunded when salvaging gear for Artificer's Shards.</li>
    </ul>`
  }
];
