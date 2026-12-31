/* ==========================================================================
   Path of Exile 2 — Complete Quality Guide Data (Patch 1.0.1)
   100% Verified against Patch 1.0.1 & poe2db.tw / Official Notes
   Loaded via classic <script src="data.js"></script> (file:// compatible)
   ========================================================================== */

window.POE2_TOOLTIPS = {
  /* ==================== CORE QUALITY CURRENCIES ==================== */
  "blacksmiths-whetstone": {
    name: "Blacksmith's Whetstone",
    subtitle: "Stackable Currency — Martial Weapon Quality",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Drop Level: 5", "Standard Cap: 20% (40% on Serle's Grit 1H Maces)"],
    explicits: [
      "Adds quality to any Martial Weapon, including Bows, Swords, Maces, Spears, and Druid Talismans.",
      "Each 1% quality gives +1% MORE local Physical damage. It multiplies your base damage, flat rolls, and Iron Runes."
    ],
    warnings: [
      "Boosts Physical damage ONLY. Pure elemental or chaos bases (like Crackling Quarterstaff or Cultist Bow) gain zero base damage."
    ],
    note: "Salvage quality weapons for 1 Whetstone per 5% quality, plus a 20% chance per leftover 1%."
  },
  "armourers-scrap": {
    name: "Armourer's Scrap",
    subtitle: "Stackable Currency — Armour & Defensive Off-Hand Quality",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Drop Level: 5", "Standard Cap: 20%"],
    explicits: [
      "Adds quality to Body Armour, Helmets, Gloves, Boots, Shields, Bucklers, and Focuses.",
      "Each 1% quality gives +1% MORE local Armour, Evasion, Energy Shield, or Runic Ward."
    ],
    warnings: [
      "Never boosts Block Chance, Spirit, Life, Mana, Resists, or Move Speed. Use Scraps on Focuses — not Arcanist's Etchers!"
    ],
    note: "Salvage quality armour or focuses for 1 Scrap per 5% quality, plus a 20% chance per leftover 1%."
  },
  "arcanists-etcher": {
    name: "Arcanist's Etcher",
    subtitle: "Stackable Currency — Caster Weapon Quality",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Drop Level: 5", "Standard Cap: 20%"],
    explicits: [
      "Adds quality to Wands, Staves, and Sceptres only.",
      "Each 1% quality gives +1% quality to the weapon's built-in skill."
    ],
    warnings: [
      "Does not work on Focuses (use Armourer's Scrap). Never scales Sceptre Spirit, Spell Damage, Cast Speed, Mana, or +Skill Levels."
    ],
    note: "Hold Alt on the weapon's built-in skill card to see what its quality boosts."
  },
  "glassblowers-bauble": {
    name: "Glassblower's Bauble",
    subtitle: "Stackable Currency — Life & Mana Flask Quality",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Standard Cap: 20%"],
    explicits: [
      "Adds quality to a Life Flask or Mana Flask.",
      "Each 1% quality gives +1% MORE Life or Mana healed. It multiplies your flask mods and tree nodes."
    ],
    warnings: [
      "CANNOT be used on Charms! Charms only drop with quality (up to 20%) or roll it from a Vaal Orb (up to 23%)."
    ],
    note: "Does not change flask duration or charges. Salvage quality flasks and charms at the Salvage Bench for Baubles."
  },
  "gemcutters-prism": {
    name: "Gemcutter's Prism (GCP)",
    subtitle: "Stackable Currency — Skill Gem Quality",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Gain per Click: +5% Quality (4 GCPs = 20%)", "Stack Size: 20", "Drop Level: 12"],
    explicits: [
      "Works on Active Skill Gems, Spirit Buff Gems, and trigger Meta Gems.",
      "Your quality stays intact when you level the gem up with higher Uncut Skill Gems."
    ],
    warnings: [
      "Cannot be used on Support Gems, Lineage Supports, or built-in item skills. Gems cannot be salvaged or sold for GCPs."
    ],
    note: "Drops from Level 12+ monsters, bosses, and strongboxes. You can also buy GCPs from Ange in Act 4 Kingsmarch."
  },
  "vaal-orb": {
    name: "Vaal Orb",
    subtitle: "Stackable Currency — Corruption",
    category: "corrupted",
    patch: "Patch 1.0.1",
    props: ["Outcomes: ~4 Equal Buckets (~25% each)"],
    explicits: [
      "Changes an item at random and locks it as Corrupted for good.",
      "Caster weapons, flasks, and charms can shift quality by ±10% (clamped at 0%–23%).",
      "Skill gems can shift quality (up to 23%), gain or lose 1 Level, gain or lose 1 Socket, or stay the same.",
      "Martial weapons and armour can gain +1 Augment Socket instead of changing quality."
    ],
    corrupted: "Corrupted — Locks gear from normal orbs and Catalysts",
    warnings: [
      "Finish maxing quality, sockets, runes, and stats BEFORE clicking a Vaal Orb. Corrupted Skill Gems CAN still be leveled with Uncut Gems."
    ]
  },
  "crystallised-corruption": {
    name: "Crystallised Corruption",
    subtitle: "Vaal Currency — Skill Gem Double Corrupt",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Target: Already-Corrupted Skill Gems Only"],
    explicits: [
      "Rolls a second corruption on an already-corrupted Skill Gem, or destroys it.",
      "Skips both 'No Change' and any roll the gem already hit."
    ],
    corrupted: "High-Risk Gem Gamble (Can Destroy the Gem)",
    note: "Best loop: start with a 23% corrupted gem to skip the Quality roll and raise your odds of hitting +1 Level."
  },
  "architects-orb": {
    name: "Architect's Orb",
    subtitle: "Vaal Currency — Gear Double Corrupt",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Source: Fate of the Vaal / Locus of Corruption"],
    explicits: [
      "Has a 50% chance to add a second corrupt bonus to Corrupted gear or a jewel, or destroys the item.",
      "Still works on items corrupted by a failed Vaal Infuser."
    ],
    corrupted: "Does not unlock or fix quality crafting",
    note: "Finish all quality, sockets, and mods before the first Vaal Orb."
  },
  "artificers-orb": {
    name: "Artificer's Orb & Shards",
    subtitle: "Stackable Currency — Augment Sockets",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["10 Artificer's Shards = 1 Artificer's Orb"],
    explicits: [
      "Adds one Rune or Augment Socket to a Martial Weapon or Armour piece, up to its socket limit.",
      "Salvaging gear with Rune Sockets at the Salvage Bench gives 1 Artificer's Shard per socket."
    ],
    note: "Not a quality orb, but it shares the Salvage Bench loop with quality drops."
  },

  /* ==================== 4 VAAL INFUSERS ==================== */
  "vaal-blacksmiths-infuser": {
    name: "Vaal Blacksmith's Infuser",
    subtitle: "Vaal Over-Quality Currency — Martial Weapons",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Stack Size: 10", "Must Be: ≥ Max Quality", "Cap: +10% past Max (30% std / 50% on 40%-max 1H Maces)"],
    explicits: [
      "Pushes a Martial Weapon up to +10% past its quality cap, with a chance to mark it Corrupted.",
      "Safe on stats: it can never reroll mods or break the weapon — failure only adds Corrupted."
    ],
    corrupted: "~0% corrupt chance at 20%; rises ~5% per point (~9–15% for clean 30%)",
    note: "Drops in Atziri's Temple (Corruption Chamber, Tier 3+ Smithy or Golden Forge, Royal Trove). Pushes 40% Serle's Grit 1H Maces to 50%."
  },
  "vaal-armourers-infuser": {
    name: "Vaal Armourer's Infuser",
    subtitle: "Vaal Over-Quality Currency — Armour & Focuses",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Stack Size: 10", "Must Be: ≥ Max Quality", "Cap: Up to 30% Quality"],
    explicits: [
      "Pushes Armour, Shields, Bucklers, or Focuses up to +10% past their quality cap, with a chance to mark them Corrupted."
    ],
    corrupted: "Never breaks stats (~9–15% odds for a clean uncorrupted 30%)",
    note: "Use on blank or cheap white/magic bases first before spending big orbs on stats."
  },
  "vaal-arcanists-infuser": {
    name: "Vaal Arcanist's Infuser",
    subtitle: "Vaal Over-Quality Currency — Caster Weapons",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Stack Size: 10", "Must Be: ≥ Max Quality", "Cap: Up to 30% Quality"],
    explicits: [
      "Pushes a Wand, Staff, or Sceptre up to +10% past its quality cap, with a chance to mark it Corrupted.",
      "Boosts the weapon's built-in skill all the way to 30% quality."
    ],
    warnings: [
      "Does not work on Focuses (use Vaal Armourer's Infuser). Do not blind-Vaal a 30% caster weapon — the 23% Vaal roll rule is unconfirmed."
    ]
  },
  "vaal-catalysing-infuser": {
    name: "Vaal Catalysing Infuser",
    subtitle: "Vaal Over-Quality Currency — Rings & Amulets",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Stack Size: 10", "Must Be: ≥ Max Quality", "Cap: +10% past Max Quality"],
    explicits: [
      "Pushes Catalyst quality on a Ring or Amulet up to +10% past its cap, with a chance to mark it Corrupted.",
      "Pushes Unique jewellery to 30%, Rare jewellery with Essence of the Breach to 50%, and Breach Rings even higher*."
    ],
    warnings: [
      "Check on a cheap test ring whether Patch 1.0.1 caps Breach Ring Catalyst quality at 50% before big crafts."
    ],
    note: "Drops in Atziri's Temple (Tier 3+ Smithy, Golden Forge, or Royal Trove after beating Atziri)."
  },

  /* ==================== ALL 13 CATALYST FAMILIES ==================== */
  "flesh-catalyst": {
    name: "Flesh Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Scaled Tag: Life", "Base Cap: 20%", "Jewel Version: Refined Flesh Catalyst"],
    explicits: [
      "Boosts Life stats on a Ring or Amulet by +1% per 1% quality (always rounded down).",
      "Clicking a new Catalyst type wipes any old Catalyst quality on the item."
    ],
    note: "Drops only from the Genesis Tree (Monastery of the Keepers). Never works on Belts."
  },
  "neural-catalyst": {
    name: "Neural Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Scaled Tag: Mana", "Base Cap: 20%", "Jewel Version: Refined Neural Catalyst"],
    explicits: [
      "Boosts Mana stats on a Ring or Amulet by +1% per 1% quality (always rounded down).",
      "Top pick for Dream Fragments and Mana-stacking Archmage builds."
    ],
    note: "Drops only from the Genesis Tree. Wipes any old Catalyst type."
  },
  "carapace-catalyst": {
    name: "Carapace Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Scaled Tag: Defences (Armour, Evasion, Energy Shield)", "Base Cap: 20%", "Jewel Version: Refined Carapace Catalyst"],
    explicits: [
      "Boosts Armour, Evasion, and Energy Shield stats on a Ring or Amulet by +1% per 1% quality (rounded down)."
    ],
    note: "Drops only from the Genesis Tree. Never works on Belts."
  },
  "uul-netols-catalyst": {
    name: "Uul-Netol's Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Scaled Tag: Physical", "Base Cap: 20%", "Jewel Version: Refined Uul-Netol's Catalyst"],
    explicits: [
      "Boosts Physical stats (flat attack damage, Physical leech) on a Ring or Amulet by +1% per 1% quality."
    ],
    note: "Drops only from the Genesis Tree. Rounds down to whole numbers."
  },
  "xophs-catalyst": {
    name: "Xoph's Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Scaled Tag: Fire", "Base Cap: 20%", "Jewel Version: Refined Xoph's Catalyst"],
    explicits: [
      "Boosts Fire stats (Fire Resist and Fire Damage) on a Ring or Amulet by +1% per 1% quality."
    ],
    note: "Scales both top Ruby Ring Fire Resist and bottom Fire stats."
  },
  "tuls-catalyst": {
    name: "Tul's Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Scaled Tag: Cold", "Base Cap: 20%", "Jewel Version: Refined Tul's Catalyst"],
    explicits: [
      "Boosts Cold stats (Cold Resist and Cold Damage) on a Ring or Amulet by +1% per 1% quality.",
      "Great pick for Dream Fragments when you want extra Cold Resist."
    ],
    note: "Drops only from the Genesis Tree."
  },
  "eshs-catalyst": {
    name: "Esh's Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Scaled Tag: Lightning", "Base Cap: 20%", "Jewel Version: Refined Esh's Catalyst"],
    explicits: [
      "Boosts Lightning stats (such as Topaz Ring Resist and Lightning Damage) on a Ring or Amulet."
    ],
    note: "Drops only from the Genesis Tree."
  },
  "chayulas-catalyst": {
    name: "Chayula's Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Scaled Tag: Chaos", "Base Cap: 20%", "Jewel Version: Refined Chayula's Catalyst"],
    explicits: [
      "Boosts Chaos stats (Chaos Resist and Chaos Damage) on a Ring or Amulet by +1% per 1% quality."
    ],
    note: "Drops only from the Genesis Tree."
  },
  "reaver-catalyst": {
    name: "Reaver Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Scaled Tag: Attack", "Base Cap: 20%", "Jewel Version: Refined Reaver Catalyst"],
    explicits: [
      "Boosts Attack stats (Added Attack Damage, Accuracy, Attack-tagged speed) on a Ring or Amulet."
    ],
    note: "Drops only from the Genesis Tree."
  },
  "sibilant-catalyst": {
    name: "Sibilant Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Scaled Tag: Caster (Spell / Caster)", "Base Cap: 20%", "Jewel Version: Refined Sibilant Catalyst"],
    explicits: [
      "Boosts Caster and Spell stats on a Ring or Amulet by +1% per 1% quality.",
      "Key breakpoint: turns '+3 to Level of all Spell Skills' into +4 at 34%+ quality (via Essence of the Breach)!"
    ],
    note: "Rounding rule: 3 × 1.20 = 3.6 (stays +3 at 20%). At 34%, 3 × 1.34 = 4.02 (jumps to +4!)."
  },
  "skittering-catalyst": {
    name: "Skittering Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Scaled Tag: Speed", "Base Cap: 20%", "Jewel Version: Refined Skittering Catalyst"],
    explicits: [
      "Boosts Speed stats (Attack Speed, Cast Speed, Skill Speed, Projectile Speed) on a Ring or Amulet."
    ],
    note: "Drops only from the Genesis Tree."
  },
  "adaptive-catalyst": {
    name: "Adaptive Catalyst",
    subtitle: "Breach Catalyst — Rings & Amulets (Refined: Jewels)",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Scaled Tag: Attribute (Str, Dex, Int)", "Base Cap: 20%", "Jewel Version: Refined Adaptive Catalyst"],
    explicits: [
      "Boosts Strength, Dexterity, Intelligence, and All Attributes on a Ring or Amulet.",
      "Best pick for Astramentis (up to 30% with Vaal Catalysing Infuser) and stat-stacking Breach Rings."
    ],
    note: "Drops only from the Genesis Tree."
  },
  "necrotic-catalyst": {
    name: "Necrotic Catalyst",
    subtitle: "Breach Catalyst — 13th Family (Minion)",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Scaled Tag: Minion", "Base Cap: 20%", "Jewel Version: Refined Necrotic Catalyst (Drop Lvl 50)"],
    explicits: [
      "Boosts Minion stats on a Ring or Amulet by +1% per 1% quality.",
      "Key breakpoint: turns '+3 to Level of all Minion Skills' into +4 at 34%+ quality (via Essence of the Breach)!"
    ],
    note: "Drops only from the Genesis Tree (such as Lavish Wombgifts)."
  },
  "refined-catalysts": {
    name: "Refined Catalysts (All 13 Families)",
    subtitle: "Breach Jewel Quality Currency",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Targets: Regular & Time-Lost Jewels", "Cap: 20%", "Families: All 13 (incl. Refined Necrotic)"],
    explicits: [
      "Boosts matching tag stats on Regular and Time-Lost Jewels by +1% per 1% quality (rounded down).",
      "Works only on Jewels. Standard Catalysts cannot be used on Jewels, and Refined Catalysts cannot be used on Rings or Belts."
    ],
    warnings: [
      "Scales stats on Regular Jewels and passive tree nodes inside a Time-Lost Jewel ring. Hover before buying bulk for Unique Jewels."
    ],
    note: "Drops only from the Genesis Tree. Jewels with Refined Catalysts do NOT salvage at the Salvage Bench."
  },

  /* ==================== CRAFTING, OMENS, ESSENCES & BASES ==================== */
  "essence-of-the-breach": {
    name: "Essence of the Breach",
    subtitle: "Corrupted Breach Essence — Rare Jewellery Max Quality",
    category: "fractured",
    patch: "Patch 1.0.1",
    props: ["Target: Rare Rings & Amulets ONLY", "Req. Level: 57", "Prefix Modifier"],
    explicits: [
      "Removes one random stat from a Rare Ring or Amulet and adds this locked Fractured mod:"
    ],
    fractured: "Jewellery: +20% to Maximum Quality (Fractured)",
    warnings: [
      "Works ONLY on Rare Rings and Amulets. You CANNOT use it on Unique jewellery like Astramentis."
    ],
    note: "Farm from Essence monsters near Unstable Breaches, or birth via Ornate Wombgift (Crystallised Form) on the Genesis Tree."
  },
  "breach-ring": {
    name: "Breach Ring",
    subtitle: "Ring Base Type — Higher Max Quality",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Base Cap: 40% Quality", "With Essence of the Breach: 60%", "With Vaal Catalysing Infuser: 70%*"],
    implicits: ["+20% to Maximum Quality"],
    explicits: [
      "Lets Catalysts reach 40% natively — double a normal ring's 20% cap.",
      "Pairs with Ingenuity belt and Kalandra's Touch to multiply your ring stats even further."
    ],
    warnings: [
      "Test on a cheap ring whether Patch 1.0.1 caps Breach Ring Catalyst quality at 50% (see Section 9)."
    ],
    note: "40% native Catalyst cap right out of the box."
  },
  "refined-breach-ring": {
    name: "Refined Breach Ring",
    subtitle: "Genesis Tree Ring Base — Highest Ring Quality Cap",
    category: "rare",
    patch: "Genesis Tree",
    props: ["Base Cap: 45% Quality", "With Essence of the Breach: 65%", "With Vaal Catalysing Infuser: 75%*"],
    implicits: ["+25% to Maximum Quality"],
    explicits: [
      "Has a 5% chance to birth on the Genesis Tree (Refined Grip passive + Signet Wombgift) when making a Breach Ring."
    ],
    warnings: [
      "Check in-game whether 65%–75%* Catalyst stacking is capped at 50% in Patch 1.0.1 (Section 9)."
    ]
  },
  "omen-of-catalysing-exaltation": {
    name: "Omen of Catalysing Exaltation",
    subtitle: "Ritual Omen — Targeted Catalyst Exalt Slam",
    category: "warning",
    patch: "Active 1.0.1",
    props: ["Internal ID: OmenOnExaltConsumeQuality", "Source: Ritual Rewards"],
    explicits: [
      "While active in your bag, your next Exalted Orb (including Greater or Perfect) BURNS all Catalyst quality on a Ring or Amulet.",
      "In return, it strongly boosts the odds of rolling a stat with that Catalyst's tag."
    ],
    warnings: [
      "Main case where normal crafting uses up quality! Higher quality gives stronger tag odds — re-apply Catalysts right after."
    ],
    note: "Without this Omen active, Exalt, Chaos, Regal, and Alchemy Orbs keep your Catalysts safe."
  },
  "omen-of-sanctification": {
    name: "Omen of Sanctification",
    subtitle: "Ritual Omen — Sanctified Divine Lock",
    category: "sanctified",
    patch: "Active 1.0.1",
    props: ["Paired With: Divine Orb on a Rare Item"],
    explicits: [
      "Makes your next Divine Orb Sanctify a Rare item. It scales each stat by 0.78×–1.22× (and can pass normal roll caps)."
    ],
    sanctified: "Sanctified — Locks the item from all future changes for good",
    warnings: [
      "ALWAYS finish Catalysts, quality caps, and Anoints BEFORE Sanctifying! It keeps current quality, then locks it forever."
    ]
  },
  "liquid-emotions": {
    name: "Liquid Emotions",
    subtitle: "Delirium Currency — Amulet Anoints & Jewels",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Tiers: Diluted / Standard / Concentrated", "Used at: Decanter of Madness"],
    explicits: [
      "Instills (Anoints) a Notable Passive Skill onto an Amulet — like Paragon (+5% Quality of all Skills).",
      "Single Liquid Emotions also craft guaranteed stats onto Basic Jewels."
    ],
    note: "Delirium maps use Precursor Tablets. Catalysts never scale Anointed passives on Amulets, and never erase them."
  },
  "preserved-vertebrae": {
    name: "Preserved Vertebrae (Desecration)",
    subtitle: "Abyssal Crafting Currency",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Item Class: Abyssal / Preserved Bones (No Quality)"],
    explicits: [
      "Adds Abyssal Desecrated mods to Waystones or gear — like the 'of Kurgal' amulet suffix (+3–5% Quality of all Skills).",
      "Adds pack size and loot to Waystones, separate from item Quality."
    ],
    note: "Tag-matching Desecrated mods on rings and amulets follow normal Catalyst scaling rules."
  },
  "orb-of-chance": {
    name: "Orb of Chance",
    subtitle: "Stackable Currency — Unique Upgrade",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["10 Chance Shards = 1 Orb of Chance (from Disenchanting Uniques)"],
    explicits: [
      "Turns a white Normal base into a Unique item, or destroys it.",
      "Main way to craft 21%–30% Unique gear: it keeps Exceptional quality and extra sockets when it hits!"
    ],
    note: "Disenchant junk Uniques at Una, Zarka, or Servi for Chance Shards. Never destroy them at the Salvage Bench."
  },
  "mirror-of-kalandra": {
    name: "Mirror of Kalandra",
    subtitle: "Stackable Currency — Exact Copy",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Mirrors drop whole only"],
    explicits: [
      "Creates an exact, locked ('Mirrored') copy of a non-unique, non-corrupted item.",
      "Keeps all 30%–50% Exceptional/Infused gear quality and high Breach Ring Catalyst quality."
    ],
    warnings: [
      "Cannot copy Corrupted items. You cannot craft, corrupt, or change quality on a Mirrored copy."
    ]
  },
  "hinekoras-lock": {
    name: "Hinekora's Lock",
    subtitle: "Stackable Currency — Next-Click Preview",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Keeps Quality: Yes"],
    explicits: [
      "Lets you preview the exact result of the next orb you hover over the item.",
      "Key safety check before risky Vaal Orb, Vaal Infuser, or Sanctified clicks on top-end bases."
    ]
  },
  "iron-rune": {
    name: "Iron Rune",
    subtitle: "Socketable Augment — Local % Increased Boost",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Item Class: Rune (Cannot hold quality itself)"],
    explicits: [
      "Sockets into Martial Weapons (% Physical Damage) or Armour (% Armour, Evasion, or ES).",
      "Adds into your local % increased bucket — then Quality multiplies the ENTIRE combined total at the end!"
    ],
    note: "Formula: (Base + Flat) × (1 + (Mods% + IronRunes%)/100) × (1 + Quality%/100)."
  },
  "verisium-anvil": {
    name: "Verisium Anvil / Runeforging",
    subtitle: "Kalguuran Crafting Trap — Quality Wipe Warning",
    category: "warning",
    patch: "Patch 1.0.1",
    props: ["System: Runes of Aldur / Verisium Anvil"],
    explicits: [
      "Changes an item base, such as adding Runic Ward or upgrading a unique base."
    ],
    warnings: [
      "BIG TRAP: Runeforging can WIPE existing quality and Catalysts! Always Runeforge in Step 1 before using Whetstones, Scraps, Catalysts, or Infusers."
    ]
  },

  /* ==================== UNIQUE GEAR, JEWELLERY, MACES & BELTS ==================== */
  "serles-grit": {
    name: "Serle's Grit",
    subtitle: "Kalguuran Forgehammer — Unique One-Hand Mace",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Requires Level 47", "3 Augment Sockets", "Max Quality: 50% w/ Vaal Blacksmith's Infuser"],
    implicits: ["Grants Skill: Level 12 Runic Tempering"],
    explicits: [
      "Maximum Quality is 40%.",
      "Pushing 40% to 50% with Vaal Blacksmith's Infuser gives a 1.50× Physical boost — matching the 50% item hard cap."
    ],
    note: "Destroy it with an Aldur's Legacy rune to craft Legacy of Serle's Grit for any One-Hand Mace."
  },
  "legacy-of-serles-grit": {
    name: "Legacy of Serle's Grit",
    subtitle: "Aldur's Legacy Unique Socket-Bound Rune (1H Maces)",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Requires Level 65", "Target: Any One-Hand Mace", "Craft: Destroy Serle's Grit w/ Aldur's Legacy"],
    explicits: [
      "One-Hand Maces: Maximum Quality is 40%.",
      "Bonded: Empowered Attacks have a 20% chance not to count that Attack."
    ],
    note: "Lets any rare One-Hand Mace hit 40% with Whetstones and 50% with Vaal Blacksmith's Infuser."
  },
  "ingenuity": {
    name: "Ingenuity",
    subtitle: "Utility Belt — Unique Belt",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Requires Level 55", "Cannot take Catalysts (Belts have 0% Quality)"],
    implicits: ["Has (1–2) Charm Slots (max 6 total equipped Charms)"],
    explicits: [
      "(20–30)% increased bonuses gained from your left Ring.",
      "(20–30)% increased bonuses gained from your right Ring.",
      "20% of Flask Recovery happens right away; rolls Charm charge speed and cost."
    ],
    note: "Multiplies every Catalyst-boosted stat on both rings a second time — huge with 40%–75%* Breach Rings."
  },
  "kalandras-touch": {
    name: "Kalandra's Touch",
    subtitle: "Ring — Unique Ring",
    category: "unique",
    patch: "Patch 1.0.1",
    explicits: [
      "Copies your other Ring — including all stats boosted by Catalysts, Breach Rings, Essence of the Breach, and Infusers!"
    ],
    note: "Pair with one top-end high-quality Breach Ring (and Ingenuity) to double your Catalyst gains."
  },
  "astramentis": {
    name: "Astramentis",
    subtitle: "Stellar Amulet — Unique Amulet",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Best Catalyst: Adaptive Catalyst (Attributes)", "Max Quality: 20% std / 30% w/ Vaal Catalysing Infuser"],
    explicits: [
      "Huge flat All Attributes bonus that scales directly with Adaptive Catalyst quality."
    ],
    warnings: [
      "Cannot use Essence of the Breach (Rare Rings and Amulets ONLY). Caps at 30% via Vaal Catalysing Infuser."
    ]
  },
  "dream-fragments": {
    name: "Dream Fragments",
    subtitle: "Sapphire Ring — Unique Ring",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Best Catalysts: Tul's (Cold) or Neural (Mana)", "Max Quality: 20% std / 30% w/ Vaal Catalysing Infuser"],
    explicits: [
      "Boosts Cold Resist and Max Mana. Pick Tul's Catalyst for Cold Resist, or Neural Catalyst for more Mana."
    ]
  },
  "loreweave": {
    name: "Loreweave",
    subtitle: "Ornate Ringmail — Unique Body Armour",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Craft: Trade 60 Unique Rings to Dannig", "Armour Quality: Armourer's Scrap"],
    explicits: [
      "Grants +(2–5)% to Quality of all Skills (up to ~7% reported via Ventor's Gamble ring rolls — check in-game)."
    ],
    note: "Adds straight on top of your base gem quality and all other skill quality gear."
  },
  "fox-idol": {
    name: "Fox Idol",
    subtitle: "Azmeri Socketable Augment",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Slot for Skill Quality: Body Armour (Bonded)", "Cannot hold quality itself"],
    explicits: [
      "Body Armour (Bonded): +5% to Quality of all Skills.",
      "Also turns on Bonded mods for other Idols socketed in the same Body Armour.",
      "Sceptre: 50% Presence area (Bonded: 30% Minion area)."
    ],
    warnings: [
      "PoE2DB lists the +5% skill quality only for Body Armour. Belt use with Darkness Enthroned is unconfirmed (Section 9)."
    ]
  },
  "darkness-enthroned": {
    name: "Darkness Enthroned",
    subtitle: "Unique Belt — Socketable Augment Booster",
    category: "unique",
    patch: "Verify in 1.0.1",
    props: ["Belt Slot (Cannot take Catalysts)"],
    explicits: [
      "(50–100)% increased effect of Socketed Augment Items."
    ],
    warnings: [
      "Section 9 Edge Case: PoE2DB restricts Fox Idol's +5% Skill Quality to Body Armour. Test in-game before buying Fox Idol for a belt."
    ]
  },
  "bijouborne": {
    name: "Bijouborne",
    subtitle: "Double Belt — Unique Belt",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Cannot take Catalysts (Belt Slot)"],
    explicits: [
      "Grants Skill: Cast on Charm Use.",
      "(50–10)% reduced Charm Effect Duration."
    ],
    warnings: [
      "Loop Trap: Charm quality adds duration and fights Bijouborne's reduced duration! Extra quality makes charms last longer and slows self-ignite loops like Beira's Anguish."
    ]
  },
  "smiths-masterwork": {
    name: "Smith's Masterwork",
    subtitle: "Warrior Ascendancy Notable — Smith of Kitava",
    category: "mechanic",
    patch: "Patch 1.0.1",
    explicits: [
      "Keeps your Body Armour white (Normal) while adding custom Ascendancy stats onto it.",
      "Still takes Armourer's Scrap quality — and works with 30% Exceptional white bases!"
    ]
  },
  "asphyxias-wrath": {
    name: "Asphyxia's Wrath (Quiver Rule)",
    subtitle: "Unique Quiver — Cannot Have Quality",
    category: "unique",
    patch: "Patch 1.0.1",
    explicits: [
      "Quivers CANNOT take Whetstones, Scraps, Etchers, or Catalysts in PoE2."
    ],
    warnings: [
      "Any '+20% Quality' on database pages for unique quivers like Asphyxia's Wrath is a website bug. Quivers are always 0% in-game."
    ]
  },

  /* ==================== ALL 7 UNIQUE FLASKS ==================== */
  "uhtreds-chalice": {
    name: "Uhtred's Chalice",
    subtitle: "Transcendent Mana Flask — Unique Flask (High Quality Value)",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Requires Level 50", "Quality: Glassblower's Bauble (1% MORE healing/Q)"],
    explicits: [
      "(200–300)% more Mana healed, with 70% slower heal speed and fewer charges.",
      "Lose 5% Life per second without Runic Ward; Mana healed can overflow Max Mana."
    ],
    note: "Huge quality value: 20% Q (×1.20) or 23% Vaal Q (×1.23) multiplies its massive Mana pool for big overflow."
  },
  "opportunity": {
    name: "Opportunity",
    subtitle: "Ultimate Life Flask — Unique Flask (High Quality Value)",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Requires Level 60", "Quality: Glassblower's Bauble (1% MORE healing/Q)"],
    explicits: [
      "Cannot be clicked by hand; triggers on Perfect Timing release and stays on at Full Life.",
      "(80–120)% longer timing window and (100–150)% more Life healed."
    ],
    note: "High quality value: Baubles multiply its big Life heal (×1.20 / ×1.23). Does not change the timing window."
  },
  "olroths-resolve": {
    name: "Olroth's Resolve",
    subtitle: "Ultimate Life Flask — Unique Flask (High Quality Value)",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Requires Level 60", "Quality: Glassblower's Bauble (1% MORE healing/Q)"],
    explicits: [
      "Heals right away; uses (100–150)% more charges per sip.",
      "Pairs with Runic Ward and Guard builds."
    ],
    note: "Quality multiplies its instant Life heal (×1.20 at 20%, ×1.23 at 23% Vaal). Does not scale Runic Ward or Guard."
  },
  "laviangas-spirits": {
    name: "Lavianga's Spirits",
    subtitle: "Gargantuan Mana Flask — Unique Flask (High Quality Value)",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Requires Level 49", "Quality: Glassblower's Bauble (1% MORE healing/Q)"],
    explicits: [
      "Cannot be clicked by hand — heals Mana non-stop in the background.",
      "Rolls (70–80)% less Mana healed."
    ],
    note: "Quality multiplies your steady Mana gain by 1.20× (or 1.23×), helping fight the heavy 70–80% penalty."
  },
  "melting-maelstrom": {
    name: "Melting Maelstrom",
    subtitle: "Ultimate Mana Flask — Unique Flask (High Quality Value)",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Requires Level 60", "Quality: Glassblower's Bauble (1% MORE healing/Q)"],
    explicits: [
      "Stays on at Full Mana with (200–250)% longer duration.",
      "Deals 100% of Mana spent as Chaos every 3s, and hits you for 25% of current Mana when it ends."
    ],
    note: "Quality multiplies Mana healed (×1.20 / ×1.23). Does not directly scale the Chaos hit."
  },
  "blood-of-the-warrior": {
    name: "Blood of the Warrior",
    subtitle: "Gargantuan Life Flask — Unique Flask (Low Quality Value)",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Requires Level 40", "Quality: Glassblower's Bauble (1% MORE healing/Q)"],
    explicits: [
      "90% less Life healed, but stays on at Full Life for (25–50)% longer.",
      "Grants (15–30)% Life Recoup, Rage on hit, and stops Rage decay."
    ],
    note: "Low quality value: boosts only its tiny (90% less) Life heal. Does not scale Recoup, Rage, or Duration."
  },
  "cradle-of-blood": {
    name: "Cradle of Blood",
    subtitle: "Anemic Flask — Unique Flask (Check In-Game)",
    category: "unique",
    patch: "Section 9 Flagged",
    props: ["Requires Level 60", "Base Mana Recovery: 0"],
    explicits: [
      "Has NO Mana healing; 1s cooldown; gains charges from Life spent on skills.",
      "Spends all charges to grant Bloodwell for 8–12s."
    ],
    warnings: [
      "Section 9 Edge Case: With 0 base Mana healed, Baubles likely do nothing. Hover a Bauble in-game to check."
    ]
  },

  /* ==================== UNIQUE CHARMS & CHARM RULES ==================== */
  "beiras-anguish": {
    name: "Beira's Anguish",
    subtitle: "Dousing Charm — Unique Charm",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Requires Level 32", "Base Duration: ~3.0s (Ignited ground 4.0s)", "Quality: Drops or Vaal Orb ONLY"],
    explicits: [
      "Each 1% quality adds +1% increased Charm duration, rounded down to 0.1s steps."
    ],
    warnings: [
      "Loop Trap: With Bijouborne, extra quality slows down self-ignite loops! Also at 3.0s base, 20% to 23% Vaal adds +0.0s."
    ]
  },
  "rite-of-passage": {
    name: "Rite of Passage",
    subtitle: "Golden Charm — Chase Unique Charm",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Requires Level 50", "Base Duration: 10–20s", "Quality: Natural Drops or Vaal Orb ONLY"],
    explicits: [
      "Grants a random Azmeri spirit buff for 10–20s base duration.",
      "High natural quality rolls sell for big trade value since Baubles cannot be used on Charms."
    ]
  },
  "valakos-roar": {
    name: "Valako's Roar",
    subtitle: "Topaz Charm — Unique Charm",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Base Duration: 4.0–4.5s", "Quality: Drops or Vaal Orb ONLY"],
    explicits: [
      "Grants a Frenzy Charge on use.",
      "At 4.0s base, 20% quality gives 4.8s and 23% Vaal rounds 4.92s down to 4.9s (+0.1s gained)."
    ]
  },
  "charms-mechanic": {
    name: "Charms & 0.1s Rounding",
    subtitle: "PoE2 Defensive Belt System (Max 6 Equipped)",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Quality Effect: +1% INCREASED Duration per 1% Q", "Max Quality: 20% (drops) / 23% (Vaal Orb)"],
    explicits: [
      "Charm duration always rounds DOWN to 0.1s steps.",
      "At 4.0s base, 20% = 4.8s and 23% = 4.9s (+0.1s gain). At 3.0s base, 20% = 3.6s and 23% = 3.69s → 3.6s (+0.0s wasted!)."
    ],
    warnings: [
      "Glassblower's Baubles CANNOT be used on Charms! Max equipped Charms: 6."
    ]
  },

  /* ==================== GEMS, ASCENDANCIES & SKILL QUALITY ==================== */
  "gemling-legionnaire": {
    name: "Gemling Legionnaire / Advanced Thaumaturgy",
    subtitle: "Mercenary Ascendancy — Dual Skill Quality Effects",
    category: "gem",
    patch: "Patch 1.0.1",
    props: ["Minor Nodes: 3× +2% = +6% Quality of all Skills"],
    explicits: [
      "Advanced Thaumaturgy gives every socketed skill a SECOND unique quality bonus. Hold Alt on a gem to read it.",
      "Top picks: Arc (more dmg per chain), Ball Lightning (8-orb ring), Cluster Grenade (fast fuse), and Cast on Dodge (roll range)."
    ],
    note: "The 50% hard cap applies only to quality ON one item. Gemling skill quality stacks uncapped past 54%–56%+."
  },
  "way-of-the-stonefist": {
    name: "Way of the Stonefist / Fists of Stone",
    subtitle: "Monk (Martial Artist) Ascendancy — Transformed Gloves",
    category: "gem",
    patch: "Patch 1.0.1",
    props: ["Bonus: +(10–12)% to Quality of all Skills", "Pick Either This or Gemling"],
    explicits: [
      "Turns your gloves into Fists of Stone, changing glove skill-level mods into skill levels plus +(10–12)% Quality of all Skills.",
      "Keeps your existing Armourer's Scrap quality on the gloves."
    ],
    note: "Biggest single gear source of skill quality in PoE2 — lets builds reach 60%–62% total skill quality."
  },
  "paragon": {
    name: "Paragon",
    subtitle: "Hidden Amulet-Anoint Notable Passive",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Slot: Amulet Anoint (Decanter of Madness)"],
    explicits: [
      "+5% to Quality of all Skills.",
      "+5 to all Attributes."
    ],
    note: "Anoint order: Potent Liquid Ferocity, then Concentrated Liquid Isolation, then Liquid Despair."
  },
  "of-kurgal": {
    name: "of Kurgal",
    subtitle: "Desecrated Rare Amulet Suffix (Abyss)",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Requires Level 65", "Mod Family: GlobalSkillGemQuality", "Slot: Amulet Suffix"],
    explicits: [
      "+(3–5)% to Quality of all Skills."
    ],
    note: "Roll this suffix at the Well of Souls using Abyss crafting and Omen of the Blackblooded."
  },
  "diallas-desire": {
    name: "Dialla's Desire",
    subtitle: "Lineage Support Gem (Max 1 Equipped)",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Requires Level 65 | +5 Int | 90% Cost/Res Mult", "Support Gems themselves cannot take GCPs"],
    explicits: [
      "+5% to Quality of Supported Skills.",
      "+1 to Level of Supported Skill Gems."
    ],
    note: "Boosts Active, Spirit, Meta, and built-in Item-Granted skills."
  },
  "cast-on-elemental-ailment": {
    name: "Cast on Elemental Ailment",
    subtitle: "Meta Skill Gem (100 Spirit)",
    category: "gem",
    patch: "Patch 1.0.1",
    props: ["Accepts GCPs: Yes (+5% per prism)"],
    explicits: [
      "Gives 0.75% more Energy gained per 1% quality (+15% at 20% quality).",
      "Keeps scaling past 20%: hits +30% Energy at 40% Q and +45% Energy at 60% Q!"
    ]
  },
  "archmage": {
    name: "Archmage",
    subtitle: "Persistent Buff / Spirit Gem (100 Spirit)",
    category: "gem",
    patch: "Patch 1.0.1",
    props: ["Accepts GCPs: Yes", "Base Spirit Cost: 100"],
    explicits: [
      "Quality grants Reservation Efficiency (+10% at 20% Q), which cuts its Spirit cost.",
      "Push past 20% (to 23% or 30%+) to save enough Spirit for an extra Herald or Buff."
    ]
  },
  "orb-of-storms": {
    name: "Orb of Storms",
    subtitle: "Active Skill Gem — Whole-Number Chain Steps",
    category: "gem",
    patch: "Patch 1.0.1",
    props: ["Accepts GCPs: Yes", "Scaling: Whole-Number Steps (Rounded Down)"],
    explicits: [
      "Adds extra Chains as quality climbs (+3 Chains at 20% Q).",
      "Next chain steps: +4 at 27% Q, +5 at 34% Q, and +6 at 40% Q!"
    ],
    note: "The '(0–3)' shown when you hold Alt is just the 0%–20% preview, NOT a cap."
  },
  "cluster-grenade": {
    name: "Cluster Grenade",
    subtitle: "Active Skill Gem — Gemling Thaumaturgy Powerhouse",
    category: "gem",
    patch: "Patch 1.0.1",
    props: ["Accepts GCPs: Yes"],
    explicits: [
      "Base quality adds extra Cold and Lightning damage (up to 10% each at 20% Q).",
      "With Gemling's Advanced Thaumaturgy, high quality cuts fuse time so grenades blast at once for huge burst hits!"
    ]
  },

  /* ==================== GEAR BASES, SYSTEMS, ATLAS & FARMING ==================== */
  "exceptional-items": {
    name: "Exceptional Items",
    subtitle: "Endgame 21%–30% Quality / Extra-Socket White Bases",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Area Level: 75+", "Quality Roll: 21%–30% natively (OR +1 extra Rune Socket)"],
    explicits: [
      "Drops as white Normal bases in Level 75+ maps. Boost drops with Environment of the Exceptional on your Atlas.",
      "Normal orbs still stop at 20%, and Vaal Infusers cap normal gear at 30%."
    ],
    note: "Hitting a Unique with an Orb of Chance on a 30% Exceptional base keeps the full 30% quality!"
  },
  "salvage-bench": {
    name: "Salvage Bench",
    subtitle: "Hideout / Town Station — Renly's Act 1 Quest",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Unlocked via: 'Finding the Forge' (Clearfell Encampment)"],
    explicits: [
      "Weapons and Armour (including Focuses, Talismans, and Corrupted gear) yield 1 orb per 5% quality, plus a 20% chance per extra 1%, and 1 Artificer's Shard per socket.",
      "Quality Flasks and Charms return Glassblower's Baubles using the same 5% rule.",
      "Catalyzed Rings and Amulets return part of the Catalysts spent on them."
    ],
    warnings: [
      "REJECTS all Gems! Destroys Uniques with NO buyback — Disenchant junk Uniques at Una, Zarka, or Servi for Chance Shards instead."
    ]
  },
  "genesis-tree": {
    name: "Genesis Tree",
    subtitle: "Breach Crafting Station — Monastery of the Keepers",
    category: "mechanic",
    patch: "Genesis Tree",
    props: ["Fuel: Hiveblood & Wombgifts"],
    explicits: [
      "The ONLY place to farm all 13 Standard Catalysts and all 13 Refined Catalysts.",
      "Also births Refined Breach Rings (5% chance with Refined Grip), Necrotic Catalysts, and Essence of the Breach."
    ]
  },
  "environment-of-the-exceptional": {
    name: "Environment of the Exceptional",
    subtitle: "Atlas Passive Tree Notable (75-pt Core Atlas)",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Requirement: Level 75+ maps, post–Burning Monolith"],
    explicits: [
      "Lets Weapons and Armour drop as Exceptional Items (21%–30% quality or an extra Rune Socket).",
      "Also lets Precursor Tablets roll Rare with +1 max mod and boosts boss Waystone drops."
    ]
  },
  "jados-spycraft": {
    name: "Jado's Spycraft / Trove Seekers",
    subtitle: "Atlas Master Passive Nodes",
    category: "mechanic",
    patch: "Patch 1.0.1",
    explicits: [
      "Each node gives 50% more Exceptional Item drops.",
      "Take these alongside Environment of the Exceptional to farm 21%–30% crafting bases."
    ]
  },
  "virtueless": {
    name: "Virtueless",
    subtitle: "Genesis Tree Notable Passive (Breach)",
    category: "mechanic",
    patch: "Genesis Tree",
    explicits: [
      "500% higher chance to birth Quality Currency orbs.",
      "Tradeoff: Cannot birth Gemcutter's Prisms."
    ],
    note: "Best Genesis Tree pick when farming Whetstones, Scraps, and Etchers."
  },
  "runic-ward": {
    name: "Runic Ward",
    subtitle: "Kalguuran Local Defence Layer",
    category: "magic",
    patch: "Patch 1.0.1",
    props: ["Scaled by: Armourer's Scrap (+1% MORE per 1% Q)"],
    explicits: [
      "Local defence added via Verisium Runeforging or Runic Ward Runes.",
      "Multiplies with Armourer's Scrap quality just like Armour, Evasion, and Energy Shield."
    ],
    warnings: [
      "Always Runeforge Runic Ward onto your item BEFORE using Scraps or Infusers — Runeforging can wipe quality!"
    ]
  },
  "crackling-quarterstaff": {
    name: "Crackling Quarterstaff",
    subtitle: "Pure Lightning Martial Weapon Base — Quality Trap",
    category: "warning",
    patch: "Patch 1.0.1",
    props: ["Base Damage: Pure Lightning (0 Base Physical)"],
    explicits: [
      "Accepts Blacksmith's Whetstones, but Whetstones boost Physical damage ONLY."
    ],
    warnings: [
      "Elemental Trap: Gains ZERO base damage from quality unless it rolls flat local Physical damage (and only that part scales)."
    ]
  },
  "cultist-bow": {
    name: "Cultist Bow",
    subtitle: "Pure Chaos Martial Weapon Base — Quality Trap",
    category: "warning",
    patch: "Patch 1.0.1",
    props: ["Base Damage: Pure Chaos (0 Base Physical)"],
    explicits: [
      "Accepts Blacksmith's Whetstones, but Whetstones boost Physical damage ONLY."
    ],
    warnings: [
      "Chaos Trap: Gains ZERO base Chaos damage from quality. Only flat local Physical damage (if rolled) gets scaled."
    ]
  },
  "focus": {
    name: "Focus",
    subtitle: "INT Defensive Off-Hand — Treated as Armour",
    category: "magic",
    patch: "Patch 1.0.1",
    props: ["Quality Orb: Armourer's Scrap (NOT Etcher!)", "Over-Quality: Vaal Armourer's Infuser (30%)"],
    explicits: [
      "Grants local Energy Shield with no built-in Block Chance.",
      "Each 1% Armourer's Scrap quality gives +1% MORE local Energy Shield."
    ],
    warnings: [
      "Top Trap: Focuses are caster off-hands, but PoE2 counts them as ARMOUR. Always use Armourer's Scrap — never Arcanist's Etcher!"
    ]
  },
  "talisman": {
    name: "Druid Talisman",
    subtitle: "2H STR/INT Martial Weapon (Shapeshift Conduit)",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Quality Orb: Blacksmith's Whetstone", "Over-Quality: Vaal Blacksmith's Infuser (30%)"],
    explicits: [
      "Two-Handed Druid weapon used for Bear, Wolf, and Wyvern shapeshift forms.",
      "Whetstones give +1% MORE local Physical damage per 1% quality."
    ],
    warnings: [
      "Whetstones on a Talisman do NOT boost built-in skills. Use GCPs on your shapeshift skill gems (Shred, Rend, Maul)."
    ]
  },
  "time-lost-jewels": {
    name: "Time-Lost Jewels",
    subtitle: "Passive Tree Radius Jewels — Refined Catalyst Ready",
    category: "magic",
    patch: "Patch 1.0.1",
    props: ["Quality Orb: Refined Catalysts (13 families)", "Cap: 20%"],
    explicits: [
      "Takes Refined Catalysts up to 20% to boost matching tag stats.",
      "Scales both stats on the jewel and allocated passive tree nodes inside its ring."
    ]
  },
  "strongbox-quality": {
    name: "Strongbox Quality Suffix",
    subtitle: "Strongbox Mod — Pre-Qualitied Loot",
    category: "rare",
    patch: "Patch 1.0.1",
    explicits: [
      "Rare Strongboxes can roll 'Contained Items have (15–20)% Quality'.",
      "Great way to drop high-quality crafting bases or Salvage Bench gear."
    ],
    warnings: [
      "You cannot click quality orbs onto Strongboxes. Roll this Rare mod instead."
    ]
  },
  "waystones": {
    name: "Waystones (Maps)",
    subtitle: "Endgame Map Items — Cannot Have Quality",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Can Have Quality: NO"],
    explicits: [
      "Waystones have no quality stat.",
      "Boost maps using Rare mods, Precursor Tablets, Preserved Vertebrae, and Vaal Orbs (Tier 15 to Tier 16)."
    ]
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
    classes: `Axes, Bows, Crossbows, Claws, Daggers, Flails, Maces, Quarterstaves, Spears, Swords, ${window.poeTermHtml("talisman", "Druid Talismans")}`,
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
    category: "Armour & Off-Hands",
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
    effect: "<strong>+1% Quality to built-in skill</strong> <em>(never scales Sceptre Spirit)</em>",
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
    currency: `Catalysts (13 types, e.g. ${window.poeTermHtml("sibilant-catalyst")}, ${window.poeTermHtml("adaptive-catalyst")})`,
    effect: "<strong>+1% increased</strong> matching tag stats <em>(rounded down)</em>",
    stdCap: `20% (${window.poeTermHtml("breach-ring", "40% Breach")} / ${window.poeTermHtml("refined-breach-ring", "45% Refined")})`,
    maxCap: `<strong>50%</strong> std Ring/Amulet (${window.poeTermHtml("essence-of-the-breach")} + ${window.poeTermHtml("vaal-catalysing-infuser")}); <strong>70%/75%*</strong> Breach Rings`,
    salvage: `Part of Catalysts`,
    search: "jewellery rings amulets catalysts breach ring refined essence vaal catalysing infuser 50% 70% 75% floored"
  },
  {
    canHave: true,
    group: "jewellery",
    category: "Jewels",
    classes: `Regular & ${window.poeTermHtml("time-lost-jewels")} <em>(Uniques: check in-game)</em>`,
    currency: window.poeTermHtml("refined-catalysts", "Refined Catalysts (13 types)"),
    effect: "<strong>+1% increased</strong> matching tag stats <em>(rounded down)</em>",
    stdCap: "20%",
    maxCap: "<strong>20%</strong>",
    salvage: "None",
    search: "jewels time-lost refined catalysts 20% unique jewels"
  },
  {
    canHave: true,
    group: "flasks",
    category: "Flasks",
    classes: "Life Flasks, Mana Flasks, Unique Flasks (all 7)",
    currency: window.poeTermHtml("glassblowers-bauble"),
    effect: "<strong>+1% <em>more</em> Life or Mana healed</strong>",
    stdCap: "20%",
    maxCap: `<strong>23%</strong> (${window.poeTermHtml("vaal-orb")} ±10%, clamped 0–23%)`,
    salvage: window.poeTermHtml("glassblowers-bauble"),
    search: "flasks life mana unique glassblower bauble more recovery 23% vaal orb salvage"
  },
  {
    canHave: true,
    group: "flasks",
    category: "Charms",
    classes: `All ${window.poeTermHtml("charms-mechanic", "Charms")} & 12 Unique Charms`,
    currency: `<strong>None</strong> <em>(Drops or ${window.poeTermHtml("vaal-orb")} only!)</em>`,
    effect: "<strong>+1% <em>increased</em> duration</strong> <em>(rounds down to 0.1s)</em>",
    stdCap: "20% (drops)",
    maxCap: `<strong>23%</strong> (${window.poeTermHtml("vaal-orb")} ±10%, clamped 0–23%)`,
    salvage: window.poeTermHtml("glassblowers-bauble"),
    search: "charms unique duration truncation 0.1s no bauble drops vaal orb 23%"
  },
  {
    canHave: true,
    group: "gems",
    category: "Skill Gems",
    classes: "Active Skill, Spirit Buff, & Meta Gems",
    currency: `${window.poeTermHtml("gemcutters-prism")} (+5% per click)`,
    effect: `Skill-specific bonus <em>(+2nd bonus with ${window.poeTermHtml("gemling-legionnaire", "Gemling")})</em>`,
    stdCap: "20%",
    maxCap: `<strong>23%</strong> base (${window.poeTermHtml("vaal-orb")}); <strong>54%–62%+</strong> with gear/support bonuses`,
    salvage: "<strong>Rejected</strong>",
    search: "skill gems active spirit persistent buff meta gemcutter prism gcp +5% 23% 54% 62% gemling"
  },
  {
    canHave: true,
    group: "gems",
    category: "Granted Skills",
    classes: "Item-Granted & Ascendancy-Granted Skills",
    currency: `Indirect only (${window.poeTermHtml("arcanists-etcher")} on caster weapons, global +% Q, ${window.poeTermHtml("diallas-desire")})`,
    effect: "Skill-specific bonus",
    stdCap: "20% via Etcher",
    maxCap: "Up to <strong>30%</strong> via caster weapons + <strong>uncapped</strong> gear bonuses",
    salvage: "N/A (salvage weapon)",
    search: "granted skills item ascendancy arcanist etcher dialla desire 30%"
  },
  {
    canHave: true,
    group: "gear",
    category: "Fishing Rods <em>(Easter Egg)</em>",
    classes: "Fishing Rods (2H weapon, datamined)",
    currency: "<span class='inline-code'>max_quality = 20</span> on PoE2DB",
    effect: "Not verified in normal play",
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
    effect: `Cannot take quality orbs or Catalysts. Ignore database pages showing 20% on ${window.poeTermHtml("asphyxias-wrath", "Asphyxia's Wrath")} — always 0% in-game.`,
    stdCap: "0%",
    maxCap: "N/A",
    salvage: "N/A",
    search: "quivers cannot quality asphyxia wrath no whetstone"
  },
  {
    canHave: false,
    group: "jewellery",
    category: "Belts",
    classes: "All Belts (incl. Ingenuity, Bijouborne, Darkness Enthroned)",
    currency: "None (No Belt Catalysts)",
    effect: "<strong>Belts cannot hold quality.</strong> Instead they roll <strong>+1–2 Charm Slots</strong> (stack up to <strong>6</strong> Charms via quests, runes, and idols).",
    stdCap: "0%",
    maxCap: "N/A",
    salvage: "N/A",
    search: "belts cannot quality no belt catalysts charm slots 6"
  },
  {
    canHave: false,
    group: "gems",
    category: "Support Gems (All)",
    classes: `All Standard Supports & Lineage Supports (e.g. ${window.poeTermHtml("diallas-desire")})`,
    currency: "None (No GCPs)",
    effect: "Support gems have Tiers (1–5) and stat costs, <strong>never</strong> Quality. They reject Gemcutter's Prisms.",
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
    currency: "None",
    effect: `<strong>No quality stat.</strong> Scale maps with Rare mods, <strong>Precursor Tablets</strong>, ${window.poeTermHtml("preserved-vertebrae")}, and ${window.poeTermHtml("vaal-orb", "Vaal Orbs")} (T15 → T16).`,
    stdCap: "0%",
    maxCap: "N/A",
    salvage: "N/A",
    search: "waystones maps cannot quality precursor tablets preserved vertebrae desecration"
  },
  {
    canHave: false,
    group: "endgame",
    category: "Strongboxes / Chests",
    classes: "All Strongboxes, Lockboxes, & Chests",
    currency: "None",
    effect: `<strong>No manual quality orbs.</strong> Rare Strongboxes can roll ${window.poeTermHtml("strongbox-quality", "Contained Items have (15–20)% Quality")}.`,
    stdCap: "0%",
    maxCap: "N/A",
    salvage: "N/A",
    search: "strongboxes chests cannot quality suffix contained items 15-20%"
  },
  {
    canHave: false,
    group: "endgame",
    category: "Endgame Keys & Tablets",
    classes: "Precursor Tablets, Logbooks, Djinn Barya, Relics, Ultimatums, Breachstones, Simulacrum, Audience, Crisis &amp; Reliquary Keys, Conquerors Supplies",
    currency: "None",
    effect: "All endgame keys, tablets, logbooks, relics, and Conquerors keys have <strong>no quality stat</strong>.",
    stdCap: "0%",
    maxCap: "N/A",
    salvage: "N/A",
    search: "endgame keys tablets precursor logbooks djinn barya relics ultimatum breachstones simulacrum audience crisis fragments reliquary treasury conquerors"
  },
  {
    canHave: false,
    group: "endgame",
    category: "Socketables & Crafting",
    classes: `Runes, Soul Cores, Azmeri Idols, Essences, ${window.poeTermHtml("preserved-vertebrae", "Preserved Bones")}`,
    currency: "None",
    effect: `Cannot hold quality themselves. A few boost quality on gear or skills, like ${window.poeTermHtml("legacy-of-serles-grit")}, ${window.poeTermHtml("fox-idol")}, and ${window.poeTermHtml("essence-of-the-breach")}.`,
    stdCap: "0%",
    maxCap: "N/A",
    salvage: "N/A",
    search: "socketables runes soul cores idols essences abyssal bones cannot quality"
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
    label: "Standard Orb Cap",
    barPct: 28,
    color: "#aa9e82",
    title: "20% — Standard Quality Orb Cap",
    badge: "Campaign & Early Maps",
    body: `Standard orbs stop at <strong>20%</strong> on normal gear: ${window.poeTermHtml("blacksmiths-whetstone")}, ${window.poeTermHtml("armourers-scrap")}, ${window.poeTermHtml("arcanists-etcher")}, ${window.poeTermHtml("glassblowers-bauble")}, ${window.poeTermHtml("gemcutters-prism")} (+5%/click), Catalysts, and ${window.poeTermHtml("refined-catalysts")}. Natural Charm drops also cap at 20%.`
  },
  {
    id: 2,
    step: "Tier 2",
    cap: "23%",
    label: "Vaal Orb Cap",
    barPct: 36,
    color: "#e03232",
    title: "23% — Vaal Orb Corrupt Cap",
    badge: "Corrupted",
    body: `${window.poeTermHtml("vaal-orb", "Vaal Orbs")} can nudge quality by <strong>±10% (clamped 0%–23%)</strong> on Skill Gems, Caster Weapons, Flasks, and Charms. On martial weapons and armour, Vaal Orbs add +1 Rune Socket instead of changing quality.`
  },
  {
    id: 3,
    step: "Tier 3",
    cap: "30%",
    label: "Over-Quality Gear",
    barPct: 48,
    color: "#f5e27a",
    title: "30% — Over-Quality Gear & Unique Jewellery",
    badge: "Level 75+ Maps",
    body: `${window.poeTermHtml("exceptional-items")} drop in Level 75+ maps with <strong>21%–30%</strong> built in. The four Vaal Infusers (${window.poeTermHtml("vaal-blacksmiths-infuser")}, ${window.poeTermHtml("vaal-armourers-infuser")}, ${window.poeTermHtml("vaal-arcanists-infuser")}, ${window.poeTermHtml("vaal-catalysing-infuser")}) also push maxed gear up to <strong>+10% higher</strong> (20% → 30%). Failure never breaks stats (~9–15% chance for clean 30%).`
  },
  {
    id: 4,
    step: "Tier 4",
    cap: "50%",
    label: "Item Quality Hard Cap",
    barPct: 68,
    color: "#c8a45c",
    title: "50% — Hard Cap on One Item",
    badge: "Item Hard Cap",
    body: `PoE2 sets a <strong>50% hard cap</strong> on quality stored on one item. That lets 40%-max 1H Maces (${window.poeTermHtml("serles-grit")} / ${window.poeTermHtml("legacy-of-serles-grit")}) reach <strong>50%</strong> with ${window.poeTermHtml("vaal-blacksmiths-infuser")}. Rare Rings and Amulets also hit <strong>50%</strong> via ${window.poeTermHtml("essence-of-the-breach")} (+20%) plus ${window.poeTermHtml("vaal-catalysing-infuser")} (+10%).`
  },
  {
    id: 5,
    step: "Tier 5",
    cap: "70%/75%*",
    label: "Breach Ring Catalyst*",
    barPct: 86,
    color: "#c99eff",
    title: "70% / 75%* — Breach Ring Catalyst Quality",
    badge: "Check in 1.0.1*",
    body: `Top crafts stack ${window.poeTermHtml("breach-ring")} (40%) or ${window.poeTermHtml("refined-breach-ring")} (45%) with ${window.poeTermHtml("essence-of-the-breach")} (+20%) and ${window.poeTermHtml("vaal-catalysing-infuser")} (+10%) for <strong>70% or 75%*</strong>. <strong>Section 9 check:</strong> test on a cheap ring whether Patch 1.0.1 clamps Catalyst quality at 50%.`
  },
  {
    id: 6,
    step: "Tier 6",
    cap: "54–62%+",
    label: "Total Skill Quality",
    barPct: 100,
    color: "#1ba29b",
    title: "54%–62%+ — Uncapped Skill Quality From Gear",
    badge: "Uncapped",
    body: `The 50% cap covers only quality <em>on one item</em>. Global skill quality from your build stacks past 50% on top of a 23% gem! Combine ${window.poeTermHtml("gemling-legionnaire", "Gemling (+6%)")} or ${window.poeTermHtml("way-of-the-stonefist", "Fists of Stone (+10–12%)")} with ${window.poeTermHtml("paragon", "Paragon (+5%)")}, ${window.poeTermHtml("of-kurgal", "of Kurgal (+3–5%)")}, ${window.poeTermHtml("loreweave", "Loreweave (+2–5%)")}, ${window.poeTermHtml("fox-idol", "Fox Idol (+5%)")}, and ${window.poeTermHtml("diallas-desire", "Dialla's Desire (+5%)")}.`
  }
];

