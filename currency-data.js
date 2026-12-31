/* ==========================================================================
   Path of Exile 2 — Complete Currency & Gold Guide Data (Patch 1.0.1)
   Verified against poe2db.tw, poe2wiki.net, poe2scout.com & official Patch 1.0.1 notes
   Zero ES modules / Zero fetch() — 100% file:// & http:// compatible
   ========================================================================== */

window.CURRENCY_TOOLTIPS = {
  /* ==================== 1. CORE & TIERED AFFIX ORBS (16) ==================== */
  "scroll-of-wisdom": {
    name: "Scroll of Wisdom",
    subtitle: "Stackable Currency — Identification (Tier 1)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 40", "Targets: Unidentified Magic, Rare, or Unique Items"],
    explicits: [
      "Reveals hidden stats on 1 item on the spot (gear, Waystones, Jewels, Flasks, or Charms)."
    ],
    note: "In town, Ctrl + Left-Click The Hooded One or Doryani to reveal your whole bag for FREE!"
  },
  "free-mass-id": {
    name: "Free Instant Mass-Identification",
    subtitle: "Town NPC Shortcut — Zero Scrolls, Zero Gold",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Hotkey: Ctrl + Left-Click", "NPCs: The Hooded One (Acts 1–6) · Doryani (Endgame/Hideout)"],
    explicits: [
      "Reveals every item in your bag at once for 0 Scrolls and 0 Gold."
    ],
    note: "Carry just a few Scrolls in maps to peek at a promising drop mid-run."
  },
  "orb-of-transmutation": {
    name: "Orb of Transmutation",
    subtitle: "Core Affix Currency — Standard / Greater / Perfect (Tier 1–4)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 40", "Target: Normal (White) Uncorrupted Item", "Min Mod Lvl: Std 1 · Greater 44 · Perfect 70"],
    explicits: [
      "Turns a White item into a Blue (Magic) item with 1 random stat (mod).",
      "Greater (Lvl 44) and Perfect (Lvl 70) block weak low-level tiers from rolling."
    ],
    warnings: [
      "You cannot 3-to-1 upgrade these at the Forgemaster's Bench. Higher tiers drop natively or trade on Ange."
    ],
    note: "10× Transmutation Shards join into 1 standard Orb of Transmutation."
  },
  "orb-of-augmentation": {
    name: "Orb of Augmentation",
    subtitle: "Core Affix Currency — Standard / Greater / Perfect (Tier 1–4)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 30", "Target: 1-Mod Magic (Blue) Item", "Min Mod Lvl: Std 1 · Greater 44 · Perfect 70"],
    explicits: [
      "Adds a 2nd random mod to a 1-mod Magic item (hitting the 1 Prefix + 1 Suffix cap).",
      "Greater (44) and Perfect (70) block low tiers, but never beat the item's ilvl cap."
    ],
    note: "Always Augment a good 1-mod Magic item BEFORE using a Regal Orb or Essence!"
  },
  "greater-perfect-transmute-aug": {
    name: "Greater & Perfect Transmute / Augment",
    subtitle: "Tiered Magic Starter Orbs — Min Mod Lvl 44 / 70",
    category: "magic",
    patch: "Patch 1.0.1",
    props: ["Transmute Stack: 40 · Augment Stack: 30", "Greater Floor: Lvl 44 · Perfect Floor: Lvl 70"],
    explicits: [
      "Blocks every weak mod tier below Level 44 (Greater) or 70 (Perfect) on Magic gear.",
      "Clean ilvl 81–82+ White bases plus Perfect Transmute and Augment start top endgame crafts."
    ],
    warnings: [
      "Min Mod Level is a floor only. It never beats your item's ilvl and never ensures T1."
    ]
  },
  "regal-orb": {
    name: "Regal Orb",
    subtitle: "Core Affix Currency — Standard / Greater / Perfect (Tier 1–4)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Target: Magic Gear, Jewels, Waystones (NOT Flasks/Charms)", "Min Mod Lvl: Std 1 · Greater 35 · Perfect 50"],
    explicits: [
      "Upgrades a Blue (Magic) item to Yellow (Rare). Keeps your current mods and adds 1 new mod."
    ],
    note: "10× Regal Shards join into 1 standard Regal Orb. Flasks and Charms can never turn Rare."
  },
  "orb-of-alchemy": {
    name: "Orb of Alchemy",
    subtitle: "Core Affix Currency — Standard Tier ONLY (Tier 2)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Target: Normal (White) OR Magic (Blue) Gear, Jewels, Waystones", "Greater/Perfect Variants: None"],
    explicits: [
      "Turns a White OR Blue item straight into a 4-mod Rare (Yellow) item."
    ],
    warnings: [
      "Magic Trap: Clicking Alchemy on a Blue item WIPES its current mods and rolls 4 fresh random ones! Use Regal or Essence to keep Magic mods."
    ],
    note: "No Greater or Perfect Orb of Alchemy exists. Standard Alchemy drops whole only."
  },
  "exalted-orb": {
    name: "Exalted Orb",
    subtitle: "Tier 3 Everyday Trade Backbone — PoE2's '$1 Bill'",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Target: Rare Item (<6 Mods Gear / <4 Jewels)", "Min Mod Lvl: Std 1 · Greater 35 · Perfect 50"],
    explicits: [
      "Adds 1 new random mod to a Rare item with an open Prefix or Suffix slot.",
      "Standard Exalts drop often from Act 1 onward, making 1 Exalt PoE2's everyday trade coin."
    ],
    warnings: [
      "Beginner Trap: Don't waste Exalts on weak leveling gear! Your first 20–50 Exalts buy huge upgrades on '/' The Market."
    ],
    note: "Check prices on Greater (Tier 4, floor 35) and Perfect Exalts (Tier 5, floor 50, ~2+ Div) before clicking!"
  },
  "chaos-orb": {
    name: "Chaos Orb",
    subtitle: "Surgical Reroll Orb — Tier 4 (~14–25 ≈ 1 Div)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Target: Rare Item with ≥1 Non-Fractured Mod", "Min Mod Lvl: Std 1 · Greater 35 · Perfect 50"],
    explicits: [
      "Removes 1 random non-fractured mod and adds 1 new random mod.",
      "PoE2 Chaos Orbs are rare 1-mod swap tools worth many Exalts each. They never wipe a whole item."
    ],
    warnings: [
      "Don't gamble Chaos Orbs on low-ilvl gear. Sell them early for Exalts, or pair with Fractured mods and Omens in endgame."
    ]
  },
  "greater-perfect-regal-exalt-chaos": {
    name: "Greater & Perfect Regal / Exalt / Chaos",
    subtitle: "Tiered Rare Crafting Orbs — Min Mod Lvl 35 / 50",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20 each", "Greater Floor: Lvl 35 · Perfect Floor: Lvl 50", "3-to-1 Bench Upgrade: NOT ALLOWED"],
    explicits: [
      "Blocks weak mod tiers below Level 35 (Greater) or 50 (Perfect) when adding a mod.",
      "Perfect Exalted and Perfect Chaos Orbs are Tier 5 drops (~2+ Divines each in Week 3)."
    ],
    warnings: [
      "Never blind-click a Perfect Exalt or Chaos as a new player. Sell it on Ange to gear your whole build!"
    ]
  },
  "orb-of-annulment": {
    name: "Orb of Annulment",
    subtitle: "Precision Removal Currency — Tier 4 (~3–5 ≈ 1 Div)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Target: Magic or Rare Item with ≥1 Non-Fractured Mod"],
    explicits: [
      "Removes 1 random non-fractured mod from a Magic or Rare item.",
      "Pairs with Sinistral/Dextral Annulment (Prefix or Suffix only) and Omen of Light (Desecrated only)."
    ],
    warnings: [
      "Rarity Quirk: Annulment never lowers rarity. Stripping the last mod leaves a 0-mod Rare or Magic item."
    ]
  },
  "divine-orb": {
    name: "Divine Orb",
    subtitle: "Tier 5 Big-Ticket Trade Coin — PoE2's '$100 Bill'",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 10", "Week 3 1.0.1 Snapshot: ~300–420 Exalts (Volatile!)", "Target: Magic, Rare, or Unique Item"],
    explicits: [
      "Rerolls the numbers on all Explicit mods inside their current tiers. Never changes which mods exist.",
      "Pairs with Omen of the Blessed (Implicits only) or Omen of Sanctification (0.78×–1.22× + permanent lock)."
    ],
    warnings: [
      "THE FIRST DIVINE RULE: Never click your first Divine on leveling gear! Sell 1 on Ange for ~300–420 Exalts and buy full Tier 15 starter gear."
    ]
  },
  "orb-of-chance": {
    name: "Orb of Chance",
    subtitle: "Unique Gambling Orb — Tier 2",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 10", "Target: Normal (White) Uncorrupted Base with a World-Drop Unique"],
    explicits: [
      "Risky gamble: turns a White base into a world-drop Unique of that exact base, OR destroys it.",
      "Keeps Exceptional quality (21–30%) and extra sockets if it hits!"
    ],
    warnings: [
      "Boss and League Uniques (like Ingenuity or Darkness Enthroned) CANNOT be Chanced! Pair with Omen of Chance to save the base on a miss."
    ],
    note: "10× Chance Shards (from Disenchanting junk Uniques) join into 1 Orb of Chance."
  },
  "fracturing-orb": {
    name: "Fracturing Orb",
    subtitle: "Tier 5 Endgame Crafting Anchor (~3.5–5+ Divines)",
    category: "fractured",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Source: Cleansed Atlas Maps (Corrupted Nexuses)", "Requirement: ≥4 Ordinary Fracturable Mods"],
    fractured: "Locks 1 random ordinary explicit mod permanently in gold",
    explicits: [
      "Locks 1 random ordinary mod on a Rare in gold. Chaos, Annul, Divine, and Essences can never change or remove it."
    ],
    warnings: [
      "Desecrated mods DO NOT count toward the 4-mod minimum and cannot be fractured! Blocked on Unique, Corrupted, Mirrored, Sanctified, or Fractured gear."
    ]
  },
  "hinekoras-lock": {
    name: "Hinekora's Lock",
    subtitle: "Tier 6 Mythic Jackpot (~540–630+ Divines — STOP!)",
    category: "sanctified",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 10", "Min Drop Level: 46", "Target: Non-Corrupted / Non-Mirrored / Non-Sanctified Item"],
    explicits: [
      "Lets you hover ANY orb (Vaal, Chaos, Exalt, Sanctify) to preview its exact result before spending it.",
      "Making ANY change to the item (even adding 1 Whetstone) clears the preview."
    ],
    warnings: [
      "STOP — DO NOT CLICK AS A NEW PLAYER! Stash it, check live prices on Ange + poe2scout.com, and fund your dream builds all league."
    ]
  },
  "mirror-of-kalandra": {
    name: "Mirror of Kalandra",
    subtitle: "Tier 6 Ultimate Mythic Jackpot (~3,000–3,400+ Divines)",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 10", "Min Drop Level: 35", "Drops Whole Only"],
    explicits: [
      "Makes an exact, locked (Mirrored) copy of a non-Unique, unlocked item.",
      "Copies over-quality, Catalysts, Fractured mods, sockets, and Runes. The copy can never be changed again."
    ],
    warnings: [
      "Rarest item in PoE2! Mirrors drop whole only. Stash it right away and never right-click it by mistake!"
    ]
  },

  /* ==================== 2. SHARDS & QUALITY ORBS (10) ==================== */
  "four-live-shards": {
    name: "The ONLY 4 Live Shards in PoE2",
    subtitle: "10 Shards → 1 Full Orb (Auto-Combines)",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Live Shards: Transmutation · Regal · Chance · Artificer's", "Stack Size: 10 each"],
    explicits: [
      "Ten matching Shards auto-join into 1 full orb.",
      "Disenchanting gives Transmute, Regal, and Chance Shards. The Salvage Bench gives Artificer's Shards."
    ],
    note: "All higher orbs (Exalt, Chaos, Divine, Mirror) drop whole only. Only these 4 shards exist."
  },
  "transmutation-shard": {
    name: "Transmutation Shard",
    subtitle: "Live Shard #1 of 4 (10 → 1 Orb of Transmutation)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 10 → 1 Orb of Transmutation", "Source: Disenchant Magic (Blue) Items"],
    explicits: ["Disenchanting any Blue (Magic) item at Una, Zarka, Servi, or Rog gives 1 Transmutation Shard."]
  },
  "regal-shard": {
    name: "Regal Shard",
    subtitle: "Live Shard #2 of 4 (10 → 1 Regal Orb)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 10 → 1 Regal Orb", "Source: Disenchant Rare (Yellow) Items"],
    explicits: ["Disenchanting a Rare item gives 1 Regal Shard (3–5 mods) or 2 Regal Shards (6+ mods)."],
    note: "In Trade League, selling plain junk Rares for Gold beats 1–2 cheap Regal Shards."
  },
  "chance-shard": {
    name: "Chance Shard",
    subtitle: "Live Shard #3 of 4 (10 → 1 Orb of Chance)",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 10 → 1 Orb of Chance", "Source: Disenchant Unwanted Unique Items"],
    explicits: ["Disenchanting a junk Unique gives 1 Chance Shard (or 2 on certain multi-line Uniques)."],
    warnings: ["NEVER Salvage a junk Unique! Salvaging destroys it with no buyback and gives 0 Chance Shards."]
  },
  "artificers-shard": {
    name: "Artificer's Shard",
    subtitle: "Live Shard #4 of 4 (10 → 1 Artificer's Orb)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 10 → 1 Artificer's Orb", "Source: Salvage Bench on Socketed Gear"],
    explicits: ["Salvaging socketed gear (even Corrupted gear!) gives 1 Artificer's Shard per socket."],
    note: "After every level-up, search town shops for 'socket', buy cheap gear with Gold, and Salvage it!"
  },
  "blacksmiths-whetstone": {
    name: "Blacksmith's Whetstone",
    subtitle: "Standard Quality Orb — Martial Weapons (Tier 1)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Targets: Martial Weapons (incl. 2H Druid Talismans & Traps)", "Std Cap: 20% (40% Serle's Grit)"],
    explicits: ["Each 1% Quality gives +1% MORE local Physical Damage. Multiplies total Physical Damage at the end!"],
    warnings: ["Does nothing on pure Elemental or Chaos weapons unless they roll flat Physical Damage!"]
  },
  "armourers-scrap": {
    name: "Armourer's Scrap",
    subtitle: "Standard Quality Orb — Armour & Focuses (Tier 1)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Targets: Body, Helm, Gloves, Boots, Shields, Bucklers, Targes, FOCUSES", "Std Cap: 20%"],
    explicits: ["Each 1% Quality gives +1% MORE local Defences (Armour, Evasion, Energy Shield, Runic Ward)."],
    warnings: ["Focuses take Armourer's Scrap, NOT Arcanist's Etcher! Never boosts Block Chance or Spirit."]
  },
  "arcanists-etcher": {
    name: "Arcanist's Etcher",
    subtitle: "Standard Quality Orb — Wands, Staves & Sceptres (Tier 1)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Targets: Wands, Staves, Sceptres ONLY", "Std Cap: 20%"],
    explicits: ["Each 1% Quality adds +1% Quality to the weapon's built-in granted skill."],
    warnings: ["Never boosts Sceptre Spirit and does NOT work on Focuses!"]
  },
  "glassblowers-bauble": {
    name: "Glassblower's Bauble",
    subtitle: "Standard Quality Orb — Life & Mana Flasks ONLY (Tier 1)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Targets: Life & Mana Flasks ONLY", "Std Cap: 20% (23% Vaal)"],
    explicits: ["Each 1% Quality gives +1% MORE Life or Mana recovery on Flasks."],
    warnings: ["Does NOT work on Charms! Charms only gain Quality from drops or Vaal Orbs, though salvaging them returns Baubles."]
  },
  "gemcutters-prism": {
    name: "Gemcutter's Prism (GCP)",
    subtitle: "Skill Gem Quality Orb — +5% per Prism (Tier 2)",
    category: "gem",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Yield: +5% Quality per GCP (Only 4 GCPs = 20%!)", "Targets: Active Skill, Spirit, & Meta Gems"],
    explicits: [
      "Adds +5% Quality to a Skill, Spirit, or Meta Gem up to 20% (4 GCPs = max).",
      "Quality stays on your gem when you level it up with Uncut Skill Gems!"
    ],
    warnings: ["Support Gems and Lineage Supports have NO quality. Gems cannot be Salvaged."]
  },

  /* ==================== 3. JEWELLER'S & EQUIPMENT SOCKETS (5) ==================== */
  "lesser-jewellers-orb": {
    name: "Lesser Jeweller's Orb",
    subtitle: "Skill Gem Sockets — Sets to 3 Sockets (Tier 1)",
    category: "gem",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Min Drop Level: 25", "Result: 3 Support Sockets (4-Link Equivalent)"],
    explicits: [
      "Sets a clean Skill Gem or Item-Granted Skill under 3 sockets to 3 Support Sockets.",
      "Sockets stay when you level the gem up with Uncut Skill Gems!"
    ],
    warnings: ["Cannot be 3-to-1 upgraded into Greater Jeweller's Orbs at the Forgemaster's Bench."]
  },
  "greater-jewellers-orb": {
    name: "Greater Jeweller's Orb",
    subtitle: "Skill Gem Sockets — Sets to 4 Sockets (Tier 4)",
    category: "gem",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Min Drop Level: 45", "Result: 4 Support Sockets (5-Link Equivalent)"],
    explicits: [
      "Sets any Skill Gem under 4 sockets (even a fresh 2-socket gem!) or Item-Granted Skill to 4 Support Sockets."
    ],
    note: "Spend on your main endgame skill first. Sell extras on Ange if you don't need them yet."
  },
  "perfect-jewellers-orb": {
    name: "Perfect Jeweller's Orb",
    subtitle: "Skill Gem Sockets — Direct Jump 2 → 5 Sockets! (Tier 5)",
    category: "gem",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Min Drop Level: 65", "Result: 5 Support Sockets (Max / 6-Link Equivalent)"],
    explicits: [
      "Skips straight from 2 to 5 Support Sockets in ONE click! No Lesser or Greater orb needed.",
      "Works on clean Skill Gems AND Item-Granted Skills."
    ],
    warnings: ["High-value Tier 5 drop! Use only on your final main skill, or sell on Ange to gear your build first."]
  },
  "artificers-orb": {
    name: "Artificer's Orb",
    subtitle: "Equipment Augment Sockets (Tier 1)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Max Std Sockets: 2 (2H / Body) · 1 (1H / Wand / Non-Body)", "10 Artificer's Shards = 1 Orb"],
    explicits: [
      "Adds 1 Augment Socket (for Runes, Soul Cores, or Idols) to Weapons, Wands, Staves, and Armour (incl. Focuses).",
      "Safe at cap: never wastes the orb if the item already has max standard sockets."
    ],
    note: "Check hover tooltip on Sceptres in-game. Does not work on Quivers, Rings, Amulets, or standard Belts."
  },
  "orb-of-extraction": {
    name: "Orb of Extraction",
    subtitle: "Augment Recovery Tool — Destroys Gear! (Tier 2)",
    category: "warning",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 10", "Target: Gear with Non–Socket-Bound Augments"],
    explicits: [
      "Destroys the item for good to pull out all normal Runes, Soul Cores, or Azmeri Idols inside it."
    ],
    warnings: [
      "Socket-Bound Runes (from Aldur's Legacy, like Legacy of Serle's Grit) can NEVER be pulled out!"
    ]
  },

  /* ==================== 4. VAAL & ATZIRI'S TEMPLE CURRENCIES (9) ==================== */
  "vaal-orb": {
    name: "Vaal Orb",
    subtitle: "Corruption Finisher — Permanently Locks Item (Tier 2)",
    category: "corrupted",
    patch: "Patch 1.0.1",
    props: ["Stack Size: 20", "Targets: Gear, Uniques, Skill Gems, Waystones, Jewels, Flasks & Charms"],
    explicits: [
      "Locks an item as Corrupted and rolls a wild change. Can add +1 Socket, ±10% Quality (0–23%), 0.78×–1.22× Unique rolls, ±1 Gem Level, or T15 → T16 Waystones."
    ],
    corrupted: "Corrupted — Blocks all future crafting orbs & Mirroring",
    warnings: [
      "Only Vaal gear you can afford to ruin! Good news: Corrupted Skill Gems still level up, and Corrupted gear can still hold normal Runes and be Salvaged."
    ],
    note: "This is the ONLY orb that can add Quality to Charms!"
  },
  "vaal-blacksmiths-infuser": {
    name: "Vaal Blacksmith's Infuser",
    subtitle: "Atziri's Temple Over-Quality — Martial Weapons (Tier 5)",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Stack Size: 10", "Target: Martial Weapons at ≥Max Quality (20% or 40% Serle's Grit)", "Bonus: Up to +10% Above Max"],
    explicits: [
      "Pushes maxed Martial Weapons from 20% to 30% Quality (or 40% to 50% on Serle's Grit maces). Each click carries rising Corruption odds."
    ],
    warnings: ["Non-bricking fail: bad luck only stamps Corrupted and never changes mods. Infuse blank bases first, or sell on Ange!"]
  },
  "vaal-armourers-infuser": {
    name: "Vaal Armourer's Infuser",
    subtitle: "Atziri's Temple Over-Quality — Armour & Focuses (Tier 5)",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Stack Size: 10", "Target: Armour, Shields, Bucklers, Targes, FOCUSES at ≥20% Q", "Bonus: 20% → 30%"],
    explicits: [
      "Pushes maxed Armour and Focuses up to +10% over max quality. Each click has rising Corruption odds."
    ],
    note: "Infuse blank bases before crafting mods — or sell on Ange as a new player."
  },
  "vaal-arcanists-infuser": {
    name: "Vaal Arcanist's Infuser",
    subtitle: "Atziri's Temple Over-Quality — Wands, Staves & Sceptres (Tier 5)",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Stack Size: 10", "Target: Wands, Staves, Sceptres at ≥20% Q", "Bonus: 20% → 30%"],
    explicits: [
      "Pushes maxed caster weapons from 20% to 30% Quality to boost the built-in skill. Carries rising Corruption odds."
    ],
    warnings: ["Does NOT boost Sceptre Spirit and does NOT work on Focuses."]
  },
  "vaal-catalysing-infuser": {
    name: "Vaal Catalysing Infuser",
    subtitle: "Atziri's Temple Over-Quality — Rings & Amulets (Tier 5)",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Stack Size: 10", "Target: Max-Catalyzed Rings & Amulets (20% / 40% / 45%)", "Bonus: +10% Catalyst Q"],
    explicits: [
      "Pushes maxed Catalyzed Rings and Amulets up to +10% higher with rising Corruption odds.",
      "Helps hit 34%+ Sibilant or Necrotic breakpoints (+3 → +4 Skill Amulets) or 50%+ rings."
    ],
    note: "No Vaal Infuser exists for Flasks or Skill Gems."
  },
  "crystallised-corruption": {
    name: "Crystallised Corruption",
    subtitle: "Atziri's Temple Gem Double-Corruption (Tier 5)",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Stack Size: 10", "Target: Already-Corrupted Skill Gem", "Outcome: 50% Survive Twice-Corrupted vs. 50% DESTROY"],
    explicits: [
      "Double-corrupts a Corrupted Skill Gem. Skips 'No Change' and any outcome bucket already hit on the gem."
    ],
    corrupted: "Twice-Corrupted — Prime path to Level 21 / 23% Quality!",
    note: "Pro Tip: Start with a 23%-Quality corrupted gem to block the Quality roll and raise +1 Level odds!"
  },
  "architects-orb": {
    name: "Architect's Orb",
    subtitle: "Atziri's Temple Gear & Jewel Double-Corruption (Tier 5)",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Stack Size: 10", "Source: Atziri's Temple (Locus of Corruption)", "Target: Already-Corrupted Gear or Jewels"],
    explicits: [
      "Exact wording: 'Modifies a Corrupted Equipment or Jewel item unpredictably, or destroys it.'",
      "50/50 gamble: either deletes the item for good, or turns it Twice-Corrupted (cannot be used a 3rd time)."
    ],
    warnings: ["Huge endgame gamble! New players should always sell Architect's Orbs on Ange. Check outcome bounds in-game."]
  },
  "vaal-cultivation-orb": {
    name: "Vaal Cultivation Orb",
    subtitle: "Atziri's Temple Unique Transformer (Tier 5)",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Stack Size: 10", "Target: Corrupted Vaal Uniques OR Any Other Unique"],
    explicits: [
      "On a Corrupted Vaal Unique: swaps up to 2 mods for special Cultivated mods.",
      "On any other Unique: turns it into a random Corrupted Unique of the same Item Class."
    ],
    warnings: ["Wild endgame Unique gamble. Sell on Ange unless you are targeting specific Cultivated Vaal Uniques."]
  },
  "vaal-siphoner": {
    name: "Vaal Siphoner",
    subtitle: "Atziri's Temple Corrupted Jewellery Finisher (Tier 5)",
    category: "corrupted",
    patch: "Atziri's Temple",
    props: ["Stack Size: 10", "Target: Corrupted Rare Rings & Amulets", "Mechanic: 'Bathing in Blood' Kill Threshold"],
    explicits: [
      "Adds a 'Bathing in Blood' kill goal to a Corrupted Rare Ring or Amulet.",
      "Once met, drops 1 random mod by a tier while boosting remaining mods up to 110% of max value!"
    ],
    note: "Endgame jewellery finisher — beginners should sell these on Ange."
  },

  /* ==================== 5. ESSENCES & ALLOYS (13) ==================== */
  "upgrade-essences": {
    name: "Lesser / Normal / Greater Essences",
    subtitle: "Targeted Magic → Rare Upgrade Orbs (Tier 1–2)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Target: MAGIC (Blue) Items ONLY!", "Cap: Shares 1-Crafted-Modifier Slot"],
    explicits: [
      "Upgrades a Blue (Magic) item to Rare and adds 1 set slot-specific Crafted Mod."
    ],
    warnings: [
      "Never click on a 1-mod Magic item! Augment to 2 good Magic mods first so your Rare starts with 3 strong stats.",
      "3-to-1 Tip: Always check the live Forgemaster's Bench preview before merging Essences. Selling on Ange is often better!"
    ]
  },
  "perfect-essences": {
    name: "Perfect Essences",
    subtitle: "Elite Rare Mod-Swap Essences (Tier 4–5)",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Target: RARE (Yellow) Items ONLY", "Cap: Shares 1-Crafted-Modifier Slot"],
    explicits: [
      "Removes 1 random mod from a Rare item and adds a top set Crafted Mod.",
      "Pair with Sinistral or Dextral Crystallisation so it only removes a Prefix or Suffix."
    ]
  },
  "essence-of-hysteria": {
    name: "Essence of Hysteria",
    subtitle: "Corrupted Essence — Rare Mod-Swap (Tier 5)",
    category: "corrupted",
    patch: "Patch 1.0.1",
    props: ["Source: Vaal Orb on Imprisoned Essence Monster", "Target: Rare Gear (Slot-Specific)"],
    explicits: ["Removes 1 random mod on a Rare and adds rare build mods (like +1 Level of all Minion Skills on Helms)."]
  },
  "essence-of-horror": {
    name: "Essence of Horror",
    subtitle: "Corrupted Essence — 60% Socketed Augment Effect (Tier 5)",
    category: "corrupted",
    patch: "Patch 1.0.1",
    props: ["Source: Vaal Orb on Imprisoned Essence Monster", "Target: Rare Gloves / Boots (Slot-Specific)"],
    explicits: [
      "Removes 1 random mod and adds '60% increased effect of Socketed Augment Items' (huge boost for Runes and Soul Cores!)."
    ],
    note: "Shares the 1-Crafted-Mod cap. Pair with Crystallisation Omens to pick Prefix or Suffix removal."
  },
  "essence-of-delirium": {
    name: "Essence of Delirium",
    subtitle: "Corrupted Essence — Notable Passive on Body Armour (Tier 5)",
    category: "corrupted",
    patch: "Patch 1.0.1",
    props: ["Source: Corrupted Essence Monster", "Target: Rare Body Armour"],
    explicits: ["Removes 1 random mod and puts a random Notable Passive from the skill tree onto Body Armour."]
  },
  "essence-of-insanity": {
    name: "Essence of Insanity",
    subtitle: "Corrupted Essence — Dual Corruption Enchant Belts (Tier 5)",
    category: "corrupted",
    patch: "Patch 1.0.1",
    props: ["Source: Corrupted Essence Monster", "Target: Rare Belts"],
    explicits: ["Removes 1 random mod on a Rare Belt so it gains TWO Enchantments when Corrupted."]
  },
  "essence-of-the-abyss": {
    name: "Essence of the Abyss",
    subtitle: "Corrupted Essence — Abyssal Exclusive Mods (Tier 5)",
    category: "corrupted",
    patch: "Patch 1.0.1",
    props: ["Source: Abyss / Corrupted Essence", "Target: Rare Equipment"],
    explicits: ["Removes 1 random mod and adds rare Abyssal effects like Mark of the Abyssal Lord."]
  },
  "essence-of-the-breach": {
    name: "Essence of the Breach",
    subtitle: "Corrupted Essence — Fractured +20% Max Quality (Tier 5)",
    category: "fractured",
    patch: "Patch 1.0.1",
    props: ["Target: Rare Rings & Amulets ONLY (Never Uniques)", "Applies as a FRACTURED Crafted Mod!"],
    fractured: "Jewellery: +20% to Maximum Quality (Pushes 20% → 40%, Breach Rings → 60%+!)",
    explicits: ["Removes 1 random mod on a Rare Ring or Amulet and locks a Fractured +20% Max Quality prefix."],
    note: "Check in-game if this mod still uses the 1-Crafted-Mod slot or bypasses the 50% cap on Breach Rings."
  },
  "bloodbound-essence": {
    name: "Bloodbound Essence",
    subtitle: "Conquerors Sanguar Essence — Martial Weapons (Tier 5)",
    category: "corrupted",
    patch: "Conquerors 1.0.1",
    props: ["Source: Sanguar Essence Packs / Lattices of Blood", "Target: Rare Martial Weapons (incl. Talismans & Traps)"],
    explicits: ["Removes 1 random mod and adds: Weapon Crits inflict Corrupted Blood on Hit (DoT scaling off hit damage)."],
    note: "Shares the 1-Crafted-Mod cap. Works with Sinistral and Dextral Crystallisation Omens."
  },
  "essence-of-the-sanguar": {
    name: "Essence of the Sanguar",
    subtitle: "Conquerors Sanguar Essence — Caster Weapons (Tier 5)",
    category: "corrupted",
    patch: "Conquerors 1.0.1",
    props: ["Source: Sanguar Essence Packs / Lattices of Blood", "Target: Rare Staves & Wands"],
    explicits: ["Removes 1 random mod and adds: Empowered Spells inflict Corrupted Blood on Hit."]
  },
  "alloys-overview": {
    name: "Alloys (Runic / Aldur Alloys — 13 Total)",
    subtitle: "Kalguuran Rare Mod-Swap Currencies (Tier 4–5)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Count: 13 Alloys (Runic → The Runefather's)", "Target: Rare Items ONLY", "Cap: Shares 1-Crafted-Mod Slot w/ Essences"],
    explicits: [
      "Work like Expedition Perfect Essences: swap 1 random mod on a Rare for a set Kalguuran mod.",
      "Drop from Remnant fights (after Farrow's Act 2 quest) and Expedition Tablet maps."
    ],
    note: "Sinistral and Dextral Crystallisation Omens work with ALL 13 Alloys!"
  },
  "runic-adaptive-alloy": {
    name: "Runic & Adaptive Alloys",
    subtitle: "Early-to-Mid Tier Expedition Alloys (Drop Lvl 13–23+)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Tiers: Scrap/Chipped/Impure Verisium Band", "Target: Rare Gear"],
    explicits: [
      "Runic Alloy boosts Runic Ward on jewellery (+37–49 max Ward Rings, 6–10% Amulets, 15–20% Regen Belts).",
      "Adaptive Alloy adds Extra Fire or Attack Speed while missing Ward, plus Puppet Master stacks on Sceptres."
    ]
  },
  "celestial-runefather-alloy": {
    name: "Celestial, Runebinder's & Runefather's Alloys",
    subtitle: "Endgame & Mythic Chase Alloys (Drop Lvl 65–70+)",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Tiers: Endgame & Mythic Verisium Band", "Target: Rare Endgame Weapons & Gear"],
    explicits: [
      "Celestial Alloy: +1 All Spell Skills + Mana on Wands/Staves, or Crit Chance on Martial Weapons.",
      "Runebinder's Alloy: Caster and Druid Nature's Archon & Plant Overgrowing mods.",
      "Runefather's Alloy: Rare Martial mods (Mace Glory, Quarterstaff extra hits, Spear range)."
    ],
    warnings: ["Always price-check endgame Alloys on Ange before clicking!"]
  },

  /* ==================== 6. CATALYSTS & LIQUID EMOTIONS (8) ==================== */
  "standard-catalysts": {
    name: "Standard Catalysts (13 Families)",
    subtitle: "Tag-Specific Quality for Rings & Amulets ONLY (Tier 2–4)",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Targets: Rings & Amulets ONLY (NEVER Belts!)", "Std Cap: 20% (+1% increased matching mod per 1%, floored)", "Source: Genesis Tree EXCLUSIVELY"],
    explicits: [
      "Boost matching tags on Rings and Amulets (Life, Mana, Defences, Phys, Fire, Cold, Lightning, Chaos, Attack, Caster, Speed, Attribute, Minion)."
    ],
    note: "3 matching Catalysts reroll into 1 random Catalyst at Forgemaster's Bench. Salvaging Catalyzed jewellery refunds Catalysts."
  },
  "refined-catalysts": {
    name: "Refined Catalysts (13 Families)",
    subtitle: "Tag-Specific Quality for Jewels & Time-Lost Jewels (Tier 2–4)",
    category: "rare",
    patch: "Genesis Tree",
    props: ["Targets: Basic Jewels & Time-Lost Jewels", "Std Cap: 20%", "Source: Genesis Tree EXCLUSIVELY"],
    explicits: [
      "Matches all 13 Standard Catalyst families (incl. Refined Necrotic for Minions). Boosts matching tags on Basic and Time-Lost Jewels."
    ],
    warnings: ["Jewels cannot be Salvaged. Check live Forgemaster's Bench preview before merging Refined Catalysts."]
  },
  "necrotic-catalyst": {
    name: "Necrotic & Refined Necrotic Catalyst",
    subtitle: "13th Catalyst Family — Minion Tag",
    category: "currency",
    patch: "Genesis Tree",
    props: ["Tag Scaled: Minion Modifiers", "Source: Genesis Tree (e.g., Lavish Wombgift)"],
    explicits: [
      "Adds Minion Quality to Rings and Amulets (Standard) or Jewels (Refined).",
      "Key breakpoint: 34%+ Necrotic Quality turns a +3 Minion Skills Amulet into +4!"
    ]
  },
  "liquid-emotions-ladder": {
    name: "Liquid Emotions (10-Step Standard Ladder)",
    subtitle: "Delirium Currencies — Tier 1–4",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Ladder: Diluted Ire (1) → Concentrated Isolation (10)", "3-to-1 Upgrade: 3^9 = 19,683 Ire = 1 Isolation!"],
    explicits: [
      "Amulet Instilling: Mix 3 Emotions at The Withered Willow to add a Notable Passive onto an Amulet.",
      "Basic Jewel Craft: Click 1 Emotion on a Rare Basic Jewel to swap 1 mod (shares 1-Crafted-Mod cap)."
    ],
    note: "Delirium maps use Precursor Tablets. Save Liquid Emotions for Amulet Instilling and Basic Jewels."
  },
  "potent-liquid-emotions": {
    name: "Potent Liquid Emotions (3 Boss Drops)",
    subtitle: "Melancholy (Humanoid) · Ferocity (Beast) · Contempt (Construct)",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Source: Unique Bosses Inside Delirium Fog (NOT 3× Isolation!)", "Basic Jewel Craft Req: Inside a 50% Delirious Area"],
    explicits: [
      "Drop from Delirium bosses: Melancholy (Humanoid), Ferocity (Beast), and Contempt (Construct).",
      "Unlock hidden Amulet Anoints (Paragon, Zarokh's Gift) and top Rare Basic Jewel crafts."
    ],
    warnings: ["Using a Potent Liquid Emotion on a Rare Basic Jewel requires standing inside a 50% Delirious area!"]
  },
  "potent-liquid-contempt": {
    name: "Potent Liquid Contempt",
    subtitle: "Construct Delirium Boss Drop — +1 Affix Limit on Jewels!",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Source: Construct Unique Bosses in Delirium", "Jewel Craft Req: 50% Delirious Area"],
    explicits: [
      "On a Rare Basic Jewel (inside a 50% Delirious area): can add '+1 to Prefix or Suffix Limit'!",
      "Amulet Anoint part for Zarokh's Gift (Melancholy + Ferocity + Contempt)."
    ]
  },
  "paragon-anoint": {
    name: "Paragon & Zarokh's Gift (Hidden Anoints)",
    subtitle: "Secret Potent Liquid Amulet Instillments",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Station: The Withered Willow / Decanter of Madness"],
    explicits: [
      "Paragon (+5% Skill Quality, +5 All Attributes): Potent Ferocity + Concentrated Isolation + Liquid Despair.",
      "Zarokh's Gift (hidden notable / extra Jewel socket): Potent Melancholy + Potent Ferocity + Potent Contempt."
    ]
  },
  "ancient-liquid-emotions": {
    name: "Ancient Liquid Emotions (13 Time-Lost Variants)",
    subtitle: "Rare Time-Lost Jewel Crafting Exclusive",
    category: "sanctified",
    patch: "Patch 1.0.1",
    props: ["Count: 13 Mirrored Variants (Ancient Diluted Ire → Ancient Potent Contempt)", "Target: Rare Time-Lost Jewels ONLY"],
    explicits: [
      "Unlocked on the Atlas to craft Rare Time-Lost Jewels only.",
      "Examples: Ancient Potent Melancholy grows radius to Large/Very Large; Contempt adds a fractured extra mod slot."
    ],
    warnings: ["Cannot instill Amulets! Check the Forgemaster's Bench preview before trying 3-to-1."]
  },

  /* ==================== 7. ACTIVE OMENS (14) ==================== */
  "omen-of-whittling": {
    name: "Omen of Whittling",
    subtitle: "Active Ritual Crafting Omen — Tier 5",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Keep Active in Inventory (Red Border)", "Paired With: Chaos Orb"],
    explicits: ["Makes your next Chaos Orb remove the LOWEST-LEVEL-REQUIREMENT non-fractured mod before adding a new mod."],
    warnings: ["Checks the mod's required ilvl on poe2db.tw — NOT its T1/T4 label! Verify levels first."]
  },
  "omen-sinistral-dextral-erasure": {
    name: "Omen of Sinistral / Dextral Erasure",
    subtitle: "Active Ritual Crafting Omens — Prefix / Suffix Chaos (Tier 5)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Sinistral = Prefix ONLY · Dextral = Suffix ONLY", "Paired With: Chaos Orb"],
    explicits: ["Makes your next Chaos Orb remove only a Prefix (Sinistral) or only a Suffix (Dextral), then add 1 random mod."]
  },
  "omen-sinistral-dextral-annulment": {
    name: "Omen of Sinistral / Dextral Annulment",
    subtitle: "Active Ritual Crafting Omens — Prefix / Suffix Annul (Tier 5)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Sinistral = Prefix ONLY · Dextral = Suffix ONLY", "Paired With: Orb of Annulment"],
    explicits: ["Makes your next Orb of Annulment remove only a Prefix (Sinistral) or only a Suffix (Dextral)."]
  },
  "omen-sinistral-dextral-exaltation": {
    name: "Omen of Sinistral / Dextral Exaltation",
    subtitle: "Active Ritual Crafting Omens — Prefix / Suffix Exalt (Tier 4–5)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Sinistral = Prefix ONLY · Dextral = Suffix ONLY", "Paired With: Std / Greater / Perfect Exalted Orb"],
    explicits: ["Makes your next Exalted Orb add only a Prefix (Sinistral) or Suffix (Dextral). Also exists for Greater Exalt (+2), Regal, and Alchemy."]
  },
  "omen-catalysing-exaltation": {
    name: "Omen of Catalysing Exaltation",
    subtitle: "Active Ritual Crafting Omen — Consumes Catalysts (Tier 5)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Paired With: Exalted Orb on Catalyzed Ring / Amulet"],
    explicits: ["Your next Exalted Orb uses up all Catalyst quality on a Ring or Amulet to boost odds of that Catalyst's tag."],
    note: "Re-apply Catalysts afterward to hit your endgame breakpoints!"
  },
  "omen-crystallisation": {
    name: "Omen of Sinistral / Dextral Crystallisation",
    subtitle: "Active Ritual Omen — Essences & Alloys (Tier 5)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Sinistral = Prefix · Dextral = Suffix", "Paired With: Perfect/Corrupted Essences & Alloys"],
    explicits: ["Makes your next Alloy, Perfect Essence, or Corrupted Essence remove only a Prefix (Sinistral) or Suffix (Dextral)."]
  },
  "omen-of-light": {
    name: "Omen of Light",
    subtitle: "Active Abyss Crafting Omen — Clean Desecration Undo (Tier 5)",
    category: "sanctified",
    patch: "Active 1.0.1",
    props: ["Paired With: Orb of Annulment", "Source: Abyss / Ritual"],
    explicits: ["Makes your next Annulment Orb strip ONLY Desecrated mods. Safely undoes a bad Well of Souls pick!"]
  },
  "omen-of-the-blessed": {
    name: "Omen of the Blessed",
    subtitle: "Active Ritual Omen — Implicit-Only Divine (Tier 4)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Paired With: Divine Orb"],
    explicits: ["Makes your next Divine Orb reroll ONLY Implicit mods while keeping Explicit numbers untouched."]
  },
  "omen-of-sanctification": {
    name: "Omen of Sanctification",
    subtitle: "Active Ritual Finisher — 0.78×–1.22× + Permanent Lock (Tier 5)",
    category: "sanctified",
    patch: "Active 1.0.1",
    props: ["Paired With: Divine Orb on a Rare Item"],
    explicits: ["Your next Divine Orb Sanctifies a Rare item, scaling explicit numbers by 0.78×–1.22× (can beat T1 caps!)."],
    sanctified: "Sanctified — Permanently locks the item from all future crafting",
    warnings: ["Finish Quality, Catalysts, Sockets, Runes, and Amulet Anoint BEFORE Sanctifying!"]
  },
  "omen-of-amelioration": {
    name: "Omen of Amelioration",
    subtitle: "Active Survival Omen — 75% Death XP Shield (Tier 4)",
    category: "mechanic",
    patch: "Active 1.0.1",
    props: ["Keep Active in Inventory (Red Border)", "Effect: Prevents 75% of XP Loss on Death"],
    explicits: ["Triggers on death to block 75% of your XP loss. Huge lifesaver at Level 90+!"],
    warnings: [
      "1-COMBAT-OMEN-PER-MAP TRAP: Never turn on Resurgence or Refreshment alongside Amelioration! If Resurgence triggers first, it BLOCKS Amelioration for that map!"
    ]
  },
  "omen-of-resurgence": {
    name: "Omen of Resurgence & Refreshment",
    subtitle: "Active Survival Omens — Low-Life Full Recovery (Tier 4)",
    category: "mechanic",
    patch: "Active 1.0.1",
    props: ["Trigger: Reaching Low Life", "Limit: 1 Combat/Survival Omen per Zone/Instance"],
    explicits: [
      "Omen of Resurgence: Fills Life, Mana, and Energy Shield at once when you hit Low Life.",
      "Omen of Refreshment: Refills all Flask and Charm charges at once when you hit Low Life."
    ],
    warnings: ["Do NOT run together with Omen of Amelioration! Only 1 combat Omen can trigger per map."]
  },
  "omen-of-gambling": {
    name: "Omen of Gambling",
    subtitle: "Active Utility Omen — 50% Free Gold Gamble (Tier 4)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Paired With: Town / Hideout Gambling ('Obscurities')"],
    explicits: ["Your next Gold Gamble has a 50% chance to cost 0 Gold AND keep the Omen!"],
    note: "Save for costly endgame Amulet, Ring, or Belt bulk gambling."
  },
  "omen-of-bartering": {
    name: "Omen of Bartering",
    subtitle: "Active Utility Omen — Vendor Gold Spike (Tier 4)",
    category: "currency",
    patch: "Active 1.0.1",
    props: ["Paired With: Selling an Item to a Town Vendor"],
    explicits: ["Makes a town vendor misprice your next sold item — often paying a huge Gold spike!"],
    note: "Great on high-ilvl Rares when rich players want to turn spare orbs into quick Gold."
  },
  "expedition-sagas": {
    name: "Expedition Sagas (5 Active Boss/Map Omens)",
    subtitle: "Aldur's · Medved's · Vorana's · Uhtred's · Olroth's Saga",
    category: "unique",
    patch: "Active 1.0.1",
    props: ["Item Class: Omen (Active in Inventory)", "Paired With: Ocean Atlas Logbooks / Grand Expeditions"],
    explicits: [
      "Aldur's Saga adds extra mods to revealed Grand Expeditions.",
      "Medved's, Vorana's, Uhtred's, and Olroth's Saga force a fight with that boss (incl. Olroth, Origin of the Fall)!"
    ]
  },

  /* ==================== 8. ABYSSAL BONES, AUGMENTS & VERISIUM (9) ==================== */
  "abyssal-bones": {
    name: "Abyssal Bones (Desecration — Separate Cap!)",
    subtitle: "Gnawed (≤64) · Preserved (Uncapped) · Ancient (Min 40)",
    category: "sanctified",
    patch: "Patch 1.0.1",
    props: ["Slots: Jawbone (Wpn/Quiv) · Rib (Armour) · Collarbone (Jewellery) · Cranium (Jewel) · Vertebrae (Waystone)", "Cap: 1 Desecrated Mod (SEPARATE from 1 Crafted Mod!)"],
    explicits: [
      "Adds 1 hidden Desecrated mod to a Rare (strips 1 random mod if full). Pick 1 of 3 at the Act 2 Well of Souls.",
      "Pairs with Necromancy, Lich Omens (Liege/Blackblooded/Sovereign), Abyssal Echoes, and Omen of Light."
    ],
    warnings: ["Fracturing Rule: Desecrated mods DO NOT count toward Fracturing Orb's 4-ordinary-mod minimum!"]
  },
  "ancient-bones": {
    name: "Ancient Jawbone / Rib / Collarbone",
    subtitle: "Tier 5 Endgame Abyssal Bones — Min Mod Lvl 40",
    category: "sanctified",
    patch: "Patch 1.0.1",
    props: ["Floor: Minimum Modifier Level 40", "Only Available for Jawbone, Rib, & Collarbone"],
    explicits: ["Blocks weak unveils below Level 40 on Weapons, Quivers, Armour, or Jewellery."],
    warnings: ["Pricey chase bones! Sell early on Ange unless you are finishing ilvl 81–82+ keeper gear."]
  },
  "preserved-vertebrae": {
    name: "Preserved Cranium & Preserved Vertebrae",
    subtitle: "Jewel & Waystone Desecration Bones (Preserved Tier Only)",
    category: "sanctified",
    patch: "Patch 1.0.1",
    props: ["Preserved Cranium: Rare Jewels", "Preserved Vertebrae: Endgame Waystones"],
    explicits: [
      "Only drop in Preserved tier (no Gnawed or Ancient forms).",
      "Preserved Vertebrae adds high-reward Abyssal mods to endgame Waystones."
    ]
  },
  "runes-tiers": {
    name: "Runes (Lesser → Normal → Greater → Perfect)",
    subtitle: "Plug-and-Play Gear Augments (Tier 1–4)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Req. Level: Lesser 5 · Normal 15 · Greater 30 · Perfect 50", "3-to-1 Bench: Lesser → Normal → Greater ONLY"],
    explicits: [
      "Socket into gear with Augment Sockets for instant Phys Damage, Spell Damage, Defences, or Resists.",
      "Iron Rune tiers: Lesser 14% / Greater 18% / Perfect 20% Phys & Defences (25% / 50% / 60% Spell on Wands/Staves)."
    ],
    warnings: ["Perfect Runes never drop loose and never 3-to-1! Upgrade a socketed Greater Rune in place with a Masterwork Rune."]
  },
  "masterwork-rune": {
    name: "Masterwork Rune",
    subtitle: "Huge Money-Saver — In-Place Greater → Perfect Upgrader!",
    category: "rare",
    patch: "Patch 1.0.1",
    props: ["Drop Level: 37+", "Target: An Already-Socketed Greater Rune"],
    explicits: [
      "Click onto a socketed Greater Rune inside your gear to upgrade it straight to a Perfect Rune!"
    ],
    note: "Never buy loose Perfect Runes on Ange! Socket a cheap Greater Rune + Masterwork Rune instead."
  },
  "soul-cores": {
    name: "Trial of Chaos Soul Cores",
    subtitle: "Specialized Limited-to-1 Endgame Augments (Tier 2–4)",
    category: "corrupted",
    patch: "Patch 1.0.1",
    props: ["Source: Trial of Chaos", "3-to-1 Forgemaster's Bench: 3 Identical → 1 Random Soul Core"],
    explicits: [
      "Grants rare stats normal Runes lack (Spirit, Chaos Res, Crit Damage, Conversion, % Life/Mana). Many are Limited to 1."
    ],
    note: "Check Ange before 3-to-1 rerolling Soul Cores. Selling 3 cheap ones often pays more!"
  },
  "azmeri-idols": {
    name: "Azmeri Idols & Bonded Modifiers",
    subtitle: "Socketable Augments with Bonded Modifiers",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Examples: Fox Idol (+5% Skill Quality Bonded), Yeena, Greust, Maxarius"],
    explicits: [
      "Runes and Azmeri Idols show a second 'Bonded:' line that starts OFF by default.",
      "Turn Bonded stats ON via Shaman's Wisdom of the Maji, Huntress's Spirit Walker, or Fox Idol in Body Armour."
    ]
  },
  "aldurs-legacy": {
    name: "Aldur's Legacy (Socket-Bound Legacy Runes)",
    subtitle: "Destroys Kalguuran/Ezomyte Unique → Permanent Rune (Tier 5)",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Target: Uncorrupted Kalguuran/Ezomyte Unique w/ Empty Socket", "Output: Socket-Bound Legacy Rune (Req Lv 65)"],
    explicits: [
      "Destroys the Unique and forges a Socket-Bound Legacy Rune (like Legacy of Serle's Grit = 40% Max Quality on 1H Maces)."
    ],
    warnings: [
      "SOCKET-BOUND FOR GOOD: Orb of Extraction can NEVER pull it back out! Never socket into leveling gear."
    ]
  },
  "verisium-runeforging": {
    name: "Verisium & Exceptional Verisium",
    subtitle: "Verisium Anvil Runeforging Metal (Drop Lv 13+ / 65+)",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Station: Verisium Anvil (Unlocked via Farrow's Act 2 Quest)", "Farm: Expedition / Kalguuran Remnants"],
    explicits: [
      "Adds Runic Ward to gear (free on ≤Lv 55 gear; trades part of base defence on Lv 56+).",
      "Upgrades low-level Uniques (≤Lv 55) onto endgame bases and transforms Grasping Mail."
    ],
    warnings: [
      "WIPES QUALITY & CATALYSTS! Always Runeforge at the Verisium Anvil FIRST before adding Whetstones, Scraps, or Catalysts!"
    ]
  },

  /* ==================== 9. CONQUERORS 1.0.1, BOSS KEYS & GOLD SYSTEMS (21) ==================== */
  "forgemarks-matrix": {
    name: "Conquerors Forgemarks (3×3 Matrix)",
    subtitle: "One-Shot Replacement → Permanent Fractured Mod",
    category: "fractured",
    patch: "Conquerors 1.0.1",
    props: ["Station: Varric's Reforging Bench (Act 1)", "Normal ≤ilvl 64 · Greater Min 35 · Perfect Min 50"],
    fractured: "Replaces 1 chosen unwanted mod with a random locked FRACTURED mod!",
    explicits: [
      "Weapons/Quivers: Crimson Iron · Sanguine Iron · Sovereign Iron.",
      "Armour/Belts: Scarlet Hide · Incurable Hide · Undying Hide.",
      "Rings/Amulets: Vermilion Gold · Auric Gold · Eternal Gold."
    ],
    warnings: ["One-shot per item! Target Rare cannot already be Fractured."]
  },
  "sanguar-upgraders": {
    name: "Sanguar Resin, Thread & Oil",
    subtitle: "Act 1–2 +1 Tier Upgraders (Tier 4)",
    category: "rare",
    patch: "Conquerors 1.0.1",
    props: ["Cap: ≤ ilvl 35 Items · Station: Varric's Bench"],
    explicits: [
      "Pick 1 GOOD mod on ≤ilvl 35 gear — Varric's Bench upgrades that exact mod by +1 Tier!",
      "Sanguar Resin (Weapons/Quivers) · Thread (Armour/Belts) · Oil (Amulets/Rings)."
    ]
  },
  "bloodvials-conquerors": {
    name: "Bloodvials (Eldra · Komaki · Rithva · Sevira)",
    subtitle: "Tier 5 Endgame Warlord Suffix-Only Bloodforged Currencies",
    category: "corrupted",
    patch: "Conquerors 1.0.1",
    props: ["Requirement: ilvl 65+ Unfractured Rare · Suffix ONLY (Limit 1)", "Station: Varric's Reforging Bench"],
    fractured: "Replaces chosen Suffix with a locked FRACTURED Bloodforged mod (Min Lvl 65)!",
    explicits: [
      "Eldra (Armour) · Komaki (Weapons) · Rithva (Amulets/Rings) · Sevira (Amulets/Belts — extra Charm slots!)."
    ],
    warnings: ["Huge Tier 5 value! New players should sell on Ange unless doing a planned endgame craft."]
  },
  "treasury-army-supplies": {
    name: "Treasury Keys & Army Supplies",
    subtitle: "Conquerors of Wraeclast Stronghold & Vault Currencies",
    category: "mechanic",
    patch: "Conquerors 1.0.1",
    props: ["Army Supplies: Stronghold Buildings & Missions", "Treasury Keys: Castle Vaults (Perfect Forgemarks & Bloodvials)"],
    explicits: [
      "Army Supplies build ~23 Stronghold structures and launch missions (troops cost Gold).",
      "Treasury Keys open Castle Vaults packed with Gold, Perfect Forgemarks, and Bloodvials."
    ]
  },
  "breachstone-loop": {
    name: "300 Breach Splinters → Breachstone",
    subtitle: "Genesis Tree Breachstone Loop",
    category: "corrupted",
    patch: "Genesis Tree",
    props: ["Conversion: 300 Breach Splinters → 1 Revelatory Wombgift → Genesis Tree (+ Hiveblood) → 1 Breachstone"],
    explicits: [
      "Run on Atlas Breach Domains (Breach Hives / Sky Hives / Sky Fortresses) to fight Xesht, We That Are One."
    ],
    note: "Tip: If a 300-stack stalls, split 1 splinter off and merge it back."
  },
  "simulacrum-loop": {
    name: "300 Simulacrum Splinters → Simulacrum",
    subtitle: "100% Delirious Atlas Map 7-Wave Gauntlet",
    category: "currency",
    patch: "Patch 1.0.1",
    props: ["Conversion: 300 Simulacrum Splinters → 1 Simulacrum", "Splinters drop mid-encounter!"],
    explicits: [
      "Use on a 100% Delirious Atlas Map to run the 7-wave Simulacrum fight (Kosis & Omniphobia)."
    ]
  },
  "audience-with-the-king": {
    name: "An Audience with the King",
    subtitle: "Ritual Pinnacle Key — King in the Mists",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Source: Fill 'Offer Tribute to the King' bar via Aoife at Caer Tarth", "Destination: Crux of Nothingness"],
    explicits: [
      "Keep this in your CHARACTER BAG (not Stash!) to reveal Crux of Nothingness and fight The King in the Mists."
    ]
  },
  "crisis-calamity-fragments": {
    name: "Crisis & Calamity Fragments (+ Kulemak & Fates)",
    subtitle: "Atlas Pinnacle, Uber Arbiter, Abyss & Trialmaster Keys",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Arbiter of Ash: Ancient + Faded + Weathered Crisis Fragments (1-Attempt T15+ Citadels!)", "Uber Arbiter: 3 Calamity Fragments"],
    explicits: [
      "Kulemak's Invitation: Take to Act 2 Well of Souls and pick 'Jump In' to fight Vessel of Kulemak.",
      "3 Fates (Cowardly, Deadly, Victorious) open The Trialmaster door. Reliquary Keys grant foiled Uniques."
    ]
  },
  "gold-currency": {
    name: "Gold (Account-Bound Town & Market Fuel)",
    subtitle: "Non-Tradeable · Auto-Looted · League-Shared",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Tradeable: NO (Strictly Account-Bound)", "Direct Crafting: None"],
    explicits: [
      "Pays 7 things: Ange fees, '/' buyer taxes, respecs & Gem Reshaping, town shops & Doryani maps, Gambling, Ventor's, and Conquerors troops."
    ],
    note: "Since players cannot trade Gold, bots cannot flip markets without playing the game!"
  },
  "ange-currency-exchange": {
    name: "Ange's Currency Exchange",
    subtitle: "Universal Instant Stackable Converter (Act 4 Pier + Hideout)",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Unlock: Immediately at Act 4 Kingsmarch Pier ('Hostile Takeover' unlocks Shoreline Hideout)", "Hotkey: Ctrl + Left-Click Ange"],
    explicits: [
      "Swaps ANY stackable orb at live prices for an upfront Gold fee. Zero whispers, zero scams, works offline!",
      "Hotkeys: Ctrl+Click (Exchange) · Ctrl+Alt+Click (Shop) · Alt+Click (Gamble) · '/' (The Market)."
    ],
    warnings: [
      "NO REFUND ON CANCEL: Canceling an unfilled order returns your orbs, but your upfront Gold fee is GONE for good! Always check Stock first."
    ]
  },
  "the-market-async": {
    name: "Asynchronous Trade ('/' The Market)",
    subtitle: "Instant Offline Gear Buying & 0-Gold Selling",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Hotkey: Press '/' Anywhere In-Game", "Buyer Pays: Currency + Dynamic Gold Tax", "Seller Pays: 0 GOLD!"],
    explicits: [
      "Search gear and Uniques in-game. Click 'Secure Item' to port to the seller's hideout and buy from their Ange — even offline!"
    ],
    note: "Always check '/' Market before spending Exalts. Just 1–10 Exalts buys big starter upgrades!"
  },
  "ventors-contraption": {
    name: "Ventor's Contraption (Unique Strongbox)",
    subtitle: "PoE2's #1 In-Map Gold Sink — 200 → ~2,000,000 Gold!",
    category: "unique",
    patch: "Patch 1.0.1",
    props: ["Opens: Up to 5 Total Pulls (1st + 4 Reopens)", "Escalation: +950% to +1,050% per Reopen"],
    explicits: [
      "Pull #1: 200 Gold → #2: ~2,000 → #3: ~20,000 → #4: ~200,000 → #5: ~2,000,000 Gold.",
      "Drops Ventor's Trove loot (orbs, Perfect Jeweller's Orbs, Ventor's Gamble rings)."
    ],
    note: "Beginner Rule: Always click #1–#3. Click #4 (~200k) if Gold-rich; click #5 (~2M) only with huge spare Gold!"
  },
  "castaway-unique-map": {
    name: "Castaway (Unique Atlas Map — #1 Gold Printer!)",
    subtitle: "500,000 to 3,000,000+ Gold in a Single Map",
    category: "unique",
    patch: "Active 1.0.1",
    props: ["Biome: Water / Lake Atlas Biomes", "Boss: Torrek of the Drowned Fleet"],
    explicits: [
      "Rolls (500–1000)% increased Gold found, turns all item drops into Gold, and hides buried treasure (4 Souls + Boss Satchel Charge)."
    ],
    note: "Boost with Gold Found, Pack Size, Rarity Waystone mods, and a 6-player group for millions of Gold!"
  },
  "gem-reshaping": {
    name: "Gem Reshaping (Undo Cut Gems for Gold)",
    subtitle: "Revert Uncorrupted Gems Back to Uncut Gems",
    category: "gem",
    patch: "Patch 1.0.1",
    props: ["NPCs: The Hooded One (Campaign) · Doryani (Endgame)", "Cost: Small Gold Fee"],
    explicits: [
      "Turns a clean Skill, Support (non-Lineage), or Spirit gem back into an Uncut Gem of the same level."
    ],
    warnings: ["Strips ALL Gem Quality and resets extra sockets back to 2! Corrupted gems cannot be reshaped."]
  },
  "forgemasters-bench": {
    name: "Forgemaster's Bench (Act 3 — 3-to-1 Bench)",
    subtitle: "Act 3 3-to-1 Recycling & Upgrade Station",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Unlock: Act 3 Molten Vault (Defeat Mektul → Hammer of Kamasa to Oswald)", "Rule: 3 Identical Uncorrupted Inputs → 1 Output"],
    explicits: [
      "Upgrades 3 Lesser/Normal Runes, 3 Liquid Emotions (10-step ladder), or 3 same-tier Waystones (+1 Tier).",
      "Rerolls 3 matching Catalysts, Soul Cores, Essences (check preview!), Jewels, Flasks, Charms, Uniques, or Gear."
    ],
    warnings: [
      "Output gear keeps the LOWEST ilvl of the 3 inputs! Core Orbs and Jeweller's Orbs CANNOT 3-to-1. Separate from Act 1 Varric's Bench."
    ]
  },
  "varrics-reforging-bench": {
    name: "Varric's Reforging Bench (Act 1 — Conquerors)",
    subtitle: "One-Shot Fractured Forgemark / Sanguar / Bloodvial Station",
    category: "fractured",
    patch: "Conquerors 1.0.1",
    props: ["Unlock: Act 1 'Forged in Blood' Quest", "Limit: 1 Reforge per Unfractured Rare Item"],
    explicits: [
      "Uses 9 Forgemarks (replace mod → Fractured), 3 Sanguar items (+1 tier on ≤ilvl 35), and 4 Bloodvials (Suffix Bloodforged on ilvl 65+)."
    ],
    note: "Separate from Act 3's 3-to-1 Forgemaster's Bench!"
  },
  "currency-stash-tab": {
    name: "Currency Stash Tab (#1 Stash Priority)",
    subtitle: "75 Points (Wait for ~3-Week Weekend Tab Sales!)",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Price: 75 Points (~55–60 on Sale)", "Stack Limit: 5,000 per Slot"],
    explicits: [
      "Auto-sorts every core orb and shard via Stash Affinities and links cleanly with Ange.",
      "Best #1 quality-of-life tab for every PoE2 player."
    ]
  },
  "merchants-tab": {
    name: "Merchant's Tab (#2 Stash Priority — Offline Selling)",
    subtitle: "40 Points (or 6 for 200 Points) · 0 Gold Seller Fee!",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Price: 40 Points (6-Pack: 200 Points)", "Seller Gold Fee: 0 GOLD"],
    explicits: [
      "Drop gear in via Ange (Ctrl + Alt + Click) and set a price. Buyers teleport in and buy offline while you map or sleep!"
    ]
  },
  "salvage-bench": {
    name: "Salvage Bench (Act 1 Renly — Direct Full Orbs!)",
    subtitle: "Formula: floor(Q / 5) + (Q mod 5)/5 Chance + 1 Shard/Socket",
    category: "mechanic",
    patch: "Patch 1.0.1",
    props: ["Unlock: Act 1 'Finding the Forge' (Renly)", "Works on Corrupted Gear: YES!"],
    explicits: [
      "Pays FULL quality orbs (Whetstone, Scrap, Etcher, Bauble from Flasks/Charms, Catalysts from Jewellery) plus 1 Artificer's Shard per socket."
    ],
    warnings: ["Destroys items with NO buyback! Never Salvage Uniques (Disenchant them for Chance Shards). Skill Gems cannot be salvaged."]
  },
  "genesis-tree": {
    name: "Genesis Tree (Monastery of the Keepers)",
    subtitle: "Exclusive Catalyst Farm & Breachstone Birthplace",
    category: "mechanic",
    patch: "Genesis Tree",
    props: ["Inputs: Hiveblood & Wombgifts (e.g., Revelatory / Lavish)", "Outputs: All 13×2 Catalysts & Breachstones"],
    explicits: [
      "The ONLY farming source for all 13 Standard and 13 Refined Catalyst families!",
      "Grows Revelatory Wombgifts (from 300 Breach Splinters) into Breachstones for Xesht."
    ]
  },
  "well-of-souls": {
    name: "Well of Souls (Act 2 Abyssal Hub)",
    subtitle: "Unveil Desecrated Mods (Pick 1 of 3) & Fight Vessel of Kulemak",
    category: "sanctified",
    patch: "Patch 1.0.1",
    props: ["Location: Act 2", "Inputs: Desecrated Rares (Abyssal Bones) & Kulemak's Invitation"],
    explicits: [
      "Reveals 3 hidden Abyssal Lich choices on Desecrated gear. Reroll once with Abyssal Echoes, or undo with Omen of Light + Annul.",
      "Carry Kulemak's Invitation and click 'Jump In' to fight Vessel of Kulemak."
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
    summary: "Rare lottery drops worth hundreds or thousands of Divines. Many veterans play thousands of hours without seeing one Mirror.",
    why: "Top crafters pay huge sums to copy server-best gear. Clicking one early wastes wealth that could fund 10 builds.",
    currencies: [
      { key: "hinekoras-lock", label: "Hinekora's Lock" },
      { key: "mirror-of-kalandra", label: "Mirror of Kalandra" }
    ],
    beginnerRule: "Stash it right away, check live prices on Ange and poe2scout.com, and never click it by mistake!"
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
    summary: "Big-ticket endgame wealth led by the Divine Orb ($100 Bill), plus rare crafting orbs for endgame gear.",
    why: "Rare drops plus heavy T15+ crafting demand keep prices high once players craft ilvl 82+ gear.",
    currencies: [
      { key: "divine-orb", label: "Divine Orb ('$100 Bill')" },
      { key: "perfect-jewellers-orb", label: "Perfect Jeweller's Orb" },
      { key: "greater-perfect-regal-exalt-chaos", label: "Perfect Exalt / Chaos" },
      { key: "fracturing-orb", label: "Fracturing Orb" },
      { key: "vaal-blacksmiths-infuser", label: "4 Vaal Infusers" },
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
    beginnerRule: "First Divine Rule: Sell your first Divine on Ange for ~300–420 Exalts and buy a full Tier 15 starter gear set on '/' The Market!"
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
    summary: "Targeted crafting tools, top Catalysts and Emotions, Alloys, and survival Omens with real buying power.",
    why: "PoE2 Chaos Orbs swap just 1 random mod, making them far rarer and pricier than Exalts!",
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
    beginnerRule: "Press Ctrl + Click on Ange to check prices first. Use only on ilvl 75–82+ gear, or sell early for upgrades."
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
    summary: "The #1 coin for new players to learn: the Exalted Orb is PoE2's everyday '$1 Bill'!",
    why: "Exalts drop often from Act 1 onward and get used on Rares and Waystones every day.",
    currencies: [
      { key: "exalted-orb", label: "Exalted Orb — Everyday '$1 Bill'" }
    ],
    beginnerRule: "Don't waste Exalts on weak leveling gear! Spend 1–10 Exalts on '/' The Market for 30% Move Speed boots, capped resists, and strong weapons."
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
    summary: "Steady workhorse orbs for Waystones, 20% Skill Gem quality (4 GCPs), augment recovery, and spare gem Vaals.",
    why: "Common enough to use on real upgrades, yet selling extra stacks on Ange brings easy Exalts.",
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
    beginnerRule: "Put 4 GCPs on your main skills. Save Vaal Orbs for spare gems or backup gear, and sell extra stacks on Ange."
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
    summary: "Pocket change and raw shards meant to be clicked freely while leveling Acts 1–6 and early maps.",
    why: "Hoarding pennies slows down the campaign for almost no trade gain. Spend them on gear and 3-socket gems!",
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
    beginnerRule: "Spend freely while leveling! Press Ctrl + Left-Click on The Hooded One or Doryani in town for FREE mass-ID."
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
        why: "Finding a Divine Orb in the campaign is a huge jackpot! Clicking it on leveling gear wastes 99% of its value.",
        actions: [
          "Stash it until you reach Act 4 Kingsmarch pier (where Ange's Exchange unlocks right away).",
          "Swap 1 Divine for ~300–420 Exalts (Week 3 range) and buy a full resist-capped starter gear set on '/' The Market!"
        ],
        pitfall: "Never right-click a Divine to reroll weak leveling numbers. Number rerolls only pay off on endgame gear."
      },
      "early-maps": {
        verdict: "SELL ON ANGE FOR EXALTS!",
        cls: "verdict-hold-sell",
        why: "In Tier 1–10 maps, 1 Divine trades for hundreds of Exalts — enough to upgrade every gear slot at once.",
        actions: [
          "Ctrl + Left-Click Ange and swap 1 Divine into Exalts (check live ratio first).",
          "Buy a strong weapon, 30% Move Speed boots, capped resists, and a 4–5 socket main skill first."
        ],
        pitfall: "Don't hoard your first Divine while stuck in T5 maps. Selling it boosts your clear speed right away."
      },
      endgame: {
        verdict: "SAVE AS TRADE CAPITAL / ENDGAME ROLLS",
        cls: "verdict-craft",
        why: "In T15+ Endgame, Divines buy big weapons and chase Uniques, or perfect T1 rolls before locking gear.",
        actions: [
          "Spend directly on '/' The Market for major gear upgrades, or save for endgame crafts.",
          "Remember: Divines reroll Explicits only. Activate Omen of the Blessed to reroll Implicits!"
        ],
        pitfall: "Always Divine a chase roll BEFORE Fracturing, and never Sanctify until Catalysts and sockets are done."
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
        why: "Exalts are PoE2's everyday '$1 Bill'. Saving 5–15 Exalts lets you buy massive Act 4–6 gear right away.",
        actions: [
          "Press '/' in-game: 1–3 Exalts buys strong weapons, 25–30% Move Speed boots, or resist-capped gear.",
          "Only click an Exalt on gear that already has 3+ good stats and an open slot."
        ],
        pitfall: "Randomly clicking every Exalt onto weak 3-mod leveling Rares is the #1 way new players stay broke."
      },
      "early-maps": {
        verdict: "SPEND ON '/' MARKET FIRST (USE SELECTIVELY)",
        cls: "verdict-craft",
        why: "Your first 20–50 Exalts buy far better Tier 15 starter gear on '/' The Market than random clicks.",
        actions: [
          "Shop on '/' The Market to cap all Elemental Resists, add Life or ES, and upgrade your weapon.",
          "Use extra Exalts to fill open slots on good ilvl 75+ Rares or upgrade Waystones."
        ],
        pitfall: "Check '/' first! If a finished item costs 5 Exalts, don't spend 6 Exalts trying to roll a worse one."
      },
      endgame: {
        verdict: "USE SELECTIVELY / BULK TRADE",
        cls: "verdict-equip",
        why: "In T15+ maps, standard Exalts drop fast enough for Waystones, Omen crafts, and swapping into Divines.",
        actions: [
          "Pair with Sinistral/Dextral Exaltation or Catalysing Exaltation for targeted crafts.",
          "Swap spare Exalts into Divines on Ange to protect your wealth from mid-league price drops."
        ],
        pitfall: "Never mix up standard Exalts (Tier 3) with Perfect Exalted Orbs (Tier 5, floor 50, ~2+ Divines!)."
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
        why: "PoE2 Chaos Orbs are rare 'remove 1 + add 1' tools worth many Exalts each — far pricier than Exalts!",
        actions: [
          "Keep every Chaos Orb in your stash through Acts 1–6.",
          "Sell them on Ange in Act 4 for a pile of Exalts to buy strong leveling gear."
        ],
        pitfall: "Clicking a Chaos Orb expecting a cheap full wipe swaps just 1 mod and wastes ~15–25 Exalts!"
      },
      "early-maps": {
        verdict: "SELL FOR EXALTS (DON'T BLIND-GAMBLE)",
        cls: "verdict-hold-sell",
        why: "You outgrow early map gear too fast to burn pricey Chaos Orbs on random 1-for-1 mod swaps.",
        actions: [
          "Sell Chaos Orbs on Ange to buy finished upgrades on '/' The Market.",
          "Save a small stack only if you plan to craft around a T1 Fractured ilvl 81+ base."
        ],
        pitfall: "Spamming Chaos Orbs on an unfractured ilvl 68 base burns currency with poor odds."
      },
      endgame: {
        verdict: "USE SELECTIVELY (FRACTURE + OMENS)",
        cls: "verdict-craft",
        why: "Chaos Orbs shine in T15+ crafting with a golden Fractured mod or Whittling / Erasure Omens.",
        actions: [
          "Check exact mod levels on poe2db.tw before using Omen of Whittling.",
          "Sell spare Greater and Perfect Chaos Orbs unless crafting top ilvl 82+ bases."
        ],
        pitfall: "Perfect Chaos Orbs (floor 50) are Tier 5 (~2+ Divines). Never mix them up with standard Chaos!"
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
        why: "Drops at Level 65+, so getting one early gives you massive trade value compared to Act 6 gear.",
        actions: [
          "Sell on Ange if your gear is weak — upgrading all 9 slots beats a 5th support on Act 6 gear.",
          "When you do use it, jump straight from 2 to 5 sockets (no Lesser or Greater orb needed!)."
        ],
        pitfall: "Never spend a Perfect Jeweller's Orb on a temporary leveling skill you plan to drop!"
      },
      "early-maps": {
        verdict: "SELL TO GEAR UP — OR USE ON FOREVER MAIN SKILL",
        cls: "verdict-craft",
        why: "A 5th support socket adds 30–40%+ damage, and sockets stay when you level up with Uncut Gems!",
        actions: [
          "If your gear is solid and you love your skill, click it onto your main gem (skips 2 → 5!).",
          "If you die in T5 maps with low resists, sell it on Ange and fix your gear first."
        ],
        pitfall: "Never Gem Reshape a 5-socket gem — Reshaping resets sockets back to 2!"
      },
      endgame: {
        verdict: "USE ON CORE SKILL(S) / SELL EXTRAS",
        cls: "verdict-equip",
        why: "In T15+ Endgame, 5 support sockets on your main damage skill (or Item-Granted Skill) is a must.",
        actions: [
          "Click directly onto your main clean Skill Gem (works on Item-Granted Skills too!).",
          "Sell extra Perfect Jeweller's Orbs on Ange's Exchange."
        ],
        pitfall: "Cannot be 3-to-1 crafted from Greater Jeweller's Orbs. Farm Lv 65+ maps or buy directly."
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
        why: "Drops at Lv 45+. Adding a 4th support socket makes late campaign and Act 6 bosses much easier.",
        actions: [
          "Click directly onto your main damage gem (can jump straight from 2 to 4 sockets!).",
          "Sockets stay forever as you level the gem with Uncut Skill Gems."
        ],
        pitfall: "Don't waste your first Greater Jeweller's Orb on a minor utility buff."
      },
      "early-maps": {
        verdict: "USE ON MAIN & SECONDARY SKILLS",
        cls: "verdict-equip",
        why: "A 4-socket main skill clears T1–T15 maps smoothly on a budget.",
        actions: [
          "Upgrade your main attack or spell and key Spirit or Meta skills to 4 sockets.",
          "Sell extras on Ange once your main gems hit 4 sockets."
        ],
        pitfall: "3× Greater Jeweller's CANNOT merge into a Perfect Jeweller's at Forgemaster's Bench."
      },
      endgame: {
        verdict: "USE FREELY ON UTILITY / SELL SURPLUS",
        cls: "verdict-equip",
        why: "Cheap workhorse in Endgame for rounding out Spirit, Meta, and movement skills. Sell extras on Ange.",
        actions: ["Socket your helper skills or batch-sell extra stacks on Ange."],
        pitfall: "Skip Greater if you already plan to click a Perfect Jeweller's on a fresh gem."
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
        why: "Drops often from Lv 25+. Getting 3 support sockets is one of the biggest free campaign DPS spikes.",
        actions: [
          "Upgrade your main clear skill, boss skill, and core Spirit buffs from 2 to 3 sockets right away."
        ],
        pitfall: "Don't hoard these hoping to 3-to-1 craft Greater orbs — 3-to-1 Jeweller upgrades don't exist!"
      },
      "early-maps": {
        verdict: "USE FREELY!",
        cls: "verdict-equip",
        why: "Dirt cheap pocket change — put 3 sockets on every active or utility skill you try.",
        actions: ["Click on any 2-socket skill gem without thinking twice."],
        pitfall: "Skip Lesser if you are already about to use a Greater or Perfect Jeweller's Orb."
      },
      endgame: {
        verdict: "USE FREELY (OR HIDE ON UBER-STRICT FILTER)",
        cls: "verdict-equip",
        why: "Near-zero unit value in T15+ Endgame. Great for testing new skills or leveling alts.",
        actions: ["Keep a stack of 20 in your Currency Tab and hide extras on strict loot filters."],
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
        why: "Fracturing Orbs are multi-Divine Tier 5 endgame crafting anchors (~3.5–5+ Divines in Week 3).",
        actions: ["Stash it safely and sell on Ange to buy an entire endgame build!"],
        pitfall: "Missing a 1-in-4 Fracture wipes hours of farming in 1 click."
      },
      "early-maps": {
        verdict: "HOLD OR SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "Selling 1 Fracturing Orb (~3.5–5+ Divines) funds huge guaranteed upgrades across every gear slot.",
        actions: ["Sell on Ange unless you already own an ilvl 82+ base with 2+ T1 chase stats."],
        pitfall: "Desecrated mods DO NOT count toward the 4-ordinary-mod minimum!"
      },
      endgame: {
        verdict: "USE ONLY ON ILVL 81–82+ CHASE BASES (OR SELL)",
        cls: "verdict-craft",
        why: "High-risk endgame craft starter. Only click when 1–2 T1 chase mods make a 25%–50% hit pay off.",
        actions: [
          "Check for ≥4 ordinary mods (Desecrated mods don't count!), Divine first if needed, and confirm it is unlocked."
        ],
        pitfall: "Compare cost against Varric's Reforging Bench (Forgemarks and Bloodvials) before clicking!"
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
        why: "Corrupting equipped act gear can ruin your only good weapon or block future quality and sockets.",
        actions: [
          "Save Vaal Orbs for endgame Waystones (T15 → T16) or cheap spare 20% Quality Skill Gems.",
          "Nice PoE2 rule: Corrupted Skill Gems can still level up with Uncut Skill Gems!"
        ],
        pitfall: "Never Vaal an equipped piece of gear you cannot replace right away!"
      },
      "early-maps": {
        verdict: "USE SELECTIVELY (DUPLICATE GEMS & CHEAP UNIQUES)",
        cls: "verdict-craft",
        why: "Great for chasing +1 Socket or 1.22× rolls on spare Uniques, Charm Quality, or Lv 21 Skill Gems.",
        actions: [
          "Finish Quality, Sockets, Runes, and Mods BEFORE clicking a Vaal Orb."
        ],
        pitfall: "Never Vaal your only main chest or amulet without a backup ready!"
      },
      endgame: {
        verdict: "USE FREELY ON T15 WAYSTONES & FINISHED DUPLICATES",
        cls: "verdict-equip",
        why: "Main way to turn T15 Waystones into T16s, push Charms to 23% Q, and prep gems for double-corruption.",
        actions: [
          "Alchemy and Exalt T15 Waystones first, then Vaal for T16s.",
          "Vaal spare 20% Q gems chasing 23% Q or +1 Level before using Lv 20 Uncut Gems."
        ],
        pitfall: "Rolling '+1 Socket' on a 5-socket gem causes no change."
      }
    }
  },
  {
    id: "vaal-infusers",
    label: "4 Vaal Infusers",
    tooltipKey: "vaal-blacksmiths-infuser",
    tier: "Tier 5 (+10% Over-Quality)",
    stages: {
      campaign: {
        verdict: "HOLD OR SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "Atziri's Temple Vaal Infusers (Blacksmith's, Armourer's, Arcanist's, Catalysing) are pricey Tier 5 endgame tools.",
        actions: ["Sell on Ange's Exchange for a big pile of starter orbs!"],
        pitfall: "Using an Infuser on leveling gear wastes multi-Exalt or Divine endgame value."
      },
      "early-maps": {
        verdict: "SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "Pushing a mid chest from 20% to 25% adds far less power than selling Infusers for a real upgrade.",
        actions: ["Sell all 4 Vaal Infuser types on Ange until you clear T15+ maps smoothly."],
        pitfall: "Infusers carry rising Corruption risk (failure never changes mods, but it does lock the item)."
      },
      endgame: {
        verdict: "INFUSE BLANK BASES FIRST — OR SELL",
        cls: "verdict-craft",
        why: "Hitting clean 30% Quality (or 50% Serle's Grit / 34%+ Amulets) is huge for top endgame crafts.",
        actions: [
          "Infuse cheap maxed (20%) bases BEFORE spending Divines on mods so an early Corruption won't hurt.",
          "Runeforge at the Verisium Anvil BEFORE Infusing (Runeforging wipes quality!)."
        ],
        pitfall: "Community tests show ~9%–15% total odds of reaching uncorrupted 30% — budget for misses!"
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
        why: "Each GCP adds +5% Quality (4 GCPs = 20%!), and Quality stays when leveling with Uncut Gems.",
        actions: [
          "Use 4 GCPs on your main Active Skill once you plan to take it into maps.",
          "Wait if you are still testing different skills."
        ],
        pitfall: "Support Gems cannot take GCPs, and Gem Reshaping strips ALL Quality!"
      },
      "early-maps": {
        verdict: "USE ON CORE ACTIVE, SPIRIT & META GEMS",
        cls: "verdict-equip",
        why: "4 GCPs maxes a core skill to 20% Quality — one of the best damage boosts per Exalt.",
        actions: [
          "Max your main damage gem first, then your best Spirit and Meta gems.",
          "Sell extra GCPs on Ange once your main gems reach 20%."
        ],
        pitfall: "Hover each gem in-game to check its quality bonus before spending 4 GCPs on a minor buff."
      },
      endgame: {
        verdict: "USE ON CORE & VAAL-PROJECT GEMS / SELL EXTRAS",
        cls: "verdict-equip",
        why: "Key for prepping batches of spare 20% Q gems to Vaal for 23% Q or Level 21.",
        actions: ["Max new build gems or batch-sell extra stacks on Ange."],
        pitfall: "Never spend GCPs on a gem you plan to Gem Reshape."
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
        why: "Lesser and Normal Essences give set campaign stats. Hoarding them only slows down Acts 1–6.",
        actions: [
          "Always Augment a good 1-mod Magic item first so your Rare starts with 2 good Magic mods + 1 Essence mod!",
          "Use Greater Essences on strong Act 5–6 gear, or sell popular ones on Ange."
        ],
        pitfall: "Never click Lesser/Normal/Greater Essences on White or Rare gear — they upgrade MAGIC → RARE ONLY!"
      },
      "early-maps": {
        verdict: "USE ON GOOD ILVL 75+ MAGIC BASES / SELL SURPLUS",
        cls: "verdict-craft",
        why: "Great for turning clean 2-mod Magic (Tier 4–5) drops into 3-mod Rare starter gear.",
        actions: [
          "Remember the 1-Crafted-Mod Cap (shared with Alloys and Jewel Liquid crafts).",
          "Sell extra stacks on Ange instead of blindly merging 3× Essences at the bench!"
        ],
        pitfall: "Always check the live Forgemaster's Bench preview before merging Essences!"
      },
      endgame: {
        verdict: "USE ON ILVL 82+ MAGIC BASES OR SELL",
        cls: "verdict-craft",
        why: "Greater Essences start clean Magic → Rare crafts; Perfect and Corrupted Essences swap mods on Rares.",
        actions: [
          "Pair Perfect or Corrupted Essences (Horror 60%, Breach, Bloodbound, Sanguar) with Crystallisation Omens."
        ],
        pitfall: "You cannot stack an Essence Crafted Mod with an Alloy Crafted Mod — they share 1 slot!"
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
        why: "Drops at Lv 37+ and upgrades any socketed Greater Rune straight into a Perfect Rune in place!",
        actions: [
          "Save it for a long-term endgame weapon or chest. Don't burn it on Act 5 leveling gear."
        ],
        pitfall: "Never buy loose Perfect Runes on Ange — socket a cheap Greater Rune + Masterwork Rune instead!"
      },
      "early-maps": {
        verdict: "SAVE FOR KEEPER GEAR (OR SELL ON ANGE)",
        cls: "verdict-craft",
        why: "Huge money-saver once you buy keeper gear, or fast profit if sold on Ange.",
        actions: [
          "Socket a cheap Greater Rune into keeper gear, then click Masterwork Rune onto it to make it Perfect!"
        ],
        pitfall: "Overwriting a Perfect Rune later deletes it unless you destroy the item with Orb of Extraction."
      },
      endgame: {
        verdict: "USE IN-PLACE ON KEEPER GEAR!",
        cls: "verdict-equip",
        why: "Cheapest way in Patch 1.0.1 to put Perfect Runes into endgame weapons and armour.",
        actions: [
          "Buy Greater Runes + Masterwork Runes instead of paying the Extraction markup on loose Perfect Runes."
        ],
        pitfall: "Make sure you plan to keep the item before upgrading its socketed runes."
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
        why: "Campaign death penalties are tiny. Amelioration shines at Level 90+ where 1 death wipes hours of XP!",
        actions: ["Stash it for endgame, or sell on Ange early if you need Exalts right now."],
        pitfall: "Don't leave it toggled ON (red border) during cheap campaign deaths."
      },
      "early-maps": {
        verdict: "HOLD FOR LV 90+ / PINNACLE BOSSES",
        cls: "verdict-craft",
        why: "In Lv 70–85 maps, XP comes back fast so you rarely need an Omen for minor deaths.",
        actions: ["Bank 2–3 in your stash for Level 90+ or 1-attempt Citadels."],
        pitfall: "1-Combat-Omen-Per-Map Trap: NEVER run Omen of Resurgence together with Amelioration!"
      },
      endgame: {
        verdict: "MUST-HAVE AT LV 90+ (TOGGLE RED BORDER ON!)",
        cls: "verdict-equip",
        why: "Blocks 75% of XP loss on death — key safety net when pushing Level 92–100 or tough T15–T16 maps!",
        actions: [
          "Keep 1 in your inventory (not stash) and right-click it for the glowing red active border.",
          "Turn OFF Resurgence and Refreshment so they cannot steal your map's 1-combat-Omen slot!"
        ],
        pitfall: "If Resurgence triggers on Low Life, Amelioration is BLOCKED for the rest of that map!"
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
        why: "Chase Omens (Whittling, Erasure, Annulment, Crystallisation, Light, Sanctification) are priced for rich endgame crafters.",
        actions: ["Sell on Ange in Act 4 to buy huge guaranteed gear upgrades."],
        pitfall: "Never leave a crafting Omen turned ON (red border) in your bag while clicking random orbs!"
      },
      "early-maps": {
        verdict: "SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "One lucky chase Omen drop from Ritual can fund several endgame gear slots right away.",
        actions: ["Check live prices via Ctrl + Click Ange (inspect Stock first!) and sell for Exalts or Divines."],
        pitfall: "Watch out for Stock: 1 trap ratios on rare Omens — verify prices on poe2scout.com!"
      },
      endgame: {
        verdict: "USE IN PLANNED RECIPES — OR SELL",
        cls: "verdict-craft",
        why: "The backbone of targeted T15+ crafting once you have a high-ilvl Fractured or Exceptional base.",
        actions: [
          "Whittling: check exact mod required level on poe2db.tw first.",
          "Sanctification: finish Quality, Catalysts, Sockets, Runes, and Anoint BEFORE clicking Divine!"
        ],
        pitfall: "Always confirm the glowing red border is ON in your inventory (not stash) before clicking your orb."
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
        why: "Ancient Bones (min lvl 40), Bloodvials (ilvl 65+ Bloodforged), and Breach Essence (+20% Max Q) are pure endgame drops.",
        actions: ["Stash safely and sell on Ange once unlocked to boost your whole build."],
        pitfall: "Bloodvials fail below ilvl 65 and cannot target already-Fractured items."
      },
      "early-maps": {
        verdict: "SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "Selling to T15+ crafters pays far more than using these on mid-tier ilvl 70 gear.",
        actions: ["Sell on Ange and buy finished upgrades on '/' The Market."],
        pitfall: "Varric's Reforging Bench is ONE-SHOT per unfractured Rare item!"
      },
      endgame: {
        verdict: "USE ON ILVL 81–82+ KEEPER BASES (OR SELL)",
        cls: "verdict-craft",
        why: "Unlocks top endgame mods: Bloodvial of Sevira extra Charm slots, Fractured +20% Max Q, and Lv 40+ unveils!",
        actions: [
          "One item can hold 1 Crafted Mod (Essence/Alloy) AND 1 Desecrated Mod (Abyssal Bone) at the same time!",
          "Use Omen of Light + Annulment to safely undo a bad Well of Souls unveil."
        ],
        pitfall: "Desecrated mods do NOT count toward Fracturing Orb's 4-ordinary-mod minimum."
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
        why: "Atziri's Temple double-corruption orbs are huge gambles (Architect's and Crystallised have a 50% DESTROY risk!).",
        actions: ["Sell on Ange for safe, guaranteed build upgrades."],
        pitfall: "Architect's Orb has a 50% chance to delete your Corrupted item for good!"
      },
      "early-maps": {
        verdict: "ALWAYS SELL ON ANGE!",
        cls: "verdict-hold-sell",
        why: "You cannot afford to destroy equipped gear in early maps. Rich min-maxers pay top prices for these.",
        actions: ["Sell all Architect's Orbs, Cultivation Orbs, Vaal Siphoners, and Crystallised Corruptions on Ange."],
        pitfall: "Never gamble your only good Ring, Amulet, or Unique with Siphoner or Cultivation!"
      },
      endgame: {
        verdict: "SELL — OR MIN-MAX SPARE DUPLICATES ONLY",
        cls: "verdict-craft",
        why: "Only click these once your build is done and you chase Lv 21/23% gems or 110%-max rings.",
        actions: [
          "Crystallised Corruption: start from a 23% Q corrupted gem to block the Quality roll and raise +1 Level odds!",
          "Only click Architect's Orb on Corrupted items you can afford to lose."
        ],
        pitfall: "Never click Architect's Orb on an irreplaceable item without checking outcome bounds!"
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
        why: "You hit a lottery jackpot worth ~540–630+ Divines (Lock) or ~3,000–3,400+ Divines (Mirror)!",
        actions: [
          "Move it to a safe Stash Tab away from your everyday orbs right away.",
          "Check live prices on Ange AND poe2scout.com before any trade. Ignore random whisper lowballs!"
        ],
        pitfall: "Right-clicking a Lock or Mirror on leveling gear by mistake is a heartbreaking loss!"
      },
      "early-maps": {
        verdict: "STOP! SELL ON ANGE — FUND EVERYTHING!",
        cls: "verdict-hold-sell",
        why: "Worth hundreds to thousands of Divines — enough to fund several full endgame builds all league.",
        actions: [
          "Check live price spread and Stock carefully on Ange + poe2scout.com.",
          "Sell safely through Ange's Currency Exchange (auto-trade, zero scam risk!)."
        ],
        pitfall: "Avoid direct-trade 'swap' scams! Ange's Exchange is 100% automated and safe."
      },
      endgame: {
        verdict: "SELL FOR HUNDREDS/THOUSANDS OF DIVINES — OR MIRROR SERVICE",
        cls: "verdict-hold-sell",
        why: "Only spend a Lock on mirror-tier crafts, or spend a Mirror to copy a server-best item.",
        actions: [
          "Lock tip: ANY edit to the item (even 1 Whetstone!) clears Hinekora's preview.",
          "Mirror tip: Mirrors drop whole only — check every zero on the ratio before clicking!"
        ],
        pitfall: "Double-check every single zero on the Exchange screen before placing your order!"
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
    farm: "<strong>Disenchant</strong> Magic (Blue) gear at Una, Zarka, Servi, or Rog (Act 4) → <strong>1</strong> shard."
  },
  {
    shard: ct("regal-shard", "Regal Shard"),
    ratio: "10 → 1",
    result: ct("regal-orb", "Regal Orb"),
    farm: "<strong>Disenchant</strong> Rare (Yellow) gear → <strong>1</strong> shard (3–5 mods) or <strong>2</strong> shards (6+ mods)."
  },
  {
    shard: ct("chance-shard", "Chance Shard"),
    ratio: "10 → 1",
    result: ct("orb-of-chance", "Orb of Chance"),
    farm: "<strong>Disenchant</strong> junk Uniques → <strong>1</strong> shard (<strong>2</strong> on multi-mod Uniques). <em>Never Salvage Uniques!</em>"
  },
  {
    shard: ct("artificers-shard", "Artificer's Shard"),
    ratio: "10 → 1",
    result: ct("artificers-orb", "Artificer's Orb"),
    farm: `${ct("salvage-bench", "Salvage Bench")} (Act 1 Renly) on socketed gear (even <strong>Corrupted</strong>) → <strong>1</strong> shard per socket.`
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
    watchout: `<strong>Perfect Runes</strong> never 3-to-1 — upgrade a socketed Greater Rune in place with a ${ct("masterwork-rune", "Masterwork Rune")}!`
  },
  {
    input: `<strong>3× identical ${ct("liquid-emotions-ladder", "Liquid Emotions")}</strong> (10-step ladder)`,
    allowed: "yes",
    badge: "YES · UPGRADE",
    result: "Steps up +1 Tier (<code>Diluted Ire → Concentrated Isolation</code>)",
    watchout: "Cost triples each step (<strong>19,683</strong> Ire = 1 Isolation) — trade on Ange for jumps &gt;2 tiers!"
  },
  {
    input: "<strong>3× same-tier uncorrupted Waystones</strong>",
    allowed: "yes",
    badge: "YES · UPGRADE",
    result: "<code>1× Waystone</code> of <strong>+1 Tier</strong>",
    watchout: "Corrupted Waystones are blocked. Great with Doryani's Gold Waystone shop!"
  },
  {
    input: `<strong>3× identical Standard ${ct("standard-catalysts", "Catalysts")} or ${ct("soul-cores", "Soul Cores")}</strong>`,
    allowed: "yes",
    badge: "YES · REROLL",
    result: "<code>1× random</code> Catalyst or Soul Core",
    watchout: "Check Ange first! Check live bench preview before merging Refined Catalysts."
  },
  {
    input: `<strong>3× identical ${ct("upgrade-essences", "Essences")}</strong>`,
    allowed: "warn",
    badge: "REROLL · CHECK PREVIEW",
    result: "Random reroll (always check live bench preview!)",
    watchout: "<strong>Check live preview first!</strong> Selling unwanted Essences on Ange is usually better."
  },
  {
    input: "<strong>3× identical uncorrupted Gear / Uniques / Jewels / Flasks / Charms</strong>",
    allowed: "yes",
    badge: "YES · FRESH ROLL",
    result: "<code>1× fresh copy</code> (3 identical Uniques = free reroll!)",
    watchout: "<strong>CRITICAL:</strong> Output gear keeps the <strong>LOWEST ilvl</strong> of the 3 inputs! Corrupted items fail."
  },
  {
    input: `<strong>Core Tiered Orbs</strong> (${ct("orb-of-transmutation", "Transmute/Aug/Regal/Exalt/Chaos")})`,
    allowed: "no",
    badge: "NO 3-TO-1!",
    result: "<strong>Cannot 3-to-1 upgrade to Greater / Perfect</strong>",
    watchout: "Drop natively in maps or trade via Ange's Exchange."
  },
  {
    input: `<strong>${ct("lesser-jewellers-orb", "Jeweller's Orbs")}</strong> (Lesser / Greater / Perfect)`,
    allowed: "no",
    badge: "NO 3-TO-1!",
    result: "<strong>Cannot 3-to-1 upgrade!</strong>",
    watchout: "#1 beginner trap! Drop natively (Lv 25 / 45 / 65+) or buy on Ange."
  },
  {
    input: `<strong>300× Breach Splinters</strong> → ${ct("breachstone-loop", "Revelatory Wombgift")}`,
    allowed: "yes",
    badge: "DIRECT 300-STACK",
    result: `Grow in ${ct("genesis-tree", "Genesis Tree")} (+ Hiveblood) → <strong>1× Breachstone</strong>`,
    watchout: "Run on <strong>Atlas Breach Domains</strong> → <em>Xesht</em>. Split 1 &amp; re-merge if a 300-stack stalls."
  },
  {
    input: `<strong>300× ${ct("simulacrum-loop", "Simulacrum Splinters")}</strong>`,
    allowed: "yes",
    badge: "DIRECT 300-STACK",
    result: "<strong>1× Simulacrum</strong> (on 100% Delirious Atlas Map)",
    watchout: "7-wave fight (<em>Kosis &amp; Omniphobia</em>); splinters drop mid-run."
  }
];

window.TIERED_ORBS_MATRIX = [
  { orb: ct("orb-of-transmutation", "Orb of Transmutation"), stack: "40", std: "Lvl 1+", greater: "44", perfect: "70", effect: "Normal (White) → Magic (Blue) with 1 random mod" },
  { orb: ct("orb-of-augmentation", "Orb of Augmentation"), stack: "30", std: "Lvl 1+", greater: "44", perfect: "70", effect: "Adds 2nd random mod to a 1-mod Magic item" },
  { orb: ct("regal-orb", "Regal Orb"), stack: "20", std: "Lvl 1+", greater: "35", perfect: "50", effect: "Magic → Rare (keeps existing mods + adds 1)" },
  { orb: ct("exalted-orb", "Exalted Orb"), stack: "20", std: "Lvl 1+", greater: "35", perfect: "50", effect: "Adds 1 random mod to Rare (max 6 gear / 4 Jewel)" },
  { orb: ct("chaos-orb", "Chaos Orb"), stack: "20", std: "Lvl 1+", greater: "35", perfect: "50", effect: "<strong>Removes 1 random non-fractured mod + adds 1 mod</strong>" },
  { orb: ct("orb-of-alchemy", "Orb of Alchemy"), stack: "20", std: "Lvl 1+", greater: "None", perfect: "None", effect: "Normal <strong>OR Magic</strong> → 4-mod Rare (<strong>WIPES Magic mods!</strong>)" }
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
    name: ct("scroll-of-wisdom", "Scroll of Wisdom"),
    stack: "40",
    targets: "Unid Magic / Rare / Unique",
    effect: "Reveals 1 item. In town, <strong>Ctrl + Click</strong> The Hooded One or Doryani for FREE mass-ID!",
    status: "Active 1.0.1"
  },
  {
    group: "core",
    tier: "Tier 1–4",
    tierClass: "tier-pill-2",
    name: `${ct("orb-of-transmutation", "Orb of Transmutation")} &amp; ${ct("orb-of-augmentation", "Orb of Augmentation")}`,
    stack: "40 / 30",
    targets: "Normal / 1-Mod Magic",
    effect: "White → 1-mod Magic &amp; 1-mod → 2-mod Magic. <strong>Greater Min 44 · Perfect Min 70</strong>. No 3-to-1.",
    status: "Tiered Orbs"
  },
  {
    group: "core",
    tier: "Tier 1–4",
    tierClass: "tier-pill-2",
    name: ct("regal-orb", "Regal Orb"),
    stack: "20",
    targets: "Magic Gear / Jewels / Waystones",
    effect: "Magic → Rare keeping mods + adding 1. <strong>Greater Min 35 · Perfect Min 50</strong>. (NOT Flasks/Charms!)",
    status: "Tiered Orbs"
  },
  {
    group: "core",
    tier: "Tier 2",
    tierClass: "tier-pill-2",
    name: ct("orb-of-alchemy", "Orb of Alchemy"),
    stack: "20",
    targets: "Normal OR Magic",
    effect: "Normal or Magic → 4-mod Rare (<strong>wipes current Magic mods!</strong>). <strong>NO Greater or Perfect variants!</strong>",
    status: "Active 1.0.1"
  },
  {
    group: "core",
    tier: "Tier 3–5",
    tierClass: "tier-pill-3",
    name: `${ct("exalted-orb", "Exalted Orb")} (Std / Greater / Perfect)`,
    stack: "20",
    targets: "Rare w/ Open Mod Slot",
    effect: "Adds 1 random mod. <strong>Standard Exalt = '$1 Bill'!</strong> Greater (35) &amp; Perfect (50, ~2+ Div) block low tiers.",
    status: "Trade Backbone"
  },
  {
    group: "core",
    tier: "Tier 4–5",
    tierClass: "tier-pill-4",
    name: `${ct("chaos-orb", "Chaos Orb")} (Std / Greater / Perfect)`,
    stack: "20",
    targets: "Rare (≥1 Non-Fractured Mod)",
    effect: "<strong>Removes 1 random non-fractured mod + adds 1</strong> (never wipes gear!). Greater (35) / Perfect (50). ~14–25 ≈ 1 Div.",
    status: "Surgical Reroll"
  },
  {
    group: "core",
    tier: "Tier 4",
    tierClass: "tier-pill-4",
    name: ct("orb-of-annulment", "Orb of Annulment"),
    stack: "20",
    targets: "Magic or Rare (≥1 Non-Fractured)",
    effect: "Removes 1 random non-fractured mod (keeps rarity — can leave 0-mod Rare/Magic!). Pairs w/ Sinistral/Dextral &amp; Light.",
    status: "Active 1.0.1"
  },
  {
    group: "core",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("divine-orb", "Divine Orb"),
    stack: "10",
    targets: "Magic, Rare, or Unique",
    effect: "<strong>PoE2's '$100 Bill'</strong> (~300–420 Ex Week 3). Rerolls Explicit numbers inside current tiers (Implicits need Omen of Blessed).",
    status: "Macro Anchor"
  },
  {
    group: "core",
    tier: "Tier 2",
    tierClass: "tier-pill-2",
    name: ct("orb-of-chance", "Orb of Chance"),
    stack: "10",
    targets: "Normal (White) World-Drop Base",
    effect: "Gambles White → world-drop Unique of exact base (keeps Exceptional Q/sockets!) OR destroys item. No Boss Uniques!",
    status: "Active 1.0.1"
  },
  {
    group: "core",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("fracturing-orb", "Fracturing Orb"),
    stack: "20",
    targets: "Rare w/ ≥4 Ordinary Mods",
    effect: "Locks 1 random ordinary mod in gold (~3.5–5+ Div). <strong>Desecrated mods do NOT count toward the 4-mod min!</strong>",
    status: "Active 1.0.1"
  },
  {
    group: "core",
    tier: "Tier 1–2",
    tierClass: "tier-pill-1",
    name: `5 Standard Quality Orbs (${ct("blacksmiths-whetstone", "Whetstone")} · ${ct("armourers-scrap", "Scrap")} · ${ct("arcanists-etcher", "Etcher")} · ${ct("glassblowers-bauble", "Bauble")} · ${ct("gemcutters-prism", "GCP")})`,
    stack: "20",
    targets: "Gear / Flasks / Skill Gems",
    effect: "1% more local Phys (Martial) or Defences (Armour/<strong>Focus</strong>); Etcher = skill (no Spirit); Bauble = Flasks only; <strong>GCP = +5%</strong>.",
    status: "Active 1.0.1"
  },
  {
    group: "core",
    tier: "Tier 6",
    tierClass: "tier-pill-6",
    name: `${ct("hinekoras-lock", "Hinekora's Lock")} &amp; ${ct("mirror-of-kalandra", "Mirror of Kalandra")}`,
    stack: "10",
    targets: "Unlocked Gear / Jewels / Gems",
    effect: "<strong>Lock (Lv 46):</strong> Previews next orb (~540–630+ Div). <strong>Mirror (Lv 35):</strong> Clones unlocked non-Unique (~3,000–3,400+ Div; drops whole).",
    status: "Mythic Jackpot"
  },

  /* --- Vaal & Corruption --- */
  {
    group: "vaal",
    tier: "Tier 2",
    tierClass: "tier-pill-2",
    name: ct("vaal-orb", "Vaal Orb"),
    stack: "20",
    targets: "Gear, Uniques, Gems, Waystones, Jewels, Flasks/Charms",
    effect: "Locks Corrupted (+1 Socket; 0–23% Q — <strong>ONLY Charm Q orb</strong>; 0.78×–1.22× Uniques; ±1 Gem Lvl — still levelable; T15→T16).",
    status: "Active 1.0.1"
  },
  {
    group: "vaal",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: `4 Vaal Infusers (${ct("vaal-blacksmiths-infuser", "Blacksmith's")} · ${ct("vaal-armourers-infuser", "Armourer's")} · ${ct("vaal-arcanists-infuser", "Arcanist's")} · ${ct("vaal-catalysing-infuser", "Catalysing")})`,
    stack: "10",
    targets: "Already-Maxed Gear & Jewellery",
    effect: "Pushes maxed gear <strong>+10% over max</strong> (20%→30%; Serle's Grit 40%→50%) with rising non-bricking Corruption odds. No Flask/Gem Infuser.",
    status: "Atziri's Temple"
  },
  {
    group: "vaal",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("crystallised-corruption", "Crystallised Corruption"),
    stack: "10",
    targets: "Already-Corrupted Skill Gem",
    effect: "Double-corrupts Corrupted Skill Gem (50% destroy vs. Twice-Corrupted skipping old buckets) — top path to <strong>Lv 21 / 23% Q</strong>!",
    status: "Atziri's Temple"
  },
  {
    group: "vaal",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("architects-orb", "Architect's Orb"),
    stack: "10",
    targets: "Already-Corrupted Gear or Jewels",
    effect: "Double-corrupts Corrupted Gear or Jewels: 50% deletes item vs. survives as <strong>Twice-Corrupted</strong>. Beginners should sell!",
    status: "Atziri's Temple"
  },
  {
    group: "vaal",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("vaal-cultivation-orb", "Vaal Cultivation Orb"),
    stack: "10",
    targets: "Corrupted Vaal Uniques / Any Unique",
    effect: "Swaps up to 2 mods on Corrupted Vaal Uniques for <em>Cultivated</em> mods, OR turns other Uniques into random Corrupted Uniques.",
    status: "Atziri's Temple"
  },
  {
    group: "vaal",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("vaal-siphoner", "Vaal Siphoner"),
    stack: "10",
    targets: "Corrupted Rare Rings & Amulets",
    effect: "Adds <em>'Bathing in Blood'</em> kill goal → drops 1 random mod tier while boosting other mods up to <strong>110% of max</strong>!",
    status: "Atziri's Temple"
  },

  /* --- Jeweller & Sockets --- */
  {
    group: "sockets",
    tier: "Tier 1 / 4 / 5",
    tierClass: "tier-pill-4",
    name: `${ct("lesser-jewellers-orb", "Lesser")} · ${ct("greater-jewellers-orb", "Greater")} · ${ct("perfect-jewellers-orb", "Perfect Jeweller's Orb")}`,
    stack: "20",
    targets: "Uncorrupted Skill Gems & Item-Granted Skills",
    effect: "Sets Support Sockets to <strong>3 / 4 / 5</strong> (Drop Lv 25 / 45 / 65). <strong>Skips 2 → 5 directly!</strong> Stays on leveling. <strong>NO 3-to-1!</strong>",
    status: "Active 1.0.1"
  },
  {
    group: "sockets",
    tier: "Tier 1",
    tierClass: "tier-pill-1",
    name: ct("artificers-orb", "Artificer's Orb"),
    stack: "20",
    targets: "Martial Wpns, Wands, Staves, Armour (incl. Focuses)",
    effect: "Adds 1 Augment Socket (max 2 on 2H/Body; 1 on 1H/Wand/non-Body). 10 Artificer's Shards = 1 Orb.",
    status: "Active 1.0.1"
  },
  {
    group: "sockets",
    tier: "Tier 2",
    tierClass: "tier-pill-2",
    name: ct("orb-of-extraction", "Orb of Extraction"),
    stack: "10",
    targets: "Gear w/ Non–Socket-Bound Augments",
    effect: "<strong>Destroys the gear</strong> to recover normal Runes, Soul Cores, or Idols. Cannot recover Aldur's Legacy Socket-Bound runes!",
    status: "Active 1.0.1"
  },
  {
    group: "sockets",
    tier: "Tier 1",
    tierClass: "tier-pill-1",
    name: ct("four-live-shards", "4 Live Shards (Transmute · Regal · Chance · Artificer's)"),
    stack: "10",
    targets: "Auto-Combines 10 → 1 Orb",
    effect: "ONLY 4 currency Shards exist in live PoE2! Disenchant Magic/Rare/Unique (Una/Zarka/Servi/Rog) or Salvage socketed gear.",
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
    effect: "Upgrades Magic → Rare w/ 1 set Crafted Mod (always Augment to 2 Magic mods first!). Shares <strong>1-Crafted-Mod cap</strong>.",
    status: "Magic → Rare"
  },
  {
    group: "essences-alloys",
    tier: "Tier 4–5",
    tierClass: "tier-pill-5",
    name: `${ct("perfect-essences", "Perfect Essences")} &amp; 5 Classic Corrupted (${ct("essence-of-hysteria", "Hysteria")} · ${ct("essence-of-horror", "Horror 60%")} · ${ct("essence-of-delirium", "Delirium")} · ${ct("essence-of-insanity", "Insanity")} · ${ct("essence-of-the-abyss", "Abyss")})`,
    stack: "20",
    targets: "RARE (Yellow) Items ONLY",
    effect: "Swaps 1 random Rare mod for an elite Crafted Mod. <strong>Horror = 60%</strong> Augment effect. Pair w/ Crystallisation Omens.",
    status: "Active 1.0.1"
  },
  {
    group: "essences-alloys",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("essence-of-the-breach", "Essence of the Breach"),
    stack: "20",
    targets: "Rare Rings & Amulets ONLY",
    effect: "Adds <strong>Fractured +20% to Maximum Quality</strong>, pushing standard rings/amulets to 40% &amp; Breach Rings to 60%+.",
    status: "Fractured"
  },
  {
    group: "essences-alloys",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: `${ct("bloodbound-essence", "Bloodbound Essence")} &amp; ${ct("essence-of-the-sanguar", "Essence of the Sanguar")}`,
    stack: "20",
    targets: "Rare Martial / Caster Weapons",
    effect: "<strong>Conquerors 1.0.1:</strong> Bloodbound (Martial Crits → Corrupted Blood); Sanguar (Empowered Spells on Wands/Staves → Corrupted Blood).",
    status: "Conquerors 1.0.1"
  },
  {
    group: "essences-alloys",
    tier: "Tier 4–5",
    tierClass: "tier-pill-4",
    name: ct("alloys-overview", "13 Alloys (Runic / Aldur Alloys)"),
    stack: "20",
    targets: "RARE (Yellow) Items ONLY",
    effect: "Kalguuran Rare mod-swappers (<em>Runic → Celestial → Runefather's</em>). Drop from Remnants &amp; Expedition Tablets. Share 1-Crafted-Mod cap.",
    status: "Active 1.0.1"
  },

  /* --- Catalysts & Liquid Emotions --- */
  {
    group: "catalysts-emotions",
    tier: "Tier 2–4",
    tierClass: "tier-pill-4",
    name: `${ct("standard-catalysts", "13 Standard Catalysts")} &amp; ${ct("refined-catalysts", "13 Refined Catalysts")}`,
    stack: "20",
    targets: "Rings/Amulets (Std) · Jewels/Time-Lost (Refined)",
    effect: `Tag Quality (incl. ${ct("necrotic-catalyst", "Necrotic")} Minions). <strong>NEVER Belts!</strong> Farmed <strong>only at Genesis Tree</strong>. Salvaging Catalyzed jewellery refunds Catalysts.`,
    status: "Genesis Tree"
  },
  {
    group: "catalysts-emotions",
    tier: "Tier 1–4",
    tierClass: "tier-pill-2",
    name: ct("liquid-emotions-ladder", "10 Standard Liquid Emotions (Ire → Isolation)"),
    stack: "20",
    targets: "Amulet Instilling (3) &amp; Rare Basic Jewels (1)",
    effect: "10-step 3-to-1 ladder (19,683 Ire = 1 Isolation). Delirium maps use Precursor Tablets; Jewel craft shares 1-Crafted-Mod cap.",
    status: "Active 1.0.1"
  },
  {
    group: "catalysts-emotions",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: `${ct("potent-liquid-emotions", "3 Boss-Drop Potent Liquids")} (Melancholy · Ferocity · ${ct("potent-liquid-contempt", "Contempt")})`,
    stack: "20",
    targets: "Hidden Amulet Anoints &amp; Basic Jewels (50% Delirious!)",
    effect: `Boss drops (NOT 3× Isolation!). Jewel craft needs <strong>50% Delirious area</strong> (Contempt = +1 Mod Limit). Unlocks ${ct("paragon-anoint", "Paragon &amp; Zarokh's Gift")}.`,
    status: "Delirium Boss"
  },
  {
    group: "catalysts-emotions",
    tier: "Tier 4–5",
    tierClass: "tier-pill-5",
    name: ct("ancient-liquid-emotions", "13 Ancient Liquid Emotions"),
    stack: "20",
    targets: "Rare Time-Lost Jewels ONLY",
    effect: "Atlas-unlocked variants for Rare Time-Lost Jewels only (e.g., Melancholy grows radius; Contempt adds fractured extra mod slot). No Amulets!",
    status: "Time-Lost"
  },

  /* --- Omens (Active) --- */
  {
    group: "omens",
    tier: "Tier 4–5",
    tierClass: "tier-pill-5",
    name: `Active Crafting Omens (${ct("omen-of-whittling", "Whittling")} · ${ct("omen-sinistral-dextral-erasure", "Erasure")} · ${ct("omen-sinistral-dextral-annulment", "Annulment")} · ${ct("omen-sinistral-dextral-exaltation", "Exaltation")} · ${ct("omen-catalysing-exaltation", "Catalysing")} · ${ct("omen-crystallisation", "Crystallisation")} · ${ct("omen-of-light", "Light")} · ${ct("omen-of-the-blessed", "Blessed")} · ${ct("omen-of-sanctification", "Sanctification")})`,
    stack: "1",
    targets: "Active in Inventory (Red Border)",
    effect: "<strong>Sinistral = Prefix · Dextral = Suffix.</strong> Includes Greater Exaltation, Coronation, Alchemy, Chance, Ancients, Abyssal Necromancy/Echoes/Putrefaction, and Lich Omens.",
    status: "Active 1.0.1"
  },
  {
    group: "omens",
    tier: "Tier 4",
    tierClass: "tier-pill-4",
    name: `Active Survival &amp; Utility Omens (${ct("omen-of-amelioration", "Amelioration")} · ${ct("omen-of-resurgence", "Resurgence / Refreshment")} · ${ct("omen-of-gambling", "Gambling")} · ${ct("omen-of-bartering", "Bartering")})`,
    stack: "1",
    targets: "Active in Inventory (Red Border)",
    effect: "Amelioration (-75% death XP), Resurgence/Refreshment (Low-Life refill), Gambling (50% free), Bartering (Gold spike). <strong>MAX 1 COMBAT OMEN PER MAP!</strong>",
    status: "1/Zone Cap!"
  },
  {
    group: "omens",
    tier: "Tier 4–5",
    tierClass: "tier-pill-4",
    name: ct("expedition-sagas", "5 Expedition Sagas (Aldur's · Medved's · Vorana's · Uhtred's · Olroth's)"),
    stack: "1",
    targets: "Ocean Atlas Logbooks / Grand Expeditions",
    effect: "Omen-class Logbook modifiers guaranteeing Medved, Vorana, Uhtred, or <strong>Olroth, Origin of the Fall</strong> (or extra mods via Aldur's Saga)!",
    status: "Ocean Atlas"
  },

  /* --- Abyssal Bones --- */
  {
    group: "bones",
    tier: "Tier 1 / 4 / 5",
    tierClass: "tier-pill-4",
    name: `${ct("abyssal-bones", "Gnawed / Preserved")} &amp; ${ct("ancient-bones", "Ancient Bones")} (Jawbone · Rib · Collarbone)`,
    stack: "20",
    targets: "Rare Weapons/Quivers · Armour · Jewellery",
    effect: `<strong>Gnawed</strong> (≤64) · <strong>Preserved</strong> (uncapped) · <strong>Ancient</strong> (min 40). Unveil at Act 2 ${ct("well-of-souls", "Well of Souls")}. Separate <strong>1-Desecrated slot</strong>; skipped by Fracture's 4-mod min.`,
    status: "Active 1.0.1"
  },
  {
    group: "bones",
    tier: "Tier 4",
    tierClass: "tier-pill-4",
    name: ct("preserved-vertebrae", "Preserved Cranium &amp; Preserved Vertebrae"),
    stack: "20",
    targets: "Rare Jewels (Cranium) · Waystones (Vertebrae)",
    effect: "Preserved tier only. Cranium desecrates Rare Jewels; Vertebrae adds high-reward Abyssal mods to endgame Waystones.",
    status: "Active 1.0.1"
  },

  /* --- Runes & Verisium --- */
  {
    group: "runes-verisium",
    tier: "Tier 1–4",
    tierClass: "tier-pill-2",
    name: `${ct("runes-tiers", "Runes (Lesser → Greater)")} + ${ct("masterwork-rune", "Masterwork Rune")}`,
    stack: "20",
    targets: "Equipment Augment Sockets",
    effect: "3-to-1 Lesser → Normal → Greater at Forgemaster's Bench. Upgrade socketed Greater → <strong>Perfect</strong> in place with a <strong>Masterwork Rune</strong>!",
    status: "Money-Saver"
  },
  {
    group: "runes-verisium",
    tier: "Tier 2–4",
    tierClass: "tier-pill-4",
    name: `${ct("soul-cores", "Trial of Chaos Soul Cores")} &amp; ${ct("azmeri-idols", "Azmeri Idols")}`,
    stack: "10",
    targets: "Equipment Augment Sockets",
    effect: "Soul Cores (often Limited to 1; 3-to-1 rerollable). Azmeri Idols (<strong>Bonded:</strong> mods need Shaman, Huntress, or Fox Idol).",
    status: "Active 1.0.1"
  },
  {
    group: "runes-verisium",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("aldurs-legacy", "Aldur's Legacy (Socket-Bound Legacy Runes)"),
    stack: "10",
    targets: "Uncorrupted Kalguuran/Ezomyte Unique w/ Socket",
    effect: "Destroys Unique → permanent <strong>Socket-Bound</strong> Legacy Rune (e.g., <em>Legacy of Serle's Grit</em> = 40% Q 1H Maces). Extraction CANNOT recover it!",
    status: "Socket-Bound!"
  },
  {
    group: "runes-verisium",
    tier: "Tier 2–4",
    tierClass: "tier-pill-4",
    name: ct("verisium-runeforging", "Verisium &amp; Exceptional Verisium"),
    stack: "20",
    targets: "Verisium Anvil Runeforging (Farrow Act 2)",
    effect: "Adds Runic Ward or upgrades ≤Lv 55 Uniques onto endgame bases. <strong>WIPES Quality &amp; Catalysts — Runeforge FIRST!</strong>",
    status: "Verisium Anvil"
  },

  /* --- Conquerors 1.0.1 --- */
  {
    group: "conquerors",
    tier: "Tier 2–5",
    tierClass: "tier-pill-4",
    name: ct("forgemarks-matrix", "9 Conquerors Forgemarks (Iron · Hide · Gold)"),
    stack: "20",
    targets: "Unfractured Rare @ Varric's Reforging Bench",
    effect: "One-shot swap of 1 bad mod → locked <strong>Fractured</strong> mod! Normal ≤64 · Greater Min 35 · Perfect Min 50.",
    status: "Conquerors 1.0.1"
  },
  {
    group: "conquerors",
    tier: "Tier 4",
    tierClass: "tier-pill-4",
    name: ct("sanguar-upgraders", "Sanguar Resin · Sanguar Thread · Sanguar Oil"),
    stack: "20",
    targets: "≤ ilvl 35 Gear @ Varric's Reforging Bench",
    effect: "Upgrades 1 chosen GOOD mod by <strong>+1 Tier</strong> (Resin = Wpn/Quiv, Thread = Armour/Belt, Oil = Jewellery).",
    status: "Conquerors 1.0.1"
  },
  {
    group: "conquerors",
    tier: "Tier 5",
    tierClass: "tier-pill-5",
    name: ct("bloodvials-conquerors", "4 Bloodvials (Eldra · Komaki · Rithva · Sevira)"),
    stack: "10",
    targets: "ilvl 65+ Unfractured Rare Suffix ONLY",
    effect: "Warlord drops swapping 1 Suffix → locked <strong>Bloodforged</strong> mod (Min 65) at Varric's Bench (Eldra=Arm, Komaki=Wpn, Rithva=Jewel, Sevira=Amu/Belt).",
    status: "Conquerors 1.0.1"
  },
  {
    group: "conquerors",
    tier: "League",
    tierClass: "tier-pill-2",
    name: ct("treasury-army-supplies", "Treasury Keys &amp; Army Supplies"),
    stack: "—",
    targets: "Stronghold &amp; Castle Treasuries",
    effect: "Army Supplies build ~23 Stronghold structures &amp; launch missions; Treasury Keys open Castle Vaults for Gold, Perfect Forgemarks &amp; Bloodvials.",
    status: "Conquerors 1.0.1"
  },

  /* --- Boss & Pinnacle Keys --- */
  {
    group: "boss-keys",
    tier: "Boss Keys",
    tierClass: "tier-pill-4",
    name: `${ct("breachstone-loop", "Breachstone")} · ${ct("simulacrum-loop", "Simulacrum")} · ${ct("audience-with-the-king", "Audience with the King")} · Logbooks+Sagas`,
    stack: "1 / 300",
    targets: "Xesht · Kosis/Omniphobia · King in the Mists · Olroth",
    effect: "300 Breach Splinters → Genesis Tree → Breachstone; 300 Simulacrum → 100% Delirious Map; Caer Tarth → Audience (keep in bag!); Logbooks → Olroth.",
    status: "Active 1.0.1"
  },
  {
    group: "boss-keys",
    tier: "Pinnacle",
    tierClass: "tier-pill-5",
    name: ct("crisis-calamity-fragments", "3 Crisis · 3 Calamity · Kulemak's Invitation · 3 Fates · Reliquary Keys"),
    stack: "1",
    targets: "Arbiter / Uber Arbiter / Kulemak / Trialmaster / Vault",
    effect: "3 Crisis Fragments (1-attempt Citadels → Arbiter); 3 Calamity (Uber Arbiter); Kulemak's Invitation (Well of Souls); 3 Fates (Trialmaster); Reliquary Keys.",
    status: "Active 1.0.1"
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
    note: "<strong>3-to-1 recycler &amp; tier upgrader</strong> (output gear keeps <strong>lowest ilvl</strong>!)."
  },
  {
    station: ct("varrics-reforging-bench", "Varric's Reforging Bench"),
    where: "<strong>Act 1</strong> (<em>Forged in Blood</em> quest — Conquerors)",
    currencies: "9 Forgemarks, 3 Sanguar (Resin/Thread/Oil), 4 Bloodvials",
    note: "<strong>One-shot Fractured / +1 Tier / Bloodforged station</strong> (unfractured Rares only)."
  },
  {
    station: ct("well-of-souls", "Well of Souls"),
    where: "<strong>Act 2</strong> (Abyssal Hub)",
    currencies: "Abyssal Bones (Desecration unveil) &amp; Kulemak's Invitation",
    note: "Pick <strong>1 of 3</strong> hidden Lich mods (or jump in to fight <em>Vessel of Kulemak</em>)."
  },
  {
    station: "<strong>The Withered Willow / Decanter of Madness</strong>",
    where: "Endgame / Hideout Instilling UI",
    currencies: "Liquid Emotions (3-emotion Amulet Instilling)",
    note: "Adds a <strong>Notable Passive Skill</strong> onto an Amulet (incl. hidden <em>Paragon</em> &amp; <em>Zarokh's Gift</em>)."
  },
  {
    station: ct("genesis-tree", "Genesis Tree"),
    where: "<strong>Monastery of the Keepers</strong> (Atlas Breach Hub)",
    currencies: "Hiveblood &amp; Wombgifts (<em>Revelatory / Lavish</em>)",
    note: "<strong>Only Catalyst farm</strong> (all 13×2 Standard &amp; Refined) + grows <strong>Breachstones</strong>."
  },
  {
    station: "<strong>Verisium Anvil</strong>",
    where: "Unlocked via <strong>Farrow's Act 2 quest</strong> (Hideout)",
    currencies: `${ct("verisium-runeforging", "Verisium &amp; Exceptional Verisium")}`,
    note: "Adds <strong>Runic Ward</strong> or upgrades ≤Lv 55 Uniques (<strong>wipes Quality — do FIRST!</strong>)."
  }
];

