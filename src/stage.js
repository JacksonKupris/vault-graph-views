// The one stage every scene and the benchmark draw on: renderer, camera, lights, sizing and teardown.
// A scene adds its meshes to stage.scene and never makes its own renderer.
//   fog    [near, far] in stage units, or false
//   light  "fixed" (a sun over the scene) or "camera" (over the viewer's left shoulder however the model is turned,
//          as a model held in the hand is lit)
//   glow   { strength, radius, threshold } turns on the cinematic look: a bloom, so bright parts shine, with smoothed edges
//          and colours drawn as themselves (only what is brighter than the screen can show is eased down)
import { WebGLRenderer, Scene, PerspectiveCamera, AmbientLight, DirectionalLight, Color, Fog, Box3, Matrix4, Vector3, Mesh, SphereGeometry, MeshBasicMaterial, BackSide, Float32BufferAttribute, Points, BufferGeometry, PointsMaterial, CustomToneMapping, ShaderChunk, WebGLRenderTarget, HalfFloatType, Vector2 } from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

const WIDE = 50, LONG = 14;   // the camera's angle of view, in degrees
// A topic's colour says which topic it is, so tone mapping leaves everything up to 0.76 exactly as it was lit and eases only
// the brighter rest towards white (the shoulder of three's neutral curve, without the part that darkens every colour).
ShaderChunk.tonemapping_pars_fragment = ShaderChunk.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",
  `vec3 CustomToneMapping( vec3 color ) {
    color *= toneMappingExposure;
    float peak = max( color.r, max( color.g, color.b ) );
    if ( peak < 0.05 ) return color * ( 0.35 + 13.0 * peak );   // night skies and shadows stay deep, as the views were drawn
    if ( peak < 0.76 ) return color;
    float shown = 1.0 - 0.0576 / ( peak - 0.52 );
    color *= shown / peak;
    return mix( color, vec3( shown ), 1.0 - 1.0 / ( 0.15 * max( peak - 1.0, 0.0 ) + 1.0 ) );
  }`);
