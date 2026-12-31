# Survival as a Monster: Game Design (draft 11)

Working title. **[You]** marks what you specified. **[Proposed]** marks a suggestion that is open to change. All numbers are starting points for tuning.

**Journeys, bosses, crimson skills and the town** are in [FIVE_AGES_DESIGN.md](FIVE_AGES_DESIGN.md). All six journeys are built. This document describes everything else as it is now.

## 1. The game in brief

You are the monster. Villagers pour in to kill you, and the longer you survive, the further their technology advances, from cavemen with clubs to flying saucers. You will die. You spend your coins, come back stronger, and see a little more of history each time.

- 1 to 5 players, designed around 5, fully playable solo **[You]**
- Seven monsters, each with its own skills plus a shared set anyone can pick **[You]**
- The Necromancer is the strongest of them **[You]**
- Long game with slow upgrades **[You]**
- A full run takes 20 minutes: 5 ages of 4 minutes, then the last boss. There are 6 journeys, each starting one age later. Beating the Mothership at the end of the sixth is the true ending **[You]**

### Rules for later decisions

1. **Eras are the reward.** Reaching a new era should be the most exciting thing in a run, so each one changes how you play as well as how foes look.
2. **Shared skills never replace identity.** Anyone can throw fireballs, but the Dragon does it best. A monster's own skills belong to it alone.
3. **The early wall is honest.** Players die at 3 to 4 minutes because foes outscale them, never because of a scripted kill.
4. **Every monster works alone.** Team play makes a monster better. It is never required to make it function.

## 2. Core loop

**Within a run:** move, kill, collect gems, level up, pick 1 of 3 from the lottery, face the next era.

**Between runs:** die, bank coins, buy store upgrades, try again.

| | Gems | Coins |
|---|---|---|
| Source | Every foe **[You]** | Rare drops, about 1 every 20 s early on **[You]** |
| Use | Level up during the run **[You]** | Permanent store upgrades **[You]** |
| Kept after death | No | Yes, including on a loss |
| In co-op **[Proposed]** | Shared: each gem counts for everyone, divided by the number of foes each player adds | Shared: everyone gets full value |

Gems are divided because a group meets more foes: 1.5 times as many for two players, 3 times for five. Without that, a group would level far faster than someone alone.

Sharing both currencies means nobody races a teammate for pickups, and the Dwarf isn't punished for standing near his towers.

### Things to find [You]

These lie in the world. Foes never drop them.

| Find | What it does | How common |
|---|---|---|
| Coin | 1 coin | Half of all finds |
| Heart | Gives back 40% of your max health. It stays put if you're at full health. | 3 in 10 |
| Magnet | Pulls in every gem lying around, but not coins | 2 in 10 |

**[Proposed]** A new one appears every 9 to 15 seconds, just off the screen in a random direction, with at most 5 waiting at once. A small sign at the edge of the screen points to each. You have to walk right up to it, so each one is a choice: is it worth crossing the crowd?

### Things in the way [You]

Trees, rocks, and caves or huts block players, foes and baby dragons. Shots and flames pass over them. **[Proposed]**

- The world is made of squares with at most one solid thing in each, always with a gap that everyone fits through. Nobody can be trapped.
- Walking into one slides you around it. Foes do the same.
- Some areas are open and some are woods. Every run has a different map.
- Things that block have a dark outline. Pale, flat things on the ground don't block.
- Something you're standing behind turns see-through.
- Caves become huts when the village era begins, in the same places.

### Controls [You]

| | Computer | Tablet or phone |
|---|---|---|
| Move | WASD | Joystick under the left thumb |
| Button skills | Click the on-screen buttons | Tap the same buttons |

- The screen is the same everywhere: up to **three large skill buttons** at the bottom right, with every slot shown in a small strip
- There is no aiming. Skills pick the nearest foes, and things you build or lay appear where you stand. **[Proposed]**
- Button skills use cooldowns or charges, shown on the button. There is no mana. **[Proposed]**
- Keys 1 to 5 also press the buttons, as an optional shortcut on computers. In a group, keys 4, 5 and 6 pick a lottery card while cards are showing. **[Proposed]**

### Slots [You]

| | Slots in a run | Skills available per monster | Made up of |
|---|---|---|---|
| **Actives** | 5 | 9 or 10 | 3 shared (2 for the Necromancer) + 6 to 8 of its own |
| **Passives** | 5 | 10 | 5 shared + 5 of its own |

An **active** does something in the world. There are two kinds:

- **Auto:** works by itself, like fireballs or fire breath
- **Button:** you press it, like laying an egg

Each monster has at most 5 button skills, so there are never more than five buttons (only the Necromancer can have five). All shared actives are auto. **[Proposed]**

A **passive** improves you or your actives.

You can only fill half of what's available, so two Dragons in two runs can play very differently.

The store sells two more of each (Extra Pocket) after the first journey, so 7 actives and 7 passives at most.

**A new slot in the middle of a run [You].** When all your slots are full and everything in them is at the highest rank, a level offers three other cards:

- **New Slot:** buys the next level of Extra Pocket with your saved coins, for the same price as in the store, also before you beat a journey. It's yours forever, and you choose a new skill for it right away. The card is pale when you can't pay for it.
- **5 Coins:** take them instead.
- **Ancient Rage:** +2% damage.

Once you have all 7 of each, only the last two come.

**Small groups start with building skills [You].** With 1 or 2 players everybody gets two for free at rank 1: Catapult and Barricade (Bone Crypt for the Necromancer). With 3 players everybody gets one, by turns a Catapult or a Barricade. The Dwarf, who builds already, gets just the Catapult. They have their own slots, so nobody gives up a choice, and each can have one building more than usual. The group's size counts when the run starts. The numbers are `small` in `TUNE`. **[Numbers proposed]**

### The lottery

On each level-up you see 3 cards and pick 1 **[You]**. **Upgrades are always on the left, new skills on the right [You].** Normally that is two upgrades and one new skill; about one time in six it is one upgrade and two new ones **[Proposed]**. Not enough of one sort? Then more of the other.

- **Two decks [You]:** one with upgrades, one with new skills. Cards come from the top. An upgrade you pick goes back in near the bottom, so the same skill rarely comes up next time. A new skill you leave goes near the bottom too, so you see most of the others first. An upgrade you leave goes somewhere in the middle **[Proposed]**.
- **Second Thoughts** (reroll) always shows three different cards, both upgrades and new skills **[You]**. Only when nothing else is left can an old one come back.