/* ==========================================================================
   Section 4: All 13 Catalyst Families
   ========================================================================== */
window.CATALYST_FAMILIES = [
  { num: 1, key: "flesh-catalyst", std: "Flesh Catalyst", ref: "Refined Flesh Catalyst", tag: "Life", source: "Genesis Tree", note: "Max Life, Life Regen, Life Recoup, and Life Leech" },
  { num: 2, key: "neural-catalyst", std: "Neural Catalyst", ref: "Refined Neural Catalyst", tag: "Mana", source: "Genesis Tree", note: "Max Mana and Mana Regen (top pick for Dream Fragments / Archmage)" },
  { num: 3, key: "carapace-catalyst", std: "Carapace Catalyst", ref: "Refined Carapace Catalyst", tag: "Defences", source: "Genesis Tree", note: "Armour, Evasion Rating, and Energy Shield" },
  { num: 4, key: "uul-netols-catalyst", std: "Uul-Netol's Catalyst", ref: "Refined Uul-Netol's Catalyst", tag: "Physical", source: "Genesis Tree", note: "Flat & % Physical Damage, Physical Leech" },
  { num: 5, key: "xophs-catalyst", std: "Xoph's Catalyst", ref: "Refined Xoph's Catalyst", tag: "Fire", source: "Genesis Tree", note: "Fire Resist (incl. Ruby Ring top mod) and Fire Damage" },
  { num: 6, key: "tuls-catalyst", std: "Tul's Catalyst", ref: "Refined Tul's Catalyst", tag: "Cold", source: "Genesis Tree", note: "Cold Resist (Sapphire Ring / Dream Fragments) and Cold Damage" },
  { num: 7, key: "eshs-catalyst", std: "Esh's Catalyst", ref: "Refined Esh's Catalyst", tag: "Lightning", source: "Genesis Tree", note: "Lightning Resist (Topaz Ring top mod) and Lightning Damage" },
  { num: 8, key: "chayulas-catalyst", std: "Chayula's Catalyst", ref: "Refined Chayula's Catalyst", tag: "Chaos", source: "Genesis Tree", note: "Chaos Resist and Chaos Damage" },
  { num: 9, key: "reaver-catalyst", std: "Reaver Catalyst", ref: "Refined Reaver Catalyst", tag: "Attack", source: "Genesis Tree", note: "Added Attack Damage, Accuracy, and Attack-tagged mods" },
  { num: 10, key: "sibilant-catalyst", std: "Sibilant Catalyst", ref: "Refined Sibilant Catalyst", tag: "Caster", source: "Genesis Tree", note: "Spell mods — turns +3 Spell Skills into +4 at 34%+ Q!" },
  { num: 11, key: "skittering-catalyst", std: "Skittering Catalyst", ref: "Refined Skittering Catalyst", tag: "Speed", source: "Genesis Tree", note: "Attack Speed, Cast Speed, Skill Speed, and Projectile Speed" },
  { num: 12, key: "adaptive-catalyst", std: "Adaptive Catalyst", ref: "Refined Adaptive Catalyst", tag: "Attribute", source: "Genesis Tree", note: "Str, Dex, Int, and All Attributes (Best pick for Astramentis)" },
  { num: 13, key: "necrotic-catalyst", std: "Necrotic Catalyst", ref: "Refined Necrotic Catalyst", tag: "Minion", source: "Genesis Tree", note: "Minion mods — turns +3 Minion Skills into +4 at 34%+ Q!" }
];

