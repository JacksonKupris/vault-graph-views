// City: the vault as a town, by day or as a neon city at night. Each topic is a district and each note a building in its
// topic's colour. Height is how much the vault leans on the note, lit windows how recently it was edited, a grey or dark
// building is stale, a yellow crane stands on a note written this week, a beacon on the roof is an open task, the low pale
// hall with a flag at a district's front is the topic's map, and notes in no topic are stalls on the street. Cars are a
// district's activity. Pick a building: its links arc to the buildings it joins and everything else dims.
//   data.nodes[]   cluster, inlinks, mentions, bc, recent, words, age, tasks, isolated, moc, born ("2026-11-10": the crane)
//   data.links     the links drawn as arcs from the picked building (every kind but a wanted one)
//   inputs.selected  the host's selected note · inputs.night  true for the night look · inputs.hour  the hour the day sky shows
//   onOpen(id)     a note · onAction("graph") when there are too few notes to build a city
//   onAction("look", { night })  the person pressed Night or Day: the host keeps the choice and mounts the view again
import { Mesh, InstancedMesh, BoxGeometry, ConeGeometry, SphereGeometry, CylinderGeometry, IcosahedronGeometry, MeshBasicMaterial, BufferGeometry, Float32BufferAttribute, LineSegments, LineBasicMaterial, CanvasTexture, RepeatWrapping, SRGBColorSpace, NearestFilter, Matrix4, Color } from "three";
import { importanceOf, activityOf, staleOf, special, hash } from "../notes.js";
import { districtsOf, gridDims, scatter, fromMiddle } from "../districts.js";
import { plural, clip } from "../text.js";
import { sparks } from "../models/parts.js";
import { surface } from "../surfaces.js";
import { landscape } from "../terrain.js";

export const PITCH = 2.4;
// how a note's tower is lit: 0 dark (stale), 1 dim, 2 busy
export const litLevel = (n, active, stale) => (stale(n) ? 0 : active(n) > 0.3 ? 2 : 1);

// the districts in rows, biggest at the back. A row is as deep as its first district needs, and each district after it in
// the row is only as wide as its own notes need at that depth, so the pavement is built on. All sizes include the road gap.
const STALL = 1.7;   // from one stall to the next
const APRON = 1.2;   // clear ground at a district's front, for its hall and its name
function districtRows(ds) {
  const wide = cols => cols * PITCH + 3, deepOf = rows => rows * PITCH + 3 + APRON;
  const natural = d => { const rows = Math.max(gridDims(d.notes.length).rows, 2); return { rows, cols: Math.max(2, Math.ceil(d.notes.length / rows)) }; };
  const target = Math.sqrt(ds.reduce((s, d) => s + wide(natural(d).cols) * deepOf(natural(d).rows), 0) * 1.4), rows = [];
  for (const d of ds) {
    const row = rows[rows.length - 1], cols = row ? Math.max(2, Math.ceil(d.notes.length / row.rows)) : 0;
    // it joins the row if it fits across and fills at least half of the narrowest district that deep
    if (row && row.width + wide(cols) <= target && d.notes.length >= row.rows) { row.list.push({ d, cols }); row.width += wide(cols); }
    else { const n = natural(d); rows.push({ rows: n.rows, deep: deepOf(n.rows), width: wide(n.cols), list: [{ d, cols: n.cols }] }); }
  }
  return rows;
}

// Where everything stands. Pure (no GPU), so tests check it.
//   towers [{ n, x, z, w, h, kind: "tower"|"hall"|"stall", d (district index, -1 for a stall), level }]
//   fresh [id]  the towers written in the week before `now`, newest first, at most 15
//   pads [{ x, z, w, deep, d }] · districts [{ cluster, name, notes, moc, x, z (the middle of its buildings), nameAt, cars }]
//   front (z of the first row of stalls) · market { x, z, w, deep, notes } or null · landmarks [id] (the three tallest)
export function cityLayout(data, { now = Date.now() } = {}) {
  const importance = importanceOf(data.nodes), active = activityOf(data.nodes), stale = staleOf(data);
  const ds = districtsOf(data), rows = districtRows(ds), towers = [], pads = [], placed = new Set();
  const across = Math.max(...rows.map(r => r.width), 12), depth = rows.reduce((s, r) => s + r.deep, 0) || 12;
  let back = -depth / 2, i = 0;
  for (const row of rows) {
    // a short row's districts widen a little to line up with the others
    const k = Math.min(1.25, across / row.width);
    let left = -(row.width * k) / 2;
    for (const { d, cols } of row.list) {
      const w = (cols * PITCH + 3) * k, x = left + w / 2, mid = back + row.deep / 2;
      left += w;
      d.x = x; d.z = mid - APRON / 2;
      const pad = { x, z: mid, w: w - 1.2, deep: row.deep - 1.2, d: i };
      pads.push(pad); d.nameAt = [x, 0, mid + pad.deep / 2];
      // the most relied-on notes stand at the district's middle, so each district has a skyline with a peak
      const spots = fromMiddle(d.notes.length, cols);
      d.notes.forEach((n, j) => {
        const side = Math.max(0.7, Math.min(1.8, 0.35 + Math.log1p(n.words || 0) * 0.2)), h = 0.9 + 9 * Math.sqrt(Math.max(0, importance(n))), [dx, dz] = spots[j];
        towers.push({ n, x: x + dx * PITCH, z: d.z + dz * PITCH, w: side, h, kind: "tower", d: i, level: litLevel(n, active, stale) }); placed.add(n.id);
      });
      // the topic's map: a low town hall at the district's front, so it never hides a building
      if (d.moc) { towers.push({ n: d.moc, x, z: mid + row.deep / 2 - 1.5, w: 1.4, h: 1.1, kind: "hall", d: i, level: 2 }); placed.add(d.moc.id); }
      d.cars = Math.round(2 + 10 * Math.min(1, d.notes.reduce((s, n) => s + active(n), 0) / 6));
      i++;
    }
    back += row.deep;
  }
  // the notes in no district stand in a market on the street at the front: tidy rows, in an order set by their names
  const loose = data.nodes.filter(n => !special(n) && !placed.has(n.id)).sort((a, b) => hash(a.id) - hash(b.id) || (a.id < b.id ? -1 : 1));
  const front = back + 3, perRow = Math.max(1, Math.min(Math.floor((across - 2) / STALL), Math.max(8, Math.ceil(Math.sqrt(loose.length * 6)))));
  const lines = Math.ceil(loose.length / perRow);
  loose.forEach((n, j) => {
    const line = Math.floor(j / perRow), inLine = Math.min(perRow, loose.length - line * perRow);
    towers.push({ n, x: (j % perRow - (inLine - 1) / 2) * STALL, z: front + line * STALL, w: 0.7, h: 0.8, kind: "stall", d: -1, level: 1 });
  });
  const market = loose.length ? { x: 0, z: front + ((lines - 1) * STALL) / 2, w: Math.min(across, Math.min(perRow, loose.length) * STALL + 0.4), deep: lines * STALL + 0.8, notes: loose.length } : null;
  // the notes written in the last week, newest first, at most 15: the ones a look may mark as new (the cranes)
  const week = now - 7 * 864e5, bornAt = t => (typeof t.n.born === "string" ? Date.parse(t.n.born) : NaN);
  const fresh = towers.filter(t => t.kind === "tower" && bornAt(t) >= week).sort((a, b) => bornAt(b) - bornAt(a)).slice(0, 15).map(t => t.n.id);
  // the three tallest buildings, which the view names
  const landmarks = towers.filter(t => t.kind === "tower").sort((a, b) => b.h - a.h || (a.n.id < b.n.id ? -1 : 1)).slice(0, 3).map(t => t.n.id);
  return { towers, pads, districts: ds, front, fresh, landmarks, market, bounds: { x: [-across / 2, across / 2], z: [-depth / 2, market ? market.z + market.deep / 2 + 0.5 : front] } };
}