- A new skill takes up a slot for the rest of the run **[You]**
- A skill you already own can appear again. Picking it raises its rank, up to 7 **[You]** (it was 8 for the long game, then 6 for 20 minutes), and uses no extra slot.
- Buildings start higher up in the deck of new skills than the others **[You]**.
- Each monster's must-haves start higher up in the deck too, and don't go back in quite as deep **[You]**: Lay Egg and Brood Bond; Raise Skeleton, Undying Legion, Bone Archers and Corpse Burst; the Dwarf's Bolt Tower, Barricade, Catapult, Stonemason, Master Builder, Forge Fire and Flak Tower. For the others **[Proposed]**: Dynamite, Bigger Bang and The Creature; Club, Big Hands and Ground Stomp; the Vampire's Blood Feast, Claws, Sharp Fangs, Bats and Creatures of the Night; the Witch's Frog Curse, Hex Bolts, Full Moon, Bubbling Brew, Secret Spice, Black Cat and Nine Lives. The list is `CORE` in the rules.
- **Everybody has a special [You]:** a big attack with a wait, so being ready sooner matters to every monster. Dragon Dive, Death Wail, Powder Keg, Dynamite, Ground Stomp, Blood Feast and Frog Curse **[Proposed]**. The card says "YOUR SPECIAL". It is in the first lottery. Refuse it, and it goes down the deck like any other card. It counts as a must-have, and so does Quick Recharge for everybody; once you have the special, a missing Quick Recharge is offered like a missing must-have partner. The list is `SPECIAL` in the rules.
- **Partners come up soon [You]:** take a skill, and its missing partner (Brood Bond for the egg, for example) moves to the top of the deck of new skills. The other way round, a new active whose partner you already have often moves up too.
- **The first crimson comes around 10 minutes [You]:** from the second journey on, once a skill and its partner are both at rank 4, they wait at the bottom of the deck until 8:00. After that, the cards of the pair closest to being finished stay near the top until your first crimson or gold. This is `hold` in `TUNE`. In a card test with 300 runs, somebody who goes for a crimson has it at 8:00 to 9:10, and somebody who picks at random around 11:20. Without any rule it was 2:30, which made the rest too easy.
- **There is always something to improve [You]:** if everything else is full, the waiting pair does come up, and chests improve it too. Only the very last card, the one that would finish it, waits for its time. With the rule before this one, a Dwarf who went for his towers got no upgrade about once in every run, and some chests gave nothing.
- Once your active slots are full, new actives stop appearing. The same goes for passives.

**Fairness rules [Proposed]:**

1. You start with your ★ skill already in an active slot, leaving 4 actives and 5 passives to choose.
2. Your ☆ skill is always one of the cards in your first lottery. You may refuse it.
4. A passive that needs a certain skill appears only once you own that skill. Brood Bond needs Lay Egg, for example.
5. No rule is needed for flyers: almost everything hits them (see the checks in section 3). **[Proposed]**

### Levelling [Proposed]

- Each level gives back 15% of your max health, and adds 3% of your starting max health and 3% damage **[You, numbers proposed]**
- About 7 levels in the first 3.5 minutes. A full run gives about 35 to 40 levels to an ordinary group and 50 to 60 to a strong one
- **Many small levels instead of a few big ones [You]:** from level 16 on, a level costs a fixed amount more than the one before (45 gems), instead of growing faster and faster. So the gaps stay short in the second half of a run
- **Small groups level faster [You, numbers proposed]:** a level costs 60% of the gems alone, 68% with 2 players and 75% with 3, because they have more slots to fill
- Ten full slots at rank 7 would take 69 picks. Even a winning run rarely maxes everything.
- Every active is **paired** with one passive. When both reach rank 7, the active turns into its **super version** by itself. Both keep their slots, and one passive can serve several actives. Cards show the partner, the pause screen shows every pair, and super skills turn gold. From the second journey on, the first ones you finish turn **crimson** and do something new instead: one for each player in the second journey, two in the third. The rest turn gold. **[You]**