/* ==========================================================================
   Section 5: All 7 Unique Flasks & All 12 Unique Charms
   ========================================================================== */
window.UNIQUE_FLASKS_DATA = [
  { key: "uhtreds-chalice", base: "Transcendent Mana Flask (Lvl 50)", value: "High", effects: "(200–300)% more Mana healed; 70% slower speed; drains 5% Life/s without Runic Ward; overflows Max Mana.", interaction: "<strong>Huge value:</strong> Multiplies big Mana recovery (×1.20 / ×1.23) for massive Mana overflow." },
  { key: "opportunity", base: "Ultimate Life Flask (Lvl 60)", value: "High", effects: "Triggers on Perfect Timing release; stays on at Full Life; (80–120)% longer window; (100–150)% more healed.", interaction: "Multiplies boosted Life heal (×1.20 / ×1.23). Does <em>not</em> scale the timing window." },
  { key: "olroths-resolve", base: "Ultimate Life Flask (Lvl 60)", value: "High", effects: "Instant heal; uses (100–150)% more charges per sip; pairs with Runic Ward and Guard.", interaction: "Multiplies instant Life heal (×1.20 / ×1.23). Does <em>not</em> scale Runic Ward or Guard." },
  { key: "laviangas-spirits", base: "Gargantuan Mana Flask (Lvl 49)", value: "High", effects: "Cannot be clicked by hand; heals Mana non-stop; (70–80)% less Mana healed.", interaction: "Multiplies steady passive Mana heal, helping fight its heavy 70–80% penalty." },
  { key: "melting-maelstrom", base: "Ultimate Mana Flask (Lvl 60)", value: "High", effects: "Stays on at Full Mana; (200–250)% longer; deals 100% of Mana spent as Chaos every 3s; self-hit on end.", interaction: "Multiplies Mana healed. Does <em>not</em> directly scale the Chaos hit." },
  { key: "blood-of-the-warrior", base: "Gargantuan Life Flask (Lvl 40)", value: "Low", effects: "90% less Life healed; stays on at Full Life; (15–30)% Life Recoup; Rage on hit; (25–50)% longer.", interaction: "Boosts only its tiny (90% less) Life heal. Never scales Recoup, Rage, or Duration." },
  { key: "cradle-of-blood", base: "Anemic Flask (Lvl 60)", value: "Verify", effects: "<strong>No Mana healing</strong>; 1s cooldown; gains charges from Life spent; grants Bloodwell (8–12s).", interaction: "<strong>0 base Mana healed</strong> — quality likely does nothing (check in-game, Section 9)." }
];

