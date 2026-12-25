// Plays the game without a screen, to check the difficulty.
//   node tools/balance-bot.js                 100 runs with an empty store
//   node tools/balance-bot.js --runs 300
//   node tools/balance-bot.js --store 2       every store upgrade at level 2
//   node tools/balance-bot.js --career 40     one player buying upgrades between 40 runs
//   node tools/balance-bot.js --picks random  choose lottery cards at random
//   node tools/balance-bot.js --picks pairs   finish pairs first, to get super versions early
//   node tools/balance-bot.js --kind ogre      another monster (dragon is normal)
//   node tools/balance-bot.js --team dragon,ogre   a group, over a pretend network with delays and lost messages
//   --from 2  start in a later age: 1 = the village, up to 9 = saucers. Times then count from the start of that age
//   --from 4 --saved  start from the checkpoints in the page, like in the game. Without --saved everybody picks all their skills first
//   --seeds           play all five monsters, and put their checkpoints in index.html (SEEDS)
//   --page other.html  test another copy,  --jobs 4  use fewer processor cores,  --limit 10  stop runs after 10 minutes
"use strict";
const fs = require("fs"), path = require("path"), os = require("os");
const { Worker, isMainThread, workerData, parentPort } = require("worker_threads");
const args = isMainThread ? process.argv.slice(2) : workerData.args, opt = (name, d) => { const i = args.indexOf("--" + name); return i < 0 ? d : args[i + 1]; };
const page = fs.readFileSync(opt("page", path.join(__dirname, "..", "index.html")), "utf8");
const rules = /<script id="rules">([\s\S]*?)<\/script>/.exec(page)[1];
const R = new Function(rules + "\nreturn Rules;")(), SEEDS = new Function(((/<script id="seeds">([\s\S]*?)<\/script>/.exec(page) || [])[1] || "const SEEDS = {};") + "\nreturn SEEDS;")();

const runs = +opt("runs", 100), picks = opt("picks", args.includes("--seeds") ? "broad" : "smart"), from = +opt("from", 0), limit = +opt("limit", 40) * 60, savedOf = kind => args.includes("--saved") ? (SEEDS[from] || {})[kind] : null;

const team = opt("team") ? opt("team").split(",") : null, kindOf = isMainThread ? opt("kind", "dragon") : workerData.kind;
const LIKES = { dragon: ["balls", "breath", "dive", "power", "skyfire", "rockets", "balloon", "pierce", "gun", "steel", "scope", "boom", "axe", "egg", "nest", "catapult", "quick", "ground", "tail", "health", "buffet", "bond", "walk", "regen"], ogre: ["axe", "club", "power", "trunk", "rockets", "balloon", "pierce", "gun", "steel", "scope", "stomp", "rush", "hook", "drum", "catapult", "hands", "quick", "hide", "boulder", "boom", "temper", "health", "roar", "walk", "regen", "balls", "crusher", "momentum"],
  necro: ["skel", "wail", "boom", "power", "souls", "rockets", "balloon", "pierce", "gun", "steel", "scope", "golem", "crypt", "sword", "legion", "catapult", "burst", "quick", "grasp", "archers", "harvest", "bones", "health", "pact", "mark", "axe", "walk", "regen", "wall"],
  dwarf: ["tower", "keg", "catapult", "axe", "power", "gun", "steel", "steamer", "rockets", "pierce", "balloon", "scope", "wall", "mason", "rivet", "pick", "quick", "builder", "forge", "mole", "traps", "over", "health", "flak", "pack", "turf", "walk", "regen", "balls"],
  sci: ["aura", "dyna", "power", "laser", "rockets", "balloon", "pierce", "gun", "steel", "scope", "boom", "storm", "creature", "coil", "catapult", "quick", "bang", "overload", "static", "notes", "health", "mutagen", "unstable", "balls", "walk", "regen", "igor", "wall"] };
