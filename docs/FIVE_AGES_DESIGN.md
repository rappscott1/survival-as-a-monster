# Five ages at a time: design update

**All six journeys are built and live.** This replaces the matching parts of [GAME_DESIGN.md](GAME_DESIGN.md). **[You]** marks what you specified, **[Proposed]** what I filled in. Numbers are starting points for the balance bot.

## 1. In brief

- A full game takes **20 minutes** and covers **5 ages** of 4 minutes, not 10 ages in 30 minutes. **[You]**
- The first journey is ages 1 to 5. Beating its last boss unlocks the journey through ages 2 to 6, and so on. **[You]**
- Every journey starts from nothing: level 1, one skill. Only the store upgrades come along. **[You]**
- Every age ends with its own boss. The last boss of a journey is by far the hardest. **[You]**
- From the second journey on, maxed skills turn into something better than today's gold versions, and the town looks better and does more. **[You]**

| Journey | Ages | Last boss | Unlocked by |
|---|---|---|---|
| 1 | Stone Age to Gunpowder | The King's Cannon | open from the start |
| 2 | Village to Rapid Fire | The Armoured Train | beating journey 1 |
| 3 | Knights to Biplanes | The Zeppelin | beating journey 2 |
| 4 | Cavalry to Helicopters | The Gunship | beating journey 3 |
| 5 | Gunpowder to Drones | The Drone Carrier | beating journey 4 |
| 6 | Rapid Fire to Saucers | The Mothership | beating journey 5, and the true ending |

## 2. One age, minute by minute [Proposed]

| Time in the age | What happens |
|---|---|
| 0:00 | Calm start: half the normal foes, as now |
| 1:00 | Back to normal. First golden foe, 1 upgrade |
| 2:00 | Second golden foe, 1 upgrade |
| 2:40 | The big wave, which announces the boss |
| 3:00 | **The boss**, with fewer normal foes around it (60%) |
| 4:00 | Next age |

- The boss replaces today's "every third golden foe is a boss" and keeps its chest: 3 upgrades and 8 coins. A whole game gives about as many chest upgrades as now, 22 instead of 21.
- **In the first four ages, the clock doesn't wait.** A boss you haven't beaten follows you into the next age. You can run from it, but then you'll meet two at once.
- **The last boss comes at exactly 20:00, and then the clock stops. [You]** However long the fight takes, it doesn't show. The game ends when he falls or you do. After 3 minutes he gets angrier and angrier, so no fight goes on forever.
- In the last age there is no boss at 3:00. Instead comes **the King's gold** at 19:00: a big golden foe with 40 coins and 3 upgrades.

## 3. The bosses

Every attack gives a clear warning first: a red circle, a red line or a windup. Each boss asks for one thing that its age has been teaching.

A boss has two forms **[Proposed]**:

- **Normal**, in the middle of a journey: two attacks, beaten in 30 to 45 seconds.
- **Final**, as the last boss: three phases, much more health, a fight of 75 to 100 seconds.

So the King's Cannon is a wall in journey 1, and a tough but fair stop on the way in journey 2. Without this, journey 6 would have five walls in a row.

| Age | Boss | Attacks | What it asks of you |
|---|---|---|---|
| 1 Stone Age | **Mammoth Rider** | Charges in a straight line and hits trees, which stuns it. Stamps a ring around itself | Lure it into trees and rocks |
| 2 Village | **Archwizard** | Rings of magic with gaps. Jumps away and leaves two false copies | Find the real one: only he has a shadow |
| 3 Knights | **Black Knight** | Shield stops everything from the front. Three wide sword swings, then a pause | Get behind him, or hit during the pause |
| 4 Cavalry | **Warlord** | Calls lines of riders that sweep across the screen. Volleys of arrows | Stand in the gap between the riders |
| 5 Gunpowder | **The King's Cannon** | See below | Protect the town, keep moving |
| 6 Rapid Fire | **Armoured Train** | See below | Wreck it wagon by wagon |
| 7 Biplanes | **Zeppelin** | Flies over you and drops carpets of bombs, sends out biplanes. In the last third it burns and dives at you | Step out of the marked strip, hit it while it turns around |
| 8 Helicopters | **Gunship** | Circles you with a searchlight. Rockets go where the light is. Two lights in the second third, and in the last it also flies right over you | Stay out of the light |
| 9 Drones | **Drone Carrier** | Takes a quarter of the damage while its doors are shut. Opens them to send out drones, and zaps from above. Then turning beams, and in the last third the doors are broken off | Break the swarm, then strike |
| 10 Saucers | **Mothership** | Rings of light, beams from above, aliens. Then turning beams, and in the last third everything at once | Keep moving with the turning beams. Beating it is the true ending |

