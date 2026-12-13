// Constelar — importul de date: fișierele uriașe sau stricate sunt refuzate fără a atinge starea. Rulează: node tests/import-guard.test.mjs
import fs from "fs"; import os from "os"; import path from "path";
import {launch, check, summary} from "./_lib.mjs";
const mk = (id, name) => ({id, name, type: "prieten", traits: "", backstory: "", messages: [], threads: {}, memories: {permanente: [], evolutive: [], descoperite: []}, createdAt: 1});
const STATE = {activeId: "c1", companions: [mk("c1", "Lyra")], settings: {lang: "en"}};
const {browser, page, st} = await launch();
await page.evaluate(s => localStorage.setItem("constelar_state_v1", JSON.stringify(s)), STATE);
await page.reload(); await page.waitForTimeout(900);
const names = () => page.evaluate(() => JSON.parse(localStorage.getItem("constelar_state_v1")).companions.map(c => c.name));
const big = path.join(os.tmpdir(), "constelar-big-" + process.pid + ".json"); fs.writeFileSync(big, Buffer.alloc(51 * 1048576, 32));
await page.setInputFiles("#importFile", big); fs.unlinkSync(big);
await page.waitForTimeout(500);
check("fișier de 51 MB refuzat, starea neatinsă", (await names()).join() === "Lyra", await names());
check("fișier de 51 MB: mesaj de eroare afișat", /Import failed|Import eșuat/.test(await page.evaluate(() => document.documentElement.textContent)));
await page.setInputFiles("#importFile", {name: "rupt.json", mimeType: "application/json", buffer: Buffer.from("{nu e json")});
await page.waitForTimeout(500);
check("JSON stricat: starea neatinsă", (await names()).join() === "Lyra", await names());
check("fără erori JS", st.errs.length === 0, st.errs);
await browser.close(); summary();