| Monster | Active | Passive | Super version | What it does |
|---|---|---|---|---|
| Dragon | Fire Breath | Burning Ground | Dragonfire | Blue fire that goes through shields, wider and longer |
| Dragon | Tail Sweep | Power | Wrecking Tail | Sweeps all the way around you, harder and more often |
| Dragon | Lay Egg | Brood Bond | Elder Dragons | Eggs hatch in 2 seconds, into much bigger dragons |
| Dragon | Wing Buffet | Walk Speed | Hurricane | A storm that hurts, reaches much further and is ready sooner |
| Dragon | Dragon Dive | Quick Recharge | Comet Crash | A gigantic crash that throws fireballs all around |
| Dragon | Fire Nest | Regen | Volcano | Spits fireballs all around and burns a wider circle |
| Everyone | Fireballs | Power | Meteor Shower | 14 big fireballs that fly through foes |
| Everyone but the Necromancer | Barricade | Health | Castle Walls | Up to 7 long, tough walls that shoot twice as fast |
| Everyone | Catapult | Stonemason | Fire Catapults | Up to 3 of them, throwing three burning rocks at a time |
| Necromancer | Rusty Sword | Regen | Vampire Blade | Cuts all around you, and every foe it hits heals you |
| Necromancer | Death Mark | Soul Harvest | Reaper's Mark | When you beat the marked foe it explodes, and the next one is marked |
| Necromancer | Grave Hands | Quick Recharge | Graveyard | Hands in five places at once, and they hold much longer |
| Necromancer | Raise Skeleton | Undying Legion | Army of the Dead | 3 skeletons at a time, 5 more at once, and all are stronger |
| Necromancer | Bone Shield | Health | Bone Fortress | A full circle of bone walls around you |
| Necromancer | Summon Golem | Corpse Burst | Bone Colossus | A giant golem, twice as tough and twice as strong |
| Necromancer | Death Wail | Dark Pact | Banshee Choir | Twice as loud and much wider, and it heals you and your minions |
| Necromancer | Bone Crypt | Bone Archers | Necropolis | Raises two at a time, and you can have 4 more |
| Dwarf | Sparking Pickaxe | Master Builder | Thunder Pickaxe | Every swing throws lightning, and repairs twice as much from further away |
| Dwarf | Rivet Gun | Quick Recharge | Rivet Storm | Fires twice as fast, straight through foes |
| Dwarf | Clockwork Mole | Walk Speed | Drill Army | Six bigger moles that stun for longer |
| Dwarf | Bolt Tower | Flak Tower | Siege Towers | All towers shoot faster, and every other shot bursts |
| Dwarf | Powder Keg | Overbuilt | Rolling Thunder | Three bigger kegs at once |
| Dwarf | Trap Kit | Home Turf | Killing Field | Covers five times as much ground, for longer |
| Dwarf | Pack Up | Forge Fire | Walking Castle | The button makes the whole castle stand up and walk with you, or sit down |
| Scientist | Toxic Cloud | Mutagen | Plague | A much wider and stronger cloud |
| Scientist | Storm Machine | Static Charge | Thunderstorm | Seven big lightning strikes at once |
| Scientist | Igor | Walk Speed | Super Igor | Races across the whole screen and grabs everything near him |
| Scientist | Dynamite | Bigger Bang | Doomsday Bomb | A gigantic explosion that leaves the ground burning |
| Scientist | The Creature | Regen | It's Alive! | Bigger, stronger, and heals itself all the time |
| Scientist | Overload | Unstable Formula | Chain Reaction | Jumps to 12 more foes, and your cloud never stops |
| Scientist | Tesla Coil | Lab Notes | Storm Tower | Lightning jumps to 6 more foes and hits much harder |
| Ogre | Club | Big Hands | Whirlwind | The club never stops spinning |
| Ogre | Boulder Toss | Quick Recharge | Rockslide | Five heavier boulders at once |
| Ogre | Ground Stomp | Thick Hide | Earthquake | Shakes a huge area, hits much harder and stuns longer |
| Ogre | Roar | Bad Temper | Rampage | Lasts 3 seconds longer, and you hit 50% harder during it |
| Ogre | Spiked Chain | Bone Crusher | Chain Storm | Chains whip all around you and drag everybody in |
| Ogre | Bull Rush | Momentum | Stampede | Longer and wider, and it ends with an earthquake |
| Ogre | War Drum | Regen | Thunder Drum | Beats faster, wider and much harder |
| Vampire | Claws | Sharp Fangs | Claw Storm | Scratches all around you, and heals you twice as much |
| Vampire | Bats | Creatures of the Night | Bat Cloud | Six more bats, and they fly through everybody |
| Vampire | Blood Spikes | Walk Speed | Forest of Thorns | Rows of spikes in seven directions |
| Vampire | Blood Feast | Quick Recharge | Blood Moon | Reaches much further, and drinks twice as much |
| Vampire | Mist Form | Shadow Cape | Midnight Fog | Longer, wider, and much worse for foes |
| Vampire | Hypnotize | Endless Thirst | Dance of the Dead | Reaches much further, and the spell hurts them badly |
| Vampire | Blood Altar | Regen | Dracula's Throne | Three more bats at a time, and they bite much harder |
| Witch | Hex Bolts | Full Moon | Witching Hour | Three more bolts, and they fly through foes |
| Witch | Bubbling Brew | Secret Spice | Triple Trouble | Three bottles at once |
| Witch | Black Cat | Nine Lives | Panther | Your cat becomes a huge black panther |
| Witch | Frog Curse | Quick Recharge | Frog Rain | Reaches much further, and the spell hurts them badly |
| Witch | Broom Ride | Walk Speed | Shooting Star | Longer and faster, and burns everybody you fly over |
| Witch | Pumpkin Trick | Warts and All | Halloween | Three pumpkins at once |
| Witch | Witch's Cauldron | Regen | Cauldron of Doom | Splashes three times as much |

**Almost every passive has a partner [You].** The Dragon, the Vampire and the Witch have one for each. The other four have more passives than actives, so one plain passive each is left without: Walk Speed (Necromancer), Regen (Dwarf), Quick Recharge (Scientist) and Walk Speed (Ogre).

**Golden foes:** one minute and two minutes into each age, a bigger, golden foe walks in. Beating it opens a treasure chest: 3 coins and one rank on a random skill you already have. At three minutes comes the **boss of the age**, with 10 coins and three ranks on different skills. Chests never fill a new slot; ranks that have nowhere to go become a bit more damage. In a group everybody gets the coins and ranks up their own skills, and golden foes have more health the more players there are. A slot machine shows the prize while the game goes on: three the same for a golden foe, one prize per reel for a boss, with a strip below showing what your friends won.

**Music:** our own fast chip tunes, played note by note without sound files, in the style of our sibling game The Beast **[You]**: the pulse waves, racing chords and noise drums of an old handheld, plus a deep kick and an echo from side to side. There is one tune for the menus (slow and spooky), one per age, one for bosses and one for the last boss. **The ages are battles [You]:** 138 to 160 beats a minute and in minor, with strong parts, a short calm part and a build-up back to the strong ones. Each age keeps its own character through its melody, its bass rhythm (`gallop`) and sometimes extra drums (`extra`): war drums in the Stone Age, a running dance in the Village, hooves for the Cavalry, rolling snares for Gunpowder, hammering notes for Rapid Fire, rotors and jungle drums for the Helicopters, long wails for the Saucers. Every run starts at another strong part. A golden foe or a big wave skips the calm part, adds hats and higher notes, and makes it 6% faster. While you're down, or while the game waits, it sounds as if it came from another room. `loud` keeps the tunes equally loud. MUSIC and SOUND have their own buttons; M switches both.
- Solo: the game pauses while you choose. Co-op: no pause. The cards wait at the bottom of the screen until you click or tap one.

## 3. Skills and monsters

★ = owned from the start. ☆ = guaranteed in the first lottery.

### Shared actives

Anyone can pick these, but they work better for some monsters **[You]**.

| Skill | What it does | Strong | Weak |
|---|---|---|---|
| Fireballs | Shoot out from you in several directions. Hits air. **[You]** | Dragon | Necromancer, Ogre |
| Barricade | Builds a piece of the town's wall by itself, on the side where you stand. 2 pieces, 4 from rank 5 and 7 as Castle Walls. At rank 3 they fight back. Without a town: between you and the nearest foe. **[You]** | Dwarf | Dragon |
| Catapult | Builds a catapult by itself where you stand. It lobs rocks at the biggest crowd. 1 at a time, 2 from rank 3 | Dwarf, Ogre | Necromancer |

**[Proposed]** Strong means 30% better, weak means 25% worse, and everyone else is normal. For the Barricade, this covers its health as well as its damage. The card shows a thumbs up or down so players learn the matches.

The Boomerang and the Spinning Axe were taken out **[You]**. A checkpoint that still has one gives as many cards to pick as it had ranks. The Necromancer never gets the Barricade, because he has his Bone Shield **[You]**.

Barricade counts as a structure, so the Dwarf's structure passives improve it too. Teammates can walk around walls but never get trapped by them.

### The shared base