### The King's Cannon, final form (journey 1)

A house-sized cannon on wheels, with its crew.

1. **Siege.** Shells land in rows of red circles, and every third shell goes for your biggest building.
2. **Musket walls,** from two thirds of its health. Lines of musketeers march in and fire together. There is always one gap. Its shells keep falling.
3. **Loose,** in the last third. The chains break. It rolls through the crowd, foes and buildings alike, and fires as it turns. After each charge it is stuck for 3 seconds, and hits hurt it twice as much.

### The Armoured Train, final form (journey 2)

Rails appear on the ground a moment before it comes. It crosses the screen, stops, and fires.

1. **Gun wagons.** Four machine-gun wagons, each with its own health. Each one you wreck is one gun less.
2. **Troop wagons** open and let out soldiers and trucks. Rails now cross each other.
3. **The engine** alone: faster, on fire, and coming straight at you.

The engine throws burning coal the whole time, also while the train stands still. **[Proposed]**

### How hard should the last boss be?

**You lose the first time and beat him the second or third time. [You]** The coins make that work:

- The King's gold gives 40 coins, and each third of the last boss's health gives 20 more, also when you lose. A run that reaches him brings in 250 to 370 coins, against 110 to 180 for one that doesn't. So the visit to the store right after the first meeting buys 3 to 9 upgrades.
- Beating him gives 100 more.

Ten bot careers (one monster, solo, from an empty store, two for each monster):

| Monster | First meeting after | Beat him at meeting |
|---|---|---|
| Dragon | 1.4 and 1.9 hours | 1 and 1 |
| Evil Dwarf | 0.9 and 1.2 hours | 2 and 3 |
| Necromancer | 1.7 and 2.5 hours | 2 and 1 |
| Ogre | 3.2 and 2.7 hours | 1 and 2 |
| Evil Scientist | 2.3 and 1.6 hours | 4 and 3 |

**The Armoured Train**, for players who start journey 2 with the store they had when they won journey 1:

| Monster | First meeting after | Beat it at meeting |
|---|---|---|
| Dragon | 2.7 and 3.1 hours | 3 and 2 |
| Evil Dwarf | 1.9 and 0.4 hours | 1 and 1 |
| Necromancer | 1.0 and 1.6 hours | 4 and 1 |
| Ogre | 1.8 and 2.0 hours | 2 and 2 |
| Evil Scientist | 0.9 and 2.2 hours | 3 and 1 |

**After the new town and the two decks of cards** (same bots, 2 careers for each monster, Armoured Train raised from 23,000 to 29,000 health): in journey 1, 6 of 10 lose the first meeting and all win by the third. In journey 2 it is 5 of 10, a bit easier than the 7 of 10 before. More health and harder hits hardly changed that.

**After the Vampire, the Witch and the stronger Necromancer** (solo, journey 1):

| Monster | Store at level 2: runs that beat the King's Cannon |
|---|---|
| Necromancer | 35 of 40 |
| Vampire | 21 of 40 |
| Dragon, Witch | 3 of 21 each |
| Evil Dwarf, Evil Scientist, Ogre | 0 of 21 each |

From an empty store, the Necromancer needs 0.7 to 2.0 hours to beat him and 2 of 4 bots did it at the first meeting. The Vampire needs 0.9 to 2.5 hours (1 of 4 at the first meeting), the Witch about 2.6 to 3.5.

**Journeys 3 to 6** (solo, one bot career of 4 to 6 runs for each monster, starting with every basic upgrade at level 3, 4, 5 and 6, and the advanced ones two lower):

