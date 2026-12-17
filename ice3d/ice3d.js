// Frutas 3D (modelos do Tripo) flutuando no topo, com parallax.
import { WebGLRenderer, Scene, PerspectiveCamera, Object3D, AmbientLight, DirectionalLight, PMREMGenerator,
  ACESFilmicToneMapping, Vector3, Box3 } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

(function(){
  const CALM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const GLB = window.GEL_GLB || {};
  const gl = new GLTFLoader(); gl.setMeshoptDecoder(MeshoptDecoder);
  const b64 = d=>{ const bin = atob(d); const u = new Uint8Array(bin.length); for(let i=0;i<bin.length;i++) u[i]=bin.charCodeAt(i); return u.buffer; };
  const models = {};
  const getModel = k => models[k] || (models[k] = gl.parseAsync(b64(GLB[k]), "").then(g=>{
    const o = g.scene; o.traverse(m=>{ if(m.isMesh) m.geometry.computeVertexNormals(); });
    const bb = new Box3().setFromObject(o), sz = bb.getSize(new Vector3()), c = bb.getCenter(new Vector3());
    const k2 = 1/Math.max(sz.x,sz.y,sz.z); o.scale.setScalar(k2); o.position.copy(c).multiplyScalar(-k2);
    const wrap = new Object3D(); wrap.add(o); return wrap; }));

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