Everybody can build, not just the Dwarf **[You]**. Each other monster has one building of its own. It works by itself, and it also helps every monster and building within its dashed ring, whoever owns them. **[Proposed]**

| Building | Whose | What it does | What it gives the base (rank 1 to 6) |
|---|---|---|---|
| Fire Nest | Dragon | Burns foes that come close | Hit 7% to 21% harder |
| Bone Crypt | Necromancer | Skeletons climb out of it, within his normal limit | Heal 0.2 to 0.9 a second. Buildings mend 4 times as fast as that |
| Tesla Coil | Scientist | Zaps a foe and jumps to others | Skills, towers and buildings ready 6% to 20% sooner |
| War Drum | Ogre | Its beat stuns and pushes foes | Hits hurt 9% to 30% less |
| Blood Altar | Vampire | Bats fly out of it | Every foe you beat near it heals you by 0.06 to 0.16 |
| Witch's Cauldron | Witch | Splashes poison at foes | Everything reaches 7% to 17% further |

- You can have 1 at a time, and 2 from rank 3.
- **Improving:** once you have as many as you can, building again next to one makes it better, up to level 4, and repairs part of it. Each level adds 20% health, 10% damage, 6% reach and 12% more help for the base. The button then says "Improve" and a golden ring shows which one. Towers take longer for each next level. Barricades and Catapults improve by themselves while you stay close.
- **Healing at home:** a junior heals faster in the town (a camp, fort or castle): up to 3% of max health every second. A junior has far fewer store upgrades than the strongest friend: it starts with more than 4 levels behind and is complete at 24. Trophies and other monsters' Masteries don't count. Hot Soup from the store adds to it, for everybody. While a boss is alive all of this is half as strong. The numbers are `home` in `TUNE`. **[You, numbers proposed]**
- **The town keeps up with the times:** buildings get 15% more health and 5% more damage with each age. In the second journey they go up to level 6, and the town gets a wall, goblins, a campfire and a bell. **[You, numbers proposed]**
- **Moving in [You]:** is one of your buildings outside the town while you stand in it? Then the button says "Move in": it comes down out there and goes up inside, and keeps its level. Buildings outside have a red "outside" under them.
- **Moving away:** build far from the town and the button says "Move here". The farthest one comes down, and the new one loses one level. In a run that starts in a later age, buildings start at level 2.
- **The town [You]:** one circle for everybody, 340 steps wide, around the middle of all buildings. The middle is worked out again each time something is built or falls, and it never moves so far that a building drops out. A dashed line shows the edge. The host decides where it is, so everybody sees the same town.
- **Camp, fort, castle:** 3, 5 or 8 buildings inside the circle, everybody's counted (each friend raises those numbers by 1, 2 and 3). Two pieces of wall count as one building **[Proposed]**. The size belongs to the town, not to where you stand. It is always at the top of the screen, and an arrow at the edge of the screen points home. Each step makes gems fly to you from further away while you stand in it, repairs the buildings, and makes them hit 4% harder.
- **Walls make the circle [You]:** a wall goes on the edge of the town, on the side where you stand, along the circle. It snaps on to the walls next to it, also those of friends. When the middle moves, the walls glide along.
- **Golden foes and the bosses of an age tear the town down [You, numbers proposed]:** they go for buildings from further away. Each blow takes half of a wall, or 16% of another building, and hits everything close by. Bots lose a wall in more than half of those fights.
- **The quiet after it [You, numbers proposed]:** once a golden foe or boss falls, few foes come for 12 seconds, and building and repairing go 3 times as fast. The top of the screen counts down.
- Two of the same sort don't add up: the best one counts. Different sorts do, so a mixed group makes the best base.
- A building doesn't help itself.
- **Bosses wear the town down [You, numbers proposed]:** while the boss of an age or a last boss is alive, burning rocks fall on the town in showers, each with a red circle first. Rocks, bombs, bullets and the boss itself always break the same part out of a building, however strong it is, so a castle suffers as much as a camp. A castle without a crew loses about half to two thirds of its health in a minute. Smaller groups and the first journey get fewer or softer rocks. This is `raid` in `TUNE`.
- **You can see it [You]:** buildings, the keep and its towers get cracks, lean over, smoke and burn as their health drops, and posts of the wall fall. The top of the screen shows the health of the whole town.
- **Being there repairs it [You]:** while somebody is in the town, all its buildings heal bit by bit, faster with more monsters and in a bigger fort, and half as fast during a boss fight. With nobody inside, nothing heals. Standing next to a building repairs that one much faster, 1.5% of its health a second, and each extra monster next to it adds half of that. Green lines and hammers show who repairs what, a green ring shows that the town is being repaired, and the top of the screen says how many are at it. That includes friends' towers and walls.
- The Dwarf stays the best builder: most towers at once, a pickaxe that repairs, and five passives for buildings.

### Shared passives

| Skill | Per rank |
|---|---|
| Health **[You]** | +10% max health |
| Regen **[You]** | +0.1 health per second |
| Walk Speed **[You]** | +5% move speed |
| Power | +8% damage |
| Quick Recharge | −5% cooldowns |
| Stonemason | Buildings have 10% more health and hit 6% harder. Needs a building |

These last for one run and add to the permanent store upgrades. Everyone still starts with no regeneration. The balance bot must confirm that picking Regen alone doesn't break the 3 to 4 minute wall.

### The seven monsters

| Monster | Role | Health | Speed | Strength | Weakness |
|---|---|---|---|---|---|
| Dragon | Area damage, growing brood | 112 | Fast | Clears crowds in a cone | Eggs need protecting |
| Necromancer | Summoner, blocker, the strongest of all **[You]** | 114 | Medium | Many bodies between him and foes | Weak when the army is down |
| Evil Dwarf | Builder | 110 | Slow | Strongest in a prepared spot | Being forced to move |
| Evil Scientist | Burst and close-range aura | 70 | Medium | Huge single moments | Fragile, long cooldowns |
| Ogre | Front-line fighter | 120 | Medium | Takes the most damage **[You]** | Short reach |
| Vampire (trophy on the map) | Quick fighter who heals himself | 118 | Fastest | Hits hard, lives off crowds, cheats death | Little to drink when few foes are left |
| Witch (trophy on the map) | Keeps her distance, tricks crowds | 116 | Fast | Turns whole crowds into frogs | Weaker up close |

