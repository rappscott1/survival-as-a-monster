# Survival as a Monster

You are the monster. Townsfolk pour in from every side, and they keep getting better weapons. Survive ten ages, from clubs to flying saucers, and beat the Mothership to win, alone or in a group of up to 5. Play as a Dragon, Necromancer, Evil Dwarf, Evil Scientist or Ogre.

## Play

**[Play it here](https://rappscott1.github.io/survival-as-a-monster/)**, or open `index.html` in a browser. There is nothing to install or build.

- **Move:** WASD, or the joystick on phones and tablets
- **Skills:** tap the buttons on screen
- **Level up:** collect gems, then pick one of three cards
- **Super versions:** get a skill and its partner both to rank 8
- **Golden foes:** beat one to open its treasure chest; everybody in the group wins an upgrade
- **Win:** beat the Mothership, which arrives at 30:00
- **Store:** spend coins on upgrades you keep
- **Group:** tap GROUP to start one; friends type the 2-digit code
- **Music:** the MUSIC button is on the first screen and the pause screen

Progress is saved in the browser.

## Change the game

Everything is in `index.html`. The design is in `docs/GAME_DESIGN.md`. `node tools/balance-bot.js` plays the game by itself to check how hard it is.

## Put a change live

- `node tools/publish.js "What changed"` raises the release number, commits, pushes, and waits until the website really has it.
- `node tools/publish.js --check` tells you if this folder, GitHub and the website differ.

Open pages look for a new release when they are opened, when you come back to them, and every 5 minutes outside a run. An idle first screen updates by itself; otherwise a yellow button appears. If the messages between devices change, also raise `GROUP_VER` in `index.html`.
