// Human-shaped fighters with detailed tactical outfits and selectable weapon models.
const FIGHTERS=[
{name:"Kola",shirt:"#263d58",hair:"#17100c",skin:"#87583d",speed:3,hp:100,power:"ADRENALINE DASH",description:"Burst forward at double speed for 2 seconds.",skill:"dash",style:"short"},
{name:"Zee",shirt:"#642b79",hair:"#24131d",skin:"#a96f50",speed:3.6,hp:80,power:"PHASE RUN",description:"Move faster for 2 seconds.",skill:"phase",style:"ponytail"},
{name:"Rex",shirt:"#344b3b",hair:"#282321",skin:"#c18a68",speed:2.5,hp:130,power:"IRON SHIELD",description:"Reduce incoming damage for 4 seconds.",skill:"shield",style:"fade"},
{name:"TIMZZY",shirt:"#95621c",hair:"#171717",skin:"#89583d",speed:3.4,hp:110,power:"POWER BLAST",description:"Your shots deal double damage for 3 seconds.",skill:"blast",style:"twists"}];
const WEAPONS=[
{name:"ASSAULT RIFLE",id:"rifle",damage:12,rate:1,range:1,color:"#39434e"},
{name:"COMPACT SMG",id:"smg",damage:8,rate:1.4,range:.85,color:"#505965"},
{name:"PRECISION RIFLE",id:"sniper",damage:28,rate:.55,range:1.6,color:"#252b34"},
{name:"GOLDEN CARBINE",id:"gold",damage:16,rate:.9,range:1.1,color:"#b58a35"}];
const box=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
const mat=(c,r=.75,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
function part(g,geo,c,x,y,z,r=.75,m=0){const o=new THREE.Mesh(geo,mat(c,r,m));o.position.set(x,y,z);g.add(o);return o;}
function bone(g,a,b,r1,r2,c){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A);const o=part(g,new THREE.CylinderGeometry(r2,r1,d.length(),12),c,...A.clone().add(B).multiplyScalar(.5).toArray());o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());part(g,new THREE.SphereGeometry(r1,12,10),c,...A.toArray());part(g,new THREE.SphereGeometry(r2,12,10),c,...B.toArray());}
function makeWeapon(w){const g=new THREE.Group();part(g,new THREE.BoxGeometry(6,5,w.id==="sniper"?55:37),w.color,0,0,0,.35,.7);part(g,new THREE.BoxGeometry(4,4,20),"#171b22",0,-4,-17,.5,.5);part(g,new THREE.CylinderGeometry(1.4,1.4,w.id==="sniper"?42:27,10),"#171b22",0,1,34,.35,.8).rotation.x=Math.PI/2;part(g,new THREE.BoxGeometry(5,11,8),"#252b34",0,-8,0);if(w.id==="gold")part(g,new THREE.BoxGeometry(7,2,25),"#f0c45a",0,3,-1,.3,.8);return g;}
function buildFighter(f,w=WEAPONS[0]){const g=new THREE.Group();
 // Athletic human proportions: separate hips, legs, torso, shoulders, arms, neck and head.
 for(const x of [-8,8]){bone(g,[x,30,0],[x,14,1],5,4,"#303743");bone(g,[x,14,1],[x,5,3],4,3,"#252b35");part(g,new THREE.BoxGeometry(10,5,15),"#141922",x,3,7,.6,.15);part(g,new THREE.SphereGeometry(5,12,10),"#303743",x,24,0);}
 part(g,new THREE.CylinderGeometry(7,9,17,16),f.shirt,0,40,0);part(g,new THREE.SphereGeometry(9,16,12),f.shirt,0,48,0);part(g,new THREE.BoxGeometry(16,14,7),"#303b49",0,42,4,.8,.15);part(g,new THREE.BoxGeometry(18,3,9),"#171c24",0,33,1,.5,.3);part(g,new THREE.BoxGeometry(4,4,2),"#d3b36a",0,33,6,.3,.7);
 for(const s of [-1,1]){part(g,new THREE.SphereGeometry(5,12,10),f.shirt,s*11,49,0);bone(g,[s*12,48,0],[s*14,37,4],4,3.5,f.shirt);bone(g,[s*14,37,4],[s*12,29,10],3.4,2.6,f.skin);part(g,new THREE.BoxGeometry(7,5,4),"#202630",s*10,35,7,.6,.2);}
 part(g,new THREE.CylinderGeometry(3,3.5,6,12),f.skin,0,56,0);part(g,new THREE.SphereGeometry(7.2,20,18),f.skin,0,65,1);
 for(const s of [-1,1]){part(g,new THREE.SphereGeometry(1.4,10,10),f.skin,s*7,65,1);part(g,new THREE.SphereGeometry(.8,8,8),"#171318",s*2.6,66,7);part(g,new THREE.BoxGeometry(2.5,.7,.8),f.hair,s*2.6,68,7);}
 part(g,new THREE.SphereGeometry(7.4,18,12,0,Math.PI*2,0,Math.PI*.52),f.hair,0,69,0);
 if(f.style==="ponytail"){bone(g,[0,67,-5],[0,57,-12],2.3,1.4,f.hair);}
 if(f.style==="twists"){for(let x=-5;x<=5;x+=3)part(g,new THREE.CylinderGeometry(1.1,.8,7,8),f.hair,x,69,1).rotation.z=x*.04;}
 if(f.style==="fade")part(g,new THREE.SphereGeometry(6.8,16,10,0,Math.PI*2,0,Math.PI*.28),f.hair,0,70,0);
 // tactical straps, chest rig, belt pouches and held weapon
 for(const s of [-1,1])part(g,new THREE.BoxGeometry(3,14,2),"#bda06b",s*5,43,6,.5,.4);
 const gun=makeWeapon(w);gun.position.set(7,34,18);g.add(gun);g.userData.gun=gun;g.userData.weapon=w.id;return g;}
function makeScene(canvas,sky){const renderer=new THREE.WebGLRenderer({canvas,antialias:true});const scene=new THREE.Scene();scene.background=new THREE.Color(sky);scene.add(new THREE.HemisphereLight("#fff","#47603a",1));const sun=new THREE.DirectionalLight("#ffe2c2",1.25);sun.position.set(-3,7,5);scene.add(sun);const fill=new THREE.DirectionalLight("#a9bfff",.4);fill.position.set(4,3,-4);scene.add(fill);return{renderer,scene};}
