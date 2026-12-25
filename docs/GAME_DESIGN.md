# Survival as a Monster: Game Design (draft 10)

Working title. **[You]** marks what you specified. **[Proposed]** marks a suggestion that is open to change. All numbers are starting points for tuning.

**Coming next:** 20-minute games of 5 ages each, with a boss for every age. See [FIVE_AGES_DESIGN.md](FIVE_AGES_DESIGN.md). This document describes the game as it is now.

## 1. The game in brief

You are the monster. Villagers pour in to kill you, and the longer you survive, the further their technology advances, from cavemen with clubs to flying saucers. You will die. You spend your coins, come back stronger, and see a little more of history each time.

- 1 to 5 players, designed around 5, fully playable solo **[You]**
- Five monsters, each with its own skills plus a shared set anyone can pick **[You]**
- Long game with slow upgrades **[You]**
- A full run is 30 minutes: 10 eras of 3 minutes each **[Proposed]**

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

**From Gunpowder on, everybody has 2 more slots of each kind: 7 actives and 7 passives [You].** That also goes for runs that start in Gunpowder or later. The numbers are `modern` in `TUNE`.

### The lottery

On each level-up you see 3 cards, a mix of actives and passives, and pick 1 **[You]**.

- A new skill takes up a slot for the rest of the run **[You]**
- A skill you already own can appear again. Picking it raises its rank, up to 8 **[You]**, and uses no extra slot.
- Upgrades to skills you own come up 3 times as often as new skills **[You]**. Early on there is little to upgrade, so the first few level-ups still show more new skills.
- A new building comes up 3 times as often as any other new skill **[You]**. Until you own one, every other lottery has a building for sure.
- Each monster's must-haves come up 3 times as often when new, and twice as often as upgrades **[You]**: Lay Egg and Brood Bond; Raise Skeleton, Undying Legion, Bone Archers and Corpse Burst; the Dwarf's Bolt Tower, Barricade, Catapult, Stonemason, Master Builder, Forge Fire and Flak Tower. For the others **[Proposed]**: Dynamite, Bigger Bang and The Creature; Club, Big Hands and Ground Stomp. The list is `CORE` in the rules.
- **Everybody has a special [You]:** a big attack with a wait, so being ready sooner matters to every monster. Dragon Dive, Death Wail, Powder Keg, Dynamite and Ground Stomp **[Proposed]**. The card says "YOUR SPECIAL". It is in the first lottery, and in every other one until you take it (as long as you have a free slot). It counts as a must-have, and so does Quick Recharge for everybody; once you have the special, a missing Quick Recharge is offered like a missing must-have partner. The list is `SPECIAL` in the rules.
- **Partners come up a lot [You]:** while you have an active but not its partner, half of all lotteries offer a missing partner. For a must-have like Brood Bond, Undying Legion, Flak Tower, Bigger Bang or Big Hands it is 3 out of 4. It also works the other way: a new active comes up 3 times as often when you already have its partner. Once you have both halves, their upgrades come up twice as often, until the super version is there. The numbers are `partner` and `pair` in `TUNE`.
- Once your active slots are full, new actives stop appearing. The same goes for passives.

**Fairness rules [Proposed]:**

1. You start with your ★ skill already in an active slot, leaving 4 actives and 5 passives to choose.
2. Your ☆ skill is always one of the cards in your first lottery. You may refuse it.
3. The three cards always include at least one active and one passive, while both are still possible.
4. A passive that needs a certain skill appears only once you own that skill. Brood Bond needs Lay Egg, for example.
5. No rule is needed for flyers: almost everything hits them (see the checks in section 3). **[Proposed]**

### Levelling [Proposed]

- Each level gives back 15% of your max health, and adds 3% of your starting max health and 3% damage **[You, numbers proposed]**
- About 7 levels in the first 3.5 minutes, and about 35 in a full run
- Ten full slots at rank 8 would take 79 picks. Even a winning run can't max everything.
- Ranks 6 to 8 go on like the ones before, and skills that get one more of something at ranks 3 and 5 get another at 7. Exceptions, so nothing gets out of hand: babies and skeletons get only one more after rank 5, towers none, and passives such as Undying Legion, Dark Pact, Master Builder and Lab Notes grow at half speed or less.
- Every active is **paired** with one passive. When both reach rank 8, the active turns into its **super version** by itself. Both keep their slots, and one passive can serve several actives. Cards show the partner, the pause screen shows every pair, and super skills turn gold.

