(() => {
  const host = document.getElementById('analytics3d-bg');
  if (!host || !window.THREE) return;
  const THREE = window.THREE;
  const scene = new THREE.Scene();
  const header = document.querySelector('.site-header');
  // The globe is centred in the area below the sticky header, so the gap under the header equals the gap above the bottom edge.
  const viewH = () => Math.max(1, innerHeight - (header ? header.offsetHeight : 0));
  const placeHost = () => { host.style.top = (header ? header.offsetHeight : 0) + 'px'; };
  placeHost();
  const camera = new THREE.PerspectiveCamera(55, innerWidth / viewH(), .1, 100);
  camera.position.z = 7.4;
  const renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true, powerPreference:'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.7));
  renderer.setSize(innerWidth, viewH());
  renderer.domElement.setAttribute('aria-hidden','true');
  renderer.domElement.style.filter='brightness(1.5)';
  host.appendChild(renderer.domElement);
  const root = new THREE.Group(); scene.add(root);
  const globe = new THREE.Group(); root.add(globe);
  const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(2.82, 2), new THREE.MeshBasicMaterial({color:0x3ad8ce, wireframe:true, transparent:true, opacity:.26})); globe.add(wire);
  const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(2.74, 2), new THREE.MeshBasicMaterial({color:0x247db0, wireframe:true, transparent:true, opacity:.09})); globe.add(shell);
  const points=[]; for(let i=0;i<250;i++){const y=1-(i/(249))*2;const radius=Math.sqrt(1-y*y);const a=Math.PI*(3-Math.sqrt(5))*i;points.push(new THREE.Vector3(Math.cos(a)*radius,y,Math.sin(a)*radius).multiplyScalar(2.83));}
  const pgeo=new THREE.BufferGeometry().setFromPoints(points);const pmat=new THREE.PointsMaterial({color:0x8fffea,size:.035,transparent:true,opacity:.75});globe.add(new THREE.Points(pgeo,pmat));
  const orbitMat=new THREE.MeshBasicMaterial({color:0x61aaff,transparent:true,opacity:.24});
  const orbit1=new THREE.Mesh(new THREE.TorusGeometry(3.35,.008,4,180),orbitMat);orbit1.rotation.set(.7,.4,.2);root.add(orbit1);
  const orbit2=new THREE.Mesh(new THREE.TorusGeometry(3.62,.007,4,180),new THREE.MeshBasicMaterial({color:0x65ead3,transparent:true,opacity:.18}));orbit2.rotation.set(1.3,.1,.7);root.add(orbit2);
  const labels=['GA4','GOOGLE TAG MANAGER','META PIXEL','CONVERSION API','GOOGLE ADS','EVENT TRACKING','DATA LAYER','ECOMMERCE','ADD TO CART','PURCHASE','CHECKOUT','SERVER-SIDE GTM','EVENT DEDUPLICATION','LOOKER STUDIO','FUNNEL ANALYSIS','ATTRIBUTION','UTM PARAMETERS','CONSENT MODE','DEBUGVIEW','TAG ASSISTANT','DATA QUALITY','REPORTING','INSIGHTS','TIKTOK PIXEL','EVENT PARAMETERS','CROSS-DOMAIN','MEASUREMENT PLAN','BIGQUERY','CLIENT HANDOVER','CAMPAIGN PERFORMANCE','CONVERSION VALUE','BROWSER EVENTS','SERVER EVENTS','EVENT MATCHING','TRAFFIC SOURCES'];
  const sprites=[];
  // Text labels and compact analytics-style icon badges are all attached to the globe,
  // so they rotate together as the visitor scrolls.
  function makeLabel(text, i){const c=document.createElement('canvas');const ctx=c.getContext('2d');c.width=1024;c.height=180;ctx.font='700 72px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=i%3===0?'#397f78':(i%3===1?'#496985':'#5c777e');ctx.shadowColor='#245b59';ctx.shadowBlur=7;ctx.fillText(text,c.width/2,c.height/2);const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,opacity:.48}));const y=1-2*((i+.5)/labels.length);const r=Math.sqrt(1-y*y);const theta=i*2.39996;sp.position.set(Math.cos(theta)*r*2.98,y*2.98,Math.sin(theta)*r*2.98);sp.scale.set(text.length>17?2.4:1.8,.34,1);globe.add(sp);sprites.push(sp);}
  labels.forEach(makeLabel);
  const badges=[
    {name:'GA4',mark:'▥',color:'#f6a623',x:-3.55,y:1.85,z:.35},
    {name:'GTM',mark:'◆',color:'#62a9ff',x:3.45,y:1.35,z:.65},
    {name:'META',mark:'∞',color:'#4d9cff',x:-3.7,y:-.9,z:.25},
    {name:'ADS',mark:'▲',color:'#48c9a8',x:3.7,y:-.65,z:.35},
    {name:'CAPI',mark:'☁',color:'#49b9ff',x:2.65,y:-2.25,z:.25},
    {name:'LOOKER',mark:'◉',color:'#76b5ff',x:-2.8,y:-2.2,z:.45},
    {name:'EVENTS',mark:'⌘',color:'#5ee5d3',x:.1,y:3.35,z:.2},
    {name:'PIXEL',mark:'◎',color:'#5ca7ff',x:.25,y:-3.45,z:.4},
    {name:'TIKTOK',mark:'♪',color:'#73e8e1',x:4.05,y:.45,z:-.2},
    {name:'DATA',mark:'▤',color:'#5ed8c6',x:-4.0,y:.35,z:-.15}
  ];
  function makeBadge(item){const c=document.createElement('canvas');c.width=512;c.height=220;const ctx=c.getContext('2d');ctx.fillStyle='rgba(4,20,31,.78)';ctx.strokeStyle=item.color;ctx.lineWidth=5;ctx.beginPath();ctx.roundRect(8,8,496,204,42);ctx.fill();ctx.stroke();ctx.fillStyle=item.color;ctx.font='bold 92px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(item.mark,100,110);ctx.fillStyle='#b7d2dc';ctx.font='bold 42px Arial';ctx.textAlign='left';ctx.fillText(item.name,170,112);const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const badge=new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,opacity:.72}));badge.position.set(item.x,item.y,item.z);badge.scale.set(1.15,.5,1);globe.add(badge);sprites.push(badge);}
  badges.forEach(makeBadge);
  // Dashboard graph cards removed; keep the rotating globe, labels, and analytics icon badges.
  const starsN=420, starPos=new Float32Array(starsN*3);for(let i=0;i<starsN;i++){starPos[i*3]=(Math.random()-.5)*18;starPos[i*3+1]=(Math.random()-.5)*11;starPos[i*3+2]=(Math.random()-.5)*7-1;}const starGeo=new THREE.BufferGeometry();starGeo.setAttribute('position',new THREE.BufferAttribute(starPos,3));scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0x8bcfd6,size:.018,transparent:true,opacity:.45})));
  let pointerX=0,pointerY=0,targetX=0,targetY=0,scrollTarget=0,scrollSmooth=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  addEventListener('pointermove',e=>{pointerX=(e.clientX/innerWidth-.5);pointerY=(e.clientY/innerHeight-.5);},{passive:true});
  function readScroll(){const max=Math.max(1,document.documentElement.scrollHeight-innerHeight);scrollTarget=scrollY/max;}
  addEventListener('scroll',readScroll,{passive:true});readScroll();
  function resize(){placeHost();camera.aspect=innerWidth/viewH();camera.position.z=innerWidth<700?10.8:7.4;camera.updateProjectionMatrix();renderer.setSize(innerWidth,viewH());renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.7));}addEventListener('resize',resize);
  let lastTime=0,elapsed=0;function animate(now=0){requestAnimationFrame(animate);const dt=Math.min((now-lastTime)/1000||0,0.05);lastTime=now;elapsed+=dt;
    if(!reduced){const ease=1-Math.pow(.001,dt);targetX+=(pointerY*.20-targetX)*ease;targetY+=(pointerX*.26-targetY)*ease;scrollSmooth+=(scrollTarget-scrollSmooth)*Math.min(1,dt*4.2);
      // Continuous idle rotation remains active even when the page is not scrolling;
      // scrolling adds a separately eased rotation instead of abrupt jumps.
      globe.rotation.x=targetX+scrollSmooth*Math.PI*.42+Math.sin(elapsed*.22)*.025;
      globe.rotation.y=elapsed*.105+scrollSmooth*Math.PI*1.65+targetY;
      root.rotation.z=Math.sin(elapsed*.16)*.035+scrollSmooth*.12;
      orbit1.rotation.z+=dt*.045;orbit2.rotation.x+=dt*.022;
    }
    renderer.render(scene,camera);
  }animate();
})();
