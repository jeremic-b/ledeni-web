/* =========================================================
   LEDOMANIJA — hero 3D ice crystal
   Three.js · refractive MeshPhysicalMaterial + RoomEnvironment
   Renders transparent over the CSS glacial gradient.
   Gracefully degrades if WebGL / CDN is unavailable.
   ========================================================= */

const canvas = document.getElementById("ice");
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarse = window.matchMedia("(pointer:coarse)").matches;

if (canvas) {
  try {
    const THREE = await import("three");
    const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js");
    init(THREE, RoomEnvironment);
  } catch (err) {
    console.warn("[Ledomanija] 3D scene unavailable, falling back to CSS.", err);
  }
}

function init(THREE, RoomEnvironment) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, coarse ? 1.6 : 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0, 6.9);

  // environment for realistic refraction / reflections
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  // ---- the crystal ----
  const group = new THREE.Group();
  scene.add(group);

  const iceMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(0xeaf6ff),
    metalness: 0,
    roughness: 0.05,
    transmission: 0.96,
    thickness: 2.4,
    ior: 1.31,
    clearcoat: 1,
    clearcoatRoughness: 0.14,
    envMapIntensity: 2.2,
    emissive: new THREE.Color(0x0b3b5e),
    emissiveIntensity: 0.16,
    attenuationColor: new THREE.Color(0x86d6ff),
    attenuationDistance: 1.6,
    iridescence: 0.5,
    iridescenceIOR: 1.4,
    flatShading: true,
    transparent: true,
  });

  // an actual ice cube — on-brand with "led" + the frozen-brain-cube mark
  const crystal = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.3, 2.3), iceMat);
  crystal.rotation.set(-0.35, 0.62, 0.12);
  group.add(crystal);

  // inner sparkle core
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.55, 0),
    new THREE.MeshStandardMaterial({ color: 0xbfeaff, emissive: 0x2a6f9e, emissiveIntensity: 0.5, roughness: 0.4, metalness: 0.1, transparent: true, opacity: 0.5 })
  );
  group.add(core);

  // ---- floating shards ----
  const shards = new THREE.Group();
  scene.add(shards);
  const shardCount = coarse ? 5 : 9;
  for (let i = 0; i < shardCount; i++) {
    const s = new THREE.Mesh(new THREE.IcosahedronGeometry(0.10 + Math.random() * 0.16, 0), iceMat);
    const a = Math.random() * Math.PI * 2;
    const r = 2.1 + Math.random() * 1.9;
    s.position.set(Math.cos(a) * r, (Math.random() - 0.5) * 3.4, Math.sin(a) * r - 0.6);
    s.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
    s.userData = { sp: 0.2 + Math.random() * 0.5, ph: Math.random() * 6, ax: Math.random() * 0.01, ay: Math.random() * 0.012 };
    shards.add(s);
  }

  // ---- frost particles ----
  const pCount = coarse ? 260 : 620;
  const pGeo = new THREE.BufferGeometry();
  const pos = new Float32Array(pCount * 3);
  const range = 11;
  for (let i = 0; i < pCount; i++) {
    pos[i * 3] = (Math.random() - 0.5) * range;
    pos[i * 3 + 1] = (Math.random() - 0.5) * range;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 7 - 1;
  }
  pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

  const sprite = makeParticleSprite(THREE);
  const pMat = new THREE.PointsMaterial({
    size: 0.07, map: sprite, transparent: true, opacity: 0.7,
    color: 0xbfe6ff, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // ---- lights ----
  scene.add(new THREE.AmbientLight(0x3a5a86, 0.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(5, 8, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0x7dd3fc, 2.4); rim.position.set(-7, -2, 3); scene.add(rim);
  const fillL = new THREE.DirectionalLight(0xcde9ff, 0.9); fillL.position.set(0, -6, 4); scene.add(fillL);

  // ---- layout by aspect ----
  function layout() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const narrow = w < 760;
    group.position.x = narrow ? 0 : 1.7;
    group.position.y = narrow ? 0.35 : 0.5;
    const sc = narrow ? 0.82 : 0.86;
    group.scale.setScalar(sc);
    core.position.copy(crystal.position);
    renderer.render(scene, camera); // keep a frame after resize (matters in reduced-motion)
  }
  layout();
  window.addEventListener("resize", layout);

  // ---- pointer parallax ----
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  if (!coarse) {
    window.addEventListener("mousemove", (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5);
      mouse.ty = (e.clientY / window.innerHeight - 0.5);
    });
  }

  // ---- render loop ----
  const clock = new THREE.Clock();
  let running = true, rafId = null;

  function frame() {
    const t = clock.getElapsedTime();
    const dt = Math.min(clock.getDelta() + 0.0001, 0.05);

    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;

    crystal.rotation.y += 0.0026;
    crystal.rotation.x = -0.32 + Math.sin(t * 0.3) * 0.1;
    core.rotation.y -= 0.004;
    core.rotation.x += 0.003;
    group.position.y += Math.sin(t * 0.8) * 0.0012;

    group.rotation.y = mouse.x * 0.5;
    group.rotation.x = mouse.y * 0.35;

    shards.children.forEach((s) => {
      s.rotation.x += s.userData.ax;
      s.rotation.y += s.userData.ay;
      s.position.y += Math.sin(t * s.userData.sp + s.userData.ph) * 0.0018;
    });
    shards.rotation.y = mouse.x * 0.25;
    shards.rotation.x = mouse.y * 0.2;

    const arr = pGeo.attributes.position.array;
    for (let i = 0; i < pCount; i++) {
      arr[i * 3 + 1] -= dt * (0.12 + (i % 5) * 0.02);
      arr[i * 3] += Math.sin(t * 0.4 + i) * 0.0009;
      if (arr[i * 3 + 1] < -range / 2) arr[i * 3 + 1] = range / 2;
    }
    pGeo.attributes.position.needsUpdate = true;
    particles.rotation.z = t * 0.012;

    renderer.render(scene, camera);
    if (running) rafId = requestAnimationFrame(frame);
  }

  // pause when offscreen to save battery
  const io = new IntersectionObserver((entries) => {
    const visible = entries[0].isIntersecting;
    if (visible && !running && !reduce) { running = true; clock.getDelta(); frame(); }
    else if (!visible) { running = false; if (rafId) cancelAnimationFrame(rafId); }
  }, { threshold: 0.01 });
  io.observe(canvas);

  if (reduce) {
    // static, pleasing frame
    crystal.rotation.set(-0.32, 0.62, 0.12);
    renderer.render(scene, camera);
  } else {
    frame();
  }
}

function makeParticleSprite(THREE) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(191,230,255,0.9)");
  g.addColorStop(1, "rgba(125,211,252,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