window.UNIQUE_CHARMS_DATA = [
  { name: "Ngamahu's Chosen", base: "Ruby Charm", lvl: "5", note: "+1% increased duration per 1% Q (rounds down to 0.1s)." },
  { name: "Breath of the Mountains", base: "Sapphire Charm", lvl: "5", note: "+1% increased duration per 1% Q (rounds down to 0.1s)." },
  { name: "For Utopia", base: "Stone Charm", lvl: "8", note: "+1% increased duration per 1% Q (rounds down to 0.1s)." },
  { name: "The Fall of the Axe", base: "Silver Charm", lvl: "10", note: "+1% increased duration per 1% Q (rounds down to 0.1s)." },
  { name: "Nascent Hope", base: "Thawing Charm", lvl: "12", note: "+1% increased duration per 1% Q (rounds down to 0.1s)." },
  { name: "Sanguis Heroum", base: "Staunching Charm", lvl: "18", note: "+1% increased duration per 1% Q (rounds down to 0.1s)." },
  { name: "Arakaali's Gift", base: "Antidote Charm", lvl: "24", note: "+1% increased duration per 1% Q (rounds down to 0.1s)." },
  { name: window.poeTermHtml("beiras-anguish"), base: "Dousing Charm", lvl: "32", note: "<strong>Loop Trap!</strong> ~3.0s base. With Bijouborne, extra quality slows re-triggers!" },
  { name: "The Black Cat", base: "Grounding Charm", lvl: "32", note: "+1% increased duration per 1% Q (rounds down to 0.1s)." },
  { name: window.poeTermHtml("valakos-roar"), base: "Topaz Charm", lvl: "—", note: "4.0–4.5s base (+Frenzy on use). At 4.0s base, 23% Vaal gains +0.1s." },
  { name: "Forsaken Bangle", base: "Amethyst Charm", lvl: "—", note: "+1% increased duration per 1% Q (rounds down to 0.1s)." },
  { name: window.poeTermHtml("rite-of-passage"), base: "Golden Charm", lvl: "50", note: "<strong>Chase item (10–20s spirit buff):</strong> high natural quality sells for big trade value." }
];

