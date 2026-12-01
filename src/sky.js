// Who holds whom in the Cosmos. Every body offers the notes it would hold at a distance (a black hole 0, a planet's or a
// pair's notes 1, a star's rings 1 to 3) and each note goes to the nearest offer; at equal distance to the more specific
// body (RANK), then by target and id, so the order bodies were placed in never matters.
//   bodies[]  { id, type: star | planet | binary | blackhole | repulsor, target, matches? }
//             a star's target is a note id, a binary's two of them, a planet's a search; a black hole's filter is the
//             host's rule, so the host lists the note ids that match it
import { special } from "./notes.js";

const RANK = { blackhole: 0, binary: 1, planet: 2, star: 3 };
export const RINGS = 3;

// "tag:x" (and x/…), "folder:x", "topic:x", "map:x", or words found in a name or tag
export function matcher(data, query) {
  const q = String(query || "").trim();
  if (!q) return () => false;
  const m = q.match(/^(\w+):\s*(.+)$/), v = (m ? m[2] : q).toLowerCase(), kind = m && m[1];
  if (kind === "tag") return n => (n.tags || []).some(t => t === v || t.startsWith(v + "/"));
  if (kind === "folder") return n => (n.folder || "").toLowerCase().startsWith(v);
  if (kind === "topic" || kind === "cluster") {
    const ids = new Set((data.clusters || []).filter(c => `${c.name} ${c.label}`.toLowerCase().includes(v)).map(c => c.id));
    return n => String(n.cluster) === v || ids.has(n.cluster);
  }
  if (kind === "map" || kind === "moc") {
    const map = data.nodes.find(n => n.moc && n.name.toLowerCase().includes(v));
    const listed = new Set(map ? data.links.filter(l => l.kind === "moc" && l.source === map.id).map(l => l.target) : []);
    return n => listed.has(n.id);
  }
  return n => n.name.toLowerCase().includes(v) || (n.tags || []).some(t => t.includes(v));
}

// note id -> { body, d, ring?, retro?, between?, anchor?, falling? }
export function holds(data, bodies, { kept = [] } = {}) {
  const notes = data.nodes.filter(n => !special(n) || n.moc), free = new Set(kept);
  const next = new Map(), written = new Set();   // linked either way, and what a map lists; "a>b" for each written direction
  const join = (a, b) => (next.get(a) || next.set(a, new Set()).get(a)).add(b);
  for (const l of data.links) {
    if (l.kind === "link") { join(l.source, l.target); join(l.target, l.source); } else if (l.kind === "moc") join(l.source, l.target); else continue;
    written.add(`${l.source}>${l.target}`);
  }
  const near = id => next.get(id) || new Set();
  const anchors = new Set(bodies.flatMap(b => (b.type === "star" || b.type === "binary" ? [].concat(b.target || []) : [])));
  const best = new Map(), key = b => [].concat(b.target || "").join("|");
  const claim = (id, body, d, info) => {
    if (anchors.has(id)) return;
    const was = best.get(id);
    if (!was || (d - was.d || RANK[body.type] - RANK[was.type] || key(body).localeCompare(was.key) || String(body.id).localeCompare(String(was.body))) < 0)
      best.set(id, { body: body.id, d, type: body.type, key: key(body), ...info });
  };
  for (const b of bodies) {
    if (b.type === "star" && b.target) {
      const dist = new Map([[b.target, 0]]), queue = [b.target];
      for (let i = 0; i < queue.length; i++) {
        const v = queue[i], d = dist.get(v);
        if (d < RINGS) for (const m of near(v)) if (!dist.has(m)) { dist.set(m, d + 1); queue.push(m); }
      }
      // one link out and not linked from the star: it runs backwards
      for (const n of notes) { const d = dist.get(n.id); if (d) claim(n.id, b, d, { ring: d, retro: d === 1 && !written.has(`${b.target}>${n.id}`) }); }
    } else if (b.type === "planet") {
      for (const n of notes.filter(matcher(data, b.target))) claim(n.id, b, 1, {});
    } else if (b.type === "binary" && Array.isArray(b.target)) {
      const [one, two] = b.target.map(near);
      for (const n of notes) { const a = one.has(n.id), c = two.has(n.id); if (a || c) claim(n.id, b, 1, a && c ? { between: true } : { between: false, anchor: a ? 0 : 1 }); }
    } else if (b.type === "blackhole") {
      const match = new Set(b.matches || []);
      for (const n of notes) if (!n.moc && match.has(n.id) && !free.has(n.id)) claim(n.id, b, 0, { falling: true });
    }
  }
  for (const h of best.values()) { delete h.type; delete h.key; }
  return best;
}