| Monster | Active | Passive | Super version | What it does |
|---|---|---|---|---|
| Dragon | Fire Breath | Burning Ground | Dragonfire | Blue fire that goes through shields, wider and longer |
| Dragon | Tail Sweep | Power | Wrecking Tail | Sweeps all the way around you, harder and more often |
| Dragon | Lay Egg | Brood Bond | Elder Dragons | Eggs hatch in 2 seconds, into much bigger dragons |
| Dragon | Wing Buffet | Walk Speed | Hurricane | A storm that hurts, reaches much further and is ready sooner |
| Dragon | Dragon Dive | Quick Recharge | Comet Crash | A gigantic crash that throws fireballs all around |
| Dragon | Fire Nest | Regen | Volcano | Spits fireballs all around and burns a wider circle |
| Everyone | Fireballs | Power | Meteor Shower | 14 big fireballs that fly through foes |
| Everyone but the Necromancer | Barricade | Health | Castle Walls | Up to 5 long, tough walls that shoot twice as fast |
| Everyone | Catapult | Stonemason | Fire Catapults | Up to 3 of them, throwing three burning rocks at a time |
| Necromancer | Rusty Sword | Regen | Vampire Blade | Cuts all around you, and every foe it hits heals you |
| Necromancer | Death Mark | Soul Harvest | Reaper's Mark | When you beat the marked foe it explodes, and the next one is marked |
| Necromancer | Grave Hands | Quick Recharge | Graveyard | Hands in five places at once, and they hold much longer |
| Necromancer | Raise Skeleton | Undying Legion | Army of the Dead | 3 skeletons at a time, 5 more at once, and all are stronger |
| Necromancer | Bone Shield | Health | Bone Fortress | A full circle of bone walls around you |
| Necromancer | Summon Golem | Corpse Burst | Bone Colossus | A giant golem, twice as tough and twice as strong |
| Necromancer | Death Wail | Quick Recharge | Banshee Choir | Twice as loud and much wider, and it heals you and your minions |
| Necromancer | Bone Crypt | Bone Archers | Necropolis | Raises two at a time, and you can have 4 more |
| Dwarf | Sparking Pickaxe | Power | Thunder Pickaxe | Every swing throws lightning, and repairs twice as much from further away |
| Dwarf | Rivet Gun | Quick Recharge | Rivet Storm | Fires twice as fast, straight through foes |
| Dwarf | Clockwork Mole | Walk Speed | Drill Army | Six bigger moles that stun for longer |
| Dwarf | Bolt Tower | Flak Tower | Siege Towers | All towers shoot faster, and every other shot bursts |
| Dwarf | Powder Keg | Quick Recharge | Rolling Thunder | Three bigger kegs at once |
| Dwarf | Trap Kit | Home Turf | Killing Field | Covers five times as much ground, for longer |
| Dwarf | Pack Up | Forge Fire | Walking Fortress | Everything you built grows legs and follows you |
| Scientist | Toxic Cloud | Mutagen | Plague | A much wider and stronger cloud |
| Scientist | Storm Machine | Static Charge | Thunderstorm | Seven big lightning strikes at once |
| Scientist | Igor | Walk Speed | Super Igor | Races across the whole screen and grabs everything near him |
| Scientist | Dynamite | Bigger Bang | Doomsday Bomb | A gigantic explosion that leaves the ground burning |
| Scientist | The Creature | Health | It's Alive! | Bigger, stronger, and heals itself all the time |
| Scientist | Overload | Unstable Formula | Chain Reaction | Jumps to 12 more foes, and your cloud never stops |
| Scientist | Tesla Coil | Quick Recharge | Storm Tower | Lightning jumps to 6 more foes and hits much harder |
| Ogre | Club | Big Hands | Whirlwind | The club never stops spinning |
| Ogre | Boulder Toss | Power | Rockslide | Five heavier boulders at once |
| Ogre | Ground Stomp | Thick Hide | Earthquake | Shakes a huge area, hits much harder and stuns longer |
| Ogre | Roar | Bad Temper | Rampage | Lasts 3 seconds longer, and you hit 50% harder during it |
| Ogre | Spiked Chain | Bone Crusher | Chain Storm | Chains whip all around you and drag everybody in |
| Ogre | Bull Rush | Momentum | Stampede | Longer and wider, and it ends with an earthquake |
| Ogre | War Drum | Regen | Thunder Drum | Beats faster, wider and much harder |

