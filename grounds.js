function buildCamp(){
const scene=S,PI=Math.PI,PLOTX=[-21,-18,-15,-12],tmp=new V()
function Plain({unusedR,unusedM,...params}){return new T.MeshLambertMaterial(params)}
function turnTo(g,a,k){g.rotation.y+=Math.atan2(Math.sin(a-g.rotation.y),Math.cos(a-g.rotation.y))*k}
function canvasTex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.encoding=THREE.LinearEncoding;t.anisotropy=4;return t;}
function noise(g,w,h,n,a){for(let i=0;i<n;i++){g.fillStyle=`rgba(${Math.random()<.5?0:255},${Math.random()<.5?0:255},${Math.random()<.5?0:255},${Math.random()*a})`;g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*3);}
  for(let i=0;i<n/4;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*a})`;g.fillRect(Math.random()*w,Math.random()*h,2,2);}}
const wallImg=document.createElement('canvas');wallImg.width=512;wallImg.height=512;(g=>{
  g.fillStyle='#bdb6a3';g.fillRect(0,0,512,512);noise(g,512,512,6000,.05);
  // vết ố
  for(let i=0;i<10;i++){const x=Math.random()*512,y=Math.random()*250;const gr=g.createRadialGradient(x,y,0,x,y,40+Math.random()*60);gr.addColorStop(0,'rgba(90,80,50,.12)');gr.addColorStop(1,'rgba(90,80,50,0)');g.fillStyle=gr;g.fillRect(0,0,512,512);}
  for(let i=0;i<14;i++){const x=Math.random()*512;g.fillStyle='rgba(80,70,50,.07)';g.fillRect(x,0,2+Math.random()*4,200+Math.random()*120);}
  g.fillStyle='#3f574c';g.fillRect(0,330,512,182);noise(g,512,512,0,0);
  for(let i=0;i<2500;i++){g.fillStyle=`rgba(0,0,0,${Math.random()*.08})`;g.fillRect(Math.random()*512,330+Math.random()*182,2,2);}
  g.fillStyle='#2b3b33';g.fillRect(0,322,512,10);g.fillStyle='#24302a';g.fillRect(0,490,512,22);
  for(let i=0;i<6;i++){g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=1;g.beginPath();let x=Math.random()*512,y=Math.random()*300;g.moveTo(x,y);for(let k=0;k<8;k++){x+=Math.random()*14-7;y+=Math.random()*12;g.lineTo(x,y);}g.stroke();}
})(wallImg.getContext('2d'));
const wallMats={};
function wallMat(len,h){const key=Math.round(len)+'_'+h;if(wallMats[key])return wallMats[key];const t=new THREE.CanvasTexture(wallImg);t.encoding=THREE.LinearEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;
  t.repeat.set(Math.max(1,len/4.8),h/4.8);t.offset.y=0;t.anisotropy=4;return wallMats[key]=new Plain({map:t,unusedR:.92});}
const extImg=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#9d988c';g.fillRect(0,0,w,h);noise(g,w,h,9000,.07);
  for(let y=0;y<h;y+=64){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,y,w,2);}
  for(let i=0;i<20;i++){g.fillStyle='rgba(60,50,30,.08)';g.fillRect(Math.random()*w,0,3+Math.random()*6,h*Math.random());}});
const floorTex=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#7a776f';g.fillRect(0,0,w,h);
  for(let y=0;y<4;y++)for(let x=0;x<4;x++){const v=110+Math.random()*16;g.fillStyle=`rgb(${v},${v-3},${v-10})`;g.fillRect(x*128+2,y*128+2,124,124);}
  noise(g,w,h,8000,.06);g.fillStyle='rgba(40,38,34,.9)';for(let i=0;i<=4;i++){g.fillRect(i*128-2,0,4,h);g.fillRect(0,i*128-2,w,4);}},14,8);
const ceilTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#cfcac0';g.fillRect(0,0,w,h);noise(g,w,h,2000,.05);g.strokeStyle='#8c877d';g.lineWidth=4;g.strokeRect(0,0,w,h);g.strokeRect(0,0,w/2,h/2);g.strokeRect(w/2,h/2,w/2,h/2);},20,10);
const dirtTex=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#8b7558';g.fillRect(0,0,w,h);for(let i=0;i<14000;i++){const v=Math.random();g.fillStyle=v<.5?`rgba(60,45,30,${Math.random()*.25})`:`rgba(170,150,120,${Math.random()*.2})`;g.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*3,2+Math.random()*3);}
  for(let i=0;i<300;i++){g.fillStyle=`rgba(${70+Math.random()*30},${100+Math.random()*40},50,${.3+Math.random()*.4})`;g.fillRect(Math.random()*w,Math.random()*h,1,3+Math.random()*5);}},10,6);
const grassTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#4f6b33';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){g.fillStyle=`rgba(${50+Math.random()*60},${90+Math.random()*70},${30+Math.random()*30},.7)`;g.fillRect(Math.random()*w,Math.random()*h,1,2+Math.random()*4);}},6,6);
const soilTex=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#4a3020';g.fillRect(0,0,w,h);for(let i=0;i<1500;i++){g.fillStyle=`rgba(${Math.random()<.5?20:110},${Math.random()<.5?12:80},${Math.random()<.5?6:50},.35)`;g.fillRect(Math.random()*w,Math.random()*h,2,2);}
  for(let y=8;y<h;y+=21){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,y,w,5);}},1,1);
const concTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#8f8c86';g.fillRect(0,0,w,h);noise(g,w,h,5000,.08);},8,6);

/* ---- HELPERS HÌNH KHỐI ---- */
const colliders=[],wallCols=[],occluders=[];
const matCache={};const M=(c,r=.85,m=0)=>{const k=c+'_'+r+'_'+m;if(!matCache[k]){matCache[k]=new Plain({color:c,unusedR:r,unusedM:m});matCache[k].color.multiplyScalar(1);}return matCache[k];};
const STEEL=M(0x3a3e44,.45,.6);
function box(w,h,d,x,y,z,mat,col=true,parent=scene,shadow=true){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof mat==='number'?M(mat):mat);m.position.set(x,y+h/2,z);
  m.castShadow=shadow;m.receiveShadow=true;parent.add(m);if(col)colliders.push({x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2});return m;}
function cyl(rt,rb,h,x,y,z,mat,seg=12,parent=scene){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),typeof mat==='number'?M(mat):mat);m.position.set(x,y+h/2,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
const WH=4.8;
function wall(x0,z0,x1,z1,h=WH,t=.4,mat){const w=Math.abs(x1-x0)||t,d=Math.abs(z1-z0)||t;
  const m=box(w,h,d,(x0+x1)/2,0,(z0+z1)/2,mat||wallMat(Math.max(w,d),h));occluders.push(m);wallCols.push(colliders[colliders.length-1]);return m;}
function plane(w,d,x,y,z,mat,rx=-Math.PI/2){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);m.rotation.x=rx;m.position.set(x,y,z);m.receiveShadow=true;scene.add(m);return m;}
function textSprite(txt,col='#f08a24',w=1.6,bg='rgba(18,18,20,.78)'){const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');
  x.fillStyle=bg;x.beginPath();x.roundRect?x.roundRect(4,8,248,48,12):x.rect(4,8,248,48);x.fill();x.fillStyle=col;x.font='bold 30px Noto, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,128,33);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.LinearEncoding;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true}));s.scale.set(w,w/4,1);return s;}
function sign(txt,x,y,z,ry=0,w=3){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle='#1e2a24';g.fillRect(0,0,512,128);
  g.strokeStyle='#d9d2bf';g.lineWidth=6;g.strokeRect(8,8,496,112);g.fillStyle='#efe9d8';let fs=54;do{g.font=`bold ${fs}px Noto, sans-serif`;fs-=2;}while(g.measureText(txt).width>450&&fs>20);g.textAlign='center';g.textBaseline='middle';g.fillText(txt,256,68);
  const t=new THREE.CanvasTexture(c);t.encoding=THREE.LinearEncoding;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w/4),new Plain({map:t,unusedR:.6}));m.position.set(x,y,z);m.rotation.y=ry;scene.add(m);return m;}

/* ================= TÒA NHÀ (có mái) x -26..26, z -18..8 ================= */
plane(52,26,0,0,-5,new Plain({map:floorTex,unusedR:.55,unusedM:.05}));
// tường bao tòa nhà
wall(-26,-18,26,-18,WH,.5);wall(-26,-18,-26,8,WH,.5);wall(26,-18,26,8,WH,.5);
wall(-26,8,-2.5,8,WH,.5);wall(2.5,8,26,8,WH,.5);box(5,1.3,.5,0,3.5,8,wallMat(5,1.3),false);
// mặt ngoài nhìn từ sân
function extMat2(len,h){const t=new THREE.CanvasTexture(extImg.image);t.encoding=THREE.LinearEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(len/5,h/5);t.anisotropy=4;return new Plain({map:t,unusedR:.95});}
box(23.5,WH+.4,.05,-14.25,0,8.28,extMat2(23.5,5.2),false);box(23.5,WH+.4,.05,14.25,0,8.28,extMat2(23.5,5.2),false);
// mái + trần
const roof=box(53,.35,26.6,0,WH,-5,M(0x5d5a55,.95),false);occluders.push(roof);
const ceil=plane(52,26,0,WH-.01,-5,new Plain({map:ceilTex,unusedR:.9}),Math.PI/2);
// ống, dầm trần
for(let x=-24;x<=24;x+=8)box(.3,.35,26,x,WH-.36,-5,M(0x6b6760),false,scene,false);
cyl(.12,.12,52,0,0,0,STEEL,8).rotation.z=Math.PI/2;scene.children[scene.children.length-1].position.set(0,WH-.5,-17.4);
// đèn huỳnh quang
const lamps=[],tubes=[];
const tubeMat=new Plain({color:0xffffff,emissive:0xfff4dd,emissiveIntensity:1.2});
[[-20,-12],[-20,3],[20,-12],[20,3],[0,-13],[0,0],[-7,-7],[7,-7],[-20,-4]].forEach(([x,z],i)=>{
  if(i<6){const l=new THREE.PointLight(0xffefd2,1.3,15,2);l.position.set(x,WH-.7,z);scene.add(l);lamps.push(l);}
  box(1.6,.08,.4,x,WH-.2,z,M(0x8a8a8a,.4,.5),false,scene,false);const t=box(1.4,.06,.18,x,WH-.27,z,tubeMat,false,scene,false);tubes.push(t);});
// cửa sổ song sắt cao trên tường sau
const winMat=new THREE.MeshBasicMaterial({color:0xbcd3e6});
for(let i=-3;i<=3;i++){if(i===-3||i===3)continue;const wx=i*7;box(2,1,.06,wx,3.3,-17.72,winMat,false,scene,false);for(let b=-.8;b<=.8;b+=.4)box(.06,1,.08,wx+b,3.3,-17.68,STEEL,false,scene,false);}
[-21,-17,-23].forEach(wx=>{box(1,.8,.06,wx,3.4,-17.72,winMat,false,scene,false);for(let b=-.3;b<=.3;b+=.3)box(.06,.8,.08,wx+b,3.4,-17.68,STEEL,false,scene,false);});

/* --- PHÒNG GIAM 7: x -26..-14, z -18..-6 --- */
wall(-26,-6,-14,-6);
for(let z=-17.8;z<=-6.2;z+=.32){if(z>-13.6&&z<-10.4)continue;cyl(.035,.035,WH,-14,0,z,STEEL,6);}
for(const y of[.15,2.2,WH-.2])box(.12,.1,12,-14,y,-12,STEEL,false,scene,false);
// cửa song sắt mở hé
const gate=new THREE.Group();gate.position.set(-14,0,-13.5);scene.add(gate);
for(let k=0;k<9;k++)cyl(.035,.035,3.4,0,0,k*.32+.15,STEEL,6,gate);box(.08,.1,3,0,.2,1.5,STEEL,false,gate);box(.08,.1,3,0,3.2,1.5,STEEL,false,gate);gate.rotation.y=-1.57;
const cb={x0:-14.15,x1:-13.85};colliders.push({...cb,z0:-18,z1:-13.5},{...cb,z0:-10.5,z1:-6});wallCols.push(colliders[colliders.length-2],colliders[colliders.length-1]);
sign('BUỒNG 7',-13.8,3.3,-12,Math.PI/2,2);
function bunk(x,z,blanket){const fr=M(0x4a5058,.5,.5);
  [[-.5,-1.05],[.5,-1.05],[-.5,1.05],[.5,1.05]].forEach(([dx,dz])=>box(.07,2.3,.07,x+dx,0,z+dz,fr,false,scene,false));
  [.5,1.6].forEach((y,i)=>{box(1.1,.08,2.2,x,y,z,fr,false);box(1,.16,2.08,x,y+.08,z,M(0xd8d2c2,.95),false);
    box(1.02,.06,1.3,x,y+.24,z+.35,M(blanket[i],.95),false,scene,false);box(.7,.12,.38,x,y+.3,z-.8,M(0xeeeae0,.95),false,scene,false);});
  box(.06,.06,.8,x+.5,1.2,z,fr,false,scene,false);
  colliders.push({x0:x-.6,x1:x+.6,z0:z-1.15,z1:z+1.15});}
bunk(-25.2,-16.3,[0x6b7350,0x5a6650]);bunk(-25.2,-12,[0xd9781c,0x6b6a5a]);bunk(-25.2,-7.7,[0x7a5040,0x55606a]);bunk(-19.5,-16.6,[0x4a5a70,0x6b7350]);
// bồn cầu + vách
box(.8,.45,.7,-15.2,0,-17.2,M(0xe6e6e6,.3));box(.6,.5,.15,-15.2,.45,-17.5,M(0xe6e6e6,.3),false);box(1.4,1.3,.08,-15.2,0,-16.3,M(0x8c938c),false);
box(.5,.45,.5,-15.8,0,-7.2,M(0x2f6fa0,.5),false);const mopDeco=cyl(.025,.025,1.4,-15.5,0,-7,0x8a6a3a);mopDeco.rotation.z=.25;
box(1.3,1.2,.55,-17.8,0,-6.5,M(0x6b5a45));for(let i=0;i<5;i++)box(.22,.32,.22,-18.3+i*.25,1.2,-6.5,M([0xd9a441,0xc0392b,0xe8e0c8,0x6a8a4a,0xd9a441][i]),false,scene,false);
// vạch đếm ngày trên tường
const tallyTex=canvasTex(256,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='rgba(40,35,25,.75)';g.lineWidth=3;for(let i=0;i<23;i++){const x=10+i*10+Math.floor(i/5)*6;if(i%5===4){g.beginPath();g.moveTo(x-44,70);g.lineTo(x+4,30);g.stroke();}else{g.beginPath();g.moveTo(x,25);g.lineTo(x+2,75);g.stroke();}}});
const tally=new THREE.Mesh(new THREE.PlaneGeometry(2,1),new THREE.MeshBasicMaterial({map:tallyTex,transparent:true}));tally.position.set(-25.74,1.9,-14);tally.rotation.y=Math.PI/2;scene.add(tally);

/* --- HỐC ĐIỆN THOẠI x -26..-14, z -6..-2 --- */
box(.5,.9,.3,-25.6,1.2,-4,M(0x2f3b4a,.5,.3));box(.12,.35,.12,-25.4,1.4,-4.15,M(0x111111,.4));sign('ĐIỆN THOẠI',-25.7,2.6,-4,Math.PI/2,1.8);
box(.5,.4,1.6,-25.4,0,-2.8,M(0x5a4a3a));

/* --- THƯ VIỆN: x -26..-14, z -2..8 --- */
wall(-26,-2,-14,-2);wall(-14,-2,-14,1.5);wall(-14,4.5,-14,8);
sign('THƯ VIỆN',-13.75,3.3,3,Math.PI/2,2.2);
const bookTex=canvasTex(512,512,(g,w,h)=>{const C=['#8a2a22','#2a4f8a','#3f7a3a','#c9a227','#5a3a7a','#7a5a3a','#2a7a7a','#d9d2bf'];g.fillStyle='#3a2a1a';g.fillRect(0,0,w,h);
  for(let r=0;r<4;r++){let x=4;while(x<w-10){const bw=10+Math.random()*16,bh=88+Math.random()*30;g.fillStyle=C[Math.floor(Math.random()*C.length)];g.fillRect(x,r*128+124-bh,bw-2,bh);g.fillStyle='rgba(255,255,255,.15)';g.fillRect(x+2,r*128+124-bh+10,bw-6,3);x+=bw;}
  g.fillStyle='#5b4a3a';g.fillRect(0,r*128+122,w,8);}});
[0,3.2,6.2].forEach(z=>{box(.6,2.8,2.6,-25.5,0,z-.4+(z===6.2?.3:0),M(0x5b4a3a));const f=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.6),new Plain({map:bookTex}));f.position.set(-25.18,1.42,z-.4+(z===6.2?.3:0));f.rotation.y=Math.PI/2;scene.add(f);});
box(2.6,.06,1.2,-20,.76,4.5,M(0x7a5a3a,.6));[[-21.2,4],[-18.8,4],[-21.2,5],[-18.8,5]].forEach(([x,z])=>box(.06,.76,.06,x,0,z,M(0x5a4030),false,scene,false));colliders.push({x0:-21.3,x1:-18.7,z0:3.9,z1:5.1});
function chair(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;scene.add(g);box(.45,.05,.45,0,.45,0,M(0x5a4030),false,g);box(.45,.5,.05,0,.5,-.22,M(0x5a4030),false,g);
  [[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]].forEach(([a,b])=>box(.04,.45,.04,a,0,b,M(0x3a2a20),false,g,false));}
chair(-20.8,3.3,0);chair(-19.2,3.3,0);chair(-20.8,5.7,Math.PI);chair(-19.2,5.7,Math.PI);
const lamp2=cyl(.15,.2,.05,-20,.82,4.5,0x2a4a2a);

/* --- XƯỞNG: x 14..26, z -18..-6 --- */
wall(14,-6,26,-6);wall(14,-18,14,-13.5);wall(14,-10.5,14,-6);
sign('XƯỞNG LAO ĐỘNG',13.75,3.3,-12,-Math.PI/2,2.8);
[-15.5,-12.5,-9.5].forEach(z=>{[18.2,23].forEach(x=>{box(3,.08,1.2,x,.82,z,M(0x8a6a44,.7),false);[[-1.4,-.5],[1.4,-.5],[-1.4,.5],[1.4,.5]].forEach(([a,b])=>box(.06,.82,.06,x+a,0,z+b,STEEL,false,scene,false));
  colliders.push({x0:x-1.5,x1:x+1.5,z0:z-.6,z1:z+.6});box(.45,.3,.35,x-.5,.9,z,M(0x2f3b4a,.5,.4),false,scene,false);
  for(let k=0;k<4;k++)box(.4,.02,.5,x+.4,.9+k*.025,z,M(0xd9cfa8),false,scene,false);});});
for(let i=0;i<9;i++)box(.6,.5,.6,25.3,(i%3)*.5,-17.3+Math.floor(i/3)*.65,M(0xa07a4a),i%3===0);

/* --- GIẶT ĐỒ + TẮM: x 14..26, z -2..8 --- */
wall(14,-2,26,-2);wall(14,-2,14,1.5);wall(14,4.5,14,8);
sign('GIẶT ĐỒ · NHÀ TẮM',13.75,3.3,3,-Math.PI/2,2.8);
[0,1.6].forEach(z=>{box(.9,.85,1.4,25.4,0,z+.8-.8,M(0x9aa4a8,.3,.2));box(.7,.06,1.1,25.4,.85,z,M(0x4a7890,.2),false,scene,false);cyl(.03,.03,.4,25.8,.85,z,STEEL,6);});
const basket=box(.6,.4,.45,23.4,0,-.6,M(0x9a7a4a),false);
for(let i=0;i<3;i++){const zz=4.8+i*1.15;box(1.6,2.3,.06,25.2,0,zz-.57,M(0x7a9aa8,.4),false);}
box(.06,2.3,3.5,24.4,0,6.4,M(0x7a9aa8,.4),false,scene,true);
[5.4,6.5,7.6].forEach(z=>cyl(.06,.06,.1,25.6,2.5,z,STEEL,8));
colliders.push({x0:24.35,x1:24.45,z0:4.7,z1:5.6});

/* --- SẢNH: căng tin + bàn cán bộ --- */
sign('NHÀ ĂN',0,3.6,-17.7,0,2.4);
box(7,1,1,0,0,-17.2,M(0x9aa0a6,.35,.6));box(7.2,.06,1.1,0,1,-17.2,M(0xc0c4c8,.3,.7),false);
for(let i=0;i<4;i++){box(1.2,.18,.7,-2.4+i*1.6,1.06,-17.2,M(0xb8bcc0,.3,.7),false,scene,false);box(1,.1,.5,-2.4+i*1.6,1.18,-17.2,M([0xd9c9a0,0x6a8a4a,0xc0702a,0xe8e0d0][i],.8),false,scene,false);}
const bowlMat=M(0xd8d8d8,.3,.4);
[[-5,-12.5],[5,-12.5],[-5,-9],[5,-9]].forEach(([x,z])=>{box(4,.06,1.3,x,.76,z,M(0xb7bcc2,.35,.5),false);box(.1,.76,.1,x-1.8,0,z,STEEL,false,scene,false);box(.1,.76,.1,x+1.8,0,z,STEEL,false,scene,false);
  colliders.push({x0:x-2,x1:x+2,z0:z-.65,z1:z+.65});
  [-1,1].forEach(s=>{box(4,.06,.35,x,.44,z+s,M(0x9aa0a6,.4,.5),false,scene,false);box(.06,.44,.06,x-1.8,0,z+s,STEEL,false,scene,false);box(.06,.44,.06,x+1.8,0,z+s,STEEL,false,scene,false);
    colliders.push({x0:x-2,x1:x+2,z0:z+s-.18,z1:z+s+.18});});
  for(let k=0;k<3;k++)cyl(.12,.09,.08,x-1.2+k*1.2,.82,z+(k%2?.35:-.35),bowlMat,10);});
const myBowl=cyl(.13,.1,.09,-5,.82,-13,bowlMat,10);myBowl.visible=false;
const SEAT_ME={x:-5,z:-13.55,ry:0};
// bàn cán bộ
box(2.6,.06,1.2,-6,1,1,M(0x2f4a6a,.5));box(2.6,1,.08,-6,0,.42,M(0x2a3f5a,.6),false);colliders.push({x0:-7.3,x1:-4.7,z0:.4,z1:1.6});
box(.5,.35,.4,-5.4,1.06,1.1,M(0x222222,.4),false,scene,false);box(.35,.04,.25,-6.6,1.06,1,M(0xf0ede6),false,scene,false);
sign('CÁN BỘ TRỰC',-6,2.6,.36,Math.PI,2);
const vnFlagTex=canvasTex(300,200,(g,w,h)=>{g.fillStyle='#da251d';g.fillRect(0,0,w,h);g.fillStyle='#ffff00';g.beginPath();const cx=w/2,cy=h/2,R=h*.3,r=R*.382;
  for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,rr=i%2?r:R;g.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);}g.closePath();g.fill();});
const wallFlag=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1),new Plain({map:vnFlagTex,unusedR:.85,side:THREE.DoubleSide}));wallFlag.position.set(-6,3.1,7.73);wallFlag.rotation.y=PI;scene.add(wallFlag);
// biển nội quy
const rulesTex=canvasTex(256,320,(g,w,h)=>{g.fillStyle='#f2ecd8';g.fillRect(0,0,w,h);g.fillStyle='#8a1f1f';g.font='bold 26px sans-serif';g.textAlign='center';g.fillText('NỘI QUY',w/2,40);
  g.fillStyle='#333';g.font='15px sans-serif';g.textAlign='left';['1. Chấp hành giờ giấc','2. Lao động đầy đủ','3. Giữ gìn vệ sinh','4. Không đánh nhau','5. Không tàng trữ đồ cấm','6. Tôn trọng cán bộ'].forEach((s,i)=>g.fillText(s,24,90+i*34));});
const rules=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.5),new Plain({map:rulesTex}));rules.position.set(-9,1.9,-17.72);scene.add(rules);
stripe=(x,z,w,d,c=0xc9a227)=>plane(w,d,x,.012,z,new Plain({color:c,unusedR:.8}));
var stripe;
stripe(0,-4.5,28,.12);stripe(0,6.5,5,.12);

/* ================= SÂN NGOÀI TRỜI MỞ RỘNG x -42..42, z -20..46 ================= */
const dirtTex2=dirtTex.clone();dirtTex2.needsUpdate=true;dirtTex2.repeat.set(17,13);
plane(85,67,0,-.01,13,new Plain({map:dirtTex2,unusedR:1}));
plane(10,8,0,0.006,22,new Plain({map:concTex,unusedR:.9}));
// lối đi bê tông
plane(3,40,0,.004,27,new Plain({map:concTex,unusedR:.9}));
plane(80,2.5,0,.004,10.5,new Plain({map:concTex,unusedR:.9}));
plane(2.5,30,-28.2,.004,-4,new Plain({map:concTex,unusedR:.9}));
plane(2.5,30,28.2,.004,-4,new Plain({map:concTex,unusedR:.9}));
// tường rào cao 5.5m
const OH=5.5,XW=42.5,ZN=-20.5,ZS=46.5;
wall(-XW,ZN,-XW,ZS,OH,.5,extMat2(67,OH));wall(XW,ZN,XW,ZS,OH,.5,extMat2(67,OH));wall(-XW,ZS,XW,ZS,OH,.5,extMat2(85,OH));wall(-XW,ZN,XW,ZN,OH,.5,extMat2(85,OH));
const wireMat=M(0x777777,.4,.7);
function wire(x0,z0,x1,z1){const L=Math.hypot(x1-x0,z1-z0),n=Math.floor(L/1.2);const geo=new THREE.TorusGeometry(.28,.025,4,10);for(let i=0;i<=n;i++){const t=i/n;const m=new THREE.Mesh(geo,wireMat);m.position.set(x0+(x1-x0)*t,OH+.3,z0+(z1-z0)*t);m.rotation.y=x0===x1?Math.PI/2:0;scene.add(m);}}
wire(-XW,ZN,-XW,ZS);wire(XW,ZN,XW,ZS);wire(-XW,ZS,XW,ZS);wire(-XW,ZN,XW,ZN);
// cây ngoài rào
const leaf=M(0x3f6a35,.9),trunk=M(0x5a4030,.9);const coneG=new THREE.ConeGeometry(2,5,7);
for(let i=0;i<40;i++){const side=i%4;let x,z;if(side===0){x=-48+Math.random()*96;z=49+Math.random()*8;}else if(side===1){x=-46-Math.random()*7;z=-22+Math.random()*68;}else if(side===2){x=46+Math.random()*7;z=-22+Math.random()*68;}else{x=-48+Math.random()*96;z=-23-Math.random()*7;}
  const s=1+Math.random()*.8;cyl(.25*s,.35*s,3*s,x,0,z,trunk,6);const c=new THREE.Mesh(coneG,leaf);c.scale.setScalar(s);c.position.set(x,3*s+2.2*s,z);c.castShadow=true;scene.add(c);}
// tháp canh
function makeTower(x,z,ry){const tower=new THREE.Group();tower.position.set(x,0,z);tower.rotation.y=ry;scene.add(tower);
  [[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2]].forEach(([a,b])=>box(.2,7,.2,a,0,b,STEEL,false,tower));
  box(3.2,.2,3.2,0,7,0,M(0x5a5248),false,tower);box(3.2,1.1,.1,0,7.2,-1.55,M(0x6a6258),false,tower);box(.1,1.1,3.2,-1.55,7.2,0,M(0x6a6258),false,tower);
  box(3.6,.15,3.6,0,9.3,0,M(0x3a3530),false,tower);[[-1.5,-1.5],[1.5,-1.5],[-1.5,1.5],[1.5,1.5]].forEach(([a,b])=>box(.08,2.1,.08,a,7.2,b,STEEL,false,tower,false));
  for(let k=0;k<7;k++)box(1,.06,.25,1.6,k*1,0,STEEL,false,tower,false);
  colliders.push({x0:x-1.4,x1:x+1.4,z0:z-1.4,z1:z+1.4});return tower;}
makeTower(38.5,42.5,0);makeTower(-38.5,-16.5,PI);
const spot=new THREE.SpotLight(0xfff4d8,0,60,.3,.5,1.1);spot.position.set(38.5,8.4,42.5);scene.add(spot);scene.add(spot.target);
const spot2=new THREE.SpotLight(0xfff4d8,0,60,.3,.5,1.1);spot2.position.set(-38.5,8.4,-16.5);scene.add(spot2);scene.add(spot2.target);
// cửa ra sân
sign('SÂN SINH HOẠT',0,4.2,8.32,0,2.6);
// sân bóng rổ
box(.15,3.2,.15,0,0,26.4,STEEL);box(1.6,1,.06,0,3,26.3,M(0xeeeeee,.5),false);const rim=new THREE.Mesh(new THREE.TorusGeometry(.25,.02,6,16),M(0xd9541c,.4,.5));rim.rotation.x=Math.PI/2;rim.position.set(0,3.05,25.95);scene.add(rim);
const ball=new THREE.Mesh(new THREE.SphereGeometry(.13,12,10),M(0xd96a1c,.7));ball.position.set(1.5,.13,22);ball.castShadow=true;scene.add(ball);
// ghế đá
[[-4,13.6],[4,13.6],[-4,32],[4,32]].forEach(([x,z])=>{box(2,.08,.5,x,.45,z,M(0x8f8c86,.9));box(.3,.45,.4,x-.7,0,z,M(0x7a7770),false);box(.3,.45,.4,x+.7,0,z,M(0x7a7770),false);});
// nhà kho dụng cụ
box(3,2.6,3,-22,0,26,M(0x7a6a55,.9));const shedRoof=box(3.4,.15,3.4,-22,2.6,26,M(0x4a3a30),false);shedRoof.rotation.z=.08;
box(1,1.9,.05,-22,0,27.52,M(0x5a4a3a),false,scene,false);
// góc khuất (hàng lậu) – cuối sân phía tây
box(1,1,1,-41.2,0,43.5,M(0x6a5a3a));box(.9,.8,.9,-41.1,1,43.3,M(0x5a4a2a),false);box(1,1,1,-40,0,45.2,M(0x6a5a3a));box(1.2,1.5,1,-41.3,0,41.6,M(0x5a5a5a,.6,.3));
for(let i=0;i<6;i++){const b=cyl(.3,.3,.9,-37+i*.7,0,45.6,M(0x3a5a7a,.6,.3),10);}
// vườn rau
plane(13,7,-16.5,.008,20,new Plain({map:grassTex,unusedR:1}));
const fenceMat=M(0xa88a5a,.9);
function fence(segs,h=.9){segs.forEach(([a,b,c,d])=>{const w=Math.abs(c-a)||.08,dd=Math.abs(d-b)||.08;
  box(w,.06,dd,(a+c)/2,h*.83,(b+d)/2,fenceMat,true,scene,false);box(w,.06,dd,(a+c)/2,h*.4,(b+d)/2,fenceMat,false,scene,false);
  const L=Math.max(w,dd);for(let i=0;i<=L;i+=1)box(.08,h,.08,a+(c-a)*(i/L),0,b+(d-b)*(i/L),fenceMat,false,scene,false);});}
fence([[-23,16.5,-17.3,16.5],[-15.7,16.5,-10,16.5],[-23,23.5,-10,23.5],[-23,16.5,-23,23.5],[-10,16.5,-10,23.5]]);
const sproutMat=M(0x6fb43c,.8),sproutMat2=M(0x3f8f2a,.8);
const plotMeshes=PLOTX.map(x=>{const soil=box(2,.18,3,x,0,20,new Plain({map:soilTex,unusedR:1,color:0xffffff}),false);
  const g=new THREE.Group();g.position.set(x,.18,20);scene.add(g);const sprouts=[];
  for(let i=0;i<12;i++){const s=new THREE.Group();s.position.set(((i%3)-1)*.55,0,(Math.floor(i/3)-1.5)*.65);
    for(let k=0;k<3;k++){const l=new THREE.Mesh(new THREE.ConeGeometry(.07,.45,4),sproutMat);l.position.y=.2;l.rotation.z=(k-1)*.5;l.rotation.y=k*2;l.castShadow=true;s.add(l);}
    g.add(s);sprouts.push(s);}return{soil,g,sprouts};});
box(9,.16,1.2,-16.5,0,22.6,new Plain({map:soilTex}),false);
for(let i=0;i<14;i++){const c=new THREE.Mesh(new THREE.SphereGeometry(.18,6,5),M(0x5f9a3a,.9));c.scale.y=.7;c.position.set(-20.5+i*.6,.28,22.6);c.castShadow=true;scene.add(c);}
cyl(.15,.17,.3,-10.6,0,17,M(0x3a6aa0,.4,.4),10);
// dây phơi
[[8.5,14],[15.5,14]].forEach(([x,z])=>{box(.1,2.3,.1,x,0,z,STEEL);box(.6,.06,.06,x,2.2,z,STEEL,false,scene,false);});
[-.2,.2].forEach(o=>{const r=cyl(.012,.012,7,0,0,0,M(0xdddddd),4);r.rotation.z=Math.PI/2;r.position.set(12,2.2,14+o);});
const clothesG=new THREE.Group();scene.add(clothesG);
[[9.6,0xd9781c,'s'],[10.6,0xd9781c,'p'],[11.6,0xe8e4d8,'s'],[12.6,0xd9781c,'s'],[13.6,0x4a5a7a,'p'],[14.6,0xe8e4d8,'s']].forEach(([x,c,t])=>{
  const m=new THREE.Mesh(t==='s'?new THREE.PlaneGeometry(.75,.8):new THREE.PlaneGeometry(.55,1.1),new Plain({color:c,side:THREE.DoubleSide,unusedR:.95}));
  m.position.set(x,2.2-(t==='s'?.4:.55),13.8);m.castShadow=true;clothesG.add(m);});
// khu tập
box(.5,.45,1.4,13,0,25.5,M(0x2a2a2a,.6));
[[12.4,24.2],[13.6,24.2]].forEach(([x,z])=>box(.08,1.5,.08,x,0,z,STEEL,false,scene,false));
const rackBar=cyl(.03,.03,1.8,0,0,0,M(0xaaaaaa,.3,.8),8);rackBar.rotation.z=Math.PI/2;rackBar.position.set(13,1.45,24.2);
[-.8,.8].forEach(o=>{const p=cyl(.3,.3,.1,0,0,0,M(0x1a1a1a,.5,.4),16);p.rotation.z=Math.PI/2;p.position.set(13+o,1.45,24.2);});
[[18,24],[20,24]].forEach(([x,z])=>box(.12,2.6,.12,x,0,z,STEEL));const pbar=cyl(.035,.035,2.1,0,0,0,M(0xaaaaaa,.3,.8),8);pbar.rotation.z=Math.PI/2;pbar.position.set(19,2.45,24);
plane(2,3,16.5,.015,27.5,new Plain({color:0x3a4a5a,unusedR:.95}));
sign('KHU TẬP',16.5,1.2,22.2,Math.PI,1.6);box(.1,1.2,.1,16.5,0,22.2,STEEL,false,scene,false);

/* ---- NHÀ NHỎ (y tế, thăm gặp, biệt giam) ---- */
const sideLamps=[];
function smallBuilding(x0,x1,z0,z1,door,h=4.2){
  const gap=(a,b,c,w,fn)=>{if(c===null){fn(a,b);return;}fn(a,c-w/2);fn(c+w/2,b);};
  const W=(xa,za,xb,zb)=>wall(xa,za,xb,zb,h,.4);
  gap(z0,z1,door.side==='W'?door.c:null,door.w,(a,b)=>W(x0,a,x0,b));
  gap(z0,z1,door.side==='E'?door.c:null,door.w,(a,b)=>W(x1,a,x1,b));
  gap(x0,x1,door.side==='N'?door.c:null,door.w,(a,b)=>W(a,z0,b,z0));
  gap(x0,x1,door.side==='S'?door.c:null,door.w,(a,b)=>W(a,z1,b,z1));
  const cx=(x0+x1)/2,cz=(z0+z1)/2,w=x1-x0,d=z1-z0;
  const rf=box(w+.6,.3,d+.6,cx,h,cz,M(0x5d5a55,.95),false);occluders.push(rf);
  plane(w,d,cx,h-.01,cz,new Plain({map:ceilTex,unusedR:.9}),Math.PI/2);
  const ft=floorTex.clone();ft.needsUpdate=true;ft.repeat.set(w/3.6,d/3.6);plane(w,d,cx,.005,cz,new Plain({map:ft,unusedR:.55}));
  const l=new THREE.PointLight(0xffefd2,1,14,2);l.position.set(cx,h-.7,cz);scene.add(l);sideLamps.push(l);
  box(1.6,.08,.4,cx,h-.2,cz,M(0x8a8a8a,.4,.5),false,scene,false);box(1.4,.06,.18,cx,h-.27,cz,tubeMat,false,scene,false);
  if(door.side==='W'||door.side==='E'){const x=door.side==='W'?x0:x1;box(.42,h-2.6,door.w,x,2.6,door.c,wallMat(door.w,h-2.6),false);}
  else{const z=door.side==='N'?z0:z1;box(door.w,h-2.6,.42,door.c,2.6,z,wallMat(door.w,h-2.6),false);}
}
/* --- TRẠM Y TẾ: x -40..-30, z -14..-2 --- */
smallBuilding(-40,-30,-14,-2,{side:'E',c:-8,w:2.2});
sign('TRẠM Y TẾ',-29.75,3.2,-8,Math.PI/2,2.2);
const redCross=box(.6,.18,.05,-29.75,3.9,-8,M(0xc0282d),false,scene,false);redCross.rotation.y=Math.PI/2;const rc2=box(.18,.6,.05,-29.75,3.6,-8,M(0xc0282d),false,scene,false);rc2.rotation.y=Math.PI/2;
const INF_BEDS=[[-38.6,-12.4],[-38.6,-9.2],[-38.6,-6]];
INF_BEDS.forEach(([x,z])=>{box(2.1,.55,1,x,0,z,M(0xd8d8d8,.4,.3));box(1.9,.14,.9,x,.55,z,M(0xf2f2f2,.95),false);box(.5,.12,.6,x-.75,.69,z,M(0xffffff,.95),false,scene,false);box(1,.06,.92,x+.35,.69,z,M(0x8ab0c8,.9),false,scene,false);
  box(.05,1.6,.05,x+1.2,0,z-.4,STEEL,false,scene,false);box(.3,.4,.1,x+1.2,1.4,z-.4,M(0xdde8f0,.3),false,scene,false);});
INF_BEDS.forEach(([x,z])=>{});
const BEDPOSE_INF={x:-38.6,z:-9.2,y:.48,ry:-PI/2};
box(.6,2,1.6,-39.6,0,-3.2,M(0xe8ece8,.4,.3));for(let i=0;i<3;i++)box(.04,.5,1.4,-39.28,.3+i*.55,-3.2,M(0xb8c8c8,.2,.4),false,scene,false);
box(1.4,.8,.7,-34,0,-13.3,M(0xd8d8d8,.4,.3));box(.4,.25,.3,-34.3,.8,-13.3,M(0x333333),false,scene,false);
const stripeR=plane(.3,1.5,-34.8,.02,-6,new Plain({color:0x2e8b57}));
/* --- PHÒNG THĂM GẶP: x -40..-30, z 0..12 --- */
smallBuilding(-40,-30,0,12,{side:'E',c:6,w:2.2});
sign('PHÒNG THĂM GẶP',-29.75,3.2,6,Math.PI/2,2.6);
box(.3,1,12,-35,0,6,M(0x9a8a70,.6));// quầy ngăn
const glass=new THREE.Mesh(new THREE.PlaneGeometry(12,2),new Plain({color:0xbfe0ee,transparent:true,opacity:.22,unusedR:.05,unusedM:.3,side:THREE.DoubleSide}));glass.position.set(-35,2,6);glass.rotation.y=PI/2;scene.add(glass);
for(let z=.6;z<=11.4;z+=2.7)if(Math.abs(z-6)>.2)box(.12,2,.08,-35,1,z,STEEL,false,scene,false);
colliders.push({x0:-35.2,x1:-34.8,z0:0,z1:12});
const VISIT_Z=[2.4,6,9.6];
VISIT_Z.forEach(z=>{cyl(.22,.2,.45,-33.9,0,z,M(0x3a5a7a,.6),10);cyl(.22,.2,.45,-36.2,0,z,M(0x3a5a7a,.6),10);box(.12,.3,.1,-34.95,1.3,z+.5,M(0x111111,.4),false,scene,false);box(.12,.3,.1,-35.05,1.3,z+.5,M(0x111111,.4),false,scene,false);
  [-.6,.6].forEach(o=>box(.3,1.6,.04,-34.2,1,z+o*1.2,M(0x8a7a60),false,scene,false));});
const VISIT_POSE={x:-33.9,z:6,ry:-PI/2,y:0};
/* --- KHU BIỆT GIAM: x 30..40, z -14..2 --- */
smallBuilding(30,40,-14,2,{side:'W',c:-6,w:2.2},4);
sign('KHU BIỆT GIAM',29.75,3.1,-6,-Math.PI/2,2.6);
// 3 xà lim dọc tường đông
wall(35.5,-14,35.5,-12.2,4);wall(35.5,-10.8,35.5,-7.2,4);wall(35.5,-5.8,35.5,-1.7,4);wall(35.5,-.3,35.5,2,4);
wall(35.5,-9,40,-9,4);wall(35.5,-4,40,-4,4);
const soliDoors=[];
[-9,-4,1].forEach((zc,i)=>{const zz=[-9,-4,1][i];});
[[-9.0],[-4.0],[1.0]].forEach(([dz],i)=>{});
const CELLS=[{z:-11.5,dz:-9},{z:-6.5,dz:-4},{z:-1.5,dz:1}];
CELLS.forEach((c,i)=>{const g=new THREE.Group();const doorZ=[-12.2,-7.2,-1.7][i]+.7;g.position.set(35.5,0,doorZ-.7);scene.add(g);
  if(i===0){for(let k=0;k<7;k++)cyl(.025,.025,2.4,0,0,.08+k*.17,STEEL,6,g);box(.1,.08,1.2,0,.2,.6,STEEL,false,g);box(.1,.08,1.2,0,2.3,.6,STEEL,false,g);box(.1,.08,1.2,0,1.2,.6,STEEL,false,g);}
  else{box(.15,2.4,1.2,0,0,.6,M(0x4a4e52,.5,.6),false,g);box(.17,.25,.5,0,1.6,.6,M(0x111111,.3),false,g,false);
  for(let k=-1;k<=1;k++)box(.18,.25,.03,0,1.6,.6+k*.15,STEEL,false,g,false);}
  g.scale.z=1.4/1.2;const col={x0:35.35,x1:35.65,z0:doorZ-.7,z1:doorZ+.7};colliders.push(col);wallCols.push(col);soliDoors.push({g,col,closed:col.x0});});
CELLS.forEach(c=>{box(2.2,.45,.9,38.8,0,c.z-1.2,M(0x8a8780,.9));box(.6,.4,.5,39.4,0,c.z+1.6,M(0xbdbdbd,.4));
  box(.8,.4,.05,39.75,3,c.z,M(0x6a7a8a),false,scene,false);for(let b=-.3;b<=.3;b+=.15)box(.04,.4,.06,39.73,3,c.z+b,STEEL,false,scene,false);});
const SOLI_CELL={x:37.6,z:-6.5};const SOLI_OUT={x:28.6,z:-6};
const soliLamp=new THREE.PointLight(0xc8d0ff,.35,6,2);soliLamp.position.set(37.6,3.4,-6.5);scene.add(soliLamp);
/* --- TRẠI CHĂN NUÔI: x 30..40, z 14..32 --- */
plane(10,18,35,.006,23,new Plain({map:dirtTex,color:0x9a8a70,unusedR:1}));
fence([[30,14,30,21.6],[30,23.4,30,32],[30,14,40,14],[30,32,40,32],[40,14,40,32],[31.8,23,40,23]],1);
sign('TRẠI CHĂN NUÔI',29.8,1.6,26,-Math.PI/2,2.4);box(.1,1.6,.1,29.8,0,25,STEEL,false,scene,false);
// chuồng heo: z 14..23, gà: 23..32
box(4,2.2,.1,37,0,14.3,M(0x7a6a55),false);const pigRoof=box(4.4,.12,3,37,2.2,15.6,M(0x5a4a3a),false);pigRoof.rotation.x=-.12;
box(3,.4,.6,34,0,21.5,M(0x6a6a6a,.6,.3));box(2.8,.06,.45,34,.38,21.5,M(0x7a5a30),false,scene,false);
box(3,1.6,2.4,38,0,30.4,M(0x8a6a44));const coopRoof=box(3.4,.12,2.8,38,1.6,30.4,M(0x5a3a2a),false);coopRoof.rotation.z=.15;
box(.5,.06,1.5,35,.02,26,M(0xd9c890),false,scene,false);
const nests=[];for(let i=0;i<3;i++){const n=box(.5,.3,.5,37+i*.6-.6,0,28.9,M(0xc9a96a),false,scene,false);const egg=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),M(0xf5efe0,.6));egg.scale.y=1.3;egg.position.set(37+i*.6-.6,.34,28.9);scene.add(egg);nests.push(egg);}
// con vật
const animals=[];
function makePig(){const g=new THREE.Group();const pink=M(0xe6a3a0,.8);
  const b=new THREE.Mesh(new THREE.SphereGeometry(.45,12,10),pink);b.scale.set(.85,.75,1.3);b.position.y=.5;g.add(b);
  const h=new THREE.Mesh(new THREE.SphereGeometry(.28,10,8),pink);h.position.set(0,.58,.6);g.add(h);
  const sn=cyl(.11,.12,.12,0,0,0,M(0xd98a88,.7),10,g);sn.rotation.x=PI/2;sn.position.set(0,.55,.86);
  [[-.1],[.1]].forEach(([x])=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.03,6,5),M(0x111111));e.position.set(x,.68,.82);g.add(e);const ear=new THREE.Mesh(new THREE.ConeGeometry(.08,.14,4),pink);ear.position.set(x*1.6,.84,.55);ear.rotation.x=.4;g.add(ear);});
  const legs=[];[[-.2,-.35],[.2,-.35],[-.2,.35],[.2,.35]].forEach(([x,z])=>{const l=cyl(.07,.07,.3,x,0,z,pink,6,g);legs.push(l);});
  g.traverse(m=>{if(m.isMesh)m.castShadow=true;});scene.add(g);return{g,legs,kind:'pig'};}
function makeChicken(){const g=new THREE.Group();const c=Math.random()<.5?0xf2efe6:0xa0602a;
  const b=new THREE.Mesh(new THREE.SphereGeometry(.16,10,8),M(c,.9));b.scale.set(.9,.9,1.2);b.position.y=.28;g.add(b);
  const head=new THREE.Group();head.position.set(0,.44,.14);g.add(head);
  const h=new THREE.Mesh(new THREE.SphereGeometry(.08,8,6),M(c,.9));head.add(h);
  const cm=box(.03,.06,.08,0,.06,0,M(0xc0282d),false,head,false);const bk=new THREE.Mesh(new THREE.ConeGeometry(.025,.07,4),M(0xe0a020));bk.rotation.x=PI/2;bk.position.set(0,0,.09);head.add(bk);
  const tail=new THREE.Mesh(new THREE.ConeGeometry(.07,.16,5),M(c,.9));tail.position.set(0,.36,-.18);tail.rotation.x=-.8;g.add(tail);
  [-.05,.05].forEach(x=>box(.02,.16,.02,x,0,0,M(0xe0a020),false,g,false));
  g.traverse(m=>{if(m.isMesh)m.castShadow=true;});scene.add(g);return{g,head,kind:'chicken'};}
for(let i=0;i<3;i++){const p=makePig();p.g.position.set(32+Math.random()*6,0,16+Math.random()*5);p.area=[30.8,39.2,15.8,22.2];p.t=Math.random()*5;p.target=p.g.position.clone();animals.push(p);}
for(let i=0;i<6;i++){const c=makeChicken();c.g.position.set(32+Math.random()*6,0,24+Math.random()*6);c.area=[30.6,39.4,23.6,31.4];c.t=Math.random()*5;c.target=c.g.position.clone();animals.push(c);}
function tickAnimals(dt,T){for(const a of animals){a.t-=dt;const p=a.g.position;
  if(a.t<=0){a.t=2+Math.random()*5;a.target.set(a.area[0]+Math.random()*(a.area[1]-a.area[0]),0,a.area[2]+Math.random()*(a.area[3]-a.area[2]));}
  tmp.subVectors(a.target,p);const d=tmp.length();const sp=a.kind==='pig'?.6:1.1;
  if(d>.15){tmp.normalize();p.x+=tmp.x*sp*dt;p.z+=tmp.z*sp*dt;turnTo(a.g,Math.atan2(tmp.x,tmp.z),.08);
    if(a.legs)a.legs.forEach((l,i)=>l.rotation.x=Math.sin(T*10+i*PI)*.4);else a.g.position.y=Math.abs(Math.sin(T*14))*.03;}
  else if(a.head){a.head.rotation.x=Math.max(0,Math.sin(T*6+a.t))*.9;}}}

/* --- LỚP HỌC (phòng giáo dục): x -40..-30, z 16..27 --- */
smallBuilding(-40,-30,16,27,{side:'E',c:21.5,w:2.2});
sign('PHÒNG GIÁO DỤC',-29.75,3.2,21.5,PI/2,2.6);
const boardTex=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#2c4a3a';g.fillRect(0,0,w,h);for(let i=0;i<3000;i++){g.fillStyle=`rgba(255,255,255,${Math.random()*.03})`;g.fillRect(Math.random()*w,Math.random()*h,3,2);}
  g.fillStyle='rgba(240,240,230,.92)';g.font='bold 34px "Noto", sans-serif';g.fillText('Bài 3: Vần "an – ang"',30,56);g.font='30px "Noto", sans-serif';
  g.fillText('b + an = ban     b + ang = bang',30,116);g.fillText('Con ngoan – Ánh nắng – Mẹ hiền',30,170);g.font='italic 22px sans-serif';g.fillText('"Học để làm người tử tế"',30,224);});
box(.08,1.5,4.2,-39.78,.95,21.5,M(0x5a4030),false,scene,false);
const boardPlane=new THREE.Mesh(new THREE.PlaneGeometry(4,1.4),new Plain({map:boardTex,unusedR:.85}));boardPlane.position.set(-39.7,1.7,21.5);boardPlane.rotation.y=PI/2;scene.add(boardPlane);
box(.1,.06,4.1,-39.65,.98,21.5,M(0x6a5030),false,scene,false);
box(1.2,.8,.7,-38.1,0,23.4,M(0x6a5030));
const desks=[];[[-35.6,19],[-35.6,21.5],[-35.6,24],[-33,19],[-33,21.5],[-33,24]].forEach(([x,z])=>{box(.6,.06,1.6,x,.72,z,M(0x8a6a44,.7),false);box(.05,.72,1.5,x+.27,0,z,M(0x5a4030),false,scene,false);colliders.push({x0:x-.32,x1:x+.32,z0:z-.8,z1:z+.8});desks.push([x,z]);
  box(.4,.45,1.4,x+.75,0,z,M(0x5a4030),false,scene,false);});
/* --- NHÀ BẾP: x -40..-30, z 30..40 --- */
smallBuilding(-40,-30,30,40,{side:'E',c:35,w:2.2});
sign('NHÀ BẾP',-29.75,3.2,35,PI/2,2);
box(1.2,.9,8,-39.3,0,35,M(0x8a8f96,.4,.6));
const pots=[];[32.5,35,37.5].forEach(z=>{box(.9,.12,.9,-39.3,.9,z,M(0x222222,.5,.4),false,scene,false);const p=cyl(.42,.38,.6,-39.3,1.02,z,M(0x9aa0a8,.25,.85),18);pots.push(p);
  const fire=new THREE.PointLight(0xff8a3a,.0,3,2);fire.position.set(-39.3,.95,z);scene.add(fire);});
box(4,.9,.8,-33,0,39.4,M(0x9aa0a6,.35,.6));for(let i=0;i<6;i++)box(.4,.25,.3,-34.5+i*.6,.9,39.4,M([0xd9c9a0,0x6a8a4a,0xc0702a][i%3],.8),false,scene,false);
for(let i=0;i<5;i++)cyl(.3,.3,.8,-31,0,31+i*.7,M(0xb08a5a,.9),12);
// hơi nước bốc lên từ nồi
const steamTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'rgba(255,255,255,.5)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);})();
const steams=[];for(let i=0;i<18;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:steamTex,transparent:true,depthWrite:false}));s.userData={pot:i%3,t:Math.random()*2};scene.add(s);steams.push(s);}
function tickSteam(dt){for(const s of steams){s.userData.t+=dt*.5;const k=s.userData.t%1;const z=[32.5,35,37.5][s.userData.pot];s.position.set(-39.3+Math.sin(s.userData.t*3)*.1,1.7+k*1.6,z);s.scale.setScalar(.3+k*.7);s.material.opacity=(1-k)*.55;}}
// đèn lồng Trung thu (hiện vào ngày lễ)
const lanterns=new THREE.Group();scene.add(lanterns);lanterns.visible=false;
for(let i=0;i<14;i++){const x=-12+i*2,z=11.5+Math.sin(i)*.3;const c=[0xd9341c,0xf0b020,0xd9341c,0x3a8ad9][i%4];const l=new THREE.Mesh(new THREE.SphereGeometry(.22,12,10),new Plain({color:c,emissive:c,emissiveIntensity:.9}));l.scale.y=1.2;l.position.set(x,3.3,z);lanterns.add(l);}
const lanternRope=cyl(.01,.01,28,0,0,0,M(0x333333),4);lanternRope.rotation.z=PI/2;lanternRope.position.set(1,3.6,11.5);lanterns.add(lanternRope);
const worldMat=new Plain({vertexColors:true,unusedR:.84});
function packParts(parent,parts,mat,shadow){
  const p=[],n=[],c=[],idx=[],v=new THREE.Vector3(),nm=new THREE.Matrix3();
  for(const m of parts){
    m.updateMatrix();nm.getNormalMatrix(m.matrix);
    const a=m.geometry.attributes,base=p.length/3,col=m.material.color;
    for(let i=0;i<a.position.count;i++){
      v.fromBufferAttribute(a.position,i).applyMatrix4(m.matrix);p.push(v.x,v.y,v.z);
      v.fromBufferAttribute(a.normal,i).applyNormalMatrix(nm);n.push(v.x,v.y,v.z);c.push(col.r,col.g,col.b);
    }
    const ix=m.geometry.index;
    for(let i=0;i<(ix?ix.count:a.position.count);i++)idx.push(base+(ix?ix.getX(i):i));
    parent.remove(m);
  }
  const geom=new THREE.BufferGeometry();
  for(const [key,data] of [['position',p],['normal',n],['color',c]])geom.setAttribute(key,new THREE.Float32BufferAttribute(data,3));
  geom.setIndex(idx);const mesh=new THREE.Mesh(geom,mat);mesh.castShadow=shadow;mesh.receiveShadow=true;parent.add(mesh);
}
for(let a of [...scene.children])if(a.isLight)scene.remove(a)
for(let [x,z] of desks.map(d=>[d.x,d.z]))if(Number.isFinite(x))block(x,z,.6,1.5)
for(let z of [-15.5,-12.5,-9.5])for(let x of [18.2,23])block(x,z,3,1.2)
for(let [x,z] of [[-20,4.5],[-18,-6.5]])block(x,z,2.6,1.2)
for(let c of colliders)block((c.x0+c.x1)/2,(c.z0+c.z1)/2,c.x1-c.x0,c.z1-c.z0)
for(let x of [-24,-9,9,24]){for(let z of [11,43]){tree(x,z,1.2);block(x,z,.42,.42)}}
for(let z of [16,27,34])tree(-28.9,z,1.1)
for(let i=0;i<3;i++){let g=group(-17+i*4,0,37);obj(g,wood,0,.49,0,3.3,.11,.53);for(let x of [-1,1])obj(g,steel,x,.24,0,.13,.48,.48);block(-17+i*4,37,3.3,.53)}
for(let x of [10,35]){
 for(let z of [36,42])box(.12,2.2,.12,x,0,z,ivory,false)
 box(.12,.13,6.15,x,2.2,39,ivory,false)
 box(.075,.02,10,x,.018,39,ivory,false)
}
for(let z of [34,44])box(25,.02,.075,22.5,.018,z,ivory,false)
box(.075,.02,10,22.5,.018,39,ivory,false)
orb(S,ivory,22.5,.15,39,.31,.31,.31)
for(let z of [11.1,32.9]){
 for(let i=0;i<16;i++){let pos=-21+i*2.8
 cyl(.094,.11,.255,pos,3.86+Math.pow(i-8,2)*.008,z,i%3===1?0xe3a749:0xb74127,10)}
}
sign('ĐIỂM DANH',-5,3.18,7.64,Math.PI,3.1)

sign('CỔNG CHÍNH',0,3.67,46.14,Math.PI,4)
for(let x of [-2.5,2.5])box(.5,4.12,.55,x,0,45.98,ivory)
box(4.52,3.27,.25,0,0,46,0x2a463d)
for(let i=-8;i<=8;i++)box(.046,3.3,.06,i*.26,0,45.85,steel,false)
pages(-17.84,1.26,-6.48);pages(-20.93,.838,4.42);pages(-19.26,.838,4.41);pages(18.2,.925,-9.46)
radio(18.2,.91,-12.5);pages(-34.94,1.02,4.6)
for(let i=0;i<5;i++)cy(S,ivory,-33+i*.24,1.3,39.37,.22,.04)
for(let j=0;j<2;j++){let g=group(-21+j*6,0,12);obj(g,wood,0,1.36,0,.13,2.72,.13);note(g,label(j?'BẾP     •     LỚP HỌC':'VƯỜN RAU     •     Y TẾ','#2c5044','#ffeecb',54),0,2.1,0,2.85,.55,Math.PI)}
Object.assign(targets,{
 letter:[-17.8,1.38,-6.6],bed:[-24.76,1.05,-12],door:[0,1.42,7.6],form:[-34.88,1.15,4.6],diary:[-19.26,1.05,4.42],log:[-20.93,1.05,4.45],
 tray:[-32.5,1.35,39.37],deck:[18.2,1.22,-12.46],book:[18.2,1,-9.46],parts:[25.17,.87,-16.65],bag:[-24.98,1.15,-16.3],exit:[0,1.45,45.6],gym:[13,1.44,24.2],basket:[1.5,.32,22],feed:[35,.49,26],pigs:[34,.66,21.5],nest:[37,.57,28.9],pot:[-39,1.5,35],garden:[-18,.61,20],board:[-39.56,1.59,21.5],wash:[23.7,1,.7],cloth:[12,1.48,13.15],ballfield:[22.5,.45,39]})
const still=new Map()
for(let m of [...scene.children]){
 if(!m.isMesh||m.material.map||m.material.transparent||m.material.emissive?.getHex()||m===ball||!m.geometry.attributes.normal)continue
 let key=Math.floor(m.position.x/12)+'_'+Math.floor(m.position.z/12)
 if(!still.has(key))still.set(key,[])
 still.get(key).push(m)
}
for(let list of still.values())packParts(scene,list,worldMat,true)
campTick=(dt,t)=>{tickAnimals(dt,t);tickSteam(dt)
 if(feedTime>t)for(let a of animals)if(a.kind==='chicken'){a.t=2;a.target.set(35+Math.cos(a.g.id),0,26+Math.sin(a.g.id));a.head.rotation.x=.45+Math.sin(t*11)*.4}
 if(t<shotTime){let f=1-(shotTime-t)/1.35;ball.position.lerpVectors(throwFrom,throwTo,f);ball.position.y+=Math.sin(f*Math.PI)*2.1}
 else ball.position.set(1.5,.135,22)
}
}