**The Vampire and the Witch are trophies on the map [You]:** they are not for sale. From journey 3 on, a trophy that somebody in the group is missing appears far away, about 30 seconds of walking, 90 seconds into a run and again later. An arrow shows the way and the distance. A boss guards it and wakes up, with a mob, when somebody comes close: **the Vampire Lord** for the Vampire and **the Witch Queen** for the Witch **[You]**. Beat the boss and everybody in the group gets the monster. Whoever has it already gets 40 coins. If everybody runs far away, the boss goes back to sleep. If it is pulled too far from its trophy, it walks back and heals. The boss of an age waits up to 45 seconds for such a fight to end. **[Proposed]**: how they fight:

- **Vampire Lord:** three quick dashes, then he is out of breath for a moment. He sends out rings of bats and appears next to you for a slam that heals him if it hits. The first time he is beaten he stands up again with 35% of his health.
- **Witch Queen:** throws fans of hexes and lets potions rain. She rides her broom across the screen and drops potions on the way, then she rests: that is the time to hit her. Below half of her health she adds turning green beams.

Whoever bought one before keeps it. **[Proposed]**: the distances and times (`trophy` in `TUNE`). They are clearly stronger than the other monsters **[Proposed]**:

- Both do 35% more damage, have about a third more health, and start with two skills: Claws and Bats, or Hex Bolts and the Black Cat.
- The Vampire cheats death: instead of falling he gets 40% of his health back, turns to mist for 2 seconds, and ten bats hunt for him. That needs 150 seconds to come back.
- One in five of the Witch's bolts turns its foe into a frog for 2.5 seconds.

Whoever played them before this change has to buy them too.

**Why the Necromancer is the strongest of the first five [You]:** his minions always take 25% of every hit meant for him, and Dark Pact adds to that. He commands 4 skeletons from the start.

The Ogre was planned at 180 health. The bot showed that this lasted well past the 3 to 4 minute wall, so he has 120, and his Roar and Thick Hide make him tougher during a run.

The tables below list each monster's own skills, without its building from the shared base above. The shared ones come on top.

### Dragon

| Skill | Kind | What it does |
|---|---|---|
| ★ Fire Breath | Auto | Cone of flame at the nearest foes. Hits air. |
| Tail Sweep | Auto | Swats whatever is behind you |
| Shriek | Auto | Pulse that slows foes and knocks flyers down |
| ☆ Lay Egg | Button | Hatches in 5 s into a baby dragon that fights until killed. Foes attack eggs. Cap of 1, rising to 5. |
| Wing Buffet | Button | Knocks back everything around you |
| Dragon Dive | Button, special | Half a second of flight over foes, trees and walls, unhurt, then a burning crash. Goes where you walk, and you can steer. Ready in 9 to 6 s |
| Burning Ground | Passive | Fire skills leave flames behind |
| Brood Bond | Passive | Babies grow larger the longer they live |
| Molten Scales | Passive | Foes that touch you catch fire |
| Hoard | Passive | Each 100 gems collected adds a little damage for the run |
| Hot Blood | Passive | Burning foes take more damage from everything |

**Best-known super version, Dragonfire:** Fire Breath + Burning Ground. Blue fire that goes through shields, wider and longer. All pairs are in the table above.

### Necromancer

| Skill | Kind | What it does |
|---|---|---|
| ☆ Rusty Sword | Auto | Short slash at the nearest foe **[You]** |
| Death Mark | Auto | Marks the toughest foe nearby. Minions focus it. |
| Grave Hands | Auto | Hands burst from the ground and hold foes in place |
| ★ Raise Skeleton | Button | Summons a skeleton fighter. Holds several charges. The skill you start with **[You]** |
| Bone Shield | Button | Stationary wall. Monsters walk around it, foes stop to destroy it, and it breaks quickly. **[You]** |
| Death Wail | Button, special | He and each minion scream, hurting foes around every one of them. Up to three screams add up on one foe, so a big army makes it stronger. Ready in 9 to 6 s |
| Summon Golem | Button | One slow, tough golem on a long cooldown **[You]** |
| Bone Archers | Passive | Some skeletons rise with bows. Hits air. |
| Soul Harvest | Passive | Foes killed by minions shorten summon cooldowns |
| Corpse Burst | Passive | Fallen minions explode |
| Undying Legion | Passive | Raises the skeleton cap, and some rise again after falling |
| Dark Pact | Passive | Minions take part of the damage meant for you |

**Best-known super version, Bone Colossus:** Summon Golem + Corpse Burst. A giant golem, twice as tough and twice as strong. All pairs are in the table above.

### Evil Dwarf

| Skill | Kind | What it does |
|---|---|---|
| ☆ Sparking Pickaxe | Auto | Weak melee swing that also repairs structures |
| Rivet Gun | Auto | Fast, short-range shots. Hits air. |
| Clockwork Mole | Auto | Digs around you and pops up under foes |
| ★ Bolt Tower | Button | Long-range tower. Hits air at reduced damage. Cap of 2, rising to 4 (6 made the Dwarf far too strong once upgrades came up more often). **[You]** |
| Powder Keg | Button, special | Rolls over foes to the thickest part of the crowd and blows up. Ready in 8 to 5 s |
| Trap Kit | Button | Lays spikes. Higher ranks add snares, then tar. **[You]** |
| Pack Up | Button | Moves the whole town to you, also what your friends built, and repairs it a bit |
| Flak Tower | Passive | Every third tower built is a flak tower, strong against air |
| Forge Fire | Passive | Structures close together attack faster |
| Overbuilt | Passive | Structures gain health and explode when destroyed |
| Master Builder | Passive | More structures at once, built faster |
| Home Turf | Passive | You take less damage near your structures |

**Best-known super version, Walking Castle [You]:** Pack Up + Forge Fire. All buildings of the whole group join into one giant that walks with the Dwarf, stamps on foes and shoots. It is the town while it walks: everybody close to it gets its healing and bonuses. The same button sets the town down again, just as it was. In crimson it is the Iron Titan: bigger, tougher, and it hits twice as hard. If it is destroyed, the town stands where it fell, and it takes 25 seconds before it can stand up again **[Proposed]**. All pairs are in the table above.

*Pack Up exists because a pure builder is miserable in a game about moving. It lets him relocate a base instead of abandoning it.*

### Evil Scientist

