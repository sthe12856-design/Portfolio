/*
 * 3D HERO (Three.js): a few glossy shapes floating around the photo.
 *
 * This is the SOURCE. The browser loads the bundled copy, js/hero3d.bundle.js.
 * Rebuild after editing (see src/README.md).
 *
 * The four ideas to explain in an interview:
 *   1. SCENE + CAMERA + RENDERER: the basic Three.js trio. The scene holds objects,
 *      the camera is the viewpoint, the renderer draws them onto a <canvas> with WebGL.
 *   2. MESH = GEOMETRY (the shape) + MATERIAL (how its surface reacts to light).
 *   3. ANIMATION LOOP: once per screen refresh, nudge positions/rotations and redraw.
 *   4. SAVING WORK: draw only when visible, limit the pixel ratio, free GPU memory on exit.
 *
 * Whether this file is downloaded at all is decided in js/hero3d-loader.js.
 */
// Named imports only, so the bundler can leave out the parts of Three.js we never use.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshStandardMaterial,
  HemisphereLight, DirectionalLight, Color,
  IcosahedronGeometry, TorusGeometry, OctahedronGeometry, SphereGeometry,
} from 'three';

export function startHero3D(stage) {
  // ---- Renderer -----------------------------------------------------------
  // alpha: true keeps the canvas transparent, so the CSS gradient shows through.
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  // A 3x-density screen would mean 9x the pixels to shade; 1.5 still looks sharp.
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  const canvas = renderer.domElement;
  canvas.className = 'hero3d';
  canvas.setAttribute('aria-hidden', 'true'); // decoration only: hide from screen readers
  stage.prepend(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(40, 1, 0.1, 50);
  camera.position.z = 10;

  // ---- Lights: soft light from all round, plus one "sun" for highlights ------
  scene.add(new HemisphereLight(0xffffff, 0x445566, 1.8));
  const sun = new DirectionalLight(0xffffff, 1.6);
  sun.position.set(3, 4, 6);
  scene.add(sun);

  // ---- Shapes --------------------------------------------------------------
  // x/y are fractions of the visible half-width/half-height (-1..1), so the layout
  // adapts to any canvas size. z is depth: negative = further behind the photo.
  const layout = [
    { geo: new IcosahedronGeometry(0.75, 0), x: -0.72, y:  0.55, z: -0.5, colour: 0 },
    { geo: new TorusGeometry(0.6, 0.22, 16, 40), x: 0.74, y: 0.35, z: 0, colour: 1 },
    { geo: new SphereGeometry(0.42, 32, 16), x: -0.66, y: -0.25, z: 0.6, colour: 2 },
    { geo: new OctahedronGeometry(0.6, 0), x:  0.66, y: -0.45, z: -1,  colour: 0 },
    { geo: new SphereGeometry(0.22, 24, 12), x: 0.45, y:  0.8,  z: -1,  colour: 2 },
    { geo: new TorusGeometry(0.34, 0.12, 12, 32), x: -0.42, y: 0.85, z: -1.5, colour: 1 },
  ];
  // Three materials shared by all shapes (fewer materials = less GPU work).
  const materials = [0, 1, 2].map(() => new MeshStandardMaterial({ roughness: 0.25, metalness: 0.35, flatShading: false }));
  materials[0].flatShading = true; // faceted look for the two polyhedra

  const group = new Group();
  scene.add(group);
  const shapes = layout.map((item, i) => {
    const mesh = new Mesh(item.geo, materials[item.colour]);
    group.add(mesh);
    return { mesh, item, phase: i * 1.7, baseY: 0 }; // phase: so they don't bob in unison
  });

  // ---- Theme: colours come from CSS variables, so dark/light mode just works --
  const applyTheme = () => {
    const css = getComputedStyle(document.documentElement);
    materials.forEach((m, i) => m.color = new Color(css.getPropertyValue(`--shape-${i + 1}`).trim()));
    draw();
  };

  // ---- Layout on resize ------------------------------------------------------
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false); // false: CSS controls the on-screen size
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    const halfW = halfH * camera.aspect;
    shapes.forEach(s => {
      s.mesh.position.set(s.item.x * halfW, s.item.y * halfH, s.item.z);
      s.baseY = s.mesh.position.y;
    });
    draw();
  };

  // ---- Mouse: remember where the pointer is (-0.5..0.5); the loop eases to it --
  const pointer = { x: 0, y: 0 };
  const onPointer = (e) => { pointer.x = e.clientX / innerWidth - 0.5; pointer.y = e.clientY / innerHeight - 0.5; };
  window.addEventListener('pointermove', onPointer, { passive: true });

  // ---- Animation loop -----------------------------------------------------------
  function draw() { renderer.render(scene, camera); }

  let time = 0, last = 0;
  function frame(now) {
    // Move by elapsed time, not by frame count, so 60Hz and 144Hz screens look the same.
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += dt;
    shapes.forEach(s => {
      s.mesh.rotation.x += dt * 0.25;
      s.mesh.rotation.y += dt * 0.35;
      s.mesh.position.y = s.baseY + Math.sin(time * 0.8 + s.phase) * 0.18; // gentle bobbing
    });
    // Ease 4% to 5% of the remaining distance each frame: smooth, slightly laggy follow.
    group.rotation.y += (pointer.x * 0.5 - group.rotation.y) * 0.05;
    group.rotation.x += (pointer.y * 0.35 - group.rotation.x) * 0.05;
    draw();
  }

  // ---- Pause when nobody can see it ---------------------------------------------
  let onScreen = false;
  const update = () => {
    const run = onScreen && !document.hidden;
    last = performance.now();
    renderer.setAnimationLoop(run ? frame : null); // null stops the loop completely
  };
  const visibility = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); });
  visibility.observe(canvas);
  document.addEventListener('visibilitychange', update);

  const sizer = new ResizeObserver(resize);
  sizer.observe(canvas);
  const theme = new MutationObserver(applyTheme); // fires when the theme button flips data-theme
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  applyTheme();
  resize();
  requestAnimationFrame(() => canvas.classList.add('is-ready')); // fade in (CSS)

  // ---- Clean up: stop everything and free GPU memory -------------------------------
  return function stop() {
    renderer.setAnimationLoop(null);
    visibility.disconnect(); sizer.disconnect(); theme.disconnect();
    document.removeEventListener('visibilitychange', update);
    window.removeEventListener('pointermove', onPointer);
    layout.forEach(l => l.geo.dispose());
    materials.forEach(m => m.dispose());
    renderer.dispose();
    canvas.remove();
  };
}