**Golden foes:** about every 90 seconds a bigger, golden foe walks in. Beating it opens a treasure chest: 3 coins and one rank on a random skill you already have. Every third one is a **boss** with a crown and a chest of 8 coins and three ranks on different skills. Chests never fill a new slot; ranks that have nowhere to go become a bit more damage. In a group everybody gets the coins and ranks up their own skills, and golden foes have more health the more players there are. A slot machine shows the prize while the game goes on: three the same for a golden foe, one prize per reel for a boss, with a strip below showing what your friends won.

**Music:** our own tunes, played note by note without sound files: one for the menus, one per age, one while a boss is alive and one for the Mothership. **[You]** Each has its own instruments, drums, speed and feel: menus = a spooky music box waltz; Stone Age = skin drums and a bone flute; Village = a fiddle jig; Knights = slow trumpets and a choir; Cavalry = galloping hooves and guitar; Gunpowder = marching drums and a fife; Rapid Fire = rock guitars; Biplanes = bouncy old-time piano; Helicopters = funky jungle groove; Drones = robot disco; Saucers = an eerie space whistle; the Mothership = a fast church organ. `loud` in each tune keeps them equally loud. A golden foe or a big wave adds drums and speed. MUSIC and SOUND have their own buttons; M switches both.
- Solo: the game pauses while you choose. Co-op: no pause. The cards wait at the bottom of the screen until you click or tap one.

## 3. Skills and monsters

★ = owned from the start. ☆ = guaranteed in the first lottery.

### Shared actives

Anyone can pick these, but they work better for some monsters **[You]**.

| Skill | What it does | Strong | Weak |
|---|---|---|---|
| Fireballs | Shoot out from you in several directions. Hits air. **[You]** | Dragon | Necromancer, Ogre |
| Barricade | Builds a wall by itself between you and the nearest crowd. At rank 3 it becomes a tower that fights back. **[You]** | Dwarf | Dragon |
| Catapult | Builds a catapult by itself where you stand. It lobs rocks at the biggest crowd. 1 at a time, 2 from rank 3 | Dwarf, Ogre | Necromancer |

**[Proposed]** Strong means 30% better, weak means 25% worse, and everyone else is normal. For the Barricade, this covers its health as well as its damage. The card shows a thumbs up or down so players learn the matches.

The Boomerang and the Spinning Axe were taken out **[You]**. A checkpoint that still has one gives as many cards to pick as it had ranks. The Necromancer never gets the Barricade, because he has his Bone Shield **[You]**.

Barricade counts as a structure, so the Dwarf's structure passives improve it too. Teammates can walk around walls but never get trapped by them.

### The shared base

Everybody can build, not just the Dwarf **[You]**. Each other monster has one building of its own. It works by itself, and it also helps every monster and building within its dashed ring, whoever owns them. **[Proposed]**

| Building | Whose | What it does | What it gives the base (rank 1 to 8) |
|---|---|---|---|
| Fire Nest | Dragon | Burns foes that come close | Hit 7% to 21% harder |
| Bone Crypt | Necromancer | Skeletons climb out of it, within his normal limit | Heal 0.2 to 0.9 a second. Buildings mend 4 times as fast as that |
| Tesla Coil | Scientist | Zaps a foe and jumps to others | Skills, towers and buildings ready 6% to 20% sooner |
| War Drum | Ogre | Its beat stuns and pushes foes | Hits hurt 9% to 30% less |

- You can have 1 at a time, and 2 from rank 3.
- **Improving:** once you have as many as you can, building again next to one makes it better, up to level 4, and repairs part of it. Each level adds 20% health, 10% damage, 6% reach and 12% more help for the base. The button then says "Improve" and a golden ring shows which one. Towers take longer for each next level. Barricades and Catapults improve by themselves while you stay close.
- **The town keeps up with the times [You]:** in Gunpowder, everything you have built goes up to at least level 3, new buildings start there, and the top level becomes 6 (these last two levels count double, and look like steel). In Gunpowder and each later age, buildings also get 50% more health and 15% more damage, including the ones already standing. **[Numbers proposed]**
- **Moving:** build somewhere else and the farthest one comes down. The new one keeps all but one of its levels. In a run that starts in a later age, buildings start at level 2.
- **Camp, fort, castle:** 3, 5 or 8 buildings close together, everybody's counted (each friend raises those numbers by 1, 2 and 3). Each step makes gems fly to you from further away while you stand in it, repairs the buildings, and makes them hit 4% harder.
- Two of the same sort don't add up: the best one counts. Different sorts do, so a mixed group makes the best base.
- A building doesn't help itself.
- Any monster that stands next to a building repairs it, 1.5% of its health a second. That includes friends' towers and walls.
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