| Skill | Kind | What it does |
|---|---|---|
| ★ Toxic Aura | Auto | Damages everything close by **[You]** |
| Storm Machine | Auto | Lightning strikes random foes, favouring flyers |
| Igor | Auto | Assistant who fetches distant gems and coins |
| ☆ Dynamite | Button, special | Single big blast, then a cooldown **[You]** |
| Frankenstein's Creature | Button | One powerful creature. Reassembles some time after falling. **[You]** |
| Overload | Button | Chain lightning burst. Your aura switches off for 3 s afterward. |
| Mutagen | Passive | Foes that die in your aura may turn into short-lived mutants on your side |
| Unstable Formula | Passive | Button skills sometimes trigger twice |
| Bigger Bang | Passive | Explosions cover more ground |
| Static Charge | Passive | Lightning stuns, and jumps to one more foe |
| Lab Notes | Passive | Using one button skill shortens the others' cooldowns |

**Best-known super version, It's Alive!:** The Creature + Regen. Bigger, stronger, and heals itself all the time. All pairs are in the table above.

### Ogre

| Skill | Kind | What it does |
|---|---|---|
| ★ Club | Auto | Slow, wide smash. Beaten foes fly off and knock over others **[You]** |
| Boulder Toss | Auto | Hurls a rock at the farthest foe. Hits air. |
| Spiked Chain | Auto | Drags the longest line of foes to you, stunned and ready to be smashed. More chains at ranks 3, 5 and 7 |
| ☆ Ground Stomp | Button, special | Stuns nearby foes. Ready in 9 to 6 s |
| Roar | Button | Foes target you, and you take less damage |
| Bull Rush | Button | Charge that tramples a line. Nothing can hurt you meanwhile, and you can steer a little |
| Thick Hide | Passive | Reduces damage from each hit |
| Bad Temper | Passive | Lower health means more damage |
| Big Hands | Passive | Melee weapons are larger |
| Bone Crusher | Passive | Ogre hits finish off foes below 16% to 40% health and heal you a bit. Not golden foes |
| Momentum | Passive | 2.5 s of walking makes the next club, chain, stomp or rush up to 20% per rank harder. A ring at your feet shows it |

**Best-known super version, Whirlwind:** Club + Big Hands. The club never stops spinning. All pairs are in the table above.

### Vampire

| Skill | Kind | What it does |
|---|---|---|
| ★ Claws | Auto | Quick scratches. Every foe they hit heals him a bit, up to a limit each second |
| Bats | Auto | Fly out and chase foes, in the air too. More bats at higher ranks |
| Blood Spikes | Auto | A row of spikes shoots out of the ground and stuns. More directions at ranks 4 and 7 |
| ☆ Blood Feast | Button, special | Drinks from every foe around him. The more foes, the more it heals |
| Mist Form | Button | Nothing can hurt him, and he hurts whoever he passes |
| Hypnotize | Button | Foes around him stand still |
| Sharp Fangs | Passive | 4% per rank of his hits do double damage |
| Endless Thirst | Passive | Every beaten foe heals him a little |
| Creatures of the Night | Passive | More and stronger bats |
| Shadow Cape | Passive | 4% per rank of all hits miss him |

**Best-known super version, Blood Moon:** Blood Feast + Quick Recharge. Reaches much further, and drinks twice as much.

### Witch

| Skill | Kind | What it does |
|---|---|---|
| ★ Hex Bolts | Auto | Green bolts that chase the nearest foes. Hits air |
| Bubbling Brew | Auto | Throws a bottle into the crowd. It leaves a poison puddle |
| Black Cat | Auto | Fights for her. When it falls, it soon comes back |
| ☆ Frog Curse | Button, special | Turns foes around her into frogs. Frogs can't fight, and hits hurt them more |
| Broom Ride | Button | Flies over everything, unhurt, and leaves a trail of fire |
| Pumpkin Trick | Auto | Foes run to the pumpkin, then it blows up |
| Secret Spice | Passive | Stronger poison that stays longer |
| Full Moon | Passive | More and stronger hex bolts |
| Nine Lives | Passive | A tougher cat that comes back sooner |
| Warts and All | Passive | Hits hurt frogs more, and pumpkins blow up harder |

**Best-known super version, Panther:** Black Cat + Nine Lives. The cat becomes a huge black panther.

### Two checks on every monster

- **Hits air by era 7**, when the biplanes arrive. Only things on the ground miss flyers: flames and traps on the floor, stomps, moles and the Necromancer's grasping hands. Everything else hits them, and Flak hits them twice as hard. **[Proposed]**
- **Answers ranged foes by era 4.** Archers punish anyone standing still, which hurts the Dwarf most.

## 4. The eras

Your technology order is kept, spread over 10 eras. A journey covers 5 of them, 4 minutes each.

| # | Era | New foes | What changes for players | Boss |
|---|---|---|---|---|
| 1 | Stone Age | Clubmen, rock throwers | Learn to move | Mammoth rider |
| 2 | Village | Pitchfork mobs, dogs, wizards | Dense crowds, first magic to dodge | Archwizard |
| 3 | Knights | Swordsmen, shield bearers | Shields block from the front | Black Knight |
| 4 | Cavalry | Mounted knights, archers | Fast charges, arrow volleys | Warlord on horseback |
| 5 | Gunpowder | Musketeers, cannons | Long-range lines you must break up | Siege cannon |
| 6 | Rapid Fire | Machine gunners, trucks | Sustained fire, use cover | Armoured train |
| 7 | Biplanes | Biplanes, paratroopers | First flyers, foes land behind you | Zeppelin |
| 8 | Helicopters | Helicopters, tanks | Flyers that hover and follow | Gunship |
| 9 | Drones | Drone swarms, shield drones | Small, fast, everywhere | Drone carrier |
| 10 | Saucers | Flying saucers, teleporting troops | Walls and distance stop working | Mothership |

- **How the new foes work [Proposed]:**
  - Machine gunners fire 6 bullets in a row. Trucks charge at you from far away.
  - Biplanes fly past and drop bombs. Paratroopers float down onto a red ring, and can't hurt you or be hit from the ground until they land.
  - Helicopters hover near you and fire bursts. Tanks shell a red circle.
  - Drones come in swarms. A shield drone's blue bubble protects the foes inside it, so take the drone out first.
  - Robots just keep walking. Aliens blink from place to place. Saucers hover and shoot a beam down into a red circle.