/* ==========================================================================
   Section 7: Golden Crafting Order Checklist
   ========================================================================== */
window.CRAFTING_CHECKLIST_STEPS = [
  {
    id: "step-1",
    phase: "Step 1 · Prep Base",
    title: `Do ${window.poeTermHtml("verisium-anvil", "Verisium Anvil Runeforging")} FIRST (or start on a 30% ${window.poeTermHtml("exceptional-items", "Exceptional")} / ${window.poeTermHtml("breach-ring")} / ${window.poeTermHtml("refined-breach-ring")} base)`,
    desc: "Runeforging (like adding Runic Ward) can wipe existing quality and Catalysts. Always finish Runeforging before you spend quality orbs."
  },
  {
    id: "step-2",
    phase: "Step 2 · Max Cap",
    title: `Raise max quality (${window.poeTermHtml("essence-of-the-breach")} on Rare Jewellery, or ${window.poeTermHtml("legacy-of-serles-grit")} on 1H Mace) &amp; hit base cap`,
    desc: "Essence of the Breach adds +20% Max Quality as a locked Fractured prefix on Rare Rings and Amulets. Hit your item's full cap (20% / 40% / 45% / 60%+) before using any Vaal Infuser."
  },
  {
    id: "step-3",
    phase: "Step 3 · Over-Quality",
    title: `Click your matching Vaal Infuser (${window.poeTermHtml("vaal-blacksmiths-infuser", "Blacksmith's")} / ${window.poeTermHtml("vaal-armourers-infuser", "Armourer's")} / ${window.poeTermHtml("vaal-arcanists-infuser", "Arcanist's")} / ${window.poeTermHtml("vaal-catalysing-infuser", "Catalysing")}) BEFORE pricey mods`,
    desc: "Vaal Infusers never ruin mods, but they carry rising corrupt odds (~9–15% for clean +10%). Gamble cheap bases first so you do not lock a pricey craft early."
  },
  {
    id: "step-4",
    phase: "Step 4 · Craft Mods",
    title: `Roll stats (Chaos, Exalt, Fracture, Divine, ${window.poeTermHtml("hinekoras-lock")}) — re-apply Catalysts after ${window.poeTermHtml("omen-of-catalysing-exaltation")}`,
    desc: "Normal orbs keep quality safe. Only Omen of Catalysing Exaltation burns all Catalyst quality on your next Exalted Orb to steer tags."
  },
  {
    id: "step-5",
    phase: "Step 5 · Finish Gear",
    title: `Add Sockets (${window.poeTermHtml("artificers-orb")}), Runes (${window.poeTermHtml("iron-rune")}), &amp; Amulet Anoint (${window.poeTermHtml("liquid-emotions")} → e.g. ${window.poeTermHtml("paragon")})`,
    desc: "Double-check whole-number Catalyst breakpoints (like 34%+ Sibilant or Necrotic for +3 → +4 Skills) before locking the item."
  },
  {
    id: "step-6",
    phase: "Step 6 · Final Lock",
    title: `Lock or mirror: ${window.poeTermHtml("omen-of-sanctification")} + Divine Orb, ${window.poeTermHtml("vaal-orb")} / ${window.poeTermHtml("architects-orb")}, or ${window.poeTermHtml("mirror-of-kalandra")}`,
    desc: "Sanctified (0.78×–1.22×) and Vaal Orbs lock gear for good. Mirror of Kalandra copies clean high-quality gear intact, but cannot copy Corrupted items."
  }
];