window.ALLOYS_13_DATA = [
  { num: 1, name: "Runic Alloy", band: "Early (~Lv 13+)", theme: "Runic Ward jewellery scaling (+max Ward / Regen)" },
  { num: 2, name: "Adaptive Alloy", band: "Early-Mid (~Lv 23+)", theme: "Missing-Ward Fire/Atk Speed; Sceptre Puppet Master" },
  { num: 3, name: "Protective Alloy", band: "Mid", theme: "Defensive & survivability guaranteed modifiers" },
  { num: 4, name: "Expansive Alloy", band: "Mid", theme: "Area / scaling / utility modifiers" },
  { num: 5, name: "Swift Alloy", band: "Mid-Late", theme: "Speed, movement & flask generation modifiers" },
  { num: 6, name: "Cyclonic Alloy", band: "Late", theme: "High-tier combat / elemental / mobility scaling" },
  { num: 7, name: "Prismatic Alloy", band: "Late", theme: "Elemental & multi-stat scaling modifiers" },
  { num: 8, name: "Mystic Alloy", band: "Endgame", theme: "High-end caster & magical utility modifiers" },
  { num: 9, name: "Sovereign Alloy", band: "Endgame", theme: "High-tier sovereign combat / equipment modifiers" },
  { num: 10, name: "Celestial Alloy", band: "Endgame (~Lv 65+)", theme: "+1 All Spell Skills + Mana; Martial Crit Chance" },
  { num: 11, name: "Transcendent Alloy", band: "Endgame", theme: "Top-tier endgame archetype modifiers" },
  { num: 12, name: "The Runebinder's Alloy", band: "Mythic", theme: "Caster/Druid Nature's Archon & Plants Overgrowing" },
  { num: 13, name: "The Runefather's Alloy", band: "Mythic", theme: "Mace Glory retention, Quarterstaff extra hits, Spear range" }
];