- Older foes thin out as new ones arrive, and a few linger for comedy.
- The map ages too: caves become a village, then a castle, a factory and a neon city.
- **Beating the last boss of a journey wins the run and opens the next journey [You].** The bosses of all ten ages are built.
- **Strong groups meet more foes, and time flies [You].** The normal number is the least that ever comes, so a weak group can still be overrun. While a group beats its foes within 9 seconds of their coming and is nearly at full health, the number of foes, mobs and packs grows up to 4 times, in a bit less than two minutes. The clock of the journey speeds up along with it, up to 2.5 times, and shows it ("x2.5"). It runs at normal speed during a boss and in the quiet moments after one. Everything that waits or lasts, like buttons and healing, stays in real seconds. The number drops within seconds when somebody goes down, when the group's health falls below 72% or when foes last long, and then stays put for 40 seconds, and longer after every further scare. A new age starts with half of the extra foes. The clock only starts to speed up from 1.7 times the foes on. The big wave before a boss grows by half as much, and never more than 400 foes are around: the rest makes the others tougher.
- **Later ages keep up with you [You].** Foes get extra health and hit harder from the helicopters on (1.45 to 1.7 times the health), and in the later ages of every journey after the first (up to 1.75 times). More helicopters, tanks, shield drones and saucers come too. The second journey gets only 40% of the extra in its later ages. The start of a later journey is a bit softer. The numbers are `late` in `TUNE` **[Proposed]**.
- **Each era starts calmer and builds up [You].** New foes hit harder, so from the Village on an era starts with half the normal number of foes, is back to normal after a minute, and reaches 1.2 times before the last wave. The tight mobs shrink the same way, and no golden foe comes in the first 45 seconds. The numbers are `build` and `eliteLate` in `TUNE`. **[Numbers proposed]**
- **Packs between the bosses [You, shapes and numbers proposed]:** three times an age, at 0:32, 1:32 and 2:26, a big pack comes in a shape of its own: all around you with one way out, from both sides, or as one wide charge. A message says which. None comes in the first minute of a journey, while the town is quiet or during a boss fight, and in the first journey they are smaller. This is `pack` in `TUNE`.

### Look [You]

Hand-drawn, like the platformer. **[Proposed]** A cartoonish dark comedy with no gore: defeated foes pop, tumble or run away.

## 5. The early wall

**Target [You]:** without store upgrades, even the best players fail early. This was 3 to 4 minutes at first. After playtesting you asked for it to be a bit easier, so a typical bot run now ends at about 3:30 to 4:30.

That puts a new player's first death right as era 2 begins. They see pitchforks and wizards, then die wanting to see more.

How it works **[Proposed]:**

- No health regeneration at the start **[You]**, so every hit in a run is permanent
- Foe health and numbers grow faster than in-run levels alone can match
- Store upgrades multiply with in-run levels, so each purchase extends the run

**CONTINUE is practice.** At the start of each age, the host's device saves what every monster in the game has. CONTINUE goes back to any age you reached in this journey. Coins count, but only a run from the first age unlocks the next journey. A device keeps its own saves for each journey.

- A monster that wasn't in the game keeps its older save. Coins and store upgrades aren't in it: everybody uses their own.
- **Joining in the middle of a run:** you get the host's save of your monster for this age, and cards for the levels the group has gained since.
- No foes come for the first 8 seconds, plus 2 for each card somebody still has to pick.

**How we check it:** a bot that dodges well plays hundreds of runs at high speed. With an empty store, the typical death must fall between about 3:30 and 4:30, and few runs should pass 5. We re-run it after every balance change.

The results are in [FIVE_AGES_DESIGN.md](FIVE_AGES_DESIGN.md), sections 3 and 4.

## 6. The store

33 upgrades. Basic, advanced and rare ones have 5 levels, and every journey you beat adds 2 more to the basic and advanced ones. They apply to **all** monsters except the seven masteries, so trying a new monster never means starting over.

Each level costs 1×, 2×, 4×, 7×, then 12× the base price.

**Basic, base price 8 coins (8)**

| Upgrade | Per level |
|---|---|
| Vitality | +15% max health |
| Might | +10% damage |
| Swiftness | +3% move speed |
| Tough Skin | −5% melee damage taken |
| Reach | +5% area size |
| Haste | −4% cooldowns |
| Magnet | +15% pickup range |
| Shove | +8% knockback |
| Hot Soup | Heal 0.3% of your max health every second in your town **[You, numbers proposed]** |

**Advanced, base price 15 coins (9)**

| Upgrade | Per level |
|---|---|
| Regeneration | +0.3 health per second (starts at 0) **[You]** |
| Growth | +4% gem value |
| Greed | +5% coin drops |
| Precision | +3% critical chance |
| Cruelty | +15% critical damage |
| Minion Vigor | +10% health for summons and structures |
| Minion Fury | +8% damage for summons and structures |
| Lasting Power | +8% effect duration |
| Deflection | −4% ranged damage taken |

**Rare, base price 30 coins (8)**

| Upgrade | Per level |
|---|---|
| Second Wind | Revive once per run at 10% health, +10% per level |
| Second Thoughts | +1 reroll of level-up choices per run |
| Head Start | Begin each run with +1 level |
| Seven masteries, one per monster | Improves that monster's starting skills |

**Trophies, from the first journey you beat (8)**

| Upgrade | Base price | Per level |
|---|---|---|
| The Vampire, The Witch | not for sale | A new monster to play. Found on the map from journey 3 on |
| Extra Pocket (4 levels) | 150, 300, 450, 600 | 1 more active slot, then 1 more passive slot, and both once more |
| Boss Slayer | 25 | +8% damage to bosses and golden foes |
| Treasure Nose | 25 | +20% coins in chests |
| Bounty (3) | 60 | 1 more upgrade in the chests of bosses |
| Town Planner (3) | 60 | What you build starts one level higher |
| Big Entrance (3) | 60 | Start with your special attack, one rank higher per level |

Minion Vigor and Minion Fury do little for the Ogre, so his mastery is a bit stronger.

### Does the economy work?

The bot plays whole careers from an empty store. It first beats the King's Cannon after 1 to 4 hours, with 28 to 62 upgrades. See section 3 of [FIVE_AGES_DESIGN.md](FIVE_AGES_DESIGN.md).

## 7. Co-op

### Rooms, same as `stick-figure-platformer` [You]

- One player taps **Start a group** and gets a 2-digit code. The others type it in. Up to 5 players.
- No server of our own. PeerJS introduces the devices, then they talk directly to the host.
- Friends can join at any time, including mid-run
- Someone who drops out reconnects by themselves and gets the same monster back
- The host can remove a player, and an out-of-date page is refused
- The host can start alone and let friends join later
- If the host leaves, the run ends for everyone
- We use our own room prefix, so our codes never clash with the platformer's

### New for this game [Proposed]

