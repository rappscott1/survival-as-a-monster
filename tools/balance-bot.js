// Plays the game without a screen, to check the difficulty.
//   node tools/balance-bot.js                 100 runs with an empty store
//   node tools/balance-bot.js --runs 300
//   node tools/balance-bot.js --store 2       every store upgrade at level 2
//   node tools/balance-bot.js --career 40     one player buying upgrades between 40 runs, until the last boss is down. --quiet = only the result
//   node tools/balance-bot.js --picks random  choose lottery cards at random
//   node tools/balance-bot.js --picks pairs   finish pairs first, to get super versions early
//   node tools/balance-bot.js --kind ogre      another monster (dragon is normal)
//   node tools/balance-bot.js --team dragon,ogre   a group, over a pretend network with delays and lost messages
//   --trip 1          another journey: 0 = the first one, ages 1 to 5
//   --from 2          start in a later age of that journey, 1 to 4. Times then count from the start of that age
//   --beaten 1        the player has beaten so many journeys: more to buy
//   --tune file.js    first run this file, which changes numbers: T.eraTime = 200 (T = TUNE, R = Rules)
//   --wallet 1000     so many coins to buy skill slots with during a run
//   --page other.html  test another copy,  --jobs 4  use fewer processor cores,  --limit 10  stop runs after 10 minutes
"use strict";
const fs = require("fs"), path = require("path"), os = require("os");
const { Worker, isMainThread, workerData, parentPort } = require("worker_threads");
const args = isMainThread ? process.argv.slice(2) : workerData.args, opt = (name, d) => { const i = args.indexOf("--" + name); return i < 0 ? d : args[i + 1]; };
const page = fs.readFileSync(opt("page", path.join(__dirname, "..", "index.html")), "utf8");
const rules = /<script id="rules">([\s\S]*?)<\/script>/.exec(page)[1];
const R = new Function(rules + "\nreturn Rules;")(); if (opt("tune")) new Function("R", "T", fs.readFileSync(opt("tune"), "utf8"))(R, R.TUNE); // try out other numbers

const runs = +opt("runs", 100), picks = opt("picks", "smart"), from = +opt("from", 0), trip = +opt("trip", 0), beaten = +opt("beaten", trip), limit = +opt("limit", 40) * 60;

const team = opt("team") ? opt("team").split(",") : null, kindOf = isMainThread ? opt("kind", "dragon") : workerData.kind;
const LIKES = { dragon: ["balls", "breath", "dive", "power", "egg", "nest", "catapult", "quick", "ground", "tail", "health", "buffet", "bond", "walk", "regen"], ogre: ["club", "power", "stomp", "rush", "hook", "drum", "catapult", "hands", "quick", "hide", "boulder", "temper", "health", "roar", "walk", "regen", "balls", "crusher", "momentum"],
  necro: ["skel", "wail", "power", "golem", "crypt", "sword", "legion", "catapult", "burst", "quick", "grasp", "archers", "harvest", "bones", "health", "pact", "mark", "walk", "regen", "wall"],
  dwarf: ["tower", "keg", "catapult", "power", "wall", "mason", "rivet", "pick", "quick", "builder", "forge", "mole", "traps", "over", "health", "flak", "pack", "turf", "walk", "regen", "balls"],
  sci: ["aura", "dyna", "power", "storm", "creature", "coil", "catapult", "quick", "bang", "overload", "static", "notes", "health", "mutagen", "unstable", "balls", "walk", "regen", "igor", "wall"],
  vamp: ["claws", "feast", "power", "bats", "altar", "fangs", "spikes", "quick", "night", "thirst", "mist", "health", "cape", "charm", "catapult", "regen", "walk", "balls"],
  witch: ["hex", "frog", "power", "brew", "cat", "cauldron", "moon", "quick", "spice", "lives", "pumpkin", "warts", "health", "broom", "catapult", "walk", "regen", "balls"] };
