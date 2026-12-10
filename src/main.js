
import './style.css';
import * as THREE from 'three';

const defaults={balance:1250,owned:['Classic Cap'],equipped:'Classic Cap',username:'PlayerOne',friends:[{name:'PixelMaster',status:'Online',avatar:'🧑🏻‍🚀'},{name:'BuilderPro',status:'Online',avatar:'👨🏽‍🎤'},{name:'LunaBlocks',status:'In Game',avatar:'👩🏻‍🎨'},{name:'CraftKing',status:'Offline',avatar:'🧑🏽‍🚀'},{name:'NovaPlayz',status:'Online',avatar:'🧑🏼‍🎤'}],face:'😎',bodyColor:'#8069ed'};
let state;try{state={...defaults,...JSON.parse(localStorage.getItem('blockverse-save')||'{}')}}catch{state={...defaults}}
let page='Home',category='All',search='',activeRenderers=[];
const games=[
{name:'Pet Paradise',genre:'Simulator',players:'12.4K',color:'#8066db',kind:'pets'},
{name:'Tower Rush',genre:'Obby',players:'8.2K',color:'#d89b48',kind:'tower'},
{name:'City Life',genre:'Roleplay',players:'6.8K',color:'#4c9fca',kind:'city'},
{name:'Dungeon Quest',genre:'Adventure',players:'4.1K',color:'#a95e79',kind:'dungeon'},
{name:'Speed Legends',genre:'Racing',players:'3.5K',color:'#449a7f',kind:'race'},
{name:'Build Your World',genre:'Building',players:'2.9K',color:'#b9824b',kind:'build'},
{name: 'BLOCKVERSE Playground', genre: 'Adventure', players: '1', color: '#70a96b', kind: 'playground'}
];
const items=[
{name:'Classic Cap',price:0,emoji:'🧢',type:'Hats'},{name:'Golden Crown',price:350,emoji:'👑',type:'Hats'},
{name:'Cool Sunglasses',price:150,emoji:'🕶️',type:'Accessories'},{name:'Blue Hoodie',price:250,emoji:'🧥',type:'Clothing'},
{name:'Galaxy Wings',price:600,emoji:'🪽',type:'Accessories'},{name:'Happy Face',price:200,emoji:'😎',type:'Faces'},
{name:'Pixel Backpack',price:180,emoji:'🎒',type:'Accessories'},{name:'Star Antlers',price:420,emoji:'🦌',type:'Hats'},
{name:'Neon Jacket',price:300,emoji:'🥼',type:'Clothing'}
];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function save(){$('#balance').textContent=state.balance.toLocaleString();localStorage.setItem('blockverse-save',JSON.stringify(state))}
function toast(msg){const t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.hidden=true,2600)}
function disposeScenes(){activeRenderers.forEach(r=>{r.setAnimationLoop(null);r.dispose();r.domElement.remove()});activeRenderers=[]}
function go(p){disposeScenes();page=p;category='All';search='';document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.page===p));render()}
document.querySelectorAll('.nav').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
function sceneBase(canvas,color='#252a42',cameraZ=5){const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(canvas.clientWidth||canvas.parentElement.clientWidth,canvas.clientHeight||145,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;const scene=new THREE.Scene();scene.background=new THREE.Color(color);const camera=new THREE.PerspectiveCamera(35,canvas.clientWidth/canvas.clientHeight,.1,100);camera.position.set(0,1.3,cameraZ);camera.lookAt(0,.7,0);scene.add(new THREE.HemisphereLight(0xcbd8ff,0x35304d,2));const key=new THREE.DirectionalLight(0xffffff,3);key.position.set(3,6,5);key.castShadow=true;scene.add(key);const fill=new THREE.PointLight(0x9b83ff,14,12);fill.position.set(-3,2,2);scene.add(fill);activeRenderers.push(renderer);return{renderer,scene,camera}}
function mat(color,roughness=.7){return new THREE.MeshStandardMaterial({color,roughness})}
function cube(scene,w,h,d,color,x,y,z,bevel=0){const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color));mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;scene.add(mesh);return mesh}
function addGameScenes(){document.querySelectorAll('canvas[data-game]').forEach(canvas=>{const game=games.find(g=>g.kind===canvas.dataset.game);if(!game)return;const {renderer,scene,camera}=sceneBase(canvas,game.color,6);camera.position.set(0,2.1,7);camera.lookAt(0,1,0);const ground=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.5,.28,6),mat('#34384d'));ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);
const accent=mat('#f6d16b'),primary=mat('#e9edff'),dark=mat('#303750');
if(game.kind==='pets'){const body=new THREE.Mesh(new THREE.SphereGeometry(.85,24,18),mat('#f3c76a'));body.position.y=1.1;body.scale.set(1,.82,.8);body.castShadow=true;scene.add(body);for(const x of [-.48,.48]){const ear=new THREE.Mesh(new THREE.ConeGeometry(.22,.55,4),mat('#f3c76a'));ear.position.set(x,1.86,0);ear.rotation.z=x*.7;scene.add(ear)}for(const x of [-.3,.3]){const eye=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),dark);eye.position.set(x,1.25,.72);scene.add(eye)}}
if(game.kind==='tower'){for(let i=0;i<5;i++){const b=cube(scene,1.15,.42,1.15,i%2?'#f4cb57':'#d7e3ff',0,.18+i*.43,0);b.rotation.y=.12*i}const flag=cube(scene,.08,.8,.08,'#f5f5ff',.35,2.4,0);const pennant=new THREE.Mesh(new THREE.ConeGeometry(.3,.55,3),mat('#f06d8c'));pennant.position.set(.5,2.55,0);pennant.rotation.z=-Math.PI/2;scene.add(pennant)}
if(game.kind==='city'){for(let i=0;i<4;i++){const h=1+i%3*.45;const b=cube(scene,.72,h,.7,['#e7e8f4','#f2c56a','#b9d8ef','#d5b9ef'][i],(i-1.5)*.8,h/2,0);for(let y=.35;y<h;y+=.4)cube(scene,.12,.16,.03,'#52617d',b.position.x,y,.37)}}
if(game.kind==='dungeon'){const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(1.05,1),mat('#73718e'));rock.position.y=1;rock.rotation.set(.2,.3,.1);rock.castShadow=true;scene.add(rock);const sword=cube(scene,.14,1.5,.16,'#dfe8ff',.85,1.1,.3);sword.rotation.z=-.55;const guard=cube(scene,.75,.12,.2,'#d6a64f',.85,.65,.3);guard.rotation.z=-.55}
if(game.kind==='race'){const car=cube(scene,1.7,.45,.95,'#f15f72',0,.65,0);cube(scene,1,.38,.72,'#bde6ff',-.05,1,0);for(const x of [-.58,.58])for(const z of [-.48,.48]){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.15,16),dark);wheel.rotation.x=Math.PI/2;wheel.position.set(x,.35,z);scene.add(wheel)}}
if(game.kind==='build'){for(let i=0;i<3;i++){const b=cube(scene,.85,.85,.85,['#edbd5b','#68c5a1','#8c83e9'][i],(i-1)*.85,.55,0);b.rotation.y=.2*i}}
renderer.setAnimationLoop(()=>{const t=performance.now()*.0005;scene.rotation.y=Math.sin(t)*.12;renderer.render(scene,camera)})})}
function createAvatar(canvas){const {renderer,scene,camera}=sceneBase(canvas,'#292d4b',6);camera.position.set(0,1.8,6.8);camera.lookAt(0,1.35,0);const avatar=new THREE.Group();scene.add(avatar);const skin=mat('#edb88e'),shirt=mat(state.bodyColor),pants=mat('#303e68'),shoe=mat('#e8eaf4'),hair=mat('#302a38');function part(w,h,d,material,x,y,z){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;avatar.add(o);return o}
part(1.05,1.05,.82,skin,0,2.85,0);part(1.12,.17,.9,hair,0,3.4,0);part(.08,.1,.04,mat('#272532'),-.22,2.92,.43);part(.08,.1,.04,mat('#272532'),.22,2.92,.43);part(.12,.06,.04,mat('#7a3d48'),0,2.65,.43);
part(1.25,1.15,.7,shirt,0,1.72,0);part(.34,1.12,.38,skin,-.82,1.73,0);part(.34,1.12,.38,skin,.82,1.73,0);part(.48,1.1,.5,pants,-.34,.58,0);part(.48,1.1,.5,pants,.34,.58,0);part(.54,.24,.8,shoe,-.34,-.08,.08);part(.54,.24,.8,shoe,.34,-.08,.08);
const platform=new THREE.Mesh(new THREE.CylinderGeometry(1.55,1.7,.18,48),mat('#454365'));platform.position.y=-.28;platform.receiveShadow=true;scene.add(platform);
let dragging=false,lastX=0;canvas.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(dragging){avatar.rotation.y+=(e.clientX-lastX)*.012;lastX=e.clientX}});canvas.addEventListener('pointerup',()=>dragging=false);canvas.addEventListener('pointercancel',()=>dragging=false);
renderer.setAnimationLoop(()=>{if(!dragging)avatar.rotation.y+=.002;const t=performance.now()*.001;avatar.position.y=Math.sin(t*1.7)*.045;renderer.render(scene,camera)})}
function gameCard(g){return `<article class="game-card"><canvas class="game-canvas" data-game="${g.kind}" style="--game-color:${g.color}"></canvas><div class="game-info"><h4>${g.name}</h4><p>${g.genre} · ${g.players} playing</p><button onclick="window.demoLaunch('${g.name}')">▶ Play</button></div></article>`}