- **One of each monster per group [You].** You pick a monster in the lobby, in place of the platformer's automatic colours. Late joiners pick from what's left.
- **Late joiners arrive at the team's average level**, with the host's checkpoint of their monster, and pick only the rest, beside a teammate.
- **Each player has their own camera.**
- **Going down [You]:** a fallen monster is a grave for 5 seconds. Then it rises as a ghost that its player steers. Foes don't see a ghost, nothing blocks it, and it floats 1.3 times as fast as the monster walks, but it can't fight or pick things up. As soon as it reaches a living friend, it's back at half health. Later falls don't take longer. Whoever falls inside a castle also rises without help after 15 seconds. The run ends when everyone is down.
- **Scaling:** each extra player adds 75% more foes, the same rate as the platformer, so 5 players face 4 times as many. Past 400 live foes, the rest becomes extra health.
- **Foes fit the size of the group [You, numbers proposed]:** a big group covers for each other, so between 3:00 and 18:00 its foes slowly get tougher: up to 15% more health and 25% harder hits for 4 players, 30% and 50% for 5. For 1 to 3 players foes have 5% to 10% less health and hit 15% to 20% softer. The last boss is not affected. The numbers are `party` in `TUNE`.
- **No pausing:** the pause button opens a small menu with the code and the players while the game goes on.
- **Splitting up:** foes spawn around every player, so a scattered team is naturally in more danger.

Team combinations to encourage: the Ogre's Roar pulls foes into the Scientist's aura, Bone Shield protects Dragon eggs, and Dwarf towers cover a teammate reviving someone.

### Everyone brings their own upgrades [You]

- Each player uses and keeps their own store upgrades. There is one save for both solo and group play.
- This differs from the platformer, where guests get a copy of the host's coins and upgrades.
- Every coin picked up counts in full for every player and is saved right away, so a lost connection never costs anyone their earnings.
- Each device applies its own upgrades to its own monster, minions and structures. The host only needs the resulting damage.
- Growth and Greed affect only their owner's gems and coins. Because Growth differs between players, **each player has their own level**. Late joiners start at the team's average.

**Side effect to watch:** a new player carried through a full run by veterans earns 250 to 370 coins, far more than from a first solo run. That buys around 22 upgrades at once. **[Proposed]** Allow it, as a way for friends to catch up, and revisit it if it spoils the slow climb.

## 8. Technology

**HTML5, client-authoritative, no server [You].** Following the platformer: one `index.html`, plain JavaScript on a canvas, PeerJS included in the file, nothing to build, and saves kept in the browser.

### Who decides what

| Thing | Decided by |
|---|---|
| Your movement, health, cooldowns, level, skill picks, upgrades, saved coins | Your device |
| Whether a foe or shot hit you | Your device |
| Your eggs, minions, towers, walls and traps | Your device |
| Whether your attack hit a foe | Your device. It reports the damage to the host. |
| Foes: spawning, targets, health, death | Host |
| Which things to find appear, and who picked them up | Host |
| Which gems and coins drop and get picked up, era clock, bosses | Host |

This is the platformer's split, extended to cover minions and structures. Your own actions always feel instant. It trusts players not to cheat, which is fine among friends.

### What has to differ from the platformer

The platformer handles a modest number of monsters per level. Here there may be 400, all moving at once.

1. **Smaller foe updates.** The platformer sends each changed monster as text 20 times a second. With 400 moving foes and 4 guests, I estimate the host would upload about **10 Mbit/s**, too much for many home connections. Packing each foe into 8 bytes and refreshing it 4 times a second needs about **0.4 Mbit/s**. Foes walk by simple rules, so every device can fill in the movement between updates.
2. **Two channels.** Important events (deaths, gems, level-ups) stay on the platformer's reliable, in-order channel. Positions get a second, unordered channel, so one late message doesn't freeze the horde. PeerJS's `reliable: false` only turns off ordering and still resends lost data, so messages need a number that lets old ones be ignored.
3. **Damage sent in batches.** Fire breath and auras hit dozens of foes continuously. Each device adds up its damage and sends one combined message 10 times a second, instead of one message per hit.
4. **Foes drawn from stored pictures.** Drawing 400 hand-sketched figures line by line every frame would be slow, so each pose is drawn once and reused.
5. **A quick way to find neighbours.** Foes are sorted into a grid, so each attack checks only those nearby.

Trees, rocks and homes need no syncing. The host sends one number at the start, and every device builds the same map from it.

**Measured in step 2:** with 400 foes, the host sends each guest about 65 kbit/s in a group of two and about 110 kbit/s in a group of five, so under half a Mbit/s in total. Foes on a guest's screen are typically 4 units from where the host has them, less than half a foe's width. On the development computer, 394 foes ran at a steady 60 frames a second, with 3 ms of drawing per frame. A tablet has not been tried yet.

### Trying a group on one computer

Open `index.html?twins` in several tabs or windows. In this test mode up to 5 can play, the same monster may be used twice, and it has its own save, so your real coins are safe. Keep the host's window visible, since browsers pause hidden tabs.

### Known limits

- The host's device does the most work, so the fastest computer should host. The lobby should say so.
- Browsers pause hidden tabs, so everyone waits if the host switches away. The others see "Waiting for the host", as in the platformer.
- Moving the run to a new host when the first one leaves would be a good later addition, since runs are long.

### One rule for the code

Even in one file, the game rules never touch drawing or sound. That lets the balance bot from section 5 play hundreds of runs at high speed.

## 9. Build order [Proposed]

**Status:** all seven monsters can be played, alone or in a group of up to 5, in all six journeys (ages 1 to 10). What comes next is in section 8 of [FIVE_AGES_DESIGN.md](FIVE_AGES_DESIGN.md).

**What differs from the tables above, after testing:**

- The Scientist has 85 health, not 70.
- Foes get harder fast for 4 minutes, then slowly. Before this change, even a nearly full store couldn't get past minute 9.
- Fighting helpers get 5% more health per level, or they fell at once in the later eras.
- Masteries differ per level: Dragon 20%, Ogre, Scientist and Necromancer 16%, Vampire and Witch 14%, Dwarf 8%.
- The Dwarf saves up 2 towers at a time and the Necromancer 3 to 5 skeletons.

**Not built yet:** Dragon's Shriek, Take Flight, Molten Scales, Hoard and Hot Blood.

## 10. Decisions

Nothing is open that blocks building.

**Settled:**

- Online play in platformer-style rooms, HTML5, client-authoritative
- Everyone keeps their own upgrades, in one save for solo and group
- WASD or joystick, with on-screen skill buttons
- 5 active and 5 passive slots, filled by lottery
- You usually lose to a last boss at first and beat him the second or third time
- No two players can be the same monster
- Hand-drawn style
- The run has an ending: the last boss of the journey

**Maybe later:** endless mode, moving a run to a new host.