### The five monsters

| Monster | Role | Health | Speed | Strength | Weakness |
|---|---|---|---|---|---|
| Dragon | Area damage, growing brood | 112 | Fast | Clears crowds in a cone | Eggs need protecting |
| Necromancer | Summoner, blocker | 80 | Medium | Many bodies between him and foes | Weak when the army is down |
| Evil Dwarf | Builder | 110 | Slow | Strongest in a prepared spot | Being forced to move |
| Evil Scientist | Burst and close-range aura | 70 | Medium | Huge single moments | Fragile, long cooldowns |
| Ogre | Front-line fighter | 120 | Medium | Takes the most damage **[You]** | Short reach |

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
| Pack Up | Button | Pulls all your structures to your position |
| Flak Tower | Passive | Every third tower built is a flak tower, strong against air |
| Forge Fire | Passive | Structures close together attack faster |
| Overbuilt | Passive | Structures gain health and explode when destroyed |
| Master Builder | Passive | More structures at once, built faster |
| Home Turf | Passive | You take less damage near your structures |

**Best-known super version, Walking Fortress:** Pack Up + Forge Fire. Everything you built grows legs and follows you. All pairs are in the table above.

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

**Best-known super version, It's Alive!:** The Creature + Health. Bigger, stronger, and heals itself all the time. All pairs are in the table above.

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

### Two checks on every monster

- **Hits air by era 7**, when the biplanes arrive. Only things on the ground miss flyers: flames and traps on the floor, stomps, moles and the Necromancer's grasping hands. Everything else hits them, and Flak hits them twice as hard. **[Proposed]**
- **Answers ranged foes by era 4.** Archers punish anyone standing still, which hurts the Dwarf most.

### Late skills

These only turn up from Gunpowder on **[You]**, just when the extra slots open. Until you have them they come up 4 times as often as other new skills, and every other lottery has one for sure while you have room. None of them needs a button, because there is no room for a sixth. **[Proposed]**

| Skill | Whose | What it does | Partner | Super version |
|---|---|---|---|---|
| Great Cannon | Everyone, strong for the Dwarf | A building that blasts the toughest foe, far away. 1 at a time, 2 from rank 3 | Steel Plating | Monster Cannons: 3 of them, three foes at once |
| Rockets | Everyone, strong for Scientist and Dwarf | Chase foes, flyers first, and blow up | Armor Breaker | Rocket Rain: nine at once |
| War Balloon | Everyone | Floats above you and drops bombs. Nothing can hit it | Long Range | Zeppelin: three bombs at a time |
| Rain of Fire | Dragon | Burning rocks fall on crowds and set the ground on fire | Burning Ground | Armageddon: nine at once |
| Hungry Ghosts | Necromancer | Ghosts hunt foes and fly right through them | Dark Pact | Ghost Parade: ten, for longer |
| Steam Tank | Dwarf | Drives along, and its shells burst | Overbuilt | Iron Titan |
| Death Ray | Scientist | Burns through a whole line of foes | Lab Notes | Doom Ray: three wider rays |
| Tree Toss | Ogre | Hurls a tree straight through the crowd | Bone Crusher | Flying Forest: three huge trees |
| Steel Plating | Everyone, passive | Buildings: 12% more health per rank, and they repair themselves | | |
| Long Range | Everyone, passive | Skills and buildings cover 4% more per rank | | |
| Armor Breaker | Everyone, passive | 8% more damage per rank to machines, flyers and golden foes | | |

## 4. The eras

Your technology order is kept, spread over 10 eras.