// a sheet of windows, 8 x 8 to the tile: lit ones coloured, the rest a dim pane; a tower tiles it by its size
// `colour` is the wall and its panes, `shine` only the lit windows, `gloss` how rough each part is (glass catches the sky)
function windows(lit, sheet) {
  const sheetOf = (ground, pane) => {
    const c = document.createElement("canvas"); c.width = c.height = 256;
    const g = c.getContext("2d"); g.scale(2, 2); g.fillStyle = ground;   // laid out on 128, painted at 256 g.fillRect(0, 0, 128, 128);
    for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
      const h = (hash(`${lit}:${x}:${y}`) % 1000) / 1000, on = h < lit;
      pane(g, on, h, x, y);
    }
    const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 8;
    return t;
  };
  const glass = (g, x, y) => g.fillRect(x * 16 + 3, y * 16 + 3, 10, 11), shade = (h) => 0.55 + 0.45 * (h / lit);
  const colour = sheetOf(sheet.wall, (g, on, h, x, y) => {
    g.fillStyle = on ? sheet.lit[(x + y * 3) % sheet.lit.length] : sheet.pane; g.globalAlpha = on ? shade(h) : 0.75; glass(g, x, y);
    g.globalAlpha = 0.28; g.fillStyle = "#000"; g.fillRect(x * 16 + 3, y * 16 + 2, 10, 1); g.fillStyle = "#fff"; g.fillRect(x * 16 + 2, y * 16 + 14, 12, 1);   // the reveal above and the sill below
    // the frame in the wall's own shade, the ledge between floors, and the grain of the wall
    g.globalAlpha = 0.85; g.fillStyle = sheet.wall; g.fillRect(x * 16 + 7.6, y * 16 + 3, 0.8, 11); g.fillRect(x * 16 + 3, y * 16 + 6.6, 10, 0.8);
    g.globalAlpha = 0.16; g.fillStyle = "#000"; g.fillRect(x * 16, y * 16, 16, 0.8); g.globalAlpha = 0.4; g.fillStyle = "#fff"; g.fillRect(x * 16, y * 16 + 0.8, 16, 0.5);
    for (let k = 0; k < 5; k++) { const speck = hash(`wall:${x}:${y}:${k}`); g.globalAlpha = 0.07; g.fillStyle = k % 2 ? "#000" : "#fff"; g.fillRect(x * 16 + (speck % 15), y * 16 + (k % 2 ? 1.6 : 14.8), 1, 1); }
  });
  const shine = sheetOf("#000", (g, on, h, x, y) => { if (!on) return; g.globalAlpha = shade(h); g.fillStyle = sheet.lit[(x + y * 3) % sheet.lit.length]; glass(g, x, y); });
  const gloss = sheetOf("#e8e8e8", (g, on, h, x, y) => { g.fillStyle = on ? "#808080" : "#202020"; glass(g, x, y); });
  colour.colorSpace = shine.colorSpace = SRGBColorSpace;
  return { colour, shine, gloss };
}
const mix = (a, b, f) => new Color(a).lerp(new Color(b), f);

