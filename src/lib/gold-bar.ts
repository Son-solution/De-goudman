import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { LOGO_PATH, LOGO_W } from "@/components/logo-path";
import { getPaused } from "./motion";

/** Studiolicht: zachte lichtbakken tegen een donkere ruimte, zodat het metaal echte reflecties krijgt. */
function studio(renderer: THREE.WebGLRenderer) {
  const s = new THREE.Scene();
  s.background = new THREE.Color(0x0b0805);
  const box = (x: number, y: number, z: number, w: number, h: number, i: number, c = 0xfff1d6) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  box(0, 7, 1.5, 8, 1.8, 12);
  box(-1.5, 6.5, -2, 0.35, 9, 10);
  box(-7, 2.5, 3, 1.6, 7, 6);
  box(7, 1.5, 2, 1, 8, 7, 0xffe0ad);
  box(2.5, 1, 8, 5, 0.7, 3);
  box(0, 5.5, -7, 13, 5, 1.2, 0xffdc9c);
  box(-3, 3.2, -8, 1.6, 6, 5, 0xfff0cf);
  box(3.6, 3.2, -8, 0.7, 6, 4, 0xfff0cf);
  box(-2.5, -0.9, 8, 10, 0.45, 3.2, 0xffd9a0);
  box(5, -2, 7, 1.2, 5, 0.6, 0xffc06a);
  box(-5.5, 0, 7, 1.1, 8, 2.6);
  box(0, -5, 0, 14, 14, 0.12, 0x6a4515);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(s, 0.025).texture;
  pmrem.dispose();
  s.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); o.material.dispose(); } });
  return env;
}

function engraving() {
  const c = document.createElement("canvas");
  c.width = 1024; c.height = 470;
  const g = c.getContext("2d")!;
  g.fillStyle = "#808080"; g.fillRect(0, 0, c.width, c.height);
  const k = 600 / LOGO_W;
  g.filter = "blur(1.1px)";
  g.save();
  g.translate((c.width - LOGO_W * k) / 2, 52);
  g.scale(k, k);
  g.fillStyle = "#ffffff"; g.fill(new Path2D(LOGO_PATH), "evenodd");
  g.restore();
  // ingeslagen gehalte en gewicht, verdiept in het metaal
  g.fillStyle = "#3c3c3c"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "600 40px Georgia, 'Times New Roman', serif";
  g.fillText("FINE GOLD  999,9", c.width / 2, 330);
  g.font = "600 32px Georgia, 'Times New Roman', serif";
  g.fillText("1000 g", c.width / 2, 390);
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 8;
  return t;
}

