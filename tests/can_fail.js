// npm run can-fail: proof that the tests can fail. Each line below breaks one thing in src/ (a copy of the file is
// kept and put back, whatever happens), runs the test that should notice, and expects it to FAIL. A test that still
// passes with the code broken is reported here, and this exits 1.
// Run it after changing a test or the code it guards; it is not part of npm test (it takes a few minutes).
// If it is stopped half way, `git diff src/` shows the one broken line: `git checkout src/<file>` puts it back.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { build } from "../build.js";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const BREAKS = [
  { what: "a host's color-mix() colours reach the 3D drawing unread", file: "src/contract.js", from: "out[k] = Array.isArray(v) ? v.map(plain) : plain(v);", to: "out[k] = v;", test: "test_theme_colours.js" },
  { what: "every model opens far too small", file: "src/stage.js", from: "fitK = hi / homeDist;", to: "fitK = (3 * hi) / homeDist;", test: "test_pass_rules.js" },
  { what: "the model is centred on the pane, under the buttons", file: "src/stage.js", from: "H - (top + tall / 2)];", to: "H - H / 2];", test: "test_pass_rules.js" },
  { what: "a phone looks at a ground layout from the same low angle", file: "src/run.js", from: "[0, 0.2, 0.4].map(", to: "[0].map(", test: "test_fit.js" },
  { what: "names are placed as if the picture were not re-centred", file: "src/pick.js", from: "v.applyMatrix4(cam.projectionMatrix);", to: "v.applyMatrix4(cam.projectionMatrix); v.x = 0;", test: "test_fit.js" },
  { what: "a name that comes up under the pointer takes the press", file: "src/run.js", from: "frame.under(k ? { x: x - b.left, y: y - b.top } : null);", to: "frame.under(null);", test: "test_fit.js" },
  { what: "a Cosmos star holds still", file: "src/scenes/cosmos.js", from: "sun.surface.rotation.y += dt * SPIN; ", to: "", test: "test_cosmos.js" },
  { what: "a Cosmos corona turns away from the viewer", file: "src/scenes/cosmos.js", from: "sun.crown.quaternion.copy(stage.camera.quaternion)", to: "sun.crown.quaternion.identity()", test: "test_cosmos.js" },
  { what: "a Cosmos pair is lit from the wrong side", file: "src/scenes/cosmos.js", from: "if (p.toward) p.g.userData.sun.lit.lookAt(...stage3(p.toward()));", to: "", test: "test_cosmos.js" },
  { what: "a Cosmos planet's night faces its star", file: "src/scenes/cosmos.js", from: "if (p.light) p.g.userData.dark.lookAt(...stage3(p.light().at));", to: "", test: "test_cosmos.js" },
  { what: "a Cosmos planet has no night side", file: "src/scenes/cosmos.js", from: "NIGHT * t * t * (3 - 2 * t)", to: "0", test: "test_cosmos.js" },
  { what: "the Cosmos key keeps the first sky's bodies", file: "src/scenes/cosmos.js", from: "      explain();\n", to: "", test: "test_cosmos.js" },
  { what: "the Cosmos grid stays flat", file: "src/scenes/cosmos.js", from: "(L.floor - dipOf(pulls, x, z)) * SCALE", to: "L.floor * SCALE", test: "test_cosmos.js" },
  { what: "a Cosmos note passes into the body that holds it", file: "src/sky.js", from: "Math.min(1, (1 - clear / reach) / LONGEST)", to: "1", test: "test_skyplace.js" },
  { what: "a Cosmos black hole starts on top of a star", file: "src/sky.js", from: "(room(x) > room(best) ? x : best)", to: "best", test: "test_skyplace.js" },
  { what: "an untouched note's Cosmos orbit stays round", file: "src/sky.js", from: "Math.min(0.55, Math.max(0, ((note.age || 0) - 30) / (limit * 2)))", to: "0", test: "test_skyplace.js" },
  { what: "a resize pulls a turned view back to its opening angle", file: "src/orbit.js", from: "if (!turned && lifted && !pan) s.pitch = home.pitch;", to: "if (lifted && !pan) s.pitch = home.pitch;", test: "test_fit.js" },
  { what: "the legend sits on top of the stat line", file: "src/frame.js", from: `display: "flex", flexWrap: "wrap", gap: "2px 12px"`, to: `marginTop: "-30px", display: "flex", flexWrap: "wrap", gap: "2px 12px"`, test: "test_pass_rules.js" },
  { what: "the Heat clock's dials say they fit whatever shape the pane takes", file: "src/scenes/clock.js", from: "fits: aspect => (aspect < 1) === vertical,", to: "fits: () => true,", test: "test_clock.js" },
  { what: "the wheel zooms one step however far it turned", file: "src/orbit.js", from: "s.dist = clamp(was * zoomBy(e));", to: "s.dist = clamp(was * (e.deltaY > 0 ? 1.08 : 1 / 1.08));", test: "test_orbit.js" },
  { what: "a right click opens a note", file: "src/orbit.js", from: "&& !e.button && onClick", to: "&& onClick", test: "test_orbit.js" },
  { what: "a shaky tap is taken for a drag", file: "src/orbit.js", from: `e.pointerType === "touch" ? 10 : 3`, to: "3", test: "test_orbit.js" },
  { what: "a flat view in 3D slides under a drag instead of turning", file: "src/orbit.js", from: "if (!lifted) slide(dx, dy);", to: "if (pan) slide(dx, dy);", test: "test_clock.js" },
  { what: "a flat view turns under a drag", file: "src/orbit.js", from: "if (!lifted) slide(dx, dy);", to: "if (pan && !lifted) slide(dx, dy);", test: "test_flat.js" },
  { what: "a flat view keeps turning by itself", file: "src/run.js", from: "!hovering && orbit.tilted) orbit.set(", to: "!hovering) orbit.set(", test: "test_flat.js" },
  { what: "a flat view keeps its 3D perspective", file: "src/orbit.js", from: "s, !pan && !lifted); },", to: "s); },", test: "test_flat.js" },
  { what: "the host is not told the view was tilted", file: "src/run.js", from: "if (o.onTilt) o.onTilt(orbit.tilted);", to: "", test: "test_clock.js" },
  { what: "the marked notes past twelve can't be listed", file: "src/frame.js", from: "listOpen = !listOpen; cardOpen = false; flip();", to: "flip();", test: "test_marks.js" },
  { what: "the most wrong note can lose its ring", file: "src/frame.js", from: ".sort((a, b) => b.n - a.n)", to: "", test: "test_marks.js" },
  { what: "every marked note gets a ring", file: "src/frame.js", from: "shown.length < MOST && ", to: "", test: "test_marks.js" },
  { what: "a click on a match doesn't move Cas9 to it", file: "src/scenes/cas9.js", from: `if (L.hits.get(k.id) === "hit") { siteId = k.id; relayout(); } else words(); onOpen(k.id);`, to: "words(); onOpen(k.id);", test: "test_cas9.js" },
  { what: "pressing a note's name on the fold opens it without selecting it", file: "src/scenes/genome.js", from: "function open(id) { selected = id; shown = null;", to: "function open(id) { shown = null;", test: "test_genome.js" },
  { what: "Genome fold draws every loop at once again", file: "src/scenes/genome.js", from: "return strongest.slice(0, LOOPS);", to: "return loops;", test: "test_genome.js" },
  { what: "a picked note leaves other loops drawn on the fold", file: "src/scenes/genome.js", from: "if (f) return loops.filter(L => L.ids.includes(f));", to: "", test: "test_genome.js" },
  { what: "a loop's dot takes the press meant for the day under it", file: "src/pick.js", from: "if (d <= r && it.under)", to: "if (d <= r && it.never)", test: "test_genome.js" },
  { what: "the genome fold's knots run into each other", file: "src/scenes/genome.js", from: "reached += 2 * r + GAP;", to: "reached += r * 0.4;", test: "test_genome.js" },
  { what: "laid flat, Genome fold is still the strand", file: "src/scenes/genome.js", from: "relabel() { flat = !orbit.tilted;", to: "relabel() { flat = false;", test: "test_genome.js" },
  { what: "a square of the grid picks other days than its own", file: "src/scenes/genome.js", from: "a = Math.min(i, j), b = Math.max(i, j); show(", to: "a = 0, b = Math.max(i, j); show(", test: "test_genome.js" },
  { what: "the genome fold's lights stop moving", file: "src/scenes/genome.js", from: "tick(t) { clock = t; for (const f of lights) f.tick(t); },", to: "tick() {},", test: "test_motion.js" },
  { what: "the slime mould's light stops streaming", file: "src/scenes/slime.js", from: "tick(now) { for (const f of lights) f.tick(now); },", to: "tick() {},", test: "test_motion.js" },
  { what: "the fog doesn't stand back with the camera on a phone", file: "src/stage.js", from: "scene.fog.far = fog[1] * back + extra;", to: "scene.fog.far = fog[1] + extra;", test: "test_phone.js" },
  { what: "a fold of other journals is let through", file: "src/contract.js", from: "if (f.n !== s.days.length || f.X.length !== f.n)", to: "if (false)", test: "test_contract.js" },
  { what: "a match on a person's note counts as a site", file: "src/models/cas9.js", from: "!special(n)", to: "true", test: "test_models.js" },
  { what: "a bar's stiffness ignores its length", file: "src/truss.js", from: "s /= L;", to: "s /= 1;", test: "test_truss.js" },
  { what: "a click on a bar opens a note", file: "src/scenes/loadpaths.js", from: `else if (k.kind === "bar") { bar = +k.id;`, to: `else if (k.kind === "bar") { onOpen(T.ids[0]); bar = +k.id;`, test: "test_loadpaths.js" },
  { what: "the Laplacian counts a link once instead of in both notes", file: "src/modes.js", from: "L[i][i]++; L[j][j]++;", to: "L[i][i]++;", test: "test_modes.js" },
  { what: "the still mode is kept among the modes", file: "src/modes.js", from: "if (values[k] < 1e-9) continue;", to: "", test: "test_modes.js" },
  { what: "a click on a note of the sheet doesn't reach the host", file: "src/scenes/modes.js", from: "function open(i) { selected = i; refresh(); shape(); invalidate(); onOpen(V.ids[i]); }", to: "function open(i) { selected = i; refresh(); shape(); invalidate(); }", test: "test_modesview.js" },
  { what: "the sheet's swing stays one height however long the layout is", file: "src/scenes/modes.js", from: "Math.max(RISE, SWING * Math.max(spanX, spanZ))", to: "RISE", test: "test_depth.js" },
  { what: "City has no sky", file: "src/scenes/city.js", from: "stage.sky({ top: mix(", to: "(() => {})({ top: mix(", test: "test_city.js" },
  { what: "the camera frames the open ground, not the city", file: "src/terrain.js", from: "mesh.userData.backdrop = true; mesh.frustumCulled = false; group.add(mesh)", to: "mesh.frustumCulled = false; group.add(mesh)", test: "test_surfaces.js" },
  { what: "the sheet keeps ringing under a finger", file: "src/scenes/modes.js", from: "if (playing && !touching) { const now", to: "if (playing) { const now", test: "test_modesview.js" },
  { what: "the Cosmos gravity forgets height", file: "src/gravity.js", from: "return p.map(v => (v ? v * k : 0));", to: "return p.map((v, i) => (v && i !== 1 ? v * k : 0));", test: "test_gravity.js" },
  { what: "every Cosmos orbit lies flat", file: "src/gravity.js", from: "return [((h % 2001) / 1000 - 1) * MAX_TILT, ((g % 6283) / 1000)];", to: "return [0, 0];", test: "test_gravity.js" },
  { what: "a Cosmos note goes to whichever body was placed last", file: "src/sky.js", from: "if (!was || (d - was.d", to: "if (true || (d - was.d", test: "test_sky.js" },
  { what: "a Cosmos black hole takes a note kept out of review", file: "src/sky.js", from: "&& !free.has(n.id)", to: "", test: "test_sky.js" },
  { what: "a tube never grows or thins toward the flow it carried", file: "src/physarum.js", from: "D[e] = Math.max(floor, D[e] + dt * (Math.abs(Q[e]) - D[e]));", to: "D[e] = Math.max(floor, D[e]);", test: "test_physarum.js" },
  { what: "the mould ignores the vault's hub notes and is fed at its most linked notes", file: "src/physarum.js", from: 'fed = maps.length >= 2 ? "hubs" : "top"', to: 'fed = "top"', test: "test_physarum.js" },
  { what: "flow in a tube ignores how long it is", file: "src/physarum.js", from: "(D[e] / L[e]) * (p[i] - p[j])", to: "D[e] * (p[i] - p[j])", test: "test_physarum.js" },
  { what: "a click on a note of the slime mould doesn't reach the host", file: "src/scenes/slime.js", from: "refresh(); invalidate(); onOpen(S.ids[i]); }", to: "refresh(); invalidate(); }", test: "test_slimeview.js" },
  { what: "the mould keeps growing after Hold", file: "src/scenes/slime.js", from: "if (playing && t < T) { const now", to: "if (t < T) { const now", test: "test_slimeview.js" },
  { what: "the Insights button is not added to the controls", file: "src/frame.js", from: 'const buttons = info && at === "bottom" ?', to: 'const buttons = false && at === "bottom" ?', test: "test_explain.js" },
  { what: "a marked note gets no ring", file: "src/run.js", from: 'k.key.kind === "note" && marks.has(k.key.id)', to: "false", test: "test_marks.js" },
  { what: "a link count in an insight is wrong", file: "src/insights.js", from: 'It is held by ${plural(deg[sagging], "link")}', to: 'It is held by ${plural(deg[sagging] + 1, "link")}', test: "test_insights.js" },
  { what: "a click on a ring of the Heat clock doesn't pick its topic", file: "src/scenes/clock.js", from: 'if (k.kind !== "ring") return;', to: "return;", test: "test_clock.js" },
  { what: "the Waiting dial leaves out tasks past the ring limit", file: "src/scenes/clock.js", from: "const other = orphans.length > 0 || all.slice(0, -MAX_RINGS).some(r => r.tasks)", to: "const other = false", test: "test_clock.js" },
  { what: "a task waiting past 90 days isn't marked on the Heat clock", file: "src/scenes/clock.js", from: "holding: v > 0 && AGES[s].upTo > HOLD_DAYS", to: "holding: false", test: "test_clock.js" },
  { what: "the host's selected note isn't shown on its Waiting cell", file: "src/scenes/clock.js", from: "if (noteById.has(next.selected)) choose(next.selected); else if (selected) clear();", to: "", test: "test_clock.js" },
  { what: "a declined link comes back when the view is mounted again", file: "src/scenes/slime.js", from: "for (const d of inputs.declined || [])", to: "for (const d of [])", test: "test_slimeview.js" },
  { what: "a note of any age carries the City's crane", file: "src/scenes/city.js", from: "bornAt(t) >= week)", to: "bornAt(t) >= 0)", test: "test_city.js" },
  { what: "the City has no cranes", file: "src/scenes/city.js", from: "const cranes = L.fresh.map(id => byId.get(id)),", to: "const cranes = [],", test: "test_city.js" },
  { what: "the City's Night button asks the host for nothing", file: "src/scenes/city.js", from: "run: () => onAction(\"look\", { night: !look.night, plan: plan.id })", to: "run: () => {}", test: "test_city.js" },
  { what: "a saved Cyberpunk view opens City by day", file: "src/index.js", from: 'inputs: { night: true } }', to: "inputs: {} }", test: "test_city.js" },
  { what: "the Subway puts every line on one level", file: "src/scenes/subway.js", from: "const y = (kept.length - 1 - i) * gap", to: "const y = 0", test: "test_subway.js" },
  { what: "the Subway leaves a far-off line off the screen", file: "src/scenes/subway.js", from: "ambient: 0.6, whole: true", to: "ambient: 0.6", test: "test_subway.js" },
  { what: "a busy Subway station swallows its track", file: "src/scenes/subway.js", from: ", (room.get(id) * 0.45) / CONNECTS", to: "", test: "test_subway.js" },
  { what: "a Subway line's name shows nothing alone", file: "src/scenes/subway.js", from: "only = only === i ? null : i;", to: "only = null;", test: "test_subway.js" },
  { what: "the Food web calls a note endangered however few notes rest on it", file: "src/scenes/foodweb.js", from: "reliedOn >= RELIED && stale(n)", to: "reliedOn >= 0 && stale(n)", test: "test_foodweb.js" },
  { what: "the Atom puts a note two links away on the first shell", file: "src/scenes/atom.js", from: "dist.get(id) === k + 1", to: "dist.get(id) >= k + 1", test: "test_atom.js" },
  { what: "the Station docks a note the hub doesn't link with", file: "src/scenes/station.js", from: "(near.has(n.id) ? all.docked", to: "(inTopic.has(n.id) ? all.docked", test: "test_station.js" },
  { what: "the Reactor counts every stale note as gone stale this month", file: "src/scenes/reactor.js", from: "stale.filter(n => n.age <= days + WINDOW)", to: "stale.filter(n => n.age <= days * 9)", test: "test_reactor.js" },
  { what: "the shared link network counts a similar note as linked", file: "src/network.js", from: 'k => k === "link";', to: 'k => k === "link" || k === "similar";', test: "test_atom.js" },
  { what: "the Heat clock counts a ring's heat against all topics, not its own busiest slot", file: "src/scenes/clock.js", from: "const v = values[s], t = v / mx;", to: "const v = values[s], t = v / 99;", test: "test_clock.js" },
  { what: "a hub pair with no route is scored as if it were reachable", file: "src/simulate.js", from: "comp[hubs[a]] !== comp[hubs[b]] ? n :", to: "false ? n :", test: "test_simulate.js" },
  { what: "the link under test counts as its own rival in the null model", file: "src/simulate.js", from: "others.add(key(link[0], link[1]));", to: "", test: "test_simulate.js" },
  { what: "the null model may draw a link that already exists", file: "src/simulate.js", from: "const free = (i, j) => i !== j && !taken.has(key(i, j)) &&", to: "const free = (i, j) => i !== j &&", test: "test_simulate.js" },
  { what: "a suggested link's rivals may end at a hub, which hides every win in a vault fed at its hubs", file: "src/simulate.js", from: "const r = randomNonEdge(n, others, rand, out);", to: "const r = randomNonEdge(n, others, rand);", test: "test_simulate.js" },
  { what: "a link to a hub (a generated note) is offered", file: "src/simulate.js", from: "if (!out.has(i)) for (let j = i + 1; j < n; j++) if (!out.has(j) && !taken", to: "for (let j = i + 1; j < n; j++) if (!taken", test: "test_simulate.js" },
  { what: "a link to itself is tested", file: "src/simulate.js", from: "if (link[0] === link[1] || taken.has", to: "if (taken.has", test: "test_simulate.js" },
  { what: "the greedy loop doesn't add the chosen link before looking again", file: "src/simulate.js", from: "cur = [...cur, best.link]; out.push(best);", to: "out.push(best);", test: "test_simulate.js" },
  { what: "the sample of candidate links ignores the seed", file: "src/simulate.js", from: "const rand = rng(seed);", to: "const rand = rng(Math.random() * 1e9);", test: "test_simulate.js" },
  { what: "software drawing is taken for a graphics card", file: "src/quality.js", from: "SOFTWARE.test(gpu) ? \"plain\" : ", to: "", test: "test_quality.js" },
  { what: "slow frames never lower the quality", file: "src/quality.js", from: "mid <= limit ? level :", to: "true ? level :", test: "test_quality.js" },
  { what: "the stage smooths whatever the computer", file: "src/stage.js", from: "samples: afford.samples", to: "samples: 4", test: "test_stage.js" },
  { what: "the lit stage casts no shadows", file: "src/lit.js", from: "renderer.shadowMap.enabled = true; ", to: "", test: "test_stage.js" },
  { what: "nothing darkens where a thing meets the ground", file: "src/lit.js", from: "opacity: strength,", to: "opacity: 0,", test: "test_stage.js" },
  { what: "metal has no surroundings to reflect", file: "src/lit.js", from: "scene.environment = env.texture;", to: "", test: "test_stage.js" },
  { what: "a light is shaded like any solid", file: "src/lit.js", from: "light: color => new MeshBasicMaterial({ color }),", to: "light: color => new MeshStandardMaterial({ color }),", test: "test_stage.js" },
  { what: "City is built without the lit stage's shadows", file: "src/scenes/city.js", from: "lit: true, sun: 2.7,", to: "sun: 2.7,", test: "test_city.js" },
  { what: "City's walls face into their buildings", file: "src/scenes/city.js", from: "idx.push(k, k + 2, k + 1, k, k + 3, k + 2);", to: "idx.push(k, k + 1, k + 2, k, k + 2, k + 3);", test: "test_city.js" },
  { what: "the lit windows do not shine", file: "src/scenes/city.js", from: "emissiveIntensity: look.shine", to: "emissiveIntensity: 0", test: "test_city.js" },
  { what: "trees grow through buildings", file: "src/scenes/city.js", from: "ground.built(x, z, 0.3) || ", to: "", test: "test_city.js" },
  { what: "a slow stage never steps down", file: "src/stage.js", from: "else { times.length = 0; step(next); this.render(); }", to: "else { times.length = 0; }", test: "test_stage.js" },
  { what: "City's cars leave the roads", file: "src/scenes/city.js", from: "off = c.side * r.w * 0.2;", to: "off = c.side * r.w * 2;", test: "test_city.js" },
  { what: "a district keeps no clear ground for its name", file: "src/townplans.js", from: "const CLEAR = 2.6;", to: "const CLEAR = 0;", test: "test_townplans.js" },
  { what: "the stalls pile on one another", file: "src/scenes/city.js", from: "const STALL = 1.7;", to: "const STALL = 0.4;", test: "test_city.js" },
  { what: "City's tallest buildings go unnamed", file: "src/scenes/city.js", from: "if (!f) for (const t of marked", to: "if (!f) for (const t of []", test: "test_city.js" },
  { what: "the night town has no lit kerbs", file: "src/scenes/city.js", from: "kerb: 0.85, tint: 0.7,", to: "kerb: 0, tint: 0.7,", test: "test_city.js" },
  { what: "a landmark name that clashes is dropped", file: "src/frame.js", from: "l.stack && r && tries < 3", to: "false", test: "test_city.js" },
  { what: "the fast scorer drops the update for the extra link", file: "src/simulate.js", from: "return R(a, b) - (d * d) / (1 + r);", to: "return R(a, b);", test: "test_simulate.js" },
  { what: "the fast scorer grounds only one note for a vault in pieces", file: "src/simulate.js", from: "if (grounded.has(comp[i])) row[i] = m++;", to: "if (i) row[i] = m++;", test: "test_simulate.js" },
  { what: "the fast scorer forgets the joining link itself between two pieces", file: "src/simulate.js", from: "? R(a, i) + 1 + R(j, b)", to: "? R(a, i) + R(j, b)", test: "test_simulate.js" },
  { what: "Add link doesn't tell the host", file: "src/scenes/slime.js", from: 'explain(); onAction("add-link", { from: r.from, to: r.to }); }', to: "explain(); }", test: "test_slimeview.js" },
  { what: "a declined link stays in the list", file: "src/scenes/slime.js", from: 'run: () => { gone.add(k); explain(); onAction("decline-link"', to: 'run: () => { explain(); onAction("decline-link"', test: "test_slimeview.js" },
  { what: "a picked note's unrelated notes stay inside its cones", file: "src/scenes/cones.js", from: "Math.max(r, cone + 2 + 3 * v)", to: "r", test: "test_cones.js" },
  { what: "a cone is drawn on a side that holds nothing", file: "src/scenes/cones.js", from: "if (h < 0.5 || !holds) continue;", to: "if (h < 0.5) continue;", test: "test_cones.js" },
  { what: "a busy stretch of days gets only its share of the calendar", file: "src/scenes/cones.js", from: "0.35 * ((days[i] - first) / Math.max(last - first, 1)) + 0.65 * (n ? i / n : 0)", to: "(days[i] - first) / Math.max(last - first, 1)", test: "test_cones.js" },
  { what: "laid flat, Light cones keeps its height", file: "src/scenes/cones.js", from: "const wanted = () => (flat ? flatL.pos : L.pos);", to: "const wanted = () => L.pos;", test: "test_cones.js" },
  { what: "the links of a picked note's cones are not drawn", file: "src/scenes/cones.js", from: "if (!litPairs.length) return;", to: "return;", test: "test_cones.js" },
  { what: "lane names share one height on a phone and hide each other", file: "src/scenes/cones.js", from: "{ dy: -(i % 3) * 22 }", to: "{ dy: 0 }", test: "test_cones.js" },
  { what: "a still note in Normal modes is coloured as if it swung", file: "src/scenes/modes.js", from: "else col.set(theme.muted);", to: "", test: "test_modesview.js" },
  { what: "the Reactor hides that it draws only some of the notes edited", file: "src/scenes/reactor.js", from: "L.edited > L.fuel.length ? `, ${L.fuel.length} drawn` : \"\"", to: "\"\"", test: "test_reactor.js" },
  { what: "a Cosmos note is drawn without the star it circles", file: "src/scenes/cosmos.js", from: "return add(n.hold.between === false ? add(centre, pairAt(L, L.byBody.get(n.body), n.hold.anchor)) : centre, n.p);", to: "return n.p.slice();", test: "test_cosmos.js" },
  { what: "the Cosmos sky stands still", file: "src/scenes/cosmos.js", from: "for (const n of L.notes) advance(n, n.gm, frames);", to: "", test: "test_cosmos.js" },
  { what: "a note nothing holds is left out of the Cosmos", file: "src/scenes/cosmos.js", from: "!special(n) && !held.has(n.id) && !anchors.has(n.id)", to: "false", test: "test_cosmos.js" },
  { what: "pressing a Cosmos body does nothing", file: "src/scenes/cosmos.js", from: "else if (key.kind === \"body\") pick(key.id); },", to: "},", test: "test_cosmos.js" },
  { what: "Cosmos names stay where their bodies began", file: "src/scenes/cosmos.js", from: "for (const l of labels) stage3(l.where()).forEach((v, i) => { l.at[i] = v; });", to: "", test: "test_cosmos.js" },
  { what: "a food web made from other data is drawn as an empty view", file: "src/contract.js", from: "if (noneOf(data, w.ids)) out.push", to: "if (false) out.push", test: "test_contract.js" },
  { what: "a subway made from other data is drawn as an empty view", file: "src/contract.js", from: "if (noneOf(data, inp.subway.stations.map(s => s.id))) out.push", to: "if (false) out.push", test: "test_contract.js" },
  { what: "a press leaves the old tooltip standing", file: "src/run.js", from: "scene.click(k); unrest(); invalidate();", to: "scene.click(k); invalidate();", test: "test_states.js" },
  { what: "no 3D graphics leaves a blank panel", file: "src/run.js", from: "return noGraphics(el, def, o); }", to: "throw e; }", test: "test_states.js" },
  { what: "an empty screen is run through the glow and comes out grey", file: "src/stage.js", from: "if (composer && scene.children.some(", to: "if (composer || scene.children.some(", test: "test_states.js" },
  { what: "a hub of the Slime mould is cut off as a stray", file: "src/scenes/slime.js", from: "keep: () => S.hubs.flatMap(", to: "unused: () => S.hubs.flatMap(", test: "test_states.js" },
  { what: "Light cones has no scale of dates", file: "src/scenes/cones.js", from: "periods.forEach((p, i) => labels.push(", to: "[].forEach((p, i) => labels.push(", test: "test_cones.js" },
  { what: "the tests run one after another again", file: "tests/run.js", from: "length: Math.min(jobs, together.length)", to: "length: 1", test: "test_runner.js" },
  { what: "every town is drawn as the first plan", file: "src/townplans.js", from: "PLANS.find(p => p.id === id) || PLANS[0]", to: "PLANS[0]", test: "test_townplans.js" },
  { what: "Amsterdam has no canals", file: "src/townplans.js", from: "else water.push({ poly: sector(r, r + w, p0, p1), d, r });", to: "else void 0;", test: "test_townplans.js" },
  { what: "Siena's tower is missing", file: "src/townplans.js", from: "const monument = [[0, 4.5, 3.6,", to: "const monument = [], unused = [[0, 4.5, 3.6,", test: "test_townplans.js" },
  { what: "the market stands at the front of the whole town, far from the middle", file: "src/scenes/city.js", from: "const front = reachOf(town, wide / 2 + 1.5) + 3;", to: "const front = town.bounds.z[1] + 3;", test: "test_city.js" },
  { what: "City ignores the quality it is asked for", file: "src/run.js", from: "quality: o.inputs?.quality || null", to: "quality: null", test: "test_city.js" },
  { what: "City leaves a far building off the screen", file: "src/scenes/city.js", from: "({ ...lookOf(inputs).stage, whole: true })", to: "({ ...lookOf(inputs).stage })", test: "test_city.js" },
  { what: "no cars are parked", file: "src/scenes/city.js", from: "ways.filter(w => w.parks).flatMap(", to: "[].flatMap(", test: "test_city.js" },
  { what: "the street trees have no trunks", file: "src/scenes/city.js", from: "const trunks = stand(treeAt,", to: "const trunks = stand([],", test: "test_city.js" },
  { what: "the City's pavements are bare", file: "src/scenes/city.js", from: "surface(stage.material(\"matte\", mix(hue(d), theme.bg, look.tint)), \"paving\")", to: "stage.material(\"matte\", mix(hue(d), theme.bg, look.tint))", test: "test_city.js" },
  { what: "a turned building's shade stays square to the world", file: "src/lit.js", from: "m.makeRotationY(f.a || 0)", to: "m.makeRotationY(0)", test: "test_stage.js" },
  { what: "surfaces are one flat colour", file: "src/surfaces.js", from: "surfaceStrength: { value: strength }", to: "surfaceStrength: { value: 0 }", test: "test_surfaces.js" },
  { what: "a texture stretches with its shape", file: "src/surfaces.js", from: "vSurfaceAt = (modelMatrix * surfaceAt).xyz;", to: "vSurfaceAt = position;", test: "test_surfaces.js" },
  { what: "a surface's texture is never freed", file: "src/surfaces.js", from: "material.addEventListener(\"dispose\", () => map.dispose());", to: "", test: "test_surfaces.js" },
  { what: "trees grow on the view's own ground", file: "src/terrain.js", from: "outside(x, z) > 1.5 && ", to: "", test: "test_surfaces.js" },
  { what: "farm fields run over the view's ground", file: "src/terrain.js", from: "outside(x, z) + MARGIN > half + 1 && ", to: "", test: "test_surfaces.js" },
  { what: "a part of the suite drops a test file", file: "tests/run.js", from: "parts[shard[0] - 1].files.sort();", to: "parts[shard[0] - 1].files.sort().slice(1);", test: "test_runner.js" },
  { what: "a part is filled without regard to how long files take", file: "tests/run.js", from: "times[f] ?? middle", to: "1", test: "test_runner.js" },
];