| Journey | Last boss | Reached it | Beat it |
|---|---|---|---|
| 3 | Zeppelin | Evil Dwarf, Necromancer, Vampire in run 3 to 5, Ogre in run 3. Dragon, Evil Scientist, Witch not within 6 runs | 3 at the first meeting |
| 4 | Gunship | All 7, in run 1 to 5 | 3 at the first meeting, 3 at the second. The Ogre not within 6 runs |
| 5 | Drone Carrier | All 5 tried, in run 1 to 3 | Necromancer and Vampire at the first meeting, Dragon at the second. Evil Scientist and Ogre not within 4 runs |
| 6 | Mothership | All 4 tried, in run 1 or 2 | Dragon and Witch at the second meeting, Evil Scientist at the third. The Ogre not within 5 runs |

Afterwards the Zeppelin got about a tenth more health and hits a tenth harder. With a store at level 4, bots that start in the last age beat the old one in 17 of 26 meetings, and a version a bit stronger than the present one in 13 of 26. Groups of three (Dragon, Evil Dwarf, Necromancer) with a store one level higher, tried once for each journey before the last changes, won all four fights in 1:25 to 3:45. Journeys 1 and 2 play exactly as before.

**After the first group of five in journey 3 [You]:** nothing threatened them until the Zeppelin, which then beat them. Bot groups of five showed the same in that version: with a store worth 1,500 coins nobody fell once, and the first crimson came between 2:25 and 5:50. So crimsons now wait (see the lottery in GAME_DESIGN.md), foes get tougher for big groups, and the Zeppelin has 32,000 health instead of 42,000 and hits a fifth softer. Every last boss now starts to hit harder after 4 minutes instead of 3, and does so more slowly.

**After more play with five in journey 2 [You]:** the way to the Train was easy, but the Train itself was too hard. Its ram took 166 health in one hit, against 112 for the Zeppelin and 41 for the King's Cannon in journey 1, and a bot group of five lost to it within 31 seconds. Now it has 24,000 health instead of 29,000, its ram takes about 108, and it throws fewer coals. On the way there, from the second journey on, foes of a group of four have 18% more health and hit 25% harder, and those of a group of five 30% and 45%. That builds up until 16:00. A first try with more than that was too much: none of three well-equipped bot groups beat the Train. Now five of six do. Packs come between the bosses, and everybody who is down gets up once when the last boss arrives.

**One fresh start for everybody [You]:** with this version, whoever had bought upgrades finds the store empty again and has 1,000 coins, about what players have when they start journey 3. It was 350 at first. Whoever had that one gets the other 650 and keeps what they have bought since. Journeys beaten stay beaten. It happens once per device, and the old save is kept in the browser under the same name with `Before` at the end.

In the tables for journey 2, hours are counted from its start. Won fights took 1 to 5 minutes. The Dwarf has it easiest, the Ogre takes longest.

The bot dodges well, so players probably need a little longer. Groups have only been tried with a well-filled store (level 4 or 5): they won all 6 games, in about 1:05 to 1:25.

**Beating a journey opens more store [You]:** 2 more levels of every basic and advanced upgrade each time, and with the first one a fourth page, TROPHIES: an extra slot, more coins and upgrades from chests, and a better start. The Vampire and the Witch are on that page too, but you find them on the map from journey 3 on **[You]**.

## 4. How the difficulty works

**Journeys 1 and 2: an age is equally hard in both**, except at the start (see below). Cavalry foes are as strong in journey 2 as in journey 1. What changes is you: you've had 8 minutes to grow by then, not 12.

**From journey 3 on, a journey starts less than a whole age harder than the one before. [Proposed]** With a whole age each time, players in journeys 4 to 6 died in the first 5 minutes, whatever they had bought. The numbers are `later` in `TUNE`. In journeys 3, 4 and 5 foes also hit softer at the start, by 55%, 52% and 20%, and reach full strength at 14:00 (`young`), because the Warlord's riders and the musketeers come before you have grown.

I tried this on a copy of the game with 4-minute ages and starts from nothing. There were 4 to 6 bot runs for each monster, without the new bosses, so these are rough:

| Test | Typical length of a run |
|---|---|
| Ages 1–5, empty store | 4:54 to 5:51 |
| Ages 1–5, store level 1 | 6:03 to 12:04 |
| Ages 1–5, store level 3 | 15:29 to 19:32 |
| Ages 1–5, store level 5 | Reaches 20:00 |
| Ages 2–6, store level 3 | 10:35 to 14:22 |
| Ages 2–6, store level 5 | 16:03 to 20:00 |