export function mountGoldBar(host: HTMLElement, onReady: () => void) {
  let renderer: THREE.WebGLRenderer;
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" }); } catch { return () => {}; }
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const env = studio(renderer);
  scene.environment = env;
  const camera = new THREE.PerspectiveCamera(27, 1.25, 0.1, 50);
  camera.position.set(0, 3.7, 7.6);
  camera.lookAt(0, -0.05, 0);

  // Gegoten baar: onderkant breder dan bovenkant, met afgeronde randen.
  const L = 3.9, H = 0.92, W = 1.95;
  const geo = new RoundedBoxGeometry(L, H, W, 6, 0.11);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) / H + 0.5;
    p.setX(i, p.getX(i) * (1 - 0.1 * t));
    p.setZ(i, p.getZ(i) * (1 - 0.2 * t));
  }
  geo.computeVertexNormals();
  // Kleur van echt goud (lineair ongeveer 1.0 / 0.77 / 0.34), volledig metaal
  const gold = { color: 0xf5c15c, metalness: 1, envMapIntensity: 1.3 };
  const body = new THREE.MeshPhysicalMaterial({ ...gold, roughness: 0.17, clearcoat: 0.15, clearcoatRoughness: 0.35 });
  const bump = engraving();
  const face = new THREE.MeshPhysicalMaterial({ ...gold, roughness: 0.26, bumpMap: bump, bumpScale: 7 });
  // Fijne gietstructuur: lichte variatie in ruwheid, zodat het metaal niet als plastic oogt.
  const rc = document.createElement("canvas");
  rc.width = rc.height = 256;
  const rg = rc.getContext("2d")!;
  const img = rg.createImageData(256, 256);
  for (let i = 0; i < img.data.length; i += 4) { const v = 120 + Math.random() * 60; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 255; }
  rg.putImageData(img, 0, 0);
  const rough = new THREE.CanvasTexture(rc);
  rough.wrapS = rough.wrapT = THREE.RepeatWrapping;
  rough.repeat.set(3, 3);
  body.roughnessMap = rough;
  // Zachte contactschaduw onder de baar
  const sc = document.createElement("canvas");
  sc.width = sc.height = 256;
  const sg = sc.getContext("2d")!;
  const grad = sg.createRadialGradient(128, 128, 10, 128, 128, 128);
  grad.addColorStop(0, "rgba(0,0,0,0.75)"); grad.addColorStop(0.55, "rgba(0,0,0,0.3)"); grad.addColorStop(1, "rgba(0,0,0,0)");
  sg.fillStyle = grad; sg.fillRect(0, 0, 256, 256);
  const shadowTex = new THREE.CanvasTexture(sc);
  const shadowGeo = new THREE.PlaneGeometry(L * 1.5, W * 1.9);
  const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
  const shadow = new THREE.Mesh(shadowGeo, shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -H / 2 - 0.32;
  scene.add(shadow);
  const bar = new THREE.Group();
  bar.add(new THREE.Mesh(geo, body));
  const topGeo = new THREE.PlaneGeometry(L * 0.9 - 0.24, W * 0.8 - 0.24);
  const top = new THREE.Mesh(topGeo, face);
  top.rotation.x = -Math.PI / 2;
  top.position.y = H / 2 + 0.002;
  bar.add(top);
  scene.add(bar);

  const size = () => { const r = host.getBoundingClientRect(); renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); };
  size();
  const ro = new ResizeObserver(() => { size(); draw(); });
  ro.observe(host);

  let time = 0, last = 0, raf = 0, seen = true, mx = 0, my = 0, tx = 0, ty = 0;
  const draw = () => {
    // Rustig heen en weer kantelen, zodat de inscriptie altijd leesbaar terugkomt.
    bar.rotation.y = -0.42 + Math.sin(time * 0.24) * 0.55 + mx * 0.3;
    bar.rotation.x = 0.06 + Math.sin(time * 0.37) * 0.035 + my * 0.14;
    bar.position.y = Math.sin(time * 0.6) * 0.04;
    shadow.scale.setScalar(1 - bar.position.y * 0.8);
    shadowMat.opacity = 0.85 - bar.position.y * 2;
    shadow.rotation.z = -bar.rotation.y;
    // het studiolicht schuift langzaam, zodat reflecties over het metaal glijden
    scene.environmentRotation.y = time * 0.08;
    renderer.render(scene, camera);
  };
  const loop = (now: number) => {
    raf = 0;
    if (!seen || document.hidden) return;
    if (!getPaused()) time += Math.min((now - last) / 1000, 0.05);
    last = now;
    mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
    draw();
    raf = requestAnimationFrame(loop);
  };
  const go = () => { if (!raf && seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); } };
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); });
  io.observe(host);
  const move = (e: PointerEvent) => { const r = host.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - 0.5; ty = (e.clientY - r.top) / r.height - 0.5; };
  const leave = () => { tx = ty = 0; };
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  document.addEventListener("visibilitychange", go);
  draw();
  onReady();
  go();

  return () => {
    cancelAnimationFrame(raf);
    ro.disconnect(); io.disconnect();
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", leave);
    document.removeEventListener("visibilitychange", go);
    geo.dispose(); topGeo.dispose(); body.dispose(); face.dispose(); bump.dispose(); env.dispose(); rough.dispose(); shadowGeo.dispose(); shadowMat.dispose(); shadowTex.dispose();
    renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
  };
}
