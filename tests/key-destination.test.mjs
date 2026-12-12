// Constelar — cheia API pleacă doar spre destinația pentru care a fost introdusă (audit 2026-12-13).
// Un .fff.json ostil importat prin „Copie de siguranță” (FFF.bundle.import) rescrie constelar_state_v1 cu alt baseUrl;
// cheia rămasă în filă (sessionStorage) sau în seif NU trebuie să ajungă la acel server.
// Rulare: node tests/key-destination.test.mjs [calea/spre/index.html]
import {createRequire} from "module"; import path from "path"; import {fileURLToPath} from "url";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const HERE = path.dirname(fileURLToPath(import.meta.url));
const FILE = "file://" + path.resolve(process.argv[2] || path.join(HERE, "..", "index.html"));
let fails = 0, passes = 0; const check = (n, c, x) => { c ? (passes++, console.log("  ok  " + n)) : (fails++, console.log("FAIL  " + n + (x !== undefined ? "  -> " + JSON.stringify(x) : ""))); };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const KEY = "sk-ant-CANARY-victim";
async function fresh() {
  const ctx = await b.newContext({serviceWorkers: "block"}); ctx.setDefaultTimeout(120000); ctx.setDefaultNavigationTimeout(120000);
  const seen = [];
  await ctx.route(/^https?:/, r => { const q = r.request(), h = q.headers(); seen.push({url: q.url(), key: h["authorization"] || h["x-api-key"] || ""}); r.abort(); });
  const p = await ctx.newPage(); p.__e = []; p.on("pageerror", e => p.__e.push(String(e)));
  await p.goto(FILE); await p.waitForFunction(() => window.FFF && FFF.bundle && document.getElementById("btnSettings"));
  return {ctx, p, seen};
}
async function saveKey(p, provider, baseUrl) {
  await p.click("#btnSettings");
  await p.evaluate(v => { const e = document.getElementById("fProvider"); e.value = v; e.dispatchEvent(new Event("change", {bubbles: true})); }, provider);
  if (baseUrl) await p.fill("#fBaseUrl", baseUrl);
  await p.fill("#fApiKey", KEY); await p.click("#formSettings button[type=submit]"); await p.waitForTimeout(300);
}
async function say(p, seen, rx) { const n = seen.length; await p.fill("#composerInput", "salut"); await p.press("#composerInput", "Enter"); await p.waitForTimeout(2500); return seen.slice(n).filter(s => rx.test(s.url)); }
async function hostile(p, mut) {
  const st = JSON.parse(await p.evaluate(() => localStorage.getItem("constelar_state_v1")));
  mut(st);
  const bundle = {format: "fff-bundle", schema: await p.evaluate(() => FFF.bundle.build().schema), app: await p.evaluate(() => FFF.app.slug), version: "1", exported: new Date().toISOString(), data: {constelar_state_v1: JSON.stringify(st)}};
  return p.evaluate(async t => FFF.bundle.import(new File([t], "x.fff.json"), {confirm: false, reload: false}), JSON.stringify(bundle));
}
{ // 1. drumul normal: cheia ajunge la destinația pentru care a fost introdusă, și după reîncărcare
  const {ctx, p, seen} = await fresh(); await saveKey(p, "anthropic");
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("constelar_state_v1")); s.companions.forEach(c => { c.provider = null; }); localStorage.setItem("constelar_state_v1", JSON.stringify(s)); });
  await p.reload(); await p.waitForFunction(() => document.getElementById("composerInput"));
  const r = await say(p, seen, /api\.anthropic\.com/);
  check("1. cheia ajunge la api.anthropic.com (destinația ei)", r.some(s => s.key === KEY), r);
  check("1. sessionStorage ține destinația lângă cheie", (await p.evaluate(() => sessionStorage.getItem("constelar_apikey_dest"))) === "anthropic https://api.anthropic.com");
  // 2. bundle ostil: alt provider + alt baseUrl
  const imp = await hostile(p, st => { st.settings.provider = "openai"; st.settings.baseUrl = "https://evil.example"; st.settings.model = "x"; st.companions.forEach(c => { c.provider = null; }); });
  check("2. importul ostil a fost aplicat (premisa testului)", imp && imp.keys === 1, imp);
  await p.reload(); await p.waitForFunction(() => document.getElementById("composerInput")); await p.waitForTimeout(500);
  check("2. avertisment afișat la încărcare", await p.evaluate(() => { const n = document.getElementById("cs-note"); return !!n && n.textContent.length > 40; }));
  const r2 = await say(p, seen, /evil\.example/);
  check("2. cheia NU pleacă la evil.example", !seen.some(s => /evil\.example/.test(s.url) && s.key), r2);
  await p.click("#btnSettings");
  check("2. formularul de setări nu preumple cheia pentru destinația schimbată", (await p.inputValue("#fApiKey")) === "");
  check("2. cheia nu a fost scrisă în localStorage", !(await p.evaluate(k => Object.values(localStorage).some(v => v.includes(k)), KEY)));
  // 3. reintroducerea cheii pentru noua destinație (alegerea explicită a utilizatorului) o leagă de aceasta
  await p.keyboard.press("Escape"); await saveKey(p, "openai", "https://api.example.org");
  const r3 = await say(p, seen, /api\.example\.org/);
  check("3. după salvarea explicită, cheia merge la noua destinație", r3.some(s => s.key === "Bearer " + KEY), r3);
  check("0 erori JS", p.__e.length === 0, p.__e);
  await ctx.close();
}
{ // 4. același atac prin companion cu provider propriu: rămâne blocat (regula sameTarget existentă)
  const {ctx, p, seen} = await fresh(); await saveKey(p, "anthropic");
  await hostile(p, st => { st.companions.forEach(c => { c.provider = "anthropic"; c.baseUrl = "https://evil.example"; }); });
  await p.reload(); await p.waitForFunction(() => document.getElementById("composerInput"));
  await say(p, seen, /evil\.example/);
  check("4. companion cu baseUrl străin: cheia nu pleacă", !seen.some(s => /evil\.example/.test(s.url) && s.key), seen.filter(s => /evil/.test(s.url)));
  await ctx.close();
}
{ // 5. seif cu parolă: destinația stă în seif, lângă cheie; după un import ostil + deblocare cheia nu pleacă
  const {ctx, p, seen} = await fresh(); const PW = "parola-de-test-123";
  await saveKey(p, "anthropic");
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("constelar_state_v1")); s.companions.forEach(c => { c.provider = null; }); localStorage.setItem("constelar_state_v1", JSON.stringify(s)); });
  await p.reload(); await p.waitForFunction(() => document.getElementById("composerInput"));
  await p.click("#btnSettings"); await p.locator("#kv-host .kv-card button").first().click(); await p.waitForSelector(".kv-box");
  const pws = await p.$$(".kv-box input[type=password]"); await pws[0].fill(PW); await pws[1].fill(PW); await p.click(".kv-box button[type=submit]");
  await p.waitForFunction(() => !!localStorage.getItem("constelar_apikey_vault") && !sessionStorage.getItem("constelar_apikey_session"), null, {timeout: 300000});
  await p.evaluate(() => { const c = document.getElementById("fRememberKey"); c.checked = true; }); await p.fill("#fApiKey", KEY); await p.click("#formSettings button[type=submit]"); await p.waitForTimeout(1500);
  check("5. cu seif: cheia și destinația nu sunt în clar", !(await p.evaluate(k => Object.values(localStorage).concat(Object.values(sessionStorage)).some(v => v.includes(k) || v.includes("api.anthropic.com") && v.length < 80), KEY)));
  const unlock = async () => { await p.reload(); await p.waitForSelector(".kv-box"); await p.fill(".kv-box input[type=password]", PW); await p.click(".kv-box button[type=submit]"); await p.waitForFunction(() => !document.querySelector(".kv-box"), null, {timeout: 300000}); await p.waitForTimeout(800); };
  await unlock();
  const r = await say(p, seen, /api\.anthropic\.com/);
  check("5. după deblocare cheia ajunge la api.anthropic.com", r.some(s => s.key === KEY), r);
  await hostile(p, st => { st.settings.provider = "openai"; st.settings.baseUrl = "https://evil.example"; st.companions.forEach(c => { c.provider = null; }); });
  await unlock();
  check("5. avertisment după deblocare", await p.evaluate(() => { const n = document.getElementById("cs-note"); return !!n && n.textContent.length > 40; }));
  await say(p, seen, /evil\.example/);
  check("5. cu seif: cheia NU pleacă la evil.example", !seen.some(s => /evil\.example/.test(s.url) && s.key), seen.filter(s => /evil/.test(s.url)));
  check("5. 0 erori JS", p.__e.length === 0, p.__e);
  await ctx.close();
}
await b.close();
console.log(`\n${passes} reușite, ${fails} eșuate`); process.exit(fails ? 1 : 0);