| # | Minutes | Era | New foes | What changes for players | Boss idea |
|---|---|---|---|---|---|
| 1 | 0–3 | Stone Age | Clubmen, rock throwers | Learn to move | Mammoth rider |
| 2 | 3–6 | Village | Pitchfork mobs, dogs, wizards | Dense crowds, first magic to dodge | Archwizard |
| 3 | 6–9 | Knights | Swordsmen, shield bearers | Shields block from the front | Black Knight |
| 4 | 9–12 | Cavalry | Mounted knights, archers | Fast charges, arrow volleys | Warlord on horseback |
| 5 | 12–15 | Gunpowder | Musketeers, cannons | Long-range lines you must break up | Siege cannon |
| 6 | 15–18 | Rapid Fire | Machine gunners, trucks | Sustained fire, use cover | Armoured train |
| 7 | 18–21 | Biplanes | Biplanes, paratroopers | First flyers, foes land behind you | Zeppelin |
| 8 | 21–24 | Helicopters | Helicopters, tanks | Flyers that hover and follow | Gunship |
| 9 | 24–27 | Drones | Drone swarms, shield drones | Small, fast, everywhere | Drone carrier |
| 10 | 27–30 | Saucers | Flying saucers, teleporting troops | Walls and distance stop working | Mothership |

- **How the new foes work [Proposed]:**
  - Machine gunners fire 6 bullets in a row. Trucks charge at you from far away.
  - Biplanes fly past and drop bombs. Paratroopers float down onto a red ring, and can't hurt you or be hit from the ground until they land.
  - Helicopters hover near you and fire bursts. Tanks shell a red circle.
  - Drones come in swarms. A shield drone's blue bubble protects the foes inside it, so take the drone out first.
  - Robots just keep walking. Aliens blink from place to place. Saucers hover and shoot a beam down into a red circle.
- **The Mothership** arrives at 30:00. It fires rings of orbs, beams into red circles, and calls in more foes. Below half health it gets faster. Its health grows with the size of the group. Winning gives everybody 100 coins.
- Older foes thin out as new ones arrive, and a few linger for comedy.
- The map ages too: caves become a village, then a castle, a factory and a neon city.
- **Beating the Mothership wins the run [You].** An endless mode can come later.
- **The Mothership is the only boss we have to build.** The bosses for eras 1 to 9 are ideas we may layer in later **[You]**. Until then, each of those eras ends with a larger wave of its own foes. **[Proposed]**
- **Each era starts calmer and builds up [You].** New foes hit harder, so from the Village on an era starts with half the normal number of foes, is back to normal after a minute, and reaches 1.2 times before the last wave. The tight mobs shrink the same way, and no golden foe comes in the first 45 seconds. The numbers are `build` and `eliteLate` in `TUNE`. **[Numbers proposed]**

### Look [You]

Hand-drawn, like the platformer. **[Proposed]** A cartoonish dark comedy with no gore: defeated foes pop, tumble or run away.

## 5. The early wall

**Target [You]:** without store upgrades, even the best players fail early. This was 3 to 4 minutes at first. After playtesting you asked for it to be a bit easier, so a typical bot run now ends at about 3:30 to 4:30.

That puts a new player's first death right as era 2 begins. They see pitchforks and wizards, then die wanting to see more.

How it works **[Proposed]:**

- No health regeneration at the start **[You]**, so every hit in a run is permanent
- Foe health and numbers grow faster than in-run levels alone can match
- Store upgrades multiply with in-run levels, so each purchase extends the run

**Checkpoints [You].** At the start of each age, the host's device saves what every monster in the game has: level, skills, buildings and helpers. A new save replaces the old one of that monster and age. A monster that wasn't in the game keeps its older save. So starting in a later age means starting with the latest party, and there is nothing to pick.

- **After losing**, the host has a big CONTINUE button: back to the start of the age you lost in. The group screen (and, alone, the screen where you choose your monster) still has the ages 1 to 10, with the level each monster will have.
- **First saves:** a device without saves uses ones from real bot runs (`SEEDS` in `index.html`, made with `node tools/balance-bot.js --seeds`). Make them again after big changes to skills.
- **[Proposed]** details: a solo run saves too, on the same list. Coins and store upgrades are not in a checkpoint: everybody uses their own. Buildings and helpers come back in full health. Cards you hadn't picked yet are still waiting.
- **Joining in the middle of a run:** you get the host's save of your monster for this age, and cards for the levels the group has gained since.
- No foes come for the first 8 seconds, plus 2 for each card somebody still has to pick.
- Each age skips 3 minutes. Skipped ages don't count towards your longest run.

**How we check it:** a bot that dodges well plays hundreds of runs at high speed. With an empty store, the typical death must fall between about 3:30 and 4:30, and few runs should pass 5. We re-run it after every balance change.

