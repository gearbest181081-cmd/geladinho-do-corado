// Fundo 3D: pedras de gelo e frutas soltas, com física de verdade (cannon-es),
// que respondem à inclinação e ao chacoalhar do celular.
import { WebGLRenderer, Scene, PerspectiveCamera, MeshPhysicalMaterial, InstancedMesh, Object3D,
  AmbientLight, DirectionalLight, PMREMGenerator, Color, ACESFilmicToneMapping, Vector3, Box3 } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { World, Body, Box, Sphere, Plane, Vec3, Material, ContactMaterial, SAPBroadphase } from "cannon-es";

(function(){
  const CALM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try { renderer = new WebGLRenderer({ antialias:true, alpha:true, powerPreference:"low-power" }); } catch(e){ return; }
  const cv = renderer.domElement; cv.id = "ice3d"; cv.setAttribute("aria-hidden","true");
  document.body.prepend(cv);
  renderer.setPixelRatio(Math.min(devicePixelRatio||1, 1.5));
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new Scene();
  scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const cam = new PerspectiveCamera(30, 1, 0.1, 100); cam.position.set(0,0,24);
  scene.add(new AmbientLight(0xffffff, 0.6));
  const sun = new DirectionalLight(0xffffff, 2.2); sun.position.set(4,8,10); scene.add(sun);

  // ---- mundo físico ----
  const world = new World({ allowSleep:true });
  world.broadphase = new SAPBroadphase(world);
  world.solver.iterations = 8;
  const matIce = new Material("ice"), matWall = new Material("wall");
  world.addContactMaterial(new ContactMaterial(matIce, matIce, { friction:0.12, restitution:0.18 }));
  world.addContactMaterial(new ContactMaterial(matIce, matWall, { friction:0.25, restitution:0.22 }));

  const box = { w:10, h:18, d:4 };
  let walls = [];
  function sizeBox(){
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w,h,false); cv.style.width = w+"px"; cv.style.height = h+"px";
    cam.aspect = w/h; cam.updateProjectionMatrix();
    const vh = 2*Math.tan(cam.fov*Math.PI/360)*cam.position.z;
    box.h = vh; box.w = vh*cam.aspect; box.d = Math.max(2.5, Math.min(box.w*0.5, 5));
    walls.forEach(b=>world.removeBody(b)); walls = [];
    const add = (pos, axis, ang)=>{ const b = new Body({ mass:0, material:matWall, shape:new Plane() }); b.position.set(...pos); b.quaternion.setFromAxisAngle(new Vec3(...axis), ang); world.addBody(b); walls.push(b); };
    add([0,-box.h/2,0],[1,0,0],-Math.PI/2); add([0,box.h/2,0],[1,0,0],Math.PI/2);
    add([-box.w/2,0,0],[0,1,0],Math.PI/2); add([box.w/2,0,0],[0,1,0],-Math.PI/2);
    add([0,0,-box.d/2],[0,1,0],0); add([0,0,box.d/2],[0,1,0],Math.PI);
  }
  sizeBox();
  const U = box.h / innerHeight; // unidades por pixel
  const mobile = innerWidth < 700;

  // ---- gelo ----
  const NICE = mobile ? 40 : 64;
  const iceGeo = new RoundedBoxGeometry(1,1,1,3,0.14);
  const iceMat = new MeshPhysicalMaterial({ color:new Color("#cdeeff"), roughness:0.06, metalness:0, transmission:0.75, thickness:1.4,
    ior:1.31, clearcoat:1, clearcoatRoughness:0.05, transparent:true, opacity:0.92, envMapIntensity:1.4, attenuationColor:new Color("#7cc4f5"), attenuationDistance:1.2 });
  const ice = new InstancedMesh(iceGeo, iceMat, NICE); scene.add(ice);
  const items = [];
  const rnd = (a,b)=>a+Math.random()*(b-a);
  const startPos = ()=>new Vec3(rnd(-.45,.45)*box.w, rnd(-.1,.5)*box.h, rnd(-.35,.35)*box.d);
  for(let i=0;i<NICE;i++){
    const s = rnd(36,62)*U;
    const b = new Body({ mass:s*s*s, material:matIce, shape:new Box(new Vec3(s/2,s/2,s/2)), linearDamping:0.08, angularDamping:0.12, sleepSpeedLimit:0.15, sleepTimeLimit:0.6 });
    b.position.copy(startPos()); b.quaternion.setFromEuler(rnd(0,6),rnd(0,6),rnd(0,6));
    world.addBody(b); items.push({ kind:"ice", i, s, b });
  }

  // ---- frutas 3D ----
  const GLB = window.GEL_GLB || {};
  const keys = ["maracuja","morango","acai","coco","cupuacu","morango","maracuja","coco"].filter(k=>GLB[k]).slice(0, mobile?6:8);
  const gl = new GLTFLoader(); gl.setMeshoptDecoder(MeshoptDecoder);
  const b64 = d=>{ const bin = atob(d); const u = new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); return u.buffer; };
  const models = {};
  const getModel = k => models[k] || (models[k] = gl.parseAsync(b64(GLB[k]), "").then(g=>{
    const o = g.scene; o.traverse(m=>{ if(m.isMesh) m.geometry.computeVertexNormals(); });
    const bb = new Box3().setFromObject(o), sz = bb.getSize(new Vector3()), c = bb.getCenter(new Vector3());
    const k2 = 1/Math.max(sz.x,sz.y,sz.z); o.scale.setScalar(k2); o.position.copy(c).multiplyScalar(-k2);
    const wrap = new Object3D(); wrap.add(o); return wrap; }));
  keys.forEach(k=>{
    const s = rnd(95,125)*U, r = s*0.47;
    const b = new Body({ mass:s*s*s*0.35, material:matIce, shape:new Sphere(r), linearDamping:0.1, angularDamping:0.2, sleepSpeedLimit:0.15, sleepTimeLimit:0.6 });
    b.position.copy(startPos()); b.position.z = box.d*0.2; b.quaternion.setFromEuler(rnd(0,6),rnd(0,6),rnd(0,6));
    world.addBody(b); const it = { kind:"fruit", s, b, obj:null }; items.push(it);
    getModel(k).then(m=>{ const o = m.clone(); o.scale.setScalar(s); it.obj = o; scene.add(o); wake(); }).catch(()=>{});
  });

  // ---- gravidade e sensores ----
  const G = 30;
  world.gravity.set(0,-G,0);
  let sensors = false;
  const wakeAll = ()=>{ for(const it of items) it.b.wakeUp(); wake(); };
  let gx = 0, gy = -G, gz = 0;
  function setGravity(x,y,z){
    if(Math.abs(x-gx)+Math.abs(y-gy)+Math.abs(z-gz) < 0.8) return;
    gx = x; gy = y; gz = z; world.gravity.set(x,y,z); wakeAll();
  }
  function onOri(e){
    if(e.beta==null) return; sensors = true;
    const b = Math.max(-90,Math.min(90,e.beta))*Math.PI/180, c = Math.max(-90,Math.min(90,e.gamma))*Math.PI/180;
    setGravity(Math.sin(c)*G, -Math.sin(b)*G, -Math.cos(b)*Math.cos(c)*G*0.3);
  }
  let lastKick = 0;
  function kick(x, y, k){
    for(const it of items){ const m = it.b.mass;
      it.b.applyImpulse(new Vec3(x*k*m*rnd(.6,1.2), y*k*m*rnd(.6,1.2), rnd(-.4,.4)*k*m)); }
    wakeAll();
  }
  function onMot(e){
    const a = e.acceleration; if(!a || a.x==null) return;
    const mag = Math.hypot(a.x,a.y,a.z); if(mag < 3) return;
    const now = performance.now(); if(now-lastKick < 120) return; lastKick = now;
    kick(-a.x/mag, -a.y/mag, Math.min(mag, 20)*0.45);
  }
  function listen(){ addEventListener("deviceorientation", onOri, {passive:true}); addEventListener("devicemotion", onMot, {passive:true}); }
  const needsPerm = typeof DeviceOrientationEvent!=="undefined" && typeof DeviceOrientationEvent.requestPermission==="function";
  const touch = matchMedia("(pointer: coarse)").matches;
  if(!CALM){
    if(needsPerm && touch){
      const btn = document.createElement("button"); btn.className = "motion-btn"; btn.type = "button";
      btn.innerHTML = '<span aria-hidden="true">🧊</span> Ativar movimento';
      btn.onclick = async ()=>{ try{ const r = await DeviceOrientationEvent.requestPermission(); if(typeof DeviceMotionEvent!=="undefined" && DeviceMotionEvent.requestPermission) await DeviceMotionEvent.requestPermission().catch(()=>{}); if(r==="granted"){ listen(); btn.remove(); } else btn.textContent = "Movimento bloqueado"; }catch(e){ btn.remove(); } };
      document.body.appendChild(btn);
    } else listen();
    // rolar a página dá um pulinho no gelo (sem exagero)
    let lastY = scrollY, acc = 0, t0 = 0;
    addEventListener("scroll", ()=>{ acc += scrollY-lastY; lastY = scrollY; const now = performance.now();
      if(now-t0 < 180) return; t0 = now; const k = Math.max(-1,Math.min(1,acc/300)); acc = 0;
      if(Math.abs(k) > 0.15) kick(0, k, 4); }, {passive:true});
    // no computador: clicar no fundo chacoalha
    addEventListener("pointerdown", e=>{ if(e.pointerType!=="mouse") return; if(e.target.closest("button,a,input,select,textarea,.card,.sheet")) return; kick(rnd(-.5,.5), 1, 9); });
  }

  // ---- desenho ----
  const o = new Object3D();
  function draw(){
    for(const it of items){
      const p = it.b.position, q = it.b.quaternion;
      if(it.kind==="ice"){ o.position.set(p.x,p.y,p.z); o.quaternion.set(q.x,q.y,q.z,q.w); o.scale.setScalar(it.s); o.updateMatrix(); ice.setMatrixAt(it.i, o.matrix); }
      else if(it.obj){ it.obj.position.set(p.x,p.y,p.z); it.obj.quaternion.set(q.x,q.y,q.z,q.w); }
    }
    ice.instanceMatrix.needsUpdate = true;
    renderer.render(scene, cam);
  }

  // ---- laço: dorme quando tudo para ----
  let running = false, last = 0;
  function loop(t){
    if(document.hidden){ running = false; return; }
    const dt = Math.min(0.05, (t-last)/1000 || 1/60); last = t;
    world.step(1/60, dt, 3); draw();
    const awake = items.some(it=>it.b.sleepState !== Body.SLEEPING);
    if(!awake){ running = false; return; }
    requestAnimationFrame(loop);
  }
  function wake(){ if(CALM){ draw(); return; } if(!running){ running = true; last = performance.now(); requestAnimationFrame(loop); } }
  document.addEventListener("visibilitychange", ()=>{ if(!document.hidden) wake(); });
  let rt; addEventListener("resize", ()=>{ clearTimeout(rt); rt = setTimeout(()=>{ sizeBox(); for(const it of items){ const p = it.b.position;
    p.x = Math.max(-box.w/2+it.s/2, Math.min(box.w/2-it.s/2, p.x)); p.y = Math.max(-box.h/2+it.s/2, Math.min(box.h/2-it.s/2, p.y)); } wakeAll(); }, 150); });
  if(CALM){ for(let i=0;i<600;i++) world.step(1/60); draw(); } else wake();

  // ================= Frutas 3D no topo (parallax) =================
  (function hero(){
    const top = document.querySelector(".top"), para = document.getElementById("para");
    if(!top || !Object.keys(GLB).length) return;
    let hr; try { hr = new WebGLRenderer({ antialias:true, alpha:true, powerPreference:"low-power" }); } catch(e){ return; }
    const hc = hr.domElement; hc.className = "hero3d"; hc.setAttribute("aria-hidden","true");
    hr.setPixelRatio(Math.min(devicePixelRatio||1, 1.75)); hr.toneMapping = ACESFilmicToneMapping; hr.toneMappingExposure = 1.05;
    top.insertBefore(hc, para.nextSibling);
    const hs = new Scene(); hs.environment = new PMREMGenerator(hr).fromScene(new RoomEnvironment(), 0.04).texture;
    hs.add(new AmbientLight(0xffffff, 0.7)); const l = new DirectionalLight(0xffffff, 2.4); l.position.set(-3,6,8); hs.add(l);
    const hcam = new PerspectiveCamera(30, 1, 0.1, 100); hcam.position.set(0,0,20);
    // [fruta, x (0-1), y (0-1), tamanho px, camada 1=longe 3=perto]
    const spots = [["maracuja",.04,.16,104,3],["morango",.93,.10,84,3],["acai",.88,.56,100,2],["coco",.05,.60,96,2],
                   ["cupuacu",.20,.40,52,1],["morango",.74,.30,44,1],["maracuja",.60,.80,48,1]].filter(s=>GLB[s[0]]);
    const objs = [];
    let W = 1, H = 1, unit = 1;
    function hsize(){ W = top.clientWidth; H = top.clientHeight; hr.setSize(W,H,false); hc.style.width = W+"px"; hc.style.height = H+"px";
      hcam.aspect = W/H; hcam.updateProjectionMatrix(); unit = 2*Math.tan(hcam.fov*Math.PI/360)*hcam.position.z / H; }
    hsize();
    spots.forEach(([k,x,y,px,layer],i)=>{
      getModel(k).then(m=>{ const o = m.clone(); hs.add(o);
        objs.push({ o, x, y, px, layer, ph:i*1.7, sp:(0.25+Math.random()*0.35)*(i%2?1:-1), ax:new Vector3(Math.random()-.5,1,Math.random()-.5).normalize() });
        top.querySelectorAll(".para .fruit").forEach(e=>e.remove()); kickHero(); }).catch(()=>{});
    });
    let sy = 0, px = 0, py = 0, visible = true, hrun = false;
    addEventListener("scroll", ()=>{ sy = Math.min(scrollY, 800); kickHero(); }, {passive:true});
    addEventListener("pointermove", e=>{ if(e.pointerType!=="mouse") return; px = e.clientX/innerWidth-.5; py = e.clientY/innerHeight-.5; }, {passive:true});
    addEventListener("deviceorientation", e=>{ if(e.gamma==null) return; px = Math.max(-.5,Math.min(.5,e.gamma/50)); py = Math.max(-.5,Math.min(.5,(e.beta-45)/80)); }, {passive:true});
    if("IntersectionObserver" in window) new IntersectionObserver(es=>{ visible = es[0].isIntersecting; kickHero(); }).observe(top);
    new ResizeObserver(()=>{ hsize(); kickHero(); }).observe(top);
    const tmpV = new Vector3();
    function frame(t){
      if(!visible || document.hidden){ hrun = false; return; }
      const time = t/1000;
      for(const b of objs){
        const s = b.px*unit*(b.layer===1?0.9:1);
        const bob = CALM ? 0 : Math.sin(time*0.9 + b.ph)*10;
        const xPx = b.x*W + px*b.layer*14, yPx = b.y*H + sy*(0.15 + b.layer*0.22) + bob + py*b.layer*10;
        b.o.position.set((xPx - W/2)*unit, -(yPx - H/2)*unit, (b.layer-2)*1.5);
        b.o.scale.setScalar(s);
        if(!CALM){ b.o.rotation.x = Math.sin(time*0.5+b.ph)*0.5 + py*0.6; b.o.rotation.y = time*b.sp + b.ph + px*0.8; b.o.rotation.z = Math.sin(time*0.4+b.ph)*0.25; }
        else { b.o.rotation.set(0.4, b.ph, 0); }
      }
      hr.render(hs, hcam);
      if(CALM){ hrun = false; return; }
      requestAnimationFrame(frame);
    }
    function kickHero(){ if(!hrun){ hrun = true; requestAnimationFrame(frame); } }
    document.addEventListener("visibilitychange", kickHero);
  })();
})();
