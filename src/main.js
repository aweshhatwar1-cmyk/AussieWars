import * as THREE from 'three';

const canvas = document.getElementById('world');
const loading = document.getElementById('loading');
const errorBox = document.getElementById('error');

try {
  // GAME SETUP
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x9bb8c5);
  scene.fog = new THREE.Fog(0x9bb8c5, 450, 1700);

  const camera = new THREE.PerspectiveCamera(
    65, innerWidth / innerHeight, 0.1, 2500
  );

  const renderer = new THREE.WebGLRenderer({
    canvas, antialias: true, powerPreference: 'high-performance'
  });

  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  scene.add(new THREE.HemisphereLight(0xc9e2f0, 0x4a4936, 2));

  const sun = new THREE.DirectionalLight(0xffe2bd, 3);
  sun.position.set(-300, 500, 250);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);

  // MAHARASHTRA-INSPIRED TERRAIN
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(2200, 2200),
    new THREE.MeshStandardMaterial({
      color: 0x777d5b, roughness: 1
    })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -3;
  ground.receiveShadow = true;
  scene.add(ground);

  // Fictionalized Maharashtra outline.
  const outline = new THREE.Shape();
  outline.moveTo(-650, 500);
  outline.lineTo(-350, 620);
  outline.lineTo(-50, 590);
  outline.lineTo(180, 500);
  outline.lineTo(480, 430);
  outline.lineTo(590, 190);
  outline.lineTo(530, -100);
  outline.lineTo(400, -300);
  outline.lineTo(230, -570);
  outline.lineTo(-100, -620);
  outline.lineTo(-340, -490);
  outline.lineTo(-510, -300);
  outline.lineTo(-610, -80);
  outline.lineTo(-700, 190);
  outline.closePath();

  const region = new THREE.Mesh(
    new THREE.ShapeGeometry(outline),
    new THREE.MeshStandardMaterial({
      color: 0x87916b,
      side: THREE.DoubleSide,
      roughness: 1
    })
  );
  region.rotation.x = -Math.PI / 2;
  region.position.y = -1;
  scene.add(region);

  // CITY POSITIONS: approximate geographical relationships.
  const cities = [
    {name:'Mumbai',x:-580,z:120},
    {name:'Pune',x:-360,z:30},
    {name:'Satara',x:-330,z:-190},
    {name:'Amravati',x:210,z:420},
    {name:'Nagpur',x:470,z:440},
    {name:'Bhandara',x:550,z:400},
    {name:'Chandrapur',x:470,z:170}
  ];

  // ROAD CREATION
  function road(a, b, width=13) {
    const dx=b.x-a.x, dz=b.z-a.z;
    const length=Math.hypot(dx,dz);
    const mesh=new THREE.Mesh(
      new THREE.BoxGeometry(width,0.5,length),
      new THREE.MeshStandardMaterial({color:0x393b38,roughness:1})
    );
    mesh.position.set((a.x+b.x)/2,0,(a.z+b.z)/2);
    mesh.rotation.y=Math.atan2(dx,dz);
    mesh.receiveShadow=true;
    scene.add(mesh);
  }

  cities.forEach((c,i)=>{
    if(i>0) road(cities[i-1],c);
  });
  road(cities[0],cities[2],9);
  road(cities[3],cities[6],9);
  road(cities[4],cities[5],9);

  // BUILDINGS
  const buildingMaterials = [
    0x77736c,0x928c7d,0x686e70,0xaaa08e
  ].map(c=>new THREE.MeshStandardMaterial({
    color:c, roughness:0.9
  }));

  function building(x,z,height=15,width=12,depth=12) {
    const mesh=new THREE.Mesh(
      new THREE.BoxGeometry(width,height,depth),
      buildingMaterials[Math.floor(Math.random()*buildingMaterials.length)]
    );
    mesh.position.set(x,height/2,z);
    mesh.castShadow=true;
    mesh.receiveShadow=true;
    scene.add(mesh);
    return mesh;
  }

  // CITY AREAS AND LANDMARKS
  function sign(text,x,z) {
    const board=new THREE.Mesh(
      new THREE.BoxGeometry(34,5,1),
      new THREE.MeshStandardMaterial({color:0x263b37})
    );
    board.position.set(x,11,z);
    scene.add(board);

    const label=document.createElement('div');
    label.textContent=text;
    label.style.cssText='position:absolute;color:white;font:bold 18px Arial';
    // The physical board remains the in-world landmark marker.
  }

  cities.forEach((c,i)=>{
    const count=i===0||i===1||i===4?30:18;
    for(let n=0;n<count;n++){
      const angle=Math.random()*Math.PI*2;
      const distance=25+Math.random()*85;
      const x=c.x+Math.cos(angle)*distance;
      const z=c.z+Math.sin(angle)*distance;
      building(x,z,8+Math.random()*25,9+Math.random()*9,9+Math.random()*9);
    }
    sign(c.name,c.x,c.z);
  });

  // LANDMARKS
  function landmark(name,x,z,color=0xc2a477) {
    const base=new THREE.Mesh(
      new THREE.BoxGeometry(27,3,22),
      new THREE.MeshStandardMaterial({color})
    );
    base.position.set(x,1,z);
    scene.add(base);

    const tower=new THREE.Mesh(
      new THREE.BoxGeometry(8,17,8),
      new THREE.MeshStandardMaterial({color:0xb8a58b})
    );
    tower.position.set(x,11,z);
    scene.add(tower);

    const marker=new THREE.Mesh(
      new THREE.SphereGeometry(3,12,8),
      new THREE.MeshBasicMaterial({color:0xffc85c})
    );
    marker.position.set(x,24,z);
    scene.add(marker);
  }

  landmark('Dikshabhoomi',470,455,0xd2c3a0);
  landmark('Pandemahal',550,400,0xb69b75);
  landmark('Dagdusheth',-360,30,0xc2a477);
  landmark('Wankhede Stadium',-580,120,0x82969d);
  landmark('Satara Fort',-330,-190,0x88765b);
  landmark('Chandrapur Mining',470,170,0x66645e);

  // AMRAVATI FARM LAND
  const farmMaterial=new THREE.MeshStandardMaterial({color:0x9b8448});
  for(let i=0;i<35;i++){
    const field=new THREE.Mesh(
      new THREE.BoxGeometry(12,0.2,35),
      farmMaterial
    );
    field.position.set(150+(i%7)*17,0,350+Math.floor(i/7)*42);
    scene.add(field);
  }

  // FOREST TREES
  function tree(x,z) {
    const trunk=new THREE.Mesh(
      new THREE.CylinderGeometry(1.2,1.7,9,7),
      new THREE.MeshStandardMaterial({color:0x51402d})
    );
    trunk.position.set(x,4.5,z);
    scene.add(trunk);

    const leaves=new THREE.Mesh(
      new THREE.ConeGeometry(7,19,7),
      new THREE.MeshStandardMaterial({color:0x344d35,roughness:1})
    );
    leaves.position.set(x,17,z);
    leaves.castShadow=true;
    scene.add(leaves);
  }

  for(let i=0;i<180;i++){
    const x=-850+Math.random()*1700;
    const z=-850+Math.random()*1700;
    const nearCity=cities.some(c=>Math.hypot(x-c.x,z-c.z)<110);
    if(!nearCity) tree(x,z);
  }

  // RIVER
  const river=new THREE.Mesh(
    new THREE.PlaneGeometry(24,1300),
    new THREE.MeshStandardMaterial({
      color:0x397d99,roughness:0.25,metalness:0.1
    })
  );
  river.rotation.x=-Math.PI/2;
  river.position.set(40,0.2,-20);
  scene.add(river);

  // PLAYER: ARTICULATED 3D HUMAN
  const player=new THREE.Group();
  scene.add(player);

  const skin=new THREE.MeshStandardMaterial({color:0x986b50,roughness:0.85});
  const clothes=new THREE.MeshStandardMaterial({color:0x343f42,roughness:0.9});
  const trousers=new THREE.MeshStandardMaterial({color:0x252c30});
  const boots=new THREE.MeshStandardMaterial({color:0x17191a});

  function bodyPart(parent,geometry,material,x,y,z) {
    const m=new THREE.Mesh(geometry,material);
    m.position.set(x,y,z);
    m.castShadow=true;
    parent.add(m);
    return m;
  }

  bodyPart(player,new THREE.SphereGeometry(4.2,16,12),skin,0,16,0);
  bodyPart(player,new THREE.CylinderGeometry(3.8,5,12,12),clothes,0,8,0);
  bodyPart(player,new THREE.SphereGeometry(3,16,12),skin,0,22,0);

  const leftArm=bodyPart(player,new THREE.CylinderGeometry(1.5,1.8,10,10),skin,-5,9,0);
  const rightArm=bodyPart(player,new THREE.CylinderGeometry(1.5,1.8,10,10),skin,5,9,0);

  const leftLeg=bodyPart(player,new THREE.CylinderGeometry(1.8,1.5,10,10),trousers,-2,0,0);
  const rightLeg=bodyPart(player,new THREE.CylinderGeometry(1.8,1.5,10,10),trousers,2,0,0);

  bodyPart(player,new THREE.BoxGeometry(3,2,5),boots,-2,-5,1);
  bodyPart(player,new THREE.BoxGeometry(3,2,5),boots,2,-5,1);

  player.position.set(0,8,0);

  // CAMERA
  let yaw=0, pitch=0.22;
  const cameraDistance=48;

  function updateCamera() {
    const target=new THREE.Vector3(
      player.position.x,
      player.position.y+15,
      player.position.z
    );
    camera.position.set(
      target.x+Math.sin(yaw)*cameraDistance,
      target.y+18+pitch*35,
      target.z+Math.cos(yaw)*cameraDistance
    );
    camera.lookAt(target);
  }

  // TOUCH JOYSTICK
  let moveX=0,moveY=0;
  const joystick=document.getElementById('joystick');
  const knob=document.getElementById('joyKnob');
  let joyActive=false;

  joystick.addEventListener('pointerdown',e=>{
    joyActive=true;
    joystick.setPointerCapture(e.pointerId);
    moveJoy(e);
  });

  joystick.addEventListener('pointermove',e=>{
    if(joyActive) moveJoy(e);
  });

  function moveJoy(e) {
    const r=joystick.getBoundingClientRect();
    let x=e.clientX-(r.left+r.width/2);
    let y=e.clientY-(r.top+r.height/2);
    const max=31;
    const len=Math.hypot(x,y);
    if(len>max){x=x/len*max;y=y/len*max;}
    moveX=x/max;
    moveY=y/max;
    knob.style.transform=`translate(${x}px,${y}px)`;
  }

  function stopJoy() {
    joyActive=false;
    moveX=moveY=0;
    knob.style.transform='translate(0,0)';
  }

  joystick.addEventListener('pointerup',stopJoy);
  joystick.addEventListener('pointercancel',stopJoy);

  // CAMERA DRAG
  let dragging=false,lastX=0,lastY=0;
  canvas.addEventListener('pointerdown',e=>{
    dragging=true;
    lastX=e.clientX;
    lastY=e.clientY;
  });
  window.addEventListener('pointerup',()=>dragging=false);
  window.addEventListener('pointermove',e=>{
    if(!dragging)return;
    yaw-=(e.clientX-lastX)*0.005;
    pitch=Math.max(-0.2,Math.min(0.7,
      pitch+(e.clientY-lastY)*0.002
    ));
    lastX=e.clientX;
    lastY=e.clientY;
  });

  document.getElementById('resetView').onclick=()=>{
    yaw=0;pitch=0.22;
  };

  // KEYBOARD SUPPORT
  const keys={};
  window.addEventListener('keydown',e=>keys[e.key.toLowerCase()]=true);
  window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);

  // GAME LOOP
  let previous=performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt=Math.min((now-previous)/1000,0.04);
    previous=now;

    const forward=moveY || (keys.w?-1:keys.s?1:0);
    const side=moveX || (keys.d?1:keys.a?-1:0);
    const speed=42;

    const dx=(side*Math.cos(yaw)+forward*Math.sin(yaw))*speed*dt;
    const dz=(-side*Math.sin(yaw)+forward*Math.cos(yaw))*speed*dt;

    player.position.x+=dx;
    player.position.z+=dz;

    if(Math.abs(dx)+Math.abs(dz)>0.01) {
      player.rotation.y=Math.atan2(dx,dz);
      const swing=Math.sin(now*0.012)*0.55;
      leftLeg.rotation.x=swing;
      rightLeg.rotation.x=-swing;
      leftArm.rotation.x=-swing;
      rightArm.rotation.x=swing;
    } else {
      leftLeg.rotation.x=rightLeg.rotation.x=0;
      leftArm.rotation.x=rightArm.rotation.x=0;
    }

    player.position.x=THREE.MathUtils.clamp(player.position.x,-850,850);
    player.position.z=THREE.MathUtils.clamp(player.position.z,-850,850);

    updateCamera();
    renderer.render(scene,camera);
  }

  window.addEventListener('resize',()=>{
    camera.aspect=innerWidth/innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth,innerHeight);
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
  });

  updateCamera();
  requestAnimationFrame(animate);

  setTimeout(()=>loading.classList.add('done'),1000);

} catch (err) {
  console.error(err);
  errorBox.textContent='Game loading error: '+err.message;
  errorBox.classList.remove('hidden');
  loading.classList.add('done');
    }