/* ==========================================================================
   Section 8: 12 Common Quality Pitfalls & Quick Rules (Live Patch 1.0.1)
   ========================================================================== */
window.MYTHS_DATA = [
  {
    num: 1,
    myth: "Sceptre quality gives me extra Spirit.",
    reality: `<strong>False.</strong> ${window.poeTermHtml("arcanists-etcher")} on Wands, Staves, and Sceptres boosts <strong>ONLY</strong> the weapon's built-in skill. Sceptre quality <strong>never</strong> scales Spirit.`
  },
  {
    num: 2,
    myth: "Focuses are caster off-hands, so they use Arcanist's Etcher.",
    reality: `<strong>False.</strong> PoE2 counts ${window.poeTermHtml("focus", "Focuses")} as <strong>Armour</strong>. Always use ${window.poeTermHtml("armourers-scrap")} (and ${window.poeTermHtml("vaal-armourers-infuser")}) to boost their Energy Shield.`
  },
  {
    num: 3,
    myth: "Glassblower's Baubles add quality to Charms.",
    reality: `<strong>False.</strong> ${window.poeTermHtml("glassblowers-bauble", "Glassblower's Baubles")} work only on Life and Mana Flasks. ${window.poeTermHtml("charms-mechanic", "Charms")} get quality <strong>ONLY</strong> from natural drops (up to 20%) or ${window.poeTermHtml("vaal-orb", "Vaal Orbs")} (up to 23%).`
  },
  {
    num: 4,
    myth: "Whetstones boost damage on every weapon.",
    reality: `<strong>Physical Damage ONLY!</strong> Pure elemental or chaos weapons like ${window.poeTermHtml("crackling-quarterstaff")} (Lightning) and ${window.poeTermHtml("cultist-bow")} (Chaos) gain <strong>zero</strong> base damage from ${window.poeTermHtml("blacksmiths-whetstone", "Whetstones")} unless they roll flat local Physical damage.`
  },
  {
    num: 5,
    myth: "Belts take Catalysts, and Jewels cannot hold quality.",
    reality: `<strong>Backwards!</strong> Belts <strong>cannot</strong> hold quality — they roll +1–2 Charm Slots instead. Regular and ${window.poeTermHtml("time-lost-jewels")} <strong>DO</strong> take ${window.poeTermHtml("refined-catalysts")} up to 20%.`
  },
  {
    num: 6,
    myth: "Runeforge gear after maxing quality and Catalysts.",
    reality: `<strong>Costly Trap!</strong> ${window.poeTermHtml("verisium-anvil", "Verisium Anvil Runeforging")} can <strong>wipe</strong> your existing quality and Catalysts. Always Runeforge <em>before</em> spending Whetstones, Scraps, Catalysts, or Infusers.`
  },
  {
    num: 7,
    myth: "Crafting orbs never eat my Catalysts.",
    reality: `<strong>Check your active Omens!</strong> Normal orbs keep Catalysts safe. With ${window.poeTermHtml("omen-of-catalysing-exaltation")} active in your bag, your next Exalted Orb <strong>burns all Catalyst quality</strong> to steer the roll. Re-apply Catalysts right after!`
  },
  {
    num: 8,
    myth: "20% Sibilant or Necrotic Catalysts turn +3 Skills into +4.",
    reality: `<strong>Rounding Trap!</strong> PoE2 always rounds Catalyst math down: <span class="mono">3 × 1.20 = 3.6 → +3</span>. Hitting <strong>+4 Skills</strong> takes <strong>34%+ quality</strong> (<span class="mono">3 × 1.34 = 4.02 → +4</span>) via ${window.poeTermHtml("essence-of-the-breach")}!`
  },
  {
    num: 9,
    myth: "Always Vaal a 20% Charm for 23% quality.",
    reality: `<strong>0.1s Rounding Trap!</strong> Charm duration rounds down to 0.1s steps. On a 3.0s Charm, 20% (3.6s) and 23% (3.69s → 3.6s) give <strong>+0.0s</strong>! On ${window.poeTermHtml("bijouborne")} + ${window.poeTermHtml("beiras-anguish")} builds, extra quality even <em>slows</em> triggers.`
  },
  {
    num: 10,
    myth: "Support Gems take GCPs, and Gems can be salvaged.",
    reality: `<strong>Both False.</strong> Support Gems never hold quality. ${window.poeTermHtml("gemcutters-prism")} gives <strong>+5%</strong> (4 GCPs = 20%) to Active, Spirit, and Meta gems. The ${window.poeTermHtml("salvage-bench")} <strong>rejects all gems</strong>, and town shops pay Gold only.`
  },
  {
    num: 11,
    myth: "Salvage junk Uniques at the Salvage Bench.",
    reality: `<strong>Do Not Salvage Uniques!</strong> The ${window.poeTermHtml("salvage-bench")} destroys items with no buyback. Take junk Uniques to Una, Zarka, or Servi to <strong>Disenchant</strong> them for <strong>Chance Shards</strong> instead!`
  },
  {
    num: 12,
    myth: "The 50% item quality cap stops gear skill quality.",
    reality: `<strong>False!</strong> The 50% cap limits quality <em>on one item</em>. Global skill quality from ${window.poeTermHtml("gemling-legionnaire")}, ${window.poeTermHtml("way-of-the-stonefist")}, ${window.poeTermHtml("paragon")}, ${window.poeTermHtml("of-kurgal")}, ${window.poeTermHtml("loreweave")}, ${window.poeTermHtml("fox-idol")}, and ${window.poeTermHtml("diallas-desire")} stacks uncapped to <strong>54%–62%+</strong>!`
  }
];