// A look is only colour and light. The words, buildings, halls and cranes are the same by day and by night.
const PAINTS = ["#e5e7eb", "#475569", "#b91c1c", "#1d4ed8", "#0f766e"];   // parked cars
const SPIRE = 2.4, HALL = "#e5e7eb", CRANE = "#facc15", GREY = "#5e626d", NIGHT_STALE = "#6b7280";
const DAY = {
  night: false,
  stage: { fog: [55, 170], ambient: 0.45, lit: true, sun: 2.7, around: 0.5, glow: { strength: 0.3, radius: 0.4, threshold: 0.85 } },
  shine: 0.3, road: "#3a3d46", paint: "#c9ccd4",
  // the colour of the sky's glow at an hour of the day (night, dawn, day, dusk), and how far the land sinks into the theme behind it
  sky: h => (h < 5 || h >= 21 ? "#4f5fc4" : h < 8 ? "#f9a8d4" : h < 17 ? "#7dd3fc" : "#fb923c"), land: { dim: 0.75, light: 0.15 }, cobble: "#c2b8a3", door: "#4a3428",
  // the sheet is multiplied by the building's colour: a pale wall takes the topic's colour, a pane stays dark, a lit window warm
  sheet: { wall: "#d9dbe3", pane: "#3d4352", lit: ["#ffd977", "#ffe9a8", "#ffc94d"] },
  windows: "#ffd977", stale: { color: GREY, word: "grey" }, beacon: { color: "#ef4444", name: "red" }, stall: "#a8a29e", arc: "#ffd977", lamp: "#ffe2a0", glow: "#fff2b0",
  wall: (c, level) => (level === 0 ? mix(c, GREY, 0.72) : mix(c, "#ffffff", 0.18)),
  cars: ["#f87171", "#fef08a"],   // tail lights one way, headlights the other
  awnings: ["#b91c1c", "#0f766e", "#b45309"], kerb: 0, tint: 0.86,
};
const NIGHT = {
  night: true,
  stage: { fog: [55, 170], ambient: 0.55, lit: true, sun: 0.45, around: 0.25, glow: { strength: 0.55, radius: 0.55, threshold: 0.62 } },
  shine: 1.1, road: "#15151f", paint: "#4b4b66", land: { dim: 0.85, light: 0.85 }, cobble: "#3b4264", door: "#b98a45",
  sheet: { wall: "#2a2a36", pane: "#3a3a4a", lit: ["#22d3ee", "#f472b6", "#facc15", "#a5f3fc"] },
  windows: "#22d3ee", stale: { color: NIGHT_STALE, word: "dark" }, beacon: { color: "#fb7185", name: "pink" }, stall: "#facc15", arc: "#22d3ee", lamp: "#ff9be0", glow: "#e0f2fe",
  wall: (c, level) => mix(c, "#ffffff", level === 0 ? 0.55 : 0.3).multiplyScalar(level === 0 ? 0.5 : 1),
  cars: ["#fb7185", "#e0f2fe"],
  // at night each district is edged in its colour, so the town still reads from above
  awnings: ["#f472b6", "#22d3ee", "#facc15"], kerb: 0.85, tint: 0.7,
};
const lookOf = inputs => (inputs && inputs.night ? NIGHT : DAY);
const words = look => ({
  stat: s => `${plural(s.towers, "building")} · ${s.fresh} new this week · tallest: ${s.tallest}`,
  plain: `Picture your notes as a town. A tall building is a note everything else leans on. Lit windows mean someone has been in it lately; a ${look.stale.word} building has been left alone for a long time.`,
  about: `Each topic is a district and each note a building in the topic's colour. Height is how many notes link to it and how much runs through it; lit windows are how recently it was edited; ${look.stale.word} is stale. A crane stands on a note written this week, a ${look.beacon.name} beacon is an open task, the pale hall with a flag is the topic's map, a stall on the street is a note in no topic, and the three tallest buildings carry a gold spire and their names.`,
  legend: [{ color: look.windows, text: "height = relied on, windows = recent" }, { color: look.stale.color, text: `${look.stale.word} = stale` }, { color: CRANE, text: "crane = new this week" }, { color: look.beacon.color, text: "beacon = open task" }, { color: HALL, text: "hall = the topic's map" }],
});
export const city = {
  id: "city", name: "City", hint: "Notes as buildings: tall = relied on, lit = recent, grey or dark = stale; town halls are maps",
  home: { yaw: 0.45, pitch: 0.56, dist: 58, min: 12, max: 140 }, stage: inputs => ({ ...lookOf(inputs).stage, quality: (inputs && inputs.quality) || null }),   // a host (or a test) may fix the quality
  actions: ["graph", "look"],
  build({ stage, frame, data, inputs, onOpen, onAction, theme, invalidate }) {
    const look = lookOf(inputs), text = words(look), L = cityLayout(data), T = L.towers, own = T.filter(t => t.kind !== "stall");
    if (own.length < 3) {
      const stat = () => plural(T.length, "note");
      frame.stat(stat());
      frame.controls({ at: "centre", lines: ["City needs notes in topics, linked to one another.", `${plural(own.length, "building")} so far.`], buttons: [{ label: "Open the graph", title: "Open the graph", run: () => onAction("graph") }] });
      return { targets: () => [], click() {}, update() {}, stat, today: () => null, api: { empty: true } };
    }
    const byId = new Map(T.map(t => [t.n.id, t])), name = t => t.n.name, add = o => { stage.scene.add(o); return o; };
    const neon = t => (t.kind === "stall" ? look.stall : t.kind === "hall" ? HALL : theme.palette[(t.n.cluster || 0) % theme.palette.length]);
    const nb = new Map(), join = (a, b) => { if (!nb.has(a)) nb.set(a, new Set()); nb.get(a).add(b); };
    for (const l of data.links) if (l.kind !== "wanted" && byId.has(l.source) && byId.has(l.target)) { join(l.source, l.target); join(l.target, l.source); }
    const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const m4 = new Matrix4();

    // a look with a sky stands under the hour's sky on open ground that fades into its haze (kept near the theme's background, so the frame's text still reads)
    const hour = typeof inputs.hour === "number" ? inputs.hour : new Date().getHours(), night = hour < 5 || hour >= 21;
    const darkTheme = new Color(theme.bg).getHSL({}).l < 0.5, glow = look.sky ? look.sky(hour) : null;
    const dim = c => (darkTheme ? mix(c, theme.bg, 0.45) : new Color(c));
    // a look with a bloom but no sky still needs a dark backdrop, or tone mapping lifts the background to grey
    if (!glow && look.stage.glow) stage.sky({ top: "#04060c", haze: "#0e121c" });
    if (glow) {
      stage.sky({ top: mix(theme.bg, glow, darkTheme ? 0 : 0.3), haze: mix(theme.bg, glow, darkTheme ? 0.025 : 0.1), stars: night && darkTheme ? 160 : 0 });
    }
    // the town stands in the shared landscape, sunk towards the sky behind it so the frame's text still reads
    const land = landscape(stage, { core: { x: [L.bounds.x[0] - 1.5, L.bounds.x[1] + 1.5], z: [L.bounds.z[0] - 1.5, L.bounds.z[1] + 1] }, base: glow ? theme.bg : "#0e121c", dim: darkTheme ? look.land.dim : look.land.light });
    add(land.group);

    // the districts' streets: a dark pad tinted with the topic's colour, and the street of stalls in front
    const solid = () => stage.material("matte", "#ffffff");   // lit, taking each instance's colour
    const pads = add(new InstancedMesh(new BoxGeometry(1, 0.1, 1), surface(solid(), "paving"), L.pads.length));
    L.pads.forEach((p, i) => { pads.setMatrixAt(i, m4.makeScale(p.w, 1, p.deep).setPosition(p.x, -0.05, p.z)); pads.setColorAt(i, mix(theme.palette[L.districts[p.d].cluster % theme.palette.length], theme.bg, look.tint)); });
    const market = L.market || { x: 0, z: L.front, w: 0, deep: 0 };
    const street = add(new Mesh(new BoxGeometry(1, 0.1, 1), surface(stage.material("matte", dim(look.cobble)), "cobble")));
    street.scale.set(market.w, 1, market.deep); street.position.set(market.x, -0.06, market.z); street.visible = !!L.market;
    // the lit kerbs of the night town: a strip along each side of a district
    const kerbAt = look.kerb ? L.pads.flatMap(p => [[p.x, p.z - p.deep / 2, p.w, 0.14, p.d], [p.x, p.z + p.deep / 2, p.w, 0.14, p.d], [p.x - p.w / 2, p.z, 0.14, p.deep, p.d], [p.x + p.w / 2, p.z, 0.14, p.deep, p.d]]) : [];
    const kerbs = add(new InstancedMesh(new BoxGeometry(1, 0.06, 1), stage.material("light", "#ffffff"), Math.max(kerbAt.length, 1)));
    kerbs.count = kerbAt.length; kerbs.frustumCulled = false; kerbs.userData.backdrop = true;
    const kerbColour = d => new Color(theme.palette[L.districts[d].cluster % theme.palette.length]).multiplyScalar(look.kerb);
    kerbAt.forEach(([x, z, sx, sz, d], i) => { kerbs.setMatrixAt(i, m4.makeScale(sx, 1, sz).setPosition(x, 0.03, z)); kerbs.setColorAt(i, kerbColour(d)); });
    // a road round each district, a little below its pavement, with a dashed line along the middle of each side
    const roadAt = [], dash = [];
    for (const p of L.pads) {
      const hx = p.w / 2 + 0.55, hz = p.deep / 2 + 0.55;
      for (const side of [-1, 1]) {
        roadAt.push([p.x, p.z + side * hz, p.w + 2.2, 1.1], [p.x + side * hx, p.z, 1.1, p.deep]);
        for (let o = -hx + 0.4; o < hx; o += 1.2) dash.push([p.x + o, p.z + side * hz, 0.5, 0.06]);
        for (let o = -hz + 0.4; o < hz; o += 1.2) dash.push([p.x + side * hx, p.z + o, 0.06, 0.5]);
      }
    }
    const flat = (list, y, colour, kind) => {
      const paint = stage.material("matte", colour), mesh = add(new InstancedMesh(new BoxGeometry(1, 0.04, 1), kind ? surface(paint, kind) : paint, Math.max(list.length, 1)));
      list.forEach(([x, z, sx, sz], i) => mesh.setMatrixAt(i, m4.makeScale(sx, 1, sz).setPosition(x, y, z)));
      mesh.count = list.length; mesh.frustumCulled = false; mesh.userData.backdrop = true;
      return mesh;
    };
    const roads = flat(roadAt, -0.1, dim(look.road), "asphalt"), marks = flat(dash, -0.075, dim(look.paint));
    const feet = add(stage.contact(T.map(t => ({ x: t.x, z: t.z, w: t.w, d: t.w })), { y: 0.012, spread: 2.1, strength: 0.45 }));

    // one mesh a lit level: the walls of every tower of that level, windows tiled by the tower's size, tinted by its district
    const parts = [0, 1, 2].map(level => {
      const list = T.filter(t => t.level === level && t.kind === "tower"), pos = [], uv = [], idx = [];
      list.forEach(t => {
        const hw = t.w / 2, o = (hash(t.n.id) % 8) / 8;
        for (const [ax, az, bx, bz] of [[-hw, -hw, hw, -hw], [hw, -hw, hw, hw], [hw, hw, -hw, hw], [-hw, hw, -hw, -hw]]) {
          // a tile is 4 stage units, so a window is half a unit and a tower of ten units has a score of floors
          const k = pos.length / 3, run = Math.hypot(bx - ax, bz - az) / 4, rise = t.h / 4;
          pos.push(t.x + ax, 0, t.z + az, t.x + bx, 0, t.z + bz, t.x + bx, t.h, t.z + bz, t.x + ax, t.h, t.z + az);
          uv.push(o, 0, o + run, 0, o + run, rise, o, rise);
          idx.push(k, k + 2, k + 1, k, k + 3, k + 2);   // wound so each wall faces away from its tower
        }
      });
      const geo = new BufferGeometry().setAttribute("position", new Float32BufferAttribute(pos, 3)).setAttribute("uv", new Float32BufferAttribute(uv, 2)).setAttribute("color", new Float32BufferAttribute(new Float32Array(pos.length), 3));
      geo.setIndex(idx); geo.computeVertexNormals();
      const sheets = windows([0.04, 0.28, 0.7][level], look.sheet), wall = stage.material("matte", "#ffffff");
      Object.assign(wall, { map: sheets.colour, emissiveMap: sheets.shine, roughnessMap: sheets.gloss, roughness: 1, metalness: 0.15, vertexColors: true, emissiveIntensity: look.shine });
      wall.emissive.set("#ffffff");
      const mesh = add(new Mesh(geo, wall));
      mesh.frustumCulled = false;
      return { list, geo, mesh };
    });
    // each tower's top (a stall is one low box): one flat box each, in the district's neon
    const roofs = add(new InstancedMesh(new BoxGeometry(1, 1, 1), surface(solid(), "gravel", { strength: 0.75 }), T.length));
    roofs.frustumCulled = false;
    const tasks = T.filter(t => t.n.tasks > 0), beacons = add(new InstancedMesh(new SphereGeometry(1, 10, 8), stage.material("light", look.beacon.color), Math.max(tasks.length, 1)));
    beacons.count = tasks.length; beacons.frustumCulled = false;
    // a tower taller than 4 steps in at the top: a narrower crown on the roof, and a mast on every third one
    const crownOf = t => (t.kind === "tower" && t.h > 4 ? Math.min(1.4, t.h * 0.12) : 0);
    tasks.forEach((t, i) => beacons.setMatrixAt(i, m4.makeScale(0.28, 0.28, 0.28).setPosition(t.x, t.h + crownOf(t) + (t.kind === "stall" ? 0.75 : 0.35), t.z)));
    const crowned = T.filter(t => crownOf(t) > 0);
    const crowns = add(new InstancedMesh(new BoxGeometry(1, 1, 1), surface(solid(), "plaster"), Math.max(crowned.length, 1)));
    crowns.count = crowned.length; crowns.frustumCulled = false;
    crowned.forEach((t, i) => { const c = crownOf(t); crowns.setMatrixAt(i, m4.makeScale(t.w * 0.66, c, t.w * 0.66).setPosition(t.x, t.h + 0.12 + c / 2, t.z)); crowns.setColorAt(i, look.wall(neon(t), t.level).multiplyScalar(0.7)); });
    const marked = L.landmarks.map(id => byId.get(id)), masts = crowned.filter(t => hash(t.n.id) % 3 === 0 && !marked.includes(t));
    const mastMesh = add(new InstancedMesh(new BoxGeometry(1, 1, 1), stage.material("metal", "#ffffff"), Math.max(masts.length, 1)));
    mastMesh.count = masts.length; mastMesh.frustumCulled = false;
    masts.forEach((t, i) => { const len = 1.2 + (hash(t.n.id) % 5) * 0.35; mastMesh.setMatrixAt(i, m4.makeScale(0.05, len, 0.05).setPosition(t.x, t.h + 0.12 + crownOf(t) + len / 2, t.z)); mastMesh.setColorAt(i, mix(neon(t), "#ffffff", 0.4)); });
    // a gold spire on each landmark, and a striped awning over each stall
    const spires = add(new InstancedMesh(new ConeGeometry(0.2, 1, 6), stage.material("metal", CRANE), Math.max(marked.length, 1)));
    spires.count = marked.length; spires.frustumCulled = false;
    marked.forEach((t, i) => spires.setMatrixAt(i, m4.makeScale(1, SPIRE, 1).setPosition(t.x, t.h + 0.12 + crownOf(t) + SPIRE / 2, t.z)));
    const stallList = T.filter(t => t.kind === "stall"), awnings = add(new InstancedMesh(new ConeGeometry(Math.SQRT1_2, 1, 4).rotateY(Math.PI / 4), solid(), Math.max(stallList.length, 1)));
    awnings.count = stallList.length; awnings.frustumCulled = false;
    stallList.forEach((t, i) => { awnings.setMatrixAt(i, m4.makeScale(t.w * 1.5, 0.42, t.w * 1.5).setPosition(t.x, t.h + 0.21, t.z)); awnings.setColorAt(i, new Color(look.awnings[hash(t.n.id) % look.awnings.length])); });
    // each district's cars drive the two roads along it, one way on each
    const cars = L.districts.flatMap((d, n) => Array.from({ length: d.cars }, (_, i) => {
      const [u, v] = scatter(`car:${d.cluster}:${i}`), pad = L.pads[n], way = i % 2 ? 1 : -1;
      return { pad, u, v: (0.02 + v * 0.05) * way, y: 0.06, z: way * (pad.deep / 2 + 0.3), c: look.cars[i % 2] };
    }));
    const carMesh = add(new InstancedMesh(new BoxGeometry(0.62, 0.22, 0.3), stage.material(look.night ? "light" : "matte", "#ffffff"), Math.max(cars.length, 1)));
    carMesh.count = cars.length; carMesh.frustumCulled = false; cars.forEach((c, i) => carMesh.setColorAt(i, new Color(c.c)));
    // some stand parked along the side streets, which the moving ones leave free
    const parked = L.pads.flatMap((p, n) => [-1, 1].flatMap(side => {
      const spots = [];
      for (let z = -p.deep / 2 + 0.8; z <= p.deep / 2 - 0.8; z += 0.9) {
        const [u, v] = scatter(`park:${L.districts[n].cluster}:${side}:${z.toFixed(1)}`);
        if (u < 0.32 || (side === 1 && !spots.length)) spots.push({ x: p.x + side * (p.w / 2 + 0.27), z: p.z + z, c: PAINTS[Math.floor(v * PAINTS.length) % PAINTS.length] });
      }
      return spots;
    }));
    const parkMesh = add(new InstancedMesh(new BoxGeometry(0.3, 0.2, 0.62), solid(), Math.max(parked.length, 1)));
    parkMesh.count = parked.length; parkMesh.frustumCulled = false; parkMesh.userData.backdrop = true;
    parked.forEach((c, i) => { parkMesh.setMatrixAt(i, m4.makeTranslation(c.x, 0.04, c.z)); parkMesh.setColorAt(i, dim(c.c)); });
    // the cabs: the moving cars' first, then the parked ones', turned their way
    const cabs = add(new InstancedMesh(new BoxGeometry(0.3, 0.14, 0.26), stage.material("glass", "#9fb8d0"), Math.max(cars.length + parked.length, 1)));
    cabs.count = cars.length + parked.length; cabs.frustumCulled = false; cabs.userData.backdrop = true;
    const turned = new Matrix4().makeRotationY(Math.PI / 2);
    parked.forEach((c, i) => cabs.setMatrixAt(cars.length + i, m4.copy(turned).setPosition(c.x, 0.2, c.z)));
    const arcs = add(new LineSegments(new BufferGeometry(), new LineBasicMaterial({ color: look.arc, transparent: true, opacity: 0.9 }))); arcs.frustumCulled = false;

    // a crane on each of the newest towers and a flag over each town hall: thin boxes in one mesh
    const cranes = L.fresh.map(id => byId.get(id)), halls = T.filter(t => t.kind === "hall"), bars = [], small = [];   // small things are backdrop: they never move the camera
    for (const t of cranes) bars.push([t.x + t.w / 2, t.h + 0.8, t.z + t.w / 2, 0.09, 1.6, 0.09, CRANE], [t.x + t.w / 2 - 0.45, t.h + 1.55, t.z + t.w / 2, 1.5, 0.09, 0.09, CRANE]);
    for (const t of halls) bars.push([t.x, t.h + 0.7, t.z, 0.07, 1.4, 0.07, "#94a3b8"], [t.x + 0.32, t.h + 1.2, t.z, 0.6, 0.36, 0.05, theme.palette[L.districts[t.d].cluster % theme.palette.length]]);
    // a rim round each roof that carries no crown, and on it a water tank or some plant, so no tower ends in a bare lid
    const bare = T.filter(t => t.kind === "tower" && !crownOf(t));
    const free = bare.filter(t => !(t.n.tasks > 0) && !marked.includes(t)), tanked = free.filter((t, i) => i === 0 || hash(`tank:${t.n.id}`) % 4 === 0);
    const rims = add(new InstancedMesh(new BoxGeometry(1, 1, 1), surface(solid(), "plaster"), Math.max(bare.length * 4, 1)));
    rims.count = bare.length * 4; rims.frustumCulled = false; rims.userData.backdrop = true;
    bare.forEach((t, i) => {
      const e = t.w * 0.52 - 0.035, long = t.w * 1.04;
      [[0, -e, long, 0.07], [0, e, long, 0.07], [-e, 0, 0.07, long], [e, 0, 0.07, long]].forEach(([x, z, sx, sz], k) => rims.setMatrixAt(i * 4 + k, m4.makeScale(sx, 0.12, sz).setPosition(t.x + x, t.h + 0.17, t.z + z)));
    });
    const tanks = add(new InstancedMesh(new CylinderGeometry(0.5, 0.5, 1, 10), stage.material("metal", "#b7bcc6"), Math.max(tanked.length, 1)));
    tanks.count = tanked.length; tanks.frustumCulled = false; tanks.userData.backdrop = true;
    tanked.forEach((t, i) => { tanks.setMatrixAt(i, m4.makeScale(t.w * 0.42, 0.34, t.w * 0.42).setPosition(t.x, t.h + 0.47, t.z)); for (const side of [-1, 1]) small.push([t.x + side * t.w * 0.14, t.h + 0.21, t.z, 0.05, 0.2, 0.05, "#6b7280"]); });
    for (const t of bare) if (!tanked.includes(t)) { const [u, v] = scatter(`roof:${t.n.id}`); bars.push([t.x + (u - 0.5) * t.w * 0.4, t.h + 0.24, t.z + (v - 0.5) * t.w * 0.4, t.w * 0.3, 0.24, t.w * 0.24, "#8b92a3"]); }
    // street lamps along each district's edge: a post here, its glow below
    const lamps = [], LAMP = 4.8;
    for (const p of L.pads) for (let k = 0; k <= Math.floor(p.w / LAMP); k++) { const o = -p.w / 2 + 0.3 + k * LAMP; lamps.push([p.x + o, 0.5, p.z - p.deep / 2 + 0.3], [p.x + o, 0.5, p.z + p.deep / 2 - 0.3]); }
    for (const [x, , z] of lamps) small.push([x, 0.24, z, 0.05, 0.48, 0.05, "#4b5563"]);
    // a door at the foot of every tower, in the wall that faces the opening view
    const doored = T.filter(t => t.kind === "tower"), doors = add(new InstancedMesh(new BoxGeometry(1, 1, 1), stage.material(look.night ? "light" : "matte", look.door), Math.max(doored.length, 1)));
    doors.count = doored.length; doors.frustumCulled = false; doors.userData.backdrop = true;
    const doorAt = doored.map(t => [t.x, 0.23, t.z + t.w / 2 + 0.02]);
    doorAt.forEach((at, i) => doors.setMatrixAt(i, m4.makeScale(doored[i].w * 0.24, 0.46, 0.04).setPosition(...at)));
    const boxes = list => {
      const mesh = add(new InstancedMesh(new BoxGeometry(1, 1, 1), solid(), Math.max(list.length, 1)));
      mesh.count = list.length; mesh.frustumCulled = false;
      list.forEach(([x, y, z, sx, sy, sz, c], i) => { mesh.setMatrixAt(i, m4.makeScale(sx, sy, sz).setPosition(x, y, z)); mesh.setColorAt(i, new Color(c)); });
      return mesh;
    };
    const extras = boxes(bars), posts = boxes(small);
    posts.userData.backdrop = true;
    // a pitched roof on each town hall
    const gables = add(new InstancedMesh(new ConeGeometry(Math.SQRT1_2, 1, 4).rotateY(Math.PI / 4), surface(solid(), "paving", { units: 0.9 }), Math.max(halls.length, 1)));
    gables.count = halls.length; gables.frustumCulled = false;
    halls.forEach((t, i) => { gables.setMatrixAt(i, m4.makeScale(t.w * 1.12, 0.5, t.w * 1.12).setPosition(t.x, t.h + 0.25, t.z)); gables.setColorAt(i, new Color(HALL).multiplyScalar(0.75)); });
    // trees along the inside of each pavement, wherever no building stands
    const inside = (x, z) => T.some(t => Math.abs(x - t.x) < t.w / 2 + 0.35 && Math.abs(z - t.z) < t.w / 2 + 0.35), treeAt = [];
    for (const p of L.pads) {
      const hx = p.w / 2 - 0.75, hz = p.deep / 2 - 0.75, spots = [];
      for (let o = -hx; o <= hx; o += 1.5) spots.push([p.x + o, p.z - hz], [p.x + o, p.z + hz]);
      for (let o = -hz + 1.5; o < hz; o += 1.5) spots.push([p.x - hx, p.z + o], [p.x + hx, p.z + o]);
      for (const [x, z] of spots) {
        const [u, v] = scatter(`tree:${x.toFixed(1)}:${z.toFixed(1)}`);
        if (u > 0.4 && !inside(x, z)) treeAt.push([x, z, 0.75 + v * 0.5]);
      }
    }
    const roundAt = treeAt.filter((_, i) => scatter(`kind:${i}`)[0] > 0.55), pointAt = treeAt.filter(p => !roundAt.includes(p));
    const stand = (list, geometry, material, up, colours) => {
      const mesh = add(new InstancedMesh(geometry, material, Math.max(list.length, 1)));
      mesh.count = list.length; mesh.frustumCulled = false;
      list.forEach(([x, z, k], i) => { mesh.setMatrixAt(i, m4.makeScale(k, k, k).setPosition(x, up * k, z)); if (colours) mesh.setColorAt(i, mix(colours[i % colours.length], theme.bg, darkTheme ? 0.18 : 0)); });
      return mesh;
    };
    const trunks = stand(treeAt, new CylinderGeometry(0.05, 0.07, 0.3, 5), stage.material("matte", dim("#7a5a40")), 0.15);
    trunks.userData.backdrop = true;
    const pines = stand(pointAt, new ConeGeometry(0.26, 0.62, 8), solid(), 0.54, ["#3f7f52", "#4f8f5b", "#356b48"]);
    const rounds = stand(roundAt, new IcosahedronGeometry(0.27, 1), solid(), 0.47, ["#6da34d", "#82b366", "#5c9448"]);
    const tallest = T.filter(t => t.kind === "tower").sort((a, b) => b.h - a.h)[0] || null;

    let selected = inputs.selected && byId.has(inputs.selected) ? inputs.selected : null, hovered = null, only = null, held = reduced;
    const focus = () => hovered || selected, lit = new Set(), showing = t => (only == null || t.d === only || t.d < 0) && (!focus() || lit.has(t.n.id));
    const dark = T.filter(t => t.kind === "tower" && t.level === 0), darkIn = d => dark.filter(t => t.d === d);
    const stat = () => {
      const f = focus() && byId.get(focus());
      if (f && f.kind === "hall") return `${name(f)} · map of ${plural(L.districts[f.d].notes.length, "note")}`;
      if (f) return `${name(f)} · ${plural(f.n.inlinks || 0, "link")} in · ${f.level === 0 ? "dark" : f.level === 2 ? "busy" : "dim"}${f.n.tasks ? ` · ${plural(f.n.tasks, "open task")}` : ""}`;
      return text.stat({ towers: T.filter(t => t.kind === "tower").length, dark: dark.length, districts: L.districts.length, fresh: L.fresh.length, tallest: tallest ? clip(name(tallest), 22) : "" });
    };
    function paint() {
      const f = focus(); lit.clear(); if (f) { lit.add(f); for (const id of nb.get(f) || []) lit.add(id); }
      for (const p of parts) {
        const c = p.geo.getAttribute("color"); let at = 0;
        p.list.forEach(t => { const tint = look.wall(neon(t), t.level).multiplyScalar(showing(t) ? 1 : 0.16); for (let k = 0; k < 16; k++) c.setXYZ(at++, tint.r, tint.g, tint.b); });
        c.needsUpdate = true;
      }
      T.forEach((t, i) => {
        const stall = t.kind === "stall" || t.kind === "hall", w = stall ? t.w : t.w * 1.04;
        roofs.setMatrixAt(i, m4.makeScale(w, stall ? t.h : 0.12, w).setPosition(t.x, stall ? t.h / 2 : t.h + 0.06, t.z));
        roofs.setColorAt(i, mix(neon(t), theme.bg, showing(t) ? (t.level === 0 ? 0.55 : 0) : 0.85));
      });
      bare.forEach((t, i) => { const c = look.wall(neon(t), t.level).multiplyScalar(showing(t) ? 0.85 : 0.18); for (let k = 0; k < 4; k++) rims.setColorAt(i * 4 + k, c); });
      if (rims.instanceColor) rims.instanceColor.needsUpdate = true;
      roofs.instanceMatrix.needsUpdate = true; roofs.instanceColor.needsUpdate = true;
      const pts = [];
      if (f) {
        const a = byId.get(f);
        for (const id of nb.get(f) || []) {
          const b = byId.get(id), from = [a.x, a.h, a.z], to = [b.x, b.h, b.z], mid = [(a.x + b.x) / 2, Math.max(a.h, b.h) + 3 + Math.hypot(a.x - b.x, a.z - b.z) * 0.25, (a.z + b.z) / 2];
          let prev = from;
          for (let s = 1; s <= 12; s++) { const u = s / 12, q = [0, 1, 2].map(k => (1 - u) * (1 - u) * from[k] + 2 * (1 - u) * u * mid[k] + u * u * to[k]); pts.push(...prev, ...q); prev = q; }
        }
      }
      arcs.geometry.setAttribute("position", new Float32BufferAttribute(pts, 3)); arcs.visible = pts.length > 0;
      const labels = L.districts.map((d, i) => ({ d, i })).filter(x => only == null || only === x.i).map(({ d }) => ({ text: clip(d.name, 28) + (d.moc ? "" : " · no map"), at: d.nameAt, color: mix(theme.palette[d.cluster % theme.palette.length], "#ffffff", 0.45).getStyle(), dy: 12 }));
      if (L.market && only == null) labels.push({ text: `No topic · ${plural(L.market.notes, "note")}`, at: [L.market.x, 0, L.market.z + L.market.deep / 2], dy: 12 });
      if (!f) for (const t of marked.filter(t => only == null || t.d === only)) labels.unshift({ text: clip(name(t), 28), at: [t.x, t.h + crownOf(t) + SPIRE + 0.4, t.z], strong: true, stack: true, color: mix(CRANE, theme.fg, darkTheme ? 0.55 : 0.75).getStyle(), dy: -8, run: () => open(t.n.id), title: `Open ${name(t)}` });
      if (f) { const t = byId.get(f); labels.unshift({ text: clip(name(t), 34), at: [t.x, t.h, t.z], strong: true, dy: -18, run: () => open(f), title: `Open ${name(t)}` }); }
      frame.labels(labels); frame.stat(stat());
      frame.chip(only == null ? null : `District: ${clip(L.districts[only].name, 24)}`, () => { only = null; paint(); invalidate(); });
    }
    function open(id) { selected = id; paint(); invalidate(); onOpen(id); }
    const show = id => { only = null; selected = id; paint(); invalidate(); };
    const goTo = d => { only = d; selected = null; paint(); invalidate(); };
    const worst = L.districts.map((_, i) => [darkIn(i).length, i]).sort((a, b) => b[0] - a[0])[0], stalls = T.filter(t => t.kind === "stall"), staleTall = [...dark].sort((a, b) => b.h - a.h)[0];
    const insights = [];
    if (worst && worst[0]) insights.push({ text: `${L.districts[worst[1]].name} is the darkest district: ${plural(worst[0], "stale note")}. Open the tallest and decide whether it is still true.`, label: "Show district", run: () => goTo(worst[1]) });
    if (staleTall && staleTall.h > 3) insights.push({ text: `${name(staleTall)} stands tall yet has gone dark: other notes lean on it and it has not been edited in ${staleTall.n.age} days.`, label: "Open note", run: () => open(staleTall.n.id) });
    if (tasks.length) insights.push({ text: `${plural(tasks.length, "building")} with a ${look.beacon.name} beacon: an open task. The tallest is the one the most notes wait on.`, label: "Open note", run: () => open([...tasks].sort((a, b) => b.h - a.h)[0].n.id) });
    if (stalls.length) insights.push({ text: `${plural(stalls.length, "note")} stand as stalls on the street, in no topic. Link each to a topic's notes and it gets a building.`, label: "Open note", run: () => open(stalls[0].n.id) });
    if (tallest) insights.unshift({ text: `${name(tallest)} is the tallest building: ${plural(tallest.n.inlinks || 0, "note")} link to it.`, label: "Show tallest", run: () => show(tallest.n.id) });
    if (cranes.length) insights.push({ text: `${plural(cranes.length, "building")} went up this week, each with a crane. The newest is ${name(cranes[0])}: link it to the notes it belongs with.`, label: "Open note", run: () => open(cranes[0].n.id) });
    const noMap = L.districts.filter(d => !d.moc);
    if (noMap.length) insights.push({ text: `${plural(noMap.length, "district")} have no town hall: the topic has no map note. The biggest is ${noMap[0].name}.`, label: "Show district", run: () => goTo(L.districts.indexOf(noMap[0])) });
    frame.explain({ plain: text.plain, about: text.about, legend: text.legend, insights });
    frame.controls({ lines: ["Pick a building to see what it links to"], buttons: [{ label: look.night ? "Day" : "Night", title: look.night ? "Show the city by day" : "Show the city at night", run: () => onAction("look", { night: !look.night }) }] });
    paint();
    const started = performance.now();
    const carAt = (c, t) => [c.pad.x + ((((c.u + c.v * t) % 1) + 1) % 1 - 0.5) * c.pad.w, c.y, c.pad.z + c.z];
    const onRoad = ([x, y, z]) => y < 0.5 && L.pads.some(p => Math.abs(x - p.x) <= p.w / 2 + 1.1 && Math.abs(Math.abs(z - p.z) - (p.deep / 2 + 0.55)) <= 0.55);
    // the lamps shine, and a glow rides each car
    const lampGlow = sparks(lamps.length, i => lamps[i], { size: 3, color: look.lamp, opacity: 0.8 }); add(lampGlow.object);
    const carGlow = sparks(cars.length, (i, t) => carAt(cars[i], t), { size: 3.5, color: look.glow, opacity: 0.9 }); add(carGlow.object);
    const drive = t => {
      carGlow.tick(t);
      cars.forEach((c, i) => { const [x, y, z] = carAt(c, t); carMesh.setMatrixAt(i, m4.makeTranslation(x, y, z)); cabs.setMatrixAt(i, m4.makeTranslation(x, y + 0.17, z)); });
      carMesh.instanceMatrix.needsUpdate = cabs.instanceMatrix.needsUpdate = true; if (carMesh.instanceColor) carMesh.instanceColor.needsUpdate = true;
    };
    drive(0);
    let timer = 0;
    return {
      targets: () => T.filter(t => only == null || t.d === only || t.d < 0).map(t => ({ at: [t.x, t.h / 2, t.z], r: Math.max(t.w * 0.7, Math.min(t.h * 0.3, 1.5)), key: { kind: "note", id: t.n.id, tip: `${name(t)}${t.level === 0 ? " · dark" : ""}${t.n.tasks ? ` · ${plural(t.n.tasks, "open task")}` : ""}` } })),
      click(k) { if (k.kind === "note") open(k.id); },
      hover(k) { const h = k && k.kind === "note" ? k.id : null; if (h !== hovered) { hovered = h; paint(); } },
      update(next) { if ("selected" in next) { selected = next.selected && byId.has(next.selected) ? next.selected : null; paint(); } },
      // beacons blink and cars drive while the view is open; held (or with reduced motion), the city stands still
      frame() { if (held) return; const t = (performance.now() - started) / 1000; beacons.visible = Math.sin(t * 4) > -0.3; drive(t); clearTimeout(timer); timer = setTimeout(invalidate, 33); },
      stat,
      today: () => (worst && worst[0] ? { text: `Darkest district: ${L.districts[worst[1]].name} · ${plural(worst[0], "stale note")}`, label: "Go there", run: () => goTo(worst[1]) } : null),
      api: { surfaces: () => {
        const solids = [pads, street, roads, marks, trunks, pines, rounds, gables, spires, awnings, rims, tanks, parkMesh, cabs, ...land.group.children, roofs, crowns, mastMesh, extras, posts, ...parts.map(p => p.mesh)];
        let inward = 0;
        for (const p of parts) {
          const at = p.geo.getAttribute("position"), n = p.geo.getAttribute("normal");
          for (let v = 0; v < at.count; v += 4) { const t = p.list[Math.floor(v / 16)]; if (((at.getX(v) + at.getX(v + 1)) / 2 - t.x) * n.getX(v) + ((at.getZ(v) + at.getZ(v + 1)) / 2 - t.z) * n.getZ(v) <= 0) inward++; }
        }
        return { spires: spires.count, awnings: awnings.count, kerbs: kerbs.count, kerbTints: new Set(kerbAt.map(k => kerbColour(k[4]).getHexString())).size, cars: cars.length, carsOffRoad: cars.filter(c => !onRoad(carAt(c, 0))).length, bare: [["pavements", pads], ["market", street], ["roads", roads], ["roofs", roofs], ["crowns", crowns], ["halls", gables]].filter(([, o]) => !o.material.userData.surface).map(([n]) => n), windowSheet: { size: parts[0].mesh.material.map.image.width, blocky: parts[0].mesh.material.map.magFilter === NearestFilter }, land: land.counts, market: L.market ? { red: +street.material.color.r.toFixed(3), blue: +street.material.color.b.toFixed(3) } : null, doors: doors.count, doorsInside: doorAt.filter((at, i) => at[2] - doored[i].z <= doored[i].w / 2).length, parapets: rims.count / 4, tanks: tanks.count, parked: parked.length, trunks: trunks.count, roundTrees: rounds.count, trees: pines.count + rounds.count, treesInside: treeAt.filter(([x, z]) => T.some(t => Math.abs(x - t.x) < t.w / 2 && Math.abs(z - t.z) < t.w / 2)).length, gables: gables.count, flat: solids.filter(o => !o.material.isMeshStandardMaterial).map(o => o.material.type), inward, glow: parts[0].mesh.material.emissiveIntensity, feet: feet.count, roads: roads.count, shadows: stage.renderer.shadowMap.enabled, casting: parts.every(p => p.mesh.castShadow), sun: look.stage.sun };
      }, night: () => look.night, back: () => stage.camera.position.distanceTo(stage.centre), sky: () => (glow ? { hour, glow, stars: night && darkTheme } : null), layout: () => L, selected: () => selected, district: () => (only == null ? null : L.districts[only].cluster), hold() { held = true; beacons.visible = true; invalidate(); }, towers: () => T.filter(t => t.kind === "tower").length, stalls: () => stalls.length, dark: () => dark.length, halls: () => halls.length, cranes: () => cranes.length, tallest: () => (tallest ? tallest.n.id : null) },
      dispose() { held = true; clearTimeout(timer); for (const o of [feet, ...parts.map(p => p.mesh)]) for (const sheet of [o.material.map, o.material.emissiveMap, o.material.roughnessMap]) if (sheet) sheet.dispose(); },
    };
  },
};