Your idea holds: with the same store, a run that starts in age 2 ends 2 to 6 minutes sooner. The test also showed four things to change:

1. **Fewer levels don't come by themselves.** Later foes drop bigger gems, so a party starting in age 2 was level 29 in Gunpowder, against 30 for one starting in age 1. Making each level cost 1.5 times as many gems in journey 2 brings that to 26. **[Proposed]**
2. **Gold comes too late.** With 8 ranks, a typical run gets its first gold skill at minute 14 to 19, if at all, so the new top versions would hardly be seen. With 6 ranks it's minute 12 to 18, or minute 4 to 6 if you go for one pair from the start, and a run ends with 1 to 3 of them (3 or 4 if you go for them). So **6 ranks instead of 8**. **[Proposed]** *Later: 7 ranks **[You]**, because levels now come faster in the second half of a run.*
3. **The first age got easier,** because it now lasts a minute longer. The Mammoth Rider at 3:00 should bring an empty-store run back to about 4:30.
4. **Journey 2 is close to the limit of today's store.** With 1.5 times the gem cost, everything bought still ended at 14:53 to 17:56. The new top skills will help, but later journeys need more. So each journey you beat **opens 2 more levels of every basic and advanced store upgrade**. **[Proposed]**

**The start of a later journey is gentler. [Proposed]** With nothing but your first skill, the real Village killed most monsters in one or two minutes, even with the store of someone who had just won journey 1. So a later journey starts at 15% of its extra difficulty and has all of it after 7 minutes, and levels get to their full price by level 12. From journey 3 on, the gentle start lasts 100 seconds longer for each journey. The numbers are `gentle` in `TUNE`.

## 5. Maxed skills by journey

The rule stays the same: an active and its partner both at full rank turn into the top version.

- **Journey 1:** today's gold versions.
- **Journey 2 (built for the 23 marked skills):** the first pair you finish gets a new **crimson** version instead. It does something new and looks different, it isn't just stronger. Every player can have **one**; all later pairs turn gold. **[You]**
- **Journey 3:** the same, with **two** crimson ones for each player: whichever you finish first. **[You]**
- **How it works:** pairs without a crimson version turn gold and don't use up your red one. The cards and the pause screen show in red what can still turn crimson. A checkpoint remembers which one it was.
- **Journeys 3 to 6:** they use the same crimson versions. Every red skill you have also makes all your damage 6% higher in journey 3, 12% in journey 4, 18% in journey 5 and 24% in journey 6 (`redder` in `TUNE`). The limit stays at two until we decide otherwise. **[Proposed]**

**What this replaces [You]:** the late skills, the 2 + 2 extra slots from Gunpowder on, and the building levels that came with them. Everybody has 5 active and 5 passive slots for the whole game. The work isn't lost: rockets, ghosts, falling fire, the death ray, the thrown trees, the steam tank, the airship and the great cannon come back below as crimson versions (marked ♻).

**Build first** marks each monster's most-used skills. Those 23 are live. The others stay gold until theirs is ready.

**Balanced against each other [You]:** measured in a thick crowd and against one boss, some crimson skills did several times as much as others. The Bone Dragon, Exploding Toads, Falling Star, Avalanche, Canyon, Ghost Parade, Iron Titan, Bone Riders and Great Cannon are stronger now. In damage per second, the Bone Dragon went from 396 to about 3,350 in a crowd and from 187 to 230 against a boss. The Sky Brood does 2,640 and 143. Rocket Towers do 749 and 369: they are for bosses and flyers.

### Dragon

| Skill | Crimson version | What's new | Build first |
|---|---|---|---|
| Lay Egg | **Sky Brood** | The young dragons take flight. They cross trees and walls, foes on foot can't reach them, and they swoop down breathing fire | ✔ |
| Fire Breath | **Sunfire** | The flame bounces on to two more groups of foes | ✔ |
| Dragon Dive | **Falling Star** ♻ | You stay up twice as long, and burning rocks fall along your path, six more where you land | ✔ |
| Fire Nest | **Living Volcano** | Lava flows from it towards the nearest crowd | |
| Tail Sweep | **Spiked Tail** | Throws spikes in every direction | |
| Wing Buffet | **Twister** | Leaves two tornadoes that wander and pick foes up | |

### Necromancer