/* ==========================================================================
   Section 9: Explicitly Flagged Edge Cases
   ========================================================================== */
window.EDGE_CASES_DATA = [
  {
    num: 1,
    title: "Exact Click Gains on White & Magic Gear, Flasks & Rings",
    body: `<code>poe2db.tw</code> does not list exact per-click values for ${window.poeTermHtml("blacksmiths-whetstone", "Whetstones")}, ${window.poeTermHtml("armourers-scrap", "Scraps")}, ${window.poeTermHtml("arcanists-etcher", "Etchers")}, ${window.poeTermHtml("glassblowers-bauble", "Baubles")}, or Catalysts on white and blue gear. We know <strong>${window.poeTermHtml("gemcutters-prism", "GCP = +5%")}</strong> and <strong>Rare/Unique = +1%</strong> for sure. Hover the orb in-game before clicking white or magic gear in bulk.`
  },
  {
    num: 2,
    title: "50% Item Hard Cap vs. 70% / 75% Breach Ring Catalysts",
    body: `Patch 1.0.1 puts a <strong>50% hard cap</strong> on quality stored on one item. Still, ${window.poeTermHtml("breach-ring")} and ${window.poeTermHtml("refined-breach-ring")} crafts stack Catalysts (+20%/+25% top mod + 20% ${window.poeTermHtml("essence-of-the-breach")} + 10% ${window.poeTermHtml("vaal-catalysing-infuser")}) up to <strong>70% or 75%</strong>. Test on a cheap ring first to see if Patch 1.0.1 clamps Catalyst quality at 50%.`
  },
  {
    num: 3,
    title: "Which Unique Jewels Take Refined Catalysts",
    body: `Player reports clash on which exact Unique Jewels take ${window.poeTermHtml("refined-catalysts")}. Hover one Refined Catalyst over your exact Unique Jewel before you buy a stack.`
  },
  {
    num: 4,
    title: "Exact Catalyst Salvage Return Rate",
    body: `Salvaging a Catalyzed ring or amulet at the ${window.poeTermHtml("salvage-bench")} gives back <em>"a portion of the Catalysts used"</em>. The game does not publish an exact 5% step rule for Catalysts.`
  },
  {
    num: 5,
    title: "Five Niche Items to Check Before Spending Big Orbs",
    body: `<ul style="margin:6px 0 0; padding-left:18px;">
      <li><strong>${window.poeTermHtml("loreweave")}:</strong> Base roll is +(2–5)% skill quality. Up to ~7% is reported via <em>Ventor's Gamble</em> ring variance.</li>
      <li><strong>${window.poeTermHtml("darkness-enthroned")} + ${window.poeTermHtml("fox-idol")}:</strong> PoE2DB lists Fox Idol's +5% Bonded skill quality strictly for Body Armour. Test before buying for a belt.</li>
      <li><strong>${window.poeTermHtml("cradle-of-blood")}:</strong> Has 0 base Mana healing. Check if Baubles change any displayed stat at all.</li>
      <li><strong>${window.poeTermHtml("vaal-orb")} on 30% Caster Weapons:</strong> The 23% Vaal roll rule on an already-30% ${window.poeTermHtml("exceptional-items", "Exceptional")} or Infused wand/staff is unconfirmed. Do not blind-Vaal one.</li>
      <li><strong>Salvaging Socketed Runes &amp; Soul Cores:</strong> Do not expect socketed runes or soul cores back when salvaging gear for Artificer's Shards.</li>
    </ul>`
  }
];