**Now, typical bot runs:** empty store Dragon 3:48 (20 runs), Necromancer 4:15, Dwarf 3:52, Scientist 4:19, Ogre 4:22 (30 runs; 12 for the others), two players 4:02 and five players 4:53 (8 runs each). With every upgrade at level 2 (6 runs each): Dragon 8:55, Necromancer 9:55, Dwarf 9:45, Scientist 10:28, Ogre 10:08 (8 runs). The results below are from before the game was made easier.

**With all ten ages, typical bot runs** (3 runs each, so rough; 2 for level 10):

| All upgrades at | Dragon | Necromancer | Dwarf | Scientist | Ogre |
|---|---|---|---|---|---|
| Level 3 | 13:55 | 15:46 | 16:22 | 15:42 | 12:23 |
| Level 5 | 29:02 | 22:28 | 24:08 | 21:02 | 29:33 |
| Level 7 | 32:29, no wins | 28:57, no wins | wins 3 of 3 | wins 2 of 3 | wins 3 of 3 |
| Level 10 | wins in 0:53 | wins in 0:58 | wins in 0:58 | wins in 3:18 | wins in 4:04 |

"Wins in" is how long the Mothership fight takes. From minute 14, foes gain an extra 18% health and 7% damage per minute; without that, a level 5 store won easily.

**First results, solo Dragon:** with an empty store, 95% of 40 bot runs ended between 3 and 4 minutes, typically at 3:24, and none passed 5. Choosing lottery cards at random gave almost the same answer. With all 8 current upgrades at level 5, a typical run reached about 6 minutes. Adding things to find and things in the way left this unchanged: 91% of 32 runs ended between 3 and 4 minutes, typically at 3:23, and none passed 5. A first run now earns about 12 coins. A bot is only a stand-in for a good player, so real playtests decide.

**With the Ogre and groups (step 2), empty store:**

| Who | Bot runs | Typical | Range | Between 3 and 4 min |
|---|---|---|---|---|
| Dragon alone | 20 | 3:37 | 2:49–4:11 | 80% |
| Ogre alone | 20 | 3:52 | 3:24–4:13 | 75% |
| Ogre, random cards | 10 | 3:54 | 3:00–4:30 | 70% |
| Dragon + Ogre | 10 | 3:15 | 2:40–3:46 | 70% |
| Five players (monsters used twice) | 6 | 3:01 | 1:50–3:20 | 50% |

None passed 5 minutes. With all 8 current upgrades at level 3, both monsters typically last about 6 minutes. Groups run a little shorter because the bots seldom rescue each other. The five-player numbers are only a first look until there are five monsters.

## 6. The store

26 upgrades with 5 levels each, 130 purchases in total. Upgrades apply to **all** monsters except the five masteries, so trying a new monster never means starting over.

Each level costs 1×, 2×, 4×, 7×, then 12× the base price.

**Basic, base price 5 coins (8)**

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

**Advanced, base price 10 coins (10)**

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
| Giant Killer | +8% damage to bosses. Added along with the earlier bosses, since one boss at minute 27 doesn't justify it. |

**Rare, base price 20 coins (8)**

| Upgrade | Per level |
|---|---|
| Second Wind | Revive once per run at 10% health, +10% per level |
| Second Thoughts | +1 reroll of level-up choices per run |
| Head Start | Begin each run with +1 level |
| Five masteries, one per monster | Improves that monster's starting skills |

Minion Vigor and Minion Fury do little for the Ogre, so his mastery should be a bit stronger.

### Does the economy work?

"Scarce coins" and "a vast store" pull against each other, so I modelled them. Coins start at your rate of 3 per minute and rise by era:

| Era | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Coins per minute | 3 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 15 | 18 |

A first run earns about 12 coins, enough for 2 basic upgrades. A full 30-minute run earns about 250. The whole store costs 7,800.

| Run | Typical survival | Upgrades owned |
|---|---|---|
| 1 | 3.5 min | 0 |
| 5 | 5.7 min | 9 |
| 10 | 7.8 min | 19 |
| 20 | 12 min | 39 |
| 30 | 17 min | 61 |
| about 45 (11 hours in) | **First win** | 100 |
| about 63 (20 hours in) | Win | 130, store complete |