| Skill | Crimson version | What's new | Build first |
|---|---|---|---|
| Raise Skeleton | **Bone Riders** | Skeletons ride bone horses and charge through crowds | ✔ |
| Death Wail | **Ghost Parade** ♻ | Every scream sends out ghosts that hunt foes | ✔ |
| Summon Golem | **Bone Dragon** | Enormous, with wings. A wide sea of darkness under him hurts, stuns and drains whole crowds, he spits bones, and every 4 seconds a burst of night stuns them all **[You]** | ✔ |
| Bone Crypt | **Cathedral** | A tower with a bell. Each ring raises everyone who fell nearby | |
| Rusty Sword | **Soul Scythe** | The blade flies out and comes back | |
| Death Mark | **Death Himself** | A reaper walks to the marked foe and finishes it. Golden foes and bosses take a heavy hit | |
| Grave Hands | **Giant's Grave** | One huge hand grabs a crowd and throws it | |
| Bone Shield | **Rib Cage** | The wall closes around foes and crushes them | |

### Evil Dwarf

| Skill | Crimson version | What's new | Build first |
|---|---|---|---|
| Bolt Tower | **Rocket Towers** ♻ | Towers shoot rockets that chase foes, flyers first **[You]** | ✔ |
| Powder Keg | **Fire Kegs** | Each keg bursts into smaller kegs that burst again | ✔ |
| Pack Up | **Iron Titan** ♻ | The walking castle is an iron giant: bigger, tougher, and it hits twice as hard. The button makes it stand up or sit down | ✔ |
| Trap Kit | **Minefield** | Traps spread by themselves and fling foes into the air | |
| Sparking Pickaxe | **Storm Hammer** | Thrown at a crowd, comes back, repairs what it flies over | |
| Rivet Gun | **Gatling Gun** | Never stops, and swings from foe to foe | |
| Clockwork Mole | **Great Worm** | One giant drill worm that swallows foes from below | |

### Evil Scientist

| Skill | Crimson version | What's new | Build first |
|---|---|---|---|
| Toxic Cloud | **Living Cloud** | A second cloud leaves you and hunts by itself | ✔ |
| Dynamite | **Black Hole** | Pulls the whole crowd in, then blows up | ✔ |
| The Creature | **The Bride** | A second creature. When one falls, the other revives it | ✔ |
| Storm Machine | **Death Ray** ♻ | Lightning becomes a ray that sweeps across the screen | |
| Igor | **Igor's Airship** ♻ | Igor flies, still fetches gems, and drops bombs | |
| Overload | **Ball Lightning** | A ball rolls through the crowd, zapping all it passes | |
| Tesla Coil | **Lightning Fence** | Lightning runs between all your buildings and hurts whoever crosses | |

### Ogre

| Skill | Crimson version | What's new | Build first |
|---|---|---|---|
| Club | **Tree Trunk** ♻ | He swings a whole tree. Every fourth swing it flies through the crowd | ✔ |
| Ground Stomp | **Canyon** | The ground splits in three directions, wide and deep, and foes fall in | ✔ |
| Bull Rush | **Avalanche** | He turns into a rolling boulder that grows with each foe it hits | ✔ |
| Roar | **Giant** | He grows to twice his size while it lasts | |
| Boulder Toss | **Falling Moon** | One huge rock that rolls on after it lands | |
| Spiked Chain | **Wrecking Ball** | An iron ball on the chain circles him all the time | |
| War Drum | **War Band** | Two small ogres come out of it and fight | |

### Vampire

| Skill | Crimson version | What's new | Build first |
|---|---|---|---|
| Bats | **Night Terrors** | Giant bats. Every bite heals you | ✔ |
| Blood Feast | **Red Tide** | Three waves of it, each wider than the last | ✔ |
| Mist Form | **Swarm of Bats** | You turn into bats. When you turn back, ten of them stay and hunt | ✔ |

His other skills turn gold for now.

### Witch

| Skill | Crimson version | What's new | Build first |
|---|---|---|---|
| Bubbling Brew | **Bottomless Swamp** | Huge puddles that hold foes and stay twice as long | ✔ |
| Black Cat | **Pride of the Night** | Three panthers hunt for you | ✔ |
| Frog Curse | **Exploding Toads** | Frogs blow up when they are beaten, and that sets off the next one. Bosses can't be frogs, so it bursts under them instead | ✔ |

