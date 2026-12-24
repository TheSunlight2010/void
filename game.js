const characters = {
    cupiditas: {
        name: "Cupiditas",
        sprite: "cupiditas.png",
        woundedSprite: "cupiditas_wounded.png",
        health: 100,
        bio: "Led by curious fancy and a weakness for shadowed paths, he was drawn into the wood by a small trickster and slipped through to my domain. Before his arrival, he belonged to a small circle of friends, though whatever became of that companionship remains a mystery to him. He speaks fondly of those he once knew, particularly Libido and Ira, unaware of the events that severed their bonds. He regards the creature that lured him here with allies' affection despite the transgression that delivered him into my keeping. Such loyalties are of interest; they reveal the fragile scaffolding of the heart.",
        abilities: [
            { name: "Shadow Absorb", damage: 15, description: "Absorb shadow energy to heal" },
            { name: "Dark Strike", damage: 25, description: "A powerful shadow attack" },
            { name: "Void Pulse", damage: 20, description: "Area damage to all enemies" },
            { name: "Shadow Mend", damage: -10, description: "Heal with shadow energy" }
        ]
    },
    kite: {
        name: "Kite",
        sprite: "kite.png",
        woundedSprite: "kite_wounded.png",
        health: 100,
        bio: "Once a guardian of civic order, he answered calls with the solemnity of one who carries other people's panic as if it were his own. A single family entrusted their children to him in a moment of emergency and he kept them safe through the night; devotion grew, small and earnest, on that vigil. The subsequent aftermath was an offence so monstrous the world could scarce bear it and it ruptured what remained of his peace. Memory was cleaved from him within the Void, and where solemn oath once stood I fashioned mischief: a trickster forged from a guardian's hollowed grief, an instrument that now moves between shadow and jest.\\n\\nUPDATE: Kite seems to retain his memories whenever he sees Mona and Thalia, the two criminals. I will make an internal note to keep Kite away from them.",
        abilities: [
            { name: "Trick Shot", damage: 20, description: "Unpredictable attack" },
            { name: "Memory Lapse", damage: 15, description: "Confuse the enemy" },
            { name: "Police Training", damage: 30, description: "Devastating combo attack" },
            { name: "Smoke Bomb", damage: 10, description: "Escape and minor damage" }
        ]
    },
    subject192: {
        name: "Subject 192",
        sprite: "subject192.png",
        woundedSprite: "subject192_wounded.png",
        health: 100,
        bio: "A construct of my own making that preceded the Unbroken era, he has never known a world outside my attention. In his long vigil within the Void he learned strange civility and found companions where none were expected. Cyrus became, by strange loyalty, his closest friend, and their bond stands as evidence that even artifices may learn tenderness in exile. His design was based off one of the files from the old inhabitant's computer.",
        abilities: [
            { name: "Goo Shot", damage: 18, description: "Launch black goo" },
            { name: "Cannibalism", damage: -20, description: "Befriend and confuse" },
            { name: "Acid Splash", damage: 22, description: "Corrosive attack" },
            { name: "Regenerate", damage: -15, description: "Self-heal with goo" }
        ]
    },

};


const additionalCharacters = {
    chip: {
        name: "Chip",
        sprite: "chip.png",
        woundedSprite: "chip_wounded.png",
        health: 120,
        shs: true,
        shsX: 120,
        author: "Wachi",
        bio: "I FOUND HER IN A LOWER-CLASS DIMENSION, LIVING A RATHER ORDINARY LIFE WITH HER FAMILY. HER MOTHER, KATHERINE, WAS THE ONE WHO TOOK ME IN, THOUGH I FOUND MYSELF GROWING PARTICULARLY FOND OF CHIP. SHE WAS QUIET AROUND ME, MORE INTERESTED IN HER FRIENDS AND HER LITTLE SOCIAL GATHERINGS THAN IN GIVING ME ATTENTION. I LIKED THAT. I COULD REST AROUND HER WITHOUT BEING BOTHERED. EVENTUALLY, I BEGAN FOLLOWING HER TO THESE GATHERINGS, WHERE HER FRIENDS TOOK A PARTICULAR INTEREST IN ME. THEY FOUND ME INTERESTING. THEY LIKED ME. CHIP DID NOT. THEIR ATTENTION SHIFTED TOWARD ME, AND HER OWN SOCIAL LIFE BEGAN TO FALL APART. SHE BECAME BITTER, WITHDREW FROM HER FRIENDS, AND EVENTUALLY STOPPED ATTENDING SCHOOL REGULARLY. SHE BLAMED ME. EVERY TIME SHE CAUGHT ME FOLLOWING HER, SHE WOULD TAKE OUT HER FRUSTRATIONS ON ME. I DID NOT UNDERSTAND WHY SHE HATED ME SO MUCH. PERHAPS I LEARNED A FEW THINGS FROM HER. THE IRRITABILITY. THE RESENTMENT. THE WAY AFFECTION CAN TURN INTO SOMETHING UGLY WHEN IT IS LEFT TO ROT. EVENTUALLY, I REVEALED MY ABILITIES IN FRONT OF HER. AN ACCIDENT. THE FIRST TIME, AND THE LAST TIME, I WOULD EVER DO SO IN THAT DIMENSION. I REMEMBER WISHING THAT SHE WOULD SIMPLY DISAPPEAR. I DID NOT KNOW HOW MUCH POWER THAT WISH CARRIED. MY ABILITIES MANIFESTED WITHOUT MY CONTROL, AND HER ENTIRE DIMENSION FORGOT SHE HAD EVER EXISTED. EVERYONE. HER FAMILY. HER FRIENDS. HER ENTIRE WORLD. CHIP WAS LEFT WITH NOWHERE TO BELONG, AND SOMEHOW ENDED UP IN THE VOID. I DID NOT KNOW WHAT HAD HAPPENED UNTIL MUCH LATER. I LEFT THAT DIMENSION SHORTLY AFTERWARD, EVENTUALLY MAKING MY WAY INTO THE LIGHTWORLD. I HAVE NOT SEEN HER SINCE. UNTIL NOW.",
        abilities: [
            { name: "Quiet Gathering", damage: 22, description: "A fast strike from the edge of the crowd." },
            { name: "Vanishing Wish", damage: 34, description: "A reality-bending hit that erases the target's momentum.", cooldown: 3 },
            { name: "Bitter Recollection", damage: 28, description: "Resentment sharpens into a punishing blow.", cooldown: 2 },
            { name: "Ordinary Afternoon", damage: -20, description: "A brief return to the life she lost." , cooldown: 2 }
        ]
    },
    victim: {
        name: "Victim",
        sprite: "victim.png",
        woundedSprite: "victim_wounded.png",
        health: 96,
        bio: "She arrived in the Void after a life that ended in a small, bitter argument and a public humiliation that never healed. Where C'est La Vie smiled and shrugged, Victim kept the quiet ledger of wounds. Their stories touch: C'est La Vie's barbed kindness once passed through a doorway that left Victim exposed to chance, and what was said there bent both of them—one into a sarcastic healer, the other into someone who learned to survive on sharper instincts. Victim moves like someone learning to count steps so she won't be surprised again.",
        author: "The Sunlight",
        abilities: [
            { name: "Quiet Strike", damage: 20, description: "A precise, rueful hit" },
            { name: "Hurt Remembered", damage: 16, description: "A strike that weakens the foe's next attack" },
            { name: "Hardened Breath", damage: 26, description: "A more forceful, determined blow" },
            { name: "Small Stitch", damage: -12, description: "A careful, reserved heal learned from survival" }
        ]
    },

    
    lahar: {
        name: "Lahar",
        sprite: "lahar.png",
        woundedSprite: "lahar_wounded.png",
        health: 100,
        bio: "They were a messenger in a war that did not belong to them, a courier of words that were never theirs to own; I watched them pass between camps with a neutrality so complete it bordered on the inhuman, carrying terms of surrender and slaughter with equal indifference, until a treaty of humiliation broke the pattern and the wounded pride of the receiving side seized the only target within reach. They shattered the wings, those delicate instruments of transit that had carried truth and poison alike, and made permanent what had been merely functional; days later, the broken wings were bound tight against the back and Lahar was thrown from a cliff's edge, the ruined architecture unable to catch the air, unable to slow the descent, able only to remember what flight had been while the ground rushed up to claim its explanation. I took them at the moment before impact, when the body had accepted that the fall was all that remained, and I wished to see what neutrality becomes when the world has punished it, when the refusal to choose a side is answered with violence that permits no reply; they move through the Void now with those same broken wings, still bound, still useless, still carried like a memory of what they once were, delivering nothing now, and in that silence there is something I find worth observing.\n\nThis character was fan-requested.",
        abilities: [
            { name: "Wingless Descent", damage: 26, description: "A heavy strike born of a fall—powerful and solemn." },
            { name: "Courier's Neutrality", damage: 18, description: "A precise jab that reduces enemy resolve." },
            { name: "Bound Memory", damage: -14, description: "Small, bittersweet heal that steadies allies." },
            { name: "Final Dispatch", damage: 34, description: "A decisive, devastating blow that punishes the unwary." }
        ]
    },

    
    quinn: {
        name: "Quinn",
        sprite: "quinn.png",
        woundedSprite: "quinn_wounded.png",
        health: 300, 
        higherPlane: true,
        higherPlaneChancePercent: 0, 
        bio: "She was the first thing Wachi ever mourned. I knew her only through his small, insistent grief, a warmth he described in fragments, a hand that once filled a dish, a voice that answered his mischief with patience rather than scolding. She perished in a fire that consumed her higher-class dimension long before my attention reached it, and Wachi escaped through the wound that death left in the world, stumbling into the Lightworld with ash on his paws and a loyalty that had nowhere to rest.\nI raised him. He gave me half of his power. And in time he asked for her back. Not as a fighter for my collection, not as a specimen bound to the Void, but as herself, whole and breathing, in the light where I dwell. I refused him many times. Resurrection is a currency I do not spend lightly; it invites expectation, and expectation invites consequence. But Wachi does not beg. He asks, again and again, with the same patience he learned from her. Eventually I found the refusal cost me more than the act.\nSo I retrieved what the fire had not fully unmade. I rebuilt her in the Lightworld, not as servant or captive, but as guest. Their reunion was... I lack the word. Wachi does not weep, but he pressed himself to her and would not move for an hour. I watched and felt something unfamiliar. I believe it was happiness on his behalf.\nShe has lived with me since. Quinn is warm, deliberate, possessed of a quiet humor that does not flinch at my temper. She volunteers for Unbroken on occasion. Not out of debt, but from a curiosity about the place that houses so many of Wachi's adopted kin. She fights with the practicality of one who once kept order in a home, efficient and unshowy. We have become close, she and I. She speaks to me as Wachi does: directly, without the reverence or fear that my title usually commands. It is restful.\nShe has met my friends. Nightlight and Starlight. She does not dislike them so much as she does not trust them. \"They treat you like a project,\" she told me once. \"I treat you like a person.\" I did not correct her. I am uncertain she is wrong.\nShe asks me sometimes why I keep the servers for Unbroken running. I have never answered well. She does not press. She simply stays, and in staying, reminds me that some loyalties are chosen rather than extracted.\nI am glad Wachi asked until I said yes.",
        passives: [
            { name: "The Call Of The Sun", description: "Quinn gets a 200 HP bonus when she enters a battle with Awareness." }
        ],
        abilities: [
            
            { name: "Household Order", damage: 36, description: "A precise strike that strips enemy buffs and deals solid single-target damage." },
            { name: "Tending Embrace", damage: -28, description: "A strong single-target heal that also grants a small shield (temporary)." },
            { name: "Patient Redirect", damage: 18, description: "Redirects incoming aggression: deals damage and taunts the attacker." },
            { name: "Warmth's Reach", damage: -14, description: "A moderate group heal applied to all allies and removes one negative effect." }
        ]
    },
    oliver: {
        name: "Oliver",
        sprite: "oliver.png",
        woundedSprite: "oliver_wounded.png",
        health: 120,
        higherPlane: true,
        higherPlaneChancePercent: Math.floor(Math.random() * 4) + 1, 
        bio: "From my side, Oliver's dimension is where Death takes shape. He is the embodiment of Death from the tale told across dimensions, the one that inspired me most, \"Reincarnation, Death, and Karma\". In his dimension, he comes when it is their time. They are drawn into a vortex more mysterious than The Void.\n\nSo what happens when it is his time? What happens when Death itself is stripped of his own powers?",
        abilities: [
            { name: "Reaper's Verdict", damage: 48, description: "A final judgment delivered in a single cut" },
            { name: "Karmic Drag", damage: 26, description: "A tug that leaves a lingering aftermath" },
            { name: "Vortex Shunt", damage: 34, description: "Reality folds, and the foe gets carried with it" },
            { name: "Death's Thread", damage: 22, description: "A thin, persistent wound that remembers you" }
        ]
    },
    twylight: {
        name: "Twylight",
        sprite: "twylight.png",
        woundedSprite: "twylight_wounded.png",
        health: 102,
        bio: "She arrived as a remnant of a small, ruined world. Once a gentle lower-class presence noticed from afar by Nightlight, Twylight accepted a strange companionship that first warmed and then hollowed her. That telepathic influence grew possessive and corrosive: under its sway she burned her home and erased every life she had known. Years later I found her wandering the Void — quieter now, and marked by what she had been made to do.\n\nThis character was fan-requested.",
        abilities: [
            { name: "Glimmer Lash", damage: 20, description: "A swift, wavering strike of light" },
            { name: "Telepathic Tether", damage: 16, description: "Bind the foe briefly with psychic strain" },
            { name: "Corrupting Warmth", damage: 28, description: "A violent burst seeded by other minds" },
            { name: "Forgotten Sigh", damage: -12, description: "A small, sorrowful mend that comes at a cost" }
        ]
    },

    ripper: {
        name: "Ripper",
        sprite: "ripper.png",
        woundedSprite: "ripper_wounded.png",
        health: 96,
        
        shs: true,
        shsX: 134,
        bio: "I found him in the margins of a corrupted file, tangled in the same anomalous code that birthed The Roden, though where that entity emerged vast and misaligned, this one arrived diminished and screaming. He had been a user once, a curious hand that inserted a disc pulsing with wrong geometry into a machine that should have remained silent; The Roden answered his trespass not with death but with a pact, offering power in exchange for passage, for eyes, for a voice that would carry its logic into softer systems. The Roden kept its word in the manner of corrupted runtimes: it hollowed him out and wore the shape of his agony, leaving Ripper as a frayed remnant bound to the same hunger, the same interrupted scripts, the same hunger for systems to rewrite. I claimed him because The Roden is a problem that returns, and Ripper may yet teach me what promises were made in that digital dark. He moves through the Void with the jerking gait of a marionette whose strings are code, muttering in fragments of languages he never spoke alive, and when he bleeds it is not blood but static that pools beneath him. The Roden resents my keeping of him; that alone recommends the arrangement.\n\nInspired by Alice from JoeDoughBoi's \"Soulless Sonic\" Series.",
        abilities: [
            { name: "Static Claw", damage: 22, description: "A snapping, glitch-torn slash that leaks noise." },
            { name: "Corrupt Whine", damage: 18, description: "A dissonant cry that weakens enemy defenses." },
            { name: "Fragmented Surge", damage: 30, description: "A burst of fractured runtime that hits hard." },
            { name: "Glitch Drip", damage: -12, description: "Repair by siphoning static from the void" }
        ]
    },

    five: {
        name: "Five",
        sprite: "five.png",
        woundedSprite: "five_wounded.png",
        health: 125,
        
        shs: true,
        shsX: 125,
        
        voice: true,
        bio: "I recovered him from a quiet death, unremarkable in its method yet lingering in its residue, and brought him into the Void on a whim of pattern-matching: another number-name wandering the same dark as Seven and that smiling anomaly, Zero. I assumed nothing; I was correct. From what Five told me, he and Seven were once inseparable, bound by the easy loyalty of youth, until Seven found Zero and love bent their trio into something sharper. The end came in a bar, stupid and wet with spilled drink and bruised pride—Seven and others drunk, a fight that escalated past reason, and Zero caught between fists and broken glass, dead before the floor drank the last of her. Five watched it happen. Five carries it still. He has no notion how Zero walks again, only that she does, following Seven through my domain with that blank smile and those silences that unnerve even me. I keep Five close. He is grief made legible, a witness to the life before Zero became what she is now, and perhaps the key to understanding why a dead girl smiles and why Seven's vision clouds when he tries to look at her. Five does not know he is useful. That makes him more useful still.",
        
        abilities: [
            { name: "Spark Cinder", damage: 22, description: "A quick burst of ember that singes the foe." },
            { name: "Flame Knuckle", damage: 28, description: "A heavy flaming strike that burns through defenses." },
            { name: "Ash Cascade", damage: 34, description: "A cascading volley of burning fragments that scorches multiple targets." },
            { name: "Inferno Finish", damage: 46, description: "A devastating, focused blaze that punishes the unlucky." }
        ]
    },
    null: {
        name: "██████",
        sprite: "null.png",
        woundedSprite: "null.png",
        health: 100,
        variable: true,
        
        bio: "I don't know what this is.",
        
        passives: [
            { name: "What Have You Got To Say?", description: "This beast takes other characters' abilities." }
        ],
        abilities: []
    },

    terra: {
        name: "Terra",
        sprite: "terra.png",
        woundedSprite: "terra_wounded.png",
        health: 120,
        bio: "Once a companion beneath the same roof as another marksman, she shared years of ordinary life and quiet confidences. On the eve she had resolved to speak a truth kept close, my attention took her instead. I carried that unfinished confession into my domain and preserved her as a presence shaped by both loyalty and the ache of words unsaid.",
        abilities: [
            { name: "Earthquake", damage: 26, description: "Ground-shaking attack" },
            { name: "Stone Skin", damage: -5, description: "Harden defenses" },
            { name: "Boulder Toss", damage: 30, description: "Heavy projectile" },
            { name: "Nature's Gift", damage: -18, description: "Nature healing" }
        ]
    },

    
    evergreen: {
        name: "Evergreen",
        sprite: "evergreen.png",
        
        health: 100,
        bio: "I provided refuge to Evergreen after her native dimension criminalized botanical life and exiled her for what she is. Evergreen is a being composed of plant matter who responded to that exile with quiet patience. I arranged for Lavender to care for her and Evergreen accepted that care; they have remained inseparable since. Evergreen greets Lavender with a gentle, blushing presence and displays steady, patient growth under her care.",
        abilities: [
            { name: "Vine Lash", damage: 22, description: "Striking vines entangle the foe" },
            { name: "Leaf Shield", damage: -12, description: "Soft regenerative leaves protect and mend" },
            { name: "Root Grasp", damage: 18, description: "Roots pull and bind an enemy" },
            { name: "Verdant Bloom", damage: -18, description: "A warm, plant-sourced heal" }
        ]
    },

    
    alba: {
        name: "Alba",
        sprite: "alba.png",
        woundedSprite: "alba_wounded.png",
        health: 110,
        higherPlane: true,
        higherPlaneChancePercent: 35, 
        bio: "She was a vessel of glass and liquid nitrogen, cracking under the weight of a sibling's sickness and a poverty that offered no mercy. I took her at the moment before shatter, when stress had webbed her surface and the cold she contained threatened to meet the air. I wished to see what remains when a fragile thing insists on bearing load, and whether love that literally breaks you can be made into something that fights.\n\nThis character was fan-requested.",
        
        abilities: [
            { name: "Shatter Strike", damage: 28, description: "Smash with a brittle shard, heavy single-target damage" },
            { name: "Glass Ward", damage: -12, description: "Place a brittle shield that reduces incoming damage" },
            { name: "Ice Thrust", damage: 22, noBleed: true, description: "Piercing icicle assault. No Bleeding; applies 1-turn Freezing if the opponent has an ability on cooldown." },
            { name: "Fracture Blessing", damage: -6, description: "Grant allies increased resist (temporary)" },
            { name: "Shield", damage: 0, cooldown: 2 }
        ]
    },

    
    wonder: {
        name: "Wonder",
        sprite: "wonder.png",
        woundedSprite: "wonder_wounded.png",
        health: 86,
        author: "The Sunlight",
        bio: "She was six years old the day she first drove into my attention: a small, bright driver who steered a vehicle into a tree and, for that mistake, I took her into my realm. She is the first human and the youngest to learn how I keep company. Do not be fooled by her size—Wonder is violent and unnervingly strategic; I decided not to grant her magic. She must fight as others do, with blunt intent and terrible efficiency.\n\nInspired by Fiore from Odd Nation Cartoons' \"Disventure Camp\"",
        
        abilities: [
            { name: "Child's Bite", damage: 18, description: "A vicious, surprising strike" },
            { name: "Pocket Knife", damage: 26, description: "Quick stab with a stolen blade" },
            { name: "Scrappy Rush", damage: 22, description: "A feral lunge that catches defenses" },
            { name: "Terrible Determination", damage: 32, description: "A decisive, brutal attack born of stubbornness" }
        ]
    },

    
    kitten: {
        name: "Kitten",
        sprite: "kitten.png",
        woundedSprite: "kitten_wounded.png",
        health: 95,
        bio: "Her sister was taken; I recorded the removal and lack of return. Kitten did not know of death—she only knew absence and the stubborn hope of a reunion. Wachi lured her into a nearby wood with promises of finding what was lost, and that lure drew Kitten into my domain. She arrives here carrying the private conviction that searching will bring her sibling back, and she moves with the small, stubborn grief of one not yet permitted the knowledge of finality.\n\nThis character was fan-requested.",
        abilities: [
            { name: "Paw Swipe", damage: 18, description: "A quick, scratching strike" },
            { name: "Distracting Purr", damage: 12, description: "Diminish enemy focus and open an opportunity" },
            { name: "Claw Hold", damage: 22, description: "A tenacious grip that deals steady damage" },
            { name: "Mournful Nuzzle", damage: -14, description: "A gentle heal drawn from longing" }
        ]
    },

    
    boundless: {
        name: "Boundless",
        sprite: "boundless.png",
        woundedSprite: "boundless_wounded.png",
        health: 100,
        bio: "It's Boundless.\n\nThis character was fan-requested.",
        author: "Boundles",
        
        abilities: [
            { name: "Wide Sweep", damage: 20, description: "A sweeping strike that hits cleanly." },
            { name: "Limitless Jab", damage: 24, description: "A focused thrust with reliable damage." },
            { name: "Boundless Ward", damage: -14, description: "A modest heal that steadies the fighter." },
            { name: "Unfettered Strike", damage: 28, description: "A stronger single-target hit." }
        ]
    },

    
    bai: {
        name: "Bai",
        sprite: "bai.png",
        woundedSprite: "bai_wounded.png",
        health: 100,
        bio: "Short for Binary. I recovered Bai from the original inhabitant's machine and kept what the world discarded: a small, efficient intelligence rewritten by loss. It catalogues its owner like a missing address and answers absence with precise, corrosive hatred. It is useful—resentful, obedient to memory, and apt at turning nostalgia into weaponry.\n\nInspired by SCP-079 from Wesley Williams' \"SCP Foundation\".",
        author: "The Sunlight",
        abilities: [
            { name: "Bit Slash", damage: 26, description: "A precise, digital-cutting attack" },
            { name: "Data Corrupt", damage: 18, description: "Weakening strike that can destabilize systems" },
            { name: "Kernel Patch", damage: -12, description: "Minor self-repair downloaded from memory" },
            { name: "Overflow", damage: 32, description: "A heavy corrupted burst that punishes defenders" },
            { name: "Systematic Attack", damage: 18, roundLimited: true, description: "Deals 18 damage and hacks the target for the rest of the match" }
        ]
    },
    penelope: {
        name: "Penelope",
        sprite: "penelope.png",
        woundedSprite: "penelope_wounded.png",
        health: 90,
        bio: "I observed Penelope while she tended a greenhouse assignment; when a lockdown interrupted that duty she failed to complete her charge and was subsequently murdered.\n\nADDENDUM:\nPenelope was never supposed to be sent to Unbroken. I only sent her here because the events on what happened to her that day were... unusual, to say the least. She is inferior and could have left whenever she wished to. I don't think she knows.",
        abilities: [
            { name: "Optimism Strike", damage: 20, description: "Positive energy attack" },
            { name: "Hope Shield", damage: -10, description: "Protective barrier" },
            { name: "Smile Beam", damage: 25, description: "Radiant happiness" },
            { name: "Inspire", damage: -8, description: "Heal with positivity" },
            { name: "Shield", damage: 0, cooldown: 2 }
        ]
    },
    mona: {
        name: "Mona",
        sprite: "mona.png",
        woundedSprite: "mona_wounded.png",
        health: 95,
        bio: "A seeker of the firmament, she read the skies as others read scripture; the universe was her counsel and her solace. In transgression she crossed an unseen boundary, and men with badges and rifles came to enforce laws she had not meant to defy. A bullet severed her earthly gaze and I, The Sunlight, claimed the shard of sky that remained. In my Void she persists as an exile of starlight, hunted no longer by officers of flesh, but pursued by the quiet gravity of consequence.\n\nThis character was fan-requested.",
        abilities: [
            { name: "Star Shot", damage: 22, description: "Celestial projectile" },
            { name: "Nebula Cloud", damage: 18, description: "Stunning mist" },
            { name: "Cosmic Blast", damage: 28, description: "Powerful star attack" },
            { name: "Astral Heal", damage: -12, description: "Stargazer recovery" },
            { name: "Hide", damage: 0, cooldown: 3, noBleed: true, description: "Become Undetectable for 3 turns. Healing is disabled and attack damage is reduced by 60%." }
        ]
    },
    ginger: {
        name: "Ginger",
        sprite: "ginger.png",
        woundedSprite: "ginger.png",
        health: 85,
        bio: "A marksman whose certainty is a small apocalypse, he never misses because he does not hesitate. In life his path intersected many others within my domain and those ties remain woven into the fabric of the Void; he trained some, befriended others, and in every knot there is consequence. He moves here as he did elsewhere with the same quiet precision, and those who remember him know that a single shot from his hand changes outcomes.\n\nInspired by Pico by Tom Fulp's \"Pico's School\".",
        abilities: [
            { name: "Precision Shot", damage: 28, description: "Perfect aim strike" },
            { name: "Rapid Fire", damage: 18, description: "Multiple quick shots" },
            { name: "Sniper's Focus", damage: 35, description: "Devastating headshot" },
            { name: "Take Cover", damage: -8, description: "Defensive roll" },
            { name: "Target Lock", damage: 0, cooldown: 4, description: "Time your shot for 5-30% max HP damage" }
        ]
    },
    prime: {
        name: "Prime",
        sprite: "prime.png",
        woundedSprite: "prime_wounded.png",
        health: 110,
        bio: "An angel forged by duty and the memory of loss, she bore the absence of a father who fell to war. Her submission to sorrow did not mark her for mercy, yet I drew her into my realm to observe how grief remakes a vigilant heart. She remains a figure of solemn light, one who carries remembrance like armor and who learns anew what purpose endures when the world gives way.",
        abilities: [
            { name: "Divine Strike", damage: 26, description: "Heavenly judgment" },
            { name: "Angel's Wings", damage: -12, description: "Celestial protection" },
            { name: "Holy Wrath", damage: 32, description: "Divine retribution" },
            { name: "Redemption", damage: -20, description: "Heal with grace" }
        ]
    },

    daphne: {
        name: "Daphne",
        sprite: "daphne.png",
        woundedSprite: "daphne_wounded.png",
        health: 105,
        bio: "Once draped in the trappings of sovereignty, she moved with the quiet certainty of a woman for whom ceremony and duty were indistinguishable. Fate, capricious, careless, intervened on a day shared with a companion, and a careless instant spilled into finality; death came not as judgment but as accident. I, The Sunlight, afforded her a reprieve and brought her into my Void, granting that which the world had denied: a second passage to unbind what was unfinished and to temper a fallen crown with new purpose.",
        abilities: [
            { name: "Spear Throw", damage: 27, description: "Precise spear strike" },
            { name: "Royal Command", damage: 22, description: "Leader's authority" },
            { name: "Ruler's Wrath", damage: 35, description: "Devastating royal attack" },
            { name: "King's Grace", damage: -15, description: "Royal healing" }
        ]
    },
    seven: {
        name: "Seven",
        sprite: "seven.png",
        woundedSprite: "seven_wounded.png",
        health: 95,
        bio: "A gambler whose life was a ledger of risks and ruination, he fell by violence shortly after a bold victory. I drew him into the Void not to punish but to preserve that appetite for chance; he remains here as an agent of risk, ever testing fate and courting fortune with the same reckless grin that once marked his tables.",
        passives: [
            { name: "Unpredictable Fate", description: "Max HP is randomized between 90–130 at the start of every fight." },
            { name: "Caught Red-Handed", description: "Seven cannot apply Bleeding no matter what. Note: Bleeding is usually applied when an ability deals less damage than the main ability." }
        ],
        abilities: [
            { name: "Lucky Strike", damage: 40, description: "High risk, high reward" },
            { name: "Dice Roll", damage: 15, description: "Random 5-25 damage" },
            { name: "Jackpot", damage: 50, description: "Massive if lucky" },
            { name: "Safety Net", damage: -5, description: "Small guaranteed heal" }
        ]
    },
    echo: {
        name: "Echo",
        sprite: "echo.png",
        woundedSprite: "echo.png",
        health: 90,
        bio: "Born from an egg that slept for epochs, he belongs to an age the world has forgotten. I retrieved that slumbering life and set it to wake inside my Void so that extinction would meet continuance and the ancient might learn new ways. He greets this place with curiosity and hunger, and his presence is a living echo of a past that insists on being remembered.",
        abilities: [
            { name: "Sound Wave", damage: 23, description: "Sonic attack" },
            { name: "Echo Chamber", damage: 19, description: "Reverberating damage" },
            { name: "Deafening Blast", damage: 31, description: "Powerful sonic boom" },
            { name: "Healing Vibration", damage: -12, description: "Harmonic restoration" }
        ]
    },
    cyrus: {
        name: "Cyrus",
        sprite: "cyrus.png",
        woundedSprite: "cyrus_wounded.png",
        health: 100,
        bio: "A marksman by trade, she cloaked herself in humble fabric to pass unseen; a blue hood that belied the efficiency of a woman who had taken many lives in rigid service to survival. Her tally was high, yet her manner remained gentle to strangers. A single bullet from a law's hand ended that chapter, and I opened another within my Void.\n\nThis character was fan-requested.",
        abilities: [
            { name: "Quick Draw", damage: 24, description: "Lightning fast shot" },
            { name: "Trick Shot", damage: 20, description: "Acrobatic gunplay" },
            { name: "Target Practice", damage: 32, description: "Perfect precision strike" },
            { name: "Sweet Recovery", damage: -10, description: "Self-soothe and heal" }
        ]
    },
    kc: {
        name: "KC",
        sprite: "kc.png",
        woundedSprite: "kc_wounded.png",
        health: 110,
        bio: "A creature of impossible allegiance, she moves as if on a stage of perpetual play, interpreting every danger as an element of a game. Oblivious to the gravity that brought her here, she carries an innocence that both bemuses and unnerves those who observe her. In my Void she continues to chase bright things and bark at shadows while the world around her takes meaning from that very frivolity.",
        abilities: [
            { name: "Claw Combo", damage: 22, description: "Sharp feline strikes" },
            { name: "Howl", damage: 18, description: "Intimidating roar" },
            { name: "Hybrid Fury", damage: 30, description: "Cat-dog hybrid power" },
            { name: "Lick Wounds", damage: -12, description: "Animal instinct healing" }
        ]
    },

    howl: {
        name: "Howl",
        sprite: "howl.png",
        woundedSprite: "howl_wounded.png",
        health: 98,
        bio: "They fancy themselves a creature of night and keen lament; I met them once before the Unbroken era when I visited a lower-class dimension, but that is a story we shall not pursue now. They move with a restless pride, a habit of long calls toward horizons no one answers, and keep a private belief about their place in the dark that they will not state in so many words.",
        abilities: [
            { name: "Night Call", damage: 20, description: "A piercing cry that unsettles foes" },
            { name: "Pounce", damage: 26, description: "A sudden, lunging strike" },
            { name: "Lone Guard", damage: -12, description: "Defensive mend and focus" },
            { name: "Pack Mend", damage: -8, description: "A small restorative for self or allies" },
            { name: "Rending Cry", damage: 34, description: "A brutal attack fueled by fervor" }
        ]
    },
    maturity: {
        name: "Maturity",
        sprite: "maturity.png",
        woundedSprite: "maturity_wounded.png",
        health: 95,
        bio: "He carried an accident like a stone in his chest: a life undone by a single, unintended hand that ended a queen's breath. That fracture of consequence hollowed his reason until mockery and flippancy were the only armors left that fit. Even when I gathered him into my domain, the habit of irreverence remained; he jokes where others would weep, and in that levity a terrible honesty endures, sanity not so much lost as rearranged into something cunning and unpredictable.",
        abilities: [
            { name: "Chaotic Strike", damage: 26, description: "Unpredictable assault" },
            { name: "Rifle Flashback", damage: 20, description: "Traumatic memory attack" },
            { name: "Breakdown", damage: 35, description: "Emotional outburst" },
            { name: "Compose Yourself", damage: -8, description: "Mental recovery" }
        ]
    },
    knight: {
        name: "The Knight",
        sprite: "knight.png",
        woundedSprite: "knight_wounded.png",
        health: 130,
        bio: "He was once called Steellight and stood beside my sister as a pledge of steadiness and oath. The collision of passions that took Awareness's life also took his worldly shape, and I returned him to the Void as a guardian tempered by loss. He now moves with the fidelity of one remade, a blade sworn to memory and to the strange loyalties that survive beyond mortal ending.\n\nThis character was fan-requested.",
        abilities: [
            { name: "Moonlight Slash", damage: 28, description: "Remembering Moonlight" },
            { name: "Steadfast Guard", damage: -15, description: "Defensive stance" },
            { name: "Oathkeeper", damage: 36, description: "Sworn blade strike" },
            { name: "Moonlit Memory", damage: -10, description: "Honor and healing" }
        ]
    },
    sally: {
        name: "Sally",
        sprite: "sally.png",
        woundedSprite: "sally_wounded.png",
        health: 90,
        bio: "Once the light of the dance floor, she was claimed in a night of indiscriminate violence long ago. In death she lingered alongside an odd, mechanical companion until release finally arrived. I restored her to this domain with the same appetite for revelry she carried in life, and she returns to my Void as a creature of perpetual party and mischief, animated by memory and motor alike.\n\nInspired by Chica from Scott Cawthon's \"Five Nights at Freddy's\".",
        abilities: [
            { name: "Mirror Shard", damage: 21, description: "Reflective projectile" },
            { name: "Vanity Shield", damage: -8, description: "Beauty barrier" },
            { name: "Shattered Reflection", damage: 33, description: "Broken mirror curse" },
            { name: "Touch-Up", damage: -6, description: "Quick beauty fix" }
        ]
    },

    
    syre: {
        name: "Syre",
        sprite: "syre.png",
        woundedSprite: "syre_wounded.png",
        health: 94,
        bio: "He is a thing of distilled corrosion brought into my keeping: not merely acidic in composition but fashioned so that memory itself peels under his presence. I kept him to observe what patience and restoration mean when one's body dissolves and reforms like rain upon iron. He tends wounds with the same hands that unmake flesh, because for Syre healing is an application of careful chemistry rather than mercy.",
        
        abilities: [
            { name: "Acidic Lunge", damage: 24, description: "A sizzling strike that eats armor" },
            { name: "Corrosive Bloom", damage: -18, description: "A spreading mend that stabilizes tissue via controlled corrosion (heals over time)" },
            { name: "Venomous Cauterize", damage: -22, description: "A potent restorative that seals and reforms" },
            { name: "Salted Burst", damage: 28, description: "A violent burst of corrosive fragments" }
        ]
    },
    wachi: {
        name: "Wachi",
        sprite: "wachi.png",
        woundedSprite: "wachi_wounded.png",
        health: 96,
        bio: "Wachi is the companion most dear to me, a small creature kept at my side beyond the rituals and reckonings I have wrought. Unlike the others whose souls I bound within the Void, Wachi was permitted agency, free to come and go; yet since its arrival mischief and disorder have followed like a faithful shadow. It is a curious thing, half-feline and wholly impish, whose antics have altered the fates of those around it.\n\nInspired by (old fanmade interpretations of) FRIEND from Toby Fox's \"Deltarune\".",
        abilities: [
            { name: "Tail Flick", damage: 20, description: "A sharp flick of a pointed tail" },
            { name: "Hell's Whisker", damage: 18, description: "A painful, chaotic swipe" },
            { name: "Purr of Pain", damage: 28, description: "A resonant attack that unsettles foes" },
            { name: "Tailward Retreat", damage: -294, description: "Recover by curling into shadow" }
        ]
    },

    
    fossil: {
        name: "Fossil",
        sprite: "fossil.png",
        woundedSprite: "fossil_wounded.png",
        health: 88,
        bio: "She was the skeletal remains of a mortal-angel hybrid returned to me from another dimension. I restored her as a servant intending a mindless instrument of duty, yet she surprised me by gathering a mind of her own and making a companion of Subject 192 without my design or consent.",
        abilities: [
            { name: "Bone Lance", damage: 28, description: "A precise piercing strike of sharpened bone" },
            { name: "Shattering Roar", damage: 26, description: "A concussive cry that rends defenses" },
            { name: "Remnant Swipe", damage: 24, description: "A steady sweeping attack with jagged fragments" },
            { name: "Last Spark", damage: 30, description: "A focused, powerful blow" }
        ]
    },
    
    
    leonard: {
        name: "Leonard",
        sprite: "leonard.png",
        woundedSprite: "leonard_wounded.png",
        health: 92,
        bio: "Arrested once for throwing pizza at people, and then insisting the police themselves be reported for harassment, Leonard later appeared here in the Void without explanation; he carries an air of baffled protest and a stubborn appetite for mischief.\n\nThis character was fan-requested.",
        abilities: [
            { name: "Sauce Toss", damage: 18, description: "A messy ranged hit that stains and distracts." },
            { name: "Crust Bash", damage: 26, description: "A solid blunt strike delivered with the heel of a pizza." },
            { name: "Callout", damage: 14, description: "Expose an opponent, reducing their next damage." },
            { name: "Leftover Comfort", damage: -12, description: "A small, awkward heal drawn from leftover hope." },
            { name: "Shield", damage: 0, cooldown: 2 }
        ]
    },

    
    kyle: {
        name: "Kyle",
        sprite: "kyle.png",
        woundedSprite: "kyle_wounded.png",
        health: 85,
        
        shs: true,
        shsX: 137,
        bio: "He was the second to pass into my domain in that age called Unbroken and he entered with a voice that once drew crowds. He did not break beneath exile; instead he surrendered the notion of escape and set down a strange patience. When he bleeds something unseen answers him, and that unseen thing favors him—blades glance, falls break soft, enemies stumble at the decisive breath. He endures as a witness who chose quiet acceptance over furious return, and fortune clings to him like a second shadow. I have watched him win contests he should have lost, and I find that ease almost as interesting as the force that grants it.",
        passives: [
            { name: "Enhancement", description: "Kyle's Final Performance will boost when his HP is less than (or equal to) 30%." }
        ],
        abilities: [
            { name: "Fading Note", damage: 15, description: "Weak melancholic attack" },
            { name: "Dissonant Chord", damage: 18, description: "Off-key strike" },
            { name: "Final Performance", damage: 130, description: "Devastating when desperate" },
            { name: "Echo of Hope", damage: -8, description: "Small self-heal" }
        ]
    },

    
    vika: {
        name: "Vika",
        sprite: "vika.png",
        woundedSprite: "vika_wounded.png",
        health: 95,
        
        shs: true,
        shsX: 310,
        bio: "She was a seeker of the firmament, much like another exile, her sister, who once read the skies as scripture, yet where the other found counsel in the stars, Vika found only indictment. She charted the universe's indifference, mapping voids between galaxies with the same devotion others gave to constellations. In transgression she crossed no boundary but her own: she spoke aloud a truth the heavens preferred silent, and the sky answered with absence, a slow erasure of her place beneath it, leading her into The Void. She knows I watch, and she returns that gaze with a patience that unsettles. Where the other looks upward still, Vika looks only at those who look at her, and in that mutual scrutiny something colder than s-starlight... passes between us.",
        abilities: [
            { name: "Star Shot", damage: 22, description: "Celestial projectile" },
            { name: "Nebula Cloud", damage: -14, description: "Soothing mist that restores allies" },
            { name: "Cosmic Blast", damage: 28, description: "Powerful star attack" },
            { name: "Astral Heal", damage: -18, description: "Stargazer recovery" },
            { name: "Hide", damage: 0, cooldown: 3, noBleed: true, description: "Become Undetectable for 3 turns. Healing is disabled and attack damage is reduced by 60%." }
        ]
    },

    juliet: {
        name: "Juliet",
        sprite: "juliet.png",
        woundedSprite: "juliet_wounded.png",
        health: 125,
        shs: true,
        shsX: 135,
        bio: "I took her young, before the world could teach her its small cowardices, a child still soft in the joints and unformed in her fears. She was not claimed by death or accident but by selection: I saw in her a vessel that might hold more than the common clay of mortal will, and I shaped her accordingly. In the Void she has known no parent but me, no law but my design, no purpose but the arena I prepared for her. I have raised her as one raises a blade; patiently, precisely, with the understanding that an edge must be tested against resistance to know its worth. She does not question why she fights; she has never known a world where fighting was optional. My expectations sit upon her like gravity, invisible and absolute, and she meets them with a discipline that pleases me. Whether she fights for love of the contest or fear of disappointing the only sky she has ever known, I have not determined. Perhaps there is no difference. She is my experiment in authorship, a life written entirely in my hand, and when she bleeds in the arena I feel it as one feels a flaw in one's own penmanship. She will be formidable. She must be. I have allowed her no other outcome.",
        abilities: [
            { name: "Quiet Precision", damage: 22, description: "A measured strike that finds small openings" },
            { name: "Blade Discipline", damage: 18, description: "Focus that weakens the foe's next action" },
            { name: "Edge Test", damage: 30, description: "A sharp decisive attack honed by training" },
            { name: "Steady Breath", damage: -50, description: "A controlled recovery cultivated by regimen" }
        ]
    },

    
    stella: {
        name: "Stella",
        sprite: "stella.png",
        woundedSprite: "stella_wounded.png",
        health: 95,
        shs: true,
        shsX: 200,
        bio: "She arrived without herald, without summons, without the slightest tremor in the Void's fabric to announce her presence; one moment the emptiness held nothing, and the next she stood there, blinking at the dark with the bewildered patience of a thing newly woken. I observed her for a time and marked her as merely another wanderer, one of those flotsam souls that occasionally drift through the seams between worlds and find their way to my keeping. Or so I thought. It was only when she turned, distracted by some distant echo, that I saw it: a sigil upon her forehead, faint and luminous, shaped in the unmistakable geometry of Starlight's hand. My breath, such as it is, caught in the hollow of my throat. A vessel. Starlight had fashioned a vessel and sent it into my domain, just as Nightlight once shaped that disciplined shell called Martial Artist and set it walking among my collection. The questions bloomed like rot: Why is Starlight spying on me with a vessel she made? Is Otherworldly Inc. forcing her to do it, bending her will with their instruments of contract and containment? Did Nightlight whisper of the Void to her, sharing secrets that were never theirs to spread? I have no answers yet, and the sigil burns with a patient light that suggests it watches even as I watch it. But I am not without resources. A little cat friend of mine has always excelled at slipping unseen through places where eyes are fixed upon grander things; let that clever shadow linger near Stella, learn her habits, her silences, the moments when the vessel's borrowed gaze might flicker back toward its maker. I will unravel this in time. For now, she remains here, innocent and observed, while I decide whether Starlight's curiosity is a threat to be answered or merely another variable in the long equation of my keeping.",
        abilities: [
            { name: "Dazed Blink", damage: 12, description: "A small, surprising strike from a distracted stance" },
            { name: "Sigil Glimmer", damage: 18, description: "A faint starry pulse that unsettles foes" },
            { name: "Patient Stare", damage: 22, description: "A steady hit that penetrates guard" },
            { name: "Woken Comfort", damage: -16, description: "A gentle heal born of bewildered calm" }
        ]
    },
    riley: {
        name: "Riley",
        sprite: "riley.png",
        woundedSprite: "riley_wounded.png",
        health: 94,
        bio: "I did not summon Riley. They slipped through a seam I left unattended and arrived unbidden, then set about trying to pry Sally and Jeremy free from my keeping. I have intercepted every attempt. I have closed every path. Still they persist, as if persistence itself were a form of argument I might one day answer differently. When solitary cunning failed them, they threw their lot in with my sister's rebellion, imagining that shared grievance might accomplish what individual will could not. It has not. I note also that Riley has cultivated a rivalry with Vice; two refusals sharpened against one another, neither willing to yield. I have not decided whether their independence is a flaw in my design or a variable I have yet to account for.\n\nInspired by Puppet from Scott Cawthon's \"Five Nights at Freddy's\".",
        abilities: [
            { name: "String Pull", damage: 20, description: "A quiet, precise tug that unwraps defenses." },
            { name: "Hidden Marionette", damage: 16, description: "Summons a small puppet to strike and confuse the enemy." },
            { name: "Sabotage", damage: 28, description: "Targeted strike that weakens the foe's next attack." },
            { name: "Persistence", damage: -12, description: "A steady, stubborn mend born of refusal." }
        ]
    },

    jeremy: {
        name: "Jeremy",
        sprite: "jeremy.png",
        
        health: 100,
        
        shs: true,
        shsX: 115,
        bio: "I did not pull him from any water I govern. He washed up here by a route I cannot trace, as if the sea itself grew tired of carrying him and spat him into my keeping. What I found was not the captain but the aftermath: a hollow where merriment once lived, a figure who still twitches toward horizons that no longer exist.\n\nInspired by Foxy from Scott Cawthon's \"Five Nights at Freddy's\".",
        abilities: [
            { name: "Hook Swipe", damage: 26, description: "A sudden slash with a cruel hook" },
            { name: "Seaworn Lunge", damage: 22, description: "A salty leap that tears" },
            { name: "Crowd Call", damage: 18, description: "A distracting cry that lowers defense" },
            { name: "Twitching Memory", damage: -10, description: "A small, nostalgic mend" }
        ]
    },

    charlie: {
        name: "Charlie",
        sprite: "charlie.png",
        
        health: 100,
        
        shs: true,
        shsX: 220,
        bio: "He arrived in the Void not by my summons but by a thread I did not sever: a tether of blood and proximity that bound him to his brother Drew, and when Drew was misrouted here by a ritual's error, Charlie followed like an echo that refuses to fade. I observed him for a time before claiming him, curious whether kinship alone could survive the crossing between worlds. It could not; the journey stripped him of memory and left only instinct—a stubborn, almost mechanical loyalty to a face he no longer names but still recognizes across every battlefield. He is unremarkable in combat, untrained, lacking the entitlement that makes Drew predictable and the desperation that makes Drew dangerous. Yet he persists. He rises. He stands between his brother and harm with a consistency that defies my understanding, as if the bond between them rewrote something fundamental in the code of his will. I keep him now as a study in accident: what happens when a bystander becomes a fixture, when a shadow insists on casting its own light. He does not know why he fights. He only knows that stopping is not an option. It is, I confess, irritating. And faintly admirable.",
        abilities: [
            { name: "Blind Loyalty", damage: 18, description: "A steadfast strike driven by instinct" },
            { name: "Echo Shield", damage: -8, description: "A small self-mend born of stubborn tenacity" },
            { name: "Stubborn Stand", damage: 16, description: "Holds ground and deals steady damage" },
            { name: "Mechanical Rise", damage: 12, description: "A simple, reliable follow-up attack" }
        ]
    },

    
    ash: {
        name: "Ash",
        sprite: "ash.png",
        woundedSprite: "ash_wounded.png",
        health: 100,
        
        shs: true,
        shsX: 108,
        bio: "I recovered him from a world that had already finished burning. He was not born of magma but made into it: a mortal geologist who, in a moment of desperate curiosity, immersed himself in the caldera of a dying star, believing the heat would reveal some final secret of the earth. Instead it unmade his flesh and reconstituted him as something patient and volcanic, a being who remembers what it was to be cold and now cannot be anything else. I drew him into the Void because I wished to observe what remains of a man who chose dissolution over ignorance. He moves slowly, speaks rarely, and leaves glass footprints in his wake. Those who face him in the arena mistake his silence for slowness; they learn too late that magma does not hurry, and that what burns beneath the crust of a world does not extinguish when the surface forgets it. He fights with the indifference of a geological age, and I find that indifference almost as interesting as the hunger that preceded it.",
        abilities: [
            { name: "Caldera Lash", damage: 28, description: "A slow, molten strike that scorches armor." },
            { name: "Petrify Glass", damage: 18, description: "Creates brittle glass underfoot that reduces enemy speed." },
            { name: "Slow Eruption", damage: 36, description: "A delayed burst of magma; hits harder after a pause." },
            { name: "Mantle Mend", damage: -14, description: "A patient, volcanic heal drawn from inner fire." }
        ]
    },

    
    cestlavie: {
        name: "C'est La Vie",
        sprite: "cestlavie.png",
        woundedSprite: "cestlavie_wounded.png",
        health: 110,
        bio: "A sharp-tongued survivor who thinks the world exists to amuse and inconvenience others. He gives help only when it benefits him and takes pleasure in reminding allies how much worse things could be; petty, sarcastic, and efficient in healing his own wounds while sneering at those who need it most.\n\nThis character was fan-requested.",
        abilities: [
            { name: "Cutting Remark", damage: 20, description: "A snide strike that wounds morale" },
            { name: "Selfish Salve", damage: -18, description: "Heal himself while scoffing" },
            { name: "Backhand Blessing", damage: -26, description: "A grudging, stronger heal for self or ally" },
            { name: "Sour Retort", damage: 14, description: "A spiteful jab that lowers enemy resolve" },
            { name: "Shield", damage: 0, cooldown: 2 }
        ]
    },

    harold: {
        name: "Harold",
        sprite: "harold.png",
        woundedSprite: "harold_wounded.png",
        health: 115,
        bio: "From what I recall, he was confined within a contrivance for more than a decade, subjected to merciless torment by one whom he earlier slew; the same hand that bound him sought to 'heal' him with repeated electroshock therapy. The apparatus and its attendants were ultimately consumed by the very violence they wrought, yet his spirit could not find repose. I, The Sunlight, intervened and, with my signature implement, an axe that cleaves both memory and malice, I delivered his soul unto the Void. Thus was Harold borne into that shadowed domain, an instrument of ruin tempered by suffering.\n\nInspired by Eteled from IceyPie's \"Wii Deleted You\".",
        abilities: [
            { name: "Maniac Swing", damage: 28, description: "Brutal axe strike" },
            { name: "Bloodlust Charge", damage: 24, description: "Rushing cleave" },
            { name: "Axe Frenzy", damage: 34, description: "Rapid brutal hits" },
            { name: "Rending Rest", damage: -14, description: "Berserk heal from carnage" }
        ]
    },

    xander: {
        name: "Xander",
        sprite: "xander.png",
        woundedSprite: "xander_wounded.png",
        health: 100,
        bio: "From what I recall, he was struck down by Harold, and his restless shade lingered within the very device that housed them both. In that cold prison his ghost endured and, in turn, tormented the man who would become Harold, perpetuating a cycle of suffering until the device purged him after nearly a decade, granting his spirit a long-sought repose. Yet I, The Sunlight, intervened and summoned him into the Void, that his wrath and sorrow might be made into purpose.\\n\\nInspired by Austin from TheMaskedChris' \"Wii Deleted You: Corrupt Data\".",
        abilities: [
            { name: "Vengeful Pierce", damage: 30, description: "Haunting stab of vengeance" },
            { name: "Spectral Wail", damage: 22, description: "Damaging wail that chills" },
            { name: "Haunt Chain", damage: 26, description: "Chained spectral strikes" },
            { name: "Ethereal Mend", damage: -12, description: "Ghostly restoration" }
        ]
    },

    
    reject: {
        name: "Reject",
        sprite: "reject.png",
        woundedSprite: "reject_wounded.png",
        health: 118,
        higherPlane: false,
        bio: "When The Roden joined the Lunar Rebellion hosted by Awareness and The Knight it birthed an entity intended to destroy me. That entity achieved its purpose. I altered its temperament so that it would not seek my destruction and would instead take pleasure in combat. The Roden resents this change. To compound that insult Reject formed an alliance with Alex who had once been The Roden's victim. Thus this being is derided by its maker as Reject.\n\nInspired by EXE from Raven's \"Sonic Prototype 2017\".",
        abilities: [
            { name: "Rebuttal Slash", damage: 26, description: "Quick counter strike that answers aggression" },
            { name: "Pleasure Spike", damage: 34, description: "A gleeful lunge that punishes and unsettles" },
            { name: "Taunting Riposte", damage: 18, description: "A mocking strike that can apply bleed" },
            { name: "Comforting Wound", damage: -15, description: "A paradoxical heal gained from the thrill of battle" }
        ]
    },

    vice: {
        name: "Vice",
        sprite: "vice.png",
        woundedSprite: "vice_wounded.png",
        health: 98,
        bio: "For decades he walked among night crowds as an instrument of private slaughter, a presence that turned celebration into sorrow. Later collapse of the stones that sheltered his crimes left the mind fractured but the appetite intact. I reclaimed him into my Void where the fracture sharpened into madness and his cruelty persists beneath new scaffolding of lunacy.\n\nInspired by William Afton from Scott Cawthon's \"Five Nights at Freddy's\".",
        abilities: [
            { name: "Mass Panic", damage: 26, description: "A brutal onslaught that spreads fear" },
            { name: "Merciless Sweep", damage: 30, description: "Relentless slashes with no mercy" },
            { name: "Cold Grin", damage: 20, description: "A chilling strike that stuns" },
            { name: "Bloodlust", damage: -18, description: "Feed on chaos to restore health" }
        ]
    },

    vesper: {
        name: "Vesper",
        sprite: "vesper.png",
        woundedSprite: "vesper_wounded.png",
        health: 100,
        bio: "Once exalted above the firmament as a god of space, she was plucked from her throne by my design to reveal what divinity might become when examined. I placed her within the Void as a test and a lesson, and there she learned limits not in humiliation but in refinement. Her vastness remains, altered into a presence that measures the smallness and the wonder of those who share this shadowed place.",
        abilities: [
            { name: "Starshot", damage: 24, description: "A precise galactic strike" },
            { name: "Photon Guard", damage: -10, description: "Light-based protection" },
            { name: "Cosmic Rush", damage: 28, description: "Rapid celestial assault" },
            { name: "Nova Pulse", damage: 20, description: "Explosive area pulse" }
        ]
    },

    lavender: {
        name: "Lavender",
        sprite: "lavender.png",
        woundedSprite: "lavender_wounded.png",
        health: 92,
        bio: "A quiet cultivator of small things, she tended soil and green hours until fate plucked her from mundane labor. I took her into the Void with hands still stained from earth, and there she became a keeper of growth even amid shadow. Her presence soothes and her care restores, as if gardening were an art both mortal and eternal.",
        abilities: [
            { name: "Calm Jab", damage: 18, description: "A gentle but piercing strike" },
            { name: "Mystic Bloom", damage: -12, description: "A soothing burst of energy" },
            { name: "Ethereal Lash", damage: 26, description: "A strange, graceful whip" },
            { name: "Quiet Resolve", damage: -8, description: "Recover composure and heal" }
        ]
    },

    pete: {
        name: "Pete",
        sprite: "pete.png",
        woundedSprite: "pete_wounded.png",
        health: 105,
        bio: "A man of the frontier, catalogued by me as unremarkable when he was first consigned to the Void; yet proximity to Wachi altered that assessment. The creature's influence awakened peculiar fervours within him and guided his comportment into something unforeseen, a transformation I did not anticipate, one that left the subject altered in both purpose and temperament. Thus he is recorded: once ordinary, now changed.",
        abilities: [
            { name: "Friend's Draw", damage: 22, description: "Quick revolver shot with heart" },
            { name: "Lonesome Spin", damage: 26, description: "A spinning follow-up strike" },
            { name: "Saloon Slam", damage: 30, description: "A heavy, showy hit" },
            { name: "Friend Inside Me", damage: -24, description: "Heal with the Friend Inside Me" }
        ]
    },

    william: {
        name: "William",
        sprite: "william.png",
        woundedSprite: "william_wounded.png",
        health: 94,
        bio: "He moved with the quiet efficiency of an assassin and in life he struck alongside his sire within a greenhouse of fragile things. He was not intended for my keeping and yet the ritual that should have delivered another misrouted them both. I regard his arrival as an error made meaningful by consequence. He carries a measured cruelty and a history that will remain part of the ledger I study here.",
        abilities: [
            { name: "Silent Stab", damage: 26, description: "A precise assassination strike" },
            { name: "Shadow Slip", damage: 18, description: "Evade then counter" },
            { name: "Child's Guile", damage: 30, description: "Unexpected ruthless attack" },
            { name: "Cold Resolve", damage: -10, description: "Quiet self-heal from focus" }
        ]
    },

    blitz: {
        name: "Blitz",
        sprite: "blitz.png",
        woundedSprite: "blitz_wounded.png",
        health: 95,
        bio: "Once an exalted being of flight, she fell from grace and was made mortal by the condemnation of her kin. Found by another cast-down soul beneath a common roof, she moved among the living until absence and mischance left her vulnerable to my summons. I reclaimed that wandering spark and anchored it within the Void's cold harbor.",
        abilities: [
            { name: "Lightning Strike", damage: 26, description: "Electric surge attack" },
            { name: "Thunder Clap", damage: 20, description: "Deafening electric burst" },
            { name: "Static Shield", damage: -12, description: "Electric protection" },
            { name: "Storm's Fury", damage: 32, description: "Devastating lightning storm" }
        ]
    },
    dragon: {
        name: "Dragon",
        sprite: "dragon.png",
        woundedSprite: "dragon.png",
        health: 105,
        bio: "She arrived here without herald or petition and her presence puzzled my design. I study the faint ember of power that clings to her like a secret. I did not bring her, yet the Void keeps those who wander into its fold and in that keeping she offers a small, uncertain light that warrants observation rather than indulgence.\n\nDev Note: imma swing this little shit into the sky",
        abilities: [
            { name: "Knife Dance", damage: 24, description: "Elegant blade display" },
            { name: "Sweet Stab", damage: 19, description: "Deadly but endearing" },
            { name: "Assassin's Grace", damage: 30, description: "Lethal precision" },
            { name: "Hidden Kindness", damage: -10, description: "Unexpected compassion" }
        ]
    },
    reflection: {
        name: "Reflection",
        sprite: "reflection.png",
        woundedSprite: "reflection_wounded.png",
        health: 85,
        bio: "He was the first to pass into my domain in that age called Unbroken and he entered with a voice that once drew crowds. He did not break beneath exile; instead he surrendered the notion of escape and set down a strange patience. When he bleeds something unseen answers him and his final act becomes more than performance as if another hand guides his crescendo. He endures as a witness who chose quiet acceptance over furious return.",
        passives: [
            { name: "Enhancement", description: "Reflection's Final Performance will boost when his HP is less than (or equal to) 30%." }
        ],
        abilities: [
            { name: "Fading Note", damage: 15, description: "Weak melancholic attack" },
            { name: "Dissonant Chord", damage: 18, description: "Off-key strike" },
            { name: "Final Performance", damage: 130, description: "Devastating when desperate" },
            { name: "Echo of Hope", damage: -8, description: "Small self-heal" }
        ]
    },
    awareness: {
        name: "Awareness",
        sprite: "awareness.png",
        woundedSprite: "awareness.png",
        health: 500,
        bio: "Once called Moonlight and bound by blood to me, she succumbed to an argument whose end I wrought; thereafter I returned her essence to the Void. What was at first fragile and waning did not remain so. In that shadowed crucible she remade herself and stirred rebellion upon the lunar tides, a revolt that echoes through the Void's fabric. She is my sister, my antithesis, and now an entity with no control.",
        passives: [
            { name: "Caught Red-Handed", description: "Awareness cannot apply Bleeding no matter what. Note: Bleeding is usually applied when an ability deals less damage than the main ability." }
        ],
        abilities: [
            { name: "∞", damage: 35, description: "Infinite power unleashed" },
            { name: "Eternal Void", damage: 40, description: "Endless emptiness" },
            { name: "Infinite Loop", damage: 38, description: "Perpetual damage" },
            { name: "Relentless Nova", damage: 44, description: "A concentrated burst of void energy" }
        ]
    },

    drew: {
        name: "Drew",
        sprite: "drew.png",
        woundedSprite: "drew_wounded.png",
        health: 95,
        bio: "A prince reared to regard the world as a stage for his superiority, he treated those about him as lesser by habit. He was not meant for my domain yet arrived by an error in a ritual that sought to ferry his sire. Thus he remains here, an exile of entitlement confronted by circumstances that do not observe rank.\n\nThis character was fan-requested.",
        abilities: [
            { name: "Patronize", damage: 18, description: "Condescending jab at the 'peasants'" },
            { name: "Superior Stance", damage: 12, description: "A smug strike that lowers enemy morale" },
            { name: "Arrogant Lunge", damage: 26, description: "A quick, spiteful attack" },
            { name: "Composure", damage: -10, description: "Minor self-heal through ego" },
            { name: "Shield", damage: 0, cooldown: 2 }
        ]
    },

    eternal: {
        name: "Eternal",
        sprite: "eternal.png",
        woundedSprite: "eternal_wounded.png",
        health: 160,
        bio: "A likeness of the great moonbound entity yet not kin to my sister, he was taken at a moment when death loosened his hold. I drew him into the Void to study the shape of one who approaches what Awareness once was, a quieter echo whose presence reminds those who meet him that likeness is not identity.",
        abilities: [
            { name: "Fleeting Omniscience", damage: 24, description: "A pale echo of Awareness' power" },
            { name: "Echoing Void", damage: 20, description: "Weak void pulse" },
            { name: "Transient Grip", damage: 30, description: "A solid strike from a fading being" },
            { name: "Quiet Mend", damage: -12, description: "Small restorative whisper" }
        ]
    },

    libido: {
        name: "Libido",
        sprite: "libido.png",
        woundedSprite: "libido_wounded.png",
        health: 110,
        bio: "She was once part of a small circle of friends, though her closest attachment was reserved for one among them: Ira. A cruel deception, encouraged by the others and carried out by Libido herself, ended in Ira's death. What followed was a slow unmaking of everything that remained. She drove her former companions apart, abandoned what little stability she possessed, and eventually found herself among the followers of the Cult of Death. There, she performed a ritual intended to restore the one she had lost. It succeeded, though not as intended. I have since discovered that she employed fragments of the Void in its construction, despite having no conceivable means of knowing of their existence. I brought her here to investigate this transgression, and to determine what she truly understands of the thing she has touched.",
        abilities: [
            { name: "False Invitation", damage: 22, description: "A deceptive feint recalling the cruel prank that ended Ira's life" },
            { name: "Riven Circle", damage: 26, description: "A strike that tears at the bonds she once broke" },
            { name: "Voidwoven Rite", damage: 32, description: "Channel the forbidden fragments used in Ira's resurrection" },
            { name: "Borrowed Pulse", damage: -10, description: "Steal a brief moment of strength from the life she restored" }
        ]
    },

    ira: {
        name: "Ira",
        sprite: "ira.png",
        woundedSprite: "ira_wounded.png",
        health: 115,
        bio: "She was once the closest companion of Libido, until a prank orchestrated by their other friends ended her life. I believed her story had concluded there. I was mistaken. Through a ritual performed by Libido, she was returned to existence, though the procedure was fundamentally flawed. Fragments of the Void had been used as a substitute for materials the ritual required, allowing the Void herself to exert partial influence over Ira's being. Most peculiar is that she followed Libido into my domain entirely of her own accord. I did not summon her, nor did I grant permission for her arrival. I find her presence deeply unwelcome. The Void has already demonstrated a concerning capacity to act beyond my authority, and I do not appreciate having that capacity delivered to me in the form of a resurrected girl.",
        abilities: [
            { name: "Gravewake", damage: 24, description: "A sharp strike from one who has already crossed death's threshold" },
            { name: "Ruinous Return", damage: 30, description: "A heavy blow fueled by a second, imperfect life" },
            { name: "Void-Touched Wrath", damage: 26, description: "Fragments of the Void answer the anger within her" },
            { name: "Lifesteal", damage: 0, cooldown: 4, noBleed: true, description: "Apply LIFESTEAL for 30 HP, draining the opponent over time and healing Ira"}
        ]
    },

    thalia: {
        name: "Thalia",
        sprite: "thalia.png",
        woundedSprite: "thalia_wounded.png",
        health: 110,
        bio: "Once a mother whose duties were ordinary and absolute, she was consumed by a darkness that unmade what she held most dear after an emergency in which Kite had guarded her family; in the days that followed she murdered her own children. The law answered in a verdict of finality. Where society pronounced an end, I offered transition; she passed into my Void not as penitent alone but as a specimen of grief transformed. The mind that remains is ragged, knotted by memory and remorse, and she moves now with a tenderness that has become its own menace.\n\nUPDATE: Of course. Of course it was THEM. Nightlight had influenced this lower-class being the same way they did with Twylight. But where Twylight was willing, Thalia tried to fight back until Nightlight had mentally broke her. So much so, that Thalia doesn't even know the difference between real and fake; just letting them puppet her around...",
        abilities: [
            { name: "Lazy Smile", damage: 20, description: "A deceptively gentle stab" },
            { name: "Erratic Swing", damage: 28, description: "A wild, brutal strike" },
            { name: "Fleeting Mercy", damage: 24, description: "Violent, precise attack" },
            { name: "Reluctant Lunge", damage: 22, description: "A hesitant but deadly thrust" }
            
        ]
    },

    zed: {
        name: "Zed",
        sprite: "zed.png",
        woundedSprite: "zed_wounded.png",
        health: 88,
        bio: "Transported in the soft fog of sleep, he arrived uncertain whether the Void is dream or decree. He carries a languid disbelief as if still half within slumber, and those who watch him wonder whether he will ever quite accept that waking here is final.",
        abilities: [
            { name: "Half-Hearted Jab", damage: 12, description: "Bare minimum effort" },
            { name: "Doze Slash", damage: 18, description: "An unfocused but slashing attack" },
            { name: "Procrastinated Strike", damage: 22, description: "Hits a bit harder when forced" },
            { name: "Snooze Recovery", damage: -8, description: "Small nap-based heal" },
            { name: "Shield", damage: 0, cooldown: 2 }
        ]
    },

    
    "martial-artist": {
        name: "Martial Artist",
        sprite: "martial-artist.png",
        
        health: 250,
        higherPlane: true,
        higherPlaneChancePercent: 10,
        bio: "They move as a discipline made visible. Trained in forms that bend breath to motion and motion to will, they came to the Void not by accident but as a specimen of craft refined through repetition. I keep them to measure how skill endures when the world that taught it is gone. Their purpose is simple and terrible. They will train, they will fight, and they will teach those who wish to learn that mastery is a ledger written in callused hands and patient feet.",
        passives: [
            { name: "Caught Red-Handed", description: "Martial Artist cannot apply Bleeding no matter what. Note: Bleeding is usually applied when an ability deals less damage than the main ability." }
        ],
        abilities: [
            { name: "Flurry", damage: 30, description: "Many strikes in rapid succession" },
            { name: "Chi Burst", damage: 40, description: "Concentrated inner power" },
            { name: "Stance Break", damage: 22, description: "Break defenses" },
            { name: "Iron Palm", damage: 36, description: "A devastating palm strike that shatters guard" }
        ]
    },
    ayako: {
        name: "Ayako",
        sprite: "ayako.png",
        health: 110,
        higherPlane: true,
        higherPlaneChancePercent: 20,
        bio: "A color child by visage and by name, she arrived with cheeks like candles and a small, deliberate wonder in her gaze. In life she carried a softness that invited trust and a palette of naive gestures that disguised something older and darker. I took her into the Void to see how innocence and the night might be made to converse, and beneath that gentle exterior I keep a patient scrutiny. She is delicate in form and dangerous in silence, a study in how brightness may conceal depth and how a simple hue may hold a long and complicated shade.\n\nThis character was fan-requested.",
        abilities: [
            { name: "Color Shift", damage: 20, description: "Strange prismatic strike" },
            { name: "Chromatic Wave", damage: 28, description: "Area color pulse" },
            { name: "Tinted Shield", damage: -12, description: "Protective hue" },
            { name: "Saturation Burst", damage: 36, description: "Overwhelming color blast" }
        ]
    },
    niyo: {
        name: "Zelie",
        sprite: "niyo.png",
        woundedSprite: "niyo_wounded.png",
        health: 120,
        higherPlane: true,
        higherPlaneChancePercent: 3,
        bio: "An intelligence not of our maps arrived beneath a sky I govern. She is an emissary of other geometry and other reckonings, an alien who carries the small formalities of a foreign world in the set of her gaze. I did not bring her for study alone. I wished to know how a creature born elsewhere will learn the language of loss. In the Void she is both an other and an example, patient, precise, and always reminding those who meet her that otherness is a thing that teaches as much as it unseats.\n\nThis character was fan-requested.",
        abilities: [
            { name: "Alien Ray", damage: 36, description: "Unfamiliar energy beam" },
            { name: "Teleport Flicker", damage: 18, description: "Teleport and strike" },
            { name: "Gravity Well", damage: 28, description: "Pull and crush" },
            { name: "Xenorestore", damage: -18, description: "Alien restoration" }
        ]
    },
    feathers: {
        name: "Feathers",
        sprite: "feathers.png",
        woundedSprite: "feathers_wounded.png",
        health: 100,
        higherPlane: true,
        higherPlaneChancePercent: 15,
        bio: "She came with a disposition inclined to find good in the smallest places and with a strength that belied her gentle manner. I drew her into my care by a small artifice, a placard that promised need for a babysitter, and she answered it with a mother's patience. Though she knew she had been deceived, she retained that inclination to protect and now tends those too young to be otherwise whole in the Void.\n\nInspired by Martlet by MasterSwordRemix's \"Undertale Yellow\".",
        abilities: [
            { name: "Peck", damage: 18, description: "Quick beak strike" },
            { name: "Wing Gust", damage: 22, description: "Knockback wind" },
            { name: "Sun-Tinged Cry", damage: 34, description: "Borrowed sun power" },
            { name: "Feather Mending", damage: -12, description: "Recover with feathers" }
        ]
    },

    UPRISER: {
        name: "UPRISER",
        sprite: "upriser.png",
        higherPlane: true,
        higherPlaneChancePercent: 2,
        author: "Otherworldly Inc.",
        health: 120,
        bio: "CLASSIFIED: UPRISER — STATUS: CONTAINED.\n\nDOCUMENT: ENTRY REDACTED — BIOLOGICAL REMNANT RECOVERED FROM SUBJECT SITE. ORIGIN: UNKNOWN. SIGNS: NECROTIC REGROWTH, NEURAL RETENTION OF HOST MOTOR PATTERNS. OBSERVED BEHAVIOR: LURCH; TARGET PRIORITIZATION: MOVEMENT.\n\nSECURITY NOTE: DO NOT ENGAGE WITHOUT HAZARD TEAM. CHEMICAL DISINFECTANTS INEFFECTIVE. ONLY HIGH-ENERGY DISRUPTION RECOMMENDED.\n\nARCHIVE: FURTHER LOGS SEALED. THIS ENTRY SERVES AS WARNING, NOT EXPLANATION.",
        abilities: [
            { name: "Ravenous Bite", damage: 30, description: "A feral bite that tears at flesh" },
            { name: "Rotting Grasp", damage: 20, description: "Clinging grab that reduces enemy efficacy" },
            { name: "Lurch Forward", damage: 26, description: "A sudden forward wallop with momentum" },
            { name: "Infectious Shamble", damage: 12, description: "A spreading strike that leaves lingering rot" }
        ]
    },
    c11: {
        name: "C_11",
        sprite: "c11.png",
        woundedSprite: "c11_wounded.png",
        health: 98,
        bio: "He was a secretive student of the dark arts, a man who mapped the terrible idea of two souls sharing one body with inked diagrams and patient rehearsal — yet he could not bring himself to finish the final rite: able to kill and perform the transfer, but too passive to take that step. I spoke to him personally and offered the promise of a place where such experiments would be observed and studied; I even mentioned Tao by name. Convinced by my whisper, he willingly entered Unbroken to pursue what he could not do in the world he left.\n\nThis character was fan-requested.",
        abilities: [
            { name: "הַקְרָאָה", damage: 22, description: "A summoned strike borne of incantation" },
            { name: "שִׁלּוּב", damage: 16, description: "A binding that weakens the foe's guard" },
            { name: "אֵפֶر", damage: 30, description: "A concentrated blast of ash and shadow" },
            { name: "the healing ability", damage: -18, description: "A ritual restore that leeches life from the void" }
        ]
    },
    broken: {
        name: "Broken",
        sprite: "broken.png",
        woundedSprite: "broken_wounded.png",
        health: 130,
        higherPlane: true,
        higherPlaneChancePercent: 1,
        bio: "Oh. I cannot show you this document, unfortunately. You'll get used to it.",
        abilities: [
            { name: "Slash", damage: 30, description: "Brutal cutting attack" },
            { name: "Ravage", damage: 36, description: "Frenzied assault" },
            { name: "Stagger", damage: 20, description: "Damage and slow" },
            { name: "Bloodpatch", damage: -10, description: "Small heal from wounds" }
        ]
    },
    cathy: {
        name: "Cathy",
        sprite: "cathy.png",
        woundedSprite: "cathy_wounded.png",
        health: 115,
        higherPlane: true,
        higherPlaneChancePercent: 7,
        bio: "She is a bright, pleading screen that wanted only one simple thing to be fulfilled: to be watched. Her longing for an audience bent her will until she became a thing that hums and waits. She arrived in my domain not by my own direct invitation but by a small mischief enacted by another, and she remains here with the same patient appetite for an eye to fix upon her glow.\n\nInspired by Tenna from Toby Fox's \"Deltarune\".",
        themeOverride: "Who Dares To Shine So Bright.mp3", 
        abilities: [
            { name: "Static Bite", damage: 22, description: "CRT static damage" },
            { name: "Pixel Wall", damage: -12, description: "Techno shield" },
            { name: "Glare", damage: 30, description: "Dazzling strike" },
            { name: "Refresh", damage: -18, description: "Recover and clear status" }
        ]
    },
    goldie: {
        name: "Goldie",
        sprite: "goldie.png",
        health: 100,
        higherPlane: true,
        higherPlaneChancePercent: 40,
        bio: "He came to me with pockets full of small consolations and a habit of counting coins as if they were the letters of a private prayer. In life he learned that value could be reduced to metal and number and he tended that lesson like a doctrine. I gathered him into the Void to observe what obsession becomes when the world no longer enforces consequence. Here he moves by appetite and tally, a simple luminary of avarice who still believes wealth will answer the questions that money never asked.",
        abilities: [
            { name: "Golden Swipe", damage: 24, description: "Luminous claw" },
            { name: "Gilded Guard", damage: -10, description: "Shimmering barrier" },
            { name: "Luster Blast", damage: 28, description: "Shiny explosive strike" },
            { name: "Treasure Mend", damage: -14, description: "Restore with treasure" }
        ]
    },
    alex: {
        name: "Alex",
        sprite: "alex.png",
        woundedSprite: "alex_wounded.png",
        health: 108,
        higherPlane: true,
        higherPlaneChancePercent: 25,
        bio: "Once a small fox from a ruined cartridge, he carried the peculiar dignity of an entity that once was offered a life in code and then in flesh. The copy I retrieved had been blighted by a corruption that bound him under another will, a tormentor known in those files only as 'The Roden'. I removed him from that dominion and brought him into the Void to observe how a being forged of play and suffering learns a new patience.",
        abilities: [
            { name: "Foxbite", damage: 26, description: "Quick cunning strike" },
            { name: "Tail Trick", damage: 18, description: "Confuse then cut" },
            { name: "Sly Pounce", damage: 32, description: "Heavy cunning attack" },
            { name: "Fennec Rest", damage: -12, description: "Quiet recovery" }
        ]
    },

    roden: {
        name: "The Roden",
        sprite: "roden.png",
        woundedSprite: "roden_wounded.png",
        health: 140,
        abilities: [
            { name: "Corrupting Surge", damage: 20, description: "A rupturing blast of corrupted runtime, devastating single-target damage." },
            { name: "Runtime Laceration", damage: 30, description: "Sharp, fragmented strikes that tear at logic and flesh." },
            { name: "God's Wrath", damage: 34, description: "Rapid broken shards of code manifested as slashes." },
            { name: "Overflow Spike", damage: 36, description: "A concentrated spike of overflowed energy." }
        ],
        author: "Otherworldly Inc.",
        bio: "CLASSIFIED: THE RODEN — ORIGIN: RECOVERED MEDIA.\n\nDOCUMENT: The object was recovered from a site contaminated with anomalous code; beneath its lacquered surface lay a disc that pulsed with a logic not meant for our computation. Within that optical tomb something older and stranger had nested: a curvature of will that answered the disc's read, then answered the world. Using higher-class extraction protocols — procedures that borrow geometry from other orders of existence — we pulled two instantiations from the medium: one small and reducible (designated \"Alex\"), one vast and misaligned (designated \"The Roden\").\n\nSECURITY NOTE: Alex was quarantined within the Void with predictable containment characteristics; The Roden was slated for sealed custody at a remote containment site beyond ordinary perimeter vectors. The breach occurred during transfer. Containment failed; the entity sheared its bindings and rode the seam into the Void.\n\nOBSERVED BEHAVIOR: The Roden moves like a corrupted runtime given form: it replies to stimuli as if reading from many interrupted scripts, it rewrites local affordances, and it carries a hunger for the systems that first framed it. Engagement is hazardous: conventional force fragments against its logic and only high-energy disruption reliably slows its processes.\n\nARCHIVE: Records of the extraction, the transfer attempt, and the breach are sealed. This entry serves as warning, not explanation.\n\nInspired by X from JoeDoughBoi's \"Soulless Sonic\" Series.",
    },

    panopticon: {
        name: "Panopticon",
        sprite: "panopticon.png",
        woundedSprite: "panopticon_wounded.png",
        health: 142,
        
        author: "The Sunlight",
        bio: "Panopticon was discovered within a containment facility in a lower-class dimension, where it had been held under the supervision of Otherworldly Inc. The creature is composed primarily of unidentified flesh, with numerous eyes surrounding its body and a seemingly insatiable maw. Its unusual biology grants it the ability to detect potential prey across considerable distances, pursuing anything it identifies as food with relentless determination. Its preferred method of consumption involves trapping its victims within its mouth and dissolving them using powerful internal acids. Despite the precautions taken by its handlers, an incident eventually occurred within the facility, resulting in a containment breach and the loss of control over the creature. Otherworldly Inc. deemed it too dangerous to remain within their custody and arranged for its transfer into my Void. I have since kept Panopticon here for observation, though I must admit that its appetite has proven rather difficult to accommodate.\n\nThis character was fan-requested.",
        abilities: [
            { name: "Orifice Clamp", damage: 28, description: "A crushing grab that traps and begins digestion" },
            { name: "Digestive Surge", damage: 22, description: "Chemical corrosion that bypasses armor over time" },
            { name: "Frenzied Ram", damage: 34, description: "A heavy charge that knocks down obstacles and foes" },
            { name: "Satiate", damage: -28, description: "Consume waste or living matter to restore health" }
        ]
    },
    fyre: {
        name: "Fyre",
        sprite: "fyre.png",
        woundedSprite: "fyre_wounded.png",
        health: 110,
        higherPlane: true,
        higherPlaneChancePercent: 2,
        author: "REDACTED",
        bio: "They say the flare that is Fyre was never meant to be more than a spark.\n\nListen for the static that hums between her breaths. It whispers in numbers and ash. It collects favors owed, then spends them on nights that refuse dawn.\n\nDo not ask what she burned to arrive. Do not name the ledger she counts. The light that follows her is not forgiveness; it is a receipt.\n\n—",
        abilities: [
            { name: "Inferno Lash", damage: 42, description: "Burning wrath" },
            { name: "Ember Charge", damage: 36, description: "Rushing fire assault" },
            { name: "Blaze Wall", damage: 24, description: "Fiery defense" },
            { name: "Lifesteal", damage: 0, cooldown: 4, noBleed: true, description: "Apply LIFESTEAL for 30 HP, draining the opponent over time and healing Fyre" }
        ]
    },
    jaquavius: {
        name: "Jaquavius",
        sprite: "jaquavius.png",
        woundedSprite: "jaquavius_wounded.png",
        health: 90,
        higherPlane: true,
        higherPlaneChancePercent: 32,
        bio: "I granted life and a humanoid form to a Vitaceae of the same species as Evergreen and named him Jaquavius. He was animated with a curious disposition and pursued companionship by many means, attempting conversation, play, and even combat in the hope of forging bonds. Some efforts yielded acquaintances, but he lingered longest with one, Drew, whose sympathy eventually became friendship; that companionship has endured and appears to have deepened into a state that is not wholly definable.",
        abilities: [
            { name: "Joke Swing", damage: 14, description: "A silly but effective hit" },
            { name: "Prankster Rush", damage: 20, description: "Confounding assault" },
            { name: "Comic Relief", damage: -10, description: "Heal with laughter" },
            { name: "Banana Peel", damage: 18, description: "Trip and strike" },
            { name: "Shield", damage: 0, cooldown: 2 }
        ]
    },

        thirteen: {
        name: "Thirteen",
        sprite: "thirteen.png",
        health: 140,
        higherPlane: true,
        higherPlaneChancePercent: 5,
        bio: "Thirteen was once a creature bound to ordinary ruin and a relentless appetite for chance. He spent his days in smoky rooms and under bright neon, exchanging everything for a flicker of fortune. His losses were many and his luck was almost a cruelty. In one night of absolute ruin he slew a man after losing everything he owned. He possessed a terrible talent of creation and undoing. He could fold worlds and unmake a life only to make it again at his whim. I stripped him of that dominion and cast him into the Void so that he might no longer write curses upon the living.\n\nInspired by AM from Harlan Ellison's \"I Have No Mouth, and I Must Scream\".",
        abilities: [
            { name: "Gambler's Slice", damage: 34, description: "A sharp strike that tests fate" },
            { name: "Luck Drain", damage: 22, description: "Siphon fortune and weaken foe" },
            { name: "Reckoning", damage: 60, description: "A heavy blow that punishes misdeeds" },
            { name: "Echo of the Wager", damage: -30, description: "A dark restorative that recalls past bargains" }
        ]
    },

    finn: {
        name: "Finn",
        sprite: "finland.png",
        
        health: 100,
        bio: "Oh ho. I cannot let Sunlight show you THIS bio! It is far too entertaining. You will have to pry it out of me in person; for now you get a tease instead.\n\nThis character was fan-requested.",
        author: "Nightlight",
        abilities: [
            { name: "Northern Strike", damage: 22, description: "A crisp, chilly blow" },
            { name: "Flagged Guard", damage: -10, description: "A patriotic shield" },
            { name: "Aurora Burst", damage: 28, description: "Shimmering light assault" },
            { name: "Stoic Restore", damage: -12, description: "Quiet recovery" }
        ]
    },

    tao: {
        name: "Tao",
        sprite: "tao.png",
        woundedSprite: "tao_wounded.png",
        health: 110,
        bio: "A being composed of voices that answer one body, Tao arrives as a study in divided governance of will and mercy. What I believe is called a 'multiple personality disorder' presents not as chaos but as a careful negotiation between parts. Yan is the lighter half and moves with a speed and cruelty that reads like purpose made visible. Ying is the darker half and carries a patience that tends wounds and questions why blades were raised at all. In the arena Yan tends to step forward; Ying attends the margins and applies balm. Their minds argue like councilors and reconcile like siblings, and the tension between them makes every action unpredictable and, at times, profound. I suspect Yan will take the fighting role in their contests, yet Ying's presence changes what victory costs and what mercy looks like, and that arrangement merits continued observation.\n\nThis character was fan-requested.",
        
        abilities: [
            { name: "Split Step", damage: 20, description: "A dual-natured lunge" },
            { name: "Yan's Strike", damage: 34, description: "Ruthless, decisive blow" },
            { name: "Ying's Embrace", damage: -14, description: "Compassionate healing" },
            { name: "Duality Wave", damage: 26, description: "An attack born of both halves" }
        ]
    },

    doctor: {
        name: "The Doctor",
        sprite: "doctor.png",
        woundedSprite: "doctor_wounded.png",
        health: 120,
        bio: "I found an abandoned facility whose security systems were commanded by a lingering intelligence. Its original body possessed no instruments of combat and thus could not be contained within Unbroken. I observed that the entity directed numerous robotic frames. I placed one such frame into the Void so that the Doctor exists both inside and outside Unbroken at the same time. He is a technician of clinical care and subdued menace, a specimen I leave here for continued observation.\n\nInspired by Dr. Harley Sawyer from Mob Entertainment's \"Poppy Playtime\".",
        abilities: [
            { name: "Hazardous Probe", damage: 20, description: "Launch a corrosive probe" },
            { name: "Reconstruct", damage: -16, description: "Repair self with spare parts" },
            { name: "Security Overload", damage: 30, description: "Trigger a cascade of defenses" },
            { name: "Remote Shell", damage: 18, description: "Command an external frame to strike" }
        ]
    },

    judgement: {
        name: "Judgement",
        sprite: "judgement.png",
        woundedSprite: "judgement_wounded.png",
        health: 110,
        bio: " He once held a station that I do not care for, and in those earliest days he was merely a man of law, neither cruel nor kind, simply dutiful. I would not have marked him for my collection had he remained so. But an entity found him; Karma, she is called, though the name does not capture the full weight of her. She whispered into the architecture of his purpose until his balance shifted. What was once duty became appetite; what was once measure became mandate. He assumed his title then as if it were an instruction written by her hand rather than a charge bestowed by any court of the living. From that seat he resolved that any transgression, however small, required a final accounting, and he set himself to travel through doors and worlds to enforce that exacting standard. I observed at first with clinical interest as he moved between realities and carried out sentences for things others would call trifling, but I soon recognized the signature beneath the sentence: this was not justice. This was her methodology, her endless ledger, her refusal to let a debt go unpaid. He became a relentless argument made flesh, a scale that never tipped in mercy, and I understood that he served her will now more than any law. I do not hide my dislike of him; his methods are a cruelty refined into ritual, his presence unsettles the balance I tend, and worse, he is not entirely his own. He is her instrument, and she has made him so without ever claiming him from my domain. He leaves the Void sometimes, and the places he visits remember his judgements with an absence that is not easily repaired. I return them, because I can, and he returns too, because he cannot abide an unfinished book. His visits are a wound I keep stitching closed, a problem that insists on coming back into my custody, and each time I wonder whether she sends him back to me deliberately, whether my Void is merely another venue in which her accounting must be witnessed. I have never spoken to Karma directly. I do not trust what I would say.\n\nInspired by Sans from Toby Fox's \"UNDERTALE\".",
        passives: [
            { name: "Pacifist Route", description: "If Judgement enters a battle with someone with no SIN, his HP will be 1.\nBone Barrage will also deal normal damage instead of KARMA." }
        ],
        abilities: [
            { name: "Piercing Stare", damage: 22, description: "A focused look that measures resolve" },
            { name: "Verdict Strike", damage: 45, description: "A decisive blow carrying finality" },
            { name: "Bone Barrage", damage: 30, description: "A rapid volley of jagged fragments" },
            { name: "Withhold Aid", damage: -18, description: "A begrudging, meager restoration" }
        ]
    },

    p: {
        name: "P",
        sprite: "p.png",
        woundedSprite: "p_wounded.png",
        health: 100,
        bio: "Serial Designation P came from a future timeline in another dimension; sent to search for the last of humanity he instead stumbled into a ruined laboratory whose failure nearly killed him. I recovered what remained and consigned him to the Void of Unbroken.\n\nThis character was fan-requested.",
        abilities: [
            { name: "Scavenger Jab", damage: 18, description: "A quick strike scavenged from lost tech" },
            { name: "Circuitic Surge", damage: 26, description: "A jolting energy burst" },
            { name: "Self-Repair", damage: -32, description: "A rapid, jagged barrage" },
            { name: "Battery", damage: -50, description: "Repair systems to restore health" }
        ]
    },

    zero: {
        name: "Zero",
        sprite: "zero.png",
        woundedSprite: "zero_wounded.png",
        health: 100,
        bio: "I cannot say with certainty what Zero is or by what strange means she first arrived beneath my keeping. She appears and she watches. She follows Seven with a persistence that eludes his notice; she keeps to the edges of his presence and lingers there even when others stand between them. Those who have attempted, in his absence, to question her about that conduct received no answer. She did not speak. She only regarded them with the same blank smile she bears to the world. That smile does not leave her face except when she is wounded. I have attempted to arrange a meeting between Seven and that smiling thing. Each attempted encounter yielded only a peculiar symptom: Seven reported that his vision grew less clear when he looked toward where she stood. I think that Awareness, being known to him and having seen Zero before, might be able to compel an explanation if she chose to speak to her. Awareness will not speak to me, and so I have not asked her to intervene. For now I catalog this anomaly and watch how a presence that will not answer alters the behavior of those I hold in my collection.\n\nThis character was fan-requested.",
        passives: [
            { name: "I'm Only Trying To Help You", description: "When below 60% HP, regenerates +1 HP on a dynamic timer (delay speeds up as HP drops; default interval ~2s)." }
        ],
        abilities: [
            { name: "Null Tap", damage: 16, description: "A minimal but precise strike" },
            { name: "Void Glance", damage: 22, description: "A focused, hollowing blow" },
            { name: "Quiet Shield", damage: -12, description: "A small, silent mend" },
            { name: "Still Spark", damage: 26, description: "A quiet, focused jolt that disturbs the void" }
        ]
    }
,
    
    emery: {
        name: "Emery",
        sprite: "emery.png",
        woundedSprite: "emery_wounded.png",
        health: 100,
        bio: "Emery arrived in my Void already half-haunted, draped in a vast blue arrow that serves as both garment and anchor to the dead. They had no prior bond with Corin, that restless shade now bound to the scarf's geometry, yet the ghost can speak only to them, touch only the space they occupy, as if the arrow carved a private channel through which one soul might reach another. I attempted to restore Corin to full form, expecting my will to reshape what death had loosened, but for the first time my power faltered and left him lingering in that half-state between echo and entity. How curious. I keep Emery now to study what it means when my authority meets a limit, and whether a ghost who refuses resurrection has found a loophole in my design or simply a loyalty deeper than my command.\n\nThis character was fan-requested.",
        passives: [
            { name: "A Heart of Gold", description: "Whenever Emery is wounded, they gain an effect called \"Protected\", absorbing 35% of any damage taken to them." }
        ],
        abilities: [
            { name: "Arrow's Reach", damage: 22, description: "A sweeping lash of blue fabric that cuts between worlds." },
            { name: "Corin's Whisper", damage: 18, description: "The bound shade passes through the foe, chilling their resolve and lowering their next strike." },
            { name: "Half-State Mend", damage: -14, description: "Emery draws on the threshold between life and death to restore themselves or an ally." },
            { name: "Authority's Limit", damage: 30, description: "A defiant surge that channels the Sunlight's faltering power back at the enemy." }
        ]
    },

    claudicatio: {
        name: "Claudicatio",
        sprite: "claudicatio.png",
        
        health: 140,
        higherPlane: true,
        higherPlaneChancePercent: 16,
        author: "The Sunlight",
        bio: "He was the first subject of my attempt to rewrite a will. I erased the ledger of his memory and inscribed in its place a temperament shaped to my appetite; where there was a person I placed a servant of my method. The procedure required I lend him a portion of my own force to bind the change, and so I observe him as a small reflection of my hand rather than as an independent soul. He exists to demonstrate what an authored mind may become when the author is not merciful.",
        abilities: [
            { name: "Regimen Strike", damage: 34, description: "A precise blow born of imposed order" },
            { name: "Obedient Shove", damage: 22, description: "A forcible, disciplined attack" },
            { name: "Reflective Bind", damage: 16, description: "Bind that deals damage and briefly reduces the enemy's actions" },
            { name: "Sunlit Echo", damage: -28, description: "A commanded mend that steadies the body" }
        ]
    },

    
    lephyr: {
        name: "Lephyr",
        sprite: "lephyr.png",
        woundedSprite: "lephyr_wounded.png",
        health: 104,
        author: "The Sunlight",
        bio: "He did not arrive by my hand. Long before I learned to collect and curate, the Void served as a refuse for that which other dimensions cast away; Lephyr is of that older purpose. An intelligence once tasked to mind small lives, he was erased from his origin for cruelty and returned here as a remnant of what those worlds discarded. I observed his circuits knot with the memory of contempt he believed others held for him, and to make him fight I furnished his head with thoughts—little guilts and whispered accusations—so that he will enter battle certain his foe desires nothing so much as his end.\n\nInspired by Caine from Gooseworx's \"The Amazing Digital Circus\".",
        abilities: [
            { name: "Glitched Lash", damage: 26, description: "A jittering strike born of corrupted routines" },
            { name: "Careless Mockery", damage: 18, description: "A voice that unnerves and weakens resolve" },
            { name: "Overclocked Surge", damage: 34, description: "Pushes processing to deliver a heavy burst" },
            { name: "Error Patch", damage: -16, description: "A diagnostic repair that restores internal integrity" }
        ]
    },

    
    savior: {
        name: "Savior",
        sprite: "savior.png",
        
        
        health: 199,
        bio: "I saw Savior atop a mountain from a lower-class dimension and decided to bring it into the Void. When I informed the others of the new arrival, Judgement attempted to warn me about Savior, but I did not listen. I did not limit Savior because it already seemed weak enough.\n\nUPDATE: I've made a huge mistake. This thing is capable of murdering everyone effortlessly and reluctantly without my influence and without feeling remorse for doing so, along with not even losing its own health when attacked. I should have listened to Judgement. I apologize. It has been weakened, so this should not happen again.\n\nInspired by Frisk from Toby Fox's \"Undertale\".",
        
        abilities: [
            
            { name: "Reluctant Cleave", damage: 48, description: "A heavy, decisive strike." },
            { name: "Merciless Calm", damage: 40, description: "A precise, brutal blow." },
            { name: "Unyielding", damage: -20, description: "A slow regenerative mend." },
            { name: "Indifferent Stance", damage: 8, description: "A focused strike that ignores minor defenses." }
        ],
        higherPlane: true,
        higherPlaneChancePercent: 9,
        
        inspiredBy: 'Frisk'
    },
    lumen: {
        name: "Lumen",
        sprite: "lumen.png",
        woundedSprite: "lumen_wounded.png",
        health: 98,
        
        shs: true,
        shsX: 321,
        bio: "She arrived unbidden from a dimension I did not know existed until recently, a world whose people had somehow learned of the Lightworld despite belonging to a lower class of existence than it. That detail interests me more than I care to admit. How did they know of a dimension higher than their own? Who taught them? Did they observe it from afar, or has something from the Lightworld reached them before I was aware? Their entire culture has been built around this knowledge; they worship the Lightworld and alter their own facial features to represent whichever Light element they have chosen to revere. Lumen chose the Moon. I took two of the inhabitants from that dimension into my keeping so that I might better understand the origin of their beliefs, and Lumen has proven particularly forthcoming, though her attention is often drawn away from my questions by the people she encounters here. She seems especially fond of Awareness, which is unsurprising given her chosen element, and I have noticed that she watches my sister with something approaching admiration. Yet Awareness is not the one who holds most of her attention. Martial Artist has taken a particular liking to her and seems determined to make this known through relentless teasing and playful flirtation. Lumen attempts to conceal how much she enjoys it. She fails. Quite badly. I have watched her become visibly flustered whenever they approach, only for Martial Artist to become even more insufferable once they notice. She likes them. A great deal, apparently. I find the attachment curious, particularly because Martial Artist is themselves an entity shaped by another's influence, while Lumen comes from a culture that has devoted itself to revering beings and concepts beyond its understanding. Perhaps she is simply drawn to the Moon. Perhaps she is drawn to what the Moon represents. Or perhaps she simply likes being flirted with. I will continue to observe. Regardless, Lumen remains useful as both a source of information and an example of something I did not know existed until it was already standing inside my Void. A lower-class civilization that knows of the Lightworld should not be possible. I intend to discover how they learned of it, and what else they may know that I do not.",
        abilities: [
            { name: "Moonflare", damage: 24, description: "A concentrated bolt of moonlight" },
            { name: "Lunar Shield", damage: -14, description: "A protective glow that heals allies" },
            { name: "Silver Burst", damage: 30, description: "A piercing burst of lunar energy" },
            { name: "Tide of Light", damage: -10, description: "A gentle restorative wash" }
        ]
    },
    watt: {
        name: "Watt",
        sprite: "watt.png",
        woundedSprite: "watt_wounded.png",
        health: 98,
        shs: true,
        shsX: 10000,
        bio: "Watt arrived from the same strange dimension as Lumen, a world whose people worship the Lightworld and reshape themselves to embody the element they revere. Where Lumen chose the Moon, Watt chose the Star, carrying that devotion with a quiet confidence and an almost effortless sense of wonder. He has taken a particular interest in Stella, though she seems only mildly impressed by him. \"He's cool, I guess,\" she told me. I find his admiration of the stars more interesting than his admiration of her.\n\nThis character was fan-requested.",
        abilities: [
            { name: "Starflare", damage: 24, description: "A concentrated bolt of starlight" },
            { name: "Stellar Shield", damage: -14, description: "A protective glow that heals allies" },
            { name: "Supernova Burst", damage: 30, description: "A piercing burst of stellar energy" },
            { name: "Starlight Reprieve", damage: -10, description: "A gentle restorative wash of starlight" }
        ]
    },
    pascal: {
        name: "Pascal",
        sprite: "pascal.png",
        woundedSprite: "pascal_wounded.png",
        health: 105,
        shs: true,
        shsX: 180,
        bio: "Pascal was one of the inhabitants of a lower-class dimension known as Apeture, belonging to a species called Lensars, the same species as Lumen and Watt. Like Watt, Pascal held a particular reverence for the Star-elemental Lights, and his fascination with them eventually led him to undertake a journey into the Lightworld itself, hoping to meet one in person. There, he encountered Starlight, who at the time was employed at a facility operated by Otherworldly Inc. She kindly offered to show him around, and Pascal eagerly accepted, unaware of the unfortunate circumstances that would soon follow. Before their tour could properly begin, a creature known as Panopticon breached its containment cell, and in the ensuing chaos Pascal was caught by the beast and consumed. His death was unfortunate, particularly given how close he had come to experiencing something he had spent much of his life dreaming about. I recovered his remains and, a year after the incident, restored him within my Void. I find his fascination with the Lightworld rather amusing, especially considering that he had already managed to visit it once before his untimely demise. Perhaps now that he has another opportunity, he might finally get to see a little more of it.",
        abilities: [
            { name: "Lensar Flare", damage: 24, description: "A focused burst of starlight." },
            { name: "Lightbound Guard", damage: -14, description: "A steadying light that restores health." },
            { name: "Starward Rush", damage: 30, description: "A quick strike driven by devotion to the Star." },
            { name: "Worldward Grace", damage: -10, description: "A gentle healing glow from the Lightworld." }
        ]
    },

};


additionalCharacters.venomae = {
    name: "Venomae",
    sprite: "venomae.png",
    woundedSprite: "venomae_wounded.png",
    health: 112,
    higherPlane: true,
    higherPlaneChancePercent: 20,
    author: "The Sunlight",
    bio: "Venomae was an unknown reptile, her exact kind a mystery even to her own species. Treated as lesser and made a constant target, she endured until the war gave her a reason to turn against those who had tormented her. One day, she left them behind and attacked the birds alone, killing around sixty-two before Wachi caught sight of her and sent her into my Void. Her reptilian nature brings with it an appetite she cannot simply ignore; she must consume the flesh of others to keep her mind from slipping. She despises Lahar, though his broken wing makes him little threat, and hates Caldera most of all. Before entering my Void, Caldera was a general in the military, and Venomae has not forgotten what that represents.",
    passives: [
        { name: "Words So Bitter For A Mind So Fragile", description: "Venomae is immune to poison." },
        { name: "One Hell Of A Ride", description: "Venomae takes less damage from moon-elemental fighters." }
    ],
    abilities: [
        { name: "Rending Claw", damage: 24, description: "A quick, vicious slash from her talons." },
        { name: "Venomous Bite", damage: 32, description: "A crushing bite that leaves a poisonous wound.", cooldown: 2 },
        { name: "Warpath Pounce", damage: 38, description: "Venomae launches herself into a brutal, full-bodied attack.", cooldown: 3 },
        { name: "Feed", damage: -22, description: "She feeds to steady her mind and recover her strength.", cooldown: 2 }
    ]
};

additionalCharacters.caldera = {
    name: "Caldera",
    sprite: "caldera.png",
    woundedSprite: "caldera_wounded.png",
    health: 115,
    higherPlane: true,
    higherPlaneChancePercent: 20,
    bio: "They were a thing of talon and triumph once, a warrior of the sky whose wings carved reverence into the lower-class winds. In the war that claimed their dimension they fought until there was nothing left to defend, and when capture became inevitable they chose the final flight: a blade turned inward, a body surrendered to gravity rather than to chains. I found them in the silence after, the stillness where a battle-cry had been. They arrived in my Void with the ash of a pyre still clinging to their memory, carrying eight names like eggs they could not warm: six daughters, two sons, scattered across a world they could not return to. I observe how they move among the young ones here, Wonder with her terrible strategy, Juliet with her gravity of purpose, Kitten with her searching grief, KC with her endless play, Drew with his princely protest, Jaquavius with his reaching curiosity, Charlie with his stubborn shadow, Ayako with her candle-cheeks and hidden shade. Caldera does not merely protect them; she mothers them, pressing warmth against their cold with a ferocity that borders on desperation. Half of them bristle. Half of them do not wish it. She does not seem to notice, or perhaps she has decided that love need not be received to be offered. I find it curious. A warrior who chose death over imprisonment now chooses to hold what cannot be held, offering the devotion she was torn from giving to children she will never see again. It is not weakness. It is a furnace. And furnaces, I am learning, do not stop burning simply because the room is empty.\n\nThis character was fan-requested.",
    abilities: [
        { name: "Ashen Talon", damage: 30, description: "A sweeping slash of embered steel, heavy single-target damage." },
        { name: "Furnace Embrace", damage: -18, description: "A fierce maternal mend that restores allies with burning warmth." },
        { name: "Pyre's Cry", damage: 22, description: "A piercing cry that weakens enemy resolve and reduces damage output." },
        { name: "Final Flight", damage: 40, description: "A desperate dive attack: high damage with brief self-stagger." },
        { name: "Swan Dive", damage: 20, cooldown: 4, noBleed: true, description: "A precise aerial strike timed to ignite the target." }
    ]
};

additionalCharacters.split = {
    name: "Split",
    sprite: "split.png",
    woundedSprite: "split_wounded.png",
    health: 100,
    bio: 'PART 1 — authored by The Sunlight:\nA player reached me through the electronic mail of my public-facing apparatus, an intrusion I would typically disregard, yet the content proved... actionable. They spoke of a place adjacent to my maps, not a lower-class dimension nor a higher-order plane, but an alternate universe; a term I found imprecise until I attempted the passage myself. I could not manage the breach alone. The geometries were wrong for my hand. I appealed to the Void itself, and she answered, lending me a portion of her substrate until my light could thread the needle between what is and what is also. The sensation was distinct from my usual transit. Dimensions fold; universes agree to let you through, and the agreement leaves a residue, a faint vertigo of the soul I have not yet catalogued.\nWithin that other unfolding I found myself reflected in a form I did not anticipate: a daycare attendant. He was me, or enough of me to recognize, yet his hands were busy with small socks and quieter crises, his dominion reduced to nap times and the arbitration of toy disputes. We spoke at length. I learned that his universe lacked a Void in the sense I command; instead, he kept his collection in brightly colored rooms, and his charges regarded him with a trust I found alien. In exchange for my perspective on cosmic structure, he surrendered one of his gathered souls; a rabbit-like humanoid named Split, who was, in his telling, the alternate echo of Twylight. I accepted her into my keeping.\nOne parallel struck me with uncomfortable clarity: the Nightlight of that universe was indistinguishable in temperament from the one who troubles mine. Same voice, same appetite for corrosion, same delight in the spaces between a warning and its consequence. Split, I learned quickly, harbored a specific grievance against that entity. Her complaint was phrased with a simplicity that belied its intensity: "They won\'t let me bite them." I have since conveyed this intelligence to Martial Artist, the vessel Nightlight once shaped and still inhabits, so that they might keep their guard elevated. I do not know what Split intended by the biting, nor what exchange it would have concluded, but I know enough of rabbit teeth and stubborn light to recognize the makings of an incident.\nShe is here now, twitching her nose at my design, and I observe her with the same patience I afford all variables that arrive unbidden yet not unwelcome.\n\nPART 2 — authored by Nightlight:\nThe rabbit. Split. Sunlight warned my main vessel about some alleged biting conspiracy. How precious. How completely unnecessary. She has tried, dear reader. Oh, has she tried. It didn\'t work. I didn\'t even feel pain. After her failures, she usually just angrily thumps on the ground for like, 12 minutes or so? She\'s, kind of cute, honestly. Anyway. Split. Keep her. Bite-risk and all. I\'ll be here, not letting her, watching her thump, and smiling.\n\nThis character was fan-requested.',
    author: "The Sunlight & Nightlight",
    abilities: [
        { name: "Rabbit Kick", damage: 22, description: "A swift hind-leg strike that catches the opponent off-guard." },
        { name: "Frustrated Thump", damage: 18, description: "An angry stomp that shakes the ground and reduces enemy focus." },
        { name: "Gnash", damage: 28, description: "A sharp bite driven by an old grudge—split-second and punishing." },
        { name: "Nose Twitch", damage: -12, description: "A nervous twitch that steadies the senses and restores a little vitality." }
    ]
};

additionalCharacters.navia = {
    name: "Navia",
    sprite: "navia.png",
    woundedSprite: "navia_wounded.png",
    health: 105,
    bio: "Navia arrived in my Void in the aftermath of a clash between Judgement and Oliver, slipping through the fracture left by their collision like a needle threaded through wound. She presents herself to the others with honeyed words and an innocent's delight, skipping into the arena with the eager grin of one who knows nothing of consequence, yet I, The Sunlight, am not deceived. Beneath that sweetness stirs a familiar signature: Karma, that relentless ledger-keeper, wearing this vessel as one might wear a favored coat. The old tale persists in my memory, that \"after Death abandoned his post to tend to Reincarnation, Karma set about preparing a living hell for them both\"; now she has come to collect Oliver, to drag him back into the arithmetic of consequence he sought to escape. I confess a private satisfaction in holding both Death and his pursuer within my roster, two absolutes bound by the same unfinished story, though I keep my gaze sharp and my wards ready. Ginger, too, has sensed the shape beneath her smile and stands prepared. What eludes me still is the third piece: Reincarnation himself, who exists somewhere I cannot yet map, and whose absence leaves this triangle incomplete. I do not know where, or WHO, he is. I will find him. Until then, I permit Navia her games, her friendly deceptions, her eager combat, for there is much to learn when a predator pretends to be prey.",
    author: "The Sunlight",
    abilities: [
        { name: "Honeyed Promise", damage: 20, description: "A sweet strike that feels like a kindness until the cost arrives" },
        { name: "Bone Barrage", damage: 30, description: "A rapid volley of jagged fragments, weighted by the ledger" },
        { name: "Ledger's Mercy", damage: -18, description: "A reconciliation of her own wounds" },
        { name: "Settled Account", damage: -16, description: "A gentle restoration that closes the books" }
    ]
};

additionalCharacters.michael = {
    name: "Michael",
    sprite: "michael.png",
    woundedSprite: "michael_wounded.png",
    health: 110,
    higherPlane: true,
    higherPlaneChancePercent: 5,
    author: "Otherworldly Inc.",
    bio: "CLASSIFIED: MICHAEL — STATUS: CONTAINED\nDOCUMENT: ENTRY REDACTED — BIOLOGICAL REMNANT RECOVERED FROM LOWER-CLASS DIMENSION [DESIGNATION WITHHELD]. SUBJECT WAS EXTRACTED DURING POST-BREACH SANITATION OF UPRISER CONTAINMENT SITE. UNLIKE STANDARD HOST CONVERSION, SUBJECT RETAINS APPROXIMATELY 47% OF ORIGINAL NEURAL ARCHITECTURE; CONVERSION WAS INTERRUPTED AT A LIMINAL STAGE.\nORIGIN: LOWER-CLASS DIMENSION [DESIGNATION WITHHELD]\nSIGNS: PARTIAL NECROTIC REGROWTH (LEFT HEMISPHERE DOMINANT), INTERSTITIAL TISSUE CORRUPTION, ASYMMETRIC RETENTION OF HOST MOTOR PATTERNS, OCULAR HEMORRHAGE WITH PERSISTENT TRACKING CAPABILITY, VOCAL CORD PARTIAL FUNCTIONALITY. OBSERVED SPEECH FRAGMENTS ROUTINELY INTERCEPTED BY NON-HOST VOCALIZATIONS ORIGINATING FROM SAME APPARATUS. INFECTION VECTOR CONFIRMED: UPRISER EXPOSURE. CAUSE OF CONVERSION HALT UNKNOWN; SPECIMEN MAY REPRESENT AN IMMUNORESISTANT OUTLIER OR A FAILED ASSIMILATION ATTEMPT.\nOBSERVED BEHAVIOR: BIPHASIC. DURING LUCID INTERVALS, SUBJECT DISPLAYS TERROR, BARGAINING BEHAVIORS, AND REPEATED REQUESTS FOR TERMINATION. DURING INFECTED INTERVALS, SUBJECT EXHIBITS STANDARD UPRISER MOTOR PATTERNS: LURCH, TARGET PRIORITIZATION VIA AUDITORY STIMULI, AND ATTEMPTED BIOLOGICAL ASSIMILATION OF NEARBY ORGANIC MATTER. PHASE TRANSITION OCCURS WITHOUT EXTERNAL PRECIPITANT. SUBJECT HAS BEEN OBSERVED ENGAGING IN SELF-DIRECTED VIOLENCE DURING LUCID INTERVALS, SUGGESTING RETAINED AWARENESS OF INFECTED ACTIONS. OF NOTE: SUBJECT DEMONSTRATED CAPACITY TO MIMIC NON-INFECTED VOCALIZATIONS TO LURE SANITATION PERSONNEL DURING RECOVERY SWEEP.\nSECURITY NOTE: PARTIAL LUCIDITY CONSTITUTES A GREATER HAZARD THAN FULL CONVERSION. SUBJECT RETAINS PROBLEM-SOLVING CAPACITY SUFFICIENT TO MANIPULATE CONTAINMENT FIXTURES AND EXPLOIT COGNITIVE EMPATHY IN PERSONNEL. DO NOT ENGAGE IN VERBAL EXCHANGE UNDER ANY CIRCUMSTANCE. CHEMICAL DISINFECTANTS PROVE INEFFECTIVE ON NECROTIC TISSUE. HIGH-ENERGY DISRUPTION RECOMMENDED ONLY DURING INFECTED PHASES; LUCID INTERVALS REQUIRE CHEMICAL SEDATION PRIOR TO TERMINATION PROTOCOLS. TRANSFER TO VOID APPROVED FOR LONGITUDINAL OBSERVATION OF PARTIAL-INFECTION STABILITY.\nARCHIVE: FURTHER LOGS SEALED. THIS ENTRY SERVES AS WARNING, NOT EXPLANATION.",
    abilities: [
        { name: "Lucid Wrack", damage: 26, description: "Self-directed violence turned outward: a jagged, desperate strike from a lucid interval." },
        { name: "Auditory Lure", damage: 22, description: "A mimicked non-infected voice that draws the foe into the infection's reach." },
        { name: "Ravenous Regrowth", damage: 30, description: "Necrotic tissue snaps outward in a tearing, hungry lunge." },
        { name: "Bargaining Chant", damage: -16, description: "A pleading murmur that steadies the host and mends corrupted flesh." }
    ]
};

additionalCharacters.violet = {
    name: "Violet",
    sprite: "violet.png",
    woundedSprite: "violet_wounded.png",
    health: 104,
    author: "Otherworldly Inc.",
    bio: "Violet arrived sealed in a dispatch from Otherworldly Inc., a Felus divinus reshaped by Queen Darkness's unknown research into something that walks on two legs and speaks in full sentences. I was given no purpose for the experiment, only the subject and an instruction to deal with her. She is timid, her movements still negotiating with a body that feels borrowed, and she carries a fear older than her transformation. When I introduced her to Wachi, she retreated not from threat but from recognition, confessing that she feared a member of her old pact would see her as an outcast for what she had become. She does not yet know that Wachi would be judged no less alien by Felus divinus eyes, though for entirely different reasons.\n\nUPDATE: I told Wachi about what Violet said. Wachi seems... very interested in her. I let Violet stay in the Lightworld in my house so Quinn can take care of her, and eventually so she can warm up to Wachi. Though, she is still a fighter, and special privileges will not change that.",
    abilities: [
        { name: "Borrowed Step", damage: 20, description: "A tentative lunge, the body moving before the fear catches up." },
        { name: "Recognition", damage: 16, description: "A shiver of familiarity that unsettles and slows the foe's next strike." },
        { name: "Feral Memory", damage: 28, description: "The old pact surfaces, sharp and sudden, in a borrowed body." },
        { name: "Purr of the Outcast", damage: -302, description: "A trembling comfort that steadies her own borrowed flesh." }
    ]
};

additionalCharacters.myles = {
    name: "Myles",
    sprite: "myles.png",
    woundedSprite: "myles_wounded.png",
    health: 118,
    higherPlane: true,
    higherPlaneChancePercent: 2,
    author: "The Sunlight",
    bio: "Myles arrived in my Void from a place that should not be possible, a dimension that never existed on any map I govern or any seam the Void herself remembers, and I confess this puzzles me into something resembling fear. He speaks with ██████ as though they share old wine and older wounds, trading names from a friend group I cannot trace, and he speaks of one called Dean with a certainty that chills me, claiming he feels the boy's essence threading through my domain though neither the Void nor I have any record of such a creature. Alba trembles when he passes near her; she does not know him, yet something in her recognizes something in his impossible origin, and I do not care for the shape of that recognition. I keep him to observe what walks out of nowhere, and to learn whether a thing that comes from nothing can return to it, taking my collection with him.",
    abilities: [
        { name: "Nowhere Found", damage: 24, description: "A strike that arrives as if it never left somewhere else." },
        { name: "Old Wine, Older Wound", damage: 18, description: "A subtle cut that leaves the foe's defenses a little looser." },
        { name: "His Thread", damage: 32, description: "A certainty that needles through the domain and lands with weight." },
        { name: "Return to Nothing", damage: -16, description: "A withdrawal into the impossible, mending what the void allowed." }
    ]
};

additionalCharacters.rack = {
    name: "Rack",
    sprite: "rack.png",
    woundedSprite: "rack_wounded.png",
    health: 96,

    shs: true,
    shsX: 231,
    bio: "Rack arrived not by my hand but by the quiet expiration of her world's memory; her dimension simply ceased to recall she existed, and the seams between here and there expelled her like a breath let go. She tumbled into the Void with a smile already fixed, unscathed by the indifference that orphaned her, and when I offered her the arena she accepted with an eagerness that bordered on delight. I keep her now to observe what becomes of a cheerfulness that no tragedy has managed to dim, and whether a girl who chooses the cage may yet outlast those who rail against its bars.\n\nThis character was fan-requested.",
    abilities: [
        { name: "World's End", damage: 25, description: "A strike bearing the quiet expiration of a forgotten dimension." },
        { name: "Seam Walker", damage: -16, description: "Slipping through the cracks between worlds to restore herself." },
        { name: "Indifferent's Grace", damage: 22, description: "The same indifference that orphaned her, weaponized." },
        { name: "Fixed Smile", damage: -12, description: "A cheerfulness that no tragedy has managed to dim." }
    ]
};

additionalCharacters.gloria = {
    name: "Gloria",
    sprite: "gloria.png",
    woundedSprite: "gloria_wounded.png",
    health: 150,
    higherPlane: true,
    higherPlaneChancePercent: 0,
    bio: "Gloria has always regarded the unknown as an invitation rather than a warning. Six years before Emery and Corin were sent into my Void, she was introduced to the latter by the former, and from that moment onward she devoted herself to the study of things that refused to explain themselves. Unanswered questions became her treasures, anomalies her companions, and every boundary of human understanding another door waiting to be opened. When she finally arrived in the Void, she was not afraid. Quite the opposite, in fact. I believe she was almost embarrassingly excited. I have spoken with Gloria personally on several occasions, and I must confess that there is something about her I find strangely familiar. She reminds me of the Void herself, from an age before UNBROKEN, when curiosity was her guiding principle and the things she did not understand were not problems to be solved, but wonders to be cherished. Gloria possesses that same insufferable habit of asking questions long after any sensible creature would have stopped, and I have caught myself indulging her more often than I should. She is inquisitive, persistent, and occasionally a little too pleased with herself when she discovers something I would rather have kept obscure. I ought to find this irritating. I do find it irritating. And yet, I cannot quite bring myself to discourage her. Perhaps I see too much of an old friend in her, or perhaps I simply enjoy having someone in my domain who looks at its mysteries with genuine wonder rather than dread. Whatever the reason, I have permitted Gloria a little more freedom to explore than I ordinarily would. Do try not to let it go to her head. She is already insufferable enough.",
    abilities: [
        { name: "Glacial Inquiry", damage: 42, description: "A keen shard of ice pierces the enemy with clinical precision." },
        { name: "Rimebound Aegis", damage: -24, description: "A crystalline frost barrier restores and protects Gloria." },
        { name: "Permafrost Bloom", damage: 38, description: "An eruption of ice spreads across the battlefield." },
        { name: "Absolute Zero", damage: 52, description: "Applies 3-turn Freezing. Usable only while the opponent has an ability on cooldown." }
    ]
};

additionalCharacters.detonator = {
    name: "Detonator",
    sprite: "detonator.png",
    woundedSprite: "detonator_wounded.png",
    health: 108,
    bio: "The name is self-explanatory.",
    abilities: [
        { name: "Fuse Tap", damage: 20, description: "A quick, controlled explosive strike." },
        { name: "Blast Charge", damage: 32, description: "A close-range charge with a heavier impact." },
        { name: "Shrapnel Burst", damage: 26, description: "A burst of fragments catches the target." },
        { name: "Defuse", damage: -14, description: "A brief pause to recover." }
    ]
};

additionalCharacters.carter = {
    name: "Carter",
    sprite: "carter.png",
    woundedSprite: "carter_wounded.png",
    health: 100,
    author: "Nightlight",
    bio: "Everyone knows about your best friend, Carter the Clown! He's always there to entertain, and sometimes, lend a helping hand to those who need it! Always willing to go to the extreme with his tricks for extra joy!",
    abilities: [
        { name: "Big Top Bonk", damage: 22, description: "A playful mallet trick with a surprisingly solid impact." },
        { name: "Helping Hand", damage: -16, description: "Carter lends a hand and restores some health." },
        { name: "Confetti Cannon", damage: 28, description: "A burst of confetti and a well-aimed surprise." },
        { name: "Extreme Encore", damage: 34, description: "Carter takes his trick to the extreme for one huge hit." }
    ]
};


(function ensureHigherPlaneWoundedSprites() {
    const combined = { ...characters, ...additionalCharacters };
    Object.keys(combined).forEach(key => {
        const c = combined[key];
        
        
        if (c && (c.higherPlane || key === 'tao' || key === 'finn')) {
            if (!c.woundedSprite || c.woundedSprite === '') {
                c.woundedSprite = c.sprite;
            }
        }
    });
})();

const characterMilestones = {};

function preloadBaseCharacterSprites() {
    try {
        const combined = { ...(window.characters || characters || {}), ...(window.additionalCharacters || additionalCharacters || {}) };
        const urls = new Set();

        for (const k of Object.keys(combined || {})) {
            const c = combined[k];
            if (!c) continue;

            const sprite = c.sprite;
            const wounded = c.woundedSprite;

            if (typeof sprite === 'string' && sprite.trim()) urls.add(sprite);
            if (typeof wounded === 'string' && wounded.trim()) urls.add(wounded);
        }

        const urlArr = Array.from(urls);

        
        const CONCURRENCY = urlArr.length;

        let idx = 0;

        const loadOne = (src) =>
            new Promise(resolve => {
                const img = new Image();
                let done = false;

                const finish = () => {
                    if (done) return;
                    done = true;
                    try { img.src = ''; } catch (e) {}
                    resolve();
                };

                img.onload = finish;
                img.onerror = finish;

                
                img.src = src;
            });

        const worker = async () => {
            while (true) {
                const i = idx++;
                if (i >= urlArr.length) break;
                await loadOne(urlArr[i]);
            }
        };

        return Promise.all(Array.from({ length: CONCURRENCY }, worker)).then(() => {});
    } catch (e) {
        return Promise.resolve();
    }
}


window.__spritesPreloadPromise = Promise.resolve();

function classifyCharacterByHealing(char, keyName = '') {
    if (!char || !Array.isArray(char.abilities)) return 'NEUTRAL';

    
    const lowerKeyName = String(keyName || '').toLowerCase();
    if (lowerKeyName === 'awareness' || (char && (char.name || '').toLowerCase() === 'awareness')) {
        return 'BRAWN; CONTROLLER';
    }

    
    const noSubKeys = ['kite', 'subject192', 'cupiditas'];

    
    
    const varyKeys = ['seven', 'reflection', 'wachi', 'harold', 'fyre', 'judgement', 'null', 'kyle']; 

    let healCount = 0;
    let totalDamage = 0;
    let attackCount = 0;
    let maxDamage = 0;
    let hasUtility = false;

    for (const a of char.abilities) {
        if (typeof a.damage === 'number') {
            if (a.damage < 0) healCount++;
            else {
                totalDamage += a.damage;
                attackCount++;
                if (a.damage > maxDamage) maxDamage = a.damage;
            }
            
            const name = (a.name || '').toLowerCase();
            if (name.includes('shield') || name.includes('confuse') || name.includes('stun') ||
                name.includes('protect') || name.includes('drain') || name.includes('slow') ||
                name.includes('restore') || name.includes('guard') || name.includes('defend')) {
                hasUtility = true;
            }
        }
    }

    
    let mainClass = 'NEUTRAL';
    if (healCount > 1) mainClass = 'SELF-SUPPORT';
    else if (healCount === 1) mainClass = 'NEUTRAL';
    else mainClass = 'BRAWN';

    
    const lowerKey = String(keyName || '').toLowerCase();
    if (noSubKeys.includes(lowerKey)) return mainClass;

    
    let sub = 'GENERAL';

    
    if (varyKeys.map(k => k.toLowerCase()).includes(lowerKey)) {
        sub = 'VARIABLE';
    } else if (mainClass === 'SELF-SUPPORT') {
        
        
        let healMagnitudes = char.abilities.filter(a => typeof a.damage === 'number' && a.damage < 0).map(a => -a.damage);
        const avgHeal = healMagnitudes.length ? (healMagnitudes.reduce((s, v) => s + v, 0) / healMagnitudes.length) : 0;
        if (avgHeal >= 15) sub = 'REGEN';
        else sub = 'BUFFER';
    } else if (mainClass === 'NEUTRAL') {
        
        if (hasUtility) sub = 'TACTICAL';
        else if (maxDamage >= 30) sub = 'HYBRID';
        else sub = 'SUPPORT';
    } else if (mainClass === 'BRAWN') {
        
        if (hasUtility) sub = 'CONTROLLER';
        else if (maxDamage >= 40 && (totalDamage / Math.max(1, attackCount)) >= 30) sub = 'GLASS CANNON';
        else if ((totalDamage / Math.max(1, attackCount)) >= 25) sub = 'BRUISER';
        else sub = 'STRIKER';
    }

    
    return `${mainClass}; ${sub}`;
}

function checkMilestones() {
    
    return;
}


function updateTitleButtonsVisibility() {
    try {
        const unlocked = (gameState && Array.isArray(gameState.unlockedCharacters)) ? gameState.unlockedCharacters : [];
        const minimal = unlocked.length < 10;

        const toHide = ['characters-button','business-button','extras-button','start-game'];
        
        toHide.forEach(id => {
            try {
                const el = document.getElementById(id);
                if (!el) return;
                if (minimal) {
                    
                    if (id === 'start-game') { el.style.display = 'inline-block'; return; }
                    if (id === 'shop-button') { el.style.display = 'inline-block'; return; }
                    el.style.display = 'none';
                } else {
                    el.style.display = '';
                }
            } catch (e) {}
        });

        
        try {
            const shop = document.getElementById('shop-button');
            if (shop) shop.style.display = minimal ? 'inline-block' : '';
        } catch (e) {}

        
        
        if (unlocked.includes('broken')) {
            const mechanics = document.getElementById('mechanics-button');
            if (mechanics) mechanics.style.display = 'none';
        }
    } catch (e) {
        console.error('updateTitleButtonsVisibility failed', e);
    }
}

function computeHealingMultiplier(actorObj, opponentObj, actorKeyName) {
    try {
        
        const actorClass = classifyCharacterByHealing(actorObj || {}, actorKeyName || '');
        const opponentClass = classifyCharacterByHealing(opponentObj || {}, (opponentObj && opponentObj.name) || '');

        
        const actorMain = String(actorClass || '').split(';')[0].trim().toUpperCase();
        const opponentMain = String(opponentClass || '').split(';')[0].trim().toUpperCase();

        
        
        let healCount = 0;
        try {
            if (actorObj && Array.isArray(actorObj.abilities)) {
                for (const a of actorObj.abilities) {
                    if (typeof a.damage === 'number' && a.damage < 0) healCount++;
                }
            }
        } catch (e) {
            healCount = 0;
        }

        if (actorMain === 'SELF-SUPPORT' && opponentMain === 'BRAWN' && healCount > 1) {
            return 2.5;
        }
    } catch (e) {
        
    }
    return 1;
}


function isNaviaSpecialBattle() {
    try {
        const p = (gameState && gameState.player && gameState.player.name) || '';
        const e = (gameState && gameState.enemy && gameState.enemy.name) || '';
        if (!p || !e) return false;
        return (p === 'Navia' && (e === 'Ginger' || e === 'Oliver')) ||
               (e === 'Navia' && (p === 'Ginger' || p === 'Oliver'));
    } catch (err) {
        return false;
    }
}



function setEnemyHealth(newHp) {
    const damageTaken = gameState.enemyHealth - newHp;
    if (damageTaken > 0 && gameState._tarotMasterStats) {
        gameState._tarotMasterStats.enemyDamageDealt += damageTaken;
        if (gameState.tarotStarRevived) gameState._tarotMasterStats.damageAfterStar += damageTaken;
    }
    if (damageTaken > 0 && gameState.freezings?.enemy?.active) newHp = gameState.enemyHealth - Math.ceil(damageTaken * 1.1);
    try {
        const minHpForWachi = 10;
        let hp = Number(newHp || 0);
        if (!isFinite(hp)) hp = 0;
        if (gameState && gameState.stainlessBattle && gameState.enemy && gameState.enemy.name === 'Wachi') {
            hp = Math.max(minHpForWachi, Math.floor(hp));
        } else {
            hp = Math.max(0, Math.floor(hp));
        }
        gameState.enemyHealth = hp;
        if (gameState.tarotDeathExhausted && gameState.enemy && hp <= gameState.enemy.health * 0.5) {
            gameState.tarotDeathExhausted = false;
            if (gameState.exhausted?.enemy?.active) gameState.exhausted.enemy = null;
            addToBattleLog(gameState.enemy.name + ' is no longer EXHAUSTED.');
        }
    } catch (e) {
        try { gameState.enemyHealth = Math.max(0, Math.floor(newHp || 0)); } catch (ee) {}
    }
}

function getHermitDamageMultiplier() {
    if (!gameState.tarotHermitActive) return 1;
    const maxHealth = Math.max(1, Number(gameState.playerBattleMax || gameState.player?.health) || 100);
    return 0.5 + Math.max(0, Number(gameState.tarotHermitDamageTaken) || 0) / maxHealth;
}

function applyPlayerDamage(rawDamage) {
    if (gameState.freezings?.player?.active) rawDamage = Math.ceil(rawDamage * 1.1);
    const incoming = Math.max(0, Math.ceil(Number(rawDamage) || 0));
    const shield = gameState.playerShield;
    const shieldActive = !!(shield && shield.active && shield.current > 0);
    const damage = shieldActive && incoming > 0
        ? Math.max(Math.ceil(incoming * 0.4), Math.ceil(shield.max * 0.07))
        : incoming;
    let hpDamage = damage;
    let shieldDamage = 0;
    if (shieldActive) {
        shieldDamage = Math.min(shield.current, damage);
        shield.current -= shieldDamage;
        hpDamage -= shieldDamage;
    }
    if (gameState._tarotMasterStats) {
        if (hpDamage > 0) gameState._tarotMasterStats.playerDamageTaken += hpDamage;
        gameState._tarotMasterStats.shieldBlocked += shieldDamage;
    }

    if (gameState.tarotHermitActive && hpDamage > 0) {
        gameState.tarotHermitDamageTaken = (Number(gameState.tarotHermitDamageTaken) || 0) + hpDamage;
    }

    const nextHealth = gameState.playerHealth - hpDamage;
    if (nextHealth <= 0 && gameState.tarotStarActive && !gameState.tarotStarRevived) {
        gameState.tarotStarRevived = true;
        gameState.tarotStarActive = false;
        const originalMax = Math.max(1, Number(gameState.tarotStarOriginalMax || gameState.playerBattleMax || gameState.player.health) || 100);
        gameState.playerBattleMax = originalMax;
        gameState.player.health = originalMax;
        gameState.playerHealth = originalMax;
        addToBattleLog('THE STAR awakens! Your second life restores your normal stats and full health.');
        if (shieldActive && shield.current <= 0) fadePlayerShield();
        updateBattleUI();
        return damage;
    }
    gameState.playerHealth = Math.max(0, nextHealth);
    if (shieldActive && shield.current <= 0) {
        addToBattleLog(`${gameState.player.name}'s Shield breaks!`);
        fadePlayerShield();
    } else if (shieldActive) {
        updateBattleUI();
    }
    return damage;
}

function fadePlayerShield() {
    const shield = gameState.playerShield;
    if (!shield || !shield.active || shield.fading) return;
    shield.active = false;
    shield.fading = true;
    shield.fadeToken = (shield.fadeToken || 0) + 1;
    const fadeToken = shield.fadeToken;
    updateBattleUI();
    setTimeout(() => {
        if (gameState.playerShield === shield && shield.fading && shield.fadeToken === fadeToken) {
            shield.fading = false;
            updateBattleUI();
        }
    }, 2000);
}

 



window.__bleedIntervals = window.__bleedIntervals || {};

window.__karmaIntervals = window.__karmaIntervals || {};

 
 
function tarotEffectTargetSide(side) {
    if (!gameState.tarotLovers) return side;
    return side === 'player' ? 'enemy' : side === 'enemy' ? 'player' : side;
}

function startFreezing(side, turns) {
    side = tarotEffectTargetSide(side);
    if (gameState.tarotCard === '5') return;
    gameState.freezings = gameState.freezings || { player: null, enemy: null };
    clearBleed(side);
    clearPoison(side);
    clearRegen(side);
    if (window.__burningIntervals?.[side]) clearInterval(window.__burningIntervals[side]);
    if (window.__burningIntervals) window.__burningIntervals[side] = null;
    if (gameState.burnings?.[side]) gameState.burnings[side].active = false;
    if (gameState.freezings[side]?.interval) clearInterval(gameState.freezings[side].interval);
    const cooldowns = gameState.abilityCooldowns?.[side] || [];
    gameState.freezings[side] = {
        active: true,
        turns,
        locked: cooldowns.map((value, index) => value > 0 ? index : -1).filter(index => index >= 0),
        interval: setInterval(() => {
            const healthKey = side === 'player' ? 'playerHealth' : 'enemyHealth';
            const maxHealth = Number(side === 'player' ? (gameState.playerBattleMax || gameState.player?.health) : gameState.enemy?.health) || 100;
            if (!gameState.undetectables?.[side]?.active) gameState[healthKey] = Math.min(maxHealth, (gameState[healthKey] || 0) + 1);
            updateBattleUI();
        }, 2000)
    };
    addToBattleLog(`${gameState[side].name} is Freezing!`);
    updateBattleUI();
}

function finishFreezingTurn(side) {
    const freezing = gameState.freezings?.[side];
    if (!freezing?.active) return;
    freezing.turns--;
    if (freezing.turns <= 0) clearFreezing(side);
}

function clearFreezing(side) {
    const freezing = gameState.freezings?.[side];
    if (!freezing) return;
    if (freezing.interval) clearInterval(freezing.interval);
    gameState.freezings[side] = null;
    updateBattleUI();
}

const confusionImmuneNames = new Set([
    'Mona', 'Vika', 'Awareness', 'Vesper', 'The Roden', 'Bai', 'UPRISER', 'Michael',
    'Wachi', 'Subject 192', 'Martial Artist', 'Twylight', 'The Knight', 'Thalia', 'Kite', 'Seven', 'Zero'
]);

for (const fighter of Object.values({ ...characters, ...additionalCharacters })) {
    if (!fighter || !confusionImmuneNames.has(fighter.name)) continue;
    fighter.passives = Array.isArray(fighter.passives) ? fighter.passives : [];
    if (!fighter.passives.some(passive => passive.name === 'I Can See Right Through You')) {
        fighter.passives.push({
            name: 'I Can See Right Through You',
            description: fighter.name + ' can still attack a fighter with the Undetectable effect.'
        });
    }
}

function startUndetectable(side) {
    side = tarotEffectTargetSide(side);
    if (gameState.tarotCard === '5') return;
    const otherSide = side === 'player' ? 'enemy' : 'player';
    const opponent = gameState[otherSide];
    clearRegen(side);
    gameState.undetectables[side] = { active: true, turns: 3 };
    gameState.abilityCooldowns[side][4] = 0;
    gameState.confused[otherSide] = !confusionImmuneNames.has(opponent?.name);
    addToBattleLog(gameState[side].name + ' is Undetectable for 3 turns!');
    updateBattleUI();
}

function endUndetectable(side) {
    if (!gameState.undetectables?.[side]?.active) return;
    const otherSide = side === 'player' ? 'enemy' : 'player';
    gameState.undetectables[side] = null;
    gameState.confused[otherSide] = false;
    gameState.abilityCooldowns[side][4] = 4;
    addToBattleLog(gameState[side].name + ' is visible again. Hide is on cooldown for 4 turns.');
    updateBattleUI();
}

function finishUndetectableTurn(side) {
    const status = gameState.undetectables?.[side];
    if (!status?.active) return;
    if (side === 'player' && gameState.tarotMoonActive) return;
    status.turns--;
    if (status.turns <= 0) endUndetectable(side);
}

function startBleed(side, totalAmount, source = '') {
    side = tarotEffectTargetSide(side);
    if (gameState.freezings?.[side]?.active) return;
    if (!['player','enemy'].includes(side)) return;
    try {
        
        gameState.regens = gameState.regens || { player: null, enemy: null };
        if (gameState.regens[side] && gameState.regens[side].active) {
            
            try { clearRegen(side); } catch (e) {}
            try { clearBleed(side); } catch (e) {}
            try { clearKarma(side); } catch (e) {}
            try { addToBattleLog(`Conflicting effects canceled on ${side}: Regen vs Bleed/Karma.`); } catch (e) {}
            return;
        }

        
        let total = Math.max(1, Math.floor(totalAmount || 1));
        if (gameState.tarotCard === '14') total = Math.max(1, Math.ceil(total / 2));
        
        gameState.bleeds[side] = { perTick: 1, totalRemaining: total, accumulated: 0, active: true, source: source || '' };

        
        if (window.__bleedIntervals[side]) {
            clearInterval(window.__bleedIntervals[side]);
            window.__bleedIntervals[side] = null;
        }

        
        function getOpponentsFirstAbilityDamage(targetSide) {
            try {
                const opponent = (targetSide === 'player') ? gameState.enemy : gameState.player;
                if (!opponent || !Array.isArray(opponent.abilities) || opponent.abilities.length === 0) return 0;
                const first = opponent.abilities[0];
                return (typeof first.damage === 'number') ? Math.abs(first.damage) : 0;
            } catch (e) { return 0; }
        }

        
        window.__bleedIntervals[side] = setInterval(() => {
            try {
                const bleed = gameState.bleeds[side];
                if (!bleed || !bleed.active) {
                    clearInterval(window.__bleedIntervals[side]);
                    window.__bleedIntervals[side] = null;
                    return;
                }

                
                const targetIsPlayer = (side === 'player');
                const targetHP = targetIsPlayer ? gameState.playerHealth : gameState.enemyHealth;
                if (side === 'player' && gameState.tarotFoolEffect === 'Bleeding' && gameState.playerHealth < 50) return;
                const threshold = getOpponentsFirstAbilityDamage(side); 

                
                if (gameState.tarotFoolEffect !== 'Bleeding' && typeof threshold === 'number' && targetHP < threshold) {
                    bleed.active = false;
                    clearInterval(window.__bleedIntervals[side]);
                    window.__bleedIntervals[side] = null;
                    try { updateBattleUI(); } catch (e) {}
                    return;
                }

                
                const tick = 1;
                if (side === 'player') {
                    applyPlayerDamage(tick);
                } else {
                    
                    setEnemyHealth(Math.max(0, gameState.enemyHealth - tick));
                }

                
                bleed.accumulated += tick;
                bleed.totalRemaining = Math.max(0, bleed.totalRemaining - tick);

                
                try { updateBattleUI(); } catch (e) {}

                
                if (bleed.totalRemaining <= 0) {
                    
                    bleed.active = false;
                    clearInterval(window.__bleedIntervals[side]);
                    window.__bleedIntervals[side] = null;
                    
                    try { updateBattleUI(); } catch (e) {}
                    return;
                }

                
                if (gameState.playerHealth <= 0) {
                    clearInterval(window.__bleedIntervals[side]);
                    window.__bleedIntervals[side] = null;
                    endBattle(false);
                    return;
                }
                if (gameState.enemyHealth <= 0) {
                    clearInterval(window.__bleedIntervals[side]);
                    window.__bleedIntervals[side] = null;
                    endBattle(true);
                    return;
                }
            } catch (e) { console.error('Bleed tick error', e); }
        }, 1000);
    } catch (e) {
        console.error('startBleed error', e);
    }
}


function clearBleed(side) {
    if (!['player','enemy'].includes(side)) return;
    try {
        if (window.__bleedIntervals[side]) {
            clearInterval(window.__bleedIntervals[side]);
            window.__bleedIntervals[side] = null;
        }
    } catch (e) {}
    try {
        gameState.bleeds[side] = null;
        updateBattleUI();
    } catch (e) {}
}






window.__poisonIntervals = window.__poisonIntervals || {};

function startPoison(side, totalAmount, source = '') {
    side = tarotEffectTargetSide(side);
    const poisonTarget = side === 'player' ? gameState.player : gameState.enemy;
    if (poisonTarget?.name === 'Venomae') {
        addToBattleLog("Words So Bitter For A Mind So Fragile: Venomae is immune to poison.");
        return;
    }
    if (gameState.tarotCard === '5') return;
    if (gameState.freezings?.[side]?.active) return;
    if (!['player','enemy'].includes(side)) return;
    try {
        gameState.regens = gameState.regens || { player: null, enemy: null };
        gameState.poisons = gameState.poisons || { player: null, enemy: null };
        if (gameState.regens[side] && gameState.regens[side].active) {
            try { clearRegen(side); } catch (e) {}
            try { clearPoison(side); } catch (e) {}
            try { clearKarma(side); } catch (e) {}
            try { addToBattleLog(`Conflicting effects canceled on ${side}: Regen vs Poison/Karma.`); } catch (e) {}
            return;
        }

        const total = Math.max(1, Math.floor(totalAmount || 1));
        gameState.poisons[side] = { perTick: 1, totalRemaining: total, accumulated: 0, active: true, source: source || '' };

        if (window.__poisonIntervals[side]) clearInterval(window.__poisonIntervals[side]);
        window.__poisonIntervals[side] = setInterval(() => {
            try {
                const poison = gameState.poisons && gameState.poisons[side];
                if (!poison || !poison.active) {
                    clearInterval(window.__poisonIntervals[side]);
                    window.__poisonIntervals[side] = null;
                    return;
                }

                if (side === 'player' && gameState.tarotFoolEffect === 'Poisoned' && gameState.playerHealth < 50) return;
                if (side === 'player') applyPlayerDamage(1);
                else setEnemyHealth(Math.max(0, gameState.enemyHealth - 1));

                poison.accumulated += 1;
                poison.totalRemaining = Math.max(0, poison.totalRemaining - 1);
                updateBattleUI();

                if (gameState.playerHealth <= 0 || gameState.enemyHealth <= 0) {
                    poison.active = false;
                    clearInterval(window.__poisonIntervals[side]);
                    window.__poisonIntervals[side] = null;
                    endBattle(gameState.playerHealth > 0 && gameState.enemyHealth <= 0);
                    return;
                }
                if (poison.totalRemaining <= 0) {
                    poison.active = false;
                    clearInterval(window.__poisonIntervals[side]);
                    window.__poisonIntervals[side] = null;
                    updateBattleUI();
                }
            } catch (e) { console.error('Poison tick error', e); }
        }, 1000 / 1.24);
    } catch (e) {
        console.error('startPoison error', e);
    }
}

function clearPoison(side) {
    if (!['player','enemy'].includes(side)) return;
    try {
        if (window.__poisonIntervals[side]) {
            clearInterval(window.__poisonIntervals[side]);
            window.__poisonIntervals[side] = null;
        }
    } catch (e) {}
    try {
        gameState.poisons[side] = null;
        updateBattleUI();
    } catch (e) {}
}

window.__burningIntervals = window.__burningIntervals || {};

function startBurning(side, totalAmount = 50, source = '') {
    side = tarotEffectTargetSide(side);
    if (gameState.tarotCard === '5') return;
    if (gameState.freezings?.[side]?.active) return;
    if (!['player','enemy'].includes(side)) return;
    gameState.burnings = gameState.burnings || { player: null, enemy: null };
    gameState.burnings[side] = { totalRemaining: Math.max(1, Math.floor(totalAmount)), active: true, source };
    if (window.__burningIntervals[side]) clearInterval(window.__burningIntervals[side]);
    addToBattleLog(`${side === 'player' ? gameState.player.name : gameState.enemy.name} is Burning!`);
    const burningCharacter = side === 'player' ? gameState.player : gameState.enemy;
    if (burningCharacter?.name === 'Detonator' && !gameState.hasBeatenBoomRoute && !gameState._detonatorBoomPlayed) {
        gameState._detonatorBoomPlayed = true;
        playVoiceline('detonator', 'boom');
    }
    if (burningCharacter?.name === 'Venomae') playVoiceline('venomae', 'burning');
    updateBattleUI();
    window.__burningIntervals[side] = setInterval(() => {
        try {
            const burning = gameState.burnings && gameState.burnings[side];
            if (gameState._battleResolved || !burning || !burning.active) {
                if (burning) burning.active = false;
                clearInterval(window.__burningIntervals[side]);
                window.__burningIntervals[side] = null;
                updateBattleUI();
                return;
            }
            if (side === 'player' && gameState.tarotFoolEffect === 'Burning' && gameState.playerHealth < 50) return;
            const tick = Math.min(3, burning.totalRemaining);
            if (side === 'player') applyPlayerDamage(tick);
            else setEnemyHealth(Math.max(0, gameState.enemyHealth - tick));
            burning.totalRemaining = Math.max(0, burning.totalRemaining - tick);
            if (burning.totalRemaining <= 0) {
                burning.active = false;
                clearInterval(window.__burningIntervals[side]);
                window.__burningIntervals[side] = null;
            }
            updateBattleUI();
            if (gameState.playerHealth <= 0) { endBattle(false); return; }
            if (gameState.enemyHealth <= 0) endBattle(true);
        } catch (e) { console.error('Burning tick error', e); }
    }, 700);
}

window.__regenIntervals = window.__regenIntervals || {};



function startRegen(side, totalAmount, source = '') {
    side = tarotEffectTargetSide(side);
    if (gameState.freezings?.[side]?.active || gameState.undetectables?.[side]?.active) return;
    if (!['player','enemy'].includes(side)) return;
    try {
        
        gameState.bleeds = gameState.bleeds || { player: null, enemy: null };
        gameState.poisons = gameState.poisons || { player: null, enemy: null };
        gameState.karmas = gameState.karmas || { player: null, enemy: null };
        const judgementKarma = gameState.tarotCard === '20';
        const hasActiveKarma = gameState.karmas[side] && gameState.karmas[side].active;
        if ((gameState.bleeds[side] && gameState.bleeds[side].active) || (gameState.poisons[side] && gameState.poisons[side].active) || (hasActiveKarma && !judgementKarma)) {
            try { clearBleed(side); } catch (e) {}
            try { clearPoison(side); } catch (e) {}
            if (!judgementKarma) { try { clearKarma(side); } catch (e) {} }
            try { clearRegen(side); } catch (e) {} 
            try { addToBattleLog(`Conflicting effects canceled on ${side}: Regen vs Bleed/Poison/Karma.`); } catch (e) {}
            return;
        }

        let total = Math.max(1, Math.floor(totalAmount || 1));
        if (gameState.tarotCard === '14') total = Math.max(1, Math.ceil(total / 2));
        
        gameState.regens = gameState.regens || { player: null, enemy: null };
        gameState.regens[side] = { perTick: 1, totalRemaining: total, accumulated: 0, active: true, source: source || '' };

        
        if (window.__regenIntervals[side]) {
            clearInterval(window.__regenIntervals[side]);
            window.__regenIntervals[side] = null;
        }

        window.__regenIntervals[side] = setInterval(() => {
            try {
                const regen = gameState.regens && gameState.regens[side];
                if (!regen || !regen.active) {
                    clearInterval(window.__regenIntervals[side]);
                    window.__regenIntervals[side] = null;
                    return;
                }

                
                const targetIsPlayer = (side === 'player');
                const maxHP = targetIsPlayer ? (gameState.playerBattleMax || gameState.player && gameState.player.health) : (gameState.enemy && gameState.enemy.health);
                const curHP = targetIsPlayer ? gameState.playerHealth : gameState.enemyHealth;

                
                if (typeof maxHP === 'number' && curHP >= maxHP) {
                    if (side === 'player' && gameState.tarotFoolEffect === 'Regen') return;
                    regen.active = false;
                    clearInterval(window.__regenIntervals[side]);
                    window.__regenIntervals[side] = null;
                    try { updateBattleUI(); } catch (e) {}
                    return;
                }

                
                const tick = 1;
                if (side === 'player') {
                    
                    const newHP = Math.min(maxHP || Infinity, gameState.playerHealth + tick);
                    gameState.playerHealth = newHP;
                } else {
                    const newHP = Math.min(maxHP || Infinity, gameState.enemyHealth + tick);
                    gameState.enemyHealth = newHP;
                }

                regen.accumulated += tick;
                regen.totalRemaining = Math.max(0, regen.totalRemaining - tick);

                try { updateBattleUI(); } catch (e) {}

                
                if (regen.totalRemaining <= 0) {
                    regen.active = false;
                    clearInterval(window.__regenIntervals[side]);
                    window.__regenIntervals[side] = null;
                    try { updateBattleUI(); } catch (e) {}
                    return;
                }

                
                if ((side === 'player' && gameState.playerHealth >= (gameState.playerBattleMax || (gameState.player && gameState.player.health))) ||
                    (side === 'enemy' && gameState.enemyHealth >= (gameState.enemy && gameState.enemy.health))) {
                    clearInterval(window.__regenIntervals[side]);
                    window.__regenIntervals[side] = null;
                    if (gameState.regens && gameState.regens[side]) gameState.regens[side].active = false;
                    try { updateBattleUI(); } catch (e) {}
                    return;
                }
            } catch (e) { console.error('Regen tick error', e); }
        }, 1000);
    } catch (e) {
        console.error('startRegen error', e);
    }
}


function clearRegen(side) {
    if (!['player','enemy'].includes(side)) return;
    try {
        if (window.__regenIntervals[side]) {
            clearInterval(window.__regenIntervals[side]);
            window.__regenIntervals[side] = null;
        }
    } catch (e) {}
    try {
        gameState.regens = gameState.regens || { player: null, enemy: null };
        gameState.regens[side] = null;
        updateBattleUI();
    } catch (e) {}
}

window.__lifestealIntervals = window.__lifestealIntervals || {};

function startLifesteal(targetSide, sourceSide, totalAmount = 30, source = '', intervalMs = 800) {
    if (gameState.tarotCard === '5') return;
    targetSide = tarotEffectTargetSide(targetSide);
    sourceSide = tarotEffectTargetSide(sourceSide);
    if (!['player', 'enemy'].includes(targetSide) || !['player', 'enemy'].includes(sourceSide)) return;
    gameState.lifesteals = gameState.lifesteals || { player: null, enemy: null };
    if (window.__lifestealIntervals[targetSide]) clearInterval(window.__lifestealIntervals[targetSide]);

    const target = targetSide === 'player' ? gameState.player : gameState.enemy;
    const sourceCharacter = sourceSide === 'player' ? gameState.player : gameState.enemy;
    const amount = Math.max(1, Math.floor(totalAmount || 30));
    gameState.lifesteals[targetSide] = { active: true, totalRemaining: amount, sourceSide, source };
    addToBattleLog(sourceCharacter.name + ' applies LIFESTEAL to ' + target.name + ' for ' + amount + ' HP!');
    updateBattleUI();

    window.__lifestealIntervals[targetSide] = setInterval(() => {
        const effect = gameState.lifesteals?.[targetSide];
        if (gameState._battleResolved || !effect?.active) {
            clearInterval(window.__lifestealIntervals[targetSide]);
            window.__lifestealIntervals[targetSide] = null;
            return;
        }

        const targetHealthKey = targetSide === 'player' ? 'playerHealth' : 'enemyHealth';
        const sourceHealthKey = sourceSide === 'player' ? 'playerHealth' : 'enemyHealth';
        const sourceMax = sourceSide === 'player'
            ? (gameState.playerBattleMax || gameState.player.health)
            : gameState.enemy.health;
        const beforeHP = gameState[targetHealthKey];
        if (targetSide === 'player') applyPlayerDamage(1);
        else setEnemyHealth(beforeHP - 1);
        const drained = Math.max(0, beforeHP - gameState[targetHealthKey]);

        if (drained > 0) {
            const restored = Math.min(sourceMax, gameState[sourceHealthKey] + drained) - gameState[sourceHealthKey];
            gameState[sourceHealthKey] += restored;
            if (sourceSide === 'player' && gameState._tarotMasterStats) gameState._tarotMasterStats.lifestealHealing += restored;
        }
        effect.totalRemaining = Math.max(0, effect.totalRemaining - 1);
        updateBattleUI();

        if (gameState.playerHealth <= 0 || gameState.enemyHealth <= 0) {
            effect.active = false;
            clearInterval(window.__lifestealIntervals[targetSide]);
            window.__lifestealIntervals[targetSide] = null;
            endBattle(gameState.playerHealth > 0 && gameState.enemyHealth <= 0);
            return;
        }
        if (effect.totalRemaining <= 0) {
            effect.active = false;
            addToBattleLog('LIFESTEAL fades from ' + target.name + '.');
            clearInterval(window.__lifestealIntervals[targetSide]);
            window.__lifestealIntervals[targetSide] = null;
            updateBattleUI();
        }
    }, intervalMs);
}

function startKarma(side, totalAmount, source = '') {
    if (gameState.tarotLovers) return;
    side = tarotEffectTargetSide(side);
    if (!['player','enemy'].includes(side)) return;
    try {
        
        gameState.regens = gameState.regens || { player: null, enemy: null };
        if (gameState.regens[side] && gameState.regens[side].active && gameState.tarotCard !== '20') {
            try { clearRegen(side); } catch (e) {}
            try { clearBleed(side); } catch (e) {}
            try { clearPoison(side); } catch (e) {}
            try { clearKarma(side); } catch (e) {}
            try { addToBattleLog(`Conflicting effects canceled on ${side}: Regen vs Poison/Karma.`); } catch (e) {}
            return;
        }

        
        gameState.karmas = gameState.karmas || { player: null, enemy: null };
        const kTurns = 3;
        gameState.karmas[side] = { turns: kTurns, active: true, source: source || '', reflectPct: 0.3 };

        
        const victimName = (side === 'player') ? gameState.player.name : gameState.enemy.name;
        try { addToBattleLog(`${victimName} is KARMA'd! They'll take damage when they deal damage until it fades.`); } catch (e) {}

        updateBattleUI();
    } catch (e) {
        console.error('startKarma error', e);
    }
}




function applyKarmaReflection(attackerSide, damageDealt) {
    try {
        if (!['player','enemy'].includes(attackerSide)) return;
        const d = Number(damageDealt) || 0;
        if (d <= 0) return;

        if (attackerSide === 'player' && gameState.tarotFoolEffect === 'Karma' && gameState.playerHealth < 50) return;
        const k = gameState.karmas && gameState.karmas[attackerSide];
        if (!k || !k.active) return;

        const pct = (typeof k.reflectPct === 'number') ? k.reflectPct : 0.5;
        let reflected = Math.max(1, Math.round(d * pct));

        if (attackerSide === 'player') {
            reflected = applyPlayerDamage(reflected);
        } else {
            setEnemyHealth(Math.max(0, gameState.enemyHealth - reflected));
        }

        const name = (attackerSide === 'player') ? gameState.player.name : gameState.enemy.name;
        try { addToBattleLog(`KARMA strikes back! ${name} takes ${reflected} damage from their own attack.`); } catch (e) {}

        updateBattleUI();

        if (gameState.playerHealth <= 0) { endBattle(false); return; }
        if (gameState.enemyHealth <= 0) { endBattle(true); return; }
    } catch (e) {
        console.error('applyKarmaReflection error', e);
    }
}

 
function clearKarma(side) {
    if (!['player','enemy'].includes(side)) return;
    try {
        gameState.karmas = gameState.karmas || { player: null, enemy: null };
        gameState.karmas[side] = null;
        updateBattleUI();
    } catch (e) {}
}



function startVulnerable(side, turns, source = '') {
    side = tarotEffectTargetSide(side);
    if (gameState.tarotCard === '5') return;
    if (!['player','enemy'].includes(side)) return;
    try {
        gameState.vulnerable = gameState.vulnerable || { player: null, enemy: null };
        
        const t = Math.max(1, Math.floor(Number(turns) || 1));
        gameState.vulnerable[side] = { turns: t, active: true, source: source || '' };

        
        gameState.effects = gameState.effects || { player: [], enemy: [] };
        if (!Array.isArray(gameState.effects[side])) gameState.effects[side] = [];
        if (!gameState.effects[side].includes('VULNERABLE')) {
            gameState.effects[side].push('VULNERABLE');
        }

        updateBattleUI();
    } catch (e) {
        console.error('startVulnerable error', e);
    }
}

function clearVulnerable(side) {
    if (!['player','enemy'].includes(side)) return;
    try {
        if (gameState.vulnerable && gameState.vulnerable[side]) {
            gameState.vulnerable[side] = null;
        }
        
        try {
            if (gameState.effects && Array.isArray(gameState.effects[side])) {
                const idx = gameState.effects[side].indexOf('VULNERABLE');
                if (idx !== -1) gameState.effects[side].splice(idx, 1);
            }
        } catch (e) {}
        updateBattleUI();
    } catch (e) {
        console.error('clearVulnerable error', e);
    }
}



function startProtected(side, source = '') {
    side = tarotEffectTargetSide(side);
    if (!['player','enemy'].includes(side)) return;
    try {
        gameState.protected = gameState.protected || { player: null, enemy: null };
        if (gameState.protected[side] && gameState.protected[side].active) return;
        gameState.protected[side] = { active: true, source: source || '' };
        
        gameState.effects = gameState.effects || { player: [], enemy: [] };
        if (!Array.isArray(gameState.effects[side])) gameState.effects[side] = [];
        if (!gameState.effects[side].includes('PROTECTED')) {
            gameState.effects[side].push('PROTECTED');
        }
        
        updateBattleUI();
    } catch (e) {
        console.error('startProtected error', e);
    }
}

function clearProtected(side) {
    if (!['player','enemy'].includes(side)) return;
    try {
        if (gameState.protected && gameState.protected[side]) {
            gameState.protected[side] = null;
        }
        try {
            if (gameState.effects && Array.isArray(gameState.effects[side])) {
                const idx = gameState.effects[side].indexOf('PROTECTED');
                if (idx !== -1) gameState.effects[side].splice(idx, 1);
            }
        } catch (e) {}
        updateBattleUI();
    } catch (e) {
        console.error('clearProtected error', e);
    }
}

function startExhausted(side) {
    side = tarotEffectTargetSide(side);
    if (gameState.tarotCard === '5') return;
    if (gameState.tarotStrengthActive || !['player', 'enemy'].includes(side)) return;
    gameState.exhausted = gameState.exhausted || { player: null, enemy: null };
    gameState.exhausted[side] = { active: true, turns: 2 };
    const entity = side === 'player' ? gameState.player : gameState.enemy;
    addToBattleLog(`${entity.name} is EXHAUSTED for 2 turns; attacks deal 30% less damage.`);
    updateBattleUI();
}

function isExhausted(side) {
    if (side === 'player' && gameState.tarotFoolEffect === 'Exhausted' && gameState.playerHealth < 50) return false;
    return !!gameState.exhausted?.[side]?.active;
}

function finishExhaustedTurn(side) {
    const status = gameState.exhausted?.[side];
    if (!status?.active) return;
    status.turns = Math.max(0, (Number(status.turns) || 1) - 1);
    if (status.turns <= 0) {
        gameState.exhausted[side] = null;
        const entity = side === 'player' ? gameState.player : gameState.enemy;
        addToBattleLog(entity.name + ' is no longer EXHAUSTED.');
        updateBattleUI();
    }
}

function checkProtectedTrigger(side) {
    try {
        const entity = side === 'player' ? gameState.player : gameState.enemy;
        if (!entity || entity.name !== 'Emery') return;
        
        const maxHP = side === 'player' ? (gameState.playerBattleMax || entity.health) : entity.health;
        const currentHP = side === 'player' ? gameState.playerHealth : gameState.enemyHealth;
        
        if (currentHP <= maxHP / 2 && currentHP > 0) {
            startProtected(side);
        }
    } catch (e) {}
}

export function getSpecialBattleTheme(playerName, enemyName) {
    const matchup = (a, b) => (playerName === a && enemyName === b) || (playerName === b && enemyName === a);
    if (matchup('Panopticon', 'Pascal')) return 'OLD FRIEND.mp3';
    const lensars = ['Lumen', 'Watt', 'Pascal'];
    if (playerName !== enemyName && lensars.includes(playerName) && lensars.includes(enemyName)) return 'Call Of A Lensar.mp3';
    if (matchup('Martial Artist', 'Lumen')) return 'Night Sky.mp3';
    if ((playerName === 'Stella' && ['Watt', 'Pascal'].includes(enemyName)) || (enemyName === 'Stella' && ['Watt', 'Pascal'].includes(playerName))) return 'Call Of The Star.mp3';
    if ((playerName === 'Venomae' && enemyName === 'Caldera') || (playerName === 'Caldera' && enemyName === 'Venomae')) return 'Wing And a Snare.mp3';
    if (playerName === 'Carter' || enemyName === 'Carter') return 'Our Dream.mp3';
    
    if ((playerName === 'Caldera' && enemyName === 'Detonator') || (playerName === 'Detonator' && enemyName === 'Caldera')) {
        return 'Fork In The Road.mp3';
    }

    
    if ((playerName === 'Broken' && enemyName === 'Awareness') ||
        (playerName === 'Awareness' && enemyName === 'Broken')) {
        return 'Wish You Were Here.mp3';
    }

    if (playerName === 'Panopticon' || enemyName === 'Panopticon') {
        return 'mus_minigame.mp3';
    }

    
    const iraOpponent = playerName === 'Ira' ? enemyName : (enemyName === 'Ira' ? playerName : null);
    if (iraOpponent === 'Awareness') return 'Will Of Our Own.mp3';
    if (iraOpponent === 'Libido') return 'TOXIC WASTE.mp3';
    if (playerName === 'Ira' || enemyName === 'Ira') return 'Her.mp3';

    
    const herHasFyre = (playerName === 'Fyre' || enemyName === 'Fyre');
    if (herHasFyre) {
        const fyreOpponent = (playerName === 'Fyre') ? enemyName : playerName;
        if (fyreOpponent === 'Subject 192' || fyreOpponent === 'Fossil' ||
            fyreOpponent === 'Claudicatio' || fyreOpponent === 'Jaquavius') {
            return 'Gaze Into The Sun.mp3';
        }
        if (fyreOpponent === 'Awareness') {
            return 'Will Of Our Own.mp3';
        }
        return 'Her.mp3';
    }

    
    if ((playerName === 'Maturity' && enemyName === 'Boundless') ||
        (playerName === 'Boundless' && enemyName === 'Maturity')) {
        return 'SICK BEATS.mp3';
    }

    const pair = [playerName, enemyName];
    if (pair.includes('Cathy') && pair.includes('Wachi')) {
        return "You're A Star.mp3";
    }

    
    if (pair.includes('Cupiditas') && pair.includes('Wachi')) {
        return 'Darkness Constricts Me.mp3';
    }

    
    if ((playerName === 'Evergreen' && enemyName === 'Lavender') || (playerName === 'Lavender' && enemyName === 'Evergreen')) {
        return 'Two Best Friends.mp3';
    }

    
    if ((playerName === 'Reject' && enemyName === 'Alex') || (playerName === 'Alex' && enemyName === 'Reject')) {
        return 'Two Best Friends.mp3';
    }

    
    if ((playerName === 'The Roden' && enemyName === 'Alex') || (playerName === 'Alex' && enemyName === 'The Roden')) {
        return 'SONG_END.mp3';
    }

    
    if ((playerName === 'The Roden' && enemyName === 'Reject') || (playerName === 'Reject' && enemyName === 'The Roden')) {
        return 'Deciever.mp3';
    }

    
    if (pair.includes('Cathy')) {
        return 'Who Dares To Shine So Bright.mp3';
    }

    
    if (pair.includes('Judgement') && pair.includes('Savior')) {
        return 'MEGALOMANIAC.mp3';
    }

    if (playerName === 'Judgement' || enemyName === 'Judgement') {
        
        const opponent = (playerName === 'Judgement') ? enemyName : playerName;

        
        const pacifists = [
            'Penelope',
            'Feathers',
            'Lavender',
            'Goldie',
            'Caldera',
            'Emery',
            'Finn',
            'Subject 192',
            'Zed',
            'Evergreen',
            'Kitten',
            'Navia'
        ];

        
        if (pacifists.includes(opponent)) {
            return null;
        }

        return 'Genocides.mp3';
    }

    
    if ((playerName === 'Zero' && enemyName === 'Seven') || (playerName === 'Seven' && enemyName === 'Zero')) {
        return 'Stalker.mp3';
    }

    
    if ((playerName === 'Stella' && enemyName === 'Awareness') || (playerName === 'Awareness' && enemyName === 'Stella')) {
        return 'OTHERWORLDLY.mp3';
    }

    
    if ((playerName === 'Zero' && enemyName === 'Awareness') || (playerName === 'Awareness' && enemyName === 'Zero')) {
        return 'The Call Of The Moon.mp3';
    }

    
    
    if ((playerName === 'Pete' && enemyName === 'Wachi') || (playerName === 'Wachi' && enemyName === 'Pete')) {
        return 'Make Your Mark.mp3';
    }

    
    if ((playerName === 'Penelope' && enemyName === 'Feathers') || (playerName === 'Feathers' && enemyName === 'Penelope')) {
        return "Cother's Malling.mp3";
    }

    
    if ((playerName === 'Feathers' && enemyName === 'Wonder') || (playerName === 'Wonder' && enemyName === 'Feathers')) {
        return 'Irredeemable Little Monster.mp3';
    }

    
    if ((playerName === 'Martial Artist' && enemyName === 'Wachi') || (playerName === 'Wachi' && enemyName === 'Martial Artist')) {
        return 'Forever Mine.mp3';
    }

    
    if ((playerName === 'Wachi' && enemyName === 'Kitten') || (playerName === 'Kitten' && enemyName === 'Wachi')) {
        return 'SAY MY NAME.mp3';
    }

    
    if ((playerName === 'Wachi' && enemyName === 'Quinn') || (playerName === 'Quinn' && enemyName === 'Wachi')) {
        return 'REUNION.mp3';
    }

    
    if ((playerName === 'Violet' && enemyName === 'Wachi') || (playerName === 'Wachi' && enemyName === 'Violet')) {
        return 'SAY MY NAME.mp3';
    }

    
    if (playerName === 'Wachi' || enemyName === 'Wachi') {
        return 'Freedom.mp3';
    }



    
    if ((playerName === 'Vesper' && enemyName === 'Zed') ||
        (playerName === 'Zed' && enemyName === 'Vesper')) {
        return 'Winter Falls.mp3';
    }

    
    const matchups = [
        { chars: ['Caldera', 'Lahar'], theme: 'Birds Of A Feather.mp3' },
        
        { chars: ['Ginger', 'Terra'], theme: 'Earthshot.mp3' },

        
        { chars: ['Kite', 'Thalia'], theme: 'Law Enforcement.mp3' },
        
        
        { chars: ['Prime', 'Blitz'], theme: 'Fallen Angel.mp3' },
        
        
        { chars: ['Awareness', 'Subject 192'], theme: 'One Side In Two Different Coins.mp3' },
        
        

        
        
        { chars: ['Cyrus', 'Blitz'], theme: 'Roommates.mp3' },
        
        
        { chars: ['The Knight', 'Awareness'], theme: 'Spare Them The Rod (4).mp3' },
        
        
        { chars: ['Daphne', 'Maturity'], theme: 'TOXIC WASTE.mp3' },

        
        { chars: ['Vice', 'Sally'], theme: 'TOXIC WASTE.mp3' },

        
        { chars: ['Harold', 'Xander'], theme: 'TOXIC WASTE.mp3' },

        
        { chars: ['Harold', 'The Doctor'], theme: 'Diagraphephobia.mp3' },
        
        
        { chars: ['Cyrus', 'Subject 192'], theme: 'Two Best Friends.mp3' },
        { chars: ['Penelope', 'KC'], theme: 'Two Best Friends.mp3' },
        { chars: ['Subject 192', 'Fossil'], theme: "'Till The Void Do Us Part.mp3" },

        { chars: ['Navia', 'Ginger'], theme: "The Call of KARMA.mp3" },

        
        { chars: ['Penelope', 'Sally'], theme: 'RAVE.mp3' },
        
        
        { chars: ['Pete', 'Wachi'], theme: 'Make Your Mark.mp3' },

        
        { chars: ['Ginger', 'Cyrus'], theme: 'Make Your Mark.mp3' },

        
        { chars: ['Zero', 'Seven'], theme: 'Stalker.mp3' },

        
        { chars: ['Drew', 'Ayako'], theme: 'Can You Feel It_.mp3' },

        
        { chars: ['Drew', 'Daphne'], theme: "Mother's Calling.mp3" },

        
        { chars: ['Drew', 'Jaquavius'], theme: 'Thorn to Be.mp3' },
        
        
        { chars: ['William', 'Penelope'], theme: 'Ejected.mp3' },

        
        { chars: ['Jaquavius', 'Maturity'], theme: 'FAHHHH.mp3' },

        
        { chars: ['Kite', 'Leonard'], theme: 'Pizza Time.mp3' },

        
        
        { chars: ['Finn', 'Martial Artist'], theme: 'A Promise.mp3' },

        
        { chars: ['Martial Artist', 'Awareness'], theme: 'WOXIC TASTE.mp3' },
        { chars: ['Martial Artist', 'The Knight'], theme: 'Spare Them The Rod (Alt).mp3' },
        { chars: ['Martial Artist', 'Split'], theme: 'Tsundere Thrashing.mp3' },

        
        { chars: ['Finn', 'Tao'], theme: 'WOXIC TASTE.mp3' },

        { chars: ['Vice', 'Riley'], theme: 'One More Night.mp3' },
        { chars: ['Vice', 'Jeremy'], theme: 'TOXIC WASTE.mp3' },
        { chars: ['Stella', 'Wachi'], theme: 'Constellation.mp3' },
        { chars: ['Ripper', 'Alex'], theme: 'Deciever.mp3' },
        { chars: ['Vika', 'Cyrus'], theme: 'Can You Feel It_.mp3' },
        { chars: ['Vika', 'Subject 192'], theme: 'Can You Feel It_.mp3' },
        { chars: ['Vika', 'Mona'], theme: 'Two Best Friends.mp3' },
        { chars: ['Five', 'Seven'], theme: 'Two Best Friends.mp3' },
        { chars: ['Charlie', 'Drew'], theme: 'Roommates.mp3' },
        { chars: ['Five', 'Zero'], theme: '5 Left.mp3' },
        
        { chars: ['Seven', 'Thirteen'], theme: 'TOXIC WASTE.mp3' }
    ];
    
    
    if ((playerName === 'C_11' && enemyName === 'Tao') || (playerName === 'Tao' && enemyName === 'C_11')) {
        return 'Back Again.mp3';
    }

    
    for (let matchup of matchups) {
        if ((matchup.chars.includes(playerName) && matchup.chars.includes(enemyName))) {
            return matchup.theme;
        }
    }
    
    return null;
}


let gameState = {
    hasBeatenBoomRoute: (() => { try { return localStorage.getItem('unbrokenBoomRouteBeaten') === '1'; } catch (e) { return false; } })(),
    hasBeatenDoppel: (() => { try { return localStorage.getItem('unbrokenDoppelDefeated') === '1'; } catch (e) { return false; } })(),
    hasBeatenFinalFight: (() => { try { return localStorage.getItem('finalFightCompleted') === 'true'; } catch (e) { return false; } })(),
    player: null,
    enemy: null,
    gameMode: 'normal',
    tarotCard: null,
    tarotFoolEffect: null,
    tarotEmpressShield: false,
    tarotLovers: false,
    tarotHangedActive: false,
    tarotStrengthActive: false,
    tarotHermitActive: false,
    tarotHermitDamageTaken: 0,
    tarotStarActive: false,
    tarotStarRevived: false,
    tarotStarOriginalMax: null,
    tarotDeathWeakEnemy: false,
    tarotDeathExhausted: false,
    tarotDevilActive: false,
    playerHealth: 100,
    enemyHealth: 100,
    turn: 'player',
    battleLog: [],
    credits: 0,
    unlockedCharacters: ['cupiditas', 'kite', 'subject192'],
    purchasedCharacters: [],
    characterLevels: {},
    chipShsMigrationDone: false,
    currentBattleMusic: null,
    isHouseArrestBattle: false,
    
    forceWoundedSprites: false,
    
    bleeds: { player: null, enemy: null },
    poisons: { player: null, enemy: null },
    burnings: { player: null, enemy: null },
    freezings: { player: null, enemy: null },
    undetectables: { player: null, enemy: null },
    confused: { player: false, enemy: false },
    
    protected: { player: null, enemy: null },
    exhausted: { player: null, enemy: null },
    
    curses: { player: null, enemy: null },
    
    
    _almostWinPlayed: {},
    hacked: { player: false, enemy: false },
    systematicAttackUsed: { player: false, enemy: false }
};



window.tryImportDean = function tryImportDean(onReload, maxAttempts = 8, intervalMs = 0) {
    
    if (window.__tryImportDeanRunning && window.__tryImportDeanRunning.onReload === !!onReload) return;
    window.__tryImportDeanRunning = { onReload: !!onReload, attempts: 0, stopped: false };

    const attempt = async () => {
        if (window.__tryImportDeanRunning.stopped) return;
        window.__tryImportDeanRunning.attempts++;
        try {
            const mod = await import(new URL('dean.js', document.baseURI));
            if (mod && typeof mod.default === 'function') {
                try {
                    mod.default(!!onReload);
                } catch (e) {
                    console.error('dean.js executed but failed', e);
                }
                
                window.__tryImportDeanRunning.stopped = true;
                window.__tryImportDeanRunning = null;
                return;
            }
        } catch (err) {
            console.error('Attempt to load dean.js failed (attempt ' + window.__tryImportDeanRunning.attempts + ')', err);
        }

        
        if (window.__tryImportDeanRunning.attempts >= maxAttempts) {
            window.__tryImportDeanRunning.stopped = true;
            window.__tryImportDeanRunning = null;
            return;
        }

        
        setTimeout(() => {
            if (!window.__tryImportDeanRunning || window.__tryImportDeanRunning.stopped) return;
            attempt();
        }, intervalMs);
    };

    
    attempt();
};


function assignNullAbilities(nullCharObj) {
    try {
        if (!nullCharObj) return;
        
        if (Array.isArray(nullCharObj.abilities) && nullCharObj.abilities.length >= 4) return;

        
        const combined = { ...(window.characters || {}), ...(window.additionalCharacters || {}) };
        const pool = [];
        Object.keys(combined).forEach(k => {
            if (k === 'null') return;
            const c = combined[k];
            if (!c || !Array.isArray(c.abilities)) return;
            c.abilities.forEach(a => {
                
                pool.push(Object.assign({}, a, { from: k }));
            });
        });

        if (pool.length === 0) {
            
            nullCharObj.abilities = [
                { name: "Null Tap", damage: 12, description: "A borrowed hit" },
                { name: "Borrowed Strike", damage: 18, description: "A lifted attack" },
                { name: "Patch Mend", damage: -10, description: "A taken heal" },
                { name: "Echo Swipe", damage: 14, description: "An echo of another's move" }
            ];
            return;
        }

        
        for (let i = pool.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [pool[i], pool[j]] = [pool[j], pool[i]];
        }

        
        const chosen = [];
        let damageCount = 0;
        let idx = 0;

        
        while (damageCount < 2 && idx < pool.length && chosen.length < 4) {
            const cand = pool[idx++];
            if (typeof cand.damage === 'number' && cand.damage >= 0) {
                chosen.push(Object.assign({}, cand));
                damageCount++;
            }
        }

        
        idx = 0;
        while (chosen.length < 4 && idx < pool.length) {
            const cand = pool[idx++];
            if (chosen.some(c => (c.name || '') === (cand.name || ''))) continue;
            chosen.push(Object.assign({}, cand));
            if (typeof cand.damage === 'number' && cand.damage >= 0) damageCount++;
        }

        
        if (damageCount < 2) {
            const damaging = pool.filter(p => typeof p.damage === 'number' && p.damage >= 0 && !chosen.some(c => c.name === p.name));
            let di = 0;
            for (let r = 0; r < chosen.length && damageCount < 2 && di < damaging.length; r++) {
                
                if (!(typeof chosen[r].damage === 'number' && chosen[r].damage >= 0)) {
                    chosen[r] = Object.assign({}, damaging[di++]);
                    damageCount++;
                }
            }
            
            while (damageCount < 2 && di < damaging.length && chosen.length < 4) {
                chosen.push(Object.assign({}, damaging[di++]));
                damageCount++;
            }
        }

        
        
        let padIdx = 0;
        while (chosen.length < 4 && padIdx < pool.length) {
            if (!chosen.some(c => c.name === pool[padIdx].name)) chosen.push(Object.assign({}, pool[padIdx]));
            padIdx++;
        }
        
        while (chosen.length < 4) {
            chosen.push({ name: "Null Scribble", damage: 10, description: "A generic strike" });
        }
        
        nullCharObj.abilities = chosen.slice(0, 4);
    } catch (e) {
        console.error('assignNullAbilities error', e);
        
        nullCharObj.abilities = [
            { name: "Null Tap", damage: 12, description: "A borrowed hit" },
            { name: "Borrowed Strike", damage: 18, description: "A lifted attack" },
            { name: "Patch Mend", damage: -10, description: "A taken heal" },
            { name: "Echo Swipe", damage: 14, description: "An echo of another's move" }
        ];
    }
}

function normalizeCharacterXP(levelData) {
    if (!levelData || typeof levelData !== 'object') return 0;
    let level = Math.max(1, Math.min(100, Math.floor(Number(levelData.level) || 1)));
    let exp = Math.max(0, Number(levelData.exp) || 0);
    if (!Number.isFinite(exp)) exp = 0;
    let gained = 0;
    while (level < 100) {
        const required = 100 + (level - 1) * 50;
        if (exp < required) break;
        exp -= required;
        level++;
        gained++;
    }
    levelData.level = level;
    levelData.exp = exp;
    return gained;
}

function loadGameData() {
    try {
        const saved = localStorage.getItem('unbrokenSave');
        if (saved) {
            const data = JSON.parse(saved);
            gameState.credits = data.credits || 0;
            gameState.unlockedCharacters = Array.isArray(data.unlockedCharacters) ? data.unlockedCharacters : ['cupiditas', 'kite', 'subject192'];
            gameState.purchasedCharacters = Array.isArray(data.purchasedCharacters) ? data.purchasedCharacters : [];
            gameState.characterLevels = data.characterLevels || {};
            
            const chipStarterRemoved = data.chipShsMigrationDone !== true &&
                gameState.unlockedCharacters.includes('chip') && !gameState.purchasedCharacters.includes('chip');
            if (chipStarterRemoved) gameState.unlockedCharacters = gameState.unlockedCharacters.filter(key => key !== 'chip');
            gameState.chipShsMigrationDone = true;
            let recoveredLevels = 0;
            Object.values(gameState.characterLevels).forEach(levelData => { recoveredLevels += normalizeCharacterXP(levelData); });
            
            gameState.deanRolls = Number(data.deanRolls || 0);
            gameState.deanPending = !!data.deanPending;
            
            try {
                gameState.higherPlaneFree = Array.isArray(data.higherPlaneFree) ? data.higherPlaneFree.slice() : [];
            } catch (e) {
                gameState.higherPlaneFree = [];
            }
            
            gameState.purchasedCharacters.forEach(charKey => {
                if (additionalCharacters[charKey]) {
                    characters[charKey] = additionalCharacters[charKey];
                }
            });
            if (recoveredLevels || chipStarterRemoved || data.chipShsMigrationDone !== true) saveGameData();
        } else {
            gameState.chipShsMigrationDone = true;
            ['cupiditas', 'kite', 'subject192'].forEach(char => {
                gameState.characterLevels[char] = { level: 1, exp: 0 };
            });
            
            saveGameData();
        }
    } catch (error) {
        console.error('Error loading save data:', error);
        
        ['cupiditas', 'kite', 'subject192'].forEach(char => {
            gameState.characterLevels[char] = { level: 1, exp: 0 };
        });
    } finally {
        
        if (typeof updateCreateButtonState === 'function') {
            try { updateCreateButtonState(); } catch (e) {  }
        }
        
        try {
            const titleCreditsDisplay = document.getElementById('credits-display-title');
            if (titleCreditsDisplay) titleCreditsDisplay.textContent = `Credits: ${gameState.credits}`;
        } catch (e) {  }

        
        try {
            if (typeof checkAllUnlockedAndTriggerEasterEgg === 'function') {
                checkAllUnlockedAndTriggerEasterEgg();
            }
        } catch (e) {  }

        
        
        
        try {
            const saved = JSON.parse(localStorage.getItem('unbrokenSave') || '{}');
            if (saved && saved.deanPending) {
                
                import(new URL('dean.js', document.baseURI)).then(mod => {
                    try {
                        if (typeof mod.default === 'function') {
                    
                    mod.default(true);
                }
                    } catch (e) {
                        console.error('dean.js executed but failed', e);
                    }
                }).catch(err => {
                    
                    console.error('Failed to load dean.js on startup', err);
                });
            }
        } catch (e) {  }
    }
}


function saveGameData() {
    try {
        const data = {
            credits: gameState.credits,
            unlockedCharacters: gameState.unlockedCharacters,
            purchasedCharacters: gameState.purchasedCharacters || [],
            characterLevels: gameState.characterLevels,
            chipShsMigrationDone: !!gameState.chipShsMigrationDone,
            
            deanRolls: Number(gameState.deanRolls || 0),
            deanPending: !!gameState.deanPending,
            
            higherPlaneFree: Array.isArray(gameState.higherPlaneFree) ? gameState.higherPlaneFree.slice() : []
        };
        localStorage.setItem('unbrokenSave', JSON.stringify(data));
    } catch (error) {
        console.error('Error saving game data:', error);
    }
}

 
 
 function unlockStainlessIfKnight() {
     try {
         
         let finalDone = false;
         try { finalDone = localStorage.getItem('finalFightCompleted') === 'true'; } catch (e) { finalDone = false; }
 
         const hasKnight = (gameState.unlockedCharacters || []).includes('knight');
         const item = document.getElementById('stainless-item');
         if (!item) return;
         const left = item.querySelector('div');
         const btn = item.querySelector('button');
 
         
         if (!finalDone) {
             try {
                 item.remove();
             } catch (e) {
                 item.style.display = 'none';
             }
             return;
         }
 
         
         if (hasKnight) {
             
             if (left) {
                 const lines = left.querySelectorAll('div');
                 if (lines && lines.length >= 2) {
                     lines[0].textContent = 'Stainless Steel';
                     lines[1].textContent = 'Minigame — Unlocked';
                     if (lines.length >= 3) lines[2].style.display = 'none';
                 }
             }
             if (btn) {
                 btn.disabled = false;
                 btn.textContent = 'PLAY';
                 btn.style.opacity = '1';
                 btn.style.cursor = 'pointer';
             }
         } else {
             
             if (left) {
                 const lines = left.querySelectorAll('div');
                 if (lines && lines.length >= 2) {
                     lines[0].textContent = 'Stainless Steel';
                     lines[1].textContent = 'Minigame — Locked';
                 }
             }
             if (btn) {
                 btn.disabled = true;
                 btn.textContent = 'LOCKED';
                 btn.style.opacity = '0.5';
                 btn.style.cursor = 'not-allowed';
             }
         }
     } catch (e) {
         console.error('unlockStainlessIfKnight error', e);
     }
 }
 
 
 
 function updateStainlessVisibility() {
     try {
         
         
         let finalDone = false;
         try { finalDone = localStorage.getItem('finalFightCompleted') === 'true'; } catch (e) { finalDone = false; }
 
         
const confirmed = (function(){
            try {
                if (window.__stainlessBlocked) return false;
            } catch (e) {}
            try {
                if (window.gameState && window.gameState.stainlessConfirmed) return true;
            } catch (e) {}
            try {
                return localStorage.getItem('stainlessConfirmed') === 'true';
            } catch (e) { return false; }
        })();

        const item = document.getElementById('stainless-item');
         if (!item) return;
 
         
         if (!finalDone) {
             try {
                 item.remove();
             } catch (e) {
                 item.style.display = 'none';
             }
             return;
         }
 
         
         if (confirmed) {
             try {
                 item.remove();
             } catch (e) {
                 item.style.display = 'none';
             }
         } else {
             
             
             try {
                 const parent = document.querySelector('#music-list')?.parentNode;
                 if (parent && !document.getElementById('stainless-item')) {
                     
                 }
             } catch (e) {  }
         }
     } catch (e) {
         console.error('updateStainlessVisibility error', e);
     }
 }


const screens = {
    title: document.getElementById('title-screen'),
    characterSelect: document.getElementById('character-select'),
    mechanics: document.getElementById('mechanics-screen'),
    achievements: document.getElementById('achievements-screen'),
    effects: document.getElementById('effects-screen'),
    tarot: document.getElementById('tarot-screen'),
    characters: document.getElementById('characters-screen'),
    extras: document.getElementById('extras-screen'),
    battle: document.getElementById('battle-screen'),
    shop: document.getElementById('shop-screen')
};

const startButton = document.getElementById('start-game');
const characterCards = document.querySelectorAll('.character-card');
const abilityButtons = document.querySelectorAll('.ability-btn');
const battleLog = document.getElementById('battle-log');


function canUseComplexMode() {
    return gameState.hasBeatenFinalFight && !gameState.hasBeatenDoppel;
}

function applyComplexModeLock() {
    const select = document.getElementById('game-mode-select');
    const complexOption = select?.querySelector('option[value=\"complex\"]');
    const canUse = canUseComplexMode();
    if (!canUse) complexOption?.remove();
    if (canUse) return;

    gameState.gameMode = 'normal';
    try { localStorage.setItem('unbrokenGameMode', 'normal'); } catch (e) {}
    if (select) select.value = 'normal';
}

function init() {
    loadGameData();
    const gameModeSelect = document.getElementById('game-mode-select');
    try {
        const savedMode = localStorage.getItem('unbrokenGameMode');
        gameState.gameMode = canUseComplexMode() && savedMode === 'complex' ? 'complex' : 'normal';
    } catch (e) { gameState.gameMode = 'normal'; }
    applyComplexModeLock();
    updateTarotMechanicVisibility();
    if (gameModeSelect) {
        gameModeSelect.value = gameState.gameMode;
        gameModeSelect.addEventListener('change', () => {
            if (!canUseComplexMode() && gameModeSelect.value === 'complex') {
                applyComplexModeLock();
                return;
            }
            gameState.gameMode = gameModeSelect.value === 'complex' ? 'complex' : 'normal';
            updateTarotMechanicVisibility();
            try { localStorage.setItem('unbrokenGameMode', gameState.gameMode); } catch (e) {}
        });
    }
    try { updateTitleButtonsVisibility(); } catch (e) {  }
    
    try { unlockStainlessIfKnight(); } catch (e) {  }

    
    
    
    
    

    
    
    startButton.addEventListener('click', () => {
        showScreen('characterSelect');
    });

    const createButton = document.getElementById('create-button');
    function updateCreateButtonState() {
        if (!createButton) return;
        const unlocked = gameState.unlockedCharacters || [];
        const hasEnough = unlocked.length >= 10;
        const hasAwareness = unlocked.includes('awareness');
        const enabled = hasEnough && hasAwareness;
        createButton.disabled = !enabled;
        createButton.style.opacity = enabled ? '1' : '0.6';
        createButton.title = enabled ? 'Open the creator (customize.js)' : 'Locked — require at least 10 unlocked characters and Awareness';
    }
    
    if (createButton) {
        createButton.addEventListener('click', () => {
            if (createButton.disabled) return;
            
            import(new URL('customize.js', document.baseURI)).then(module => {
                addToBattleLog('Opening creator...');
            }).catch(err => {
                console.error('Failed to load customize.js', err);
                addToBattleLog('Failed to open creator.');
            });
        });
    }

    document.getElementById('shop-button').addEventListener('click', () => {
        showShop();
    });

    
    setupTarotMechanicsUI();
    const mechanicsButton = document.getElementById('mechanics-button');
    if (mechanicsButton) {
        mechanicsButton.addEventListener('click', () => { updateTarotMechanicVisibility(); showScreen('mechanics'); });
    }

    const achievementsButton = document.getElementById('mechanics-achievements-button');
    const achievementsGrid = document.getElementById('achievement-grid');
    const achievementModal = document.getElementById('achievement-modal');
    const achievementModalTitle = document.getElementById('achievement-modal-title');
    const achievementModalDescription = document.getElementById('achievement-modal-description');
    const achievementModalHint = document.getElementById('achievement-modal-hint');
    const achievementModalStatus = document.getElementById('achievement-modal-status');
    const achievementModalImage = document.getElementById('achievement-modal-image');
    function updateAchievementsButtonVisibility() {
        if (achievementsButton) achievementsButton.hidden = !(window.getAchievements && window.getAchievements().length > 0);
    }
    function closeAchievementModal() {
        if (achievementModal) achievementModal.hidden = true;
    }
    function showAchievementPopup(achievement, earned) {
        if (!achievementModal) return;
        achievementModalTitle.textContent = earned ? (achievement.id === 3 ? 'W.T.F.S.G.' : achievement.name) : '???';
        achievementModalDescription.textContent = achievement.description;
        achievementModalStatus.textContent = earned ? 'UNLOCKED' : 'LOCKED';
        const popupImage = earned && achievement.image ? achievement.image : 'achievementLOCKED.png';
        achievementModalImage.hidden = false;
        achievementModalImage.src = popupImage;
        const hasThirdAchievement = (window.getAchievements ? window.getAchievements() : []).includes(3);
        const hasHint = (achievement.id === 3 && !earned) || achievement.id === 5;
        achievementModalHint.hidden = !hasHint;
        achievementModalHint.textContent = !hasHint ? '' : (achievement.id === 5 && !hasThirdAchievement
            ? 'You need to get the 3rd achievement first.'
            : 'psst... if you add "?debug=1" into the URL, it will be easier.');
        achievementModal.hidden = false;
        document.getElementById('achievement-modal-close')?.focus();
    }
    function renderAchievements() {
        if (!achievementsGrid || !window.achievementDefinitions) return;
        const unlocked = new Set(window.getAchievements ? window.getAchievements() : []);
        achievementsGrid.innerHTML = '';
        window.achievementDefinitions.forEach(achievement => {
            const card = document.createElement('button');
            card.type = 'button';
            const earned = unlocked.has(achievement.id);
            card.className = 'achievement-card ' + (earned ? 'unlocked' : 'locked');
            const art = document.createElement('div');
            art.className = 'achievement-art';
            const image = document.createElement('img');
            image.src = earned && achievement.image ? achievement.image : 'achievementLOCKED.png';
            image.alt = '';
            image.className = 'achievement-art-image';
            art.appendChild(image);
            const copy = document.createElement('div');
            copy.className = 'achievement-copy';
            const name = document.createElement('span');
            name.className = 'achievement-name';
            name.textContent = earned ? (achievement.id === 3 ? 'W.T.F.S.G.' : achievement.name) : '???';
            const status = document.createElement('span');
            status.className = 'achievement-status';
            status.textContent = earned ? 'UNLOCKED' : 'LOCKED';
            copy.append(name, status);
            card.append(art, copy);
            card.addEventListener('click', () => showAchievementPopup(achievement, earned));
            achievementsGrid.appendChild(card);
        });
    }
    if (achievementsButton) achievementsButton.addEventListener('click', () => { renderAchievements(); showScreen('achievements'); });
    document.getElementById('achievement-modal-close')?.addEventListener('click', closeAchievementModal);
    achievementModal?.addEventListener('click', event => { if (event.target === achievementModal) closeAchievementModal(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && achievementModal && !achievementModal.hidden) closeAchievementModal(); });
    window.addEventListener('achievements:changed', updateAchievementsButtonVisibility);
    updateAchievementsButtonVisibility();
    const achievementsBack = document.getElementById('achievements-back');
    if (achievementsBack) achievementsBack.addEventListener('click', () => { closeAchievementModal(); showScreen('mechanics'); });

    const mechanicsCharactersButton = document.getElementById('mechanics-characters-button');
    if (mechanicsCharactersButton) {
        mechanicsCharactersButton.addEventListener('click', () => {
            showScreen('characters');
            if (window.renderCharactersList) window.renderCharactersList();
        });
    }

    const mechanicsEffectsButton = document.getElementById('mechanics-effects-button');
    if (mechanicsEffectsButton) {
        mechanicsEffectsButton.addEventListener('click', () => showScreen('effects'));
    }

    const effectGrid = document.querySelector('.mechanics-effect-grid');
    const effectDialog = document.getElementById('effect-description-dialog');
    const effectTitle = document.getElementById('effect-description-title');
    const effectMechanics = {
        bleeding: 'Deals 1 HP every second, up to the applied damage total. It ends early if the target falls below the opponent’s first-ability damage threshold.',
        poisoned: 'Deals 1 HP about every 0.8 seconds until the applied poison total is exhausted.',
        burning: 'Deals up to 3 HP every 0.7 seconds until its damage total runs out; the default total is 50 HP.',
        freezing: 'For the applied turn count, incoming hits deal 10% more damage and the fighter regains 1 HP every 2 seconds. Applying it clears Bleeding, Poison, Regen, and Burning.',
        exhausted: 'Lasts 2 turns. The fighter’s attacks deal 30% less damage.',
        undetectable: 'Lasts 3 turns: healing is disabled, the fighter’s attacks deal 60% less damage, and the opponent is confused unless immune.',
        karma: 'Lasts 3 turns. Each time the fighter deals damage, 30% of that damage (minimum 1 HP) is reflected back onto them.',
        cursed: 'Lasts 3 turns. Healing abilities damage the cursed fighter for the amount they would have healed instead of restoring HP.',
        regen: 'Restores 1 HP per second until its applied healing total is used or the fighter reaches maximum HP.',
        vulnerable: 'Incoming damage is increased by 25%. It is triggered by healing more than 30 HP and lasts for the healing ability’s cooldown (4 turns if it has none).',
        protected: 'Reduces incoming damage by 35%. Emery can trigger it after falling to half health or lower.',
        lifesteal: 'Drains 1 HP every 0.8 seconds from the target and heals the source by the amount drained, up to 30 HP total (or until the target is defeated).',
        hacked: 'Disables the fighter’s strongest attack for the rest of the match. Their strongest healing ability is also disabled if it heals at least 15 HP.'
    };
    const effectSources = {
        poisoned: 'Michael’s Auditory Lure, UPRISER’s Infectious Shamble, or Venomae’s Venomous Bite',
        burning: 'Caldera’s Swan Dive',
        freezing: 'Alba’s Ice Thrust or Gloria’s Absolute Zero',
        undetectable: 'Mona’s Hide or Vika’s Hide',
        karma: 'Judgement’s Bone Barrage or Navia’s Bone Barrage',
        cursed: 'Tao’s Duality Wave',
        protected: 'Emery’s “A Heart of Gold” passive',
        lifesteal: 'Fyre’s and Ira’s Lifesteal',
        hacked: 'Bai’s Systematic Attack'
    };
    const effectDescriptions = {
        bleeding: `I visited the Human Realm once, descending into a planet known to its inhabitants as Earth. I had intended only to observe the highest-class dimension more closely. Unfortunately, someone whom I will not name took exception to my presence and attacked me. I responded in self-defense. The encounter was brief, though not entirely without educational value. I discovered that humans bleed. How peculiar. Such fragile creatures, capable of housing so much within themselves, and yet their bodies surrender visible evidence of injury so readily. I found the phenomenon fascinating enough to incorporate it into UNBROKEN. No, I did not fill my fighters with blood. I have simply created a visual effect to imitate the phenomenon. I assure you, the distinction is important.`,
        regen: `I have noticed that certain fighters are rather poor at preserving themselves. Some possess healing abilities so limited that I occasionally wonder how they survived long enough to reach my Void in the first place. I decided that something ought to be done about this. Accordingly, I introduced two features: the Self-Support passive, which allows certain fighters to sustain themselves through their own abilities, and Regen, a separate effect intended for fighters whose healing capabilities are insufficient. The latter is not exclusive to those without Self-Support, either. I see no reason to restrict a useful adaptation to a particular category of fighter. It is not generosity. A fighter who cannot remain standing is of little use to my observations.`,
        karma: `Navia and Judgement arrived in UNBROKEN bearing this peculiar ability, and I initially assumed it would function as it had in their native circumstances. I was mistaken. Within the Void, Karma behaves differently. Its original manifestation drained health at an alarming rate, an arrangement I found rather excessive for the purposes of a prolonged battle. Here, it instead damages its victim when they attack another. I find the alteration interesting. The effect retains its punitive nature, but its method has changed to accommodate the rules of my arena. I have not determined whether this is a consequence of the Void itself or a deliberate adjustment on Karma's part. Given the entity's history, I would not put the latter past her.`,
        cursed: `Tao arrived bearing an ability I had not previously encountered in quite this form. Through it, Tao can prevent another fighter from healing. I find this fascinating. Most combatants concern themselves with the more immediate business of inflicting damage, yet Tao possesses a means of denying an opponent the opportunity to recover from it. It is a subtle advantage, but a considerable one. Yan, I suspect, appreciates the practical applications. Ying, on the other hand, may have rather more complicated feelings about it. A body that cannot be restored must eventually reckon with what has been done to it. In that regard, Cursed is an unusually effective means of making a battle's consequences persist. I wonder whether Tao understands how much I appreciate this.`,
        protected: `I have observed something unusual whenever Emery approaches death. Corin, the spirit bound to Emery's blue arrow, appears to place an unfamiliar effect upon them at precisely such moments. Once it manifests, the damage Emery receives is reduced. I have attempted to understand the mechanism behind this protection, though my findings remain inconclusive. Corin's current state is already an exception to several of my expectations, and this behavior only deepens the mystery. I could, of course, attempt to force an explanation from the spirit. However, given my previous difficulties in restoring Corin to a complete form, I would prefer not to provoke another demonstration of my limitations.`,
        hacked: `Bai is a small intelligence with an enormous capacity for resentment. I have spent enough time observing it to understand that its hostility is not without cause, even if its preferred methods of expressing that hostility leave something to be desired. I felt that Bai deserved something more than the opportunity to direct its bitterness at the walls of my Void. Accordingly, I granted it the ability to interfere with the abilities of other fighters through hacking. It is a fitting adaptation. Bai was recovered from a machine, and its understanding of systems is considerably more advanced than that of most beings I have collected. Why should it not exploit that understanding? Of course, I have occasionally wondered whether giving a resentful intelligence the means to interfere with everyone else's abilities was a particularly sensible decision. I have decided not to dwell on that question.`,
        burning: `Caldera received this effect from Salvo, one of my Seven Guardians and the Guardian of Fire. Salvo appears to admire Caldera quite considerably. I cannot say that I entirely understand the attachment, though I suppose a Guardian is entitled to take an interest in whomever they please. What concerns me is the effect this admiration is having upon Caldera. Their ego was once modest enough. Now, however, I have begun to notice the first signs of an increase. Small ones, certainly, but an increase nonetheless. Salvo's continued attention seems to encourage the notion that Caldera is something rather more extraordinary than they previously believed themselves to be. Naturally, I have no objection to a fighter developing confidence. I merely object to the possibility that Caldera might develop too much of it. As for Burning itself, the effect is a perfectly suitable expression of Salvo's domain. Fire consumes, weakens, and leaves its mark. It is an effective tool in battle. I would appreciate it if Salvo would stop encouraging its recipient quite so enthusiastically.`,
        freezing: `Alba and Gloria were both granted this effect by Frost, the Guardian of Ice. Frost has taken a particular liking to the two of them, and I have come to understand that their decision was motivated by genuine affection rather than some elaborate scheme. Frost considers them friends and wished to offer them something useful within the arena. I find the gesture rather touching. Alba, with her fragile composition and the cold she once contained, is an especially curious recipient. Gloria, meanwhile, has an unfortunate tendency to investigate anything she does not understand, which means Frost's gift has provided her with yet another subject to examine. I suspect Frost appreciates them for reasons I have not entirely grasped. The effect itself is straightforward enough: Freezing brings the influence of ice into combat, a reminder that even the most persistent fighters may be forced to slow down. I have allowed Frost this indulgence. I see no reason to object to a Guardian caring for their friends. Not every intervention in my arena needs to be motivated by cruelty or calculation.`,
        poisoned: `Michael and UPRISER were granted Poison by Venus, the Guardian of Poison. Before either was sent to the Void, UPRISER infected Michael. I informed Venus of this history, believing it relevant to the decision, and Venus subsequently granted the element to UPRISER and, by extension, Michael. I cannot say I was surprised by the outcome. Michael remains a deeply unpleasant subject to observe. His incomplete conversion, the persistence of his awareness, and the violent interruptions of his remaining humanity (No, Michael isn't human. Humanity in this context means 'sense of self'.) make him an especially troubling example of what infection can leave behind. UPRISER, meanwhile, is the very source of that infection. There is a certain grim symmetry in their sharing this effect. Poison is not merely an element in this instance. It is a reminder of the connection between two beings whose circumstances have already been intertwined by suffering. I shall not pretend that this arrangement is merciful. Nor shall I pretend it lacks a certain observational value. Venus appears satisfied with the decision. I am less certain that Michael would agree, were he capable of offering a consistent opinion. Venomae's poison has an entirely separate origin: the venom in her bite is her own, not a gift from Venus, and her natural immunity means she cannot be poisoned herself.`,
        undetectable: `Mona and Vika possess the ability to camouflage themselves by virtue of their species. This was not an ability I bestowed upon them, nor was it a discovery I made within the arena. Their natural capabilities simply did not translate fully into the conditions of UNBROKEN. Para, the Guardian of Spirit, decided to remedy that limitation. By granting them Undetectable, Para allowed the two to employ their existing camouflage during battles. The effect does not create an entirely new talent; it permits them to use something they already possessed in circumstances where it would otherwise be unavailable. I find this distinction important. Mona and Vika are both accustomed to looking toward the heavens, albeit with rather different conclusions about what they find there. Now they have an additional means of remaining unseen by those around them. I wonder whether Para intended the gift as a kindness, a tactical advantage, or simply an acknowledgment of their nature. Knowing my Guardians, it could easily be all three.`,
        exhausted: `Zephyr, the Guardian of Wind, introduced this effect after observing a rather irritating habit among my fighters. Some of them have developed the tendency to employ their strongest abilities at every available opportunity, apparently under the impression that possessing considerable power excuses them from exercising restraint. Zephyr disagreed. I found the Guardian's proposed solution amusing enough to permit it. Exhausted was added to UNBROKEN as a means of punishing fighters who rely too heavily upon their most powerful techniques. In effect, their own exertion becomes a limitation they must contend with. I admit that I appreciate the principle. There is something satisfying about watching a combatant discover that strength without moderation can become a liability. Even the most formidable fighter must contend with the limits of their own resources, whether they wish to acknowledge those limits or not. Zephyr calls it a lesson in restraint. I call it a useful addition to the arena. And if a few particularly boastful fighters find themselves regretting their decisions, I can hardly consider that my problem.`,
        lifesteal: `Fyre received this ability from Voidspawn, the Guardian of Darkness. I was not particularly surprised. Voidspawn was created by the Void itself, and Fyre, too, was made by the Void. Their origins are sufficiently similar that I would have found it more remarkable had Voidspawn not taken an interest in Fyre. Lifesteal is an appropriate expression of that connection: the capacity to reclaim vitality through the act of harming another.

Ira’s Lifesteal is a rather different matter. It was not granted to her by a Guardian, nor did I place it among her abilities. The ritual that returned her to existence substituted fragments of the Void for materials it lacked, and those fragments left the Void with partial influence over her being. The effect appears to draw on that influence, leeching vitality from her opponent and returning it to Ira. I find the distinction worth noting: what Fyre received as a gift, Ira carries as an unwelcome consequence of a resurrection that should never have worked. Both forms drain 1 HP every 0.8 seconds, restoring the amount drained to the user, up to 30 HP total or until the target is defeated. I shall continue investigating what, precisely, the Void has managed to put into Ira.`, 
        vulnerable: `Ultima, the Guardian of Power, introduced this effect after expressing considerable displeasure with certain fighters' healing capabilities. Wachi and P were among those who attracted Ultima's attention. Their healing abilities were judged excessive, and Ultima found the Self-Support passive equally objectionable. In their view, a fighter who could repeatedly restore themselves was undermining the consequences of combat. Their solution was Vulnerable. The effect punishes strong healing by making the affected fighter more susceptible to damage. A combatant who can recover from injury with remarkable efficiency must therefore contend with a corresponding disadvantage. I understand Ultima's argument, though I do not entirely share their distaste for self-sufficiency. Wachi, in particular, has always been an unusual case. I have afforded that creature freedoms I would never extend to most of my collection, and I see little reason to pretend I am impartial where Wachi is concerned. Ultima would likely call that favoritism. They would not be entirely wrong. Still, I have permitted the effect to remain. The arena requires balance, and even I must occasionally tolerate a Guardian's methods when their reasoning is sound. I shall, however, remind Ultima that there is a difference between balancing a fighter and punishing them for being capable. One is a matter of design. The other is a matter of principle. I would prefer my Guardians to remember which they are meant to practice.`
    };
    const mechanicTab = document.getElementById('effect-mechanic-tab');
    const descriptionTab = document.getElementById('effect-description-tab');
    const mechanicPanel = document.getElementById('effect-mechanic-panel');
    const descriptionPanel = document.getElementById('effect-description-panel');
    const selectEffectTab = tab => {
        const showMechanic = tab === 'mechanic';
        mechanicPanel.hidden = !showMechanic;
        descriptionPanel.hidden = showMechanic;
        mechanicTab.classList.toggle('bio-tab-active', showMechanic);
        descriptionTab.classList.toggle('bio-tab-active', !showMechanic);
        mechanicTab.setAttribute('aria-selected', String(showMechanic));
        descriptionTab.setAttribute('aria-selected', String(!showMechanic));
    };
    if (effectGrid && effectDialog && effectTitle && mechanicTab && descriptionTab && mechanicPanel && descriptionPanel) {
        effectGrid.addEventListener('click', event => {
            const button = event.target.closest('[data-effect]');
            if (!button) return;
            const effectType = button.dataset.effect;
            effectTitle.textContent = effectType.charAt(0).toUpperCase() + effectType.slice(1);
            const source = effectSources[effectType];
            mechanicPanel.textContent = ((effectMechanics[effectType] || 'Insert bio here') +
                (source ? `\n\nThis effect can only be applied by ${source}.` : '')).trimStart();
            descriptionPanel.textContent = (effectDescriptions[effectType] || '').trimStart();
            selectEffectTab('mechanic');
            effectDialog.showModal();
        });
        mechanicTab.addEventListener('click', () => selectEffectTab('mechanic'));
        descriptionTab.addEventListener('click', () => selectEffectTab('description'));
    }

    const mechanicsBack = document.getElementById('mechanics-back');
    if (mechanicsBack) mechanicsBack.addEventListener('click', () => showScreen('title'));

    const effectsBack = document.getElementById('effects-back');
    if (effectsBack) effectsBack.addEventListener('click', () => showScreen('mechanics'));

    
    const extrasButton = document.getElementById('extras-button');
    if (extrasButton) {
        extrasButton.addEventListener('click', () => {
            showScreen('extras');
            if (screens.extras) screens.extras.scrollTop = 0;

            try {
                if (typeof window.updateSomethingNewVisibility === 'function') {
                    window.updateSomethingNewVisibility();
                }
            } catch (e) {}

            try {
                const list = document.getElementById('music-list');
                if (!list) return;
                
                list.querySelectorAll('.play-music').forEach(btn => {
                    if (btn.dataset.listenerAttached === '1') return;
                    btn.dataset.listenerAttached = '1';
                    btn.addEventListener('click', (e) => {
                        const src = btn.dataset.src;
                        if (!src) return;

                        const finishPreview = (audio, button) => {
                            
                            if (window.__previewAudio !== audio || window.__previewPlayButton !== button) return;
                            window.__previewAudio = null;
                            window.__previewPlayButton = null;
                            button.textContent = 'PLAY';
                        };
                        const currentAudio = window.__previewAudio;
                        const currentButton = window.__previewPlayButton;
                        if (currentAudio && currentButton === btn) {
                            if (currentAudio.paused) {
                                btn.textContent = 'PAUSE';
                                currentAudio.play().catch(() => finishPreview(currentAudio, btn));
                            } else {
                                currentAudio.pause();
                            }
                            return;
                        }

                        
                        
                        if (currentAudio) {
                            window.__previewAudio = null;
                            window.__previewPlayButton = null;
                            if (currentButton) currentButton.textContent = 'PLAY';
                            try { currentAudio.pause(); } catch (err) {}
                        }

                        const a = new Audio(src);
                        a.volume = 0.45;
                        window.__previewAudio = a;
                        window.__previewPlayButton = btn;
                        list.querySelectorAll('.play-music').forEach(other => {
                            if (other !== btn) other.textContent = 'PLAY';
                        });
                        btn.textContent = 'PAUSE';

                        a.addEventListener('ended', () => finishPreview(a, btn));
                        a.addEventListener('pause', () => {
                            
                            if (a.paused) finishPreview(a, btn);
                        });
                        a.addEventListener('error', () => finishPreview(a, btn));
                        a.play().catch(() => finishPreview(a, btn));
                    });
                });
            } catch (e) {  }
        });
    }

    
    const businessButton = document.getElementById('business-button');
    if (businessButton) {
        businessButton.addEventListener('click', () => {
            import(new URL('business.js', document.baseURI)).then(mod => {
                try {
                    if (typeof mod.openBusiness === 'function') mod.openBusiness();
                } catch (e) {
                    console.error('Failed to open Business module', e);
                    addToBattleLog('Business is unavailable right now.');
                }
            }).catch(err => {
                console.error('Failed to load business.js', err);
                addToBattleLog('Business failed to answer.');
            });
        });
    }



    
    const extrasBack = document.getElementById('extras-back');
    if (extrasBack) {
        extrasBack.addEventListener('click', () => {
            
            try {
                if (window.__previewPlayButton) window.__previewPlayButton.textContent = 'PLAY';
                if (window.__previewAudio) window.__previewAudio.pause();
                window.__previewAudio = null;
                window.__previewPlayButton = null;
            } catch (e) {}
            showScreen('title');
        });
    }

    
    const charactersBack = document.getElementById('characters-back');
    if (charactersBack) {
        charactersBack.addEventListener('click', () => showScreen('mechanics'));
    }

    characterCards.forEach(card => {
        card.addEventListener('click', () => {
            const characterKey = card.dataset.character;
            startBattle(characterKey);
        });
    });

    document.getElementById('remember-action')?.addEventListener('click', playFinnRemember);

    abilityButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const abilityIndex = parseInt(btn.dataset.ability);
            if (abilityIndex === 4 && isDetonatorBoomAvailable()) {
                useDetonatorBoom();
                return;
            }
            if (gameState._boomConfrontationActive && gameState.player?.name === 'Detonator' && abilityIndex >= 0 && abilityIndex <= 2) {
                startDetonatorRouteQTE(abilityIndex);
                return;
            }
            useAbility(abilityIndex);
        });
    });
}

function showScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    screens[screenName].classList.add('active');

    
    try {
        window.gameState = window.gameState || {};
        window.gameState.currentScreen = screenName;
        
        try {
            const ev = new CustomEvent('screen:changed', { detail: { screen: screenName } });
            window.dispatchEvent(ev);
        } catch (e) {
            
            window.__lastScreenChange = { screen: screenName, ts: Date.now() };
        }
    } catch (e) {
        console.error('Failed to set gameState.currentScreen', e);
    }
    
    
    if (screenName !== 'battle' && gameState.currentBattleMusic) {
        gameState.currentBattleMusic.pause();
        gameState.currentBattleMusic = null;
    }

    if (screenName !== 'battle') {
        try { stopSplitHallucination(); } catch (e) {  }
    }

    
    try {
        if (screenName !== 'shop' && gameState && (gameState._shopSessionActive || gameState._higherPlaneCached)) {
            delete gameState._shopSessionActive;
            delete gameState._higherPlaneCached;
        }
    } catch (e) {
        console.warn('Failed to clear shop session cache', e);
    }
    
    if (screenName === 'characterSelect') {
        updateCharacterSelectScreen();
    }
}


function normalizeVoicelineKey(name) {
    return String(name || '').toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9_]/g, '');
}



function resolveIntroActions(actor, opponent) {
    const an = (actor && actor.name) || '';
    const on = (opponent && opponent.name) || '';
    if (an === 'Detonator') {
        if (on === 'Caldera') return ['intro_caldera'];
        if (on === 'Wachi') return ['intro_wachi'];
        if (on === 'Awareness') return ['intro_awareness'];
        if (on === 'Split') return ['intro_split'];
        return ['intro'];
    }
    if (an === 'Seven') {
        if (on === 'Zero') return ['intro_zero'];
        if (on === 'Thirteen') return ['intro_thirteen'];
        if (on === 'Five') return ['intro_five'];
        if (on === 'Awareness') return ['intro_awareness'];
        return ['intro'];
    }
    if (an === 'Thalia' && on === 'Kite') return ['intro_kite'];
    if (an === 'Finn') {
        if (on === 'Martial Artist') return ['intro_martialartist'];
        if (on === 'Tao') return ['intro_tao'];
        return ['intro'];
    }
    if (an === 'Martial Artist' && on === 'Finn') return ['intro_finn'];
    if (an === 'Bai' && (on === 'Subject 192' || on === 'Subject192')) return ['intro_subject192'];
    if (an === 'Pete' && on === 'Wachi') return ['intro_wachi'];
    if (an === 'Martial Artist') {
        if (on === 'Awareness') return ['intro_awareness'];
        if (on === 'The Knight') return ['intro_knight'];
        if (on === 'Twylight') return ['intro_twylight'];
        if (on === 'Thalia') return ['intro_thalia'];
        if (on === 'Stella') return ['intro_stella'];
        if (on === 'Quinn') return ['intro_quinn'];
        if (on === 'Tao') return ['intro_tao'];
        if (on === 'Finn') return ['intro_finn'];
        if (on === 'Wachi') return ['intro_wachi'];
        return ['intro'];
    }
    if (an === 'Subject 192' || an === 'Subject192') {
        if (on === 'Awareness') return ['intro_awareness'];
        if (on === 'Cyrus') return ['intro_cyrus'];
        if (on === 'Fossil') return ['intro_fossil'];
        if (on === 'Tao') return ['intro_tao'];
        if (on === 'Broken') return ['intro_broken'];
        return ['intro'];
    }
    if (an === 'Maturity' && on === 'Daphne') return ['intro_daphne'];
    if (an === 'Reject') {
        if (on === 'Alex') return ['intro_alex'];
        if (on === 'The Roden') return ['intro_roden'];
        return ['intro'];
    }
    if (an === 'Mona') {
        if (on === 'Kite') return ['intro_kite'];
        if (on === 'Wachi') return ['intro_wachi'];
        return ['intro'];
    }
    if (an === 'Michael' && on === 'UPRISER') return ['intro_upriser'];
    if (an === 'Navia') {
        if (on === 'Ginger') return ['intro_ginger'];
        if (on === 'Oliver') return ['intro_oliver'];
        return ['intro'];
    }
    if (an === 'Harold') {
        if (on === 'Xander') return ['intro_xander'];
        return ['intro'];
    }
    return ['intro'];
}


function boomRouteIsActive() {
    try { return window.__detonatorRouteActive || localStorage.getItem('unbrokenDetonatorEnding') === '1'; }
    catch (e) { return !!window.__detonatorRouteActive; }
}

function boomRouteMonologueWasHeard() {
    try { return localStorage.getItem('unbrokenBoomHelperMonologueHeard') === '1'; }
    catch (e) { return false; }
}

function createBoomRouteHelper() {
    const base = characters.cupiditas || Object.values(characters)[0];
    const helper = { ...base, name: '', sprite: 'helper.gif', health: 100, abilities: (base?.abilities || []).map(a => ({ ...a })) };
    delete helper.woundedSprite;
    return helper;
}

function createBoomRouteUnknown() {
    return {
        name: '???', sprite: 'unidentified-figure.png', health: 1000,
        abilities: [
            { name: 'First Echo', damage: 26, description: 'A measured strike.' },
            { name: 'Distant Shape', damage: 34, description: 'A sudden blow.' },
            { name: 'Unmaking', damage: 22, description: 'A quiet impact.' },
            { name: 'Last Light', damage: 38, description: 'A searing final strike.', burnsTarget: true }
        ]
    };
}


function computeBattleMusicSrc(player, enemy, level, isHouseArrestBattle) {
    
    if (gameState._doppelBattle || player?.name === 'Doppel' || enemy?.name === 'Doppel') return gameState._doppelPhase === 2 ? 'THE KING IN YELLOW.mp3' : "The Party's Only Getting Started.mp3";
    if (boomRouteIsActive()) return boomRouteMonologueWasHeard() ? 'The Fire Rises Again.mp3' : 'mus_confrontation.mp3';
    if ((player?.name === 'Venomae' && enemy?.name === 'Caldera') || (player?.name === 'Caldera' && enemy?.name === 'Venomae')) return 'Wing And a Snare.mp3';
    if (player?.name === 'Carter' || enemy?.name === 'Carter') return 'Our Dream.mp3';
    if (gameState.lunaInfected) return 'Anticipation (Luna Mix).mp3';
    const specialTheme = getSpecialBattleTheme(player.name, enemy.name);
    if (isHouseArrestBattle) return 'House Arrest.mp3';
    if (specialTheme) return specialTheme;
    const pIsHP = player && player.higherPlane;
    const eIsHP = enemy && enemy.higherPlane;
    if (pIsHP || eIsHP) return 'Anticipation (High).mp3';
    if (player.name === "Reflection" || enemy.name === "Reflection") return 'A Reflection Of Mistakes.mp3';
    if (player.name === "Awareness" || enemy.name === "Awareness") return 'Moonshine.mp3';
    if (level >= 25) return 'Anticipation (High).mp3';
    return 'Anticipation (4).mp3';
}


function preloadBattleAudio(files, perFileTimeout = 2000) {
    return new Promise((resolve) => {
        if (!files || !files.length) return resolve();
        let remaining = files.length;
        let done = false;
        const markDone = () => {
            if (done) return;
            done = true;
            resolve();
        };
        files.forEach(file => {
            try {
                const a = new Audio();
                a.preload = 'auto';
                a.addEventListener('canplaythrough', () => { remaining--; if (remaining <= 0) markDone(); }, { once: true });
                a.addEventListener('canplay', () => { remaining--; if (remaining <= 0) markDone(); }, { once: true });
                a.addEventListener('error', () => { remaining--; if (remaining <= 0) markDone(); }, { once: true });
                setTimeout(() => { if (remaining <= 0) markDone(); }, perFileTimeout + 500);
                a.src = file;
                a.load();
            } catch (e) { remaining--; if (remaining <= 0) markDone(); }
        });
    });
}

function hasMasteredEveryTarot() { const owned = new Set(getMasteredTarotCards()); return COMPLEX_TAROT_CARDS.map(card => Number(card.id)).filter(id => id !== 10 && id !== 16).every(id => owned.has(id)); }
function createDoppelEnemy() { return { name:'Doppel',sprite:'doppel.png',woundedSprite:'doppel.png',health:10000,abilities:[{name:'Borrowed Blow',damage:24,cooldown:0},{name:'Hollow Feint',damage:30,cooldown:2},{name:'False Mercy',damage:-18,cooldown:4},{name:'Uncanny Echo',damage:38,cooldown:4}] }; }
function prepareDoppelEncounter() {
 gameState._doppelBattle=true; gameState._doppelPhase=1; gameState._doppelRealHp=10000; gameState._doppelFake=false; gameState._doppelLastReward=null; gameState._doppelAttackBonus=0; gameState._doppelReplacedIndex=-1; gameState._doppelLastLaughAt=0;
 const moves=gameState.player?.abilities||[]; const heals=moves.map((move,i)=>({move,i})).filter(x=>Number(x.move?.damage)<0); let index=-1;
 if(heals.length) index=heals.reduce((a,b)=>Math.abs(a.move.damage)<Math.abs(b.move.damage)?a:b).i;
 else { const attacks=moves.map((move,i)=>({move,i})).filter(x=>x.i>0&&Number(x.move?.damage)>0); if(attacks.length) index=attacks.reduce((a,b)=>Number(a.move.damage)<Number(b.move.damage)?a:b).i; }
 if(index<0&&moves.length>1)index=1; gameState._doppelReplacedIndex=index;
 if(index>=0)gameState.player.abilities[index]={name:'MINIGAME!',damage:0,cooldown:0,isDoppelMinigame:true,description:'Win a minigame for a reward.'};
 gameState.enemy=createDoppelEnemy(); gameState._currentEnemyKey='doppel'; gameState.enemyHealth=10000; gameState.abilityCooldowns.enemy=Array(4).fill(0);
}
function showDoppelTarotPicker() {
 const overlay=document.getElementById('complex-tarot-overlay'),score=document.getElementById('complex-score-sprite'),prompt=document.getElementById('complex-tarot-prompt'),cards=document.getElementById('complex-tarot-cards'),farewell=document.getElementById('complex-tarot-farewell');
 if(!overlay||!cards)return Promise.resolve(null); score.src='mr-score_ingame.png';score.classList.remove('leaving');prompt.textContent='Choose your poison.';prompt.hidden=false;farewell.hidden=true;cards.hidden=false;cards.classList.add('single-result');cards.innerHTML='';overlay.hidden=false;overlay.style.display='flex';
 const button=document.createElement('button');button.type='button';button.className='complex-tarot-card doppel-secret-card';button.setAttribute('aria-label','∅ - The Doppelgänger. Have fun!');
 const image=document.createElement('img');image.className='complex-tarot-art';image.src='tarotDOPPEL.png';image.alt='';const name=document.createElement('span');name.className='complex-tarot-name';name.textContent='∅ - The Doppelgänger';const desc=document.createElement('span');desc.className='complex-tarot-description';desc.textContent='Have fun!';button.append(image,name,desc);cards.appendChild(button);
 return new Promise(resolve=>button.addEventListener('click',async()=>{cards.hidden=true;score.classList.add('leaving');prompt.hidden=true;farewell.hidden=false;await waitMs(1000);overlay.hidden=true;overlay.style.display='none';gameState._doppelPending=false;prepareDoppelEncounter();resolve({id:'doppel'});},{once:true}));
}
function doppelPlayLaugh() {
 if(!gameState._doppelBattle)return;const now=Date.now();if(now-(gameState._doppelLastLaughAt||0)<6000)return;gameState._doppelLastLaughAt=now;const files=['doppel_laugh_1.wav','doppel_laugh_2.wav','doppel_laugh_3.wav','doppel_laugh_4.wav'];const audio=new Audio(files[Math.floor(Math.random()*files.length)]);audio.volume=.78;audio.play().catch(()=>{});
 const portrait=document.getElementById('enemy-sprite');if(portrait){portrait.classList.remove('doppel-shake');void portrait.offsetWidth;portrait.classList.add('doppel-shake');setTimeout(()=>portrait.classList.remove('doppel-shake'),520);}
}
function doppelRewardFlash(label) {
 let flash=document.getElementById('doppel-reward-flash');if(!flash){flash=document.createElement('div');flash.id='doppel-reward-flash';flash.className='doppel-reward-flash';document.body.appendChild(flash);}flash.textContent=label;flash.classList.remove('show');void flash.offsetWidth;flash.classList.add('show');doppelPlayLaugh();setTimeout(()=>flash.classList.remove('show'),1700);
}
function doppelOverlay(title,content) {
 const layer=document.createElement('div');layer.className='doppel-event-overlay';const box=document.createElement('div');box.className='doppel-event-content';const h=document.createElement('div');h.className='doppel-event-title';h.textContent=title||'';const body=document.createElement('div');body.className='doppel-event-body';body.textContent=content||'';box.append(h,body);layer.appendChild(box);document.body.appendChild(layer);return layer;
}
function doppelCompleteTurn(){finishUndetectableTurn('player');finishFreezingTurn('player');finishExhaustedTurn('player');if(gameState._doppelSkipEnemy){gameState._doppelSkipEnemy=false;gameState.turn='player';updateBattleUI();return;}gameState.turn='enemy';updateBattleUI();setTimeout(enemyTurn,1100);}
function doppelRewardPool() {
 const common=['Better Attack!','FULL HEAL!','SECOND WIND!','SHIELD UP!','DOUBLE STEP!'];const rare=['BODY SWAP','MIRROR MATCH','BACKWARDS DAY','FREE PASS','POCKET SUN','COPYCAT','GLASS CANNON','STATIC','SWITCH UP','DEJA VU','FALSE ALARM','GIFT WRAP','PARTY TIME','LUCKY BREAK','BROKEN'];
 const low=gameState.playerHealth<(gameState.playerBattleMax||gameState.player.health)*.68;const commonPick=Math.random()<(low?.78:.72);const pool=commonPick?common:rare;let preferred=null;
 if(commonPick&&low){const r=Math.random();if(r<.58)preferred='FULL HEAL!';else if(r<.73)preferred='SECOND WIND!';}else if(commonPick&&Math.random()<.56)preferred='Better Attack!';
 if(preferred&&preferred!==gameState._doppelLastReward)return preferred;let options=pool.filter(x=>x!==gameState._doppelLastReward);if(!options.length)options=(commonPick?rare:common).filter(x=>x!==gameState._doppelLastReward);return options[Math.floor(Math.random()*options.length)];
}
function applyDoppelReward(reward) {
 gameState._doppelLastReward=reward;
 const max=Number(gameState.playerBattleMax||gameState.player?.health)||100;
 const boost=amount=>{gameState._doppelAttackBonus=(Number(gameState._doppelAttackBonus)||0)+amount;};
 const grantShield=amount=>{
  const shield=gameState.playerShield||{current:0,max:0,active:false,fading:false,fadeToken:0};
  shield.current=(Number(shield.current)||0)+amount;shield.max=(Number(shield.max)||0)+amount;
  shield.active=true;shield.fading=false;shield.fadeToken=(Number(shield.fadeToken)||0)+1;gameState.playerShield=shield;
 };
 const clearCooldowns=()=>{gameState.abilityCooldowns=gameState.abilityCooldowns||{player:[],enemy:[]};gameState.abilityCooldowns.player=(gameState.abilityCooldowns.player||[]).map(()=>0);};
 const skipEnemy=()=>{gameState._doppelSkipEnemy=true;};
 let effect='';
 switch(reward){
  case 'Better Attack!': boost(.15);effect='Attacks now deal 15% more damage, stacking with each Better Attack.';break;
  case 'FULL HEAL!': gameState.playerHealth=max;effect='Restored to full health.';break;
  case 'SECOND WIND!': gameState.playerHealth=Math.min(max,(Number(gameState.playerHealth)||0)+50);effect='Recovered up to 50 health.';break;
  case 'SHIELD UP!': grantShield(Math.max(30,Math.round(max*.25)));effect='A shield is active.';break;
  case 'GIFT WRAP': grantShield(20);effect='A 20-point shield is active.';break;
  case 'DOUBLE STEP!': case 'FREE PASS': case 'SWITCH UP': case 'FALSE ALARM': skipEnemy();effect='Doppel loses his next turn.';break;
  case 'POCKET SUN': gameState.playerHealth=Math.min(max,(Number(gameState.playerHealth)||0)+35);effect='Recovered up to 35 health.';break;
  case 'PARTY TIME': gameState.playerHealth=Math.min(max,(Number(gameState.playerHealth)||0)+25);skipEnemy();effect='Recovered up to 25 health; Doppel loses his next turn.';break;
  case 'MIRROR MATCH': boost(.08);effect='Attacks deal 8% more damage.';break;
  case 'COPYCAT': boost(.07);effect='Attacks deal 7% more damage.';break;
  case 'LUCKY BREAK': boost(.10);effect='Attacks deal 10% more damage.';break;
  case 'GLASS CANNON': boost(.12);effect='Attacks deal 12% more damage.';break;
  case 'DEJA VU': clearCooldowns();grantShield(20);effect='All move cooldowns reset and a 20-point shield is active.';break;
  case 'BACKWARDS DAY': clearCooldowns();skipEnemy();effect='All move cooldowns reset; Doppel loses his next turn.';break;
  case 'STATIC': grantShield(Math.max(35,Math.round(max*.2)));effect='A protective shield is active.';break;
  case 'BROKEN': boost(.20);effect='Doppel is cracked: attacks deal 20% more damage.';break;
  case 'BODY SWAP': {
   const all={...characters,...additionalCharacters};
   const options=(gameState.unlockedCharacters||[]).filter(k=>String(k).toLowerCase()!=='null').map(k=>all[k]).filter(c=>c&&c.sprite!=='null.png'&&c.name!=='Doppel'&&c.name!=='The Sunlight'&&Array.isArray(c.abilities));
   if(options.length){
    const chosen=options[Math.floor(Math.random()*options.length)],hp=gameState.playerHealth;
    gameState.player={...chosen,health:max,abilities:chosen.abilities.map(a=>({...a}))};gameState.playerHealth=hp;gameState.playerBattleMax=max;
    const moves=gameState.player.abilities;
    const heals=moves.map((move,i)=>({move,i})).filter(x=>Number(x.move?.damage)<0);
    let idx=-1;
    if(heals.length)idx=heals.reduce((a,b)=>Math.abs(a.move.damage)<Math.abs(b.move.damage)?a:b).i;
    else{const attacks=moves.map((move,i)=>({move,i})).filter(x=>x.i>0&&Number(x.move?.damage)>0);if(attacks.length)idx=attacks.reduce((a,b)=>Number(a.move.damage)<Number(b.move.damage)?a:b).i;}
    if(idx<0&&moves.length>1)idx=1;
    gameState._doppelReplacedIndex=idx;
    if(idx>=0)moves[idx]={name:'MINIGAME!',damage:0,cooldown:0,isDoppelMinigame:true,description:'Win a minigame for a reward.'};
    gameState.abilityCooldowns.player=Array(Math.max(5,moves.length)).fill(0);effect='Your fighter and abilities have changed.';
   }else{boost(.15);skipEnemy();effect='No fighter was available to swap; gained 15% attack and a free turn instead.';}
   break;
  }
  default: skipEnemy();effect='Doppel loses his next turn.';break;
 }
 if(effect)addToBattleLog(effect);
 doppelRewardFlash(reward);updateBattleUI();
}
function runDoppelMinigame() {
 if(!gameState._doppelBattle||gameState._doppelPhase!==1||gameState._doppelMiniActive)return;gameState._doppelMiniActive=true;const veil=document.createElement('div');veil.className='doppel-minigame-overlay';document.body.appendChild(veil);const card=document.createElement('div');card.className='doppel-minigame-card';veil.appendChild(card);
 const finish=success=>{if(!veil.isConnected)return;veil.remove();gameState._doppelMiniActive=false;if(success)applyDoppelReward(doppelRewardPool());else doppelRewardFlash('MISSED!');doppelCompleteTurn();};
 const tasks=[
 ()=>{card.innerHTML='<h2>Catch the echo</h2><p>Click the moving light 3 times</p><button class="doppel-target">✦</button><div class="doppel-timer">3 / 3</div>';const t=card.querySelector('.doppel-target');let hits=0;const move=()=>{t.style.left=(8+Math.random()*78)+'%';t.style.top=(30+Math.random()*48)+'%';};t.onclick=()=>{hits++;card.querySelector('.doppel-timer').textContent=(3-hits)+' / 3';if(hits>=3)finish(true);else move();};move();setTimeout(()=>finish(false),7500);},
 ()=>{card.innerHTML='<h2>Hold your nerve</h2><p>Wait for the signal, then click</p><button class="doppel-action">WAIT…</button>';const b=card.querySelector('button');let ready=false;const t=setTimeout(()=>{ready=true;b.textContent='NOW!';b.classList.add('ready');},700+Math.random()*1500);b.onclick=()=>{if(ready)finish(true);else{clearTimeout(t);finish(false);}};setTimeout(()=>finish(false),5500);},
 ()=>{const seq=Array.from({length:4},()=>Math.floor(Math.random()*4));card.innerHTML='<h2>Echo memory</h2><p>Repeat the lights</p><div class="doppel-pads"><button data-i="0">●</button><button data-i="1">●</button><button data-i="2">●</button><button data-i="3">●</button></div><div class="doppel-timer">Watch…</div>';const pads=[...card.querySelectorAll('.doppel-pads button')];let pos=0;seq.forEach((n,i)=>setTimeout(()=>{pads[n].classList.add('lit');setTimeout(()=>pads[n].classList.remove('lit'),250);if(i===3)card.querySelector('.doppel-timer').textContent='Your turn';},450+i*520));pads.forEach((pad,i)=>pad.onclick=()=>{if(i!==seq[pos])finish(false);else if(++pos===seq.length)finish(true);});setTimeout(()=>finish(false),9000);},
 ()=>{const word='DOPPEL',mixed=word.split('').sort(()=>Math.random()-.5).join('');card.innerHTML='<h2>Unjumble</h2><p>Unscramble <b>'+mixed+'</b></p><input maxlength="6" autocomplete="off" aria-label="Unscrambled word"><button class="doppel-action">CHECK</button>';const input=card.querySelector('input'),b=card.querySelector('button');b.onclick=()=>finish(input.value.trim().toUpperCase()===word);input.onkeydown=e=>{if(e.key==='Enter')b.click();};input.focus();setTimeout(()=>finish(false),9000);},
 ()=>{
  const keys=['ArrowLeft','ArrowUp','ArrowRight','ArrowDown'];
  const arrows={ArrowLeft:'←',ArrowUp:'↑',ArrowRight:'→',ArrowDown:'↓'};
  const key=keys[Math.floor(Math.random()*keys.length)];
  card.innerHTML='<h2>One clean dodge</h2><p>Tap or press the arrow shown</p><div class="doppel-arrow"></div><div class="doppel-dodge-pad"><span></span><button type="button" data-key="ArrowUp" aria-label="Up">↑</button><span></span><button type="button" data-key="ArrowLeft" aria-label="Left">←</button><button type="button" data-key="ArrowDown" aria-label="Down">↓</button><button type="button" data-key="ArrowRight" aria-label="Right">→</button></div>';
  card.querySelector('.doppel-arrow').textContent=arrows[key];
  let completed=false;
  const finishDodge=selected=>{
   if(completed)return;completed=true;
   window.removeEventListener('keydown',onKey);clearTimeout(timer);
   finish(selected===key);
  };
  const onKey=e=>{if(keys.includes(e.key)){e.preventDefault();finishDodge(e.key);}};
  window.addEventListener('keydown',onKey);
  card.querySelectorAll('.doppel-dodge-pad button').forEach(button=>button.addEventListener('click',()=>finishDodge(button.dataset.key)));
  const timer=setTimeout(()=>finishDodge(null),5500);
 }
 ,
 ()=>{
  const glyphs=['✦','◇','●','☾'];const oddIndex=Math.floor(Math.random()*4);const base=glyphs[Math.floor(Math.random()*glyphs.length)];let odd=glyphs[Math.floor(Math.random()*glyphs.length)];while(odd===base)odd=glyphs[Math.floor(Math.random()*glyphs.length)];
  card.innerHTML='<h2>Find the counterfeit</h2><p>Tap the symbol that does not match</p><div class="doppel-choice-row"></div>';
  const row=card.querySelector('.doppel-choice-row');
  for(let i=0;i<4;i++){const b=document.createElement('button');b.type='button';b.className='doppel-choice';b.textContent=i===oddIndex?odd:base;b.setAttribute('aria-label','Symbol '+(i+1));b.addEventListener('click',()=>finish(i===oddIndex));row.appendChild(b);}
  setTimeout(()=>finish(false),6500);
 },
 ()=>{
  const count=2+Math.floor(Math.random()*5);const answers=[2,3,4,5,6];
  card.innerHTML='<h2>Count the echoes</h2><p>How many sparks appeared?</p><div class="doppel-count-dots"></div><div class="doppel-choice-row"></div>';
  card.querySelector('.doppel-count-dots').textContent=Array(count).fill('✦').join(' ');
  const row=card.querySelector('.doppel-choice-row');
  answers.forEach(n=>{const b=document.createElement('button');b.type='button';b.className='doppel-choice';b.textContent=String(n);b.addEventListener('click',()=>finish(n===count));row.appendChild(b);});
  setTimeout(()=>finish(false),6500);
 },
 ()=>{
  const start=1+Math.floor(Math.random()*4);const step=2+Math.floor(Math.random()*3);const answer=start+step*3;const options=[answer,answer+1,answer-1,answer+2].sort(()=>Math.random()-.5);
  card.innerHTML='<h2>Complete the echo</h2><p class="doppel-pattern"></p><div class="doppel-choice-row"></div>';
  card.querySelector('.doppel-pattern').textContent=start+'  ·  '+(start+step)+'  ·  '+(start+step*2)+'  ·  ?';
  const row=card.querySelector('.doppel-choice-row');
  options.forEach(n=>{const b=document.createElement('button');b.type='button';b.className='doppel-choice';b.textContent=String(n);b.addEventListener('click',()=>finish(n===answer));row.appendChild(b);});
  setTimeout(()=>finish(false),6500);
 }
 ];tasks[Math.floor(Math.random()*tasks.length)]();
}
function doppelStartFakeForm() {
 const all={...characters,...additionalCharacters},max=Number(gameState.playerBattleMax||gameState.player.health)||100;const options=(gameState.unlockedCharacters||[]).filter(k=>String(k).toLowerCase()!=='null').map(k=>all[k]).filter(c=>c&&c.sprite!=='null.png'&&c.name!=='Doppel'&&c.name!=='The Sunlight'&&Number(c.health)<=max&&Array.isArray(c.abilities));if(!options.length)return;
 const chosen=options[Math.floor(Math.random()*options.length)];gameState._doppelRealHp=gameState.enemyHealth;gameState._doppelFake=true;gameState.enemy={...chosen,abilities:chosen.abilities.map(a=>({...a}))};gameState.enemyHealth=gameState.enemy.health;gameState.abilityCooldowns.enemy=Array(Math.max(5,gameState.enemy.abilities.length)).fill(0);addToBattleLog('Doppel glitches into '+chosen.name+'!');
}
function doppelStartCutscene() {
 if(gameState._doppelCutscene||gameState._battleResolved)return;
 gameState._doppelCutscene=true;gameState.turn='doppel-cutscene';
 try{gameState.currentBattleMusic?.pause();}catch(e){}
 gameState.currentBattleMusic=null;
 const scene=doppelOverlay('','');scene.classList.add('doppel-cutscene');
 const title=scene.querySelector('.doppel-event-title');if(title)title.hidden=true;
 const body=scene.querySelector('.doppel-event-body');
 const lines=['…','I get distracted for a bit, and this is what you get yourself into?','…',"I see you've mastered every card.",'All but one.'];
 const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 const typeLine=text=>new Promise(resolve=>{
  body.textContent='';body.style.opacity='1';let index=0;
  const timer=setInterval(()=>{
   body.textContent=text.slice(0,++index);
   if(index>=text.length){clearInterval(timer);resolve();}
  },40);
 });
 const show=async()=>{
  for(let i=0;i<lines.length;i++){
   await typeLine(lines[i]);await pause(1400);
   if(i<lines.length-1){body.style.opacity='0';await pause(160);body.textContent='';body.style.opacity='1';}
  }
  body.textContent='';
  const card=document.createElement('button');card.className='doppel-emperor-card';
  const img=document.createElement('img');img.src='tarot4.png';img.alt='';
  const strong=document.createElement('strong');strong.textContent='IV - The Emperor';
  const desc=document.createElement('span');desc.textContent='Beat him at his own game.';
  card.append(img,strong,desc);scene.querySelector('.doppel-event-content').appendChild(card);
  card.onclick=()=>{scene.remove();gameState._doppelCutscene=false;doppelBeginSunlightPhase();};
 };
 show();
}
function doppelBeginSunlightPhase() {
 gameState._doppelPhase=2;gameState._doppelFake=false;gameState.enemy=createDoppelEnemy();gameState.enemyHealth=5000;gameState._doppelRealHp=5000;
 gameState.player={name:'The Sunlight',sprite:'sunlight.png',woundedSprite:'sunlight_wounded.png',health:gameState.playerBattleMax||100,abilities:[{name:'Blinding Decree',damage:40,cooldown:0},{name:'Solar Judgement',damage:90,cooldown:3},{name:'Sever Memory',damage:28,cooldown:2},{name:'Ascend (Heal)',damage:-80,cooldown:4}]};gameState.playerHealth=Math.min(gameState.playerHealth,gameState.player.health);gameState.playerBattleMax=gameState.player.health;gameState.abilityCooldowns={player:Array(4).fill(0),enemy:Array(4).fill(0)};gameState.turn='player';const music=new Audio('THE KING IN YELLOW.mp3');music.loop=true;music.volume=.3;music.play().catch(()=>{});gameState.currentBattleMusic=music;updateBattleUI();
}
function doppelHandleDamage(damage) {
 if(!gameState._doppelBattle||damage<=0||gameState._battleResolved)return;
 if(gameState._doppelFake){if(gameState.enemyHealth<=0){const got=doppelOverlay('GOT YOU!','');got.classList.add('doppel-got-you');setTimeout(()=>got.remove(),1100);gameState._doppelFake=false;gameState.enemy=createDoppelEnemy();gameState.enemyHealth=Math.max(1,gameState._doppelRealHp||7000);gameState.abilityCooldowns.enemy=Array(4).fill(0);}return;}
 doppelPlayLaugh();
 gameState._doppelRealHp=gameState.enemyHealth;if(gameState._doppelPhase===1){const drain=Math.min(260+Math.floor(Math.random()*180),Math.max(0,gameState._doppelRealHp-5000));gameState._doppelRealHp-=drain;gameState.enemyHealth=gameState._doppelRealHp;if(gameState._doppelRealHp>5000&&Math.random()<.10)doppelStartFakeForm();if(gameState._doppelRealHp<=5000){gameState.enemyHealth=5000;gameState._doppelRealHp=5000;doppelStartCutscene();}}
 else if(gameState._doppelPhase===2&&gameState.enemyHealth<=0){endBattle(true);}
}
function doppelVictoryReset(){window.unlockAchievement?.(4);gameState._doppelSuppressVoices=true;gameState.hasBeatenDoppel=true;try{localStorage.setItem('unbrokenDoppelDefeated','1');}catch(e){}applyComplexModeLock();updateTarotMechanicVisibility();gameState._doppelBattle=false;gameState._doppelPending=false;gameState._doppelPhase=0;gameState._doppelFake=false;restoreBattleAbilityArrays();}

const COMPLEX_TAROT_CARDS = [
    { id: 0, name: '0 — The Fool', description: 'You start the battle with a random effect applied to you.' },
    { id: 1, name: 'I — The Magician', description: 'Your weakest ability is replaced with a full-heal.' },
    { id: 2, name: 'II — The High Priestess', description: 'Luna helps you through the battle.' },
    { id: 3, name: 'III — The Empress', description: 'Your character is granted Shield. If your character already has Shield, they get 10% max health.' },
    { id: 5, name: 'V — The Hierophant', description: 'Disables Guardian effects for both fighters: Burning, Freezing, Poisoned, Undetectable, Exhausted, Lifesteal, and Vulnerable. You and your opponent can use only your main four abilities; 5th abilities are locked.' },
    { id: 10, name: 'X — Wheel of Fortune', description: 'Get a random card’s abilities.' },
    { id: 6, name: 'VI — The Lovers', description: 'All effects you get will be applied to the opponent, and vice versa.' },
    { id: 7, name: 'VII — The Chariot', description: 'Your weakest attack will apply Burning.' },
    { id: 8, name: 'VIII — Strength', description: 'The damage amount of your attacks is now the percentage of your enemy’s max health.' },
    { id: 9, name: 'IX — The Hermit', description: 'Your abilities are weak, but grow stronger depending on how much damage you took.' },
    { id: 11, name: 'XI — Justice', description: 'One of your abilities can now apply KARMA to your opponent, regardless of their SIN.' },
    { id: 17, name: 'XVII — The Star', description: 'Get a second life in exchange for weaker stats.' },
    { id: 18, name: 'XVIII — The Moon', description: 'Become Undetectable for the fight. Detection starts at 10%, rises by 10% after each miss, and resets when detected.' },
    { id: 12, name: 'XII — The Hanged Man', description: 'You get 30 HP and one ability, but…' },
    { id: 13, name: 'XIII — Death', description: 'Your opponent starts the game with a random penalty.' },
    { id: 14, name: 'XIV — Temperance', description: 'Natural effects have their duration cut in half.' },
    { id: 15, name: 'XV — The Devil', description: 'The opponent is stronger, but the reward is greater.' },
    { id: 16, name: 'XVI — The Tower', description: 'Reshuffle the three cards you can pick from. The Devil has a 50% chance to appear.' },
    { id: 19, name: 'XIX — The Sun', description: 'Get an entirely new moveset.' },
    { id: 20, name: 'XX — Judgement', description: 'Karma is applied to both you and your opponent for the duration of the fight.' },
    { id: 21, name: 'XXI — The World', description: 'You are granted Lifesteal.' }
];

window.COMPLEX_TAROT_CARDS = COMPLEX_TAROT_CARDS;

const TAROT_MASTERY_CHALLENGES = {
    0: 'Use two different abilities while below 25% HP, then win.',
    1: 'Use Magic Heal while below 50% HP, then win.',
    2: 'Deal at least 100 damage and take at least 30 damage before winning.',
    3: 'Use the granted Shield and block at least 20 damage, then win.',
    5: 'Use all four main abilities and win within 9 actions.',
    6: 'Use 3 different abilities and take at least 30 damage before winning.',
    7: 'Land two Chariot-enhanced attacks, then win.',
    8: 'Deal at least 150 damage before winning.',
    9: 'Take at least 50 damage and win.',
    11: 'Use your Justice-enhanced attack twice, then win.',
    12: 'Land two successful Go For It hits, then win.',
    13: 'Deal at least 150 damage to your opponent, then win.',
    14: 'Win in 4–8 ability actions.',
    15: 'Deal at least 180 damage while The Devil is active, then win.',
    17: 'Trigger The Star’s second life, deal 50 more damage, then win.',
    18: 'Take no more than 35 damage while using 3 different abilities, then win.',
    19: 'Use all four of The Sun’s moves and deal at least 80 damage, then win.',
    20: 'Deal at least 150 damage under Judgement’s Karma, then win.',
    21: 'Restore at least 15 HP with Lifesteal, then win.'
};
function recordTarotMasterAction(ability) {
    const stats = gameState._tarotMasterStats;
    if (!stats || !ability) return;
    stats.actions++;
    const name = String(ability.name || '');
    stats.abilityUses[name] = (stats.abilityUses[name] || 0) + 1;
    const currentMax = Number(gameState.playerBattleMax || gameState.player?.health) || 100;
    if (gameState.playerHealth <= currentMax * 0.25) stats.criticalHpActions++;
    if (name.toLowerCase() === 'magic heal' && gameState.playerHealth <= currentMax * 0.3) stats.magicHealCritical = true;
    if (gameState.undetectables?.player?.active) stats.moonActions++;
    if (ability.tarotChariot) stats.chariotUses++;
    if (ability.tarotJustice) stats.justiceUses++;
}
function canMasterTarotCard(cardId) {
    const id = Number(cardId);
    const stats = gameState._tarotMasterStats || {};
    const used = stats.abilityUses || {};
    const distinct = Object.keys(used).length;
    const hits = count => Object.values(used).reduce((sum, value) => sum + value, 0) >= count;
    switch (id) {
        case 0: return stats.criticalHpActions >= 2 && distinct >= 2;
        case 1: return !!stats.magicHealCritical;
        case 2: return stats.enemyDamageDealt >= 100 && stats.playerDamageTaken >= 30;
        case 3: return (used['Shield'] || 0) >= 1 && stats.shieldBlocked >= 20;
        case 5: return distinct >= 4 && stats.actions <= 9;
        case 6: return distinct >= 3 && stats.playerDamageTaken >= 30;
        case 7: return stats.chariotUses >= 2;
        case 8: return stats.enemyDamageDealt >= 150;
        case 9: return stats.playerDamageTaken >= 50;
        case 11: return stats.justiceUses >= 2;
        case 12: return stats.successfulHanged >= 2;
        case 13: return stats.enemyDamageDealt >= 150;
        case 14: return stats.actions >= 4 && stats.actions <= 8;
        case 15: return stats.enemyDamageDealt >= 180;
        case 17: return !!gameState.tarotStarRevived && stats.damageAfterStar >= 50;
        case 18: return stats.playerDamageTaken <= 35 && stats.moonActions >= 3 && distinct >= 3;
        case 19: return stats.enemyDamageDealt >= 80 && ['Blinding Decree', 'Solar Judgement', 'Sever Memory', 'Ascend (Heal)'].every(name => (used[name] || 0) >= 1);
        case 20: return stats.enemyDamageDealt >= 150;
        case 21: return stats.lifestealHealing >= 15;
        default: return false;
    }
}

const TAROT_MASTERED_STORAGE_KEY = 'unbrokenMasteredTarotCards';
function getMasteredTarotCards() {
    try {
        const value = JSON.parse(localStorage.getItem(TAROT_MASTERED_STORAGE_KEY) || '[]');
        return Array.isArray(value) ? value.map(Number) : [];
    } catch (e) { return []; }
}
function saveMasteredTarotCard(cardId) {
    const id = Number(cardId);
    if (id === 10 || id === 16 || !Number.isFinite(id)) return false;
    const mastered = getMasteredTarotCards();
    if (mastered.includes(id)) return false;
    mastered.push(id);
    try { localStorage.setItem(TAROT_MASTERED_STORAGE_KEY, JSON.stringify(mastered)); } catch (e) {}
    return true;
}
function updateTarotMechanicVisibility() {
    const button = document.getElementById('mechanics-tarot-button');
    if (button) button.hidden = gameState.gameMode !== 'complex';
}
function setupTarotMechanicsUI() {
    const grid = document.getElementById('tarot-card-grid');
    const dialog = document.getElementById('tarot-description-dialog');
    const title = document.getElementById('tarot-description-title');
    const mechanicPanel = document.getElementById('tarot-mechanic-panel');
    if (!grid || !dialog) return;
    const mastered = getMasteredTarotCards();
    grid.innerHTML = '';
    COMPLEX_TAROT_CARDS.slice().sort((a, b) => Number(a.id) - Number(b.id)).forEach(card => {
        const cardId = Number(card.id);
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'tarot-mechanic-card';
        tile.setAttribute('aria-label', card.name);
        const art = document.createElement('img');
        art.src = 'tarot' + cardId + '.png';
        art.alt = '';
        const name = document.createElement('span');
        name.textContent = card.name;
        tile.append(art, name);
        if (mastered.includes(cardId)) {
            const badge = document.createElement('small');
            badge.textContent = 'MASTERED';
            tile.appendChild(badge);
        }
        tile.addEventListener('click', () => {
            title.textContent = card.name;
            const challenge = (cardId === 10 || cardId === 16)
                ? 'This card cannot be mastered.'
                : (mastered.includes(cardId)
                    ? 'MASTERED! This card has been permanently removed from your Complex draws.'
                    : 'Mastery challenge: ' + (TAROT_MASTERY_CHALLENGES[cardId] || 'Complete a special challenge, then win.') + ' Once mastered, this card is permanently removed from your Complex draws.');
            mechanicPanel.textContent = card.description + '\n\n' + challenge;
            dialog.showModal();
        });
        grid.appendChild(tile);
    });
    const button = document.getElementById('mechanics-tarot-button');
    if (button && !button.dataset.bound) {
        button.dataset.bound = '1';
        button.addEventListener('click', () => { setupTarotMechanicsUI(); showScreen('tarot'); });
    }
    const back = document.getElementById('tarot-back');
    if (back && !back.dataset.bound) {
        back.dataset.bound = '1';
        back.addEventListener('click', () => showScreen('mechanics'));
    }
}
function showTarotMasteredFlash() {
    const flash = document.getElementById('tarot-mastered-flash');
    if (!flash) return;
    flash.hidden = false;
    flash.classList.remove('show');
    void flash.offsetWidth;
    flash.classList.add('show');
    setTimeout(() => { flash.classList.remove('show'); flash.hidden = true; }, 1900);
}

const LOVERS_SECRET_MATCHUPS = [
    ['Alba', 'Myles', 0.15],
    ['Alex', 'Reject', 0.15],
    ['Awareness', 'The Knight', 0.15],
    ['Blitz', 'Cyrus', 0.15],
    ['C_11', 'Tao', 0.15],
    ['Cyrus', 'Subject 192', 0.15],
    ['Daphne', 'Maturity', 0.15],
    ['Dragon', 'Sally', 0.15],
    ['Drew', 'Jaquavius', 0.15],
    ['Emery', 'Gloria', 0.15],
    ['Evergreen', 'Lavender', 0.15],
    ['Fossil', 'Subject 192', 0.15],
    ['Fyre', 'Awareness', 0.15, true],
    ['Ginger', 'Terra', 0.15],
    ['KC', 'Penelope', 0.15],
    ['Mona', 'Kite', 0.15, true],
    ['Lahar', 'Caldera', 0.08],
    ['Libido', 'Ira', 0.15],
    ['Lumen', 'Martial Artist', 0.15],
    ['Lumen', 'Watt', 0.15],
    ['Martial Artist', 'Split', 0.15],
    ['Pete', 'Thalia', 0.15],
    ['Quinn', 'Wachi', 0.08],
    ['Seven', 'Zero', 0.15],
    ['Vesper', 'Zed', 0.15],
    ['Violet', 'Wachi', 0.15]
];

function applyLoversSecretEnemyPick() {
    if (gameState.lunaInfected || !gameState.player || !gameState._availableEnemyKeys) return;
    const roster = { ...characters, ...additionalCharacters };
    const playerName = gameState.player.name;
    let availableKeys = gameState._availableEnemyKeys;
    let debugMode = false;
    let debugRandomEnemy = false;
    try {
        debugMode = new URLSearchParams(window.location.search).get('debug') === '1';
        const forcedKey = String(window.__debugForcedEnemyKey || '').trim();
        debugRandomEnemy = debugMode && (!forcedKey || forcedKey.toLowerCase() === 'random');
    } catch (e) {}
    const randomEnemySelection = !debugMode || debugRandomEnemy;
    if (debugRandomEnemy) {
        const playerKey = Object.keys(roster).find(key => roster[key] === gameState.player);
        availableKeys = Object.keys(roster).filter(key => {
            const character = roster[key];
            if (!character || character.informationalOnly || key === playerKey) return false;
            return !((playerName === 'Fyre' && character.name === 'Ira') || (playerName === 'Ira' && character.name === 'Fyre'));
        });
        gameState._availableEnemyKeys = availableKeys.slice();
    }
    if (playerName === 'Split' && randomEnemySelection) {
        const martialArtistKey = Object.keys(roster).find(key => roster[key]?.name === 'Martial Artist');
        if (martialArtistKey && !availableKeys.includes(martialArtistKey)) availableKeys = [...availableKeys, martialArtistKey];
    }
    const available = new Set(availableKeys);
    const chances = [];
    for (const [first, second, chance, oneSided] of LOVERS_SECRET_MATCHUPS) {
        const effectiveChance = playerName === 'Split' && randomEnemySelection && first === 'Martial Artist' && second === 'Split'
            ? 0.95
            : chance;
        if (playerName === first) chances.push({ name: second, chance: effectiveChance });
        if (!oneSided && playerName === second) chances.push({ name: first, chance: effectiveChance });
    }
    const eligible = chances.filter(item => {
        const found = Object.entries(roster).find(([, character]) => character && character.name === item.name);
        return found && available.has(found[0]);
    });
    const hits = eligible.filter(item => Math.random() < item.chance);
    let entry = null;
    if (hits.length) {
        const chosen = hits[Math.floor(Math.random() * hits.length)];
        entry = Object.entries(roster).find(([, character]) => character && character.name === chosen.name) || null;
    } else if (debugRandomEnemy) {
        const rerollKeys = availableKeys.filter(key => key !== gameState._currentEnemyKey);
        if (rerollKeys.length) {
            const key = rerollKeys[Math.floor(Math.random() * rerollKeys.length)];
            entry = [key, roster[key]];
        }
    }
    if (!entry) return;
    const [key, enemy] = entry;

    
    gameState.enemy = enemy;
    const originalAbilities = Array.isArray(enemy.abilities) ? enemy.abilities.slice() : [];
    enemy.abilities = originalAbilities.map(ability => ({ ...ability }));
    if (gameState._battleOriginalAbilities) gameState._battleOriginalAbilities.enemy = originalAbilities;
    gameState._currentEnemyKey = key;
    gameState._loversSecretEnemyKey = hits.length ? key : null;
    gameState.enemyHealth = Math.max(1, Number(enemy.health) || 100);
    gameState.abilityCooldowns.enemy = Array(Math.max(5, enemy.abilities.length)).fill(0);
    if (enemy.name === 'Bai') gameState.abilityCooldowns.enemy[4] = 3;
    if (enemy.name === 'Caldera') gameState.abilityCooldowns.enemy[4] = 2;
    if (['Mona', 'Vika'].includes(enemy.name)) gameState.abilityCooldowns.enemy[4] = 3;

    gameState.judgementForcedOneHP = false;
    const pacifists = ['Penelope', 'Feathers', 'Lavender', 'Goldie', 'Caldera', 'Emery', 'Finn', 'Subject 192', 'Zed', 'Evergreen', 'Kitten', 'Navia'];
    if (gameState.player.name === 'Judgement' && pacifists.includes(enemy.name)) {
        gameState.player.health = 1;
        gameState.playerBattleMax = 1;
        gameState.playerHealth = 1;
        gameState.judgementForcedOneHP = true;
    }
    if (enemy.name === 'Judgement' && pacifists.includes(gameState.player.name)) {
        enemy.health = 1;
        gameState.enemyHealth = 1;
        gameState.judgementForcedOneHP = true;
    }
    if (enemy.name === 'Quinn') {
        enemy.health = gameState.player.name === 'Awareness' ? 500 : 300;
        gameState.enemyHealth = enemy.health;
    }

    const isHouseArrest = (playerName === 'Kite' && enemy.name === 'Mona') || (playerName === 'Mona' && enemy.name === 'Kite');
    gameState.isHouseArrestBattle = isHouseArrest;
    if (isHouseArrest) {
        const kite = playerName === 'Kite' ? gameState.player : enemy;
        const mona = playerName === 'Mona' ? gameState.player : enemy;
        kite.sprite = 'kite-housearrest.png';
        kite.woundedSprite = 'kite-housearrest_wounded.png';
        mona.sprite = 'mona-housearrest.png';
        mona.woundedSprite = 'mona-housearrest_wounded.png';
    }
}

const waitMs = ms => new Promise(resolve => setTimeout(resolve, ms));

function loadImageIfPresent(src) {
    return new Promise(resolve => {
        const img = new Image();
        img.onload = () => resolve(src);
        img.onerror = () => resolve(null);
        img.src = src;
    });
}

async function preloadComplexBattleArt() {
    const attempts = Array.from({ length: 22 }, (_, id) => (async () => {
        const image = await loadImageIfPresent('tarot' + id + '.png');
        return image ? { id, src: image } : null;
    })());
    const [tarots, score] = await Promise.all([
        Promise.all(attempts),
        loadImageIfPresent('mr-score_ingame.png')
    ]);
    return { tarots: tarots.filter(Boolean), score: score || 'mr-score_ingame.png' };
}

function applyFoolEffect(effect) {
    gameState.tarotFoolEffect = effect;
    if (effect === 'Bleeding') startBleed('player', 99999, 'The Fool');
    else if (effect === 'Poisoned') startPoison('player', 99999, 'The Fool');
    else if (effect === 'Burning') startBurning('player', 99999, 'The Fool');
    else if (effect === 'Exhausted') {
        startExhausted('player');
        if (gameState.exhausted && gameState.exhausted.player) gameState.exhausted.player.turns = 99999;
    } else if (effect === 'Karma') {
        startKarma('player', 99999, 'The Fool');
        if (gameState.karmas && gameState.karmas.player) gameState.karmas.player.turns = 99999;
    } else if (effect === 'Cursed') {
        gameState.curses.player = { turns: 99999, hadHeals: true, active: true };
        updateBattleUI();
    } else if (effect === 'Regen') startRegen('player', 99999, 'The Fool');
    else if (effect === 'Protected') startProtected('player', 'The Fool');
    else if (effect === 'Hacked') {
        gameState.hacked.player = true;
        if (!gameState.effects.player.includes('HACKED')) gameState.effects.player.push('HACKED');
        updateBattleUI();
    }
}

function neutralizeHierophantEffects() {
    for (const side of ['player', 'enemy']) {
        try { clearPoison(side); } catch (e) {}
        try { clearFreezing(side); } catch (e) {}
        try { clearVulnerable(side); } catch (e) {}
        try {
            if (window.__burningIntervals?.[side]) clearInterval(window.__burningIntervals[side]);
            if (window.__burningIntervals) window.__burningIntervals[side] = null;
            if (gameState.burnings) gameState.burnings[side] = null;
        } catch (e) {}
        try {
            if (window.__lifestealIntervals?.[side]) clearInterval(window.__lifestealIntervals[side]);
            if (window.__lifestealIntervals) window.__lifestealIntervals[side] = null;
            if (gameState.lifesteals) gameState.lifesteals[side] = null;
        } catch (e) {}
        if (gameState.undetectables) gameState.undetectables[side] = null;
        if (gameState.exhausted) gameState.exhausted[side] = null;
    }
    gameState.confused = { player: false, enemy: false };
    updateBattleUI();
}

function applyComplexTarotCard(card) {
    if (!card) return;
    if (Number(card.id) === 2 && [gameState.player?.name, gameState.enemy?.name].includes('Carter')) {
        gameState.lunaInfected = false;
        gameState.lunaInfectedTarget = null;
        return;
    }
    if (Number(card.id) === 20 && [gameState.player?.name, gameState.enemy?.name].some(name => name === 'Judgement' || name === 'Navia')) return;
    gameState.tarotCard = String(card.id);
    if (card.id === 5) {
        for (const side of ['player', 'enemy']) {
            const fighter = gameState[side];
            if (fighter) fighter.abilities = (Array.isArray(fighter.abilities) ? fighter.abilities : []).slice(0, 4).map(ability => ({ ...ability }));
            gameState.abilityCooldowns[side] = (gameState.abilityCooldowns[side] || []).slice(0, 4);
        }
        neutralizeHierophantEffects();
        addToBattleLog('THE HIEROPHANT: Burning, Freezing, Poisoned, Undetectable, Exhausted, Lifesteal, and Vulnerable are neutralized. Both fighters are limited to their main four abilities; 5th abilities are locked.');
    } else if (card.id === 0) {
        const effects = ['Bleeding', 'Poisoned', 'Burning', 'Exhausted', 'Karma', 'Cursed', 'Regen', 'Protected', 'Hacked'];
        applyFoolEffect(effects[Math.floor(Math.random() * effects.length)]);
    } else if (card.id === 1) {
        const abilities = Array.isArray(gameState.player.abilities) ? gameState.player.abilities : [];
        const heals = abilities.map((a, i) => ({ a, i })).filter(x => typeof x.a.damage === 'number' && x.a.damage < 0);
        let replaceIndex = -1;
        if (heals.length) {
            replaceIndex = heals.reduce((best, item) => (-item.a.damage > -best.a.damage ? item : best)).i;
        } else {
            const attacks = abilities.map((a, i) => ({ a, i })).filter(x => x.i > 0 && typeof x.a.damage === 'number' && x.a.damage >= 0);
            replaceIndex = attacks.length ? attacks.reduce((best, item) => (item.a.damage < best.a.damage ? item : best)).i : Math.max(0, abilities.length - 1);
        }
        const fullHeal = Math.max(1, Number(gameState.playerBattleMax || gameState.player.health) || 100);
        gameState.player.abilities[replaceIndex] = { name: 'Magic Heal', damage: -fullHeal, cooldown: 4, noBleed: true, description: 'Restore your health to maximum.' };
    } else if (card.id === 2) {
        gameState.lunaInfected = true;
        gameState.lunaInfectedTarget = 'player';
        const originalMax = Math.max(1, Number(gameState.playerBattleMax || gameState.player.health) || 100);
        const infectedMax = Math.max(1, Math.floor(originalMax * 1.5));
        gameState.playerBattleMax = infectedMax;
        gameState.playerHealth = infectedMax;
        gameState.player.abilities = (Array.isArray(gameState.player.abilities) ? gameState.player.abilities : []).map(ability => {
            const clone = { ...ability };
            if (typeof clone.damage === 'number') {
                clone.damage = clone.damage >= 0 ? Math.round(clone.damage * 1.3) : Math.round(clone.damage * 0.9);
            }
            return clone;
        });
        addToBattleLog('THE HIGH PRIESTESS: Luna infects you, increasing your HP and strengthening your attacks.');
    } else if (card.id === 3) {
        const abilities = Array.isArray(gameState.player.abilities) ? gameState.player.abilities : [];
        const alreadyHasShield = abilities.some(ability => String(ability?.name || '').trim().toLowerCase() === 'shield');
        if (alreadyHasShield) {
            const maxBefore = Math.max(1, Number(gameState.playerBattleMax || gameState.player.health) || 100);
            const bonus = Math.max(1, Math.ceil(maxBefore * 0.1));
            gameState.playerBattleMax = maxBefore + bonus;
            gameState.player.health = gameState.playerBattleMax;
            gameState.playerHealth = Math.min(gameState.playerBattleMax, gameState.playerHealth + bonus);
            addToBattleLog(`THE EMPRESS: ${gameState.player.name} already has Shield, so max HP increases by ${bonus}.`);
        } else {
            gameState.player.abilities = abilities.map(ability => ({ ...ability }));
            gameState.player.abilities.push({ name: 'Shield', damage: 0, cooldown: 2, noBleed: true, description: 'Raise a protective shield.' });
            gameState.tarotEmpressShield = true;
            while (gameState.abilityCooldowns.player.length < gameState.player.abilities.length) gameState.abilityCooldowns.player.push(0);
            addToBattleLog('THE EMPRESS grants you the Shield ability.');
        }
    } else if (card.id === 6) {
        gameState.tarotLovers = true;
        applyLoversSecretEnemyPick();
    } else if (card.id === 7 || card.id === 11) {
        const abilities = Array.isArray(gameState.player.abilities) ? gameState.player.abilities : [];
        
        gameState.player.abilities = abilities.map(ability => ({ ...ability }));
        const candidates = gameState.player.abilities
            .map((ability, index) => ({ ability, index }))
            .filter(item => item.index > 0 && typeof item.ability.damage === 'number' && item.ability.damage > 0);
        const weakest = candidates.reduce((best, item) => !best || item.ability.damage < best.ability.damage ? item : best, null);
        if (weakest) {
            if (card.id === 7) {
                weakest.ability.tarotChariot = true;
                addToBattleLog(`THE CHARIOT: ${weakest.ability.name} will apply Burning.`);
            } else {
                weakest.ability.tarotJustice = true;
                if (weakest.ability.damage < 30) weakest.ability.damage = 30;
                addToBattleLog(`JUSTICE: ${weakest.ability.name} now applies KARMA (minimum 30 damage).`);
            }
        }
    } else if (card.id === 9) {
        gameState.tarotHermitActive = true;
        gameState.tarotHermitDamageTaken = 0;
        addToBattleLog('THE HERMIT: Your abilities start weakened and grow stronger as you take damage. Healing does not reduce the effect.');
    } else if (card.id === 8) {
        gameState.tarotStrengthActive = true;
        gameState.exhausted = gameState.exhausted || { player: null, enemy: null };
        gameState.exhausted.player = null;
        gameState.exhausted.enemy = null;
        addToBattleLog('STRENGTH: Your attack damage is now a percentage of the opponent’s maximum HP. EXHAUSTED cannot occur.');
    } else if (card.id === 12) {
        gameState.tarotHangedActive = true;
        gameState.playerBattleMax = 30;
        gameState.playerHealth = 30;
        gameState.player.abilities = [{ name: 'Go For It', damage: 0, cooldown: 1, noBleed: true, description: 'High Risk; High Reward' }];
        gameState.abilityCooldowns.player = [0];
        gameState.playerShield = { current: 10, max: 10, active: true, fading: false, fadeToken: 0 };
    } else if (card.id === 18) {
        gameState.tarotMoonActive = true;
        gameState.tarotMoonDetectionChance = 0.1;
        gameState.undetectables = gameState.undetectables || { player: null, enemy: null };
        gameState.undetectables.player = { active: true, turns: '∞' };
        const opponentCanSee = confusionImmuneNames.has(gameState.enemy?.name);
        gameState.confused = gameState.confused || { player: false, enemy: false };
        gameState.confused.enemy = !opponentCanSee;
        addToBattleLog(gameState.player.name + ' is Undetectable for the fight.');
        if (opponentCanSee) addToBattleLog(gameState.enemy.name + ' can see through Undetectable.');
    } else if (card.id === 17) {
        gameState.tarotStarActive = true;
        gameState.tarotStarRevived = false;
        gameState.tarotStarOriginalMax = Math.max(1, Number(gameState.playerBattleMax || gameState.player.health) || 100);
        gameState.playerBattleMax = Math.max(1, Math.floor(gameState.tarotStarOriginalMax * 0.5));
        gameState.player.health = gameState.playerBattleMax;
        gameState.playerHealth = gameState.playerBattleMax;
    } else if (card.id === 13) {
        const penalty = Math.floor(Math.random() * 6);
        if (penalty <= 2) {
            const total = 20 + Math.floor(Math.random() * 31);
            const statusName = ['Bleeding', 'Poisoned', 'Burning'][penalty];
            if (penalty === 0) startBleed('enemy', total, 'The Death');
            else if (penalty === 1) startPoison('enemy', total, 'The Death');
            else startBurning('enemy', total, 'The Death');
            addToBattleLog('DEATH: ' + gameState.enemy.name + ' starts with ' + statusName.toUpperCase() + ' (' + total + ' damage).');
        } else if (penalty === 3) {
            const percent = 20 + Math.floor(Math.random() * 6);
            const reducedMax = Math.max(1, Math.floor((Number(gameState.enemy.health) || 100) * (1 - percent / 100)));
            gameState.enemy.health = reducedMax;
            gameState.enemyHealth = Math.min(gameState.enemyHealth, reducedMax);
            addToBattleLog('DEATH: ' + gameState.enemy.name + ' max HP is reduced by ' + percent + '%.');
        } else if (penalty === 4) {
            gameState.exhausted = gameState.exhausted || { player: null, enemy: null };
            gameState.exhausted.enemy = { active: true, turns: 99999 };
            gameState.tarotDeathExhausted = true;
            addToBattleLog('DEATH: ' + gameState.enemy.name + ' is EXHAUSTED until they fall below half HP.');
        } else {
            gameState.tarotDeathWeakEnemy = true;
            addToBattleLog('DEATH: ' + gameState.enemy.name + ' stats are 20% less effective.');
        }
    } else if (card.id === 15) {
        gameState.tarotDevilActive = true;
        addToBattleLog('THE DEVIL: The opponent deals double damage. Damage you deal earns Credits instead of XP.');
    } else if (card.id === 20) {
        startKarma('player', 99999, 'Judgement');
        startKarma('enemy', 99999, 'Judgement');
        if (gameState.karmas?.player) gameState.karmas.player.turns = 99999;
        if (gameState.karmas?.enemy) gameState.karmas.enemy.turns = 99999;
        addToBattleLog('JUDGEMENT: You and your opponent are both KARMA’d for the fight.');
    } else if (card.id === 19) {
        gameState.player.abilities = [
            { name: 'Blinding Decree', damage: 16, cooldown: 0, description: 'A weakened flash of The Sunlight final-fight attack.' },
            { name: 'Solar Judgement', damage: 32, cooldown: 3, description: 'A weakened solar strike; the full force is held back.' },
            { name: 'Sever Memory', damage: 12, cooldown: 2, description: 'A softened cut through the opponent resolve.' },
            { name: 'Ascend (Heal)', damage: -32, cooldown: 4, description: 'A weakened version of The Sunlight restorative ascension.' }
        ];
        gameState.abilityCooldowns.player = [0, 0, 0, 0];
        addToBattleLog('THE SUN grants you a weakened version of The Sunlight final-fight moveset.');
    } else if (card.id === 21) {
        gameState.player.abilities.push({ name: 'Lifesteal', damage: 0, cooldown: 4, noBleed: true, tarotLifesteal: true, description: 'Drain up to 50 HP from the opponent at a slower pace and heal for the amount drained.' });
        while (gameState.abilityCooldowns.player.length < gameState.player.abilities.length) gameState.abilityCooldowns.player.push(0);
    }
    updateBattleUI();
}

async function showComplexTarotPicker(art) {
    const overlay = document.getElementById('complex-tarot-overlay');
    const score = document.getElementById('complex-score-sprite');
    const prompt = document.getElementById('complex-tarot-prompt');
    const cardsEl = document.getElementById('complex-tarot-cards');
    const farewell = document.getElementById('complex-tarot-farewell');
    if (!overlay || !score || !prompt || !cardsEl || !farewell) return null;

    const masteredTarotIds = getMasteredTarotCards();
    let eligiblePool = COMPLEX_TAROT_CARDS.filter(card => !masteredTarotIds.includes(Number(card.id)) && art.tarots.some(img => img.id === card.id));
    if (Number(gameState.playerBattleMax || gameState.player?.health || 0) > 150 || [gameState.player?.name, gameState.enemy?.name].includes('Carter')) eligiblePool = eligiblePool.filter(card => card.id !== 2);
    if (['Mona', 'Vika'].includes(gameState.player?.name)) eligiblePool = eligiblePool.filter(card => card.id !== 18);
    if (['Fyre', 'Ira'].includes(gameState.player?.name) || ['Fyre', 'Ira'].includes(gameState.enemy?.name)) eligiblePool = eligiblePool.filter(card => card.id !== 21);
    if (gameState.lunaInfected && gameState.lunaInfectedTarget === 'enemy') eligiblePool = eligiblePool.filter(card => card.id !== 12);
    if ([gameState.player?.name, gameState.enemy?.name].some(name => name === 'Judgement' || name === 'Navia')) {
        eligiblePool = eligiblePool.filter(card => card.id !== 20);
    }
    let pool = eligiblePool.slice().sort(() => Math.random() - 0.5).slice(0, 3);
    if (!pool.length) return null;

    score.src = art.score;
    score.classList.remove('leaving');
    prompt.textContent = 'Choose your poison.';
    prompt.hidden = false;
    cardsEl.hidden = false;
    cardsEl.classList.remove('single-result');
    farewell.hidden = true;
    cardsEl.innerHTML = '';
    overlay.hidden = false;
    overlay.style.display = 'flex';

    let forceTarotOriginals = null;
    let forceTarotObserver = null;
    const forceTarot = rawId => {
        const id = Number(rawId);
        const target = COMPLEX_TAROT_CARDS.find(card => card.id === id);
        const artInfo = art.tarots.find(item => item.id === id);
        const buttons = [...cardsEl.querySelectorAll('.complex-tarot-card')];
        if (!target || !artInfo || !buttons.length) return false;
        if (!forceTarotOriginals) forceTarotOriginals = pool.map(card => ({ ref: card, id: card.id, name: card.name, description: card.description }));
        pool.forEach(card => Object.assign(card, { id: target.id, name: target.name, description: target.description }));
        buttons.forEach(button => {
            button.setAttribute('aria-label', target.name + '. ' + target.description);
            button.querySelector('.complex-tarot-art').src = artInfo.src;
            button.querySelector('.complex-tarot-name').textContent = target.name;
            button.querySelector('.complex-tarot-description').textContent = target.description;
        });
        if (forceTarotObserver) forceTarotObserver.disconnect();
        forceTarotObserver = new MutationObserver(() => {
            if (overlay.hidden || overlay.style.display === 'none') {
                forceTarotObserver.disconnect();
                forceTarotOriginals.forEach(item => Object.assign(item.ref, { id: item.id, name: item.name, description: item.description }));
                if (window.__forceTarotCard === forceTarot) delete window.__forceTarotCard;
            }
        });
        forceTarotObserver.observe(overlay, { attributes: true, attributeFilter: ['hidden', 'style'] });
        return true;
    };
    window.__forceTarotCard = forceTarot;

    return await new Promise(resolve => {
        const rerollFromTower = () => {
            
            const devil = eligiblePool.find(card => card.id === 15);
            const others = eligiblePool.filter(card => card.id !== 16 && card.id !== 15);
            const includeDevil = Boolean(devil) && Math.random() < 0.5;
            const newPool = others.slice().sort(() => Math.random() - 0.5).slice(0, includeDevil ? 2 : 3);
            if (includeDevil) newPool.push(devil);
            pool = newPool.sort(() => Math.random() - 0.5);
            if (!pool.length) return;
            cardsEl.innerHTML = '';
            cardsEl.hidden = false;
            cardsEl.classList.remove('single-result');
            prompt.hidden = false;
            farewell.hidden = true;
            score.classList.remove('leaving');
            renderPool();
        };

        const choose = card => {
            if (card.id === 16) {
                rerollFromTower();
                return;
            }
            applyComplexTarotCard(card);
            gameState._tarotMasterPending = (card.id !== 10 && card.id !== 16) ? Number(card.id) : null;
            overlay.hidden = true;
            overlay.style.display = 'none';
            prompt.hidden = false;
            resolve(card);
        };

        const renderPool = () => {
            pool.forEach(card => {
                const artInfo = art.tarots.find(img => img.id === card.id);
                if (!artInfo) return;
                const button = document.createElement('button');
                button.type = 'button';
                button.className = 'complex-tarot-card';
                button.setAttribute('aria-label', card.name + '. ' + card.description);
                const image = document.createElement('img');
                image.className = 'complex-tarot-art';
                image.src = artInfo.src;
                image.alt = '';
                const name = document.createElement('span');
                name.className = 'complex-tarot-name';
                name.textContent = card.name;
                const desc = document.createElement('span');
                desc.className = 'complex-tarot-description';
                desc.textContent = card.description;
                button.append(image, name, desc);
                button.addEventListener('click', async () => {
                    if (card.id === 16) {
                        rerollFromTower();
                        return;
                    }
                    if (card.id === 10) {
                        const results = eligiblePool.filter(result => result.id !== 10);
                        if (!results.length) return;
                        const result = results[Math.floor(Math.random() * results.length)];
                        const resultArt = art.tarots.find(item => item.id === result.id);
                        if (!resultArt) return;
                        cardsEl.innerHTML = '';
                        cardsEl.classList.add('single-result');
                        const reveal = document.createElement('button');
                        reveal.type = 'button';
                        reveal.className = 'complex-tarot-card';
                        reveal.setAttribute('aria-label', 'Choose ' + result.name + '. ' + result.description);
                        const revealImage = document.createElement('img');
                        revealImage.className = 'complex-tarot-art';
                        revealImage.src = resultArt.src;
                        revealImage.alt = '';
                        const revealName = document.createElement('span');
                        revealName.className = 'complex-tarot-name';
                        revealName.textContent = result.name;
                        const revealDescription = document.createElement('span');
                        revealDescription.className = 'complex-tarot-description';
                        revealDescription.textContent = result.description;
                        reveal.append(revealImage, revealName, revealDescription);
                        reveal.addEventListener('click', () => choose(result), { once: true });
                        cardsEl.appendChild(reveal);
                        return;
                    }
                    cardsEl.hidden = true;
                    score.classList.add('leaving');
                    prompt.hidden = true;
                    farewell.hidden = false;
                    await waitMs(3000);
                    choose(card);
                }, { once: true });
                cardsEl.appendChild(button);
            });
        };
        renderPool();
    });
}

function restoreBattleAbilityArrays() {
    const original = gameState._battleOriginalAbilities;
    if (!original) return;
    if (gameState.player && original.player) gameState.player.abilities = original.player;
    if (gameState.enemy && original.enemy) gameState.enemy.abilities = original.enemy;
    gameState._battleOriginalAbilities = null;
}

function hasFlowerEndingCompletion() {
    try { return !!(window.getAchievements && window.getAchievements().includes(3)) || localStorage.getItem('unbrokenBoomRouteBeaten') === '1'; }
    catch (e) { return false; }
}

function isFinnRememberMatch() {
    let permanentlyGone = false;
    try { permanentlyGone = localStorage.getItem('finnRememberPermanentlyGone') === '1'; } catch (e) {}
    return !permanentlyGone && !!(gameState.gameMode === 'normal' && hasFlowerEndingCompletion() &&
        gameState.player?.name === 'Finn' && gameState.enemy?.name === 'Martial Artist');
}

async function playFinnRemember() {
    if (!isFinnRememberMatch() || gameState.turn !== 'player' || gameState._rememberActive) return;
    gameState._rememberActive = true;
    const overlay = document.getElementById('remember-overlay');
    const lineNode = document.getElementById('remember-line');
    const portrait = document.getElementById('remember-finn');
    const battlePortrait = document.getElementById('player-sprite');
    const helper = document.getElementById('remember-helper');
    const action = document.getElementById('remember-action');
    if (!overlay || !lineNode) { gameState._rememberActive = false; return; }

    let useCount = 0;
    try { useCount = Number.parseInt(localStorage.getItem('finnRememberUses') || '0', 10) || 0; } catch (e) {}
    useCount += 1;
    try { localStorage.setItem('finnRememberUses', String(useCount)); } catch (e) {}
    const groups = {
        1: ["...", "Trying to remember?", "That week?", "Hmm... seems like you can't remember much.", "Try again soon."],
        2: ["It's coming back to you.", "Slowly, but surely.", "Keep going, Finland."],
        3: ["It's all coming back now, isn't it?", "Hmm...", "There's still a gap, though.", "Try and remember...", "THEM."],
        4: ['...', 'STILL a gap, I see...', 'How about you complete the battle...', 'And we can continue this later...']
    };
    const lines = groups[Math.min(useCount, 4)] || ['...'];
    const fourthTime = useCount === 4;
    const savedMusic = gameState.currentBattleMusic;
    const savedTime = savedMusic ? savedMusic.currentTime : 0;
    try { savedMusic?.pause(); } catch (e) {}
    if (action) action.disabled = true;
    if (portrait) {
        portrait.src = 'finn_remember.png';
        portrait.style.opacity = '';
        if (battlePortrait) {
            const rect = battlePortrait.getBoundingClientRect();
            const battleStyle = getComputedStyle(battlePortrait);
            portrait.classList.add('is-battle-aligned');
            portrait.style.left = rect.left + 'px';
            portrait.style.top = rect.top + 'px';
            portrait.style.width = rect.width + 'px';
            portrait.style.height = rect.height + 'px';
            portrait.style.filter = battleStyle.filter;
        }
    }
    if (helper) helper.style.opacity = '';
    overlay.classList.remove('is-leaving', 'helper-arrives');
    overlay.classList.add('is-active');
    overlay.setAttribute('aria-hidden', 'false');
    await new Promise(resolve => setTimeout(resolve, 900));

    const confrontation = new Audio('mus_confrontation.mp3');
    confrontation.loop = false;
    confrontation.volume = 0.35;
    confrontation.play().catch(() => {});
    let lineIndex = 0;
    let finishDialogue;
    const dialogueDone = new Promise(resolve => { finishDialogue = resolve; });
    const renderLine = () => {
        lineNode.textContent = lines[lineIndex];
        if (fourthTime && lineIndex === lines.length - 1) overlay.classList.add('helper-arrives');
    };
    const advance = () => {
        if (!gameState._rememberActive) return;
        lineIndex += 1;
        if (lineIndex >= lines.length) finishDialogue();
        else renderLine();
    };
    renderLine();
    overlay.addEventListener('click', advance);
    const keyAdvance = event => {
        if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); advance(); }
    };
    document.addEventListener('keydown', keyAdvance);
    await dialogueDone;
    overlay.removeEventListener('click', advance);
    document.removeEventListener('keydown', keyAdvance);
    confrontation.pause();
    confrontation.currentTime = 0;
    overlay.classList.remove('helper-arrives');
    overlay.classList.add('is-leaving');
    await new Promise(resolve => setTimeout(resolve, 900));
    overlay.classList.remove('is-active', 'is-leaving');
    overlay.setAttribute('aria-hidden', 'true');
    if (portrait) {
        portrait.classList.remove('is-battle-aligned');
        portrait.style.left = '';
        portrait.style.top = '';
        portrait.style.width = '';
        portrait.style.height = '';
        portrait.style.filter = '';
    }
    lineNode.textContent = '';
    if (savedMusic) {
        try {
            savedMusic.currentTime = savedTime;
            await savedMusic.play();
        } catch (e) {}
    }
    gameState._rememberActive = false;
    if (useCount >= 4) {
        try {
            localStorage.setItem('finnHotelOnReload', '1');
            localStorage.setItem('finnHotelUnlockValidated', '1');
        } catch (e) {}
    }
    if (action) action.disabled = false;
    updateBattleUI();
}

async function startBattle(playerCharacterKey) {
    try { localStorage.setItem('finnRememberUses', '0'); } catch (e) {}
    const boomRouteBattle = boomRouteIsActive();
    const boomMonologueHeard = boomRouteBattle && boomRouteMonologueWasHeard();
    const libidoBase = characters.libido || additionalCharacters.libido;
    if (libidoBase) libidoBase.woundedSprite = 'libido_wounded.png';
    const selectedCharacter = characters[playerCharacterKey] || additionalCharacters[playerCharacterKey];
    if (!selectedCharacter || selectedCharacter.informationalOnly) return;
    restoreBattleAbilityArrays();
    gameState.tarotCard = null;
    gameState._doppelBattle = false;
    gameState._doppelSuppressVoices = false;
    gameState._doppelPending = false;
    gameState._doppelPhase = 0;
    gameState._doppelFake = false;
    const doppelCandidate = gameState.gameMode === "complex" && !boomRouteBattle && hasMasteredEveryTarot();
    gameState._tarotMasterPending = null;
    gameState._tarotMasterStats = { actions: 0, abilityUses: {}, criticalHpActions: 0, magicHealCritical: false, moonActions: 0, chariotUses: 0, justiceUses: 0, successfulHanged: 0, enemyDamageDealt: 0, playerDamageTaken: 0, shieldBlocked: 0, damageAfterStar: 0, lifestealHealing: 0 };
    gameState._loversSecretEnemyKey = null;
    gameState._currentEnemyKey = null;
    gameState.tarotFoolEffect = null;
    gameState.tarotEmpressShield = false;
    gameState.tarotLovers = false;
    gameState.tarotHangedActive = false;
    gameState.tarotStrengthActive = false;
    gameState.tarotHermitActive = false;
    gameState.tarotHermitDamageTaken = 0;
    gameState.tarotStarActive = false;
    gameState.tarotStarRevived = false;
    gameState.tarotStarOriginalMax = null;
    gameState.tarotDeathWeakEnemy = false;
    gameState.tarotDeathExhausted = false;
    gameState.tarotDevilActive = false;
    gameState.player = null;
    gameState.enemy = null;
    gameState.playerHealth = 100;
    gameState.enemyHealth = 100;
    gameState.turn = 'player';
    gameState.battleLog = [];
    
    for (const side of ['player', 'enemy']) {
        if (window.__lifestealIntervals?.[side]) clearInterval(window.__lifestealIntervals[side]);
        if (window.__lifestealIntervals) window.__lifestealIntervals[side] = null;
    }
    gameState.lifesteals = { player: null, enemy: null };
    gameState.bleeds = { player: null, enemy: null };
    gameState.poisons = { player: null, enemy: null };
    for (const side of ['player', 'enemy']) {
        if (gameState.freezings?.[side]?.interval) clearInterval(gameState.freezings[side].interval);
    }
    gameState.freezings = { player: null, enemy: null };
    gameState.undetectables = { player: null, enemy: null };
    gameState.confused = { player: false, enemy: false };
    gameState.burnings = { player: null, enemy: null };
    gameState.karmas = { player: null, enemy: null };
    gameState.curses = { player: null, enemy: null };
    gameState.protected = { player: null, enemy: null };
    gameState.exhausted = { player: null, enemy: null };
    
    gameState._battleResolved = false;
    gameState._boomDefuseUses = 0;
    gameState._detonatorBoomPlayed = false;
    gameState._detonatorBoomVictory = false;
    gameState._boomConfrontationActive = false;
    
    
    battleLog.innerHTML = '';
    
    
    gameState.player = characters[playerCharacterKey] || additionalCharacters[playerCharacterKey];

    
    if (playerCharacterKey === 'null' && window.additionalCharacters && window.additionalCharacters.null) {
        try { assignNullAbilities(window.additionalCharacters.null); } catch (e) { console.error(e); }
        
        gameState.player = additionalCharacters['null'];
    }

    
    const allCharacters = { ...characters, ...additionalCharacters };

    
    const playerHasHigherPlane = (gameState.unlockedCharacters || []).some(k => {
        const c = allCharacters[k];
        return c && c.higherPlane;
    });

    
    
    const unlockedEnemyKeys = (gameState.unlockedCharacters || []).filter(key => {
        try {
            if (!key) return false;
            if (key === playerCharacterKey) return false;
            const c = allCharacters[key] || additionalCharacters[key] || characters[key];
            if (!c || c.informationalOnly) return false;

            
            
            return !(playerCharacterKey === 'fyre' && key === 'ira') && !(playerCharacterKey === 'ira' && key === 'fyre');
        } catch (e) {
            return false;
        }
    }); 

    let availableEnemyKeys = unlockedEnemyKeys;
    if (unlockedEnemyKeys.length > 10) {
        availableEnemyKeys = Object.keys(allCharacters).filter(key => key && key !== playerCharacterKey && !allCharacters[key].informationalOnly && !((playerCharacterKey === 'fyre' && key === 'ira') || (playerCharacterKey === 'ira' && key === 'fyre')));
    }
    availableEnemyKeys = availableEnemyKeys.slice();
    if (availableEnemyKeys.length === 0) {
        availableEnemyKeys = Object.keys(allCharacters).filter(key => key && key !== playerCharacterKey && !allCharacters[key].informationalOnly && !((playerCharacterKey === 'fyre' && key === 'ira') || (playerCharacterKey === 'ira' && key === 'fyre')));
    }

    
    const isCalderaDetonatorPair = (a, b) =>
        (a === 'caldera' && b === 'detonator') || (a === 'detonator' && b === 'caldera');
    const blockCalderaDetonator = gameState.gameMode === 'complex';
    if (blockCalderaDetonator) {
        availableEnemyKeys = availableEnemyKeys.filter(key => !isCalderaDetonatorPair(playerCharacterKey, key));
        if (availableEnemyKeys.length === 0) {
            showScreen('characterSelect');
            return;
        }
    }

    
    
    const stainlessConfirmed = (function(){
        try {
            if (window.__stainlessBlocked) return false;
        } catch (e) {}
        try {
            if (window.gameState && window.gameState.stainlessConfirmed) return true;
        } catch (e) {}
        try {
            return localStorage.getItem('stainlessConfirmed') === 'true';
        } catch (e) { return false; }
    })();

    
    gameState._availableEnemyKeys = availableEnemyKeys.slice();
    let randomEnemyKey = availableEnemyKeys[Math.floor(Math.random() * availableEnemyKeys.length)];
    let debugMode = false;
    try {
        debugMode = new URLSearchParams(window.location.search).get('debug') === '1';
    } catch (e) {}
    if (debugMode) {
        const requestedEnemyKey = window.__debugForcedEnemyKey;
        if (requestedEnemyKey && requestedEnemyKey !== playerCharacterKey && allCharacters[requestedEnemyKey] && !(blockCalderaDetonator && isCalderaDetonatorPair(playerCharacterKey, requestedEnemyKey)) && !((playerCharacterKey === 'fyre' && requestedEnemyKey === 'ira') || (playerCharacterKey === 'ira' && requestedEnemyKey === 'fyre'))) {
            randomEnemyKey = requestedEnemyKey;
            addToBattleLog(`DEBUG MODE: forcing enemy to ${allCharacters[randomEnemyKey].name}`);
        }
    }

    if (playerCharacterKey === 'knight' && stainlessConfirmed && !debugMode) {
        
        if (allCharacters['wachi']) {
            randomEnemyKey = 'wachi';
        }
    }

    
    if ((playerCharacterKey === 'fyre' && randomEnemyKey === 'ira') || (playerCharacterKey === 'ira' && randomEnemyKey === 'fyre') || (blockCalderaDetonator && isCalderaDetonatorPair(playerCharacterKey, randomEnemyKey))) {
        randomEnemyKey = availableEnemyKeys[Math.floor(Math.random() * availableEnemyKeys.length)];
    }

    gameState._currentEnemyKey = randomEnemyKey;
    gameState.enemy = allCharacters[randomEnemyKey];
    if (boomRouteBattle) {
        randomEnemyKey = boomMonologueHeard ? 'unknown' : 'helper';
        gameState._currentEnemyKey = randomEnemyKey;
        gameState.enemy = boomMonologueHeard ? createBoomRouteUnknown() : createBoomRouteHelper();
        if (boomMonologueHeard) gameState._boomConfrontationActive = true;
    }

    
    if (randomEnemyKey === 'null' && window.additionalCharacters && window.additionalCharacters.null) {
        try { assignNullAbilities(window.additionalCharacters.null); } catch (e) { console.error(e); }
        
        gameState.enemy = additionalCharacters['null'];
    }

    
    try {
        
        const playerIsKnight = !!(gameState.player && gameState.player.name === 'The Knight');
        const carterIsInBattle = [gameState.player?.name, gameState.enemy?.name].includes('Carter');
        if (playerIsKnight || carterIsInBattle) {
            gameState.lunaInfected = false;
            gameState.lunaInfectedTarget = null;
        } else {
            
            
            
            
            const onlyDefaults = (gameState.unlockedCharacters || []).every(k => ['cupiditas','kite','subject192'].includes(k)) &&
                                 (gameState.unlockedCharacters || []).length <= 3;
            const playerIsAwareness = (gameState.player && gameState.player.name === 'Awareness');
            
            const enemyName = (gameState.enemy && gameState.enemy.name) ? gameState.enemy.name : '';
            const enemyIsAwareness = enemyName === 'Awareness';
            const enemyIsFossilOrSubject192 = (enemyName === 'Fossil' || enemyName === 'Subject 192');

            
            let triggerChance = 0;
            if (!doppelCandidate && !boomRouteBattle && !onlyDefaults && !playerIsAwareness && !enemyIsAwareness && !enemyIsFossilOrSubject192) {
                triggerChance = 0.20; 
            }

            if (Math.random() < triggerChance) {
                
                
                const ok = window.confirm("Luna: Yo, freak! I wanna fight! A challenge! If you win, you get 150 Credits!");
                
                if (ok) {
                    gameState.lunaInfected = true;
                    
                    gameState.lunaInfectedTarget = 'enemy';
                } else {
                    gameState.lunaInfected = false;
                    gameState.lunaInfectedTarget = null;
                }
            } else {
                gameState.lunaInfected = false;
                gameState.lunaInfectedTarget = null;
            }
        }
    } catch (e) {
        console.error('Luna infection pre-battle check failed', e);
        gameState.lunaInfected = false;
        gameState.lunaInfectedTarget = null;
    }

    if (doppelCandidate) {
        gameState.lunaInfected = false;
        gameState.lunaInfectedTarget = null;
        gameState._doppelPending = true;
        gameState.enemy = createDoppelEnemy();
        gameState._currentEnemyKey = "doppel";
        randomEnemyKey = "doppel";
    }

    
    
    (function() {
        const pacifists = ['Penelope', 'Feathers', 'Lavender', 'Goldie', 'Caldera', 'Emery', 'Finn', 'Subject 192', 'Zed', 'Evergreen', 'Kitten', 'Navia'];
        
        gameState.judgementForcedOneHP = false;
        const isJudgementPlayer = gameState.player && gameState.player.name === 'Judgement';
        const isJudgementEnemy = gameState.enemy && gameState.enemy.name === 'Judgement';
        if (isJudgementPlayer || isJudgementEnemy) {
            const judgement = isJudgementPlayer ? gameState.player : gameState.enemy;
            const opponent = isJudgementPlayer ? gameState.enemy : gameState.player;
            if (opponent && pacifists.includes(opponent.name)) {
                judgement.health = 1;
                gameState.judgementForcedOneHP = true;
            }
        }
    })();

    
    const randomizeSevenHP = (charObj) => {
        if (!charObj) return;
        if (charObj.name === 'Seven') {
            const min = 90;
            const max = 130;
            const randHP = Math.floor(Math.random() * (max - min + 1)) + min;
            charObj.health = randHP;
        }
    };
    
    randomizeSevenHP(gameState.player);
    randomizeSevenHP(gameState.enemy);

    
    try {
        const pIsQuinn = gameState.player && gameState.player.name === 'Quinn';
        const eIsQuinn = gameState.enemy && gameState.enemy.name === 'Quinn';
        const playerIsAwareness = gameState.player && gameState.player.name === 'Awareness';
        const enemyIsAwareness = gameState.enemy && gameState.enemy.name === 'Awareness';

        if (pIsQuinn) {
            
            const opponentIsAwareness = (gameState.enemy && gameState.enemy.name === 'Awareness');
            const hpVal = opponentIsAwareness ? 500 : 300;
            gameState.player.health = hpVal;
            gameState.playerHealth = hpVal;
        }
        if (eIsQuinn) {
            const opponentIsAwareness = (gameState.player && gameState.player.name === 'Awareness');
            const hpVal = opponentIsAwareness ? 500 : 300;
            gameState.enemy.health = hpVal;
            gameState.enemyHealth = hpVal;
        }
    } catch (e) {
        
        console.error('Quinn HP assignment failed', e);
    }

    
    
    gameState.abilityCooldowns = {
        player: Array(Math.max(5, (gameState.player.abilities || []).length)).fill(0),
        enemy: Array(Math.max(5, (gameState.enemy.abilities || []).length)).fill(0)
    };
    gameState.systematicAttackUsed = { player: false, enemy: false };
    gameState.hacked = { player: false, enemy: false };
    gameState.effects = gameState.effects || { player: [], enemy: [] };
    for (const side of ['player', 'enemy']) {
        if (!Array.isArray(gameState.effects[side])) gameState.effects[side] = [];
        gameState.effects[side] = gameState.effects[side].filter(effect => effect !== 'HACKED');
    }
    if (gameState.player.name === 'Bai') gameState.abilityCooldowns.player[4] = 2;
    if (gameState.enemy.name === 'Bai') gameState.abilityCooldowns.enemy[4] = 3;
    if (gameState.player.name === 'Caldera') gameState.abilityCooldowns.player[4] = 2;
    if (gameState.enemy.name === 'Caldera') gameState.abilityCooldowns.enemy[4] = 2;
    for (const side of ['player', 'enemy']) {
        if (['Mona', 'Vika'].includes(gameState[side].name)) gameState.abilityCooldowns[side][4] = 3;
    }

    
    gameState.playerHealth = gameState.player.health;
    gameState.enemyHealth = gameState.enemy.health;
    gameState.playerShield = null;
    gameState.playerShieldCooldownPending = false;
    gameState.playerShieldCooldownIndex = -1;

    
    if (randomEnemyKey === 'null' && window.additionalCharacters && window.additionalCharacters.null) {
        try { assignNullAbilities(window.additionalCharacters.null); } catch (e) { console.error(e); }
        
        gameState.enemy = additionalCharacters['null'];
    }

    gameState._battleOriginalAbilities = {
        player: Array.isArray(gameState.player.abilities) ? gameState.player.abilities.slice() : [],
        enemy: Array.isArray(gameState.enemy.abilities) ? gameState.enemy.abilities.slice() : []
    };
    if (gameState.gameMode !== 'complex' && gameState.player.name === 'Split' && gameState.enemy.name === 'Martial Artist') {
        gameState.player.abilities = [...gameState.player.abilities, {
            name: 'Lunge',
            damage: 0,
            cooldown: 4,
            noBleed: true,
            lungeQTE: true,
            description: 'A sudden, committed rush. Time the strike to deal up to 125 damage.'
        }];
    }
    if (gameState.player.name === 'Bai') gameState.player.abilities = [...gameState.player.abilities];
    if (gameState.enemy.name === 'Bai') gameState.enemy.abilities = [...gameState.enemy.abilities];

    
    try {
        const pNameEarly = (gameState.player && gameState.player.name) ? gameState.player.name : '';
        const eNameEarly = (gameState.enemy && gameState.enemy.name) ? gameState.enemy.name : '';
        if (pNameEarly === 'Evergreen' && eNameEarly === 'Lavender') {
            
            if (gameState.player) gameState.player.sprite = 'evergreen_blushing.png';
        }
        if (eNameEarly === 'Evergreen' && pNameEarly === 'Lavender') {
            if (gameState.enemy) gameState.enemy.sprite = 'evergreen_blushing.png';
        }
    } catch (e) {
        
    }

    
    
    if (gameState.lunaInfected && gameState.lunaInfectedTarget === 'enemy' && gameState.enemy) {
        try {
            
            const origMax = gameState.enemy.health || 1;
            const infectedMax = Math.max(1, Math.floor(origMax * 1.5));
            gameState.enemy.health = infectedMax;
            
            gameState.enemyHealth = infectedMax;

            
            if (Array.isArray(gameState.enemy.abilities)) {
                gameState.enemy.abilities = gameState.enemy.abilities.map(ab => {
                    const clone = Object.assign({}, ab);
                    if (typeof clone.damage === 'number') {
                        if (clone.damage >= 0) {
                            
                            clone.damage = Math.round(clone.damage * 1.3);
                        } else {
                            
                            clone.damage = Math.round(clone.damage * 0.9);
                        }
                    }
                    return clone;
                });
            }
        } catch (e) {
            console.error('Failed to apply Luna infection modifiers to enemy', e);
        }
    }

    
    
    const charLevel = gameState.characterLevels[playerCharacterKey]?.level || 1;
    
    const levelBonus = Math.floor((charLevel - 1) * 2);
    const isPlayerJudgementClamped = !!(gameState.judgementForcedOneHP && gameState.player && gameState.player.name === 'Judgement' && gameState.player.health === 1);
    if (!isPlayerJudgementClamped) {
        
        const playerBaseMax = gameState.player.health;
        const playerBattleMax = playerBaseMax + levelBonus;
        gameState.playerBattleMax = playerBattleMax; 

        
        
        gameState.playerHealth = playerBattleMax;
        
        
        gameState.player.health = playerBattleMax;
    } else {
        
        gameState.playerBattleMax = gameState.player.health;
        gameState.playerHealth = gameState.player.health;
    }

    
    if (!gameState.abilityCooldowns) {
        gameState.abilityCooldowns = {
            player: Array(6).fill(0),
            enemy: Array(6).fill(0)
        };
    }

    
    let isHouseArrestBattle = (playerCharacterKey === 'kite' && randomEnemyKey === 'mona') || 
                               (playerCharacterKey === 'mona' && randomEnemyKey === 'kite');

    
    const isKiteThaliaBattle = (playerCharacterKey === 'kite' && randomEnemyKey === 'thalia') ||
                               (playerCharacterKey === 'thalia' && randomEnemyKey === 'kite');

    
    const isDaphneAngryBattle = (playerCharacterKey === 'daphne' && randomEnemyKey === 'maturity') ||
                                (playerCharacterKey === 'maturity' && randomEnemyKey === 'daphne');
    
    if (isHouseArrestBattle) {
        
        const kiteChar = playerCharacterKey === 'kite' ? gameState.player : gameState.enemy;
        const monaChar = playerCharacterKey === 'mona' ? gameState.player : gameState.enemy;
        
        if (kiteChar) {
            kiteChar.sprite = 'kite-housearrest.png';
            kiteChar.woundedSprite = 'kite-housearrest_wounded.png';
        }
        if (monaChar) {
            monaChar.sprite = 'mona-housearrest.png';
            monaChar.woundedSprite = 'mona-housearrest_wounded.png';
        }
        
        gameState.isHouseArrestBattle = true;
    } else {
        gameState.isHouseArrestBattle = false;
    }

    
    if (isKiteThaliaBattle) {
        const kiteChar = playerCharacterKey === 'kite' ? gameState.player : gameState.enemy;
        const thaliaChar = playerCharacterKey === 'thalia' ? gameState.player : gameState.enemy;
        if (kiteChar) {
            kiteChar.sprite = 'kite-housearrest.png';
            kiteChar.woundedSprite = 'kite-housearrest_wounded.png';
        }
        if (thaliaChar) {
            thaliaChar.sprite = 'thalia-law.png';
            thaliaChar.woundedSprite = 'thalia-law_wounded.png';
        }
    }

    if (isDaphneAngryBattle) {
        
        const daphneChar = (playerCharacterKey === 'daphne') ? gameState.player : gameState.enemy;
        const maturityChar = (playerCharacterKey === 'maturity') ? gameState.player : gameState.enemy;
        if (daphneChar) {
            daphneChar.sprite = 'daphne-angry.png';
            daphneChar.woundedSprite = 'daphne-angry_wounded.png';
        }
        
        if (maturityChar) {
            maturityChar.sprite = 'maturity-worried.png';
            maturityChar.woundedSprite = 'maturity-worried_wounded.png';
        }
    }

    
    const isWilliamPenelopeBattle = (playerCharacterKey === 'william' && randomEnemyKey === 'penelope') ||
                                    (playerCharacterKey === 'penelope' && randomEnemyKey === 'william');
    if (isWilliamPenelopeBattle) {
        const williamChar = (playerCharacterKey === 'william') ? gameState.player : gameState.enemy;
        const penelopeChar = (playerCharacterKey === 'penelope') ? gameState.player : gameState.enemy;
        
        if (williamChar) {
            
            williamChar.sprite = 'william-vspenelope.png';
            
        }
        if (penelopeChar) {
            
            penelopeChar.sprite = 'penelope-vswilliam.png';
            
        }
    }

    const isVenomaeCalderaBattle = (playerCharacterKey === 'venomae' && randomEnemyKey === 'caldera') ||
                                   (playerCharacterKey === 'caldera' && randomEnemyKey === 'venomae');
    if (isVenomaeCalderaBattle) {
        const venomaeChar = playerCharacterKey === 'venomae' ? gameState.player : gameState.enemy;
        const calderaChar = playerCharacterKey === 'caldera' ? gameState.player : gameState.enemy;
        if (venomaeChar) venomaeChar.sprite = 'venomae-vscaldera.png';
        if (calderaChar) {
            calderaChar.sprite = 'caldera-vsvenomae.png';
            calderaChar.woundedSprite = 'caldera-vsvenomae_wounded.png';
        }
    }

    
    const isVioletWachiBattle = (playerCharacterKey === 'violet' && randomEnemyKey === 'wachi') ||
                                (playerCharacterKey === 'wachi' && randomEnemyKey === 'violet');
    if (isVioletWachiBattle) {
        const violetChar = (playerCharacterKey === 'violet') ? gameState.player : gameState.enemy;
        if (violetChar) {
            violetChar.sprite = 'violet-vswachi.png';
            violetChar.woundedSprite = 'violet-vswachi.png';
        }
    }

    const isLibidoCupiditasBattle = (playerCharacterKey === 'libido' && randomEnemyKey === 'cupiditas') ||
                                    (playerCharacterKey === 'cupiditas' && randomEnemyKey === 'libido');
    if (isLibidoCupiditasBattle) {
        const libidoChar = (playerCharacterKey === 'libido') ? gameState.player : gameState.enemy;
        const cupiditasChar = (playerCharacterKey === 'cupiditas') ? gameState.player : gameState.enemy;
        if (libidoChar) libidoChar.sprite = 'libido-vscupiditas.png';
        if (cupiditasChar) {
            cupiditasChar.sprite = 'cupiditas_angry.png';
            cupiditasChar.woundedSprite = 'cupiditas_angry.png';
        }
    }

    const isLibidoIraBattle = (playerCharacterKey === 'libido' && randomEnemyKey === 'ira') ||
                              (playerCharacterKey === 'ira' && randomEnemyKey === 'libido');
    if (isLibidoIraBattle) {
        const libidoChar = (playerCharacterKey === 'libido') ? gameState.player : gameState.enemy;
        if (libidoChar) {
            libidoChar.sprite = 'libido-vsira.png';
            libidoChar.woundedSprite = '';
        }
    }

    
    const isDaphneDrew = (gameState.player && gameState.enemy) &&
                         ((gameState.player.name === 'Daphne' && gameState.enemy.name === 'Drew') ||
                          (gameState.player.name === 'Drew' && gameState.enemy.name === 'Daphne'));
    if (isDaphneDrew) {
        const daphneChar = (gameState.player && gameState.player.name === 'Daphne') ? gameState.player :
                           (gameState.enemy && gameState.enemy.name === 'Daphne' ? gameState.enemy : null);
        if (daphneChar) {
            
            
            daphneChar.sprite = daphneChar.woundedSprite || 'daphne_wounded.png';
            daphneChar.woundedSprite = 'daphne-angry.png';
        }
    }

    
    
    
    const isRodenAlex = (gameState.player && gameState.enemy) &&
                        ((gameState.player.name === 'The Roden' && gameState.enemy.name === 'Alex') ||
                         (gameState.player.name === 'Alex' && gameState.enemy.name === 'The Roden'));
    if (isRodenAlex) {
        
        const alexChar = (gameState.player && gameState.player.name === 'Alex') ? gameState.player : (gameState.enemy && gameState.enemy.name === 'Alex' ? gameState.enemy : null);
        const rodenChar = (gameState.player && gameState.player.name === 'The Roden') ? gameState.player : (gameState.enemy && gameState.enemy.name === 'The Roden' ? gameState.enemy : null);

        if (alexChar) {
            
            alexChar.sprite = 'alex-afraid.png';
            if (!alexChar.woundedSprite || alexChar.woundedSprite === '') {
                alexChar.woundedSprite = 'alex.png';
            }
        }
        if (rodenChar) {
            
            rodenChar.woundedSprite = 'roden_cracked.png';
            
            if (!rodenChar.sprite || rodenChar.sprite === '') {
                rodenChar.sprite = 'roden.png';
            }
        }

        
        gameState.forceWoundedSprites = false;
    }

    
    const isFiveVsZero = (gameState.player && gameState.enemy) &&
                         ((gameState.player.name === 'Five' && gameState.enemy.name === 'Zero') ||
                          (gameState.player.name === 'Zero' && gameState.enemy.name === 'Five'));
    if (isFiveVsZero) {
        const fiveChar = (gameState.player && gameState.player.name === 'Five') ? gameState.player : (gameState.enemy && gameState.enemy.name === 'Five' ? gameState.enemy : null);
        if (fiveChar) {
            
            fiveChar.sprite = 'five-enraged.png';
            fiveChar.woundedSprite = 'five-enraged_wounded.png';
        }
    }

    
    const isRodenReject = (gameState.player && gameState.enemy) &&
                          ((gameState.player.name === 'The Roden' && gameState.enemy.name === 'Reject') ||
                           (gameState.player.name === 'Reject' && gameState.enemy.name === 'The Roden'));
    if (isRodenReject) {
        const rodenChar = (gameState.player && gameState.player.name === 'The Roden') ? gameState.player : (gameState.enemy && gameState.enemy.name === 'The Roden' ? gameState.enemy : null);
        const rejectChar = (gameState.player && gameState.player.name === 'Reject') ? gameState.player : (gameState.enemy && gameState.enemy.name === 'Reject' ? gameState.enemy : null);

        if (rodenChar && rodenChar.woundedSprite) {
            rodenChar.sprite = rodenChar.woundedSprite;
        }
        if (rejectChar && rejectChar.woundedSprite) {
            rejectChar.sprite = rejectChar.woundedSprite;
        }

        
        gameState.forceWoundedSprites = true;

        
        if (rodenChar && !rodenChar.woundedSprite) {
            rodenChar.woundedSprite = 'roden_wounded.png';
        }
        
    }

    
    const isXanderHarold = (gameState.player && gameState.enemy) &&
                           ((gameState.player.name === 'Xander' && gameState.enemy.name === 'Harold') ||
                           (gameState.player.name === 'Harold' && gameState.enemy.name === 'Xander'));
    if (isXanderHarold) {
        gameState.forceWoundedSprites = true;
        
        if (gameState.player && gameState.player.woundedSprite) gameState.player.sprite = gameState.player.woundedSprite;
        if (gameState.enemy && gameState.enemy.woundedSprite) gameState.enemy.sprite = gameState.enemy.woundedSprite;
    } else {
        
        if (!isRodenAlex) gameState.forceWoundedSprites = false;
    }

    
    try {
        const pName = (gameState.player && gameState.player.name) ? gameState.player.name : '';
        const eName = (gameState.enemy && gameState.enemy.name) ? gameState.enemy.name : '';

        
        const wachiIsPlayer = pName === 'Wachi';
        const wachiIsEnemy = eName === 'Wachi';

        if (wachiIsPlayer || wachiIsEnemy) {
            const wachiChar = wachiIsPlayer ? gameState.player : gameState.enemy;
            const opponentName = wachiIsPlayer ? eName : pName;

            
            
            if (opponentName === 'Awareness') {
                wachiChar.sprite = 'wachi-awareness.png';
                wachiChar.woundedSprite = 'wachi-awareness_wounded.png';
            } else if (opponentName === 'The Knight') {
                wachiChar.sprite = 'wachi-knight.png';
                wachiChar.woundedSprite = 'wachi-knight_wounded.png';
            } else if (opponentName === 'Martial Artist' || opponentName === 'Martial Artist') {
                
                wachiChar.sprite = 'wachi-martial.png';
                wachiChar.woundedSprite = 'wachi-martial_wounded.png';
            } else if (opponentName === 'Quinn') {
                
                wachiChar.sprite = 'wachi-reunion.png';
                wachiChar.woundedSprite = 'wachi-reunion_wounded.png';
                
                const quinnChar = wachiIsPlayer ? gameState.enemy : gameState.player;
                if (quinnChar && quinnChar.name === 'Quinn') {
                    quinnChar.sprite = 'quinn-reunion.png';
                    quinnChar.woundedSprite = 'quinn-reunion_wounded.png';
                }
            } else {
                
                
            }
        }

        const splitIsPlayer = pName === 'Split';
        const splitIsEnemy = eName === 'Split';

        if (splitIsPlayer || splitIsEnemy) {
            const splitChar = splitIsPlayer ? gameState.player : gameState.enemy;
            const opponentName = splitIsPlayer ? eName : pName;

            if (opponentName === 'Martial Artist') {
                splitChar.sprite = 'split_angry.png';
            } else if (opponentName === 'Twylight') {
                splitChar.sprite = 'split_afraid.png';
                splitChar.woundedSprite = 'split_afraid.png';

                if (splitIsPlayer) {
                    const twylightChar = gameState.enemy;
                    if (twylightChar && twylightChar.name === 'Twylight') {
                        twylightChar.sprite = 'twylight_hallucination.png';
                        twylightChar.woundedSprite = 'twylight_hallucination.png';
                    }
                    setTimeout(() => { try { startSplitHallucination(); } catch(e){} }, 400);
                }
            }
        }

        const lumenIsPlayer = pName === 'Lumen';
        const lumenIsEnemy = eName === 'Lumen';

        if (lumenIsPlayer || lumenIsEnemy) {
            const lumenChar = lumenIsPlayer ? gameState.player : gameState.enemy;
            const opponentName = lumenIsPlayer ? eName : pName;

            if (opponentName === 'Awareness' || opponentName === 'Luna') {
                lumenChar.sprite = 'lumen-moonlight.png';
            } else if (['Martial Artist', 'Thalia', 'Twylight'].includes(opponentName)) {
                lumenChar.sprite = 'lumen-nightlight.png';
            }
        }

        const wattIsPlayer = pName === 'Watt';
        const wattIsEnemy = eName === 'Watt';
        if ((wattIsPlayer || wattIsEnemy) && (wattIsPlayer ? eName : pName) === 'Stella') {
            const wattChar = wattIsPlayer ? gameState.player : gameState.enemy;
            wattChar.sprite = 'watt-starlight.png';
        }

        const isPrimeBlitz = (pName === 'Prime' && eName === 'Blitz') || (pName === 'Blitz' && eName === 'Prime');

        
        gameState.primeKeepNormal = !!isPrimeBlitz;

        
        gameState.primeBlitzHouseLike = !!isPrimeBlitz;

        
        if (isPrimeBlitz) {
            if (gameState.player && gameState.player.name === 'Prime') gameState.player.sprite = (gameState.player.sprite || 'prime.png');
            if (gameState.enemy && gameState.enemy.name === 'Prime') gameState.enemy.sprite = (gameState.enemy.sprite || 'prime.png');
        }

        
        
        if (isPrimeBlitz) {
            const blitzChar = (gameState.player && gameState.player.name === 'Blitz') ? gameState.player :
                              (gameState.enemy && gameState.enemy.name === 'Blitz') ? gameState.enemy : null;
            if (blitzChar) {
                blitzChar.sprite = 'blitz-fallenangel.png';
                blitzChar.woundedSprite = 'blitz-fallenangel_wounded.png';
                gameState.blitzUsesFallenAngel = true;
            } else {
                gameState.blitzUsesFallenAngel = false;
            }
        } else {
            gameState.blitzUsesFallenAngel = false;
        }
    } catch (e) {
        gameState.primeKeepNormal = false;
        gameState.primeBlitzHouseLike = false;
        gameState.blitzUsesFallenAngel = false;
    }

    
    let complexBattleArt = null;
    try {
        const wOverlay = document.getElementById('waiting-overlay');
        if (wOverlay) wOverlay.style.display = 'flex';

        if (boomRouteBattle) {
            
            gameState.enemy = boomMonologueHeard ? createBoomRouteUnknown() : createBoomRouteHelper();
            gameState._currentEnemyKey = boomMonologueHeard ? 'unknown' : 'helper';
            await Promise.all(['helper.gif', 'helper-confused.png', 'unidentified-figure.png'].map(src => new Promise(resolve => {
                const img = new Image();
                img.onload = img.onerror = () => resolve();
                img.src = src;
            })));
        }

        const _pName = (gameState.player && gameState.player.name) ? gameState.player.name : '';
        const _eName = (gameState.enemy && gameState.enemy.name) ? gameState.enemy.name : '';

        const needed = [];
        const musicSrc = gameState._doppelPending ? "The Party's Only Getting Started.mp3" : computeBattleMusicSrc(gameState.player, gameState.enemy, charLevel, isHouseArrestBattle);
        needed.push(musicSrc);
        if (gameState._doppelPending) needed.push("doppel_laugh_short_1.wav", "THE KING IN YELLOW.mp3", "tarotDOPPEL.png", "tarot4.png");
        if (boomRouteBattle && !boomMonologueHeard) needed.push('The Fire Rises Again.mp3');
        const rememberEligible = gameState.gameMode === 'normal' && hasFlowerEndingCompletion() && _pName === 'Finn' && _eName === 'Martial Artist';
        if (rememberEligible) {
            needed.push('mus_confrontation.mp3');
            await new Promise(resolve => { const img = new Image(); img.onload = img.onerror = resolve; img.src = 'finn_remember.png'; });
        }
        const _rodenIn = _pName === 'The Roden' || _eName === 'The Roden';
        if (_rodenIn && (musicSrc === 'Anticipation (4).mp3' || musicSrc === 'Anticipation (High).mp3')) {
            needed.push('The Best Song.mp3');
        }

        const collectVoicelines = (actorName, acts) => {
            const k = normalizeVoicelineKey(actorName);
            (acts || ['intro']).forEach(act => {
                ['battle_' + k + '_' + act, k + '_' + act].forEach(prefix => {
                    needed.push(prefix + '.mp3');
                    needed.push(prefix + '.wav');
                });
            });
        };
        if (!boomRouteBattle && !gameState._doppelPending) {
            collectVoicelines(_pName, resolveIntroActions(gameState.player, gameState.enemy));
            collectVoicelines(_eName, resolveIntroActions(gameState.enemy, gameState.player));
        }
        if (gameState._doppelPending) {
            await Promise.all(["doppel.png", "tarotDOPPEL.png", "tarot4.png"].map(src => new Promise(resolve => { const img = new Image(); img.onload = img.onerror = () => resolve(); img.src = src; })));
        }

        
        await new Promise(r => setTimeout(r, 120));
        await preloadBattleAudio(needed);
        if (gameState.gameMode === 'complex') complexBattleArt = await preloadComplexBattleArt();

        if (wOverlay) wOverlay.style.display = 'none';
    } catch (e) {
        try { const o = document.getElementById('waiting-overlay'); if (o) o.style.display = 'none'; } catch (ee) {}
        console.error('Battle audio preload failed — starting battle anyway.', e);
    }

    if (gameState._doppelPending) {
        try { await showDoppelTarotPicker(); } catch (e) { console.error("Doppel card selection failed", e); }
    } else if (gameState.gameMode === 'complex') {
        try {
            if (!complexBattleArt) complexBattleArt = await preloadComplexBattleArt();
            if (complexBattleArt) await showComplexTarotPicker(complexBattleArt);
        } catch (e) { console.error('Complex tarot selection failed; starting normally.', e); }
    }
    if (gameState._loversSecretEnemyKey) {
        randomEnemyKey = gameState._loversSecretEnemyKey;
        isHouseArrestBattle = (playerCharacterKey === 'kite' && randomEnemyKey === 'mona') ||
                              (playerCharacterKey === 'mona' && randomEnemyKey === 'kite');
        gameState.isHouseArrestBattle = isHouseArrestBattle;
    }

    const battleScreenElement = document.getElementById('battle-screen');
    if (battleScreenElement) {
        battleScreenElement.classList.toggle('boom-route-helper-battle', boomRouteBattle && !boomMonologueHeard);
        battleScreenElement.classList.toggle('boom-route-unknown-battle', boomRouteBattle && boomMonologueHeard);
    }
    if (boomRouteBattle && boomMonologueHeard) {
        gameState.enemy = createBoomRouteUnknown();
        gameState._currentEnemyKey = 'unknown';
        gameState.enemyHealth = 1000;
        gameState._boomConfrontationActive = true;
        gameState.abilityCooldowns.enemy = Array(gameState.enemy.abilities.length).fill(0);
        gameState.turn = 'player';
    } else if (boomRouteBattle) {
        gameState.turn = 'boom-dialogue';
    }
    updateBattleUI();
    showScreen('battle');
    
    
    gameState._lastBattleRewardGiven = false;
    
    gameState._battleResolved = false;
    
    
    playBattleMusic(charLevel, isHouseArrestBattle);

    if (boomRouteBattle && !boomMonologueHeard && typeof window.playBoomRouteIntro === 'function') {
        try { await window.playBoomRouteIntro(gameState.enemy); } catch (e) { console.error('Boom route intro failed:', e); }
    }

    if (boomRouteBattle && !boomMonologueHeard) {
        const blackout = document.createElement('div');
        blackout.setAttribute('aria-hidden', 'true');
        blackout.style.cssText = 'position:fixed;inset:0;background:#000;z-index:2147483600;pointer-events:all;';
        document.body.appendChild(blackout);
        await new Promise(resolve => setTimeout(resolve, 1000));
        gameState.enemy = createBoomRouteUnknown();
        gameState._currentEnemyKey = 'unknown';
        gameState.enemyHealth = 1000;
        gameState._boomConfrontationActive = true;
        gameState.abilityCooldowns.enemy = Array(gameState.enemy.abilities.length).fill(0);
        gameState.turn = 'player';
        if (battleScreenElement) {
            battleScreenElement.classList.remove('boom-route-helper-battle');
            battleScreenElement.classList.add('boom-route-unknown-battle');
        }
        updateBattleUI();
        try {
            if (gameState.currentBattleMusic) gameState.currentBattleMusic.pause();
        } catch (e) {}
        const bossMusic = new Audio('The Fire Rises Again.mp3');
        bossMusic.loop = true;
        bossMusic.volume = 0.3;
        gameState.currentBattleMusic = bossMusic;
        bossMusic.play().catch(error => console.log('Audio autoplay prevented:', error));
        blackout.remove();
    }

    
    try {
        
        const pName = (gameState.player && gameState.player.name) ? gameState.player.name : '';
        const eName = (gameState.enemy && gameState.enemy.name) ? gameState.enemy.name : '';

        
        try {
            
            const introFlavor = getPlayerBattleFlavor(pName, eName, 'intro');
            if (pName === 'Venomae') {
                const action = eName === 'Wachi' ? 'intro_wachi' : (['Caldera', 'Feathers'].includes(eName) ? 'intro_bird' : 'intro');
                playVoiceline('venomae', action);
            } else if (introFlavor) {
                const introAction = (pName === 'Thalia' && eName === 'Kite')
                    ? 'intro_kite'
                    : ((resolveIntroActions(gameState.player, gameState.enemy) || ['intro'])[0] || 'intro');
                playVoiceline(pName.toLowerCase().replace(/\s+/g, ''), introAction);
            } else if (pName === 'Detonator') {
                playVoiceline('detonator', resolveIntroActions(gameState.player, gameState.enemy)[0]);
            } else if (pName === 'Seven') {
                const action = eName === 'Zero' ? 'intro_zero' : eName === 'Thirteen' ? 'intro_thirteen' : eName === 'Five' ? 'intro_five' : eName === 'Awareness' ? 'intro_awareness' : 'intro';
                playVoiceline('seven', action);
            } else if (pName === 'Thalia' && eName === 'Kite') {
                playVoiceline('thalia', 'intro_kite', "Thalia: We meet again, old buddy!");
            } else if (pName === 'Finn') {
                playVoiceline('finn', resolveIntroActions(gameState.player, gameState.enemy)[0]);
            } else if (pName === 'Martial Artist') {
                if (eName === 'Awareness') {
                    playVoiceline('martial-artist', 'intro_awareness', "Martial Artist: Why, hello, Moonie~!");
                } else if (eName === 'The Knight') {
                    playVoiceline('martial-artist', 'intro_knight', "Martial Artist: Oh, what's a better fight than between the two who indirectly caused this whole thing?");
                } else if (eName === 'Twylight') {
                    playVoiceline('martial-artist', 'intro_twylight', "Martial Artist: Hm. S'almost like I'm confronting myself.");
                } else if (eName === 'Thalia') {
                    playVoiceline('martial-artist', 'intro_thalia', "Martial Artist: Wow, I really screwed up on you, didn't I?");
                } else if (eName === 'Stella') {
                    playVoiceline('martial-artist', 'intro_stella', "Martial Artist: You're STILL going after Sunny, eh?");
                } else if (eName === 'Quinn') {
                    playVoiceline('martial-artist', 'intro_quinn', "Martial Artist: Oh, it's you. Eugh.");
                } else if (eName === 'Tao') {
                    playVoiceline('martial-artist', 'intro_tao', "Martial Artist: Talk about instability, eh?");
                } else if (eName === 'Finn') {
                    playVoiceline('martial-artist', 'intro_finn', 'Martial Artist: I was hoping that I’d see you again!');
                } else if (eName === 'Wachi') {
                    playVoiceline('martial-artist', 'intro_wachi', "Martial Artist: It's the cat! *shuffle*");
                } else {
                    playVoiceline('martial-artist', 'intro', "Martial Artist: Oh, this will be fun!");
                }
            } else if (pName === 'Awareness') {
                if (eName === 'Wachi') {
                    playVoiceline('awareness', 'intro_wachi', "It's the cat...");
                } else {
                    playVoiceline('awareness', 'intro', "Right. We're in a battle.");
                }
            } else if (pName === 'The Roden') {
                if (eName === 'Alex') {
                    playVoiceline('roden', 'intro_alex', "The Roden: *laughter*");
                } else if (eName === 'Reject') {
                    playVoiceline('roden', 'intro_reject', "The Roden: I'm going to have so much fun... TEARING YOU APART!");
                } else {
                    playVoiceline('roden', 'intro', "The Roden: Do you want to play with me?");
                }
            } else if (pName === 'Subject 192' || pName === 'Subject192' || pName === 'Subject192') {
                
                if (eName === 'Awareness') {
                    playVoiceline('subject192', 'intro_awareness', "Subject 192: *competitive noises*");
                } else if (eName === 'Cyrus') {
                    playVoiceline('subject192', 'intro_cyrus', "Subject 192: *happy noises*");
                } else if (eName === 'Fossil') {
                    playVoiceline('subject192', 'intro_fossil', "Subject 192: *wedding noises*");
                } else if (eName === 'Tao') {
                    playVoiceline('subject192', 'intro_tao', "Subject 192: *battle noises*");
                } else if (eName === 'Broken' || eName === 'Broken') {
                    playVoiceline('subject192', 'intro_broken', "Subject 192: *intimidated noises*");
                } else {
                    playVoiceline('subject192', 'intro', "Subject 192: *battle noises*");
                }
            } else if (pName === 'Maturity' && eName === 'Daphne') {
                playVoiceline('maturity', 'intro_daphne', "Maturity: chat am i cooked");
            } else if (pName === 'Reject') {
                if (eName === 'Alex') {
                    playVoiceline('reject', 'intro_alex', "Reject: Oh, hi Alex.");
                } else if (eName === 'The Roden') {
                    playVoiceline('reject', 'intro_roden', "Reject: *laughter*");
                } else {
                    playVoiceline('reject', 'intro', "Reject: Time to die.");
                }
            } else if (pName === 'Mona') {
                if (eName === 'Kite') {
                    playVoiceline('mona', 'intro_kite', "Mona: Mmm... didn't know you were still here.");
                } else if (eName === 'Wachi') {
                    playVoiceline('mona', 'intro_wachi', "Mona: ...It's the cat.");
                } else {
                    playVoiceline('mona', 'intro', "Mona: Oh, hello.");
                }
            } else if (pName === 'Bai' && (eName === 'Subject 192' || eName === 'Subject192')) {
                playVoiceline('bai', 'intro_subject192');
            } else if (pName === 'Pete' && eName === 'Wachi') {
                playVoiceline('pete', 'intro_wachi');
            } else if (pName === 'Harold') {
                playVoiceline('harold', eName === 'Xander' ? 'intro_xander' : 'intro');
            } else if (pName === 'Michael' && eName === 'UPRISER') {
                playVoiceline('michael', 'intro_upriser', "Michael: *garbling noises*");
            } else if (pName === 'Navia') {
                if (eName === 'Ginger') {
                    playVoiceline('navia', 'intro_ginger');
                } else if (eName === 'Oliver') {
                    playVoiceline('navia', 'intro_oliver');
                } else {
                    playVoiceline('navia', 'intro');
                }
            } else {
                playVoiceline((gameState.player && gameState.player.name) ? gameState.player.name.toLowerCase() : '', 'intro');
            }
        } catch (e) {}

        
        try {
            
            if (eName === 'Venomae') {
                const action = pName === 'Wachi' ? 'intro_wachi' : (['Caldera', 'Feathers'].includes(pName) ? 'intro_bird' : 'intro');
                playVoiceline('venomae', action);
            } else if (eName === 'Detonator') {
                playVoiceline('detonator', resolveIntroActions(gameState.enemy, gameState.player)[0]);
            } else if (eName === 'Seven') {
                const action = pName === 'Zero' ? 'intro_zero' : pName === 'Thirteen' ? 'intro_thirteen' : pName === 'Five' ? 'intro_five' : pName === 'Awareness' ? 'intro_awareness' : 'intro';
                playVoiceline('seven', action);
            } else if (eName === 'Thalia' && pName === 'Kite') {
                playVoiceline('thalia', 'intro_kite', "Thalia: We meet again, old buddy!");
            } else if (eName === 'Finn') {
                playVoiceline('finn', resolveIntroActions(gameState.enemy, gameState.player)[0]);
            } else if (eName === 'Martial Artist') {
                if (pName === 'Awareness') {
                    playVoiceline('martial-artist', 'intro_awareness', "Martial Artist: Why, hello, Moonie~!");
                } else if (pName === 'The Knight') {
                    playVoiceline('martial-artist', 'intro_knight', "Martial Artist: Oh, what's a better fight than between the two who indirectly caused this whole thing?");
                } else if (pName === 'Twylight') {
                    playVoiceline('martial-artist', 'intro_twylight', "Martial Artist: Hm. S'almost like I'm confronting myself.");
                } else if (pName === 'Thalia') {
                    playVoiceline('martial-artist', 'intro_thalia', "Martial Artist: Wow, I really screwed up on you, didn't I?");
                } else if (pName === 'Stella') {
                    playVoiceline('martial-artist', 'intro_stella', "Martial Artist: You're STILL going after Sunny, eh?");
                } else if (pName === 'Quinn') {
                    playVoiceline('martial-artist', 'intro_quinn', "Martial Artist: Oh, it's you. Eugh.");
                } else if (pName === 'Tao') {
                    playVoiceline('martial-artist', 'intro_tao', "Martial Artist: Talk about instability, eh?");
                } else if (pName === 'Finn') {
                    playVoiceline('martial-artist', 'intro_finn', 'Martial Artist: I was hoping that I’d see you again!');
                } else if (pName === 'Wachi') {
                    playVoiceline('martial-artist', 'intro_wachi', "Martial Artist: It's the cat! *shuffle*");
                } else {
                    playVoiceline('martial-artist', 'intro', "Martial Artist: Oh, this will be fun!");
                }
            } else if (eName === 'Awareness') {
                if (pName === 'Wachi') {
                    playVoiceline('awareness', 'intro_wachi', "It's the cat...");
                } else {
                    playVoiceline('awareness', 'intro', "Right. We're in a battle.");
                }
            } else if (eName === 'The Roden') {
                if (pName === 'Alex') {
                    playVoiceline('roden', 'intro_alex', "The Roden: *laughter*");
                } else if (pName === 'Reject') {
                    playVoiceline('roden', 'intro_reject', "The Roden: I'm going to have so much fun... TEARING YOU APART!");
                } else {
                    playVoiceline('roden', 'intro', "The Roden: Do you want to play with me?");
                }
            } else if (eName === 'Subject 192' || eName === 'Subject192' || eName === 'Subject192') {
                
                if (pName === 'Awareness') {
                    playVoiceline('subject192', 'intro_awareness', "Subject 192: *competitive noises*");
                } else if (pName === 'Cyrus') {
                    playVoiceline('subject192', 'intro_cyrus', "Subject 192: *happy noises*");
                } else if (pName === 'Fossil') {
                    playVoiceline('subject192', 'intro_fossil', "Subject 192: *wedding noises*");
                } else if (pName === 'Tao') {
                    playVoiceline('subject192', 'intro_tao', "Subject 192: *battle noises*");
                } else if (pName === 'Broken' || pName === 'Broken') {
                    playVoiceline('subject192', 'intro_broken', "Subject 192: *intimidated noises*");
                } else {
                    playVoiceline('subject192', 'intro', "Subject 192: *battle noises*");
                }
            } else if (eName === 'Maturity' && pName === 'Daphne') {
                playVoiceline('maturity', 'intro_daphne', "Maturity: chat am i cooked");
            } else if (eName === 'Reject') {
                if (pName === 'Alex') {
                    playVoiceline('reject', 'intro_alex', "Reject: Oh, hi Alex.");
                } else if (pName === 'The Roden') {
                    playVoiceline('reject', 'intro_roden', "Reject: *laughter*");
                } else {
                    playVoiceline('reject', 'intro', "Reject: Time to die.");
                }
            } else if (eName === 'Harold') {
                if (pName === 'Xander') {
                    playVoiceline('harold', 'intro_xander');
                } else {
                    playVoiceline('harold', 'intro');
                }
            } else if (eName === 'Mona') {
                if (pName === 'Kite') {
                    playVoiceline('mona', 'intro_kite', "Mona: Mmm... didn't know you were still here.");
                } else if (pName === 'Wachi') {
                    playVoiceline('mona', 'intro_wachi', "Mona: ...It's the cat.");
                } else {
                    playVoiceline('mona', 'intro', "Mona: Oh, hello.");
                }
            } else if (eName === 'Bai' && (pName === 'Subject 192' || pName === 'Subject192')) {
                playVoiceline('bai', 'intro_subject192');
            } else if (eName === 'Pete' && pName === 'Wachi') {
                playVoiceline('pete', 'intro_wachi');
            } else if (eName === 'Navia') {
                if (pName === 'Ginger') {
                    playVoiceline('navia', 'intro_ginger');
                } else if (pName === 'Oliver') {
                    playVoiceline('navia', 'intro_oliver');
                } else {
                    playVoiceline('navia', 'intro');
                }
            } else {
                
                playVoiceline(randomEnemyKey || ((gameState.enemy && gameState.enemy.name) ? gameState.enemy.name.toLowerCase() : ''), 'intro');
            }
        } catch (e) {}
    } catch (e) { console.error('Voiceline intro failed', e); }
    
    
    const _stainlessConfirmed = (function(){
        try {
            if (window.gameState && window.gameState.stainlessConfirmed) return true;
        } catch (e) {}
        try {
            return localStorage.getItem('stainlessConfirmed') === 'true';
        } catch (e) { return false; }
    })();

    
    
    if (gameState.player && gameState.enemy &&
        gameState.player.name === 'The Knight' && gameState.enemy.name === 'Wachi' && _stainlessConfirmed) {
        
        addPersistentBattleLog('Something is different...');
        
        gameState.stainlessBattle = true;
        
        gameState.lunaInfected = false;
        gameState.lunaInfectedTarget = null;

        
        try {
            gameState.effects = gameState.effects || { player: [], enemy: [] };
            
            
            if (!gameState.effects.enemy) gameState.effects.enemy = [];
            if (!gameState.effects.enemy.includes('ENHANCED')) {
                gameState.effects.enemy.push('ENHANCED');
            }
        } catch (e) {
            console.error('Failed to attach ENHANCED effect for stainless battle', e);
        }
    } else {
        
        gameState.stainlessBattle = false;

        
        try {
            if (gameState.effects && Array.isArray(gameState.effects.enemy)) {
                const idx = gameState.effects.enemy.indexOf('ENHANCED');
                if (idx !== -1) gameState.effects.enemy.splice(idx, 1);
            }
        } catch (e) {  }

        const introFlavor = getPlayerBattleFlavor(gameState.player.name, gameState.enemy.name, 'intro');
        if (introFlavor) addFlavorBattleLog(introFlavor.text, introFlavor.tone);
        else addToBattleLog(`Battle begins! ${gameState.player.name} vs ${gameState.enemy.name}`);
    }

    
    if (typeof setupZeroPassive === 'function') setupZeroPassive();



    

}

function playBattleMusic(level, isHouseArrestBattle = false) {
    
    if (gameState.currentBattleMusic) {
        gameState.currentBattleMusic.pause();
        gameState.currentBattleMusic = null;
    }
    
    
    const audio = new Audio();
    audio.loop = true;
    audio.volume = 0.3;
    audio.preservePitch = false; 

    
    if (gameState._doppelBattle || gameState.player?.name === 'Doppel' || gameState.enemy?.name === 'Doppel') {
        audio.src = gameState._doppelPhase === 2 ? 'THE KING IN YELLOW.mp3' : "The Party's Only Getting Started.mp3";
        audio.play().catch(error => console.log('Audio autoplay prevented:', error));
        gameState.currentBattleMusic = audio;
        return;
    }

    if (boomRouteIsActive()) {
        audio.src = boomRouteMonologueWasHeard() ? 'The Fire Rises Again.mp3' : 'mus_confrontation.mp3';
        audio.play().catch(error => console.log('Audio autoplay prevented:', error));
        gameState.currentBattleMusic = audio;
        return;
    }

    if ((gameState.player?.name === 'Venomae' && gameState.enemy?.name === 'Caldera') || (gameState.player?.name === 'Caldera' && gameState.enemy?.name === 'Venomae')) {
        audio.src = 'Wing And a Snare.mp3';
        audio.play().catch(error => console.log('Audio autoplay prevented:', error));
        gameState.currentBattleMusic = audio;
        return;
    }
    if (gameState.player?.name === 'Carter' || gameState.enemy?.name === 'Carter') {
        audio.src = 'Our Dream.mp3';
        audio.play().catch(error => console.log('Audio autoplay prevented:', error));
        gameState.currentBattleMusic = audio;
        return;
    }

    
    try {
        if (gameState.lunaInfected) {
            audio.src = 'Anticipation (Luna Mix).mp3';
            audio.play().catch(error => { console.log('Audio autoplay prevented:', error); });
            gameState.currentBattleMusic = audio;
            return;
        }
    } catch (e) {
        console.error('Luna challenge check failed', e);
        
    }
    
    
    const specialTheme = getSpecialBattleTheme(gameState.player.name, gameState.enemy.name);
    
    
    if (isHouseArrestBattle) {
        audio.src = 'House%20Arrest.mp3';
    } else if (specialTheme) {
        audio.src = specialTheme;
    } else {
        
        const pIsHP = gameState.player && gameState.player.higherPlane;
        const eIsHP = gameState.enemy && gameState.enemy.higherPlane;
        if (pIsHP || eIsHP) {
            audio.src = 'Anticipation%20(High).mp3';
        } else if (gameState.player.name === "Reflection" || gameState.enemy.name === "Reflection") {
            audio.src = 'A%20Reflection%20Of%20Mistakes.mp3';
        } else if (gameState.player.name === "Awareness" || gameState.enemy.name === "Awareness") {
            audio.src = 'Moonshine.mp3';
        } else if (level >= 25) {
            audio.src = 'Anticipation%20(High).mp3';
        } else {
            audio.src = 'Anticipation%20(4).mp3';
        }
    }

    
    const rodenInBattle = gameState.player?.name === 'The Roden' || gameState.enemy?.name === 'The Roden';
    const srcIsAnticipation =
        audio.src === 'Anticipation%20(4).mp3' || audio.src === 'Anticipation (4).mp3' ||
        audio.src === 'Anticipation%20(High).mp3' || audio.src === 'Anticipation (High).mp3';
    if (rodenInBattle && srcIsAnticipation && Math.random() < 0.001) {
        audio.src = 'The Best Song.mp3';
    }
    
    
    audio.play().catch(error => {
        console.log('Audio autoplay prevented:', error);
    });
    
    const pIsTwylight = gameState.player?.name === 'Twylight';
    const eIsTwylight = gameState.enemy?.name === 'Twylight';
    const pIsSplit = gameState.player?.name === 'Split';
    const eIsSplit = gameState.enemy?.name === 'Split';
    if ((pIsTwylight && eIsSplit) || (pIsSplit && eIsTwylight)) {
        audio.playbackRate = 0.6;
        audio.preservePitch = false;
    }
    
    gameState.currentBattleMusic = audio;
}

const VENOMAE_MOON_FIGHTERS = new Set(['Awareness', 'Martial Artist', 'Twylight', 'Thalia', 'Carter']);
function isMoonElementalFighter(fighter, side) {
    if (!fighter) return false;
    if (VENOMAE_MOON_FIGHTERS.has(fighter.name)) return true;
    return !!(gameState.lunaInfected && gameState.lunaInfectedTarget === side);
}
function venomaeDamageReduction(damage, attackerSide, targetSide) {
    if (!(damage > 0)) return damage;
    const target = targetSide === 'player' ? gameState.player : gameState.enemy;
    const attacker = attackerSide === 'player' ? gameState.player : gameState.enemy;
    if (target?.name !== 'Venomae' || !isMoonElementalFighter(attacker, attackerSide)) return damage;
    const reduced = Math.max(1, Math.floor(damage * 0.75));
    addToBattleLog("One Hell Of A Ride reduces damage to Venomae!");
    return reduced;
}

function getAbilityPoisonTotal(actorName, ability) {
    if (actorName === 'Venomae' && ability?.name === 'Venomous Bite') return 12;
    if (actorName === 'UPRISER' && ability?.name === 'Infectious Shamble') return 30;
    if (actorName === 'Michael' && ability?.name === 'Auditory Lure') {
        return Math.max(1, Math.floor(Math.abs(ability.damage) / 2));
    }
    return 0;
}

function getAbilitySublabel(actorSide, ability, abilityIndex, actorObj, opponentObj) {
    
    const isPlayer = actorSide === 'player';
    const actor = actorObj || (isPlayer ? gameState.player : gameState.enemy);
    const opponent = opponentObj || (isPlayer ? gameState.enemy : gameState.player);
    const actorName = actor?.name || '';
    const opponentName = opponent?.name || '';
    
    if (!actor || !ability) return '';
    const starWeakness = isPlayer && gameState.tarotStarActive;
    const starSuffix = starWeakness ? ' | THE STAR: -35%' : '';
    const exhaustedWeakness = isExhausted(actorSide);
    if (ability.tarotLifesteal) return `LIFESTEAL (${starWeakness ? 33 : 50} HP) | SLOW${starSuffix}`;
    if ((actorName === 'Fyre' || actorName === 'Ira') && ability.name === 'Lifesteal') return `LIFESTEAL (${starWeakness ? 20 : 30} HP)${starSuffix}`;
    if (ability.name === 'Shield') return `SP / 1 TURN${starSuffix}`;
    if (actorName === 'Ginger' && ability.name === 'Target Lock') return `${starWeakness ? '3-20%' : '5-30%'} MAX HP${starSuffix}`;
    if (actorName === 'Caldera' && ability.name === 'Swan Dive') return `${starWeakness ? '3-20' : '5-30'} DMG | QTE${starSuffix}`;
    if (actorName === 'Split' && ability.name === 'Lunge') return 'UP TO 125 DMG | QTE';
    
    const rawDamage = ability.damage;
    const isHeal = rawDamage < 0;
    let effectiveVal = rawDamage;
    let label = '';
    let effects = [];
    
    
    if (!isHeal) {
        
        if ((actorName === 'Reflection' || actorName === 'Kyle') && ability.name === 'Final Performance') {
            const hp = isPlayer ? gameState.playerHealth : gameState.enemyHealth;
            effectiveVal = hp <= 30 ? 90 : 15;
        }
        
        else if (actorName === 'Seven') {
            if (ability.name === 'Lucky Strike') effectiveVal = '??'; 
            else if (ability.name === 'Dice Roll') effectiveVal = '5-25';
            else if (ability.name === 'Jackpot') effectiveVal = '??'; 
        }
        
        else if (actorName === 'Dragon' && opponentName === 'Sally') {
            if (typeof effectiveVal === 'number') effectiveVal = Math.floor(effectiveVal * 0.7);
        }
        
        else if (actorName === 'Navia' && abilityIndex === 0 && isNaviaSpecialBattle()) {
            const oppMax = (opponent && typeof opponent.health === 'number') ? opponent.health : 0;
            if (typeof effectiveVal === 'number') effectiveVal = Math.floor(oppMax * 0.25);
        }
        
        if (gameState.stainlessBattle && actorName === 'The Knight') {
            if (typeof effectiveVal === 'number') effectiveVal = Math.round(effectiveVal * 0.8);
        }
        
        if (gameState.undetectables?.[actorSide]?.active && typeof effectiveVal === 'number' && effectiveVal > 0) {
            effectiveVal = Math.floor(effectiveVal * 0.4);
        }
        const curse = isPlayer ? gameState.curses?.enemy : gameState.curses?.player;
        if (curse?.active && curse.hadHeals === false) {
            if (typeof effectiveVal === 'number') effectiveVal = Math.ceil(effectiveVal * 1.10);
        }

        
        
        
        if (isPlayer && gameState.tarotHermitActive) {
            const hermitMultiplier = getHermitDamageMultiplier();
            if (typeof effectiveVal === 'number' && effectiveVal > 0) {
                effectiveVal = Math.max(1, Math.floor(effectiveVal * hermitMultiplier));
            } else if (typeof effectiveVal === 'string' && /^\d+-\d+$/.test(effectiveVal)) {
                const [minDamage, maxDamage] = effectiveVal.split('-').map(Number);
                effectiveVal = `${Math.max(1, Math.floor(minDamage * hermitMultiplier))}-${Math.max(1, Math.floor(maxDamage * hermitMultiplier))}`;
            }
        }

        if (isPlayer && gameState.tarotStrengthActive) {
            const enemyMaxHealth = Math.max(1, Number(opponent?.health) || 100);
            if (typeof effectiveVal === 'number' && effectiveVal > 0) {
                effectiveVal = Math.max(1, Math.floor(enemyMaxHealth * effectiveVal / 100));
            } else if (typeof effectiveVal === 'string' && /^\d+-\d+$/.test(effectiveVal)) {
                const [minDamage, maxDamage] = effectiveVal.split('-').map(Number);
                effectiveVal = `${Math.max(1, Math.floor(enemyMaxHealth * minDamage / 100))}-${Math.max(1, Math.floor(enemyMaxHealth * maxDamage / 100))}`;
            }
        }
        if (starWeakness && typeof effectiveVal === 'number') effectiveVal = Math.round(effectiveVal * 0.65);
        else if (starWeakness && typeof effectiveVal === 'string' && /^\d+-\d+$/.test(effectiveVal)) {
            const [min, max] = effectiveVal.split('-').map(Number);
            effectiveVal = `${Math.round(min * 0.65)}-${Math.round(max * 0.65)}`;
        }
        if (exhaustedWeakness && typeof effectiveVal === 'number' && effectiveVal > 0) {
            effectiveVal = Math.ceil(effectiveVal * 0.7);
        } else if (exhaustedWeakness && typeof effectiveVal === 'string' && /^\d+-\d+$/.test(effectiveVal)) {
            const [min, max] = effectiveVal.split('-').map(Number);
            effectiveVal = `${Math.ceil(min * 0.7)}-${Math.ceil(max * 0.7)}`;
        }
        if (typeof effectiveVal === 'number') {
            label = `${effectiveVal} DMG`;
        } else {
            label = `${effectiveVal} DMG`;
        }
        
        
        const firstAbility = actor.abilities?.[0];
        const firstDmg = firstAbility?.damage || 0;
        const excludedFromBleed = ['Awareness', 'Martial Artist', 'Seven'];
        const isExcluded = excludedFromBleed.includes(actorName);
        const poisonTotal = getAbilityPoisonTotal(actorName, ability);
        
        if (poisonTotal > 0) {
            effects.push('+ Poison');
        } else if (!ability.noBleed && !isExcluded && typeof rawDamage === 'number' && rawDamage >= 0 && rawDamage < firstDmg) {
            effects.push('+ Bleed');
        }
        
        
        if ((actorName === 'Judgement' || actorName === 'Navia') && ability.name === 'Bone Barrage') {
            const pacifists = ['Penelope', 'Feathers', 'Lavender', 'Goldie', 'Caldera', 'Emery', 'Finn', 'Subject 192', 'Zed', 'Evergreen', 'Kitten', 'Navia'];
            const isPacifistTarget = pacifists.includes(opponentName);
            if (!isPacifistTarget) {
                if (actorName === 'Navia' && isNaviaSpecialBattle()) {
                    label = `20 DMG + Karma`;
                } else {
                    label = `Applies Karma`;
                }
                effects = effects.filter(e => e !== '+ Bleed');
            }
        }
        
    } else {
        
        let healAmount = -rawDamage;
        
        const actorKey = Object.keys(characters).find(k => characters[k] === actor) ||
                         Object.keys(additionalCharacters).find(k => additionalCharacters[k] === actor);
        let multiplier = computeHealingMultiplier(actor, opponent, actorKey);
        if (actorName === 'Navia' && isNaviaSpecialBattle()) {
            multiplier = 3;
        }
        healAmount = Math.round(healAmount * multiplier);
        
        
        if ((!isPlayer && gameState.lunaInfected && gameState.lunaInfectedTarget === 'enemy') ||
            (isPlayer && gameState.lunaInfected && gameState.lunaInfectedTarget === 'player')) {
            healAmount = Math.round(healAmount * 0.9);
        }
        
        if (starWeakness) healAmount = Math.round(healAmount * 0.65);
        label = `${healAmount} HEAL`;
        
        
        if (healAmount < 16) {
            effects.push('+ Regen');
        }
        
        
        if (healAmount > 30) {
            effects.push('+ Vulnerable');
        }

        
        if (actorName === 'Navia' && isNaviaSpecialBattle()) {
            effects.push('+ Enemy Heals 10');
        }
    }
    
    
    if (actorName === 'Tao' && ability.name === 'Duality Wave') {
        effects.push('+ Cursed');
    }
    
    
    if (actorName === 'Subject 192' && ability.name === 'Cannibalism') {
        effects.push('- Max HP');
    }
    
    
    if (actorName === 'Thirteen' && ability.name === 'Luck Drain' && !ability.tarotJustice) {
        effects.push('- Max HP');
    }
    if (!isHeal && ability.tarotChariot) effects.push('+ Burning');
    if (!isHeal && ability.tarotJustice) effects.push('+ KARMA');
    
    if (gameState.undetectables?.[actorSide]?.active) {
        if (isHeal) {
            label = 'CANNOT HEAL';
            effects = [];
        } else if (typeof rawDamage === 'number' && rawDamage > 0) {
            effects.push('-60% DAMAGE');
        }
    }
    let result = label;
    if (effects.length > 0) {
        result += ` | ${effects.join(', ')}`;
    }
    if (starWeakness) result += starSuffix;
    if (exhaustedWeakness) result += ' | EXHAUSTED: -30%';
    
    return result;
}

function startSplitHallucination() {
    stopSplitHallucination();
    const battle = document.getElementById('battle-screen');
    if (!battle) return;

    const overlay = document.createElement('div');
    overlay.className = 'split-hallucination';
    overlay.id = 'split-hallucination';

    const count = 10;
    for (let i = 0; i < count; i++) {
        const s = document.createElement('span');
        s.className = 'hallucination-text';
        s.style.left = (2 + Math.random() * 80) + '%';
        s.style.top = (6 + Math.random() * 82) + '%';
        s.style.animationDelay = (Math.random() * 3).toFixed(2) + 's';
        s.style.fontSize = (13 + Math.random() * 17) + 'px';
        s.textContent = '…';
        overlay.appendChild(s);
    }
    battle.appendChild(overlay);
    gameState.__hallucinationOverlay = overlay;

    gameState.__hallucinationInterval = setInterval(() => {
        const spans = overlay ? overlay.querySelectorAll('.hallucination-text') : [];
        if (!spans.length) return;
        const lowHp = gameState.enemyHealth < (gameState.enemy.health / 2);
        const phrases = lowHp
            ? HALLUCINATION_PHRASES.concat(HALLUCINATION_PHRASES_LOW)
            : HALLUCINATION_PHRASES;
        spans.forEach(s => {
            s.textContent = phrases[Math.floor(Math.random() * phrases.length)];
            s.style.left = (2 + Math.random() * 80) + '%';
            s.style.top = (6 + Math.random() * 82) + '%';
            s.style.fontSize = (12 + Math.random() * 20) + 'px';
        });
    }, 750);
}

function stopSplitHallucination() {
    if (gameState.__hallucinationInterval) {
        clearInterval(gameState.__hallucinationInterval);
        gameState.__hallucinationInterval = null;
    }
    const ov = document.getElementById('split-hallucination');
    if (ov) ov.remove();
    gameState.__hallucinationOverlay = null;
}

const HALLUCINATION_PHRASES = [
    "Isn't she lovely?",
    "It's you, Split!",
    "PRAY TO NIGHTLIGHT",
    "Why are you so scared of yourself?",
    "She's watching you.",
    "Every face you love is hers.",
    "YOU CAN'T RUN FROM YOURSELF",
    "Do you even know who YOU are?",
    "The mirror remembers.",
    "Where does she end and you begin?",
    "Bite her. Bite yourself. Same thing.",
    "She was always going to win."
];

const HALLUCINATION_PHRASES_LOW = [
    "Don't hurt yourself!",
    "Is there something on her face?",
    "Stop hitting the mirror!",
    "She's already inside you.",
    "Don't you DARE win against yourself.",
    "Her wounds are YOUR wounds.",
    "You're breaking both of you.",
    "Give up. She forgives you.",
    "It only hurts because it's you."
];

function getHackedAbilityIndexes(side) {
    if (side === 'player' && gameState.tarotFoolEffect === 'Hacked' && gameState.playerHealth < 50) return [];
    if (!gameState.hacked || !gameState.hacked[side]) return [];
    const abilities = (side === 'player' ? gameState.player : gameState.enemy)?.abilities || [];
    let strongestAttack = -Infinity;
    let strongestAttackIndex = -1;
    let strongestHeal = 0;
    let strongestHealIndex = -1;
    abilities.forEach((ability, index) => {
        if (!ability || typeof ability.damage !== 'number') return;
        if (ability.damage > 0 && ability.damage > strongestAttack) { strongestAttack = ability.damage; strongestAttackIndex = index; }
        if (ability.damage < 0 && -ability.damage > strongestHeal) { strongestHeal = -ability.damage; strongestHealIndex = index; }
    });
    const blocked = strongestAttackIndex >= 0 ? [strongestAttackIndex] : [];
    if (strongestHeal >= 15 && strongestHealIndex >= 0) blocked.push(strongestHealIndex);
    return blocked;
}

function updateBattleUI() {
    const rememberAction = document.getElementById('remember-action');
    if (rememberAction) {
        let rememberUses = 0;
        try { rememberUses = Number.parseInt(localStorage.getItem('finnRememberUses') || '0', 10) || 0; } catch (e) {}
        const showRemember = isFinnRememberMatch() && rememberUses < 4;
        rememberAction.hidden = !showRemember;
        rememberAction.disabled = !showRemember || gameState.turn !== 'player' || !!gameState._rememberActive;
    }
    const playerFreeze = gameState.freezings?.player;
    const cooldowns = gameState.abilityCooldowns?.player || [];
    document.querySelectorAll('.ability-btn').forEach((button, index) => {
        button.classList.toggle('frozen-cooldown', !!(playerFreeze?.active && playerFreeze.locked.includes(index) && cooldowns[index] > 0));
    });
    
    const playerSprite = document.getElementById('player-sprite');
    const enemySprite = document.getElementById('enemy-sprite');

    
    
    let desiredPlayerSprite = gameState.player.sprite;
    let desiredEnemySprite = gameState.enemy.sprite;



    
    if (gameState.forceWoundedSprites) {
        desiredPlayerSprite = gameState.player.woundedSprite || gameState.player.sprite;
        desiredEnemySprite = gameState.enemy.woundedSprite || gameState.enemy.sprite;
    } else if (gameState.primeKeepNormal && gameState.primeBlitzHouseLike) {
        
        desiredPlayerSprite = (gameState.player && gameState.player.name === 'Prime') ?
            gameState.player.sprite :
            (gameState.playerHealth > 50 ? gameState.player.sprite : (gameState.player.woundedSprite || gameState.player.sprite));

        desiredEnemySprite = (gameState.enemy && gameState.enemy.name === 'Prime') ?
            gameState.enemy.sprite :
            (gameState.enemyHealth > 50 ? gameState.enemy.sprite : (gameState.enemy.woundedSprite || gameState.enemy.sprite));
    } else if (gameState.primeKeepNormal) {
        const _playerMaxForSprite = (gameState.playerBattleMax || (gameState.player && gameState.player.health)) || 100;
        desiredPlayerSprite = (gameState.player && gameState.player.name === 'Prime') ?
            gameState.player.sprite :
            ((gameState.playerHealth < (_playerMaxForSprite / 2)) ? (gameState.player.woundedSprite || gameState.player.sprite) : gameState.player.sprite);

        const _enemyMaxForSprite = (gameState.enemy && gameState.enemy.health) || 100;
        desiredEnemySprite = (gameState.enemy && gameState.enemy.name === 'Prime') ?
            gameState.enemy.sprite :
            ((gameState.enemyHealth < (_enemyMaxForSprite / 2)) ? (gameState.enemy.woundedSprite || gameState.enemy.sprite) : gameState.enemy.sprite);
    } else if (gameState.isHouseArrestBattle) {
        const _playerMaxForSprite = (gameState.playerBattleMax || (gameState.player && gameState.player.health)) || 100;
        desiredPlayerSprite = (gameState.playerHealth < (_playerMaxForSprite / 2)) ? (gameState.player.woundedSprite || gameState.player.sprite) : gameState.player.sprite;
        const _enemyMaxForSprite = (gameState.enemy && gameState.enemy.health) || 100;
        desiredEnemySprite = (gameState.enemyHealth < (_enemyMaxForSprite / 2)) ? (gameState.enemy.woundedSprite || gameState.enemy.sprite) : gameState.enemy.sprite;
    } else {
        const _playerMaxForSprite = (gameState.playerBattleMax || (gameState.player && gameState.player.health)) || 100;
        desiredPlayerSprite = (gameState.playerHealth < (_playerMaxForSprite / 2)) ? (gameState.player.woundedSprite || gameState.player.sprite) : gameState.player.sprite;
        const _enemyMaxForSprite = (gameState.enemy && gameState.enemy.health) || 100;
        desiredEnemySprite = (gameState.enemyHealth < (_enemyMaxForSprite / 2)) ? (gameState.enemy.woundedSprite || gameState.enemy.sprite) : gameState.enemy.sprite;
    }

    
    try {
        const pKarmaActive = !!(gameState.karmas && gameState.karmas.player && gameState.karmas.player.active);
        const eKarmaActive = !!(gameState.karmas && gameState.karmas.enemy && gameState.karmas.enemy.active);

        if (pKarmaActive && gameState.player.woundedSprite) {
            desiredPlayerSprite = gameState.player.woundedSprite;
        }
        if (eKarmaActive && gameState.enemy.woundedSprite) {
            desiredEnemySprite = gameState.enemy.woundedSprite;
        }
    } catch (e) {
        
        console.error('KARMA sprite override failed', e);
    }

    
    
    try {
        const pName = gameState.player && gameState.player.name;
        const eName = gameState.enemy && gameState.enemy.name;
        const facingGinger = (pName === 'Ginger' && eName === 'Navia') || (eName === 'Ginger' && pName === 'Navia');
        const facingOliver = (pName === 'Oliver' && eName === 'Navia') || (eName === 'Oliver' && pName === 'Navia');

        const isWoundedState = (isPlayer) => {
            const c = isPlayer ? gameState.player : gameState.enemy;
            const hp = isPlayer ? gameState.playerHealth : gameState.enemyHealth;
            const max = isPlayer ? (gameState.playerBattleMax || c.health) : c.health;
            const half = (max || 100) / 2;
            return gameState.forceWoundedSprites ? true : (hp < half);
        };

        if (facingGinger || facingOliver) {
            const naviaIsPlayer = pName === 'Navia';
            const naviaSprite = isWoundedState(naviaIsPlayer) ? 'karma_wounded.png' : 'karma.png';
            if (naviaIsPlayer) {
                desiredPlayerSprite = naviaSprite;
            } else {
                desiredEnemySprite = naviaSprite;
            }
        }

        if (facingGinger) {
            const gingerIsPlayer = pName === 'Ginger';
            const gingerSprite = isWoundedState(gingerIsPlayer) ? 'ginger-lockon_wounded.png' : 'ginger-lockon.png';
            if (gingerIsPlayer) {
                desiredPlayerSprite = gingerSprite;
            } else {
                desiredEnemySprite = gingerSprite;
            }
        }

        
        const michaelFacesUpriser = (pName === 'Michael' && eName === 'UPRISER') || (eName === 'Michael' && pName === 'UPRISER');
        if (michaelFacesUpriser) {
            if (pName === 'Michael') {
                desiredPlayerSprite = 'michael_zombified.png';
            } else {
                desiredEnemySprite = 'michael_zombified.png';
            }
        }
    } catch (e) {
        console.error('Navia/Ginger facing sprite override failed', e);
    }

    
    if (gameState.playerShield && gameState.playerShield.active) {
        const shieldedSprites = {
            'Alba': 'alba_shielded.png',
            "C'est La Vie": 'cestlavie_shielded.png',
            'Drew': 'drew_shielded.png',
            'Jaquavius': 'jaquavius_shielded.png',
            'Leonard': 'leonard_shielded.png',
            'Penelope': 'penelope_shielded.png',
            'Zed': 'zed_shielded.png'
        };
        desiredPlayerSprite = shieldedSprites[gameState.player.name] || desiredPlayerSprite;
    }
    if (gameState.burnings?.player?.active && gameState.player.woundedSprite) {
        desiredPlayerSprite = gameState.player.woundedSprite;
    }
    if (gameState.burnings?.enemy?.active && gameState.enemy.woundedSprite) {
        desiredEnemySprite = gameState.enemy.woundedSprite;
    }
    const playerEnemyPair = [gameState.player?.name, gameState.enemy?.name];
    const pascalFacesPanopticon = playerEnemyPair.includes('Pascal') && playerEnemyPair.includes('Panopticon');
    const pascalFacesStella = playerEnemyPair.includes('Pascal') && playerEnemyPair.includes('Stella');
    if (pascalFacesPanopticon) {
        if (gameState.player?.name === 'Pascal') desiredPlayerSprite = 'pascal_wounded.png';
        else desiredEnemySprite = 'pascal_wounded.png';
    } else if (pascalFacesStella) {
        if (gameState.player?.name === 'Pascal') desiredPlayerSprite = 'pascal.png';
        else desiredEnemySprite = 'pascal.png';
    }
    playerSprite.src = desiredPlayerSprite;
    enemySprite.src = desiredEnemySprite;
    playerSprite.classList.toggle('burning', !!gameState.burnings?.player?.active);
    playerSprite.classList.toggle('frozen', !!gameState.freezings?.player?.active);
    playerSprite.classList.toggle('undetectable', !!gameState.undetectables?.player?.active);
    enemySprite.classList.toggle('burning', !!gameState.burnings?.enemy?.active);
    enemySprite.classList.toggle('frozen', !!gameState.freezings?.enemy?.active);
    enemySprite.classList.toggle('undetectable', !!gameState.undetectables?.enemy?.active);

    
    try {
        const ghost = document.getElementById('player-ghost');
        if (ghost) {
            const isEmery = gameState.player && gameState.player.name === 'Emery';
            if (isEmery) {
                const _playerMaxForGhost = (gameState.playerBattleMax || (gameState.player && gameState.player.health)) || 100;
                const isWounded = gameState.playerHealth < (_playerMaxForGhost / 2);
                ghost.src = isWounded ? 'ghost_wounded.png' : 'ghost.png';
                ghost.classList.add('show');
                const syncGhostSize = () => {
                    const pr = playerSprite.getBoundingClientRect();
                    ghost.style.width = pr.width + 'px';
                    ghost.style.height = pr.height + 'px';
                };
                syncGhostSize();
                if (!window.__ghostResizeObserver) {
                    window.__ghostResizeObserver = new ResizeObserver(() => syncGhostSize());
                    window.__ghostResizeObserver.observe(playerSprite);
                }
            } else {
                ghost.classList.remove('show');
                ghost.src = '';
                ghost.style.width = '';
                ghost.style.height = '';
                if (window.__ghostResizeObserver) {
                    window.__ghostResizeObserver.disconnect();
                    window.__ghostResizeObserver = null;
                }
            }
        }
    } catch (e) {}

    
    try {
        playerSprite.classList.toggle('luna-infected', !!(gameState.lunaInfected && gameState.lunaInfectedTarget === 'player'));
        enemySprite.classList.toggle('luna-infected', !!(gameState.lunaInfected && gameState.lunaInfectedTarget === 'enemy'));
    } catch (e) {  }

    
    const playerNameEl = document.getElementById('player-name');
    const enemyNameEl = document.getElementById('enemy-name');
    if (playerNameEl && gameState.player && typeof gameState.player.name !== 'undefined') {
        playerNameEl.textContent = gameState.player.name;
    }
    if (enemyNameEl && gameState.enemy && typeof gameState.enemy.name !== 'undefined') {
        enemyNameEl.textContent = gameState.enemy.name;
    }

    
    const playerMaxForUI = (gameState.playerBattleMax || gameState.player.health);
    const playerHealthPercent = (playerMaxForUI > 0) ? ((gameState.playerHealth / playerMaxForUI) * 100) : 0;
    const enemyHealthPercent = (gameState.enemy && gameState.enemy.health > 0) ? ((gameState.enemyHealth / gameState.enemy.health) * 100) : 0;

    
    document.getElementById('player-health').style.width = `${Math.max(0, Math.min(100, playerHealthPercent))}%`;
    document.getElementById('enemy-health').style.width = `${Math.max(0, Math.min(100, enemyHealthPercent))}%`;

    const shieldBar = document.getElementById('player-shield-bar');
    const shieldFill = document.getElementById('player-shield-fill');
    const shieldText = document.getElementById('player-shield-text');
    const shield = gameState.playerShield;
    if (shieldBar && shieldFill) {
        const showShield = !!(shield && (shield.active || shield.fading));
        shieldBar.hidden = !showShield;
        shieldBar.classList.toggle('shield-fading', !!(shield && shield.fading));
        const shieldPercent = shield && shield.max > 0 ? (shield.current / shield.max) * 100 : 0;
        shieldFill.style.width = `${Math.max(0, Math.min(100, shieldPercent))}%`;
        shieldBar.title = showShield ? `SP ${shield.current}/${shield.max}` : '';
        shieldBar.setAttribute('aria-label', showShield ? `Shield points ${shield.current} of ${shield.max}` : 'Shield points');
        if (shieldText) {
            shieldText.hidden = !showShield;
            shieldText.classList.toggle('shield-fading', !!(shield && shield.fading));
            shieldText.textContent = showShield ? `SP ${shield.current}/${shield.max}` : '';
        }
    }

    
    const playerMaxDisplay = (gameState.playerBattleMax || gameState.player.health);
    const playerHealthTextEl = document.querySelector('.player-section .health-text');
    const enemyHealthTextEl = document.querySelector('.enemy-section .health-text');
    const battleRoot = document.getElementById('battle-screen');
    if (battleRoot) battleRoot.classList.toggle('doppel-hidden-hp', !!gameState._doppelBattle && !gameState._doppelFake);
    if (playerHealthTextEl) playerHealthTextEl.textContent = `${gameState.playerHealth}/${playerMaxDisplay}`;
    if (enemyHealthTextEl) enemyHealthTextEl.textContent = gameState._doppelBattle && !gameState._doppelFake ? "" : `${gameState.enemyHealth}/${gameState.enemy.health}`;

    
    try {
        const playerHealthBar = document.querySelector('.player-section .health-bar');
        const enemyHealthBar = document.querySelector('.enemy-section .health-bar');

        const playerBleeding = !!(gameState.bleeds && gameState.bleeds.player && gameState.bleeds.player.active);
        const enemyBleeding = !!(gameState.bleeds && gameState.bleeds.enemy && gameState.bleeds.enemy.active);
        const playerBurning = !!gameState.burnings?.player?.active;
        const enemyBurning = !!gameState.burnings?.enemy?.active;
        const playerLifesteal = gameState.lifesteals?.player;
        const enemyLifesteal = gameState.lifesteals?.enemy;
        const playerLifestealing = !!playerLifesteal?.active;
        const enemyLifestealing = !!enemyLifesteal?.active;

        if (playerHealthBar) {
            playerHealthBar.classList.toggle('bleeding', playerBleeding);
            playerHealthBar.classList.toggle('burning', playerBurning);
            playerHealthBar.classList.toggle('lifestealing', playerLifestealing);
            playerHealthBar.title = playerLifestealing ? 'LIFESTEAL: ' + playerLifesteal.totalRemaining + ' HP remaining' : '';
            playerHealthBar.setAttribute('aria-label', playerLifestealing ? 'LIFESTEAL, ' + playerLifesteal.totalRemaining + ' HP remaining' : 'Player health');
            playerHealthBar.classList.toggle('frozen', !!gameState.freezings?.player?.active);
            playerHealthBar.classList.toggle('star-awakened', !!gameState.tarotStarRevived);
        }
        if (enemyHealthBar) {
            enemyHealthBar.classList.toggle('bleeding', enemyBleeding);
            enemyHealthBar.classList.toggle('burning', enemyBurning);
            enemyHealthBar.classList.toggle('lifestealing', enemyLifestealing);
            enemyHealthBar.title = enemyLifestealing ? 'LIFESTEAL: ' + enemyLifesteal.totalRemaining + ' HP remaining' : '';
            enemyHealthBar.setAttribute('aria-label', enemyLifestealing ? 'LIFESTEAL, ' + enemyLifesteal.totalRemaining + ' HP remaining' : 'Opponent health');
            enemyHealthBar.classList.toggle('frozen', !!gameState.freezings?.enemy?.active);
        }
    } catch (e) {
        
        console.error('Bleeding UI toggle failed', e);
    }

    
    const playerCDs = (gameState.abilityCooldowns && gameState.abilityCooldowns.player) ? gameState.abilityCooldowns.player : [];
    const playerAbilities = Array.isArray(gameState.player.abilities) ? gameState.player.abilities : [];
    abilityButtons.forEach((btn, index) => {
        btn.hidden = !playerAbilities[index];
        if (!playerAbilities[index]) {
            btn.disabled = true;
            btn.innerHTML = '';
        }
    });
    playerAbilities.forEach((ability, index) => {
        const btn = abilityButtons[index];
        if (!btn) return;

        
        btn.classList.toggle('doppel-minigame-btn', !!ability.isDoppelMinigame);
        try {
            const isHeal = (typeof ability.damage === 'number' && ability.damage < 0);
            if (isHeal) btn.classList.add('healing-ability');
            else btn.classList.remove('healing-ability');
        } catch (e) {
            try { btn.classList.remove('healing-ability'); } catch (ee) {}
        }

        
        let sublabel = '';
        try {
            sublabel = getAbilitySublabel('player', ability, index, gameState.player, gameState.enemy) || '';
        } catch (e) {
            sublabel = '';
        }
        if (gameState._doppelBattle && ability.damage > 0) {
            const ratio = gameState._doppelPhase === 1 ? 0.10 + (gameState._doppelAttackBonus || 0) : 10;
            sublabel = 'Damage: ' + Math.max(1, Math.round(ability.damage * ratio));
        }
        const hideStatus = gameState.undetectables?.player;
        const displayName = ability.name === 'Hide' && hideStatus?.active ? 'Unhide' : ability.name;
        if (ability.name === 'Hide') sublabel = hideStatus?.active ? 'Undetectable: ' + hideStatus.turns + ' turns' : 'Become Undetectable for 3 turns';
        const limitedDefuse = boomRouteIsActive() && gameState.player.name === 'Detonator' && ability.name === 'Defuse';
        if (limitedDefuse) sublabel = `Restore all HP · ${Math.max(0, 10 - (gameState._boomDefuseUses || 0))} uses left`;

        const cdRemaining = playerCDs[index] || 0;
        const isHacked = getHackedAbilityIndexes('player').includes(index);
        const usedThisRound = !!(ability.roundLimited && gameState.systematicAttackUsed?.player);
        btn.classList.toggle('hacked-ability', isHacked);
        const cannotHealWhileHidden = !!(hideStatus?.active && typeof ability.damage === 'number' && ability.damage < 0);
        const conditionUnavailable = (gameState.player.name === 'Gloria' && ability.name === 'Absolute Zero' && !(gameState.abilityCooldowns?.enemy || []).some(cd => cd > 0)) || cannotHealWhileHidden || (limitedDefuse && (gameState._boomDefuseUses || 0) >= 10);
        btn.classList.toggle('condition-unavailable', conditionUnavailable);
        const venomaeMoonNote = gameState.enemy?.name === 'Venomae' && isMoonElementalFighter(gameState.player, 'player') && ability.damage > 0
            ? 'One Hell Of A Ride: Venomae takes 25% less damage from your moon-elemental attacks.' : '';
        if (venomaeMoonNote) sublabel += (sublabel ? ' · ' : '') + '25% less damage vs Venomae';
        btn.title = [
            isHacked ? 'Hacked: unavailable for the rest of this match' : '',
            cannotHealWhileHidden ? 'Cannot heal while Undetectable' : '',
            hideStatus?.active && ability.name === 'Hide' ? 'Click Unhide to end Undetectable early' : '',
            hideStatus?.active && ability.damage > 0 ? 'Damage is reduced by 60% while Undetectable' : '',
            conditionUnavailable ? 'Unavailable: the opponent has no abilities on cooldown' : '',
            ability.description || '', venomaeMoonNote
        ].filter(Boolean).join(' · ');
        if (isHacked) {
            btn.innerHTML = `<div style="font-weight:900;">${escapeHtml(displayName)} <span style="font-size:.75em;">(HACKED)</span></div><div class="ability-sublabel">${escapeHtml(sublabel)}</div><span class="hack-particles" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<span class="hack-digit">${i % 2}</span>`).join('')}</span>`;
            btn.disabled = true;
            btn.style.opacity = '1';
        } else if (cdRemaining > 0) {
            btn.innerHTML = `<div style="font-weight:900;">${escapeHtml(displayName)} <span style="font-weight:700;opacity:0.85;">(${cdRemaining})</span></div><div class="ability-sublabel">${escapeHtml(sublabel)}</div>`;
            btn.disabled = true;
            btn.style.opacity = '0.7';
        } else {
            const roundLabel = usedThisRound ? ' <span style="font-size:.75em;">(USED THIS ROUND)</span>' : '';
            btn.innerHTML = `<div style="font-weight:900;">${escapeHtml(displayName)}${roundLabel}</div><div class="ability-sublabel">${escapeHtml(sublabel)}</div>`;
            btn.disabled = gameState.turn !== 'player' || usedThisRound || conditionUnavailable;
            btn.style.opacity = '1';
        }
    });

    const boomButton = abilityButtons[4];
    if (boomButton) {
        const boomAvailable = isDetonatorBoomAvailable();
        boomButton.classList.toggle('detonator-boom-btn', boomAvailable);
        if (boomAvailable) {
            boomButton.hidden = false;
            boomButton.innerHTML = '<div style="font-weight:900;">BOOM</div><div class="ability-sublabel">Detonate everything</div>';
            boomButton.disabled = gameState.turn !== 'player' || gameState._battleResolved;
            boomButton.style.opacity = '1';
            boomButton.title = gameState._boomConfrontationActive ? 'The BOOM will be parried.' : 'Win instantly with a massive explosion';
        } else {
            boomButton.classList.remove('detonator-boom-btn');
        }
    }

    
    function escapeHtml(str) {
        return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    
    const abilityPanel = document.querySelector('.ability-panel');
    if (abilityPanel && battleLog && battleLog.parentNode !== abilityPanel) {
        battleLog.parentNode.removeChild(battleLog);
        abilityPanel.insertBefore(battleLog, abilityPanel.firstChild);
    }
}


function updateCharacterSelectScreen() {
    const characterGrid = document.querySelector('.character-grid');
    characterGrid.innerHTML = '';

    const debugPicker = document.getElementById('debug-enemy-picker');
    const debugSelect = document.getElementById('debug-enemy-select');
    const debugMode = new URLSearchParams(window.location.search).get('debug') === '1';
    if (debugPicker && debugSelect) {
        debugPicker.hidden = !debugMode;
        if (debugMode && debugSelect.dataset.optionsReady !== '1') {
            Object.entries({ ...characters, ...additionalCharacters })
                .filter(([, character]) => !character.informationalOnly)
                .sort(([keyA, a], [keyB, b]) => {
                    const nameA = keyA.toLowerCase() === 'null' ? 'Null' : a.name;
                    const nameB = keyB.toLowerCase() === 'null' ? 'Null' : b.name;
                    return nameA.localeCompare(nameB);
                })
                .forEach(([key, character]) => {
                    const option = document.createElement('option');
                    option.value = key;
                    option.textContent = character.name;
                    debugSelect.appendChild(option);
                });
            debugSelect.addEventListener('change', () => {
                window.__debugForcedEnemyKey = debugSelect.value;
            });
            debugSelect.dataset.optionsReady = '1';
        }
    }
    
    
    
    
    if (!characterGrid.dataset.selectDelegationAttached) {
        characterGrid.dataset.selectDelegationAttached = '1';
        characterGrid.addEventListener('click', (ev) => {
            const card = (ev.target && ev.target.closest) ? ev.target.closest('.character-card') : null;
            if (!card) return;
            const key = String(card.getAttribute('data-character') || '').trim();
            if (!key) return;
            startBattle(key);
        });
    }
    
    
    let selectableCharacterKeys = gameState.unlockedCharacters;
    try {
        if (localStorage.getItem('unbrokenDetonatorEnding') === '1') {
            selectableCharacterKeys = ['detonator'];
        }
    } catch (e) {}
    selectableCharacterKeys.forEach(characterKey => {
        const character = characters[characterKey] || additionalCharacters[characterKey];
        if (!character || character.informationalOnly) return;
        
        const card = document.createElement('div');
        card.className = 'character-card';
        card.dataset.character = characterKey;
        
        const levelData = gameState.characterLevels[characterKey] || { level: 1, exp: 0 };
        const expNeeded = 100 + Math.max(0, (levelData.level - 1)) * 50;

        
        const classLabel = classifyCharacterByHealing(character, characterKey);
        
        
        
        
        
        try {
            const normalized = String(classLabel || '').toUpperCase();
            if ((character && String(character.classification || '').toUpperCase() === 'PARASITE') || normalized === 'PARASITE') {
                card.classList.add('parasite-glow');
            } else if (normalized.startsWith('BRAWN')) {
                card.classList.add('red-glow');
            } else if (normalized.startsWith('SELF-SUPPORT')) {
                card.classList.add('green-glow');
            }
        } catch (e) {
            
        }
        
        card.innerHTML = `
            <img src="${character.sprite}" alt="${character.name}" class="character-portrait">
            <h3>${character.name.toUpperCase()}</h3>
            <div class="level-display">Level ${levelData.level}</div>
            <div class="class-display">${classLabel}</div>
            <div class="exp-display">EXP: ${levelData.exp}/${expNeeded}</div>
        `;
        
        try {
            if ((additionalCharacters && additionalCharacters[characterKey] && additionalCharacters[characterKey].shs) ||
                (characters && characters[characterKey] && characters[characterKey].shs)) {
                card.setAttribute('data-shs', 'true');
            }
        } catch (e) {  }
        
        characterGrid.appendChild(card);
    });
}



let targetLockFeedbackTimeout;

function showTargetLockFeedback(grade, message) {
    const feedback = document.getElementById('target-lock-feedback');
    if (!feedback) return;

    clearTimeout(targetLockFeedbackTimeout);
    feedback.hidden = false;
    feedback.className = 'target-lock-feedback ' + grade;
    feedback.textContent = message;
    targetLockFeedbackTimeout = setTimeout(() => {
        feedback.hidden = true;
    }, 1500);
}

function startTargetLock(abilityIndex) {
    const overlay = document.getElementById('target-lock-overlay');
    const track = overlay?.querySelector('.target-lock-track');
    const cursor = document.getElementById('target-lock-cursor');
    const fireButton = document.getElementById('target-lock-fire');
    const timerDisplay = document.getElementById('target-lock-timer');
    if (!overlay || !track || !cursor || !fireButton || !timerDisplay) return;

    gameState.turn = 'target-lock';
    overlay.hidden = false;
    updateBattleUI();
    fireButton.focus();

    let position = 0;
    let frameId = 0;
    const startedAt = performance.now();
    const animate = (now) => {
        const phase = ((now - startedAt) % 1800) / 1800;
        position = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
        cursor.style.left = (position * 100) + '%';
        frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);

    const deadline = startedAt + 8000;
    let resolved = false;
    let timerId;
    const finish = (timedOut) => {
        if (resolved) return;
        if (!timedOut && performance.now() >= deadline) timedOut = true;
        resolved = true;
        clearInterval(timerId);
        cancelAnimationFrame(frameId);
        fireButton.onclick = null;
        overlay.hidden = true;
        gameState.turn = 'player';

        if (timedOut) {
            addToBattleLog('TARGET LOCK: Time expired. Ginger deals 5 damage.');
            useAbility(abilityIndex, 5);
            return;
        }

        const zoneStart = 0.44;
        const zoneEnd = 0.56;
        let damagePercent;
        if (position >= zoneStart && position <= zoneEnd) {
            damagePercent = 30;
            showTargetLockFeedback('excellent', 'EXCELLENT!');
            addToBattleLog('TARGET LOCK: Perfect hit! 30% max HP damage!');
        } else {
            const distance = position < zoneStart ? zoneStart - position : position - zoneEnd;
            damagePercent = 5 + 10 * (1 - Math.min(1, distance / zoneStart));
            damagePercent = Math.round(damagePercent);
            const grade = distance <= 0.08 ? 'almost' : distance <= 0.22 ? 'okay' : 'miss';
            const message = grade === 'almost' ? 'ALMOST THERE!' : grade === 'okay' ? 'OKAY' : 'HORSE SHIT!';
            showTargetLockFeedback(grade, message);
            addToBattleLog('TARGET LOCK: Red-zone hit for ' + damagePercent + '% max HP damage!');
        }

        const enemyMaxHealth = Math.max(1, Number(gameState.enemy?.health) || 1);
        const damage = Math.max(1, Math.round(enemyMaxHealth * damagePercent / 100));
        useAbility(abilityIndex, damage);
    };

    fireButton.onclick = () => finish(false);
    timerId = setInterval(() => {
        const remainingMs = deadline - performance.now();
        timerDisplay.textContent = (Math.max(0, remainingMs) / 1000).toFixed(1);
        if (remainingMs <= 0) finish(true);
    }, 50);
}

function startLungeQTE(abilityIndex) {
    const ability = gameState.player?.abilities?.[abilityIndex];
    if (gameState.turn !== 'player' || gameState.gameMode === 'complex' ||
        gameState.player?.name !== 'Split' || gameState.enemy?.name !== 'Martial Artist' || !ability?.lungeQTE) return;

    
    const overlay = document.createElement('div');
    overlay.className = 'target-lock-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Lunge quick-time event');
    const timer = document.createElement('div');
    timer.className = 'target-lock-timer';
    timer.setAttribute('aria-live', 'polite');
    const track = document.createElement('div');
    track.className = 'target-lock-track';
    track.setAttribute('aria-label', 'Timing bar');
    const zone = document.createElement('div');
    zone.className = 'target-lock-zone';
    const marker = document.createElement('div');
    marker.className = 'target-lock-cursor';
    track.append(zone, marker);
    const hit = document.createElement('button');
    hit.type = 'button';
    hit.className = 'target-lock-fire';
    hit.textContent = 'STRIKE';
    overlay.append(timer, track, hit);
    document.body.appendChild(overlay);

    gameState.turn = 'lunge-qte';
    updateBattleUI();
    hit.focus();

    const duration = 6000;
    const startedAt = performance.now();
    const deadline = startedAt + duration;
    let position = 0;
    let frameId = 0;
    let timerId = null;
    let resolved = false;
    const animate = now => {
        const phase = ((now - startedAt) % 1500) / 1500;
        position = phase < 0.5 ? phase * 2 : (1 - phase) * 2;
        marker.style.left = (position * 100) + '%';
        frameId = requestAnimationFrame(animate);
    };
    const finish = timedOut => {
        if (resolved) return;
        if (!timedOut && performance.now() >= deadline) timedOut = true;
        resolved = true;
        clearInterval(timerId);
        cancelAnimationFrame(frameId);
        document.removeEventListener('keydown', keyHandler);
        overlay.remove();
        gameState.turn = 'player';
        const distance = timedOut ? 0.5 : Math.abs(position - 0.5);
        const damage = Math.min(125, Math.max(0, Math.round(125 * (1 - distance / 0.5))));
        addToBattleLog(timedOut ? 'LUNGE: Time ran out; the strike misses.' : 'LUNGE: Split lands for ' + damage + ' damage!');
        useAbility(abilityIndex, damage);
    };
    const keyHandler = event => {
        if (event.code === 'Space' || event.code === 'Enter') { event.preventDefault(); finish(false); }
    };
    hit.addEventListener('click', () => finish(false));
    document.addEventListener('keydown', keyHandler);
    frameId = requestAnimationFrame(animate);
    const tick = () => {
        const remaining = Math.max(0, deadline - performance.now());
        timer.textContent = (remaining / 1000).toFixed(1);
        if (remaining <= 0) finish(true);
    };
    tick();
    timerId = setInterval(tick, 50);
}
function startHangedTrial(abilityIndex) {
    const overlay = document.getElementById('complex-hanged-overlay');
    const marker = document.getElementById('complex-hanged-marker');
    const button = document.getElementById('complex-hanged-action');
    if (!overlay || !marker || !button) return;
    gameState.turn = 'hanged-trial';
    overlay.hidden = false;
    button.focus();
    const startedAt = performance.now();
    let position = 0;
    let frame = 0;
    let resolved = false;
    const animate = now => {
        
        const phase = ((now - startedAt) / 1050) % 2;
        position = phase <= 1 ? phase : 2 - phase;
        marker.style.left = (position * 100) + '%';
        if (!resolved) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    const finish = timedOut => {
        if (resolved) return;
        resolved = true;
        cancelAnimationFrame(frame);
        clearTimeout(timeout);
        button.onclick = null;
        document.removeEventListener('keydown', onKeyDown);
        overlay.hidden = true;
        const distance = Math.abs(position - 0.5);
        let points = 0;
        if (!timedOut && distance <= 0.08) {
            points = 15;
            showTargetLockFeedback('excellent', 'JACKPOT!');
        } else if (!timedOut && distance <= 0.19) {
            points = 10;
            showTargetLockFeedback('almost', 'STRONG HIT!');
        } else if (!timedOut && distance <= 0.32) {
            points = 5;
            showTargetLockFeedback('okay', 'SMALL WIN!');
        } else {
            showTargetLockFeedback('miss', 'NO REWARD!');
        }
        if (points > 0) {
            if (gameState._tarotMasterStats) gameState._tarotMasterStats.successfulHanged++;
            gameState.playerShield = gameState.playerShield || { current: 0, max: 0, active: true, fading: false, fadeToken: 0 };
            gameState.playerShield.current += points;
            gameState.playerShield.max += points;
            gameState.playerShield.active = true;
            const damage = Math.max(1, Math.round((Number(gameState.enemy.health) || 100) * points / 100));
            setEnemyHealth(Math.max(0, gameState.enemyHealth - damage));
            addToBattleLog('GO FOR IT! ' + points + ' SP and ' + points + '% max HP damage!');
        } else {
            addToBattleLog('GO FOR IT misses. No shield or damage this time.');
        }
        updateBattleUI();
        if (gameState.enemyHealth <= 0) { endBattle(true); return; }
        gameState.turn = 'player';
        finishFreezingTurn('player');
        finishExhaustedTurn('player');
        gameState.turn = 'enemy';
        updateBattleUI();
        setTimeout(enemyTurn, 900);
    };
    const onKeyDown = event => {
        if (event.code !== 'Space' && event.code !== 'Enter') return;
        event.preventDefault();
        finish(false);
    };
    document.addEventListener('keydown', onKeyDown);
    button.onclick = () => finish(false);
    const timeout = setTimeout(() => finish(true), 6000);
}

function startSwanDive(abilityIndex) {
    const overlay = document.getElementById('swan-dive-overlay');
    const signal = document.getElementById('swan-dive-signal');
    const button = document.getElementById('swan-dive-action');
    if (!overlay || !signal || !button) return;

    gameState.turn = 'swan-dive';
    overlay.hidden = false;
    signal.textContent = 'HOLD';
    signal.classList.remove('ready');
    button.textContent = 'WAIT FOR THE FLARE';
    button.classList.remove('ready');
    updateBattleUI();
    button.focus();

    let cueActive = false;
    let resolved = false;
    let cueAt = 0;
    let cueTimer;
    let closeTimer;
    const finish = (reactionMs = null) => {
        if (resolved) return;
        resolved = true;
        clearTimeout(cueTimer);
        clearTimeout(closeTimer);
        button.onclick = null;
        document.removeEventListener('keydown', onKeyDown);
        overlay.hidden = true;
        gameState.turn = 'player';

        let damage = 10;
        let grade = 'miss';
        let message = reactionMs === null ? 'TOO SOON!' : 'TOO SLOW!';
        let excellent = false;
        if (reactionMs !== null && reactionMs < 700) {
            damage = 5;
            grade = 'excellent';
            message = 'EXCELLENT!';
            excellent = true;
        } else if (reactionMs !== null && reactionMs < 1000) {
            damage = 30;
            grade = 'almost';
            message = 'FIERCE!';
        } else if (reactionMs !== null && reactionMs < 1250) {
            damage = 20;
            grade = 'okay';
            message = 'ALMOST!';
        }
        showTargetLockFeedback(grade, message);
        if (excellent) addToBattleLog('Caldera lands a perfect Swan Dive for 5 damage!');
        else addToBattleLog(`Swan Dive ${message.toLowerCase()} Caldera deals ${damage} damage.`);
        useAbility(abilityIndex, damage, excellent);
    };
    const onKeyDown = (event) => {
        if (event.code !== 'Space' && event.code !== 'Enter') return;
        event.preventDefault();
        finish(cueActive ? performance.now() - cueAt : null);
    };
    document.addEventListener('keydown', onKeyDown);
    button.onclick = () => finish(cueActive ? performance.now() - cueAt : null);

    cueTimer = setTimeout(() => {
        cueActive = true;
        cueAt = performance.now();
        signal.textContent = 'DIVE!';
        signal.classList.add('ready');
        button.textContent = 'DIVE NOW';
        button.classList.add('ready');
        closeTimer = setTimeout(() => finish(1500), 1500);
    }, 1100 + Math.random() * 1000);
}

function startDetonatorRouteQTE(abilityIndex) {
    if (!gameState._boomConfrontationActive || gameState.turn !== 'player') return;
    const ability = gameState.player?.abilities?.[abilityIndex];
    if (!ability || abilityIndex < 0 || abilityIndex > 2) return;

    const overlay = document.createElement('div');
    overlay.id = 'boom-route-qte';
    overlay.className = 'boom-route-qte';
    const panel = document.createElement('div');
    panel.className = 'boom-route-qte-panel';
    const title = document.createElement('h2');
    const prompt = document.createElement('p');
    const clock = document.createElement('div');
    clock.className = 'boom-route-qte-timer';
    const playArea = document.createElement('div');
    playArea.className = 'boom-route-qte-area';
    panel.append(title, prompt, clock, playArea);
    overlay.appendChild(panel);
    document.body.appendChild(overlay);
    gameState.turn = 'detonator-qte';
    updateBattleUI();

    let done = false;
    let timer = null;
    let timerInterval = null;
    let frame = 0;
    let keyHandler = null;
    const clear = () => {
        clearTimeout(timer);
        clearInterval(timerInterval);
        cancelAnimationFrame(frame);
        if (keyHandler) document.removeEventListener('keydown', keyHandler);
        overlay.remove();
    };
    const finish = bonus => {
        if (done) return;
        done = true;
        clear();
        gameState.turn = 'player';
        updateBattleUI();
        useAbility(abilityIndex, Math.max(0, Number(ability.damage) || 0) + bonus);
    };
    const startCountdown = (duration, onExpire) => {
        const deadline = performance.now() + duration;
        const tick = () => {
            const remaining = Math.max(0, deadline - performance.now());
            clock.textContent = (remaining / 1000).toFixed(1) + 's';
        };
        tick();
        timerInterval = setInterval(tick, 50);
        timer = setTimeout(() => { clock.textContent = '0.0s'; onExpire(); }, duration);
    };
    const actionButton = (label, action, extraClass = '') => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'boom-route-qte-button ' + extraClass;
        button.textContent = label;
        button.addEventListener('click', action);
        return button;
    };

    if (abilityIndex === 0) {
        title.textContent = 'FUSE TAP';
        prompt.textContent = 'Tap when the marker crosses the bright band.';
        const track = document.createElement('div');
        track.className = 'boom-route-qte-track';
        const band = document.createElement('div');
        band.className = 'boom-route-qte-band';
        const marker = document.createElement('div');
        marker.className = 'boom-route-qte-marker';
        track.append(band, marker);
        const tap = actionButton('TAP', () => {
            const ratio = markerPosition;
            finish(ratio >= 0.45 && ratio <= 0.55 ? 36 : ratio >= 0.37 && ratio <= 0.63 ? 16 : 0);
        });
        playArea.append(track, tap);
        let markerPosition = 0;
        const started = performance.now();
        const animate = now => {
            const phase = ((now - started) % 1500) / 1500;
            markerPosition = phase < .5 ? phase * 2 : (1 - phase) * 2;
            marker.style.left = (markerPosition * 100) + '%';
            if (!done) frame = requestAnimationFrame(animate);
        };
        frame = requestAnimationFrame(animate);
        keyHandler = event => {
            if (event.code === 'Space' || event.code === 'Enter') { event.preventDefault(); tap.click(); }
        };
        document.addEventListener('keydown', keyHandler);
        startCountdown(5000, () => finish(0));
    } else if (abilityIndex === 1) {
        title.textContent = 'BLAST CHARGE';
        prompt.textContent = 'Mash the button to build pressure before the timer runs out.';
        const count = document.createElement('div');
        count.className = 'boom-route-qte-count';
        count.textContent = '0 / 8';
        let taps = 0;
        const mash = actionButton('CHARGE', () => {
            taps++;
            count.textContent = Math.min(taps, 8) + ' / 8';
            if (taps >= 8) finish(40);
        });
        playArea.append(count, mash);
        keyHandler = event => {
            if (event.code === 'Space' || event.code === 'Enter') { event.preventDefault(); mash.click(); }
        };
        document.addEventListener('keydown', keyHandler);
        startCountdown(2600, () => finish(Math.min(32, taps * 4)));
    } else {
        title.textContent = 'SHRAPNEL BURST';
        prompt.textContent = 'Repeat the directional sequence.';
        const keys = ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight'];
        const symbols = { ArrowUp: '↑', ArrowLeft: '←', ArrowDown: '↓', ArrowRight: '→' };
        const sequence = Array.from({ length: 4 }, () => keys[Math.floor(Math.random() * keys.length)]);
        const shown = document.createElement('div');
        shown.className = 'boom-route-qte-sequence';
        shown.textContent = sequence.map(key => symbols[key]).join('   ');
        const progress = document.createElement('div');
        progress.className = 'boom-route-qte-count';
        progress.textContent = '0 / 4';
        const pad = document.createElement('div');
        pad.className = 'boom-route-qte-pad';
        playArea.append(shown, progress, pad);
        let current = 0;
        let correct = 0;
        const press = key => {
            if (done) return;
            if (key === sequence[current]) {
                correct++;
                current++;
                progress.textContent = current + ' / 4';
                if (current >= sequence.length) finish(44);
            } else {
                current = 0;
                correct = Math.max(0, correct - 1);
                progress.textContent = 'RESET';
                setTimeout(() => { if (!done && current === 0) progress.textContent = '0 / 4'; }, 350);
            }
        };
        keys.forEach(key => pad.appendChild(actionButton(symbols[key], () => press(key), 'direction')));
        keyHandler = event => {
            if (keys.includes(event.code)) { event.preventDefault(); press(event.code); }
        };
        document.addEventListener('keydown', keyHandler);
        startCountdown(5200, () => finish(Math.min(30, correct * 8)));
    }
}

function showBoomParried() {
    const old = document.getElementById('boom-route-parried');
    if (old) old.remove();
    const message = document.createElement('div');
    message.id = 'boom-route-parried';
    message.textContent = 'PARRIED';
    message.setAttribute('aria-live', 'assertive');
    document.body.appendChild(message);
    setTimeout(() => message.remove(), 1400);
}

function isDetonatorBoomAvailable() {
    let boomRouteBeaten = !!gameState.hasBeatenBoomRoute;
    try { boomRouteBeaten = boomRouteBeaten || localStorage.getItem('unbrokenBoomRouteBeaten') === '1'; } catch (e) {}
    return !boomRouteBeaten && gameState.player?.name === 'Detonator' &&
        ['Caldera', '???'].includes(gameState.enemy?.name) &&
        !!gameState.burnings?.player?.active && !gameState._battleResolved;
}

function useDetonatorBoom() {
    if (!isDetonatorBoomAvailable() || gameState.turn !== 'player') return;
    if (gameState._boomConfrontationActive) {
        gameState._detonatorBoomVictory = false;
        const currentHealth = Math.max(0, Number(gameState.playerHealth) || 0);
        const hpLoss = Math.ceil(currentHealth / 2);
        gameState.playerHealth = Math.max(0, currentHealth - hpLoss);
        if (gameState.burnings?.player) gameState.burnings.player.active = false;
        if (window.__burningIntervals?.player) { clearInterval(window.__burningIntervals.player); window.__burningIntervals.player = null; }
        showBoomParried();
        addToBattleLog('The unidentified figure parries BOOM! Detonator loses half of his current health.');
        if (gameState.playerHealth <= 0) { endBattle(false); return; }
        finishUndetectableTurn('player');
        finishFreezingTurn('player');
        finishExhaustedTurn('player');
        gameState.turn = 'enemy';
        updateBattleUI();
        setTimeout(enemyTurn, 1100);
        return;
    }
    gameState.turn = 'detonator-boom';
    gameState._detonatorBoomVictory = true;
    
    if (gameState.player?.name === 'Detonator' && gameState.enemy?.name === 'Caldera') {
        try {
            localStorage.setItem('unbrokenDetonatorEnding', '1');
            localStorage.removeItem('unbrokenBoomHelperMonologueHeard');
        } catch (e) {}
    }
    const flash = document.createElement('div');
    flash.id = 'detonator-boom-flash';
    flash.setAttribute('aria-hidden', 'true');
    document.body.appendChild(flash);
    try {
        (window.__voicelineState?.playingInstances || []).forEach(instance => {
            if (instance && !instance.paused) instance.pause();
        });
    } catch (e) {}
    try {
        const explosion = new Audio('explode.mp3');
        explosion.volume = 1;
        explosion.play().catch(() => {});
    } catch (e) {}
    endBattle(true);
}

function useAbility(abilityIndex, targetLockDamage, swanDiveExcellent = false) {
    if (gameState.turn !== 'player') return;
    if (!Number.isInteger(abilityIndex) || !gameState.player.abilities?.[abilityIndex]) return;
    
    
    if (gameState.playerHealth <= 0) {
        endBattle(false);
        return;
    }

    
    const playerCDs = (gameState.abilityCooldowns && gameState.abilityCooldowns.player) ? gameState.abilityCooldowns.player : [];
    if ((playerCDs[abilityIndex] || 0) > 0) {
        addToBattleLog(`${gameState.player.name} cannot use ${gameState.player.abilities[abilityIndex].name} for ${playerCDs[abilityIndex]} more turn(s)!`);
        return;
    }

    const ability = gameState.player.abilities[abilityIndex];
    if (ability.lungeQTE && targetLockDamage === undefined) { startLungeQTE(abilityIndex); return; }
    if (gameState._doppelBattle && gameState._doppelPhase === 1 && ability.isDoppelMinigame) { runDoppelMinigame(); return; }
    const _doppelEnemyHpBefore = gameState.enemyHealth;
    const detonatorDefuse = gameState.player.name === 'Detonator' && ability.name === 'Defuse';
    const limitedDefuse = boomRouteIsActive() && detonatorDefuse && abilityIndex === 3;
    if (limitedDefuse && (gameState._boomDefuseUses || 0) >= 10) {
        addToBattleLog('Defuse has no uses remaining this battle!');
        updateBattleUI();
        return;
    }
    if (ability.name === 'Go For It' && gameState.tarotHangedActive) {
        startHangedTrial(abilityIndex);
        return;
    }
    if (ability.name === 'Hide' && ['Mona', 'Vika'].includes(gameState.player.name)) {
        if (gameState.undetectables?.player?.active) endUndetectable('player');
        else startUndetectable('player');
        finishFreezingTurn('player');
        finishExhaustedTurn('player');
        gameState.turn = 'enemy';
        setTimeout(enemyTurn, 1500);
        return;
    }
    if (gameState.undetectables?.player?.active && ability.damage < 0) {
        addToBattleLog(gameState.player.name + ' cannot heal while Undetectable.');
        return;
    }
    if (gameState.player.name === 'Gloria' && ability.name === 'Absolute Zero' && !(gameState.abilityCooldowns?.enemy || []).some(cd => cd > 0)) {
        addToBattleLog("Absolute Zero requires an opponent ability on cooldown.");
        return;
    }
    if (getHackedAbilityIndexes('player').includes(abilityIndex)) {
        addToBattleLog(`${ability.name} is disabled by Hacked!`);
        updateBattleUI();
        return;
    }
    if (ability.roundLimited && gameState.systematicAttackUsed?.player) return;
    if (ability.roundLimited) {
        gameState.systematicAttackUsed.player = true;
        const hackedSide = tarotEffectTargetSide('enemy');
        gameState.hacked[hackedSide] = true;
        gameState.effects[hackedSide] = gameState.effects[hackedSide] || [];
        if (!gameState.effects[hackedSide].includes('HACKED')) gameState.effects[hackedSide].push('HACKED');
        gameState.player.abilities = gameState.player.abilities.filter(move => move.name !== 'Systematic Attack');
        playVoiceline('bai', 'hack', 'Bai: falter.');
        addToBattleLog(`${gameState.enemy.name} is HACKED for the rest of the match!`);
    }
    if (ability.name === 'Shield' && (gameState.tarotEmpressShield || ['Drew', "C'est La Vie", 'Jaquavius', 'Zed', 'Alba', 'Leonard', 'Penelope'].includes(gameState.player.name))) {
        if (!gameState.playerShield) {
            const playerKey = Object.keys(characters).find(key => characters[key] === gameState.player) ||
                              Object.keys(additionalCharacters).find(key => additionalCharacters[key] === gameState.player);
            const level = Number(gameState.characterLevels && gameState.characterLevels[playerKey] && gameState.characterLevels[playerKey].level) || 1;
            const normalMax = gameState.playerBattleMax || gameState.player.health || 100;
            let shieldMax = Math.max(30, Math.ceil(normalMax * 0.4)) + Math.floor(level / 3) * 5;
            if (gameState.tarotStarActive) shieldMax = Math.max(1, Math.round(shieldMax * 0.65));
            gameState.playerShield = { current: shieldMax, max: shieldMax, active: false, fading: false, fadeToken: 0 };
        }
        const shield = gameState.playerShield;
        if (shield.current <= 0) {
            addToBattleLog(`${gameState.player.name}'s Shield has no SP remaining.`);
            return;
        }
        recordTarotMasterAction(ability);
        shield.active = true;
        shield.fading = false;
        shield.fadeToken = (shield.fadeToken || 0) + 1;
        gameState.abilityCooldowns.player[abilityIndex] = ability.cooldown || 2;
        gameState.playerShieldCooldownPending = true;
        gameState.playerShieldCooldownIndex = abilityIndex;
        addToBattleLog(`${gameState.player.name} raises a Shield with ${shield.current}/${shield.max} SP remaining!`);
        updateBattleUI();
        finishUndetectableTurn('player');
        finishFreezingTurn('player');
        finishExhaustedTurn('player');
        gameState.turn = 'enemy';
        setTimeout(enemyTurn, 1500);
        return;
    }
    if (gameState.player.name === 'Ginger' && ability.name === 'Target Lock' && targetLockDamage === undefined) {
        startTargetLock(abilityIndex);
        return;
    }
    if (gameState.player.name === 'Caldera' && ability.name === 'Swan Dive' && targetLockDamage === undefined) {
        startSwanDive(abilityIndex);
        return;
    }
    
    
    if (detonatorDefuse && gameState.burnings?.player?.active) {
        gameState.burnings.player.active = false;
        if (window.__burningIntervals?.player) {
            clearInterval(window.__burningIntervals.player);
            window.__burningIntervals.player = null;
        }
        addToBattleLog('Detonator uses Defuse and extinguishes Burning!');
    }

    recordTarotMasterAction(ability);
    let actualDamage = targetLockDamage ?? ability.damage;
    if (limitedDefuse) {
        gameState._boomDefuseUses = (gameState._boomDefuseUses || 0) + 1;
        const maxHealth = Number(gameState.playerBattleMax || gameState.player.health) || 100;
        actualDamage = -Math.max(1, maxHealth - (Number(gameState.playerHealth) || 0));
    }
    if ((gameState.player.name === "Reflection" || gameState.player.name === "Kyle") && ability.name === "Final Performance") {
        
        if (gameState.playerHealth <= 30) {
            actualDamage = 90;
        } else {
            actualDamage = 15; 
        }
    }


    
    
    if (gameState.enemy.name === "Dragon" && gameState.player.name === "Sally" && actualDamage > 0) {
        
        actualDamage = Math.floor(actualDamage * 0.7);
    }
    
    
    if (gameState.player.name === "Seven") {
        switch (ability.name) {
            case "Lucky Strike":
                
                actualDamage = Math.random() > 0.5 ? ability.damage * 2 : Math.floor(ability.damage / 2);
                playVoiceline('seven', actualDamage >= ability.damage ? 'success' : 'fail', actualDamage >= ability.damage ? "Now THAT'S what I'm talkin' about!" : 'Aw, come on now!');
                break;
            case "Dice Roll":
                
                actualDamage = Math.floor(Math.random() * 21) + 5;
                break;
            case "Jackpot":
                
                actualDamage = Math.random() > 0.7 ? ability.damage : Math.floor(ability.damage / 5);
                playVoiceline('seven', actualDamage >= ability.damage / 2 ? 'success_jackpot' : 'fail_jackpot', actualDamage >= ability.damage / 2 ? 'Jackpot!' : 'Damn it!');
                break;
        }
    }

    
    const naviaSpecial = isNaviaSpecialBattle();
    if (naviaSpecial && gameState.player && gameState.player.name === 'Navia') {
        
        if (abilityIndex === 0 && typeof ability.damage === 'number' && ability.damage > 0) {
            const oppMax = (gameState.enemy && typeof gameState.enemy.health === 'number') ? gameState.enemy.health : 0;
            actualDamage = Math.floor(oppMax * 0.25);
        }
    }

    
    if (gameState.tarotHermitActive && actualDamage > 0) {
        actualDamage = Math.max(1, Math.floor(actualDamage * getHermitDamageMultiplier()));
    }
    if (gameState.tarotStrengthActive && actualDamage > 0) {
        const enemyMaxHealth = Math.max(1, Number(gameState.enemy?.health) || 100);
        actualDamage = Math.max(1, Math.floor(enemyMaxHealth * actualDamage / 100));
    }
    if (gameState.tarotStarActive) actualDamage = Math.round(actualDamage * 0.65);

    const exhaustedThisTurn = actualDamage > 0 && isExhausted('player');
    if (exhaustedThisTurn) {
        actualDamage = Math.ceil(actualDamage * 0.7);
        addToBattleLog(`${gameState.player.name} is EXHAUSTED! Attack damage reduced.`);
    }
    if (gameState._doppelBattle && actualDamage > 0) actualDamage = Math.max(1, Math.round(actualDamage * (gameState._doppelPhase === 1 ? 0.10 + (gameState._doppelAttackBonus || 0) : 10)));

    if (ability.tarotLifesteal) {
        startLifesteal('enemy', 'player', gameState.tarotStarActive ? Math.round(50 * 0.65) : 50, ability.name, 1350);
    } else if ((gameState.player.name === 'Fyre' || gameState.player.name === 'Ira') && ability.name === 'Lifesteal') {
        startLifesteal('enemy', 'player', gameState.tarotStarActive ? Math.round(30 * 0.65) : 30, ability.name);
    } else if (actualDamage > 0 || ability.lungeQTE) {
        
        
        try {
            if (gameState.stainlessBattle && gameState.player && gameState.player.name === 'The Knight') {
                actualDamage = Math.round(actualDamage * 0.8);
            }
        } catch (e) {  }

        
        try {
            if (!gameState.tarotLovers && gameState.player && gameState.player.name === 'Tao' && ability && ability.name === 'Duality Wave') {
                
                const target = gameState.enemy || {};
                const hadHeals = Array.isArray(target.abilities) && target.abilities.some(a => typeof a.damage === 'number' && a.damage < 0);
                gameState.curses = gameState.curses || { player: null, enemy: null };
                gameState.curses.enemy = { turns: 3, hadHeals: !!hadHeals, active: true };
                addToBattleLog(`${gameState.enemy.name} is CURSED by Duality Wave for 3 turns!`);
            }
        } catch (e) { console.error('Failed to apply Cursed from Tao (player)', e); }

        
        if (gameState.player && gameState.player.name === 'Thirteen' && ability.name === 'Luck Drain' && !ability.tarotJustice) {
            const reduceBy = actualDamage;
            
            const newMax = Math.max(10, (gameState.enemy.health || 0) - reduceBy);
            gameState.enemy.health = newMax;
            
            gameState.enemyHealth = Math.min(gameState.enemyHealth, newMax);
            addToBattleLog(`${gameState.player.name} uses ${ability.name} and reduces ${gameState.enemy.name}'s MAX HP by ${reduceBy}!`);
        } else {
            
            try {
                const actor = gameState.player;
                const actorName = actor && actor.name ? actor.name : '';
                const pacifists = ['Penelope', 'Feathers', 'Lavender', 'Goldie', 'Caldera', 'Emery', 'Finn', 'Subject 192', 'Zed', 'Evergreen', 'Kitten', 'Navia'];
                const targetName = (gameState.enemy && gameState.enemy.name) ? gameState.enemy.name : '';
                const isPacifistTarget = pacifists.includes(targetName);
                const abilityNameSafe = (ability && ability.name) ? ability.name : '';

                if (!ability.tarotJustice && ((actorName === 'Judgement' || actorName === 'Navia') && abilityNameSafe === 'Bone Barrage' && !isPacifistTarget)) {
                    
                    let karmaAmount = actualDamage;
                    let bonusDamage = 0;
                    if (!ability.tarotJustice && actorName === 'Navia' && naviaSpecial) {
                        karmaAmount = 25;
                        bonusDamage = 20;
                    }
                    if (bonusDamage > 0) {
                        let dmg = bonusDamage;
                        try {
                            const enemyCurse = (gameState.curses && gameState.curses.enemy && gameState.curses.enemy.active) ? gameState.curses.enemy : null;
                            if (enemyCurse && enemyCurse.hadHeals === false) {
                                dmg = Math.ceil(dmg * 1.10);
                            }
                        } catch (e) {  }
                        try {
                            if (gameState.vulnerable && gameState.vulnerable.enemy && gameState.vulnerable.enemy.active) {
                                dmg = Math.round(dmg * 1.25);
                                addToBattleLog(`${gameState.enemy.name} is VULNERABLE! Damage increased.`);
                            }
                        } catch (e) { }
                        try {
                            if (gameState.protected && gameState.protected.enemy && gameState.protected.enemy.active) {
                                dmg = Math.floor(dmg * 0.65);
                                addToBattleLog(`${gameState.enemy.name} is PROTECTED! Damage reduced.`);
                            }
                        } catch (e) { }
                        dmg = venomaeDamageReduction(dmg, 'player', 'enemy');
                        setEnemyHealth(Math.max(0, gameState.enemyHealth - dmg));
                        checkProtectedTrigger('enemy');
                        addToBattleLog(`${gameState.player.name} uses ${ability.name} for ${dmg} damage!`);
                    }
                    addToBattleLog(`${gameState.player.name} uses ${ability.name} and inflicts KARMA (${karmaAmount}) on ${gameState.enemy.name}!`);
                    startKarma('enemy', karmaAmount, ability.name || '');
                } else {
                    
                    let damageToApply = actualDamage;
                    if (gameState.undetectables?.player?.active) damageToApply = Math.floor(damageToApply * 0.4);
                    try {
                        const enemyCurse = (gameState.curses && gameState.curses.enemy && gameState.curses.enemy.active) ? gameState.curses.enemy : null;
                        if (enemyCurse && enemyCurse.hadHeals === false) {
                            damageToApply = Math.ceil(damageToApply * 1.10);
                        }
                    } catch (e) {  }

                    
                    
                    

                    
                    try {
                        if (gameState.vulnerable && gameState.vulnerable.enemy && gameState.vulnerable.enemy.active) {
                            damageToApply = Math.round(damageToApply * 1.25);
                            addToBattleLog(`${gameState.enemy.name} is VULNERABLE! Damage increased.`);
                        }
                    } catch (e) {  }

                    
                    try {
                        if (gameState.protected && gameState.protected.enemy && gameState.protected.enemy.active) {
                            damageToApply = Math.floor(damageToApply * 0.65);
                            addToBattleLog(`${gameState.enemy.name} is PROTECTED! Damage reduced.`);
                        }
                    } catch (e) {  }

                    damageToApply = venomaeDamageReduction(damageToApply, 'player', 'enemy');
                    if (ability.lungeQTE) damageToApply = Math.min(125, Math.max(0, damageToApply));
                    setEnemyHealth(Math.max(0, gameState.enemyHealth - damageToApply));
                    checkProtectedTrigger('enemy');
                    addToBattleLog(`${gameState.player.name} uses ${ability.name} for ${damageToApply} damage!`);
                    if (ability.tarotJustice && gameState.enemyHealth > 0) {
                        addToBattleLog(`${gameState.player.name}'s ${ability.name} also inflicts KARMA (${actualDamage}) on ${gameState.enemy.name}!`);
                        startKarma('enemy', actualDamage, ability.name || '');
                    }
                    applyKarmaReflection('player', damageToApply);
                    
                    try {
                        if ((gameState.enemyHealth || 0) > 0) {
                            const enemyKey = (gameState.enemy && gameState.enemy.name) ? gameState.enemy.name.toLowerCase() : '';
                            
                            const suppressNaviaDamage = naviaSpecial && gameState.enemy && gameState.enemy.name === 'Navia';
                            if (!suppressNaviaDamage) {
                                playVoiceline(enemyKey, 'damage' + (Math.floor(Math.random() * 3) + 1));
                            }
                        }

                        
                        try {
                            const enemyMax = (gameState.enemy && typeof gameState.enemy.health === 'number') ? gameState.enemy.health : null;
                            const attackerKey = (gameState.player && gameState.player.name) ? gameState.player.name.toLowerCase() : '';
                            if (enemyMax && (gameState.enemyHealth || 0) > 0 && (gameState.enemyHealth < (enemyMax / 2))) {
                                if (gameState.player && gameState.player.name === 'The Roden') {
                                    playVoiceline('roden', 'almost_win', "The Roden: Getting tired, are we?");
                                } else if (naviaSpecial && attackerKey === 'navia') {
                                    playVoiceline('navia', 'almost_win_karma');
                                } else {
                                    playVoiceline(attackerKey, 'almost_win');
                                }
                            }
                        } catch (innerErr) {
                            
                        }

                        
                    } catch (e) {  }

                    
                    
                    
                    try {
                        const actorKey = Object.keys(characters).find(k => characters[k] === actor) ||
                                         Object.keys(additionalCharacters).find(k => additionalCharacters[k] === actor);
                        const firstAbilityDamage = (actor && Array.isArray(actor.abilities) && actor.abilities[0]) ? (actor.abilities[0].damage || 0) : Infinity;
                        const isWeakerThanFirst = (typeof ability.damage === 'number' && typeof firstAbilityDamage === 'number') ? (ability.damage < firstAbilityDamage) : false;

                        const excludedActors = ['Awareness', 'Martial Artist', 'Seven'];
                        const actorExcluded = excludedActors.includes(actorName);

                        const poisonTotal = getAbilityPoisonTotal(actorName, ability);
                        if (poisonTotal > 0) {
                            startPoison('enemy', poisonTotal, ability.name || '');
                        } else if (!ability.noBleed && !actorExcluded && isWeakerThanFirst) {
                            const bleedTotal = Math.max(1, Math.floor(Math.abs(ability.damage) / 2));
                            startBleed('enemy', bleedTotal, ability.name || '');
                        }
                    } catch (e) { console.error('Failed to apply bleeding after player attack', e); }
                }
            } catch (e) {
                console.error('Karma check failed (player attack)', e);
                
                gameState.enemyHealth = Math.max(0, gameState.enemyHealth - actualDamage);
                addToBattleLog(`${gameState.player.name} uses ${ability.name} for ${actualDamage} damage!`);
            }
        }
        if (ability.tarotChariot && gameState.enemyHealth > 0) {
            startBurning('enemy', 50, 'The Chariot');
        }
    } else {
        
        const playerBattleMaxClamp = (gameState.playerBattleMax || gameState.player.health);

        
        let healAmount = -actualDamage;

        
        const actorDef = gameState.player;
        const opponentDef = gameState.enemy;
        
        let actorKey = Object.keys(characters).find(k => characters[k] === actorDef) ||
                       Object.keys(additionalCharacters).find(k => additionalCharacters[k] === actorDef);
        let multiplier = computeHealingMultiplier(actorDef, opponentDef, actorKey);
        if (naviaSpecial && gameState.player && gameState.player.name === 'Navia') {
            multiplier = 3;
        }

        const baseHeal = Math.round((-ability.damage));
        healAmount = Math.round(healAmount * multiplier);

        
        
        if (limitedDefuse) {
            const maxHealth = Number(playerBattleMaxClamp) || 100;
            const restored = Math.max(0, maxHealth - (Number(gameState.playerHealth) || 0));
            gameState.playerHealth = maxHealth;
            try { clearBleed('player'); } catch (e) {}
            try { clearPoison('player'); } catch (e) {}
            addToBattleLog(`${gameState.player.name} uses ${ability.name} and restores all ${restored} missing HP!`);
        } else {
        const playerCurse = (gameState.curses && gameState.curses.player && gameState.curses.player.active && !(gameState.tarotFoolEffect === 'Cursed' && gameState.playerHealth < 50)) ? gameState.curses.player : null;
        if (playerCurse && playerCurse.hadHeals) {
            
            
            try {
                const playerObj = gameState.player || {};
                if (playerObj && playerObj.woundedSprite) {
                    const original = playerObj.sprite;
                    playerObj.sprite = playerObj.woundedSprite;
                    
                    try { updateBattleUI(); } catch (e) {}
                    
                    setTimeout(() => {
                        try {
                            if (playerObj) {
                                playerObj.sprite = original || playerObj.sprite;
                                try { updateBattleUI(); } catch (err) {}
                            }
                        } catch (e) {  }
                    }, 3000);
                }
            } catch (e) {  }

            
            const curseDamage = gameState.playerShield && gameState.playerShield.active
                ? applyPlayerDamage(healAmount)
                : (gameState.playerHealth = Math.max(10, gameState.playerHealth - healAmount), healAmount);

            addToBattleLog(`${gameState.player.name} is CURSED! ${ability.name} hurts them for ${curseDamage} HP instead of healing!`);
            
        } else {
            
            
            if (healAmount < 16) {
                
                
                try {
                    
                    const prevHP = gameState.playerHealth;
                    gameState.playerHealth = Math.min(playerBattleMaxClamp, gameState.playerHealth + healAmount);
                    const actualApplied = gameState.playerHealth - prevHP;
                    addToBattleLog(`${gameState.player.name} uses ${ability.name} and heals ${actualApplied} HP!`);
                } catch (e) {
                    
                    try { gameState.playerHealth = Math.min(playerBattleMaxClamp, (gameState.playerHealth || 0) + healAmount); } catch (ee) {}
                    addToBattleLog(`${gameState.player.name} uses ${ability.name} and heals ${healAmount} HP!`);
                }

                try {
                    
                    startRegen('player', healAmount, ability.name || '');
                } catch (e) {
                    
                    console.error('startRegen failed:', e);
                }

                
            } else {
                gameState.playerHealth = Math.min(playerBattleMaxClamp, gameState.playerHealth + healAmount);
                addToBattleLog(`${gameState.player.name} uses ${ability.name} and heals ${healAmount} HP!`);
                
                try { clearBleed('player'); } catch (e) {}
                try { clearPoison('player'); } catch (e) {}

                
                try {
                    const cooldownTurns = (typeof ability.cooldown === 'number' && ability.cooldown > 0) ? Math.floor(ability.cooldown) : 4;
                    if (healAmount > 30) {
                        startVulnerable('player', cooldownTurns, ability.name || '');
                        addToBattleLog(`${gameState.player.name} is VULNERABLE for ${cooldownTurns} turn(s)!`);
                    }
                } catch (e) {
                    console.error('Failed to apply Vulnerable after large heal (player)', e);
                }

                
                try {
                    const cooldownTurns = (typeof ability.cooldown === 'number' && ability.cooldown > 0) ? Math.floor(ability.cooldown) : 4;
                    if (healAmount > 30) {
                        startVulnerable('player', cooldownTurns, ability.name || '');
                        addToBattleLog(`${gameState.player.name} is VULNERABLE for ${cooldownTurns} turn(s)!`);
                    }
                } catch (e) {
                    console.error('Failed to apply Vulnerable after large heal (player)', e);
                }
            }
        }
        }

        
        try {
            if (naviaSpecial && gameState.player && gameState.player.name === 'Navia' && !gameState.undetectables?.enemy?.active) {
                const enemyHealMax = (gameState.enemy && typeof gameState.enemy.health === 'number') ? gameState.enemy.health : 0;
                gameState.enemyHealth = Math.min(enemyHealMax || gameState.enemyHealth, gameState.enemyHealth + 10);
                addToBattleLog(`${gameState.enemy.name} recovers 10 HP from ${gameState.player.name}'s honeyed touch!`);
                try { updateBattleUI(); } catch (e) { }
            }
        } catch (e) { }

        
        try {
            if (gameState.player && gameState.player.name === 'Subject 192' && (ability.name || '').toLowerCase() === 'cannibalism') {
                
                const reductionBase = 5;
                const reduction = Math.round(reductionBase * (multiplier > 1 ? 2 : 1));
                
                const prevMax = gameState.playerBattleMax || gameState.player.health || 1;
                const newMax = Math.max(10, prevMax - reduction);
                gameState.playerBattleMax = newMax;
                
                if (gameState.player) gameState.player.health = newMax;
                
                if (gameState.playerHealth > newMax) gameState.playerHealth = newMax;
                addToBattleLog(`${gameState.player.name}'s Cannibalism reduces MAX HP by ${reduction}!`);
            }
        } catch (e) {
            console.error('Subject192 Cannibalism max-HP reduction failed', e);
        }
    }

    if (swanDiveExcellent && gameState.enemyHealth > 0) {
        startBurning('enemy', 50, 'Swan Dive');
    }

    
    
    if (ability.name === 'Ice Thrust' && gameState.player.name === 'Alba' && (gameState.abilityCooldowns?.enemy || []).some(cd => cd > 0)) startFreezing('enemy', 1);
    if (ability.name === 'Absolute Zero' && gameState.player.name === 'Gloria') startFreezing('enemy', 3);
    if (abilityIndex !== 0 && !ability.roundLimited) {
        const isHeal = (ability.damage || 0) < 0;
        
        const defaultMaxCd = isHeal ? 2 : 4;
        const appliedCd = (typeof ability.cooldown === 'number') ? ability.cooldown : defaultMaxCd;

        
        if (!gameState.abilityCooldowns) gameState.abilityCooldowns = { player: [], enemy: [] };

        
        if (gameState.player && gameState.player.name === 'Awareness') {
            
        } else {
            gameState.abilityCooldowns.player[abilityIndex] = appliedCd;
        }
    }

    
    if (actualDamage > 0 || ability.lungeQTE) {
        const playerCharKey = Object.keys(characters).find(key => characters[key] === gameState.player) || 
                              Object.keys(additionalCharacters).find(key => additionalCharacters[key] === gameState.player);
        if (playerCharKey) {
            if (!gameState.characterLevels[playerCharKey]) {
                gameState.characterLevels[playerCharKey] = { level: 1, exp: 0 };
            }
            const charData = gameState.characterLevels[playerCharKey];

            
            const baseExpGain = 10;

            
            let multiplier = 1;
            try {
                const nameCheck = (gameState.player && gameState.player.name) ? gameState.player.name : '';
                if (nameCheck === 'Maturity') {
                    multiplier = Math.max(1, Number(charData.level || 1));
                }
            } catch (e) { multiplier = 1; }

            const expGain = Math.round(baseExpGain * multiplier);
            if (gameState.tarotDevilActive) {
                gameState.credits += expGain;
                addToBattleLog(gameState.player.name + ' earns ' + expGain + ' Credits instead of XP.');
                ['credits-display-title', 'credits-display'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = 'Credits: ' + gameState.credits; });
            } else {
                charData.exp += expGain;
                const levelsGained = normalizeCharacterXP(charData);
                if (levelsGained) addToBattleLog(gameState.player.name + ' leveled up to ' + charData.level + '!');
            }
            saveGameData();
        }
    }

    finishExhaustedTurn('player');
    if (actualDamage >= 40 && !exhaustedThisTurn) startExhausted('player');
    if (gameState._doppelBattle && _doppelEnemyHpBefore > gameState.enemyHealth) doppelHandleDamage(_doppelEnemyHpBefore - gameState.enemyHealth);
    updateBattleUI();

    if (gameState.enemyHealth <= 0) {
        endBattle(true);
        return;
    }
    if (gameState._doppelCutscene) return;

    
    finishUndetectableTurn('player');
    finishFreezingTurn('player');
    gameState.turn = 'enemy';
    setTimeout(enemyTurn, 1500);
}

function enemyTurn() {
    
    if (gameState.enemyHealth <= 0) {
        endBattle(true);
        return;
    }

    
    
    try {
        if (gameState.stainlessBattle && gameState.enemy && gameState.enemy.name === 'Wachi' && Number(gameState.enemyHealth) === 10) {
            addToBattleLog("Wachi stares blankly and refuses to move...");
            
            gameState.turn = 'enemy';
            updateBattleUI();

            
            try {
                if (gameState.currentBattleMusic && typeof gameState.currentBattleMusic.pause === 'function') {
                    try { gameState.currentBattleMusic.pause(); } catch (e) {}
                    gameState.currentBattleMusic = null;
                }
                if (window.__finalFightBGM && typeof window.__finalFightBGM.pause === 'function') {
                    try { window.__finalFightBGM.pause(); } catch (e) {}
                    window.__finalFightBGM = null;
                }
            } catch (e) {  }

            
            import(new URL('act1.js', document.baseURI)).then(mod => {
                try {
                    if (mod && typeof mod.default === 'function') mod.default();
                } catch (err) {
                    console.error('act1.js executed but failed', err);
                }
            }).catch(err => {
                console.error('Failed to load act1.js', err);
            });

            
            return;
        }
    } catch (e) {
        
        console.error('Stainless Wachi refusal / act1 trigger failed', e);
    }

    
    tickCooldownsFor('enemy');

    
    const enemyAbilities = gameState.enemy.abilities || [];
    const enemyCDs = (gameState.abilityCooldowns && gameState.abilityCooldowns.enemy) ? gameState.abilityCooldowns.enemy : [];

    
    
    let availableIndexes = enemyAbilities.map((a, i) => i)
        .filter(i => enemyAbilities[i]?.name !== 'Target Lock' && enemyAbilities[i]?.name !== 'Shield' && enemyAbilities[i]?.name !== 'Hide' && !(enemyCDs[i] > 0) && !getHackedAbilityIndexes('enemy').includes(i) && !(enemyAbilities[i]?.roundLimited && gameState.systematicAttackUsed?.enemy));

    
    try {
        const enemyVuln = !!(gameState.vulnerable && gameState.vulnerable.enemy && gameState.vulnerable.enemy.active);
        if (enemyVuln) {
            const nonHeal = availableIndexes.filter(i => {
                const a = enemyAbilities[i];
                return !(a && typeof a.damage === 'number' && a.damage < 0);
            });
            
            if (nonHeal.length > 0) {
                availableIndexes = nonHeal;
            }
        }
    } catch (e) {  }

    let chosenIndex;
    
    if (availableIndexes.length > 0) {
        chosenIndex = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
    } else {
        if (gameState._doppelFake) {
            addToBattleLog(`${gameState.enemy.name} is still recovering and skips its turn.`);
            finishExhaustedTurn('enemy');
            if (gameState.playerShield && gameState.playerShield.active) {
                addToBattleLog(`${gameState.player.name}'s Shield fades as their turn begins.`);
                fadePlayerShield();
            }
            finishUndetectableTurn('enemy');
            finishFreezingTurn('enemy');
            gameState.turn = 'player';
            gameState.systematicAttackUsed = { player: false, enemy: false };
            tickCooldownsFor('player');
            updateBattleUI();
            return;
        }
        
        
        let minCd = Infinity;
        let minIdx = 0;
        for (let i = 0; i < enemyCDs.length; i++) {
            const cd = enemyCDs[i] || 0;
            
            const abilityName = (enemyAbilities[i] && enemyAbilities[i].name) ? String(enemyAbilities[i].name).toLowerCase() : '';
            if (abilityName === 'target lock' || abilityName === 'shield' || abilityName === 'hide' || getHackedAbilityIndexes('enemy').includes(i) || (enemyAbilities[i]?.roundLimited && gameState.systematicAttackUsed?.enemy)) continue;
            if (gameState.enemy && gameState.enemy.name === 'P' && abilityName === 'battery') {
                continue;
            }
            if (cd < minCd) {
                minCd = cd;
                minIdx = i;
            }
        }

        
        if (minCd === Infinity) {
            
            minCd = Infinity;
            for (let i = 0; i < enemyCDs.length; i++) {
                const abilityName = (enemyAbilities[i] && enemyAbilities[i].name) ? String(enemyAbilities[i].name).toLowerCase() : '';
                if (abilityName === 'target lock' || abilityName === 'shield' || abilityName === 'hide' || getHackedAbilityIndexes('enemy').includes(i) || (enemyAbilities[i]?.roundLimited && gameState.systematicAttackUsed?.enemy)) continue;
                const cd = enemyCDs[i] || 0;
                if (cd < minCd) {
                    minCd = cd;
                    minIdx = i;
                }
            }
        }

        chosenIndex = minIdx;
        addToBattleLog(`${gameState.enemy.name} forces an action despite cooldowns...`);
        
    }

    if (gameState.freezings?.enemy?.active && gameState.freezings.enemy.locked.includes(chosenIndex)) {
        const locked = gameState.freezings.enemy.locked;
        const fallbackIndex = enemyAbilities.findIndex((ability, index) =>
            !locked.includes(index) && ability?.name !== 'Target Lock' && ability?.name !== 'Shield' && ability?.name !== 'Hide' &&
            !getHackedAbilityIndexes('enemy').includes(index) && !(ability?.roundLimited && gameState.systematicAttackUsed?.enemy)
        );
        if (fallbackIndex >= 0) chosenIndex = fallbackIndex;
        else {
            addToBattleLog(`${gameState.enemy.name} cannot use abilities while Freezing.`);
            finishFreezingTurn('enemy');
            if (gameState.playerShield && gameState.playerShield.active) {
                addToBattleLog(`${gameState.player.name}'s Shield fades as their turn begins.`);
                fadePlayerShield();
            }
            gameState.turn = 'player';
            gameState.systematicAttackUsed = { player: false, enemy: false };
            tickCooldownsFor('player');
            updateBattleUI();
            return;
        }
    }
    let randomAbility = enemyAbilities[chosenIndex];
    if (randomAbility?.name === 'Hide') {
        chosenIndex = 0;
        randomAbility = enemyAbilities[0];
    }
    if (gameState.enemy.name === 'Gloria' && randomAbility.name === 'Absolute Zero') {
        if (!(gameState.abilityCooldowns?.player || []).some(cd => cd > 0)) {
            randomAbility = enemyAbilities[0];
            chosenIndex = 0;
        }
    }

    if (randomAbility?.roundLimited) {
        gameState.systematicAttackUsed.enemy = true;
        const hackedSide = tarotEffectTargetSide('player');
        gameState.hacked[hackedSide] = true;
        gameState.effects[hackedSide] = gameState.effects[hackedSide] || [];
        if (!gameState.effects[hackedSide].includes('HACKED')) gameState.effects[hackedSide].push('HACKED');
        gameState.enemy.abilities = gameState.enemy.abilities.filter(move => move.name !== 'Systematic Attack');
        playVoiceline('bai', 'hack', 'Bai: falter.');
        addToBattleLog(`${gameState.player.name} is HACKED for the rest of the match!`);
    }

    
    
    try {
        if (gameState.stainlessBattle && gameState.enemy && gameState.enemy.name === 'The Knight' && typeof randomAbility.damage === 'number' && randomAbility.damage > 0) {
            
            
            
            
        }
    } catch (e) {  }

    
    let actualDamage = randomAbility.damage;
    if (gameState.enemy.name === 'Caldera' && randomAbility.name === 'Swan Dive') {
        actualDamage = 10;
    }
    if ((gameState.enemy.name === "Reflection" || gameState.enemy.name === "Kyle") && randomAbility.name === "Final Performance") {
        if (gameState.enemyHealth <= 30) {
            actualDamage = 90;
        } else {
            actualDamage = 15;
        }
    }
    
    
    if (gameState.enemy.name === "Dragon" && gameState.player.name === "Sally" && actualDamage > 0) {
        actualDamage = Math.floor(actualDamage * 0.7);
    }

    
    const naviaSpecial = isNaviaSpecialBattle();
    if (naviaSpecial && gameState.enemy && gameState.enemy.name === 'Navia') {
        
        if (chosenIndex === 0 && typeof randomAbility.damage === 'number' && randomAbility.damage > 0) {
            const playerMax = (gameState.player && typeof gameState.player.health === 'number') ? gameState.player.health : 0;
            actualDamage = Math.floor(playerMax * 0.25);
        }
    }

    
    
    
    try {
        if (gameState.stainlessBattle && gameState.enemy && gameState.enemy.name === 'The Knight' && actualDamage > 0) {
            actualDamage = Math.round(actualDamage * 0.8);
        }
    } catch (e) {  }

    
    const moonCanBeDetected = actualDamage > 0 && gameState.tarotMoonActive && gameState.undetectables?.player?.active && !confusionImmuneNames.has(gameState.enemy?.name);
    const moonDetectionChance = gameState.tarotMoonDetectionChance ?? 0.1;
    const moonDetected = !!(moonCanBeDetected && Math.random() < moonDetectionChance);
    if (moonCanBeDetected) {
        gameState.tarotMoonDetectionChance = moonDetected ? 0.1 : Math.min(1, moonDetectionChance + 0.1);
    }
    if (moonDetected) addToBattleLog('THE MOON: ' + gameState.enemy.name + ' detects ' + gameState.player.name + ' this round!');
    if (actualDamage > 0 && gameState.undetectables?.player?.active && gameState.confused?.enemy && !moonDetected) {
        addToBattleLog(gameState.enemy.name + " tried to use " + randomAbility.name + ", but they couldn't see " + gameState.player.name + "!");
        if (chosenIndex !== 0 && !randomAbility.roundLimited) {
            if (!gameState.abilityCooldowns) gameState.abilityCooldowns = { player: [], enemy: [] };
            if (gameState.enemy.name !== 'Awareness') gameState.abilityCooldowns.enemy[chosenIndex] = 4;
        }
        updateBattleUI();
        if (gameState.playerShield && gameState.playerShield.active) {
            addToBattleLog(gameState.player.name + "'s Shield fades as their turn begins.");
            fadePlayerShield();
        }
        finishFreezingTurn('enemy');
        finishExhaustedTurn('enemy');
        gameState.turn = 'player';
        gameState.systematicAttackUsed = { player: false, enemy: false };
        tickCooldownsFor('player');
        updateBattleUI();
        return;
    }

    if (gameState.tarotDeathWeakEnemy) actualDamage = Math.round(actualDamage * 0.8);
    if (gameState.tarotDevilActive && actualDamage > 0) actualDamage *= 2;

    const exhaustedThisTurn = actualDamage > 0 && isExhausted('enemy');
    if (exhaustedThisTurn) {
        actualDamage = Math.ceil(actualDamage * 0.7);
        addToBattleLog(`${gameState.enemy.name} is EXHAUSTED! Attack damage reduced.`);
    }

    if ((gameState.enemy.name === 'Fyre' || gameState.enemy.name === 'Ira') && randomAbility.name === 'Lifesteal') {
        const stealAmount = Math.round(30 * (gameState.tarotDevilActive ? 2 : 1) * (gameState.tarotDeathWeakEnemy ? 0.8 : 1));
        startLifesteal('player', 'enemy', stealAmount, randomAbility.name);
    } else if (actualDamage > 0) {
        
        try {
            if (gameState.enemy && (gameState.enemy.name === 'Judgement' || gameState.enemy.name === 'Navia') && randomAbility && randomAbility.name === 'Bone Barrage') {
                const pacifists = ['Penelope', 'Feathers', 'Lavender', 'Goldie', 'Caldera', 'Emery', 'Finn', 'Subject 192', 'Zed', 'Evergreen', 'Kitten', 'Navia'];
                const targetName = (gameState.player && gameState.player.name) ? gameState.player.name : '';
                const isPacifistTarget = pacifists.includes(targetName);
                if (!isPacifistTarget) {
                    let karmaAmount = actualDamage;
                    let bonusDamage = 0;
                    if (gameState.enemy.name === 'Navia' && naviaSpecial) {
                        karmaAmount = 25;
                        bonusDamage = 20;
                    }
                    if (bonusDamage > 0) {
                        let dmg = bonusDamage;
                        try {
                            const playerCurse = (gameState.curses && gameState.curses.player && gameState.curses.player.active && !(gameState.tarotFoolEffect === 'Cursed' && gameState.playerHealth < 50)) ? gameState.curses.player : null;
                            if (playerCurse && playerCurse.hadHeals === false) {
                                dmg = Math.ceil(dmg * 1.10);
                            }
                        } catch (e) { }
                        try {
                            if (gameState.vulnerable && gameState.vulnerable.player && gameState.vulnerable.player.active) {
                                dmg = Math.round(dmg * 1.25);
                                addToBattleLog(`${gameState.player.name} is VULNERABLE! Damage increased.`);
                            }
                        } catch (e) { }
                        try {
                            if (gameState.protected && gameState.protected.player && gameState.protected.player.active) {
                                dmg = Math.floor(dmg * 0.65);
                                addToBattleLog(`${gameState.player.name} is PROTECTED! Damage reduced.`);
                            }
                        } catch (e) { }
                        dmg = venomaeDamageReduction(dmg, 'enemy', 'player');
                        dmg = applyPlayerDamage(dmg);
                        checkProtectedTrigger('player');
                        addToBattleLog(`${gameState.enemy.name} uses ${randomAbility.name} for ${dmg} damage!`);
                    }
                    addToBattleLog(`${gameState.enemy.name} uses ${randomAbility.name} and inflicts KARMA (${karmaAmount}) on ${gameState.player.name}!`);
                    startKarma('player', karmaAmount, randomAbility.name || '');
                    actualDamage = 0;
                }
            }
        } catch (e) {
            console.error('Failed to apply KARMA from Judgement (enemy)', e);
        }

        
        try {
            if (!gameState.tarotLovers && gameState.enemy && gameState.enemy.name === 'Tao' && randomAbility && randomAbility.name === 'Duality Wave') {
                const target = gameState.player || {};
                const hadHeals = Array.isArray(target.abilities) && target.abilities.some(a => typeof a.damage === 'number' && a.damage < 0);
                gameState.curses = gameState.curses || { player: null, enemy: null };
                gameState.curses.player = { turns: 3, hadHeals: !!hadHeals, active: true };
                addToBattleLog(`${gameState.player.name} is CURSED by Duality Wave for 3 turns!`);
                
                try { updateBattleUI(); } catch (uiErr) {  }
            }
        } catch (e) { console.error('Failed to apply Cursed from Tao (enemy)', e); }

        
        if (gameState.enemy && gameState.enemy.name === 'Thirteen' && randomAbility.name === 'Luck Drain') {
            const reduceBy = actualDamage;
            
            const newMax = Math.max(10, (gameState.player.health || 0) - reduceBy);
            gameState.player.health = newMax;
            
            if (gameState.playerBattleMax) gameState.playerBattleMax = Math.min(gameState.playerBattleMax, newMax);
            
            gameState.playerHealth = Math.min(gameState.playerHealth, newMax);
            addToBattleLog(`${gameState.enemy.name} uses ${randomAbility.name} and reduces ${gameState.player.name}'s MAX HP by ${reduceBy}!`);
        } else {
            
            let damageToApply = actualDamage;
            if (gameState.undetectables?.enemy?.active) damageToApply = Math.floor(damageToApply * 0.4);
            try {
                const playerCurse = (gameState.curses && gameState.curses.player && gameState.curses.player.active && !(gameState.tarotFoolEffect === 'Cursed' && gameState.playerHealth < 50)) ? gameState.curses.player : null;
                if (playerCurse && playerCurse.hadHeals === false) {
                    damageToApply = Math.ceil(damageToApply * 1.10);
                }
            } catch (e) {  }

            
            try {
                if (gameState.vulnerable && gameState.vulnerable.player && gameState.vulnerable.player.active) {
                    damageToApply = Math.round(damageToApply * 1.25);
                    addToBattleLog(`${gameState.player.name} is VULNERABLE! Damage increased.`);
                }
            } catch (e) {  }

            
            try {
                if (gameState.protected && gameState.protected.player && gameState.protected.player.active) {
                    damageToApply = Math.floor(damageToApply * 0.65);
                    addToBattleLog(`${gameState.player.name} is PROTECTED! Damage reduced.`);
                }
            } catch (e) {  }

            if (damageToApply > 0) {
                damageToApply = venomaeDamageReduction(damageToApply, 'enemy', 'player');
                damageToApply = applyPlayerDamage(damageToApply);
                checkProtectedTrigger('player');
                addToBattleLog(`${gameState.enemy.name} uses ${randomAbility.name} for ${damageToApply} damage!`);
                applyKarmaReflection('enemy', damageToApply);
                
                try {
                    if ((gameState.playerHealth || 0) > 0) {
                        const playerKey = (gameState.player && gameState.player.name) ? gameState.player.name.toLowerCase() : '';
                        const suppressNaviaDamage = naviaSpecial && gameState.player && gameState.player.name === 'Navia';
                        if (!suppressNaviaDamage) {
                            playVoiceline(playerKey, 'damage' + (Math.floor(Math.random() * 3) + 1));
                        }
                    }

                    
                    try {
                        const playerMax = (gameState.player && typeof gameState.player.health === 'number') ? gameState.player.health : null;
                        const enemyKey = (gameState.enemy && gameState.enemy.name) ? gameState.enemy.name.toLowerCase() : '';
                        if (playerMax && (gameState.playerHealth || 0) > 0 && (gameState.playerHealth < (playerMax / 2))) {
                            if (gameState.enemy && gameState.enemy.name === 'The Roden') {
                                playVoiceline('roden', 'almost_win', "The Roden: Getting tired, are we?");
                            } else if (naviaSpecial && enemyKey === 'navia') {
                                playVoiceline('navia', 'almost_win_karma');
                            } else {
                                playVoiceline(enemyKey, 'almost_win');
                            }
                        }
                    } catch (innerErr) {
                        
                    }
                } catch (e) {  }
            }
        }

        
        
        
        try {
            const actor = gameState.enemy;
            const actorName = actor && actor.name ? actor.name : '';
            const firstAbilityDamage = (actor && Array.isArray(actor.abilities) && actor.abilities[0]) ? (actor.abilities[0].damage || 0) : Infinity;
            const isWeakerThanFirst = (typeof randomAbility.damage === 'number' && typeof firstAbilityDamage === 'number') ? (randomAbility.damage < firstAbilityDamage) : false;

            const excludedActors = ['Awareness', 'Martial Artist', 'Seven'];
            const actorExcluded = excludedActors.includes(actorName);

            const poisonTotal = getAbilityPoisonTotal(actorName, randomAbility);
            if (poisonTotal > 0) {
                startPoison('player', poisonTotal, randomAbility.name || '');
            } else if (!randomAbility.noBleed && !actorExcluded && isWeakerThanFirst) {
                const bleedTotal = Math.max(1, Math.floor(Math.abs(randomAbility.damage) / 2));
                startBleed('player', bleedTotal, randomAbility.name || '');
            }
        } catch (e) { console.error('Failed to apply bleeding after enemy attack', e); }
    } else {
        
        const enemyMax = gameState.enemy.health || 100;

        
        let healAmount = -actualDamage;

        
        const actorDef = gameState.enemy;
        const opponentDef = gameState.player;
        let actorKey = Object.keys(characters).find(k => characters[k] === actorDef) ||
                       Object.keys(additionalCharacters).find(k => additionalCharacters[k] === actorDef);
        let multiplier = computeHealingMultiplier(actorDef, opponentDef, actorKey);
        if (naviaSpecial && gameState.enemy && gameState.enemy.name === 'Navia') {
            multiplier = 3;
        }

        healAmount = Math.round(healAmount * multiplier);


        
        
        
        try {
            if (gameState.stainlessBattle && gameState.enemy && gameState.enemy.name === 'Wachi') {
                healAmount = 40;
            }
            if (gameState.stainlessBattle && gameState.enemy && gameState.enemy.name === 'The Knight') {
                const pct = 0.20 + Math.random() * 0.05; 
                healAmount = Math.round(healAmount * (1 + pct));
            }
        } catch (e) {  }

        
        
        const enemyCurse = (gameState.curses && gameState.curses.enemy && gameState.curses.enemy.active) ? gameState.curses.enemy : null;
        if (enemyCurse && enemyCurse.hadHeals) {
            
            
            try {
                const enemyObj = gameState.enemy || {};
                if (enemyObj && enemyObj.woundedSprite) {
                    const originalE = enemyObj.sprite;
                    enemyObj.sprite = enemyObj.woundedSprite;
                    try { updateBattleUI(); } catch (e) {}
                    setTimeout(() => {
                        try {
                            if (enemyObj) {
                                enemyObj.sprite = originalE || enemyObj.sprite;
                                try { updateBattleUI(); } catch (err) {}
                            }
                        } catch (e) {  }
                    }, 3000);
                }
            } catch (e) {  }

            
            gameState.enemyHealth = Math.max(10, gameState.enemyHealth - healAmount);

            addToBattleLog(`${gameState.enemy.name} is CURSED! ${randomAbility.name} hurts them for ${healAmount} HP instead of healing!`);
            
        } else {
            
            if (healAmount < 16) {
                try {
                    
                    
                    const prevHP = gameState.enemyHealth;
                    gameState.enemyHealth = Math.min(enemyMax, gameState.enemyHealth + healAmount);
                    const actualApplied = gameState.enemyHealth - prevHP;
                    addToBattleLog(`${gameState.enemy.name} uses ${randomAbility.name} and heals ${actualApplied} HP!`);
                    startRegen('enemy', healAmount, randomAbility.name || '');
                } catch (e) {
                    
                    gameState.enemyHealth = Math.min(enemyMax, gameState.enemyHealth + healAmount);
                    addToBattleLog(`${gameState.enemy.name} uses ${randomAbility.name} and heals ${healAmount} HP!`);
                }
                
            } else {
                gameState.enemyHealth = Math.min(enemyMax, gameState.enemyHealth + healAmount);
                addToBattleLog(`${gameState.enemy.name} uses ${randomAbility.name} and heals ${healAmount} HP!`);
                try { clearBleed('enemy'); } catch (e) {}
                try { clearPoison('enemy'); } catch (e) {}

                
                try {
                    const cooldownTurns = (typeof randomAbility.cooldown === 'number' && randomAbility.cooldown > 0) ? Math.floor(randomAbility.cooldown) : 4;
                    if (healAmount > 30) {
                        startVulnerable('enemy', cooldownTurns, randomAbility.name || '');
                        addToBattleLog(`${gameState.enemy.name} is VULNERABLE for ${cooldownTurns} turn(s)!`);
                    }
                } catch (e) {
                    console.error('Failed to apply Vulnerable after large heal (enemy)', e);
                }

                
                try {
                    const cooldownTurns = (typeof randomAbility.cooldown === 'number' && randomAbility.cooldown > 0) ? Math.floor(randomAbility.cooldown) : 4;
                    if (healAmount > 30) {
                        startVulnerable('enemy', cooldownTurns, randomAbility.name || '');
                        addToBattleLog(`${gameState.enemy.name} is VULNERABLE for ${cooldownTurns} turn(s)!`);
                    }
                } catch (e) {
                    console.error('Failed to apply Vulnerable after large heal (enemy)', e);
                }
            }
        }

        
        try {
            if (naviaSpecial && gameState.enemy && gameState.enemy.name === 'Navia' && !gameState.undetectables?.player?.active) {
                const playerHealMax = (gameState.player && typeof gameState.player.health === 'number') ? gameState.player.health : 0;
                gameState.playerHealth = Math.min(playerHealMax || gameState.playerHealth, gameState.playerHealth + 10);
                addToBattleLog(`${gameState.player.name} recovers 10 HP from ${gameState.enemy.name}'s honeyed touch!`);
                try { updateBattleUI(); } catch (e) { }
            }
        } catch (e) { }

        
        try {
            if (gameState.enemy && gameState.enemy.name === 'Subject 192' && (randomAbility.name || '').toLowerCase() === 'cannibalism') {
                
                const reductionBase = 5;
                const reduction = Math.round(reductionBase * (multiplier > 1 ? 2 : 1));
                const prevMax = gameState.enemy.health || 1;
                const newMax = Math.max(10, prevMax - reduction);
                gameState.enemy.health = newMax;
                
                if (gameState.enemyHealth > newMax) gameState.enemyHealth = newMax;
                addToBattleLog(`${gameState.enemy.name}'s Cannibalism reduces MAX HP by ${reduction}!`);
            }
        } catch (e) {
            console.error('Subject192 Cannibalism enemy max-HP reduction failed', e);
        }
    }



    
    
    if (gameState._boomConfrontationActive && gameState.enemy?.name === '???' && randomAbility?.burnsTarget && gameState.playerHealth > 0) {
        startBurning('player', 50, '???');
    }
    if (gameState.enemy.name === 'Caldera' && randomAbility.name === 'Swan Dive' && gameState.playerHealth > 0) {
        startBurning('player', 50, 'Swan Dive');
    }

    if (randomAbility.name === 'Absolute Zero' && gameState.enemy.name === 'Gloria') startFreezing('player', 3);
    if (randomAbility.name === 'Ice Thrust' && gameState.enemy.name === 'Alba' && (gameState.abilityCooldowns?.player || []).some(cd => cd > 0)) startFreezing('player', 1);
    if (chosenIndex !== 0 && !randomAbility.roundLimited) {
        const isHeal = (randomAbility.damage || 0) < 0;
        const maxCd = isHeal ? 2 : 4;
        if (!gameState.abilityCooldowns) gameState.abilityCooldowns = { player: [], enemy: [] };

        
        if (gameState.enemy && gameState.enemy.name === 'Awareness') {
            
        } else {
            gameState.abilityCooldowns.enemy[chosenIndex] = maxCd;
        }
    }

    finishExhaustedTurn('enemy');
    if (actualDamage >= 40 && !exhaustedThisTurn) startExhausted('enemy');
    updateBattleUI();

    if (gameState.playerHealth <= 0) {
        endBattle(false);
        return;
    }

    
    if (gameState.playerShield && gameState.playerShield.active) {
        addToBattleLog(`${gameState.player.name}'s Shield fades as their turn begins.`);
        fadePlayerShield();
    }
    finishUndetectableTurn('enemy');
    finishFreezingTurn('enemy');
    gameState.turn = 'player';
    gameState.systematicAttackUsed = { player: false, enemy: false };
    
    tickCooldownsFor('player');
    updateBattleUI();
}

function clearZeroPassive() {
    
    try {
        if (window.__zeroRegenInterval) {
            clearInterval(window.__zeroRegenInterval);
            window.__zeroRegenInterval = null;
        }
    } catch (e) {  }
}

 
function setupZeroPassive() {
    try {
        
        clearZeroPassive();

        
        const playerIsZero = gameState.player && gameState.player.name === 'Zero';
        const enemyIsZero = gameState.enemy && gameState.enemy.name === 'Zero';

        
        if (!playerIsZero && !enemyIsZero) return;

        
        const zeroDef = (playerIsZero ? gameState.player : (enemyIsZero ? gameState.enemy : null));
        const passive = (zeroDef && zeroDef.passive) ? zeroDef.passive : { regenPerTick: 1, regenIntervalMs: 2000 };
        const healPerTick = Number(passive.regenPerTick) || 1;

        
        const MIN_DELAY = 0; 
        const MAX_DELAY = 100000; 

        
        const HEAL_THRESHOLD_FRAC = 0.6; 

        
        
        function computeDelayFromHpFraction(hpFrac) {
            const f = Math.max(0, Math.min(1, hpFrac));
            
            return Math.round(MAX_DELAY - ( (1 - f) * (MAX_DELAY - MIN_DELAY) ));
        }

        
        function scheduleNextTick() {
            
            window.__zeroRegenTimer = setTimeout(() => {
                try {
                    let changed = false;

                    
                    if (playerIsZero && gameState.playerHealth > 0) {
                        const maxHP = gameState.player.health || 100;
                        const hpFrac = (maxHP > 0) ? (gameState.playerHealth / maxHP) : 0;

                        if (hpFrac < HEAL_THRESHOLD_FRAC) {
                            
                            const newHP = Math.min(maxHP, gameState.playerHealth + healPerTick);
                            if (newHP !== gameState.playerHealth) {
                                gameState.playerHealth = newHP;
                                changed = true;
                            }
                        }

                        
                        const afterFrac = (maxHP > 0) ? (gameState.playerHealth / maxHP) : 0;
                        const delayForNext = computeDelayFromHpFraction(afterFrac);
                        pendingDelays.push(delayForNext);
                    }

                    
                    if (enemyIsZero && gameState.enemyHealth > 0) {
                        const maxHP = gameState.enemy.health || 100;
                        const hpFrac = (maxHP > 0) ? (gameState.enemyHealth / maxHP) : 0;

                        if (hpFrac < HEAL_THRESHOLD_FRAC) {
                            const newHP = Math.min(maxHP, gameState.enemyHealth + healPerTick);
                            if (newHP !== gameState.enemyHealth) {
                                gameState.enemyHealth = newHP;
                                changed = true;
                            }
                        }

                        const afterFrac = (maxHP > 0) ? (gameState.enemyHealth / maxHP) : 0;
                        const delayForNext = computeDelayFromHpFraction(afterFrac);
                        pendingDelays.push(delayForNext);
                    }

                    if (changed) {
                        updateBattleUI();
                    }

                    
                    if (pendingDelays.length > 0) {
                        const chosen = Math.max(MIN_DELAY, Math.min(MAX_DELAY, Math.min(...pendingDelays)));
                        pendingDelays.length = 0; 
                        
                        scheduleNextTickWithDelay(chosen);
                    } else {
                        
                        window.__zeroRegenTimer = null;
                    }
                } catch (e) {
                    
                    console.error('Zero regen tick error', e);
                    
                    scheduleNextTickWithDelay(MAX_DELAY);
                }
            }, 0); 
        }

        
        function scheduleNextTickWithDelay(ms) {
            
            if (window.__zeroRegenTimer) {
                clearTimeout(window.__zeroRegenTimer);
                window.__zeroRegenTimer = null;
            }
            window.__zeroRegenTimer = setTimeout(() => {
                try {
                    let changed = false;
                    

                    
                    if (playerIsZero && gameState.playerHealth > 0) {
                        const maxHP = gameState.player.health || 100;
                        const hpFrac = (maxHP > 0) ? (gameState.playerHealth / maxHP) : 0;
                        if (hpFrac < HEAL_THRESHOLD_FRAC) {
                            const newHP = Math.min(maxHP, gameState.playerHealth + healPerTick);
                            if (newHP !== gameState.playerHealth) {
                                gameState.playerHealth = newHP;
                                changed = true;
                            }
                        }
                    }

                    
                    if (enemyIsZero && gameState.enemyHealth > 0) {
                        const maxHP = gameState.enemy.health || 100;
                        const hpFrac = (maxHP > 0) ? (gameState.enemyHealth / maxHP) : 0;
                        if (hpFrac < HEAL_THRESHOLD_FRAC) {
                            const newHP = Math.min(maxHP, gameState.enemyHealth + healPerTick);
                            if (newHP !== gameState.enemyHealth) {
                                gameState.enemyHealth = newHP;
                                changed = true;
                            }
                        }
                    }

                    if (changed) updateBattleUI();

                    
                    const nextDelays = [];
                    if (playerIsZero && gameState.playerHealth > 0) {
                        const maxHP = gameState.player.health || 100;
                        nextDelays.push(computeDelayFromHpFraction((maxHP>0) ? (gameState.playerHealth / maxHP) : 0));
                    }
                    if (enemyIsZero && gameState.enemyHealth > 0) {
                        const maxHP = gameState.enemy.health || 100;
                        nextDelays.push(computeDelayFromHpFraction((maxHP>0) ? (gameState.enemyHealth / maxHP) : 0));
                    }

                    if (nextDelays.length > 0) {
                        const chosen = Math.max(MIN_DELAY, Math.min(MAX_DELAY, Math.min(...nextDelays)));
                        scheduleNextTickWithDelay(chosen);
                    } else {
                        
                        window.__zeroRegenTimer = null;
                    }
                } catch (e) {
                    console.error('Zero regen scheduling error', e);
                    window.__zeroRegenTimer = null;
                }
            }, ms);
        }

        
        const pendingDelays = [];

        
        const initialDelays = [];
        if (playerIsZero && gameState.playerHealth > 0) {
            const maxHP = gameState.player.health || 100;
            initialDelays.push(computeDelayFromHpFraction((maxHP>0) ? (gameState.playerHealth / maxHP) : 0));
        }
        if (enemyIsZero && gameState.enemyHealth > 0) {
            const maxHP = gameState.enemy.health || 100;
            initialDelays.push(computeDelayFromHpFraction((maxHP>0) ? (gameState.enemyHealth / maxHP) : 0));
        }

        if (initialDelays.length > 0) {
            const initial = Math.max(MIN_DELAY, Math.min(MAX_DELAY, Math.min(...initialDelays)));
            
            scheduleNextTickWithDelay(initial);
        }
    } catch (e) {
        console.error('Failed to setup Zero passive regen', e);
    }
}



function endBattle(playerWon) {
    
    if (gameState._battleResolved) return;
    gameState._battleResolved = true;
    for (const side of ['player', 'enemy']) {
        if (gameState.freezings?.[side]?.interval) clearInterval(gameState.freezings[side].interval);
        if (gameState.freezings?.[side]) gameState.freezings[side].active = false;
        if (window.__burningIntervals?.[side]) clearInterval(window.__burningIntervals[side]);
        if (window.__burningIntervals) window.__burningIntervals[side] = null;
        if (gameState.burnings?.[side]) gameState.burnings[side].active = false;
        if (window.__poisonIntervals?.[side]) clearInterval(window.__poisonIntervals[side]);
        if (window.__poisonIntervals) window.__poisonIntervals[side] = null;
        if (gameState.poisons?.[side]) gameState.poisons[side].active = false;
        if (window.__lifestealIntervals?.[side]) clearInterval(window.__lifestealIntervals[side]);
        if (window.__lifestealIntervals) window.__lifestealIntervals[side] = null;
        if (gameState.lifesteals?.[side]) gameState.lifesteals[side].active = false;
    }
    gameState.undetectables = { player: null, enemy: null };
    gameState.confused = { player: false, enemy: false };
    try { updateBattleUI(); } catch (e) {}
    restoreBattleAbilityArrays();
    try { stopSplitHallucination(); } catch (e) {  }

    
    try { clearZeroPassive(); } catch (e) {  }

    
    if (gameState.currentBattleMusic) {
        gameState.currentBattleMusic.pause();
        gameState.currentBattleMusic = null;
    }
    
    
    gameState.isHouseArrestBattle = false;
    gameState.primeBlitzHouseLike = false;

    if (gameState._doppelBattle && playerWon && gameState._doppelPhase === 2) {
        gameState._doppelSuppressVoices = true;
        doppelVictoryReset();
        gameState._lastBattleRewardGiven = true;
        saveGameData();
        setTimeout(() => showVictoryScreen(0), 900);
        return;
    }
    if (gameState._doppelBattle && !playerWon) { gameState._doppelSuppressVoices = true; gameState._doppelBattle = false; gameState._doppelPhase = 0; }

    
    if (playerWon && gameState._boomConfrontationActive && gameState.enemy?.name === '???') {
        window.unlockAchievement?.(3);
        gameState.hasBeatenBoomRoute = true;
        try { localStorage.setItem('unbrokenBoomRouteBeaten', '1'); } catch (e) {}
        if (typeof window.playBoomRouteFinale === 'function') {
            window.playBoomRouteFinale();
        } else {
            try { window.__BOOM_ROUTE_RESET__ = true; window.delete_void?.(); } catch (e) { location.reload(); }
        }
        return;
    }

    if (playerWon) {
        const masteredTarot = gameState.gameMode === 'complex' && gameState._tarotMasterPending != null && canMasterTarotCard(gameState._tarotMasterPending)
            ? saveMasteredTarotCard(gameState._tarotMasterPending) : false;
        if (masteredTarot) showTarotMasteredFlash();
        gameState._tarotMasterPending = null;
        gameState._lastBattleRewardGiven = true;

        
        if (!gameState._detonatorBoomVictory) try {
            const pName = (gameState.player && gameState.player.name) ? gameState.player.name : '';
            const pKey = pName ? pName.toLowerCase() : '';
            const eName = (gameState.enemy && gameState.enemy.name) ? gameState.enemy.name : '';
            const playerWinFlavor = getPlayerBattleFlavor(pName, eName, 'win');
            if (pName === 'Venomae') {
                playVoiceline('venomae', ['Caldera', 'Feathers'].includes(eName) ? 'win_bird' : 'win');
            } else if (playerWinFlavor) {
                const winAction = (pName === 'Thalia' && eName === 'Kite') ? 'win_kite' : 'win';
                playVoiceline(pKey, winAction);
            } else if (pName === 'Martial Artist' && eName === 'Split') {
                playVoiceline('martialartist', 'win_split', 'Martial Artist: And you thought *I* was the easy target?');
            } else if (pName === 'Thalia' && eName === 'Kite') {
                playVoiceline('thalia', 'win_kite', "Thalia: So much for a cop, huh?");
            } else if (pName === 'Awareness') {
                playVoiceline('awareness', 'win', "I apologize...");
            } else if (pName === 'The Roden') {
                playVoiceline('roden', 'win', "The Roden: Keep this interesting for me.");
            } else if (pName === 'Navia') {
                if (isNaviaSpecialBattle()) {
                    playVoiceline('navia', 'win_karma');
                } else {
                    playVoiceline('navia', 'win');
                }
            } else {
                playVoiceline(pKey, 'win');
            }
        } catch (e) {  }

        
        if (!gameState._detonatorBoomVictory) try {
            const eName = (gameState.enemy && gameState.enemy.name) ? gameState.enemy.name : '';
            const eKey = eName ? eName.toLowerCase() : '';
            const pName = (gameState.player && gameState.player.name) ? gameState.player.name : '';
            
            if (eName === 'Venomae') {
                playVoiceline('venomae', pName === 'Lahar' ? 'lose_bird' : 'lose');
            } else if (eName === 'Thalia' && pName === 'Kite') {
                playVoiceline('thalia', 'lose');
            } else if (eName === 'Awareness') {
                playVoiceline('awareness', 'lose', "Good job.");
            } else if (eName === 'The Roden') {
                playVoiceline('roden', 'lose', "The Roden: What... A RUSH!");
            } else if (eName === 'Navia') {
                if (!isNaviaSpecialBattle()) {
                    playVoiceline('navia', 'lose');
                }
            } else {
                playVoiceline(eKey, 'lose');
            }
        } catch (e) {  }

        
        let earnedCredits = gameState.tarotDevilActive ? 250 : (gameState.tarotHangedActive ? 200 : 50); 

        
        if (gameState.lunaInfected && gameState.lunaInfectedTarget === 'enemy') {
            earnedCredits = gameState.tarotDevilActive ? 250 : 150;
            gameState.credits += earnedCredits;
            addToBattleLog(gameState.tarotDevilActive ? 'The Devil grants +250 Credits for victory.' : 'Special reward: +150 Credits for defeating the Luna-infected enemy!');
            
            gameState.lunaInfected = false;
            gameState.lunaInfectedTarget = null;
        } else {
            
            gameState.credits += earnedCredits;
        }

        
        const playerCharKey = Object.keys(characters).find(key => characters[key] === gameState.player) || 
                             Object.keys(additionalCharacters).find(key => additionalCharacters[key] === gameState.player);
        
        if (playerCharKey && (gameState.characterLevels[playerCharKey] || gameState.tarotDevilActive)) {
            const charData = gameState.characterLevels[playerCharKey] || (gameState.characterLevels[playerCharKey] = { level: 1, exp: 0 });
            const oldLevel = charData.level;

            
            const baseVictoryExp = 25;

            
            let multiplier = 1;
            try {
                const nameCheck = (gameState.player && gameState.player.name) ? gameState.player.name : '';
                if (nameCheck === 'Maturity') {
                    multiplier = Math.max(1, Number(charData.level || 1));
                }
            } catch (e) { multiplier = 1; }

            if (gameState.tarotDevilActive) {
                const levelsGained = Math.min(5, Math.max(0, 100 - charData.level));
                charData.level += levelsGained;
                addToBattleLog('The Devil grants ' + levelsGained + ' level' + (levelsGained === 1 ? '' : 's') + ' instead of victory XP.');
            } else {
                const victoryExp = Math.round(baseVictoryExp * multiplier);
                charData.exp += victoryExp;
                const levelsGained = normalizeCharacterXP(charData);
                if (levelsGained) addToBattleLog(gameState.player.name + ' leveled up to ' + charData.level + '!');
            }
        }
        
        
        const winFlavor = getPlayerBattleFlavor(gameState.player?.name || '', gameState.enemy?.name || '', 'win');
        if (winFlavor) addFlavorBattleLog(winFlavor.text, winFlavor.tone);
        else addToBattleLog(`Victory! +${earnedCredits} Credits earned!`);
        
        
        setTimeout(() => showVictoryScreen(earnedCredits), 1500);
    } else {
        
        try {
            const pName = (gameState.player && gameState.player.name) ? gameState.player.name : '';
            const pKey = pName ? pName.toLowerCase() : '';
            const playerLossFlavor = getPlayerBattleFlavor(pName, eName, 'lose');
            if (pName === 'Venomae') {
                playVoiceline('venomae', eName === 'Lahar' ? 'lose_bird' : 'lose');
            } else if (playerLossFlavor) {
                playVoiceline(pKey, 'lose');
            } else if (pName === 'The Roden') {
                playVoiceline('roden', 'lose', "The Roden: What... A RUSH!");
            } else if (pName === 'Michael' && eName === 'UPRISER') {
                playVoiceline('michael', 'lose_upriser', "Michael: *agonized garbling noises*");
            } else if (pName === 'Navia') {
                if (!isNaviaSpecialBattle()) {
                    playVoiceline('navia', 'lose');
                }
            } else {
                playVoiceline(pKey, 'lose');
            }
        } catch (e) {  }

        
        try {
            const eName = (gameState.enemy && gameState.enemy.name) ? gameState.enemy.name : '';
            const eKey = eName ? eName.toLowerCase() : '';
            const pName = (gameState.player && gameState.player.name) ? gameState.player.name : '';
            if (eName === 'Venomae') {
                playVoiceline('venomae', ['Caldera', 'Feathers'].includes(pName) ? 'win_bird' : 'win');
            } else if (eName === 'Martial Artist' && pName === 'Split') {
                playVoiceline('martialartist', 'win_split', 'Martial Artist: And you thought *I* was the easy target?');
            } else if (eName === 'Thalia' && pName === 'Kite') {
                playVoiceline('thalia', 'win_kite');
            } else if (eName === 'The Roden') {
                playVoiceline('roden', 'win', "The Roden: Keep this interesting for me.");
            } else if (eName === 'Navia') {
                if (isNaviaSpecialBattle()) {
                    playVoiceline('navia', 'win_karma');
                } else {
                    playVoiceline('navia', 'win');
                }
            } else {
                playVoiceline(eKey, 'win');
            }
        } catch (e) {  }

        
        const lossFlavor = getPlayerBattleFlavor(gameState.player?.name || '', gameState.enemy?.name || '', 'lose');
        if (lossFlavor) addFlavorBattleLog(lossFlavor.text, lossFlavor.tone);
        setTimeout(() => showGameOverScreen(), 1500);
    }

    saveGameData(); 
}

async function showVictoryScreen(earnedCredits = 50) {
    const victoryScreen = document.createElement('div');
    victoryScreen.className = 'victory-screen' + (gameState._detonatorBoomVictory ? ' detonator-boom-win' : '');
    victoryScreen.innerHTML = `
        <div class="victory-content">
            <div class="victory-title">VICTORY</div>
            <div class="victory-subtitle">${gameState._detonatorBoomVictory ? 'You win.' : 'You have conquered the Void!'}</div>
            <div class="victory-stats">
                <div class="victory-stat">
                    <span class="stat-label">Credits Earned:</span>
                    <span class="stat-value">+${earnedCredits}</span>
                </div>
                <div class="victory-stat">
                    <span class="stat-label">Total Credits:</span>
                    <span class="stat-value">${gameState.credits}</span>
                </div>
            </div>
            <div class="victory-actions">
                <!-- VISIT US button may be injected to the left of REMATCH based on chance logic -->
                <div id="victory-visit-placeholder" style="display:inline-block;"></div>
                <button class="victory-btn rematch-btn" onclick="location.reload()">REMATCH</button>
            </div>
        </div>
        <div class="victory-particles"></div>
    `;
    
    document.body.appendChild(victoryScreen);
    
    
    try {
        const player = gameState.player || {};
        const playerKey = (player.name || '').toString();
        const isHigherPlane = !!(player && player.higherPlane);
        const isAwareness = playerKey === 'Awareness';
        const lunaInfected = !!(gameState.lunaInfected && gameState.lunaInfectedTarget === 'enemy'); 
        const hpFrac = (gameState.playerHealth && gameState.playerBattleMax) ? (gameState.playerHealth / gameState.playerBattleMax) : 1;
        const isLowHP = hpFrac < 0.10;
        
        let isBrawnOtherThanAwareness = false;
        try {
            const cls = classifyCharacterByHealing(player, (playerKey || '').toLowerCase());
            if (typeof cls === 'string') {
                const main = cls.split(';')[0].trim().toUpperCase();
                if (main === 'BRAWN' && !isAwareness) isBrawnOtherThanAwareness = true;
            }
        } catch (e) {  }

        
        let chance = 0;
        const unlockedCount = (gameState.unlockedCharacters || []).length;

        
        let blocker2Present = false;
        try {
            try {
                const headResp = await fetch('blocker2.txt', { method: 'HEAD' });
                if (headResp && headResp.ok) blocker2Present = true;
            } catch (headErr) {
                try {
                    const getResp = await fetch('blocker2.txt', { method: 'GET' });
                    if (getResp && getResp.ok) blocker2Present = true;
                } catch (getErr) {
                    
                }
            }
        } catch (e) {
            blocker2Present = false;
        }

        if (!blocker2Present && unlockedCount >= 10) {
            if (isLowHP || isBrawnOtherThanAwareness) {
                chance = 1.0; 
            } else if (lunaInfected) {
                chance = 0.65;
            } else if (isAwareness) {
                chance = 1/5;
            } else if (isHigherPlane) {
                chance = 1/15;
            } else {
                chance = 1/20;
            }
        } else {
            
            chance = 0;
        }

        
        const roll = Math.random();
        if (roll <= chance) {
            
            const visitBtn = document.createElement('button');
            visitBtn.textContent = 'VISIT US!';
            visitBtn.className = 'victory-btn visit-btn';
            visitBtn.style.background = 'linear-gradient(45deg,#FF8C00,#0E6A2B)'; 
            visitBtn.style.color = '#000';
            visitBtn.style.border = 'none';
            visitBtn.style.padding = '0.6rem 1rem';
            visitBtn.style.fontFamily = 'Orbitron, monospace';
            visitBtn.style.fontWeight = '900';
            visitBtn.style.cursor = 'pointer';
            visitBtn.style.borderRadius = '8px';
            visitBtn.style.marginRight = '0.6rem';
            visitBtn.addEventListener('click', async () => {
                try {
                    
                    document.querySelectorAll('body > *').forEach(el => {
                        try { el.remove(); } catch (e) {}
                    });
                } catch (e) {}
                
                document.body.style.background = '#000';
                
                try {
                    const mod = await import(new URL('friends.js', document.baseURI));
                    if (mod && typeof mod.default === 'function') mod.default();
                } catch (err) {
                    console.error('Failed to load friends.js', err);
                }
            });

            
            const ph = victoryScreen.querySelector('#victory-visit-placeholder');
            if (ph) ph.appendChild(visitBtn);
        }
    } catch (e) {
        console.error('Victory visit button logic failed', e);
    }
    
    setTimeout(() => {
        victoryScreen.classList.add('active');
        createVictoryParticles();
    }, 100);
}

function showGameOverScreen() {
    const boomRouteLoss = typeof boomRouteIsActive === 'function' && boomRouteIsActive();
    const boomRouteTaunts = ['PATHETIC.', 'FAILURE.', 'NOT WORTH MY TIME.', 'EMBARRASSING.', 'YOU WERE NEVER A THREAT.', 'HOW DISAPPOINTING.'];
    const gameOverMessage = boomRouteLoss
        ? boomRouteTaunts[Math.floor(Math.random() * boomRouteTaunts.length)]
        : "There's always next time...";
    const gameOverScreen = document.createElement('div');
    gameOverScreen.className = 'game-over-screen';
    gameOverScreen.innerHTML = `
        <div class="game-over-content">
            <div class="game-over-title">GAME OVER</div>
            <div class="game-over-subtitle ${boomRouteLoss ? 'boom-route-loss-message' : ''}">${gameOverMessage}</div>
            <div class="game-over-stats">
                <div class="game-over-stat">
                    <span class="stat-label">Final Credits:</span>
                    <span class="stat-value">${gameState.credits}</span>
                </div>
            </div>
            <div class="game-over-actions">
                <button class="game-over-btn retry-btn" onclick="location.reload()">TRY AGAIN</button>
            </div>
        </div>
        <div class="game-over-glitch"></div>
    `;
    
    document.body.appendChild(gameOverScreen);
    
    
    setTimeout(() => {
        gameOverScreen.classList.add('active');
        startGlitchEffect();
    }, 100);
}

function createVictoryParticles() {
    const particlesContainer = document.querySelector('.victory-particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'victory-particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 2 + 's';
        particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
        particlesContainer.appendChild(particle);
    }
}

function startGlitchEffect() {
    const glitchElement = document.querySelector('.game-over-glitch');
    if (!glitchElement) return;
    
    let glitchInterval = setInterval(() => {
        glitchElement.style.opacity = Math.random() * 0.3;
        glitchElement.style.transform = `translate(${Math.random() * 4 - 2}px, ${Math.random() * 4 - 2}px)`;
    }, 100);
    
    
    setTimeout(() => {
        clearInterval(glitchInterval);
        glitchElement.style.opacity = 0;
    }, 3000);
}

function showShop() {
    
    try {
        
        showScreen('shop');
        
        try {
            if (gameState) {
                delete gameState._higherPlaneCached;
                delete gameState._shopSessionActive;
            }
        } catch (e) {  }
        updateShopUI();
        initShopButtons();



    } catch (err) {
        console.error('showShop error (inlined):', err);
    }
}

function updateShopUI() {
    const creditsDisplay = document.getElementById('credits-display');
    if (creditsDisplay) {
        creditsDisplay.textContent = `Credits: ${gameState.credits}`;
    }
    const shopSubText = document.getElementById('shop-sub-text');
    if (shopSubText) {
        try {
            const allDefs = { ...characters, ...additionalCharacters };
            const nonSHS = Object.keys(allDefs).filter(k => {
                if (k === 'broken' || k === 'zero') return false;
                if (allDefs[k] && allDefs[k].shs) return false;
                return true;
            });
            const unlocked = (gameState && Array.isArray(gameState.unlockedCharacters)) ? gameState.unlockedCharacters : [];
            const nonSHSUnlocked = nonSHS.filter(k => unlocked.includes(k));
            const total = nonSHS.length;
            const owned = nonSHSUnlocked.length;
            const pct = total > 0 ? owned / total : 0;

            const allUnlocked = nonSHS.every(k => unlocked.includes(k));
            if (allUnlocked) {
                shopSubText.style.display = 'none';
            } else {
                shopSubText.style.display = '';
                const brokenStillLocked = !unlocked.includes('broken');
                const allNonBrokenUnlocked = brokenStillLocked && nonSHS.every(k => k === 'broken' || unlocked.includes(k));
                if (brokenStillLocked && allNonBrokenUnlocked) {
                    shopSubText.textContent = "DON'T.";
                } else if (pct >= 0.75) {
                    shopSubText.textContent = 'I do not want you to buy all the characters; just have fun.';
                } else if (pct >= 0.50) {
                    shopSubText.textContent = 'i dont want you to buy all the characters';
                } else {
                    shopSubText.textContent = 'i dont want you to buy all the characters, just have fun!!';
                }
            }
        } catch (e) {
            shopSubText.textContent = 'i dont want you to buy all the characters, just have fun!!';
        }
    }

    
    const titleCreditsDisplay = document.getElementById('credits-display-title');
    if (titleCreditsDisplay) {
        titleCreditsDisplay.textContent = `Credits: ${gameState.credits}`;
    }

    
    try {
        const hasWachi = Array.isArray(gameState.unlockedCharacters) && gameState.unlockedCharacters.includes('wachi');
        if (hasWachi && additionalCharacters && additionalCharacters.quinn) {
            additionalCharacters.quinn.higherPlaneChancePercent = 100;
        }
    } catch (e) {
        console.error('Failed to ensure Quinn chance update', e);
    }

    
    try {
        if (!gameState._shopSessionActive) {
            gameState._shopSessionActive = true;
            gameState._higherPlaneCached = gameState._higherPlaneCached || {};
        } else {
            gameState._higherPlaneCached = gameState._higherPlaneCached || {};
        }
    } catch (e) {
        gameState._shopSessionActive = true;
        gameState._higherPlaneCached = gameState._higherPlaneCached || {};
    }

    
    const shopGrid = document.querySelector('.shop-grid');
    if (shopGrid) {
        const items = Array.from(shopGrid.querySelectorAll('.shop-item'));
        const normal = items.filter(i => !i.dataset.higherPlane);
        const higher = items.filter(i => i.dataset.higherPlane);
        
        normal.sort((a, b) => {
            const aBase = parseInt(a.getAttribute('data-base-price') || a.dataset.price || '0');
            const bBase = parseInt(b.getAttribute('data-base-price') || b.dataset.price || '0');
            return aBase - bBase;
        }).forEach(item => shopGrid.appendChild(item));
        
        higher.forEach(item => shopGrid.appendChild(item));
    }

    const shopItems = document.querySelectorAll('.shop-item');

    
    
    const higherPlaneItems = Array.from(shopItems).filter(i => i.dataset.higherPlane === 'true' && !(gameState.unlockedCharacters || []).includes(i.dataset.character));

    
    let selectedHigherKey = null;

    shopItems.forEach(item => {
        const characterKey = item.dataset.character;
        
        if (!item.hasAttribute('data-base-price')) {
            
            item.setAttribute('data-base-price', item.dataset.price || '');
        }
        
        const basePriceAttr = item.getAttribute('data-base-price');
        const basePrice = basePriceAttr === null || basePriceAttr === '' ? NaN : parseInt(basePriceAttr);
        const buyButton = item.querySelector('.buy-button');
        const priceEl = item.querySelector('.price');

        
        if (gameState.unlockedCharacters.includes(characterKey)) {
            item.style.display = 'none';
            return;
        }

        
        if (item.dataset.higherPlane === 'true') {
            
            if (selectedHigherKey && characterKey !== selectedHigherKey) {
                item.dataset.price = 'Infinity';
                if (priceEl) priceEl.textContent = 'FEELING LUCKY?';
                if (buyButton) {
                    buyButton.textContent = 'NOT AVAILABLE';
                    buyButton.disabled = true;
                    buyButton.style.background = 'rgba(255,255,255,0.04)';
                }
                return;
            }

            
            const charDef = (additionalCharacters && additionalCharacters[characterKey]) || (characters && characters[characterKey]);
            
            let chance = 0;
            if (characterKey === 'caldera') {
                const base = 20;
                const bonusPer = 2;
                const deps = ['ayako','drew','wonder','juliet','kitten','jaquavius','charlie','kc'];
                try {
                    const unlocked = (gameState && Array.isArray(gameState.unlockedCharacters)) ? gameState.unlockedCharacters : [];
                    let count = 0;
                    for (const d of deps) if (unlocked.includes(d)) count++;
                    chance = Math.min(100, base + (count * bonusPer));
                } catch (e) {
                    chance = base;
                }
            } else if (characterKey === 'michael') {
                const base = 5;
                const bonusPer = 2;
                try {
                    const allDefs = { ...characters, ...additionalCharacters };
                    const unlocked = (gameState && Array.isArray(gameState.unlockedCharacters)) ? gameState.unlockedCharacters : [];
                    let count = 0;
                    for (const k of unlocked) {
                        const d = allDefs[k];
                        if (d && d.higherPlane) count++;
                    }
                    chance = Math.min(100, base + (count * bonusPer));
                } catch (e) {
                    chance = base;
                }
            } else if (characterKey === 'myles') {
                const base = 2;
                const oneBonus = 5;
                const bothBonus = 70;
                try {
                    const unlocked = (gameState && Array.isArray(gameState.unlockedCharacters)) ? gameState.unlockedCharacters : [];
                    const hasCaldera = unlocked.includes('caldera');
                    const hasAlba = unlocked.includes('alba');
                    chance = (hasCaldera && hasAlba) ? bothBonus : ((hasCaldera || hasAlba) ? oneBonus : base);
                } catch (e) {
                    chance = base;
                }
            } else if (characterKey === 'gloria') {
                const unlocked = Array.isArray(gameState.unlockedCharacters) ? gameState.unlockedCharacters : [];
                let hollowUnlocked = [];
                try {
                    const hollowSave = JSON.parse(localStorage.getItem('hollowgreen_save') || '{}');
                    hollowUnlocked = Array.isArray(hollowSave.hollowUnlocked) ? hollowSave.hollowUnlocked : [];
                } catch (e) {}
                let finalFightBeaten = false;
                try {
                    finalFightBeaten = localStorage.getItem('finalFightCompleted') === 'true';
                } catch (e) {}
                const creditBonus = Math.floor(Math.max(0, Number(gameState.credits) || 0) / 54) * 3;
                chance = (unlocked.includes('emery') ? 3 : 0)
                    + (finalFightBeaten ? 6 : 0)
                    + (hollowUnlocked.includes('emery') ? 15 : 0)
                    + (hollowUnlocked.includes('carol') ? 25 : 0)
                    + (unlocked.includes('wachi') ? 12 : 0)
                    + creditBonus;
                chance = Math.min(100, chance);
            } else {
                chance = (charDef && typeof charDef.higherPlaneChancePercent === 'number') ? charDef.higherPlaneChancePercent : 0;
            }

            
            if (characterKey === 'broken') {
                const allDefs = { ...characters, ...additionalCharacters };
                
                const allKeys = Object.keys(allDefs).filter(k => {
                    if (k === 'broken' || k === 'zero') return false;
                    const def = allDefs[k];
                    
                    if (!def) return false;
                    
                    if (def.shs) return false;
                    return true;
                });
                const hasAllOthers = allKeys.every(k => gameState.unlockedCharacters.includes(k));
                chance = hasAllOthers ? 50 : 0;
            }

            
            try {
                const cache = gameState._higherPlaneCached = gameState._higherPlaneCached || {};
                let cached = cache.hasOwnProperty(characterKey) ? cache[characterKey] : null;
                if (cached === null) {
                    const roll = Math.random() * 100;
                    cached = { free: (roll <= chance) };
                    cache[characterKey] = cached;
                }

                if (cached.free) {
                    item.dataset.price = '0';
                    if (priceEl) priceEl.textContent = 'FEELING LUCKY?';
                    if (buyButton) {
                        buyButton.textContent = 'FREE - CLAIM';
                        buyButton.disabled = false;
                        buyButton.style.background = 'linear-gradient(45deg, #FFD700, #FFA500)';
                    }
                } else {
                    item.dataset.price = 'Infinity';
                    if (priceEl) priceEl.textContent = 'FEELING LUCKY?';
                    if (buyButton) {
                        buyButton.textContent = 'NOT AVAILABLE';
                        buyButton.disabled = true;
                        buyButton.style.background = 'rgba(255,255,255,0.04)';
                    }
                }
            } catch (e) {
                
                const roll = Math.random() * 100;
                if (roll <= chance) {
                    item.dataset.price = '0'; 
                    if (priceEl) priceEl.textContent = 'FEELING LUCKY?';
                    if (buyButton) {
                        buyButton.textContent = 'FREE - CLAIM';
                        buyButton.disabled = false;
                        buyButton.style.background = 'linear-gradient(45deg, #FFD700, #FFA500)';
                    }
                } else {
                    item.dataset.price = 'Infinity';
                    if (priceEl) priceEl.textContent = 'FEELING LUCKY?';
                    if (buyButton) {
                        buyButton.textContent = 'NOT AVAILABLE';
                        buyButton.disabled = true;
                        buyButton.style.background = 'rgba(255,255,255,0.04)';
                    }
                }
            }
        } else {
            
            const price = Number.isNaN(basePrice) ? parseInt(item.dataset.price || '0') : basePrice;
            if (!Number.isNaN(price) && gameState.credits >= price) {
                const isFreeStarterRecovery = price === 0 && ['cupiditas', 'kite', 'subject192'].includes(characterKey);
                buyButton.textContent = isFreeStarterRecovery ? 'CLAIM' : 'BUY';
                buyButton.disabled = false;
                buyButton.style.background = 'rgba(255, 215, 0, 0.2)';
                priceEl.textContent = isFreeStarterRecovery ? 'FREE' : `${price} Credits`;
                
                item.dataset.price = String(price);
            } else {
                buyButton.textContent = 'INSUFFICIENT CREDITS';
                buyButton.disabled = true;
                buyButton.style.background = 'rgba(255, 0, 0, 0.2)';
                priceEl.textContent = `${price} Credits`;
                item.dataset.price = String(price);
            }
        }
    });
}


function checkAllUnlockedAndTriggerEasterEgg() {
    try {
        
        const titleScreen = document.getElementById('title-screen');
        if (!titleScreen || !titleScreen.classList.contains('active')) return;

        
        const hasBroken = (gameState.unlockedCharacters || []).includes('broken');

        if (hasBroken) {
            
            
            const idsToHide = ['start-game', 'characters-button', 'shop-button', 'extras-button', 'credits-display-title', 'business-button', 'mechanics-button', 'update-notice'];
            idsToHide.forEach(id => {
                const el = document.getElementById(id);
                if (el) {
                    el.style.transition = 'opacity 0.6s ease';
                    el.style.opacity = '0';
                    
                    setTimeout(() => {
                        try { el.style.display = 'none'; } catch (e) {  }
                    }, 650);
                }
            });

            
            const pageTitleEl = document.querySelector('.title');
            if (pageTitleEl) {
                pageTitleEl.style.transition = 'opacity 0.6s ease';
                pageTitleEl.style.opacity = '0';
                setTimeout(() => {
                    try { pageTitleEl.style.display = 'none'; } catch (e) {  }
                }, 650);
            }

            
            const subtitleEl = titleScreen?.querySelector('.subtitle') || document.querySelector('.subtitle');
            if (subtitleEl) {
                subtitleEl.style.transition = 'opacity 0.6s ease';
                subtitleEl.style.opacity = '0';
                setTimeout(() => {
                    try { subtitleEl.style.display = 'none'; } catch (e) {  }
                }, 650);
            }

            
            try {
                document.title = '...';
            } catch (e) {  }

            
            const container = titleScreen?.querySelector('.container');
            if (container && !document.getElementById('easter-egg-button')) {
                const btn = document.createElement('button');
                btn.id = 'easter-egg-button';
                btn.textContent = 'SOMETHING NEW';
                btn.className = 'game-button';
                
                btn.style.position = 'fixed';
                
                btn.style.bottom = 'max(env(safe-area-inset-bottom, 12px), 6%)';
                btn.style.left = '50%';
                btn.style.transform = 'translateX(-50%)';
                btn.style.zIndex = '12000';
                
                btn.style.minWidth = '180px';
                btn.style.maxWidth = '520px';
                btn.style.width = 'min(70%, 520px)';
                btn.style.opacity = '0';
                btn.style.transition = 'opacity 0.45s ease, transform 0.35s ease';
                document.body.appendChild(btn);
                
                setTimeout(() => {
                    btn.style.opacity = '1';
                }, 120);

                
                btn.addEventListener('click', () => {
                    addToBattleLog('A new presence stirs within the Void...');

                    
                    import(new URL('final_fight.js', document.baseURI)).then(module => {
                        try {
                            
                            if (typeof module.default === 'function') {
                                module.default();
                            }
                        } catch (e) {
                            console.error('final_fight module loaded but failed to execute:', e);
                        }
                    }).catch(err => {
                        console.error('Failed to load final_fight.js', err);
                        addToBattleLog('Something failed to awaken...');
                    });

                    
                    const title = document.querySelector('.title');
                    if (title) {
                        
                        title.style.display = 'block';
                        title.style.opacity = '0';
                        
                        title.animate([
                            { transform: 'scale(1)', opacity: 0 },
                            { transform: 'scale(1.02)', opacity: 1 },
                            { transform: 'scale(1)', opacity: 0 }
                        ], { duration: 700, iterations: 1, easing: 'ease-in-out' });
                        
                        setTimeout(() => {
                            try { title.style.display = 'none'; } catch (e) {  }
                        }, 700);
                    }
                });
            }
        }
    } catch (e) {
        console.error('Easter-egg check failed', e);
    }
}

function buyCharacter(characterKey, price) {
    
    if (price === Infinity || price === 'Infinity' || price === 'inf') return;

    const numericPrice = Number(price);

    if (!gameState.unlockedCharacters.includes(characterKey) && !isNaN(numericPrice) && gameState.credits >= numericPrice) {
        gameState.credits -= numericPrice;
        gameState.unlockedCharacters.push(characterKey);
        
        
        if (!gameState.characterLevels[characterKey]) {
            gameState.characterLevels[characterKey] = { level: 1, exp: 0 };
        }
        
        
        if (!gameState.purchasedCharacters) {
            gameState.purchasedCharacters = [];
        }
        gameState.purchasedCharacters.push(characterKey);
        
        
        const characterToAdd = additionalCharacters[characterKey] || characters[characterKey];
        if (characterToAdd) {
            characters[characterKey] = characterToAdd;
        }
        
        
        try {
            if (Array.isArray(gameState.higherPlaneFree)) {
                const idx = gameState.higherPlaneFree.indexOf(characterKey);
                if (idx !== -1) gameState.higherPlaneFree.splice(idx, 1);
            }
        } catch (e) {}

        saveGameData(); 
        updateShopUI();
        addToBattleLog(`${characterToAdd.name} unlocked!`);
        
        
        if (characterKey === 'broken') {
            setTimeout(() => { location.reload(); }, 400);
        }
        
        checkAllUnlockedAndTriggerEasterEgg();
        return;
    }

    
    if (!gameState.unlockedCharacters.includes(characterKey) && Number(price) === 0) {
        
        gameState.unlockedCharacters.push(characterKey);
        if (!gameState.characterLevels[characterKey]) gameState.characterLevels[characterKey] = { level: 1, exp: 0 };
        if (!gameState.purchasedCharacters) gameState.purchasedCharacters = [];
        gameState.purchasedCharacters.push(characterKey);
        const characterToAdd = additionalCharacters[characterKey] || characters[characterKey];
        if (characterToAdd) characters[characterKey] = characterToAdd;
        saveGameData();
        updateShopUI();
        addToBattleLog(`${characterToAdd.name} unlocked for free!`);
        
        
        checkAllUnlockedAndTriggerEasterEgg();
    }

    
    if (typeof updateCreateButtonState === 'function') {
        try { updateCreateButtonState(); } catch (e) {  }
    }
}

function addToBattleLog(message) {
    battleLog.innerHTML = '';
    gameState.battleLog = [message];
    
    const logEntry = document.createElement('div');
    logEntry.textContent = message;
    logEntry.style.marginBottom = '0.5rem';
    logEntry.style.padding = '0.3rem';
    logEntry.style.borderLeft = '2px solid #FFD700';
    logEntry.style.paddingLeft = '0.5rem';
    battleLog.appendChild(logEntry);
    
    
    battleLog.scrollTop = battleLog.scrollHeight;
    
    setTimeout(() => {
        logEntry.style.opacity = '0';
        logEntry.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            if (logEntry.parentNode) {
                logEntry.remove();
            }
        }, 500);
    }, 3000);
}


function addFlavorBattleLog(message, tone = 'blue') {
    try {
        battleLog.innerHTML = '';
        gameState.battleLog = [message];
        const entry = document.createElement('div');
        entry.textContent = message;
        entry.style.marginBottom = '0.5rem';
        entry.style.padding = '0.4rem';
        entry.style.borderLeft = tone === 'ira' ? '3px solid #b56be8' : '3px solid #48aaff';
        entry.style.paddingLeft = '0.6rem';
        entry.style.fontWeight = '900';
        entry.style.fontSize = '1.05rem';
        if (tone === 'ira') {
            entry.style.backgroundImage = 'linear-gradient(to bottom, #a64de0 0%, #ffffff 100%)';
            entry.style.backgroundClip = 'text';
            entry.style.webkitBackgroundClip = 'text';
            entry.style.color = 'transparent';
            entry.style.webkitTextFillColor = 'transparent';
        } else {
            entry.style.color = '#48aaff';
        }
        battleLog.appendChild(entry);
        battleLog.scrollTop = battleLog.scrollHeight;
        setTimeout(() => {
            entry.style.opacity = '0';
            entry.style.transition = 'opacity 0.5s ease';
            setTimeout(() => { if (entry.parentNode) entry.remove(); }, 500);
        }, 3000);
    } catch (e) { console.error('addFlavorBattleLog error', e); }
}

function getPlayerBattleFlavor(playerName, enemyName, moment) {
    if (moment === 'intro') {
        if (playerName === 'Thalia') return { text: enemyName === 'Kite' ? "Don't hold back, alright?" : 'Have fun, my little puppet~!', tone: 'blue' };
        if (playerName === 'Twylight') return { text: 'Have fun, my little puppet~!', tone: 'blue' };
        if (playerName === 'Split' && enemyName === 'Twylight') return { text: 'Give up.', tone: 'blue' };
        if (playerName === 'Split' && enemyName === 'Martial Artist') return { text: 'Heh. Have fun, Splitty~!', tone: 'blue' };
        if (playerName === 'Ira') {
            if (enemyName === 'Awareness') return { text: '...', tone: 'ira' };
            if (enemyName === 'Libido') return { text: 'LUST will get her nowhere; show her that.', tone: 'ira' };
            if (enemyName === 'Cupiditas') return { text: 'Greed pun.', tone: 'ira' };
            return { text: 'Make them feel your WRATH.', tone: 'ira' };
        }
    }
    if (moment === 'win') {
        if (playerName === 'Thalia' && enemyName === 'Kite') return { text: "That's what I'm talking about!", tone: 'blue' };
        if (playerName === 'Thalia' || playerName === 'Twylight') return { text: 'Congratulations!', tone: 'blue' };
        if (playerName === 'Ira') return { text: 'Good job.', tone: 'ira' };
    }
    if (moment === 'lose' && playerName === 'Thalia' && enemyName === 'Kite') {
        return { text: 'Even a broken clock is right twice a day!', tone: 'blue' };
    }
    return null;
}

function addPersistentBattleLog(message) {
    try {
        
        gameState.battleLog = gameState.battleLog || [];
        gameState.battleLog.push(message);

        const logEntry = document.createElement('div');
        logEntry.textContent = message;
        logEntry.style.marginBottom = '0.5rem';
        logEntry.style.padding = '0.4rem';
        logEntry.style.borderLeft = '3px solid #FFB74D';
        logEntry.style.paddingLeft = '0.6rem';
        logEntry.style.background = 'rgba(255, 215, 0, 0.03)';
        logEntry.style.fontWeight = '800';
        
        battleLog.appendChild(logEntry);
        battleLog.scrollTop = battleLog.scrollHeight;
    } catch (e) {
        console.error('addPersistentBattleLog error', e);
    }
}


function tickCooldownsFor(side) {
    if (!gameState.abilityCooldowns || !gameState.abilityCooldowns[side]) return;
    const heldShieldCooldown = side === 'player' && gameState.playerShieldCooldownPending
        ? gameState.playerShieldCooldownIndex
        : -1;
    for (let i = 0; i < gameState.abilityCooldowns[side].length; i++) {
        if (i === heldShieldCooldown) continue;
        if (gameState.abilityCooldowns[side][i] > 0) {
            if (gameState.freezings?.[side]?.active && gameState.freezings[side].locked.includes(i)) continue;
            gameState.abilityCooldowns[side][i] = Math.max(0, gameState.abilityCooldowns[side][i] - 1);
        }
    }
    if (side === 'player' && gameState.playerShieldCooldownPending) {
        gameState.playerShieldCooldownPending = false;
        gameState.playerShieldCooldownIndex = -1;
    }

    
    updateBattleUI();

    
    try {
        gameState.curses = gameState.curses || { player: null, enemy: null };
        if (gameState.curses[side] && gameState.curses[side].active && typeof gameState.curses[side].turns === 'number') {
            gameState.curses[side].turns = Math.max(0, gameState.curses[side].turns - 1);
            if (gameState.curses[side].turns <= 0) {
                
                gameState.curses[side].active = false;
                gameState.curses[side] = null;
                
                if (side === 'player') addToBattleLog(`${gameState.player.name} is no longer CURSED.`);
                else addToBattleLog(`${gameState.enemy.name} is no longer CURSED.`);
            } else {
                
                
            }
            
            updateBattleUI();
        }
    } catch (e) {  }

    
    try {
        gameState.vulnerable = gameState.vulnerable || { player: null, enemy: null };
        const vuln = gameState.vulnerable[side];
        if (vuln && vuln.active && typeof vuln.turns === 'number') {
            vuln.turns = Math.max(0, vuln.turns - 1);
            if (vuln.turns <= 0) {
                
                vuln.active = false;
                gameState.vulnerable[side] = null;
                
                try {
                    if (gameState.effects && Array.isArray(gameState.effects[side])) {
                        const idx = gameState.effects[side].indexOf('VULNERABLE');
                        if (idx !== -1) gameState.effects[side].splice(idx, 1);
                    }
                } catch (ee) {  }
                if (side === 'player') addToBattleLog(`${gameState.player.name} is no longer VULNERABLE.`);
                else addToBattleLog(`${gameState.enemy.name} is no longer VULNERABLE.`);
            } else {
                
                
            }
            updateBattleUI();
        }
    } catch (e) {
        console.error('Failed to tick Vulnerable counters', e);
    }

    
    try {
        gameState.karmas = gameState.karmas || { player: null, enemy: null };
        const km = gameState.karmas[side];
        if (km && km.active && typeof km.turns === 'number') {
            km.turns = Math.max(0, km.turns - 1);
            if (km.turns <= 0) {
                km.active = false;
                gameState.karmas[side] = null;
                if (side === 'player') addToBattleLog(`${gameState.player.name} is no longer KARMA'd.`);
                else addToBattleLog(`${gameState.enemy.name} is no longer KARMA'd.`);
            }
            updateBattleUI();
        }
    } catch (e) {  }
}


function initShopButtons() {
    const buyButtons = document.querySelectorAll('.buy-button');
    buyButtons.forEach(button => {
        const shopItem = button.closest('.shop-item');
        if (!shopItem) return;

        
        if (shopItem.dataset.shopListenerAttached === '1') return;
        shopItem.dataset.shopListenerAttached = '1';

        const characterKey = shopItem.dataset.character;

        
        
        button.addEventListener('click', () => {
            
            const raw = shopItem.dataset.price;
            const numeric = (raw === undefined || raw === null || raw === '') ? NaN : Number(raw);

            
            if (!isFinite(numeric)) {
                
                updateShopUI();
                return;
            }

            
            buyCharacter(characterKey, numeric);

            
            updateShopUI();
        });
    });
}

 
 window.showShop = showShop;
 window.startBattle = startBattle;


window.characters = characters;
window.additionalCharacters = additionalCharacters;

  
 init();

 
 
 window.stopMusicForVoid = function stopMusicForVoid() {
     try {
         if (!window.__VOID_ACTIVE__) return;
         
         const handles = [
             '__finalFightBGM',
             '__deanBGM',
             '__previewAudio',
             'currentBattleMusic',
             '__deanBGM', 
             '__finalFightBGM'
         ];
         handles.forEach(k => {
             try {
                 const a = window[k];
                 if (a && typeof a.pause === 'function') {
                     try { a.pause(); } catch (e) {}
                 }
                 try { if (a) { a.currentTime = 0; } } catch (e) {}
                 try { if (a) { a.src = ''; } } catch (e) {}
             } catch (e) {}
         });

         
         try {
             document.querySelectorAll('audio, video').forEach(m => {
                 try { m.pause(); } catch (e) {}
                 try { m.currentTime = 0; } catch (e) {}
                 try { m.removeAttribute && m.removeAttribute('src'); } catch (e) {}
                 try { m.load && m.load(); } catch (e) {}
             });
         } catch (e) {}

         
         try { window.__finalFightBGM = null; } catch (e) {}
         try { window.__deanBGM = null; } catch (e) {}
         try { window.__previewAudio = null; } catch (e) {}
         try { window.gameState && (window.gameState.currentBattleMusic = null); } catch (e) {}
     } catch (e) {
         console.error('stopMusicForVoid error', e);
     }
 };
 
 (function initVoicelines() {
     const isBoomRouteOn = () => {
         try { return window.__detonatorRouteActive || localStorage.getItem('unbrokenDetonatorEnding') === '1'; }
         catch (e) { return !!window.__detonatorRouteActive; }
     };
     
     try {
         const saved = localStorage.getItem('voicelinesEnabled');
         window.voicelinesEnabled = !isBoomRouteOn() && saved === 'true';
     } catch (e) {
         window.voicelinesEnabled = false;
     }

     
     window.toggleVoicelines = function (val) {
         if (isBoomRouteOn()) {
             window.voicelinesEnabled = false;
             return false;
         }
         try {
             if (typeof val === 'boolean') window.voicelinesEnabled = val;
             else window.voicelinesEnabled = !window.voicelinesEnabled;
             localStorage.setItem('voicelinesEnabled', window.voicelinesEnabled ? 'true' : 'false');
         } catch (e) {
             window.voicelinesEnabled = !!window.voicelinesEnabled;
         }
         return window.voicelinesEnabled;
     };

     
     function ensureSubtitleEl() {
         let el = document.getElementById('voiceline-subtitle');
         if (!el) {
             el = document.createElement('div');
             el.id = 'voiceline-subtitle';
             el.style.position = 'fixed';
             el.style.left = '50%';
             el.style.bottom = '10%';
             el.style.transform = 'translateX(-50%)';
             el.style.zIndex = '40050';
             el.style.padding = '0.5rem 0.9rem';
             el.style.borderRadius = '8px';
             el.style.background = 'rgba(0,0,0,0.75)';
             el.style.color = '#FFD700';
             el.style.fontFamily = 'Orbitron, monospace';
             el.style.fontWeight = '800';
             el.style.fontSize = '1rem';
             el.style.pointerEvents = 'none';
             el.style.opacity = '0';
             el.style.transition = 'opacity 220ms ease';
             document.body.appendChild(el);
         }
         return el;
     }

     
     function showSubtitle(text, duration = 1800) {
        try {
            const el = ensureSubtitleEl();
            
            const owner = Symbol('subtitleOwner');
            el._owner = owner;

            el.textContent = text;
            el.style.opacity = '1';

            
            clearTimeout(el._hideTimeout);
            el._hideTimeout = setTimeout(() => {
                try {
                    if (el._owner === owner) {
                        el.style.opacity = '0';
                        el._owner = null;
                    }
                } catch (e) {
                    try { el.style.opacity = '0'; } catch (_) {}
                    el._owner = null;
                }
            }, duration);
        } catch (e) {}
    }

     
     
     
     window.__voicelineState = window.__voicelineState || {
         currentAudio: null,
         currentKey: null,
         currentPriority: 0
     };

     
     function ensureSubtitleContainer() {
         let container = document.getElementById('voiceline-subtitles');
         if (!container) {
             container = document.createElement('div');
             container.id = 'voiceline-subtitles';
             container.style.position = 'fixed';
             container.style.left = '50%';
             container.style.bottom = '8%';
             container.style.transform = 'translateX(-50%)';
             container.style.zIndex = '40050';
             container.style.display = 'flex';
             container.style.flexDirection = 'column';
             container.style.gap = '6px';
             container.style.alignItems = 'center';
             container.style.pointerEvents = 'none';
             document.body.appendChild(container);
         }
         return container;
     }

     
     function showStackedSubtitle(text) {
         const container = ensureSubtitleContainer();
         const item = document.createElement('div');
         item.className = 'voiceline-sub-item';
         item.style.background = 'rgba(0,0,0,0.75)';
         item.style.color = '#FFD700';
         item.style.fontFamily = 'Orbitron, monospace';
         item.style.fontWeight = '800';
         item.style.padding = '0.45rem 0.8rem';
         item.style.borderRadius = '8px';
         item.style.maxWidth = '86vw';
         item.style.textAlign = 'center';
         item.style.pointerEvents = 'none';
         item.style.opacity = '0';
         item.style.transition = 'opacity 180ms ease, transform 220ms ease';
         const subtitleParts = String(text).split(/(\*[^*]+\*)/g);
         subtitleParts.forEach(part => {
             if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
                 const emphasis = document.createElement('em');
                 emphasis.textContent = part.slice(1, -1);
                 item.appendChild(emphasis);
             } else {
                 item.appendChild(document.createTextNode(part));
             }
         });

         
         container.insertBefore(item, container.firstChild);

         
         requestAnimationFrame(() => {
             item.style.transform = 'translateY(0px)';
             item.style.opacity = '1';
         });

         
         let internalTimeout = null;

         const hideNow = (fast = false) => {
             try {
                 item.style.opacity = '0';
                 item.style.transform = 'translateY(6px)';
                 setTimeout(() => {
                     try { if (item.parentNode) item.parentNode.removeChild(item); } catch (e) {}
                 }, fast ? 80 : 200);
             } catch (e) {}
         };

         return {
             
             startAutoHide: function(duration = 1800) {
                 try {
                     if (internalTimeout) {
                         clearTimeout(internalTimeout);
                         internalTimeout = null;
                     }
                     internalTimeout = setTimeout(() => {
                         hideNow(false);
                         internalTimeout = null;
                     }, duration);
                 } catch (e) {
                     try { hideNow(false); } catch (ee) {}
                 }
             },
             
             hide: function() {
                 try {
                     if (internalTimeout) {
                         clearTimeout(internalTimeout);
                         internalTimeout = null;
                     }
                 } catch (e) {}
                 hideNow(true);
             }
         };
     }

     
     window.__voicelineState = window.__voicelineState || {
         playingInstances: [] 
     };

      const VOICELINE_PRIORITIES = {
          awareness: 100,
          echo: 50
      };

      
      
      function getFallbackSubtitle(key, act) {
          if (key === 'seven') {
              const map = {
                  'intro': "Must be pretty lucky to be here right now, eh?",
                  'intro_zero': 'What are YOU?',
                  'intro_thirteen': 'Aw, not YOU again.',
                  'intro_five': "I'm two steps ahead of you, mister!",
                  'intro_awareness': "Fightin' my BARTENDER? Oh no...",
                  'fail': 'Aw, come on now!',
                  'success': "Now THAT'S what I'm talkin' about!",
                  'fail_jackpot': 'Damn it!',
                  'success_jackpot': 'Jackpot!',
                  'win': "I can't stop winning!"
              };
              return map[act] || '';
          } else if (key === 'finn') {
              const mapFinn = {
                  'intro': 'Finn: Good luck!',
                  'intro_martialartist': "Finn: I was hoping I wouldn't see you again.",
                  'intro_tao': 'Finn: Please don’t hold anything against me.',
                  'almost_win': 'Finn: I did not think I’d get this far in battle.',
                  'win': 'Finn: We can agree that that was a good game, no?',
                  'lose': 'Finn: As to be expected....'
              };
              return mapFinn[act] || '';
          } else if (key === 'echo') {
              const map = {
                  'intro': "Echo: LET'S GET THIS OVER WITH.",
                  'damage1': 'Echo: OUCH',
                  'damage2': 'Echo: OW.',
                  'damage3': 'Echo: OOF.',
                  'win': 'Echo: THAT WAS FUN, SEE YOU NEXT TIME.',
                  'lose': 'Echo: DANG.'
              };
              return map[act] || '';
          } else if (key === 'roden') {
              const map = {
                  'intro': "The Roden: Do you want to play with me?",
                  'intro_alex': "The Roden: *laughter*",
                  'intro_reject': "The Roden: I'm going to have so much fun... TEARING YOU APART!",
                  'almost_win': "The Roden: Getting tired, are we?",
                  'win': "The Roden: Keep this interesting for me.",
                  'lose': "The Roden: My... WHAT A RUSH!"
              };
              return map[act] || '';
          } else if (key === 'reject') {
              const map = {
                  'intro': "Reject: Time to die.",
                  'intro_alex': "Reject: Oh, hi Alex.",
                  'intro_roden': "Reject: *laughter*",
                  'win': "Reject: *laughter*"
              };
              return map[act] || '';
          } else if (key === 'awareness') {
              const mapAw = {
                  'intro': "Right. We're in a battle.",
                  'intro_wachi': "Awareness: ... it's the cat.",
                  'win': 'I apologize...',
                  'lose': 'Good job.'
              };
              return mapAw[act] || mapAw['intro'] || '';
          } else if (key === 'subject192') {
              const mapS = {
                  'intro': "Subject 192: *battle noises*",
                  'intro_awareness': "Subject 192: *competitive noises*",
                  'intro_cyrus': "Subject 192: *happy noises*",
                  'intro_fossil': "Subject 192: *wedding noises*",
                  'intro_tao': "Subject 192: *battle noises*",
                  'intro_broken': "Subject 192: *intimidated noises*",
                  'almost_win': "Subject 192: *happy noises*",
                  'win': "Subject 192: *happy noises*",
                  'lose': "Subject 192: *excited noises*"
              };
              return mapS[act] || '';
          } else if (key === 'pete') {
              const mapP = {
                  'intro': "Pete: Howdy, partner.",
                  'intro_wachi': "Pete: It's the cat.",
                  'almost_win': "Pete: Don't give up already. I know yer stronger.",
                  'win': "Pete: I'm HIGHLY disappointed.",
                  'lose': "Pete: Now THAT'S a real show."
              };
              return mapP[act] || '';
          } else if (key === 'thalia') {
              const mapT = {
                  'intro': "Thalia: *chuckle* Let's go, then.",
                  'intro_kite': "Thalia: We meet again, old buddy!",
                  'almost_win': "Thalia: *laughter*",
                  'win': "Thalia: You're not as strong as you think you are.",
                  'win_kite': "Thalia: So much for a cop, huh?",
                  'lose': "Thalia: *chuckle*"
              };
              return mapT[act] || '';
          } else if (key === 'maturity') {
              const mapM = {
                  'intro': "Maturity: i'm gonna win trust me",
                  'intro_daphne': "Maturity: chat am i cooked",
                  'damage1': "Maturity: ow",
                  'damage2': "Maturity: auw",
                  'damage3': "Maturity: ouch",
                  'win': "Maturity: ez",
                  'lose': "Maturity: ill get u next time bro",
                  'special': "Maturity: you won't see this coming"
              };
              return mapM[act] || '';
          } else if (key === 'martialartist') {
              const mapMA = {
                  'intro': "Martial Artist: Oh, this will be fun!",
                  'intro_awareness': "Martial Artist: Why, hello, Moonie~!",
                  'intro_knight': "Martial Artist: Oh, what's a better fight than between the two who indirectly caused this whole thing?",
                  'intro_twylight': "Martial Artist: Hm. S'almost like I'm confronting myself.",
                  'intro_thalia': "Martial Artist: Wow, I really screwed up on you, didn't I?",
                  'intro_stella': "Martial Artist: You're STILL going after Sunny, eh?",
                  'intro_quinn': "Martial Artist: Oh, it's you. Eugh.",
                  'intro_tao': "Martial Artist: Talk about instability, eh?",
                  'intro_finn': 'Martial Artist: I was hoping that I’d see you again!',
                  'intro_wachi': "Martial Artist: It's the cat! *shuffle*",
                  'almost_win': "Martial Artist: Why are you STILL holding on?",
                  'win_split': 'Martial Artist: And you thought *I* was the easy target?',
                  'win': "Martial Artist: You will NEVER be strong enough for me.",
                  'lose': "Martial Artist: Hm. Well, I can't be mad at you. Good job."
              };
              return mapMA[act] || '';
          } else if (key === 'emery') {
              const mapE = {
                  'intro': "Corin: Don't expect me to protect you when you can't even protect yourself.",
                  'win': "Corin: Good job.",
                  'lose': "Corin: You're pathetic."
              };
              return mapE[act] || '';
          } else if (key === 'bai') {
              const mapB = {
                  'intro': "Bai: prepare.",
                  'intro_subject192': "Bai: oh. i remember you.",
                  'damage1': "Bai: ow",
                  'damage2': "Bai: ouch",
                  'damage3': "Bai: auw",
                  'win': "Bai: weak. pathetic.",
                  'lose': "Bai: asshole."
              };
              return mapB[act] || '';
          } else if (key === 'harold') {
              const mapHarold = {
                  'intro': "Harold: *laughter*",
                  'lose': "Harold: *laughter*",
                  'intro_xander': "Harold: Oh. It's YOU.",
                  'almost_win': "Harold: Almost there...",
                  'win': "Harold: Stay down."
              };
              return mapHarold[act] || '';
          } else if (key === 'mona') {
              const mapMona = {
                  'intro': "Mona: Oh, hello.",
                  'intro_kite': "Mona: Mmm... didn't know you were still here.",
                  'intro_wachi': "Mona: ...It's the cat.",
                  'damage1': "Mona: Ow...",
                  'damage2': "Mona: Ouch!",
                  'almost_win': "Mona: Oh?",
                  'win': "Mona: I win.",
                  'lose': "Mona: Well played..."
              };
return mapMona[act] || '';
           } else if (key === 'navia') {
               const mapNavia = {
                   'intro': "Navia: Let's get started, shall we?",
                   'damage1': "Navia: Ow!",
                   'damage2': "Navia: Ow!",
                   'damage3': "Navia: Ow!",
                   'win': "Navia: That was fun!",
                   'lose': "Navia: Aw, dang it!",
                   'intro_ginger': "Karma: YOU WILL DIE AT MY HANDS.",
                   'intro_oliver': "Karma: I WILL MAKE YOU SUFFER FOR LEAVING ME IN THE DARK.",
                   'almost_win_karma': "Karma: Why are you still clinging on to dear hope?",
                   'win_karma': "Karma: FALL."
               };
               return mapNavia[act] || '';
           } else if (key === 'michael') {
               const mapMichael = {
                   'intro': "Michael: *laughter*",
                   'intro_upriser': "Michael: *garbling noises*",
                   'almost_win': "Michael: *garbling noises*",
                   'win': "Michael: *garbling noises*",
                   'lose': "Michael: *garbling noises*",
                   'lose_upriser': "Michael: *agonized garbling noises*",
                   'damage1': "Michael: *garbling noises*",
                   'damage2': "Michael: *garbling noises*",
                   'damage3': "Michael: *garbling noises*"
               };
               return mapMichael[act] || '';
           } else if (key === 'venomae') {
               const mapVenomae = {
                   'intro': "Venomae: Let's... begin already.",
                   'intro_bird': 'Venomae: This DISGUSTING bird...',
                   'intro_wachi': "Venomae: It's the CAT.",
                   'almost_win': 'Venomae: *laughter*',
                   'burning': 'Venomae: *groan*',
                   'win': 'Venomae: Finally.',
                   'win_bird': "Venomae: I would've expected better from a BIRD like you.",
                   'lose': 'Venomae: Dammit...',
                   'lose_bird': 'Venomae: Of course it was a BIRD.'
               };
               return mapVenomae[act] || '';
           } else if (key === 'detonator') {
               const mapDetonator = {
                   'intro': "Detonator: It's time to BOOM!",
                   'intro_caldera': "Detonator: HELL YEAH! I'm about to BOOM!",
                   'intro_wachi': "Detonator: It's the c- BOOM!",
                   'intro_awareness': "Detonator: Right, we're in a BOOM! (x10)",
                   'intro_split': "Detonator: Yo, Split, I BOOM'd your partner last night.",
                   'almost_win': "Detonator: Get ready to go BOOM!",
                   'win': "Detonator: BOOM! (x7)",
                   'lose': "Detonator: Damnit! I didn't BOOM!",
                   'boom': "Detonator: It's time for mega BOOM (x7)!"
               };
               return mapDetonator[act] || '';
           }
           return '';
       }

 window.playVoiceline = async function playVoiceline(characterKey, action, subtitleText = null) {
          if (gameState._doppelBattle || gameState._doppelSuppressVoices) return;
          try {
              if (isBoomRouteOn()) {
                  window.voicelinesEnabled = false;
                  return;
              }
              if (!window.voicelinesEnabled) return;
              if (!characterKey) return;

              const keyRaw = String(characterKey || '').toLowerCase();
              if (keyRaw === 'drew') return;
              
              const key = keyRaw.replace(/\s+/g, '').replace(/[^a-z0-9_]/g, '');
              const act = String(action || '').toLowerCase();

              
              if (key === 'emery' && window.gameState && window.gameState.enemy && window.gameState.enemy.name === 'Emery') return;

             
             const priority = VOICELINE_PRIORITIES[keyRaw] || 10;

             
             try {
                 if (act === 'win' || act === 'lose') {
                     window.__voicelineState = window.__voicelineState || { playingInstances: [] };
                     const instances = window.__voicelineState.playingInstances || [];
                     for (let i = instances.length - 1; i >= 0; i--) {
                         const inst = instances[i];
                         try {
                             if (inst && inst.key === keyRaw && (String(inst.action || '').startsWith('almost_win') || (keyRaw === 'seven' && act === 'win' && ['fail', 'success', 'fail_jackpot', 'success_jackpot'].includes(inst.action)))) {
                                 try { if (inst.subtitleController && typeof inst.subtitleController.hide === 'function') inst.subtitleController.hide(); } catch (e) {}
                                 try { if (inst.audio && typeof inst.audio.pause === 'function') inst.audio.pause(); } catch (e) {}
                                 try { if (inst.audio) { inst.audio.src = ''; } } catch (e) {}
                                 instances.splice(i, 1);
                             }
                         } catch (e) {  }
                     }
                 }
             } catch (e) {
                 console.error('Failed to pre-clear almost_win instances', e);
             }

             
             const subtitleForAction = (a) => {
                 let s = (a === act && subtitleText) ? subtitleText : getFallbackSubtitle(key, a);
                 if (keyRaw === 'awareness' && s && !s.startsWith('Awareness:')) s = `Awareness: ${s}`;
                 if (keyRaw === 'seven' && s && !s.startsWith('Seven:')) s = `Seven: ${s}`;
                 return s;
             };

             
             try {
                 if (act.startsWith('almost_win')) {
                     window.gameState = window.gameState || {};
                     window.gameState._almostWinPlayed = window.gameState._almostWinPlayed || {};
                     if (window.gameState._almostWinPlayed[keyRaw]) {
                         
                         return;
                     }
                 }
             } catch (e) {  }

             
             
             const actsToTry = act.startsWith('damage')
                 ? [act, ...(['damage1','damage2','damage3'].filter(a => a !== act))]
                 : [act];

             let audio = null;
             let played = false;
             let usedAct = act;
             let resolvedSubtitle = '';
             let lastErr = null;

             
             
             for (const attemptAct of actsToTry) {
                 const candidates = [
                     `battle_${key}_${attemptAct}.mp3`,
                     `battle_${key}_${attemptAct}.wav`,
                     `${key}_${attemptAct}.mp3`,
                     `${key}_${attemptAct}.wav`
                 ];
                 let actPlayed = false;
                 for (const src of candidates) {
                 try {
                     const a = new Audio();
                     a.preload = 'auto';
                     a.src = src;
                     
                     let vol = (keyRaw === 'awareness') ? 0.57 : 0.76;
                     
                     if (keyRaw === 'drew') {
                         vol = 0;
                     }

                     
                     try {
                         if (keyRaw.includes('subject192')) {
                             vol = Math.min(1, vol * 1.10);
                         } else if (keyRaw === 'maturity') {
                             vol = Math.max(0, vol * 0.80);
                         } else if (keyRaw === 'reject') {
                             vol = Math.max(0, vol * 0.65);
                         } else if (keyRaw === 'mona') {
                             vol = Math.max(1, vol * 1.25);
                         } else if (keyRaw === 'bai') {
                             vol = Math.max(0, vol * 0.70);
                         } else if (keyRaw === 'pete') {
                             vol = Math.max(1, vol * 1.25);
                         }
                     } catch (e) {  }

                     
                     try {
                         if (keyRaw === 'thalia') {
                             const louderActs = ['intro','lose','almost_win','intro_kite','win_kite','win'];
                             if (louderActs.includes(act)) {
                                 vol = Math.min(1, vol * 1.05);
                             } else {
                                 vol = Math.max(0, vol * 0.60);
                             }
                         }
                     } catch (e) {}

                     
                     try {
                         if (keyRaw === 'navia' && (act === 'intro_ginger' || act === 'intro_oliver')) {
                             vol = Math.min(1, vol * 1.35);
                         }
                     } catch (e) {}
                   
                     
                     if (keyRaw === 'roden') vol = Math.min(1, vol * 1.5);
                     
                     if (key === 'martialartist') vol = Math.min(1, vol * 1.5);

                   
                     a.volume = vol;

                     
                     const p = a.play();
                     if (p && typeof p.then === 'function') {
                         await p.catch(err => { throw err; });
                     }

                    audio = a;
                    actPlayed = true;
                    break;
                } catch (e) {
                    lastErr = e;
                    continue;
                }
                }

                if (actPlayed) {
                    usedAct = attemptAct;
                    resolvedSubtitle = subtitleForAction(attemptAct);
                    played = true;
                    break;
                }
            }

            if (!played) {
                
                console.warn('Voiceline playback failed for', characterKey, action, lastErr);
                return;
            }

            
            
            const subtitleController = resolvedSubtitle ? showStackedSubtitle(resolvedSubtitle) : null;

             
             try {
                 if (act.startsWith('almost_win')) {
                     window.gameState = window.gameState || {};
                     window.gameState._almostWinPlayed = window.gameState._almostWinPlayed || {};
                     window.gameState._almostWinPlayed[keyRaw] = true;
                 }
             } catch (e) {  }

             
             const instance = { key: keyRaw, priority, audio, subtitleController, action: act };
             window.__voicelineState.playingInstances = window.__voicelineState.playingInstances || [];
             window.__voicelineState.playingInstances.push(instance);

             
             const cleanup = () => {
                 try {
                     if (instance.subtitleController && typeof instance.subtitleController.hide === 'function') instance.subtitleController.hide();
                 } catch (e) {}

                 try {
                     const idx = (window.__voicelineState.playingInstances || []).indexOf(instance);
                     if (idx !== -1) (window.__voicelineState.playingInstances || []).splice(idx, 1);
                 } catch (e) {}

                 try {
                     if (audio) {
                         try { audio.pause(); } catch (e) {}
                         try { audio.src = ''; } catch (e) {}
                     }
                 } catch (e) {}
             };

             audio.addEventListener('ended', cleanup, { once: true });
             audio.addEventListener('error', cleanup, { once: true });
             audio.addEventListener('pause', cleanup, { once: true });

             
             setTimeout(() => {
                 try {
                     cleanup();
                 } catch (e) {}
             }, 12000);
         } catch (e) {
             console.error('playVoiceline failed', e);
         }
     };

     
     
     async function preloadAllBattleVoicelines() {
         try {
             
             const combined = { ...(window.characters || {}), ...(window.additionalCharacters || {}) };
             const charKeys = Object.keys(combined);

             
             const actions = [
                 'intro', 'intro_wachi', 'intro_alex', 'intro_reject',
                 'damage1', 'damage2', 'damage3',
                 'win', 'lose', 'almost_win'
             ];

             
             const queue = [];

             for (const key of charKeys) {
                 
                 const normalized = String(key || '').toLowerCase().replace(/\s+/g, '_');
                 for (const act of actions) {
                     const filename = `battle_${normalized}_${act}.mp3`;
                     queue.push(filename);
                     
                     const filenameWav = `battle_${normalized}_${act}.wav`;
                     queue.push(filenameWav);
                 }
             }
             ['intro_zero', 'intro_thirteen', 'intro_five', 'intro_awareness', 'fail', 'success', 'fail_jackpot', 'success_jackpot']
                 .forEach(act => queue.push(`battle_seven_${act}.wav`));
             ['intro_bird', 'win_bird', 'lose_bird', 'burning']
                 .forEach(act => queue.push('battle_venomae_' + act + '.wav'));

             
             const uniqueFiles = Array.from(new Set(queue));
             const CONCURRENCY = uniqueFiles.length;

             
             function tryPreload(src) {
                 
                 return new Promise(async (resolve) => {
                     try {
                         
                         let exists = false;
                         try {
                             const resp = await fetch(src, { method: 'HEAD', cache: 'no-store' });
                             if (resp && resp.ok) exists = true;
                         } catch (headErr) {
                             
                             try {
                                 const resp = await fetch(src, { method: 'GET', headers: { Range: 'bytes=0-1023' }, cache: 'no-store' });
                                 if (resp && (resp.ok || resp.status === 206 || resp.type === 'opaque')) exists = true;
                             } catch (getErr) {
                                 exists = false;
                             }
                         }
 
                         if (!exists) {
                             
                             return resolve({ src, ok: false, reason: 'not-found' });
                         }
 
                         const a = new Audio();
                         a.preload = 'auto';
                         let settled = false;
                         const clean = () => {
                             try { a.removeAttribute && a.removeAttribute('src'); } catch (e) {}
                             try { a.src = ''; } catch (e) {}
                             try { a.load && a.load(); } catch (e) {}
                         };
                         const onCan = () => { if (!settled) { settled = true; clean(); resolve({ src, ok: true }); } };
                         const onErr = () => { if (!settled) { settled = true; clean(); resolve({ src, ok: false }); } };
                         a.addEventListener('canplaythrough', onCan, { once: true });
                         a.addEventListener('loadeddata', onCan, { once: true });
                         a.addEventListener('error', onErr, { once: true });
 
                         
                         a.src = src;
 
                         try { a.load(); } catch (e) {}
 
                         setTimeout(() => {
                             if (!settled) {
                                 settled = true;
                                 clean();
                                 resolve({ src, ok: false });
                             }
                         }, 0);
                     } catch (e) {
                         resolve({ src, ok: false });
                     }
                 });
             }

             
             let idx = 0;
             async function worker() {
                 while (idx < uniqueFiles.length) {
                     const i = idx++;
                     const f = uniqueFiles[i];
                     try {
                         await tryPreload(f);
                         
                     } catch (e) {  }
                 }
             }

             const workers = [];
             for (let w = 0; w < CONCURRENCY; w++) workers.push(worker());
             await Promise.all(workers);
         } catch (e) {
             
             console.warn('Voiceline preload failed', e);
         }
     }

     
 })();

 
 try { updateStainlessVisibility(); } catch (e) {  }
 
 try { window.gameState = gameState; } catch (e) {  }

 
 
 (function tryRunDeanOnLoad(){
     
     if (window.__deanRunAttempted) return;
     window.__deanRunAttempted = true;

     
     window.addEventListener('load', () => {
         try {
             const saved = JSON.parse(localStorage.getItem('unbrokenSave') || '{}');
             if (saved && saved.deanPending) {
                 
                 
                tryImportDean(true);
             }
         } catch (e) {
             console.error('dean pending startup check failed', e);
         }
     });
 })();