const REACH = { ogre: 62, necro: 66, dwarf: 62, sci: 82, dragon: 95 }; // how close to a foe it likes to be
function pick(G, rand) {
  if (picks === "random") return Math.floor(rand() * G.choices.length);
  const like = id => { const i = LIKES[G.kind].indexOf(id), mate = picks === "pairs" && (R.PAIRS[id] ? R.rank(G, R.PAIRS[id][0]) : Math.max(0, ...G.actives.filter(a => R.PAIRS[a][0] === id).map(a => R.rank(G, a)))); if (picks === "broad") return (i < 0 ? 60 : i) + R.rank(G, id) * 6; return (i < 0 ? 99 : i) - (mate ? 100 + mate + R.rank(G, id) : 0); };
  return G.choices.map((id, i) => [like(id), i]).sort((a, b) => a[0] - b[0])[0][1];
}
// Look a moment ahead in 16 directions, and go where it's safest with the most to pick up.
function steer(G) {
  const p = G.p, v = R.walkSpeed(G); let best = -1e9, go = { x: 0, y: 0 };
  const foes = G.foes.filter(f => !R.FOES[f.kind].pass && !(f.fall > 0) && Math.abs(f.x - p.x) < 260 && Math.abs(f.y - p.y) < 260);
  const boss = G.foes.find(f => f.elite > 2), prey = boss || R.closest(G, p.x, p.y), reach = REACH[G.kind]; // stay just close enough to hit them
  const grave = G.mates.find(q => q.down), home = G.kind === "dwarf" ? G.brood.filter(b => b.type === "tower" || b.type === "flak").sort((a, b) => b.id - a.id)[0] : null; // stay close to your newest tower
  const loot = G.drops.map(d => [d, Math.hypot(d.x - p.x, d.y - p.y)]).filter(d => d[1] < 520);
  const gems = G.drops.reduce((n, d) => n + (d.kind === "gem" ? d.n : 0), 0), hurt = 1 - p.hp / p.max;
  const want = { coin: 30, heart: hurt > 0.15 ? 25 + hurt * 60 : 0, magnet: Math.min(50, gems * 0.6) }; // things to find, and how much it wants them now
  for (const f of G.finds) loot.push([f, Math.min(260, Math.hypot(f.x - p.x, f.y - p.y)), want[f.kind]]);
  for (let i = -1; i < 16; i++) {
    const x = i < 0 ? 0 : Math.cos(i / 16 * 6.283), y = i < 0 ? 0 : Math.sin(i / 16 * 6.283); let s = 0;
    const at = { x: p.x, y: p.y }, spots = []; // where it would really get to, going around trees
    for (let n = 1; n <= 16; n++) { R.walk(G, at, x * v * 0.05, y * v * 0.05, 13); if (n === 3 || n === 8 || n === 16) spots.push([n * 0.05, at.x, at.y]); }
    for (const [t, px, py] of spots) {
      for (const f of foes) {
        const k = R.FOES[f.kind], dx = px - f.x, dy = py - f.y, d0 = Math.hypot(dx, dy) || 1, d = Math.max(1, d0 - (k.far ? 0 : (f.rush > 0 || f.aim > 0 && k.rush ? k.rush : k.speed) * t)) - f.r - 15;
        if (d < 4) s -= 60 * k.hit / 9; else if (d < 60) s -= 130 / (d + 8);
      }
      for (const q of G.stones) if (q.boom) { if (Math.hypot(px - q.x - q.vx * q.life, py - q.y - q.vy * q.life) < q.boom + 14) s -= q.life < t + 0.3 ? 120 : 50; } else { const d = Math.hypot(px - q.x - q.vx * t, py - q.y - q.vy * t); if (d < q.r + 20) s -= 90; else if (d < 60) s -= 12; }
    }
    const [, px, py] = spots[1];
    for (const [d, was, like] of loot) if (like !== undefined) s += (Math.hypot(p.x - d.x, p.y - d.y) - Math.hypot(px - d.x, py - d.y)) * like / (was + 40); else s += (was - Math.hypot(px - d.x, py - d.y)) * (d.kind === "coin" ? 30 : 6 * d.n) / (was + 40);
    if (grave) s -= Math.max(0, Math.hypot(px - grave.x, py - grave.y) - 30) * 1.2; // go and help
    if (home) s -= Math.max(0, Math.hypot(px - home.x, py - home.y) - 90) * 0.5;
    if (prey) s -= Math.abs(Math.hypot(px - prey.x, py - prey.y) - reach - (boss ? 60 : 0)) * 0.25;
    if (s > best) { best = s; go = { x, y }; }
  }
  return go;
}
function thumbs(G) { // which buttons to press
  const near = G.foes.reduce((c, f) => c + (Math.hypot(f.x - G.p.x, f.y - G.p.y) < 85), 0);
  const clear = !G.foes.some(f => Math.hypot(f.x - G.p.x, f.y - G.p.y) < 130); // a quiet moment for an egg
  const p = G.p, some = G.foes.reduce((c, f) => c + (Math.hypot(f.x - p.x, f.y - p.y) < 220), 0), built = G.brood.filter(b => R.KIN[b.type].struct);
  return R.buttons(G).map(id => id === "egg" ? clear : id === "skel" || id === "golem" || id === "creature" ? true : id === "tower" ? some >= 2 : R.KIN[id] && R.KIN[id].base ? some >= 2 && (!!(R.toImprove && R.toImprove(G, id)) || !G.brood.some(b => b.type === id && Math.hypot(b.x - p.x, b.y - p.y) < 260)) : id === "bones" || id === "traps" ? near >= 3 : id === "dyna" || id === "keg" ? some >= 5 : id === "wail" ? near >= 3 || some >= 7 : id === "dive" ? G.foes.filter(f => Math.hypot(f.x - p.x - Math.cos(p.look) * 235, f.y - p.y - Math.sin(p.look) * 235) < 100).length >= 4 : id === "overload" ? some >= 6 : id === "pack" ? built.length > 1 && built.every(b => Math.hypot(b.x - p.x, b.y - p.y) > 230) : near >= 4);
}
function playTeam(seed, up) { // every player has their own copy of the game, like on real devices
  const all = [R.newRun({ seed, up, kind: team[0], role: "host", age: from, save: savedOf(team[0]) })], line = []; let s = seed * 7919 + 1, seq = 0, now = 0;
  const rand = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, copy = o => o instanceof ArrayBuffer ? o : JSON.parse(JSON.stringify(o));
  const w = copy(R.whole(all[0])), lastAt = {}, bytes = { mail: 0, rows: 0, foes: 0 }, moves = team.map(() => ({ x: 0, y: 0 })), off = [];
  for (let i = 1; i < team.length; i++) all.push(R.joinRun(w, { up, kind: team[i], me: i, save: savedOf(team[i]) }));
  all.forEach(G => team.forEach((k, i) => { if (i !== G.me) R.addMate(G, i, k).away = false; }));
  const send = (kind, to, from, what) => {
    const sure = kind === "mail", lane = from + ">" + to; if (!sure && rand() < 0.05) return; if (from === 0) bytes[kind] += what instanceof ArrayBuffer ? what.byteLength : JSON.stringify(what).length;
    let at = now + 0.03 + rand() * 0.09; if (sure) at = lastAt[lane] = Math.max(at, lastAt[lane] || 0); line.push({ at, kind, to, from, what: copy(what) });
  };
  while (!all[0].over && now < limit) {
    const n = Math.round(now * 60);
    for (const m of line.filter(m => m.at <= now)) {
      const G = all[m.to]; if (m.kind === "mail") R.hear(G, m.what, m.to === 0 ? m.from : undefined); else if (m.kind === "foes") R.readFoes(G, m.what); else { m.what.r.forEach(r => R.hearRow(G, r)); if (m.to) R.setClock(G, m.what.t); }
    }
    for (let i = line.length; i--;) if (line[i].at <= now) line.splice(i, 1);
    all.forEach((G, i) => {
      if (G.choices && !G.over) R.choose(G, pick(G, rand)); if ((n + i) % 6 === 0) moves[i] = steer(G);
      R.step(G, { ...moves[i], press: thumbs(G) }); G.fx.length = 0;
    });
    if (n % 4 === 0) all.forEach((G, i) => {
      const post = R.mail(G); for (let j = 0; j < all.length; j++) if (i ? j === 0 : j) {
        if (post.length) send("mail", j, i, post); if (i) send("rows", 0, i, { r: [R.row(G)] });
        else { send("rows", j, 0, { t: G.t, r: all.map(q => R.row(q)).filter(r => r[0] !== j) }); send("foes", j, 0, R.packFoes(G, seq)); }
      }
      if (!i) seq++;
    });
    if (n % 60 === 0) for (const G of all.slice(1)) for (const f of G.foes) { const o = all[0].byId.get(f.id); if (o && Math.hypot(f.x - G.p.x, f.y - G.p.y) < 500) off.push(Math.hypot(o.x - f.x, o.y - f.y)); }
    now += 1 / 60;
  }
  line.sort((a, b) => a.at - b.at).forEach(m => { if (m.kind === "mail") R.hear(all[m.to], m.what, m.to === 0 ? m.from : undefined); }); // let the last messages arrive
  const G = all[0], sum = G => G.coins * 1000 + G.level; off.sort((a, b) => a - b);
  return { found: { heal: 0, magnet: 0, chest: 0, super: 0, first: 0 }, won: G.won, t: G.t - G.from, level: G.level, coins: G.coins, kills: G.kills, foes: G.foes.length, levels: [], all: all.map(G => [G.kind, G.level, G.coins, G.p.falls, G.foes.length]), off: [off[off.length >> 1] || 0, off[Math.floor(off.length * 0.95)] || 0], bytes: Object.fromEntries(Object.entries(bytes).map(([k, b]) => [k, b * 8 / G.t / 1000 / (team.length - 1)])) };
}
function play(seed, up) {
  if (team) return playTeam(seed, up);
  const G = R.newRun({ seed, up, kind: kindOf, age: from, save: savedOf(kindOf) }), saves = []; const eras = []; let move = { x: 0, y: 0 }, n = 0, s = seed * 7919 + 1;
  const rand = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, log = [], found = { heal: 0, magnet: 0, chest: 0, super: 0, first: 0 };
  while (!G.over && G.t < limit) {
    if (G.choices) { log.push(G.t); R.choose(G, pick(G, rand)); continue; }
    if (n++ % 6 === 0) move = steer(G); // reacts 10 times a second
    R.step(G, { ...move, press: thumbs(G) });
    for (const e of G.fx) if (e[0] in found) { found[e[0]]++; if (e[0] === "super" && !found.first) found.first = G.t; }
    if (G.era >= eras.length) while (eras.length <= G.era) { eras.push(G.level); saves.push(args.includes("--seeds") ? R.snapshot(G) : 0); }
    G.fx.length = 0;
  }
  return { eras, saves, won: G.won, boss: G.mother ? G.t - R.THE_END : 0, found, t: G.t - G.from, level: G.level, coins: G.coins, kills: G.kills, foes: G.foes.length, levels: log };
}
const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
if (!isMainThread) parentPort.postMessage(workerData.seeds.map(s => play(s, workerData.up)));
else if (opt("career")) {
  const up = {}; let bank = 0, owned = 0, total = 0;
  console.log("run  survived  level  coins  upgrades owned");
  for (let i = 1; i <= +opt("career"); i++) {
    const r = play(i, up); bank += r.coins; total += r.t;
    console.log(String(i).padStart(3), clock(r.t).padStart(9), String(r.level).padStart(6), String(r.coins).padStart(6), String(owned).padStart(8));
    for (;;) { // always the cheapest one
      const c = Object.keys(R.STORE).map(id => [R.priceOf(id, up[id] || 0), id]).filter(c => c[0] !== null).sort((a, b) => a[0] - b[0])[0];
      if (!c || c[0] > bank) break; bank -= c[0]; up[c[1]] = (up[c[1]] || 0) + 1; owned++;
    }
  }
  console.log(`total time played: ${(total / 3600).toFixed(1)} hours`);
} else if (args.includes("--seeds")) (async () => { // for each monster and age: the run whose level is closest to what a good run has by then
  const lv = +opt("store", 5), up = Object.fromEntries(Object.keys(R.STORE).map(k => [k, lv])), each = +opt("runs", 12), out = {}, file = path.join(__dirname, "..", "index.html");
  await Promise.all(Object.keys(R.MONSTERS).map(async kind => {
    const got = (await Promise.all([0, 1, 2].map(j => new Promise((ok, no) => new Worker(__filename, { workerData: { args, kind, up, seeds: Array.from({ length: each }, (q, i) => i + 1).filter(i => i % 3 === j) } }).on("message", ok).on("error", no))))).flat();
    for (let age = 1; age < R.ERAS.length; age++) {
      const all = got.filter(r => r.saves[age]).map(r => r.saves[age]).sort((a, b) => Math.abs(a.lv - R.TUNE.ageLevel[age]) - Math.abs(b.lv - R.TUNE.ageLevel[age])); console.log(kind, age, `${all.length} of ${each} runs got there, level ${all.map(s => s.lv).sort((a, b) => a - b)[all.length >> 1]}, taken: level ${all[0] && all[0].lv}`);
      if (all[0]) (out[age] = out[age] || {})[kind] = R.tidySave(kind, age, { ...all[0], wait: 0, bonus: 0 });
    }
  }));
  const was = fs.readFileSync(file, "utf8"), line = /^const SEEDS = .*;/m; if (!line.test(was)) throw new Error("no SEEDS in index.html"); fs.writeFileSync(file, was.replace(line, () => `const SEEDS = ${JSON.stringify(out)};`)); console.log(`SEEDS written: ${JSON.stringify(out).length} letters`);
})();
else (async () => { // share the runs between processor cores
  const lv = +opt("store", 0), up = Object.fromEntries(Object.keys(R.STORE).map(k => [k, lv])), all = [], t0 = Date.now();
  const jobs = Math.max(1, Math.min(runs, os.cpus().length - 4, +opt("jobs", 8))), share = Array.from({ length: jobs }, () => []);
  for (let i = 1; i <= runs; i++) share[i % jobs].push(i);
  await Promise.all(share.map(seeds => new Promise((ok, no) => new Worker(__filename, { workerData: { args, seeds, up, kind: kindOf } }).on("message", r => { all.push(...r); ok(); }).on("error", no))));
  const at = (k, q) => all.map(r => r[k]).sort((a, b) => a - b)[Math.min(runs - 1, Math.floor(q * runs))];
  console.log(`${team ? team.join(" + ") : kindOf}: ${runs} runs, store level ${lv}, ${picks} picks (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
  console.log(`survived: shortest ${clock(at("t", 0))}, 10% ${clock(at("t", 0.1))}, typical ${clock(at("t", 0.5))}, 90% ${clock(at("t", 0.9))}, longest ${clock(at("t", 1))}`);
  console.log(`typical level ${at("level", 0.5)}, first card ${clock(all.map(r => r.levels[0] || 0).sort((a, b) => a - b)[runs >> 1])}, coins ${at("coins", 0.5)}, kills ${at("kills", 0.5)}, foes alive at the end ${at("foes", 0.5)}`);
  if (team) {
    const mid = f => all.map(f).sort((a, b) => a - b)[runs >> 1];
    console.log(`foes on a guest's screen are off by ${mid(r => r.off[0]).toFixed(0)} (95%: ${mid(r => r.off[1]).toFixed(0)}). The host sends each guest ${["mail", "rows", "foes"].map(k => `${k} ${mid(r => r.bytes[k]).toFixed(0)}`).join(", ")} kbit/s`);
    for (const r of all.slice(0, 4)) console.log(clock(r.t), r.all.map(a => `${a[0]}: level ${a[1]}, ${a[2]} coins, fell ${a[3]}x, sees ${a[4]} foes`).join(" | "));
  } else console.log(`found per run: ${(all.reduce((n, r) => n + r.found.heal, 0) / runs).toFixed(1)} hearts, ${(all.reduce((n, r) => n + r.found.magnet, 0) / runs).toFixed(1)} magnets, ${(all.reduce((n, r) => n + r.found.chest, 0) / runs).toFixed(1)} chests`);
  if (all.some(r => r.t + from * R.TUNE.eraTime > R.THE_END)) { const won = all.filter(r => r.won), fight = won.map(r => r.boss).sort((a, b) => a - b); console.log(`met the Mothership: ${all.filter(r => r.t + from * R.TUNE.eraTime > R.THE_END).length} of ${runs}, beat it: ${won.length}${fight.length && !team ? `, typically in ${clock(fight[fight.length >> 1])}` : ""}`); }
  if (!team) console.log("typical level at the start of each age: " + R.ERAS.map((e, i) => { const l = all.filter(r => r.eras.length > i).map(r => r.eras[i]).sort((a, b) => a - b); return l.length ? l[l.length >> 1] : "-"; }).join(", "));
  const lucky = all.filter(r => r.found.super); if (!team) console.log(`super versions: ${Math.round(lucky.length / runs * 100)}% of runs got one, typically first at ${clock(lucky.map(r => r.found.first).sort((a, b) => a - b)[lucky.length >> 1] || 0)}, ${(all.reduce((n, r) => n + r.found.super, 0) / runs).toFixed(1)} per run`);
  console.log(`died between 3:00 and 4:00: ${Math.round(all.filter(r => r.t >= 180 && r.t <= 240).length / runs * 100)}%, past 5:00: ${Math.round(all.filter(r => r.t > 300).length / runs * 100)}%`);
})();