export function makeStage(el, t, { fog = [40, 120], light = "fixed", ambient = 0.6, glow = null, whole = false } = {}) {
  const renderer = new WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, 2));
  renderer.setClearColor(new Color(t.bg));
  el.appendChild(renderer.domElement);
  if (glow) renderer.toneMapping = CustomToneMapping;
  const scene = new Scene();
  if (fog) scene.fog = new Fog(new Color(t.bg), fog[0], fog[1]);
  const camera = new PerspectiveCamera(WIDE, 1, 0.1, 400);
  scene.add(new AmbientLight(0xffffff, ambient));
  const sun = new DirectionalLight(0xffffff, 2.2);
  if (light === "camera") { sun.position.set(-0.5, 0.9, 0.45); camera.add(sun); camera.add(sun.target); sun.target.position.set(0, 0, -1); scene.add(camera); }
  else { sun.position.set(20, 30, 25); scene.add(sun); }
  function resize() {
    const w = el.clientWidth || 300, h = el.clientHeight || 300;
    renderer.setSize(w, h);
    if (composer) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); }
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  // the cinematic pass chain: the scene, a bloom of its brightest parts, then tone mapping to the screen
  let composer = null;
  if (glow) {
    // the renderer's own antialias does not reach an off-screen target, so the passes draw into one that smooths for itself
    composer = new EffectComposer(renderer, new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 }));
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new Vector2(256, 256), glow.strength ?? 0.8, glow.radius ?? 0.6, glow.threshold ?? 0.55));
    composer.addPass(new OutputPass());
  }
  resize();
  // Where the scene really is: its centre and a radius that holds the bulk of what is drawn, so a layout of any scale (a few
  // units or a few thousand) is framed the same way. The centre is the middle of each axis's 2nd to 98th percentile range and the radius reaches the 98th
  // percentile of their distance from it, so a few far outliers (one stray note) do not shrink the rest to a speck.
  // fit(homeDist) is called when the scene is built or changes; orbit() then looks at the centre and stands back in
  // proportion to the radius. changed() says whether what the scene holds is not what fit() last measured.
  let reach = null; const centre = new Vector3(), tmp = new Vector3(), box = new Box3(), at = new Vector3(), mat = new Matrix4(), corner = new Vector3(); let fitK = 1, seen = "";
  // a backdrop (the sky, the ground under a city: userData.backdrop) is not what the scene holds: it is never framed or measured
  const holds = () => { let n = 0; scene.traverse(o => { if ((o.isMesh || o.isLine || o.isPoints) && !o.userData.backdrop) n += 1 + (o.isInstancedMesh ? o.count : 0) + (o.geometry && o.geometry.attributes.position ? o.geometry.attributes.position.count : 0); }); return n; };
  // whole: a scene where nothing is a stray (every Subway line is read) is framed to hold all of it
  const low = whole ? 0 : 0.02, high = whole ? 1 : 0.98;
  const mid = v => { v.sort((p, q) => p - q); const n = v.length; return (v[Math.floor(n * low)] + v[Math.min(n - 1, Math.floor(n * high))]) / 2; };
  // a point for each instance and the eight corners of each other mesh, line or cloud: what fit() and extent() measure
  function drawn() {
    scene.updateMatrixWorld(true);   // a scaled or turned parent (the Cas9 model) must be in place before it is measured
    const pts = [];
    scene.traverse(o => {
      if (!(o.isMesh || o.isLine || o.isPoints) || o.userData.backdrop) return;
      if (o.isInstancedMesh) for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, mat); pts.push(at.setFromMatrixPosition(mat).applyMatrix4(o.matrixWorld).clone()); }
      else { box.makeEmpty().expandByObject(o); if (!box.isEmpty()) for (let k = 0; k < 8; k++) pts.push(corner.set(k & 1 ? box.max.x : box.min.x, k & 2 ? box.max.y : box.min.y, k & 4 ? box.max.z : box.min.z).clone()); }
    });
    return pts.filter(p => Number.isFinite(p.x + p.y + p.z));
  }
  // wanted(aspect): a scene that knows how far back the opening view stands to fill a pane of that shape (the Heat clock's
  // flat dials); without it, the distance comes from a ball around what is drawn
  function fit(homeDist, wanted) {
    const good = drawn();
    seen = holds();
    reach = wanted ? aspect => wanted(aspect) / homeDist : null;
    if (!good.length) { centre.set(0, 0, 0); fitK = 1; return; }
    centre.set(mid(good.map(p => p.x)), mid(good.map(p => p.y)), mid(good.map(p => p.z)));
    const d = good.map(p => p.distanceTo(centre)).sort((p, q) => p - q), r = d[Math.min(d.length - 1, Math.floor(d.length * high))] * (whole ? 1.18 : 1.05);
    if (!(r > 0)) { fitK = 1; return; }
    fitK = Math.max(0.3, Math.min(30, (2.4 * r) / homeDist));   // 2.4 radii back fits a sphere in a 50 degree view
  }
  let dome = null;
  return {
    renderer, scene, camera, resize, canvas: renderer.domElement, fit, changed: () => holds() !== seen, centre,
    // where the bulk of what is drawn sits on the canvas as the camera stands: { left, top, right, bottom, width, height }
    // in CSS pixels, cut to the canvas, strays left out as in fit(). null when nothing is in front of the camera.
    extent() {
      camera.updateMatrixWorld();
      const w = renderer.domElement.clientWidth, h = renderer.domElement.clientHeight, xs = [], ys = [];
      for (const p of drawn()) { p.applyMatrix4(camera.matrixWorldInverse); if (-p.z <= camera.near) continue; p.applyMatrix4(camera.projectionMatrix); xs.push(((p.x + 1) / 2) * w); ys.push(((1 - p.y) / 2) * h); }
      if (!xs.length) return null;
      const range = (v, end) => { v.sort((a, b) => a - b); return [v[Math.floor(v.length * low)], v[Math.min(v.length - 1, Math.floor(v.length * high))]].map(n => Math.max(0, Math.min(end, n))); };
      const [left, right] = range(xs, w), [top, bottom] = range(ys, h);
      return { left, top, right, bottom, width: w, height: h };
    },
    // on a page taller than it is wide (a phone) the camera stands further back, so a scene fits the width too;
    // the fog stands back with it, or the scene would fade into it
    // long: seen from far off through a narrow lens (the same size on screen, next to no perspective)
    orbit(yaw, pitch, far, pan, long = false) {
      const back = (reach && reach(camera.aspect)) || fitK / Math.min(1, camera.aspect * 1.15), dist = far * back;
      const fov = long ? LONG : WIDE, away = dist * (Math.tan((WIDE * Math.PI) / 360) / Math.tan((fov * Math.PI) / 360)), extra = away - dist;
      const end = Math.max(400, away * 3);
      if (camera.fov !== fov || camera.far !== end) { camera.fov = fov; camera.far = end; camera.updateProjectionMatrix(); }
      const at = pan ? (tmp.set(centre.x + pan.x * dist, centre.y, centre.z + pan.z * dist), tmp) : centre;   // a flat scene slid across the ground
      if (fog) { scene.fog.near = fog[0] * back + extra; scene.fog.far = fog[1] * back + extra; }
      camera.position.set(at.x + Math.sin(yaw) * Math.cos(pitch) * away, at.y + Math.sin(pitch) * away, at.z + Math.cos(yaw) * Math.cos(pitch) * away);
      camera.lookAt(at);
      if (dome) dome.position.copy(camera.position);
      camera.updateMatrixWorld();   // so a pick or a label placed before the next frame uses this view
    },
    // a sky around the viewer: `haze` at the horizon and below (the fog takes it, so the ground fades into the sky), rising to
    // `top` overhead; stars, when asked for, are that many points in the upper sky. It travels with the camera.
    sky({ top, haze, stars = 0, starColor = "#ffffff" }) {
      if (dome) { scene.remove(dome); dome.traverse(o => { if (o.geometry) { o.geometry.dispose(); o.material.dispose(); } }); }
      const R = 300, geo = new SphereGeometry(R, 24, 16), p = geo.getAttribute("position"), col = [], a = new Color(haze), b = new Color(top), c = new Color();
      for (let i = 0; i < p.count; i++) { const u = Math.max(0, Math.min(1, p.getY(i) / R / 0.5)); c.copy(a).lerp(b, u * u * (3 - 2 * u)); col.push(c.r, c.g, c.b); }
      geo.setAttribute("color", new Float32BufferAttribute(col, 3));
      dome = new Mesh(geo, new MeshBasicMaterial({ vertexColors: true, side: BackSide, fog: false, depthTest: false, depthWrite: false }));
      dome.renderOrder = -10; dome.frustumCulled = false; dome.userData.backdrop = true;
      if (stars > 0) {
        const pts = [];
        for (let i = 0; i < stars; i++) { const yaw = ((i * 2654435761) % 6283) / 1000, up = 0.12 + (((i * 40503) % 1000) / 1000) * 0.85, flat = Math.sqrt(1 - up * up); pts.push(Math.cos(yaw) * flat * R * 0.98, up * R * 0.98, Math.sin(yaw) * flat * R * 0.98); }
        const s = new Points(new BufferGeometry().setAttribute("position", new Float32BufferAttribute(pts, 3)), new PointsMaterial({ color: starColor, size: 1.6, sizeAttenuation: false, fog: false, depthTest: false, depthWrite: false, transparent: true, opacity: 0.8 }));
        s.renderOrder = -9; s.frustumCulled = false; s.userData.backdrop = true; dome.add(s);
      }
      scene.add(dome); dome.position.copy(camera.position);
      renderer.setClearColor(a); if (fog) scene.fog.color.copy(a);
    },
    render() { if (composer) composer.render(); else renderer.render(scene, camera); },
    // one frame, counted: draw calls and triangles of every pass, and the time until the drawing has finished
    cost() {
      const info = renderer.info; info.autoReset = false; info.reset();
      const t = performance.now(); this.render(); renderer.getContext().finish();
      const out = { calls: info.render.calls, triangles: info.render.triangles, ms: performance.now() - t };
      info.autoReset = true; return out;
    },
    // the picture as a PNG data URL: drawn and read in one step, since WebGL clears its buffer after a frame is shown
    snapshot() { this.render(); return renderer.domElement.toDataURL("image/png"); },
    dispose() {
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); if (o.isInstancedMesh) o.dispose(); });
      if (composer) composer.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
