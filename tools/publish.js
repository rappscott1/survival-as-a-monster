/* Puts the game live, and makes sure that what is live is really what is here.
     node tools/publish.js "What changed"     raise the release number, commit, push, and wait until the website has it
     node tools/publish.js --check            only compare: this folder, GitHub and the website. Changes nothing
   Pages that are open on an iPad find the new release by themselves, because of the number. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), { execFileSync } = require("child_process");
const ROOT = path.join(__dirname, ".."), PAGE = path.join(ROOT, "index.html"), LIVE = "https://rappscott1.github.io/survival-as-a-monster/";
const FILES = ["index.html", "manifest.json", "icon.png", "icon-192.png", "icon-512.png"], NUMBER = /^const RELEASE = (\d+);/m;
const git = (...a) => execFileSync("git", a, { cwd: ROOT, env: { ...process.env, GIT_TERMINAL_PROMPT: "0" }, maxBuffer: 1e8, stdio: ["ignore", "pipe", "pipe"] });
const say = (...a) => git(...a).toString().trim(), stop = why => { console.error("STOPPED: " + why); process.exit(1); };
const numberIn = s => { const m = NUMBER.exec(s); return m ? +m[1] : 0; };

async function differences() { // which files on the website are not the ones in the last commit
  const bad = [];
  await Promise.all(FILES.map(async f => {
    try { const a = await fetch(`${LIVE}${f}?v=${Date.now()}`, { cache: "no-store", signal: AbortSignal.timeout(20000) }); if (!a.ok) return bad.push(`${f} (answer ${a.status})`); if (!Buffer.from(await a.arrayBuffer()).equals(git("show", "HEAD:" + f))) bad.push(f); }
    catch (e) { bad.push(`${f} (${e.message})`); }
  }));
  return bad;
}
async function check() {
  git("fetch", "-q", "origin", "main"); const problems = [], here = say("status", "--porcelain"), ahead = +say("rev-list", "--count", "origin/main..HEAD"), behind = +say("rev-list", "--count", "HEAD..origin/main");
  if (here) problems.push("not committed yet:\n" + here); if (ahead) problems.push(`${ahead} commit(s) not pushed`); if (behind) problems.push(`GitHub has ${behind} commit(s) that are not here`);
  const bad = await differences(); if (bad.length) problems.push("the website differs from the last commit: " + bad.join(", "));
  console.log(problems.length ? "DRIFT\n- " + problems.join("\n- ") : `All the same: release ${numberIn(fs.readFileSync(PAGE, "utf8"))} is here, on GitHub and on the website`); process.exitCode = problems.length ? 1 : 0;
}
async function publish(message) {
  if (say("branch", "--show-current") !== "main") stop("the website is made from main, and this is another branch");
  const extra = say("ls-files", "--others", "--exclude-standard"); if (extra) stop("git doesn't know these files. Add them with git add, or delete them:\n" + extra);
  git("fetch", "-q", "origin", "main"); if (+say("rev-list", "--count", "HEAD..origin/main")) stop("GitHub has commits that are not here. Pull them first");
  const was = fs.readFileSync(PAGE, "utf8"), n = Math.max(numberIn(was), numberIn(say("show", "origin/main:index.html"))) + 1; if (!NUMBER.test(was)) stop("no release number in index.html");
  for (const m of was.matchAll(/<script id="(\w+)">([\s\S]*?)<\/script>/g)) try { new vm.Script(m[2], { filename: m[1] }); } catch (e) { stop(`the ${m[1]} script has a mistake: ${e.message}`); }
  fs.writeFileSync(PAGE, was.replace(NUMBER, `const RELEASE = ${n};`));
  try { git("commit", "-q", "-a", "-m", message); } catch (e) { fs.writeFileSync(PAGE, was); stop("couldn't commit: " + e.stderr); }
  try { git("push", "-q", "origin", "main"); } catch (e) { stop(`release ${n} is committed but not pushed: ${e.stderr}\nTry: git push`); }
  console.log(`Release ${n} is pushed. Waiting for the website...`); let bad;
  for (const end = Date.now() + 8 * 60000; Date.now() < end; await new Promise(r => setTimeout(r, 6000))) if (!(bad = await differences()).length) return console.log(`Release ${n} is live: ${LIVE}`);
  stop("the website still has other files after 8 minutes: " + bad.join(", ") + "\nLook at the Actions page on GitHub, then run: node tools/publish.js --check");
}
const words = process.argv.slice(2);
(words[0] === "--check" ? check() : words[0] && !words[0].startsWith("-") ? publish(words.join("\n\n")) : Promise.reject(new Error('say what changed: node tools/publish.js "What changed"'))).catch(e => stop(e.stderr ? String(e.stderr) : e.message));