window.demoLaunch = name => {
  if (name === 'BLOCKVERSE Playground') {
    go('Playground');
    return;
  }

  toast(`Launching ${name} — demo preview only.`);
};
function inventoryRows(){return state.owned.map(n=>{const i=items.find(x=>x.name===n)||{emoji:'🎁'};return `<div class="inventory-row"><span class="inventory-icon">${i.emoji}</span><strong>${esc(n)}</strong><button class="${state.equipped===n?'secondary':'outline'}" onclick="window.equipItem('${n}')">${state.equipped===n?'Equipped':'Equip'}</button></div>`}).join('')}
window.equipItem=n=>{state.equipped=n;save();render();toast(`Equipped ${n}`)};
window.buyItem=name=>{const i=items.find(x=>x.name===name);if(!i||state.owned.includes(name))return;if(state.balance<i.price){toast('Not enough Blocks!');return}state.balance-=i.price;state.owned.push(name);save();render();toast(`Purchased ${name}!`)};
window.setFace=f=>{state.face=f;save();render()};
function render(){disposeScenes();save();const m=$('#main');
if(page==='Home')m.innerHTML=`<div class="page-head"><h1>Discover</h1><div class="muted">Welcome back! What will you play today?</div></div><section class="hero"><div><span class="tag">FEATURED EXPERIENCE</span><h2>YOUR NEXT ADVENTURE</h2><p>Explore new worlds, meet friends and discover something amazing.</p><button onclick="window.goPage('Games')">Explore games →</button></div><canvas class="hero-canvas" id="heroScene"></canvas></section><div class="section-title"><h3>Popular games</h3><button class="secondary" onclick="window.goPage('Games')">View all</button></div><div class="grid">${games.slice(0,3).map(gameCard).join('')}</div><div class="section-title"><h3>Friends online</h3><span class="small" style="color:var(--green)">3 online</span></div><div class="grid">${state.friends.filter(f=>f.status!=='Offline').slice(0,3).map(f=>`<div class="friend"><div class="friend-avatar">${f.avatar}</div><div><div class="friend-name">${esc(f.name)}</div><div class="status">${f.status}</div></div></div>`).join('')}</div>`;
if(page==='Games')m.innerHTML=`<div class="page-head"><h1>Game Library</h1><div class="muted">Find your next favorite experience.</div></div><input class="search" id="gameSearch" placeholder="Search games..." value="${esc(search)}"><div class="filters">${['All','Simulator','Obby','Roleplay','Adventure','Racing','Building'].map(c=>`<button class="chip ${category===c?'active':''}" data-category="${c}">${c}</button>`).join('')}</div><div class="grid" id="gameGrid">${games.filter(g=>(category==='All'||g.genre===category)&&g.name.toLowerCase().includes(search.toLowerCase())).map(gameCard).join('')}</div>`;
if(page==='Playground')m.innerHTML=`<div class="page-head"><h1>Playground</h1><div class="muted">A small 3D test map. Walk around, jump on platforms and explore.</div></div><div class="playground-wrap"><canvas id="playgroundScene"></canvas><div class="playground-label">BLOCKVERSE TEST MAP</div></div><div class="play-controls"><div><strong>Keyboard controls</strong><span>WASD / Arrow keys: Move · Space: Jump · C / Ctrl: Crouch</span></div><div class="touch-pad"><button class="secondary" data-move="KeyW">▲</button><div><button class="secondary" data-move="KeyA">◀</button><button class="secondary" data-move="KeyS">▼</button><button class="secondary" data-move="KeyD">▶</button></div><div><button data-move="Space">Jump</button><button class="secondary" data-move="KeyC">Crouch</button></div></div></div>`;
if(page==='Friends')m.innerHTML=`<div class="page-head"><h1>Friends</h1><div class="muted">Your community, all in one place.</div></div><input class="search" id="friendSearch" placeholder="Find a friend..."><div class="friend-list" id="friendList">${friendRows(state.friends)}</div><button style="margin-top:16px" onclick="toast('Friend requests are coming soon.')">＋ Add friend</button>`;
if(page==='Avatar'||page==='Create')m.innerHTML=`<div class="page-head"><h1>${page==='Avatar'?'My Avatar':'Avatar Creator'}</h1><div class="muted">${page==='Avatar'?'Your character, your style.':'Customize your 3D character.'}</div></div><div class="avatar-panel"><canvas id="avatarScene"></canvas><div class="avatar-hint">DRAG TO ROTATE · 3D PREVIEW</div></div><div class="section-title"><h3>${page==='Avatar'?'Equipped inventory':'Choose a face'}</h3><button class="secondary" onclick="window.goPage('Shop')">Visit shop</button></div>${page==='Create'?`<div class="filters">${['😎','😀','😈','🤖','🥸','😺','🧐','🤠'].map(f=>`<button class="chip face-select" onclick="window.setFace('${f}')">${f}</button>`).join('')}</div>`:''}${inventoryRows()}`;
if(page==='Shop')m.innerHTML=`<div class="page-head"><h1>Avatar Shop</h1><div class="muted">Find something that fits your style.</div></div><div class="panel" style="padding:15px;margin-bottom:17px">Your balance <strong style="float:right;color:var(--gold)">◆ ${state.balance.toLocaleString()} BLK</strong></div><div class="filters">${['All','Hats','Accessories','Clothing','Faces'].map(c=>`<button class="chip ${category===c?'active':''}" data-category="${c}">${c}</button>`).join('')}</div><div class="grid shop-grid">${items.filter(i=>category==='All'||i.type===category).map(i=>`<article class="item-card"><div class="item-art">${i.emoji}</div><div class="item-info"><h4>${i.name}</h4><div class="price">◆ ${i.price} BLK</div><button ${state.owned.includes(i.name)?'disabled':''} onclick="window.buyItem('${i.name}')">${state.owned.includes(i.name)?'Owned':'Buy item'}</button></div></article>`).join('')}</div>`;
if(page==='Profile')m.innerHTML=`<div class="page-head"><h1>Player Profile</h1></div><div class="panel" style="padding:22px;text-align:center"><div style="font-size:55px">${state.face}</div><h2>${esc(state.username)}</h2><span class="tag">BLOCKVERSE MEMBER</span></div><div class="stats" style="margin-top:16px"><div class="stat"><strong>0</strong><span class="muted small">Games played</span></div><div class="stat"><strong>${state.friends.length}</strong><span class="muted small">Friends</span></div><div class="stat"><strong>${state.owned.length}</strong><span class="muted small">Owned items</span></div><div class="stat"><strong style="color:var(--gold)">${state.balance}</strong><span class="muted small">Blocks</span></div></div><div class="section-title"><h3>Account settings</h3></div><div class="panel" style="padding:15px"><label class="small muted">Display name</label><input id="username" class="search" style="margin:9px 0" maxlength="20" value="${esc(state.username)}"><button onclick="window.changeName()">Save name</button></div>`;
m.innerHTML+='<footer>BLOCKVERSE · COMMUNITY · CREATIVITY · PLAY<br>Local demo — no real accounts, multiplayer or payments.</footer>';
if(page==='Home'||page==='Games')addGameScenes();if(page==='Home')addHeroScene();if(page==='Avatar'||page==='Create')createAvatar($('#avatarScene'));if(page==='Playground')createPlayground();
const searchInput=$('#gameSearch');if(searchInput)searchInput.addEventListener('input',e=>{search=e.target.value;const filtered=games.filter(g=>(category==='All'||g.genre===category)&&g.name.toLowerCase().includes(search.toLowerCase()));disposeScenes();$('#gameGrid').innerHTML=filtered.map(gameCard).join('')||'<div class="empty">No games found.</div>';addGameScenes()});
const friendSearch=$('#friendSearch');if(friendSearch)friendSearch.addEventListener('input',e=>$('#friendList').innerHTML=friendRows(state.friends.filter(f=>f.name.toLowerCase().includes(e.target.value.toLowerCase()))));
document.querySelectorAll('[data-category]').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.category;render()}));
}
function addHeroScene(){const canvas=$('#heroScene');if(!canvas)return;const {renderer,scene,camera}=sceneBase(canvas,'#302d58',6);camera.position.set(0,1.8,6);camera.lookAt(0,1,0);const orb=new THREE.Mesh(new THREE.IcosahedronGeometry(1.1,1),mat('#9c8bff'));orb.position.y=1;orb.castShadow=true;scene.add(orb);for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(1.5+i*.18,.035,8,80),new THREE.MeshStandardMaterial({color:['#f5cf6a','#83d9d2','#d5b8ff'][i],metalness:.4,roughness:.3}));ring.rotation.set(.8+i*.5,.3+i*.4,.5);scene.add(ring)}renderer.setAnimationLoop(()=>{orb.rotation.y+=.006;orb.rotation.x+=.002;scene.rotation.y=Math.sin(performance.now()*.0003)*.12;renderer.render(scene,camera)})}