**This is a rough model.** It assumes players can win after spending about 40% of the store's total cost, and that they always buy the cheapest upgrade. It ignores Greed, skill differences and quitting early. Under other assumptions the first win ranged from 7.5 to 17 hours. We start with this pace and adjust it after playtesting **[You]**. If coins stayed at 3 per minute throughout, a full run would earn only 90, so the rise by era matters.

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
- **Going down:** a fallen monster leaves a grave. A teammate standing on it for 5 s revives them at half health. Each later fall takes 3 s longer. The run ends when everyone is down.
- **Scaling:** each extra player adds 75% more foes, the same rate as the platformer, so 5 players face 4 times as many. Past 400 live foes, the rest becomes extra health.
- **No pausing:** the pause button opens a small menu with the code and the players while the game goes on.
- **Splitting up:** foes spawn around every player, so a scattered team is naturally in more danger.

Team combinations to encourage: the Ogre's Roar pulls foes into the Scientist's aura, Bone Shield protects Dragon eggs, and Dwarf towers cover a teammate reviving someone.

### Everyone brings their own upgrades [You]

- Each player uses and keeps their own store upgrades. There is one save for both solo and group play.
- This differs from the platformer, where guests get a copy of the host's coins and upgrades.
- Every coin picked up counts in full for every player and is saved right away, so a lost connection never costs anyone their earnings.
- Each device applies its own upgrades to its own monster, minions and structures. The host only needs the resulting damage.
- Growth and Greed affect only their owner's gems and coins. Because Growth differs between players, **each player has their own level**. Late joiners start at the team's average.

**Side effect to watch:** a new player carried through a full run by veterans earns about 250 coins, against about 12 from a first solo run. That buys around 22 upgrades at once. **[Proposed]** Allow it, as a way for friends to catch up, and revisit it if it spoils the slow climb.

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

**Status:** steps 1 to 4 are built in `index.html`, with the bot in `tools/balance-bot.js`. All five monsters can be played, alone or in a group of up to 5. All ten ages, the Mothership and the ending are in.

**What differs from the tables above, after testing:**

- The Scientist has 85 health, not 70.
- Foes get harder fast for 4 minutes, then slowly. Before this change, even a nearly full store couldn't get past minute 9.
- Fighting helpers get 5% more health per level, or they fell at once in the later eras.
- Masteries differ per level: Dragon 20%, Ogre and Scientist 16%, Necromancer 10%, Dwarf 8%.
- The Dwarf saves up 2 towers at a time and the Necromancer 3 to 5 skeletons.

**Bot results before the game was made easier, typical run:** empty store Dragon 3:36, Necromancer 3:35, Dwarf 3:29, Scientist 3:10, Ogre 3:50, none past 5 minutes. A group of five 3:11. With every upgrade bought (2 or 3 runs each): Dragon 10:39, Scientist 11:58, Ogre 12:19, Dwarf 15:12, Necromancer past 16:00. The Dwarf and Necromancer may still be too strong late on.

**Not built yet:** Dragon's Shriek, Take Flight, Molten Scales, Hoard and Hot Blood; Giant Killer in the store.

| Step | What we build | What it proves |
|---|---|---|
| 1 | Solo Dragon with 6 actives (2 shared) and 7 passives (5 shared), the lottery, eras 1–2, gems, coins, 8 store upgrades, rough hand-drawn sketches, balance bot | Is it fun, and does the wall land at 3–4 min? |
| 2 | Rooms from the platformer, plus the Ogre | Do 400 foes and 5 devices stay smooth, including a tablet? |
| 3 | Necromancer, Dwarf, Scientist, eras 3–5, full store | Do the monsters feel different? |
| 4 | Eras 6–10, the Mothership and the ending | Is a full run worth 30 minutes? |
| 5 | Final art, sound, balance | Is it finished? |
| Later | Bosses for eras 1–9, endless mode | Do they add enough to be worth it? |

The Dragon goes first because it exercises an auto skill, a button skill and helper creatures all at once. In step 2 the room code itself is low risk because it already works. The horde syncing is the new part.

## 10. Decisions

Nothing is open that blocks building.

**Settled:**

- Online play in platformer-style rooms, HTML5, client-authoritative
- Everyone keeps their own upgrades, in one save for solo and group
- WASD or joystick, with on-screen skill buttons
- 5 active and 5 passive slots, filled by lottery. 7 and 7 from Gunpowder on
- About 10 to 12 hours to a first win, to be adjusted after playtesting
- No two players can be the same monster
- Hand-drawn style
- The run has an ending: beating the Mothership

**Maybe later:** bosses in the earlier eras, endless mode, moving a run to a new host.