window.CATALYSTS_13_DATA = [
  { num: 1, std: "Flesh Catalyst", ref: "Refined Flesh", tag: "Life", patch: "Genesis Tree" },
  { num: 2, std: "Neural Catalyst", ref: "Refined Neural", tag: "Mana", patch: "Genesis Tree" },
  { num: 3, std: "Carapace Catalyst", ref: "Refined Carapace", tag: "Defences", patch: "Genesis Tree" },
  { num: 4, std: "Uul-Netol's Catalyst", ref: "Refined Uul-Netol's", tag: "Physical", patch: "Genesis Tree" },
  { num: 5, std: "Xoph's Catalyst", ref: "Refined Xoph's", tag: "Fire", patch: "Genesis Tree" },
  { num: 6, std: "Tul's Catalyst", ref: "Refined Tul's", tag: "Cold", patch: "Genesis Tree" },
  { num: 7, std: "Esh's Catalyst", ref: "Refined Esh's", tag: "Lightning", patch: "Genesis Tree" },
  { num: 8, std: "Chayula's Catalyst", ref: "Refined Chayula's", tag: "Chaos", patch: "Genesis Tree" },
  { num: 9, std: "Reaver Catalyst", ref: "Refined Reaver", tag: "Attack", patch: "Genesis Tree" },
  { num: 10, std: "Sibilant Catalyst", ref: "Refined Sibilant", tag: "Caster", patch: "Genesis Tree" },
  { num: 11, std: "Skittering Catalyst", ref: "Refined Skittering", tag: "Speed", patch: "Genesis Tree" },
  { num: 12, std: "Adaptive Catalyst", ref: "Refined Adaptive", tag: "Attribute", patch: "Genesis Tree" },
  { num: 13, std: "Necrotic Catalyst", ref: "Refined Necrotic", tag: "Minion", patch: "Genesis Tree" }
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
    advice: "Nearly free at 200 Gold! Always open Pull #1 for quick orbs and gems from Ventor's Trove."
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
    advice: "Jumps ~10× (+950%–1,050%), but still pocket change! Great average reward for the tiny cost."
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
    advice: "Worth clicking every time once you reach maps (about 1–2 vendored Rares worth of Gold)."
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
    advice: "Big jump! Only click Pull #4 if you have plenty of spare Gold for respecs, troops, and market taxes."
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
    advice: "Huge ~2 MILLION Gold cost! Only click if you farm Castaway maps and don't mind rolling a cheap orb."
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
   Section 8: Top 10 Beginner Currency & Gold Mistakes (Live Patch 1.0.1)
   ========================================================================== */
window.CURRENCY_TRAPS_DATA = [
  {
    num: 1,
    myth: "Click your first Divine Orb (or Perfect Orb) on leveling gear — and waste every Exalt rolling weak items!",
    reality: `<strong>The First Divine Rule:</strong> Sell your first ${ct("divine-orb", "Divine Orb")} on ${ct("ange-currency-exchange", "Ange")} (~300–420 Exalts) and buy full Tier 15 starter gear on ${ct("the-market-async", "'/' The Market")}! Your first 20–50 ${ct("exalted-orb", "Exalts")} buy much stronger gear than random clicks.`
  },
  {
    num: 2,
    myth: "Chaos Orbs are everyday pennies that wipe all mods on a Rare item.",
    reality: `In PoE2, ${ct("exalted-orb", "Exalted Orbs")} are the everyday '$1 Bill'. ${ct("chaos-orb", "Chaos Orbs")} swap just <strong>1 random mod</strong>, making them rare and worth ~15–25 Exalts each!`
  },
  {
    num: 3,
    myth: "Click Lesser/Normal/Greater Essences on 1-mod Magic gear — or use Alchemy on a Magic item you like.",
    reality: `Always ${ct("orb-of-augmentation", "Augment")} to 2 good Magic mods before using a ${ct("upgrade-essences", "Lesser/Normal/Greater Essence")}! Never click ${ct("orb-of-alchemy", "Orb of Alchemy")} on a good Magic item — it <strong>wipes current Magic mods</strong>!`
  },
  {
    num: 4,
    myth: "Merge 3× Lesser Jeweller's Orbs (or 3× Exalts) at Forgemaster's Bench — or buy loose Perfect Runes on Ange!",
    reality: `<strong>No 3-to-1 exists</strong> for Core Orbs or Jeweller's Orbs! Never buy loose Perfect Runes either — socket a cheap Greater Rune and upgrade it in place with a ${ct("masterwork-rune", "Masterwork Rune")}!`
  },
  {
    num: 5,
    myth: "Stack an Essence Crafted Mod AND an Alloy Crafted Mod on the same item.",
    reality: `Essences, ${ct("alloys-overview", "Alloys")}, and Jewel Liquids share <strong>1 single Crafted Mod slot</strong>. To add a 2nd targeted mod, use ${ct("abyssal-bones", "Abyssal Bones")} (separate 1-Desecrated-Mod slot).`
  },
  {
    num: 6,
    myth: "Turn on BOTH Omen of Resurgence AND Omen of Amelioration at Level 90+ for double safety!",
    reality: `<strong>1-Combat-Omen-Per-Map Trap:</strong> Only ONE combat Omen can trigger per map! If ${ct("omen-of-resurgence", "Omen of Resurgence")} triggers on Low Life, it <strong>BLOCKS ${ct("omen-of-amelioration", "Omen of Amelioration")}</strong> if you die later in that map!`
  },
  {
    num: 7,
    myth: "Runeforge at Verisium Anvil AFTER adding Quality or Catalysts — or put an Aldur's Legacy rune in leveling gear.",
    reality: `${ct("verisium-runeforging", "Verisium Anvil Runeforging")} <strong>wipes Quality and Catalysts</strong> — always Runeforge FIRST! Also, ${ct("aldurs-legacy", "Aldur's Legacy")} makes <strong>Socket-Bound</strong> runes that ${ct("orb-of-extraction", "Orb of Extraction")} can never recover!`
  },
  {
    num: 8,
    myth: "Cancel and repost Ange Exchange orders freely — or spend all your Gold gambling in early maps!",
    reality: `Canceling an unfilled ${ct("ange-currency-exchange", "Ange Exchange")} order <strong>loses your upfront Gold fee forever</strong>! Keep a Gold cushion for '/' Market buyer taxes, Passive respecs, Doryani maps, and Conquerors troops.`
  },
  {
    num: 9,
    myth: "Mix up Act 3 Forgemaster's Bench with Act 1 Varric's Bench — or put 1 low-ilvl item in a 3-to-1 craft.",
    reality: `Act 3's ${ct("forgemasters-bench", "Forgemaster's Bench")} swaps 3 matching items (output gear keeps the <strong>lowest ilvl</strong>!). Act 1's ${ct("varrics-reforging-bench", "Varric's Reforging Bench")} is the one-shot Conquerors Forgemark and Bloodvial bench.`
  },
  {
    num: 10,
    myth: "Click Pull #5 (~2M Gold) on Ventor's Contraption — or trust 'Stock: 1' auto-filled ratios on Ange!",
    reality: `Pull #5 on ${ct("ventors-contraption", "Ventor's Contraption")} costs <strong>~2 MILLION Gold</strong> — stop at Pull #3 (~20k) unless you farm ${ct("castaway-unique-map", "Castaway")} Gold! Always hover Market Ratios on ${ct("ange-currency-exchange", "Ange")} to check Stock first.`
  }
];

/* ==========================================================================
   Section 9: Flagged Volatile & Patch-Sensitive Edge Cases (Verify In-Game)
   ========================================================================== */
window.CURRENCY_EDGE_CASES_DATA = [
  {
    num: 1,
    title: "Live Price Swings (Week 3 Conquerors 1.0.1 Snapshots)",
    body: `Price anchors here come from <strong>Week 3 Conquerors (late-Dec 2026, Patch 1.0.1)</strong>. Snapshot ranges: <code>1 Divine ≈ ~300–420 Exalts</code>, <code>~14–25 Chaos ≈ 1 Div</code>, <code>~3–5 Annuls ≈ 1 Div</code>, <code>Fracturing ~3.5–5+ Div</code>, <code>Lock ~540–630+ Div</code>, and <code>Mirror ~3,000–3,400+ Div</code>. Ratios shift every hour — check live prices via <strong>Ctrl + Click Ange</strong> or <code>poe2scout.com</code>!`
  },
  {
    num: 2,
    title: "Server-Computed Dynamic Gold Fee Formulas",
    body: `GGG does not publish exact formulas for ${ct("the-market-async", "'/' Market")} buyer Gold taxes (which scale with rarity, level, quality, and mod count). Per-unit ${ct("ange-currency-exchange", "Ange Exchange")} Gold fees and Verisium Anvil fees can also shift in server hotfixes. Always check the live Gold preview before clicking confirm!`
  },
  {
    num: 3,
    title: "Forgemaster's Bench 3-to-1 Live Preview Checks",
    body: `Core 3-to-1 recipes (<code>Lesser/Normal Runes</code>, standard <code>Liquid Emotions</code>, <code>Waystones</code>, standard <code>Catalysts</code>, <code>Soul Cores</code>) work reliably. Always check the live ${ct("forgemasters-bench", "Forgemaster's Bench")} preview before merging <strong>Essences</strong>, <strong>Refined Catalysts</strong>, <strong>Ancient Liquid Emotions</strong>, <strong>Greater Runes</strong>, <strong>Alloys</strong>, or <strong>Forgemarks</strong>.`
  },
  {
    num: 4,
    title: "Niche Quality, Cap & Tooltip Checks (Synced With Companion Guides)",
    body: `Check these narrow cases in-game: ${ct("artificers-orb", "Artificer's Orb")} hover support on specific Sceptres, and the exact Catalyst Salvage divisor. Also verify whether fractured ${ct("essence-of-the-breach", "Essence of the Breach")} still uses the 1-Crafted-Mod slot or passes the 50% cap on Breach Rings (70%/75% Alternate Quality). Finally, note community odds on ${ct("vaal-blacksmiths-infuser", "Vaal Infusers")} (~9–15% clean 30%) and exact bounds on ${ct("architects-orb", "Architect's Orb")}.`
  },
  {
    num: 5,
    title: "Act 5–6 Gambling Vendors & Core Atlas Respec Rules",
    body: `Players report mixed results on native gamblers in Act 6. Use Act 1–4 gamblers (<code>Finn, Risu, Alva, Tujen</code>) or Hideout <strong>Ange</strong> (<code>Alt + Click</code>) instead. Also watch future patch notes in case GGG adds a full reset for the 75-point Core Atlas tree (currently toggles and Master swaps cost 0 Gold).`
  },
  {
    num: 6,
    title: "Conquerors of Wraeclast (Patch 1.0.1) Challenge-League Permanence",
    body: `${ct("varrics-reforging-bench", "Varric's Reforging Bench")} (${ct("forgemarks-matrix", "Forgemarks")}, ${ct("sanguar-upgraders", "Sanguar Resin/Thread/Oil")}, ${ct("bloodvials-conquerors", "Bloodvials")}) is a live Conquerors league mechanic. The same applies to ${ct("bloodbound-essence", "Bloodbound Essence")}, ${ct("essence-of-the-sanguar", "Essence of the Sanguar")}, ${ct("treasury-army-supplies", "Treasury Keys and Army Supplies")}, and Conquerors troop Gold fees or Gold Caches. Check future league notes for core retention!`
  }
];
