// The shared stage in a glow view: slanted edges are smoothed, and a flat colour reaches the screen as itself.
//   node tests/test_stage.js
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";
import cdp from "./cdp.cjs";
import { checks, skip } from "./kit.js";

const NAME = "stage", { ok, done } = checks(NAME);
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
// the real stage with one slanted, unlit square on it
const entry = `
  import { makeStage } from "./src/stage.js";
  import { Mesh, PlaneGeometry, MeshBasicMaterial } from "three";
  window.draw = async (color, glow, quality = "full") => {
    const el = document.createElement("div"); el.style.cssText = "width:400px;height:300px"; document.body.appendChild(el);
    const stage = makeStage(el, { bg: "#101014" }, { fog: false, glow, quality });
    const square = new Mesh(new PlaneGeometry(10, 10), new MeshBasicMaterial({ color })); square.rotation.z = 0.3; stage.scene.add(square);
    stage.fit({ dist: 30, yaw: 0, pitch: 0 }); stage.orbit(0, 0, 30);
    const img = new Image(); img.src = stage.snapshot(); await img.decode();
    const c = document.createElement("canvas"); c.width = img.width; c.height = img.height; const x = c.getContext("2d"); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height).data, at = (i, y) => [0, 1, 2].map(k => d[(y * c.width + i) * 4 + k]);
    const far = (a, b) => Math.max(...a.map((v, k) => Math.abs(v - b[k])));
    const middle = at(c.width >> 1, c.height >> 1), bg = at(1, 1);
    let between = 0, rows = 0;   // pixels part way from the background to the square, over the rows that cross it
    for (let y = 0; y < c.height; y++) { let on = false; for (let i = 0; i < c.width; i++) { const p = at(i, y); if (far(p, middle) < 6) on = true; else if (far(p, bg) > 8) between++; } if (on) rows++; }
    const level = stage.quality; stage.dispose(); el.remove();
    return { middle, between, rows, level };
  };`;
const bundle = await esbuild.build({ stdin: { contents: entry, resolveDir: root }, bundle: true, write: false, format: "iife", logLevel: "silent" });
const code = bundle.outputFiles[0].text.split("</script").join("<" + String.fromCharCode(92) + "/script");
const page = await cdp.open({ html: `<!doctype html><meta charset="utf-8"><body><script>${code}</script>` });
if (!page) skip(NAME);
const GLOW = { strength: 0.6, radius: 0.5, threshold: 0.85 };
// topic colours, a bright accent among them
const COLOURS = ["#4e79a7", "#f28e2b", "#59a14f", "#e15759", "#b07aa1", "#facc15"];
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
try {
  for (const colour of COLOURS) {
    const m = await page.ev(`window.draw("${colour}", ${JSON.stringify(GLOW)})`);
    ok(m.rows > 100, `${colour}: the square is drawn (${m.rows} rows)`);
    const off = Math.max(...m.middle.map((v, k) => Math.abs(v - rgb(colour)[k])));
    ok(off <= 12, `${colour}: reaches the screen as itself (drawn ${m.middle.join(",")}, ${off} levels off)`);
    ok(m.between > m.rows, `${colour}: slanted edges are smoothed (${m.between} part-way pixels over ${m.rows} rows)`);
  }
  // the headless browser draws in software: left to choose, the stage is plain and smooths nothing
  const own = await page.ev(`window.draw("${COLOURS[0]}", ${JSON.stringify(GLOW)}, null)`);
  ok(own.level === "plain" && own.between < own.rows / 4, `in software the stage chooses plain, with no smoothing (${own.level}, ${own.between} part-way pixels over ${own.rows} rows)`);
  const night = "#14161e", sky = await page.ev(`window.draw("${night}", ${JSON.stringify(GLOW)})`);
  ok(sky.middle.every((v, k) => v < rgb(night)[k]), `${night}: a night colour stays deep, not greyed (drawn ${sky.middle.join(",")})`);
} catch (e) {
  ok(false, "the test itself failed: " + e.message);
} finally {
  await page.close();
}
done();