function createPlayground(){
  const canvas=$('#playgroundScene'); if(!canvas)return;
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;
  renderer.outputColorSpace=THREE.SRGBColorSpace;

  const scene=new THREE.Scene();
  scene.background=new THREE.Color('#9bc8e8');
  scene.fog=new THREE.Fog('#9bc8e8',35,95);
  const camera=new THREE.PerspectiveCamera(65,canvas.clientWidth/canvas.clientHeight,.1,180);

  scene.add(new THREE.HemisphereLight(0xe4f3ff,0x59634f,2.1));
  const sun=new THREE.DirectionalLight(0xffffff,2.3);
  sun.position.set(-18,32,14);
  sun.castShadow=true;
  sun.shadow.mapSize.set(2048,2048);
  sun.shadow.camera.left=-45;
  sun.shadow.camera.right=45;
  sun.shadow.camera.top=45;
  sun.shadow.camera.bottom=-45;
  scene.add(sun);

  const material=c=>new THREE.MeshStandardMaterial({color:c,roughness:.88});
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(110,110),material('#70a96b'));
  ground.rotation.x=-Math.PI/2;
  ground.receiveShadow=true;
  scene.add(ground);

  const road=new THREE.Mesh(new THREE.PlaneGeometry(12,75),material('#4d5361'));
  road.rotation.x=-Math.PI/2;
  road.position.set(0,.015,-5);
  scene.add(road);
  for(let z=-40;z<35;z+=7){
    const dash=new THREE.Mesh(new THREE.PlaneGeometry(.22,3),material('#f6e5a5'));
    dash.rotation.x=-Math.PI/2;
    dash.position.set(0,.03,z);
    scene.add(dash);
  }
  const grid=new THREE.GridHelper(100,50,'#ffffff','#ffffff');
  grid.position.y=.025;
  grid.material.transparent=true;
  grid.material.opacity=.13;
  scene.add(grid);

  // Solid building geometry and matching invisible collision boxes.
  const buildingColliders=[];
  function block(w,h,d,x,y,z,color,collidable=false){
    const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material(color));
    o.position.set(x,y+h/2,z);
    o.castShadow=true;
    o.receiveShadow=true;
    scene.add(o);
    if(collidable) buildingColliders.push({minX:x-w/2,maxX:x+w/2,minZ:z-d/2,maxZ:z+d/2});
    return o;
  }

  const buildings=[
    [-16,6,-14,'#e8a56f'],
    [-17,8,2,'#8e9edb'],
    [16,7,-13,'#d7c17d'],
    [18,9,7,'#d88b9d'],
    [-24,5,20,'#8db8a2'],
    [25,6,23,'#b49bd8']
  ];
  buildings.forEach(([x,h,z,c])=>{
    block(9,h,9,x,0,z,c,true);
    block(9.3,.5,9.3,x,h,z,'#4d5361');
    for(let y=2;y<h-1;y+=2){
      for(const dx of [-2,2]){
        const win=new THREE.Mesh(new THREE.BoxGeometry(1,.9,.08),material('#bce4f2'));
        win.position.set(x+dx,y,z+4.56);
        scene.add(win);
      }
    }
  });

  // Trees also have simple trunk collision so they cannot be walked through.
  const treeColliders=[];
  for(const [x,z] of [[-10,-24],[-25,-5],[12,-25],[28,-2],[-29,27],[12,30],[28,31]]){
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.28,.38,2,8),material('#79543b'));
    trunk.position.set(x,1,z);
    trunk.castShadow=true;
    scene.add(trunk);
    const crown=new THREE.Mesh(new THREE.SphereGeometry(1.45,12,10),material('#438b61'));
    crown.position.set(x,3,z);
    crown.castShadow=true;
    scene.add(crown);
    treeColliders.push({x,z,r:.58});
  }

  // Raised platforms can be landed on from above.
  const platforms=[];
  platforms.push(block(5,1,5,-8,0,8,'#d8a74e'));
  platforms.push(block(4,2,4,0,0,14,'#8d7ce0'));
  platforms.push(block(5,.7,5,8,0,8,'#e28b9b'));
  platforms.push(block(2,1.1,2,-5,0,-3,'#e9d47b'));

  const avatar=new THREE.Group();
  scene.add(avatar);
  const skin=material('#efbd91'),shirt=material(state.bodyColor||'#8069ed'),pants=material('#35466d'),dark=material('#242638');
  function limb(w,h,d,m,x,y,z){
    const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);
    o.position.set(x,y,z);
    o.castShadow=true;
    avatar.add(o);
    return o;
  }
  limb(.72,.72,.58,skin,0,2.35,0);
  limb(.75,.12,.62,dark,0,2.73,0);
  limb(.82,.88,.48,shirt,0,1.55,0);
  const leftArm=limb(.23,.82,.25,skin,-.55,1.57,0);
  const rightArm=limb(.23,.82,.25,skin,.55,1.57,0);
  const leftLeg=limb(.29,.82,.34,pants,-.2,.7,0);
  const rightLeg=limb(.29,.82,.34,pants,.2,.7,0);

  const keys={};
  let velocityY=0,onGround=true,crouching=false,walk=0;
  const radius=.43;
  let cameraYaw=0,cameraYawTarget=0,cameraPitch=.22,cameraPitchTarget=.22,cameraDistance=9.5,cameraDistanceTarget=9.5;
  let horizontalVelocity=new THREE.Vector2(0,0);
  let facingTarget=0;
  let draggingCamera=false,lastPointerX=0,lastPointerY=0;
  let previous=performance.now();

  const keyDown=e=>{
    if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
    keys[e.code]=true;
    if(e.code==='Space'&&onGround){velocityY=9.2;onGround=false}
  };
  const keyUp=e=>{keys[e.code]=false};
  const clearKeys=()=>{Object.keys(keys).forEach(k=>keys[k]=false)};
  window.addEventListener('keydown',keyDown);
  window.addEventListener('keyup',keyUp);
  window.addEventListener('blur',clearKeys);

  const buttons=document.querySelectorAll('[data-move]');
  const buttonHandlers=[];
  buttons.forEach(b=>{
    const code=b.dataset.move;
    const down=e=>{
      e.preventDefault();
      keys[code]=true;
      if(code==='Space'&&onGround){velocityY=9.2;onGround=false}
    };
    const up=e=>{e.preventDefault();keys[code]=false};
    b.addEventListener('pointerdown',down);
    b.addEventListener('pointerup',up);
    b.addEventListener('pointerleave',up);
    b.addEventListener('pointercancel',up);
    buttonHandlers.push({b,down,up});
  });

  // Drag on the game view to orbit the camera. The wheel controls zoom.
  const pointerDown=e=>{
    if(e.button!==0)return;
    draggingCamera=true;
    canvas.style.cursor='grabbing';
    lastPointerX=e.clientX;
    lastPointerY=e.clientY;
    canvas.setPointerCapture?.(e.pointerId);
  };
  const pointerMove=e=>{
    if(!draggingCamera)return;
    const dx=e.clientX-lastPointerX;
    const dy=e.clientY-lastPointerY;
    lastPointerX=e.clientX;
    lastPointerY=e.clientY;
    cameraYawTarget-=dx*.005;
    cameraPitchTarget=THREE.MathUtils.clamp(cameraPitchTarget+dy*.0035,-.12,.82);
  };
  const pointerUp=()=>{draggingCamera=false;canvas.style.cursor='grab'};
  const wheel=e=>{
    e.preventDefault();
    cameraDistanceTarget=THREE.MathUtils.clamp(cameraDistanceTarget+e.deltaY*.01,4.5,17);
  };
  const contextMenu=e=>e.preventDefault();
  canvas.addEventListener('pointerdown',pointerDown);
  canvas.addEventListener('pointermove',pointerMove);
  canvas.addEventListener('pointerup',pointerUp);
  canvas.addEventListener('pointercancel',pointerUp);
  canvas.addEventListener('wheel',wheel,{passive:false});
  canvas.addEventListener('contextmenu',contextMenu);
  canvas.style.touchAction='none';
  canvas.style.cursor='grab';

  // Resolve horizontal movement separately on each axis for reliable wall sliding.
  function blockedAt(x,z){
    for(const box of buildingColliders){
      const closestX=THREE.MathUtils.clamp(x,box.minX,box.maxX);
      const closestZ=THREE.MathUtils.clamp(z,box.minZ,box.maxZ);
      if((x-closestX)**2+(z-closestZ)**2<radius*radius)return true;
    }
    for(const tree of treeColliders){
      if(Math.hypot(x-tree.x,z-tree.z)<radius+tree.r)return true;
    }
    return false;
  }

  function moveWithCollision(dx,dz){
    const nextX=THREE.MathUtils.clamp(avatar.position.x+dx,-49,49);
    if(!blockedAt(nextX,avatar.position.z))avatar.position.x=nextX;
    const nextZ=THREE.MathUtils.clamp(avatar.position.z+dz,-49,49);
    if(!blockedAt(avatar.position.x,nextZ))avatar.position.z=nextZ;
  }

  const clock=()=>{
    const now=performance.now();
    const dt=Math.min((now-previous)/1000,.04);
    previous=now;

    const forward=keys.KeyW||keys.ArrowUp;
    const back=keys.KeyS||keys.ArrowDown;
    const left=keys.KeyA||keys.ArrowLeft;
    const right=keys.KeyD||keys.ArrowRight;
    const crouch=keys.KeyC||keys.ControlLeft||keys.ControlRight;
    crouching=!!crouch;

    const speed=crouching?3.0:7.2;
    let inputX=(right?1:0)-(left?1:0);
    let inputZ=(back?1:0)-(forward?1:0);
    const inputLength=Math.hypot(inputX,inputZ)||1;
    inputX/=inputLength;
    inputZ/=inputLength;

    // Smoothly ease the camera toward the user's requested orbit and zoom.
    const cameraEase=1-Math.exp(-dt*12);
    cameraYaw=THREE.MathUtils.lerp(cameraYaw,cameraYawTarget,cameraEase);
    cameraPitch=THREE.MathUtils.lerp(cameraPitch,cameraPitchTarget,cameraEase);
    cameraDistance=THREE.MathUtils.lerp(cameraDistance,cameraDistanceTarget,1-Math.exp(-dt*10));

    // Roblox-style camera-relative movement: W always moves in the direction
    // the camera looks, including after orbiting around the character.
    // The camera's forward vector is (-sin(yaw), -cos(yaw)).
    const desiredX=inputX*Math.cos(cameraYaw)+inputZ*Math.sin(cameraYaw);
    const desiredZ=-inputX*Math.sin(cameraYaw)+inputZ*Math.cos(cameraYaw);
    const acceleration= inputLength>0 ? 34 : 42;
    const velocityBlend=1-Math.exp(-acceleration*dt);
    horizontalVelocity.x=THREE.MathUtils.lerp(horizontalVelocity.x,desiredX*speed,velocityBlend);
    horizontalVelocity.y=THREE.MathUtils.lerp(horizontalVelocity.y,desiredZ*speed,velocityBlend);
    moveWithCollision(horizontalVelocity.x*dt,horizontalVelocity.y*dt);

    if(inputLength>0){
      facingTarget=Math.atan2(desiredX,desiredZ);
      let angleDelta=((facingTarget-avatar.rotation.y+Math.PI*3)%(Math.PI*2))-Math.PI;
      avatar.rotation.y+=angleDelta*(1-Math.exp(-dt*14));
      walk+=dt*(crouching?6:11);
    }else{
      walk=0;
    }

    const oldY=avatar.position.y;
    velocityY-=22*dt;
    avatar.position.y+=velocityY*dt;
    let landed=false;

    if(velocityY<=0){
      for(const platform of platforms){
        const top=platform.position.y+platform.geometry.parameters.height/2;
        const px=platform.position.x,pz=platform.position.z;
        const halfW=platform.geometry.parameters.width/2;
        const halfD=platform.geometry.parameters.depth/2;
        const overPlatform=
          avatar.position.x+radius>px-halfW &&
          avatar.position.x-radius<px+halfW &&
          avatar.position.z+radius>pz-halfD &&
          avatar.position.z-radius<pz+halfD;
        if(overPlatform&&oldY>=top-.08&&avatar.position.y<=top){
          avatar.position.y=top;
          velocityY=0;
          onGround=true;
          landed=true;
          break;
        }
      }
    }
    if(!landed&&avatar.position.y<=0){
      avatar.position.y=0;
      velocityY=0;
      onGround=true;
    }else if(!landed&&avatar.position.y>0){
      onGround=false;
    }

    avatar.scale.y=THREE.MathUtils.lerp(avatar.scale.y,crouching?.68:1,Math.min(1,dt*12));
    leftArm.rotation.x=Math.sin(walk)*.55;
    rightArm.rotation.x=-Math.sin(walk)*.55;
    leftLeg.rotation.x=-Math.sin(walk)*.48;
    rightLeg.rotation.x=Math.sin(walk)*.48;

    // Orbit camera around the player with smooth follow and adjustable distance.
    const target=new THREE.Vector3(avatar.position.x,avatar.position.y+1.15,avatar.position.z);
    const horizontalDistance=Math.cos(cameraPitch)*cameraDistance;
    const desired=new THREE.Vector3(
      avatar.position.x+Math.sin(cameraYaw)*horizontalDistance,
      avatar.position.y+1.15+Math.sin(cameraPitch)*cameraDistance,
      avatar.position.z+Math.cos(cameraYaw)*horizontalDistance
    );
    camera.position.lerp(desired,1-Math.exp(-dt*10));
    camera.lookAt(target);
    renderer.render(scene,camera);
  };

  renderer.setAnimationLoop(clock);
  activeRenderers.push(renderer);

  const resize=()=>{
    if(!canvas.isConnected)return;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    camera.updateProjectionMatrix();
  };
  window.addEventListener('resize',resize);

  // Remove every listener when leaving the Playground.
  const originalDispose=renderer.dispose.bind(renderer);
  renderer.dispose=()=>{
    window.removeEventListener('keydown',keyDown);
    window.removeEventListener('keyup',keyUp);
    window.removeEventListener('blur',clearKeys);
    window.removeEventListener('resize',resize);
    canvas.removeEventListener('pointerdown',pointerDown);
    canvas.removeEventListener('pointermove',pointerMove);
    canvas.removeEventListener('pointerup',pointerUp);
    canvas.removeEventListener('pointercancel',pointerUp);
    canvas.removeEventListener('wheel',wheel);
    canvas.removeEventListener('contextmenu',contextMenu);
    buttonHandlers.forEach(({b,down,up})=>{
      b.removeEventListener('pointerdown',down);
      b.removeEventListener('pointerup',up);
      b.removeEventListener('pointerleave',up);
      b.removeEventListener('pointercancel',up);
    });
    originalDispose();
  };
}

function friendRows(list){return list.map(f=>`<div class="friend"><div class="friend-avatar">${f.avatar}</div><div><div class="friend-name">${esc(f.name)}</div><div class="status ${f.status==='Offline'?'offline':''}">${f.status}</div></div><div style="flex:1"></div><button class="secondary" onclick="toast('Viewing ${esc(f.name)}’s profile (demo).')">View</button></div>`).join('')||'<div class="empty">No friends found.</div>'}
window.goPage=go;window.toast=toast;window.changeName=()=>{const v=$('#username').value.trim();if(!v)return toast('Enter a display name.');state.username=v;save();render();toast('Display name updated.')};
render();