const only = process.argv[2];
let bad = 0;
for (const b of BREAKS) {
  if (only && !b.test.includes(only)) continue;
  const file = path.join(root, b.file), was = fs.readFileSync(file, "utf8");
  if (was.split(b.from).length !== 2) { bad++; console.log(`FAIL - can-fail: "${b.from}" should be in ${b.file} exactly once (found ${was.split(b.from).length - 1} times). The code changed: update this line of tests/can_fail.js.`); continue; }
  let r;
  try {
    fs.writeFileSync(file, was.replace(b.from, b.to));
    r = spawnSync(process.execPath, [path.join(root, "tests", b.test)], { encoding: "utf8" });
  } finally {
    fs.writeFileSync(file, was);
  }
  const out = (r.stdout || "") + (r.stderr || "");
  if (/^SKIPPED/m.test(out)) { bad++; console.log(`FAIL - can-fail: ${b.test} was skipped (no Chrome: set CHROME_PATH), so "${b.what}" is not proven.`); }
  else if (r.status === 0) { bad++; console.log(`FAIL - can-fail: with the code broken so that ${b.what}, ${b.test} still passes.`); }
  else console.log(`ok - ${b.test} fails when ${b.what}:\n     ${(out.split("\n").find(l => l.startsWith("  ")) || out.trim().split("\n").pop() || "").trim().slice(0, 200)}`);
}
// the tests build what they open, so dist/ is left made from the last broken source: build it again from the restored one
await build();
console.log(bad ? `\n${bad} of the breaks went unnoticed or couldn't be made.` : "\nEvery break was noticed. src/ is as it was.");
process.exit(bad ? 1 : 0);