const REACH = { ogre: 62, necro: 66, dwarf: 62, sci: 82, dragon: 95, vamp: 62, witch: 120 }; // how close to a foe it likes to be
function pick(G, rand) {
  if (!R.SKILLS[G.choices[0]]) { const o = G.choices[0] === "slot" && R.slotOffer(G); if (G.wallet === undefined) G.wallet = +opt("wallet", 0); if (o && G.wallet >= o.price) { G.wallet -= o.price; return 0; } return G.choices.length - 1; } // everything is learned: buy a slot, or else a bit more damage
  if (picks === "random") return Math.floor(rand() * G.choices.length);
  const like = id => { const i = LIKES[G.kind].indexOf(id), mate = picks === "pairs" && (R.PAIRS[id] ? R.rank(G, R.PAIRS[id][0]) : Math.max(0, ...G.actives.filter(a => R.PAIRS[a][0] === id).map(a => R.rank(G, a)))); if (picks === "broad") return (i < 0 ? 60 : i) + R.rank(G, id) * 6; return (i < 0 ? 99 : i) - (mate ? 100 + mate + R.rank(G, id) : 0); };
  return G.choices.map((id, i) => [like(id), i]).sort((a, b) => a[0] - b[0])[0][1];
}
// Look a moment ahead in 16 directions, and go where it's safest with the most to pick up.
function steer(G) {
  if (G.p.down) { const q = G.mates.filter(q => !q.down && !q.away).sort((a, b) => Math.hypot(a.x - G.p.x, a.y - G.p.y) - Math.hypot(b.x - G.p.x, b.y - G.p.y))[0], a = q ? Math.atan2(q.y - G.p.y, q.x - G.p.x) : 0; return q ? { x: Math.cos(a), y: Math.sin(a) } : { x: 0, y: 0 }; } // a ghost goes to the closest friend
  const p = G.p, v = R.walkSpeed(G); let best = -1e9, go = { x: 0, y: 0 };
  const foes = G.foes.filter(f => !R.FOES[f.kind].pass && !(f.fall > 0) && Math.abs(f.x - p.x) < 260 && Math.abs(f.y - p.y) < 260);
  const boss = G.boss && Math.hypot(G.boss.x - p.x, G.boss.y - p.y) < 700 ? G.boss : null, prey = boss || R.closest(G, p.x, p.y), reach = REACH[G.kind]; // stay just close enough to hit them
  const home = G.kind === "dwarf" ? G.brood.filter(b => b.type === "tower" || b.type === "flak").sort((a, b) => b.id - a.id)[0] : G.gifts && G.gifts.length && G.town && G.town.n > 1 ? { x: G.town.tx, y: G.town.ty } : null; // stay close to your newest tower, or in a small party to the town
  const loot = G.drops.map(d => [d, Math.hypot(d.x - p.x, d.y - p.y)]).filter(d => d[1] < 520);
  const gems = G.drops.reduce((n, d) => n + (d.kind === "gem" ? d.n : 0), 0), hurt = 1 - p.hp / p.max;
  const want = { coin: 30, heart: hurt > 0.15 ? 25 + hurt * 60 : 0, magnet: Math.min(50, gems * 0.6), k_vamp: hurt < (G.boss ? 0.7 : 0.4) && !(G.boss && G.boss.elite !== 5) ? 700 : 0, k_witch: hurt < (G.boss ? 0.7 : 0.4) && !(G.boss && G.boss.elite !== 5) ? 700 : 0 }; // things to find, and how much it wants them now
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
      for (const f of G.foes) if (f.act) { // step out of the way of a boss
        const [a, b, c, e] = f.act.a, dx = px - f.x, dy = py - f.y, d = Math.hypot(dx, dy), turned = a => Math.abs((Math.atan2(dy, dx) - a + 9.42478) % 6.28318 - 3.14159), n = f.act.name;
        if (n === "charge" || n === "roll" || n === "fly" && f.act.a[4]) { const on = dx * Math.cos(a) + dy * Math.sin(a), off = Math.abs(dy * Math.cos(a) - dx * Math.sin(a)); if (on > -f.r && on < c * e + 60 && off < f.r + 24) s -= 110 - off; }
        if (n === "rail") { const [x0, y0, w,, , , , len] = f.act.a, on = (px - x0) * Math.cos(w) + (py - y0) * Math.sin(w), off = Math.abs((py - y0) * Math.cos(w) - (px - x0) * Math.sin(w)); if (!f.halt && on > (f.act.at || 0) - 520 && on < len + 60 && off < 58) s -= 140 - off; }
        if (n === "guns" && d < 480 && turned(a) < 0.62) s -= 45; if (n === "light" && f.act.at) for (const [lx, ly] of f.act.at) { const q = Math.hypot(px - lx, py - ly); if (q < 95) s -= 90 - q * 0.4; }
        if (n === "spin") { const T = f.act.t + t, w = a + e * Math.max(0, T - b); if (d < f.act.a[6]) for (let i = 0; i < c; i++) { const q = turned(w + i * 6.2832 / c), side = q < 1.5 ? Math.sin(q) * d : 999; if (side < 34) s -= T > b - 0.1 ? 120 : 45; else if (side < 70) s -= 20; } }
        if (n === "slam" && d < b + 18) s -= 90 + b - d; if (n === "swing" && d < b + 16 && turned(a) < 1.15) s -= 100;
      }
      for (const q of G.stones) if (q.line) { const v = Math.hypot(q.vx, q.vy), c = q.vx / v, e = q.vy / v, on = (px - q.x) * c + (py - q.y) * e, off = Math.abs((py - q.y) * c - (px - q.x) * e); if (on > -20 && off < q.r + 16) s -= q.wait > 0.5 ? 22 : 45; } else if (q.boom) { if (Math.hypot(px - q.x - q.vx * q.life, py - q.y - q.vy * q.life) < q.boom + 14) s -= q.life < t + 0.3 ? 120 : 50; } else { const w = Math.max(0, t - Math.max(0, q.wait || 0)), d = Math.hypot(px - q.x - q.vx * w, py - q.y - q.vy * w); if (d < q.r + 20) s -= 90; else if (d < 60) s -= 12; }
    }
    const [, px, py] = spots[1];
    for (const [d, was, like] of loot) if (like !== undefined) s += (Math.hypot(p.x - d.x, p.y - d.y) - Math.hypot(px - d.x, py - d.y)) * like / (was + 40); else s += (was - Math.hypot(px - d.x, py - d.y)) * (d.kind === "coin" ? 30 : 6 * d.n) / (was + 40);
    if (home) s -= Math.max(0, Math.hypot(px - home.x, py - home.y) - 90) * 0.5;
    if (prey) s -= Math.abs(Math.hypot(px - prey.x, py - prey.y) - reach - (boss ? boss.r - 8 : 0)) * 0.25;
    if (s > best) { best = s; go = { x, y }; }
  }
  return go;
}
function thumbs(G) { // which buttons to press
  const near = G.foes.reduce((c, f) => c + (Math.hypot(f.x - G.p.x, f.y - G.p.y) < 85), 0);
  const clear = !G.foes.some(f => Math.hypot(f.x - G.p.x, f.y - G.p.y) < 130); // a quiet moment for an egg
  const p = G.p, some = G.foes.reduce((c, f) => c + (Math.hypot(f.x - p.x, f.y - p.y) < 220), 0), built = G.brood.filter(b => R.KIN[b.type].struct);
  const stays = id => { const q = R.plan(G, id); return q.how !== "move" || Math.hypot(q.b.x - p.x, q.b.y - p.y) > 650; }; // don't pull the town apart, unless it has moved on for good
  return R.buttons(G).map(id => id === "egg" ? clear : id === "skel" || id === "golem" || id === "creature" ? true : id === "tower" ? some >= 2 && stays(id) : R.KIN[id] && R.KIN[id].base ? some >= 2 && stays(id) : id === "bones" || id === "traps" ? near >= 3 : id === "dyna" || id === "keg" ? some >= 5 : id === "wail" || id === "feast" || id === "frog" || id === "charm" ? near >= 3 || some >= 7 : id === "dive" ? G.foes.filter(f => Math.hypot(f.x - p.x - Math.cos(p.look) * 235, f.y - p.y - Math.sin(p.look) * 235) < 100).length >= 4 : id === "overload" ? some >= 6 : id === "pack" ? R.sup(G, "pack") ? !R.titanOf(G) && built.length > 1 : built.length > 1 && built.every(b => Math.hypot(b.x - p.x, b.y - p.y) > 230) : near >= 4);
}
const ages = [];
function tally(G) { const a = ages[R.ageOf(G)] = ages[R.ageOf(G)] || { n: 0, rate: 0, surge: 0, foes: 0, hp: 0, low: 0, down: 0 }, h = G.p.down ? 0 : G.p.hp / G.p.max; a.n++; a.rate += G.rate || 1; a.surge += G.surge; a.foes += G.foes.length; a.hp += h; if (h < 0.4) a.low++; if (G.p.down) a.down++; } // once a second: how each age went
function playTeam(seed, up) { // every player has their own copy of the game, like on real devices
  const all = [R.newRun({ seed, up, kind: team[0], role: "host", size: team.length, trip, age: from })], line = []; let s = seed * 7919 + 1, seq = 0, now = 0;
  const rand = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, copy = o => o instanceof ArrayBuffer ? o : JSON.parse(JSON.stringify(o));
  const w = copy(R.whole(all[0])), lastAt = {}, bytes = { mail: 0, rows: 0, foes: 0 }, moves = team.map(() => ({ x: 0, y: 0 })), off = [];
  for (let i = 1; i < team.length; i++) all.push(R.joinRun(w, { up, kind: team[i], me: i }));
  all.forEach(G => team.forEach((k, i) => { if (i !== G.me) R.addMate(G, i, k).away = false; }));
  const send = (kind, to, from, what) => {
    const sure = kind === "mail", lane = from + ">" + to; if (!sure && rand() < 0.05) return; if (from === 0) bytes[kind] += what instanceof ArrayBuffer ? what.byteLength : JSON.stringify(what).length;
    let at = now + 0.03 + rand() * 0.09; if (sure) at = lastAt[lane] = Math.max(at, lastAt[lane] || 0); line.push({ at, kind, to, from, what: copy(what) });
  };
  while (!all[0].over && now < limit) {
    const n = Math.round(now * 60);
    for (const m of line.filter(m => m.at <= now)) {
      const G = all[m.to]; if (m.kind === "mail") R.hear(G, m.what, m.to === 0 ? m.from : undefined); else if (m.kind === "foes") R.readFoes(G, m.what); else { m.what.r.forEach(r => R.hearRow(G, r)); if (m.to) R.setClock(G, m.what.t, m.what.s); }
    }
    for (let i = line.length; i--;) if (line[i].at <= now) line.splice(i, 1);
    all.forEach((G, i) => {
      if (G.choices && !G.over) R.choose(G, pick(G, rand)); if ((n + i) % 6 === 0) moves[i] = steer(G);
      R.step(G, { ...moves[i], press: thumbs(G) }); G.fx.length = 0;
    });
    if (n % 4 === 0) all.forEach((G, i) => {
      const post = R.mail(G); for (let j = 0; j < all.length; j++) if (i ? j === 0 : j) {
        if (post.length) send("mail", j, i, post); if (i) send("rows", 0, i, { r: [R.row(G)] });
        else { send("rows", j, 0, { t: G.t, s: G.rate, r: all.map(q => R.row(q)).filter(r => r[0] !== j) }); send("foes", j, 0, R.packFoes(G, seq)); }
      }
      if (!i) seq++;
    });
    if (n % 60 === 0) tally(all[0]);
    if (n % 60 === 0) for (const G of all.slice(1)) for (const f of G.foes) { const o = all[0].byId.get(f.id); if (o && Math.hypot(f.x - G.p.x, f.y - G.p.y) < 500) off.push(Math.hypot(o.x - f.x, o.y - f.y)); }
    now += 1 / 60;
  }
  line.sort((a, b) => a.at - b.at).forEach(m => { if (m.kind === "mail") R.hear(all[m.to], m.what, m.to === 0 ? m.from : undefined); }); // let the last messages arrive
  const G = all[0], sum = G => G.coins * 1000 + G.level; off.sort((a, b) => a - b);
  return { found: { heal: 0, magnet: 0, chest: 0, super: 0, first: 0 }, won: G.won, boss: G.ended ? G.t - R.THE_END : 0, t: Math.min(G.t, R.THE_END) - G.from, level: G.level, coins: G.coins, kills: G.kills, foes: G.foes.length, levels: [], all: all.map(G => [G.kind, G.level, G.coins, G.p.falls, G.foes.length]), off: [off[off.length >> 1] || 0, off[Math.floor(off.length * 0.95)] || 0], bytes: Object.fromEntries(Object.entries(bytes).map(([k, b]) => [k, b * 8 / G.t / 1000 / (team.length - 1)])) };
}
function play(seed, up) {
  if (team) return playTeam(seed, up);
  const G = R.newRun({ seed, up, kind: kindOf, trip, age: from }), bosses = [], keepers = []; const eras = [], met = new Map(); let move = { x: 0, y: 0 }, n = 0, s = seed * 7919 + 1;
  const rand = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648, log = [], found = { heal: 0, magnet: 0, chest: 0, super: 0, first: 0 };
  while (!G.over && G.t < limit) {
    if (G.choices) { log.push(G.t); R.choose(G, pick(G, rand)); continue; }
    if (n++ % 6 === 0) move = steer(G); // reacts 10 times a second
    R.step(G, { ...move, press: thumbs(G) }); if (n % 60 === 0) tally(G);
    for (const e of G.fx) if (e[0] in found) { found[e[0]]++; if (e[0] === "super" && !found.first) found.first = G.t; }
    if (G.era >= eras.length) while (eras.length <= R.ageOf(G)) { eras.push(G.level); }
    const last = keepers[keepers.length - 1], K = G.foes.find(f => f.elite === 5); if (K && !(last && !last.end)) keepers.push({ kind: K.kind, at: G.now }); // the Vampire Lord and the Witch Queen
    if (last && !last.end && !K) { last.end = G.now; last.won = G.fx.some(e => e[0] === "trophy"); }
    if (G.boss && G.boss.elite !== 5 && !met.has(G.boss.id)) { met.set(G.boss.id, 1); bosses.push([G.t, 0]); } if (!(G.boss && G.boss.elite !== 5) && bosses.length && !bosses[bosses.length - 1][1]) bosses[bosses.length - 1][1] = G.t;
    G.fx.length = 0;
  }
  return { eras, keepers: keepers.map(q => [q.kind, q.won ? 1 : 0, (q.end || G.now) - q.at, G.over && !G.won && !q.end ? 1 : 0]), bosses: bosses.map(b => b[1] ? b[1] - b[0] : -1), left: G.ended && G.boss ? G.boss.hp / G.boss.max : 0, won: G.won, boss: G.ended ? G.t - R.THE_END : 0, found, t: Math.min(G.t, R.THE_END) - G.from, level: G.level, coins: G.coins, kills: G.kills, foes: G.foes.length, levels: log };
}
const clock = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
if (!isMainThread) { const out = workerData.seeds.map(s => play(s, workerData.up)); out[0].ages = ages; parentPort.postMessage(out); }
else if (opt("career")) {
  const up = JSON.parse(opt("up", "{}")), quiet = args.includes("--quiet"), first = +opt("first", 1), left = []; let bank = 0, owned = 0, total = 0, met = 0;
  if (!quiet) console.log("run  survived  level  coins  upgrades owned");
  for (let i = first; i < first + +opt("career"); i++) {
    const r = play(i, up); bank += r.coins; total += r.t + r.boss + 60; const n = i - first + 1; // a minute for the menus and the store
    if (!quiet) console.log(String(n).padStart(3), clock(r.t).padStart(9), String(r.level).padStart(6), String(r.coins).padStart(6), String(owned).padStart(8), r.boss ? (r.won ? "WON after " : "last boss: ") + clock(r.boss) + (r.won ? "" : `, ${Math.round(r.left * 100)}% left`) : "");
    if (r.boss) { if (!met++) console.log(`${kindOf}: met the last boss in run ${n}, after ${(total / 3600).toFixed(1)} hours, with ${owned} upgrades`); if (!r.won) left.push(Math.round(r.left * 100)); }
    if (r.won) { console.log(`${kindOf}: beat it in run ${n}, at meeting ${met}, after ${(total / 3600).toFixed(1)} hours, with ${owned} upgrades. Before that it had ${left.join("%, ")}% left`); if (!args.includes("--on")) break; }
    for (;;) { // always the cheapest one
      const c = Object.keys(R.STORE).filter(id => !R.STORE[id].of || R.STORE[id].of === kindOf).map(id => [R.priceOf(id, up[id] || 0, beaten), id]).filter(c => c[0] !== null).sort((a, b) => a[0] - b[0])[0];
      if (!c || c[0] > bank) break; bank -= c[0]; up[c[1]] = (up[c[1]] || 0) + 1; owned++;
    }
  }
  if (!met || !quiet) console.log(`${kindOf}: total time played: ${(total / 3600).toFixed(1)} hours, ${owned} upgrades`); if (args.includes("--showup")) console.log(JSON.stringify(up));
} else (async () => { // share the runs between processor cores
  const lv = +opt("store", 0), up = Object.fromEntries(Object.keys(R.STORE).map(k => [k, R.TROPHIES && R.TROPHIES.includes(k) ? 0 : Math.min(lv, R.mostOf(k, beaten))])), all = [], t0 = Date.now();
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
  for (let i = 0; i < 5; i++) { const l = all.map(r => r.ages && r.ages[i]).filter(Boolean), sum = k => l.reduce((n, a) => n + a[k], 0), n = sum("n"); if (n) console.log(`age ${i + 1}: ${clock(n / runs)} real time, clock x${(sum("rate") / n).toFixed(2)}, foes x${(sum("surge") / n).toFixed(2)}, ${(sum("foes") / n).toFixed(0)} foes around, health ${Math.round(sum("hp") / n * 100)}%, below 40% for ${(sum("low") / n * 100).toFixed(1)}% of the time`); }
  const last = all.filter(r => r.boss), won = last.filter(r => r.won), fight = won.map(r => r.boss).sort((a, b) => a - b); if (last.length) console.log(`met the last boss: ${last.length} of ${runs}, beat it: ${won.length}${won.length ? `, typically in ${clock(fight[fight.length >> 1])}` : ""}${team || last.length === won.length ? "" : `. The others died after ${last.filter(r => !r.won).map(r => clock(r.boss)).slice(0, 8).join(", ")}, with ${last.filter(r => !r.won).map(r => Math.round(r.left * 100) + "%").slice(0, 8).join(", ")} of it left`}`);
  if (!team) for (let i = 0; i < 4; i++) { const b = all.map(r => r.bosses[i]).filter(q => q !== undefined), ok = b.filter(q => q > 0).sort((a, b) => a - b); if (b.length) console.log(`boss ${i + 1}: ${b.length} met it, ${ok.length} beat it, typically in ${clock(ok[ok.length >> 1] || 0)}`); }
  if (!team && trip > 1) for (const kind of ["vamplord", "witchqueen"]) { const l = all.flatMap(r => r.keepers.filter(q => q[0] === kind)), ok = l.filter(q => q[1]).map(q => q[2]).sort((a, b) => a - b); if (l.length) console.log(`${kind}: ${l.length} fights, ${ok.length} won, typically in ${clock(ok[ok.length >> 1] || 0)}, longest ${clock(ok[ok.length - 1] || 0)}, ${l.filter(q => q[3]).length} died there`); }
  if (!team) console.log("typical level at the start of each age: " + [0, 1, 2, 3, 4].map(i => { const l = all.filter(r => r.eras.length > i).map(r => r.eras[i]).sort((a, b) => a - b); return l.length ? l[l.length >> 1] : "-"; }).join(", "));
  const lucky = all.filter(r => r.found.super); if (!team) console.log(`super versions: ${Math.round(lucky.length / runs * 100)}% of runs got one, typically first at ${clock(lucky.map(r => r.found.first).sort((a, b) => a - b)[lucky.length >> 1] || 0)}, ${(all.reduce((n, r) => n + r.found.super, 0) / runs).toFixed(1)} per run`);
  console.log(`died between 3:00 and 4:00: ${Math.round(all.filter(r => r.t >= 180 && r.t <= 240).length / runs * 100)}%, past 5:00: ${Math.round(all.filter(r => r.t > 300).length / runs * 100)}%`);
})();