Her other skills turn gold for now.

### Everyone

| Skill | Crimson version | What's new | Build first |
|---|---|---|---|
| Fireballs | **Phoenix** | A burning bird circles you and dives at foes | ✔ |
| Catapult | **Great Cannon** ♻ | Three shells in a row at the toughest foe, from far away | ✔ |
| Barricade | **Dragon's Teeth** | Walls with spikes that throw attackers back, and gates that open for monsters | |

## 6. The town by journey

In journey 1 it works as it does now, up to building level 4. Because Gunpowder is now the last age and the town must not fall behind there, buildings get 15% more health and 5% more damage with each age. **[Proposed]**

Journey 2 and later, live **[You, details proposed]**:

| Size | How it looks | What it does, on top of today's bonuses |
|---|---|---|
| **Camp**, 3 buildings | Stone paths, torches, tents, monster flags | A campfire: whoever stands near it heals slowly |
| **Fort**, 5 | A wooden wall with towers joins the outer buildings. Goblins walk around on it | The wall slows foes, and the goblins throw stones |
| **Castle**, 8 | Stone walls, gates, and a keep in the middle with lit windows and banners in the players' colours | The keep rings its bell every 20 seconds, which stuns every foe nearby. A fallen teammate rises there by himself after 15 seconds |

- Buildings go up to level 6 and look different at 3 and at 5: wood, then stone, then dark iron with glowing windows.
- Golden foes and bosses break holes in the wall. Foes walk through a hole at full speed. Stand next to it for 4 seconds to close it, or a bit over 1 second in the quiet after the fight. **[You, numbers proposed]**
- Where the town is and what counts as inside: see "The shared base" in the game design.
- The numbers of buildings needed stay the same, and everybody's buildings still count together.
- Foes keep coming in through the gates, and monsters always get through, so nobody can lock themselves in.

## 7. Starting a game

- **The age picker becomes a journey picker.** It shows six pictures, and locked ones say which boss opens them.
- **In a group, the host picks** from what the host has unlocked. Everyone in the group when the last boss falls unlocks the next journey, fallen or not. A guest can be carried into a journey they haven't unlocked. **[Proposed]**
- **Coins, store upgrades and settings stay.** Everybody starts at journey 1, including testers who have already beaten the Mothership. With a well-filled store they'll get through it quickly.
- Beating a last boss gives 100 coins to everybody each time.

### What happens to CONTINUE and the saved parties [Proposed]

You asked for these two updates ago, but starting from nothing changes what they're for. Retrying the last boss from a save would skip the 16 minutes that make him hard.

- CONTINUE stays, as **practice**: it takes you back to the start of any age you reached in this journey, and coins count.
- **Beating the last boss only unlocks the next journey if you played from the journey's first age.**
- Saves are kept per journey. The first saves made by the bot go away, and so do saves from the old 3-minute ages, because they no longer fit.

## 8. Build order

Each step gets tested with the bot and published, so you can try it on the iPads.

| Step | What | You'll notice |
|---|---|---|
| **1** | Ages 1–5 in 20 minutes, from nothing. Journey picker with only the first journey open. 6 ranks, 5 + 5 slots, late skills gone, practice saves | Shorter games, gold skills sooner |
| **2** | Bosses 1 to 4, and the King's Cannon in his final form | A real ending to journey 1 |
| **3** | Journey 2: ages 2–6, the normal King's Cannon, the Armoured Train | Something to unlock |
| **4** | Crimson versions marked "build first" (23), and the new town | Flying dragons, rocket towers, castles |
| **5** | The other 21 crimson versions | Every pair is worth finishing |
| **6** | Journeys 3 to 6 and their bosses, more store levels | The long road to the Mothership |

**Steps 1 to 4 and 6 are live.** Step 5 is still open.

## 9. Decisions

I'd go ahead with these unless you say otherwise:

1. **New players still fall at about 4 to 5 minutes**, now usually to the Mammoth Rider. "Dying at the first meeting with the last boss" is for players who have built up their store that far.
2. **CONTINUE is practice only** and doesn't unlock anything.
3. **6 ranks instead of 8.** You raised it to 8 for the 30-minute game, to push gold back. In 20 minutes it comes too late.
