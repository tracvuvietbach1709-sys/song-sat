'use strict'
const $=s=>document.getElementById(s),T=THREE,V=T.Vector3,R=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'}),C=new T.PerspectiveCamera(64,1,.035,90)
document.body.prepend(R.domElement);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false
let S,blocks,fan,dust,light,world=-1,focus,look,rotor,trees=[],lamp,targets={},extra=[],mem={},materials={},boxG=new T.BoxGeometry(),cyG=new T.CylinderGeometry(.5,.5,1,20),ballG=new T.SphereGeometry(.5,10,8)
const rand=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(rand(0,a.length))],dark=0x212c29,steel=0x485450,brass=0xbb8a45,ivory=0xeee2bb,red=0x9d3928
function tex(id,w,h,fn){
 if(mem[id])return mem[id]
 let a=document.createElement('canvas');a.width=w;a.height=h;let c=a.getContext('2d');fn(c,w,h)
 let t=new T.CanvasTexture(a);t.anisotropy=4;return mem[id]=t
}
function surface(type,col){
 return tex(type+col,512,512,(c,w,h)=>{
 c.fillStyle=col;c.fillRect(0,0,w,h)
 for(let i=0;i<500;i++){let x=rand(0,w),y=rand(0,h),r=rand(3,74),a=c.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,pick(['#37230e18','#ffefcc14','#312e2211']));a.addColorStop(1,'#50493000');c.fillStyle=a;c.fillRect(x-r,y-r,r*2,r*2)}
 if(type==='wood')for(let i=0;i<1800;i++){c.fillStyle=pick(['#31190f40','#ffc48730']);c.fillRect(rand(-100,w),rand(0,h),rand(15,280),rand(.5,2))}
 if(type==='wall')for(let i=0;i<370;i++){c.fillStyle='#25281714';c.fillRect(rand(0,w),0,rand(1,6),rand(0,190))}
 if(type==='tile')for(let i=0;i<4;i++){c.fillStyle='#312516a0';c.fillRect(i*128,0,2,h);c.fillRect(0,i*128,w,2);c.fillStyle='#ffedc348';c.fillRect(i*128+2,0,1,h);c.fillRect(0,i*128+2,w,1)}
 for(let i=0;i<52000;i++){c.fillStyle=pick(['#24160528','#fffbda29']);c.fillRect(rand(0,w),rand(0,h),rand(.4,2.2),rand(.5,2))}
 })
}
const plaster=surface('wall','#d2c6a6'),green=surface('wall','#52786f'),wood=surface('wood','#875331'),lightwood=surface('wood','#ba8e59'),floor=surface('tile','#837e6e'),fabric=surface('cloth','#6d7b5f')
function group(x,y,z,parent=S){let g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
function obj(g,mat,x,y,z,w,h,d,geo=boxG,shadow=true){
 let k=mat.uuid||mat,m=mat.isMaterial?mat:materials[k]??=new T.MeshLambertMaterial(mat.isTexture?{map:mat}:{color:mat})
 let b=new T.Mesh(geo,m);b.scale.set(w,h,d);b.position.set(x,y,z);b.castShadow=shadow;b.receiveShadow=true;g.add(b);return b
}
const B=(...a)=>obj(S,...a),cy=(g,c,x,y,z,w,h,d=w)=>obj(g,c,x,y,z,w,h,d,cyG),orb=(g,c,x,y,z,w,h,d)=>obj(g,c,x,y,z,w,h,d,ballG,false)
function label(str,bg='#efe1b8',fg='#423125',size=55,ht=256){
 return tex(str+bg+fg,768,ht,(c,w,h)=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.strokeStyle=fg;c.lineWidth=4;c.strokeRect(12,12,w-24,h-24);c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';let a=str.split('|');c.font='bold '+size+'px Noto, Arial';a.forEach((s,i)=>c.fillText(s,w/2,h/2+(i-(a.length-1)/2)*size*1.28,w-54))})
}
function note(g,t,x,y,z,w,h,a=0){let b=obj(g,t,x,y,z,w,h,.009);b.rotation.y=a;return b}
function block(x,z,w,d){blocks.push([x,z,w/2+.25,d/2+.25])}
function table(x,z,w,d,h=.82){
 let g=group(x,0,z);block(x,z,w,d)
 obj(g,wood,0,h-.045,0,w,.09,d);obj(g,lightwood,0,h-.16,0,w-.08,.14,d-.1)
 for(let a of [-1,1])for(let b of [-1,1])obj(g,wood,a*(w/2-.09),h/2-.06,b*(d/2-.09),.095,h-.12,.095)
 return g
}
function cup(x,y,z){
 cy(S,ivory,x,y+.084,z,.15,.17);cy(S,dark,x,y+.171,z,.154,.012);cy(S,0x6b4a2f,x,y+.178,z,.132,.005)
 obj(S,ivory,x+.08,y+.09,z,1,1,1,new T.TorusGeometry(.048,.011,6,16))
}
function pages(x,y,z){
 for(let i=0;i<5;i++){let b=B(i===4?label('THƯ GỬI BA| |Ba khỏe không? Con là Na đây. |Má nói thứ sáu ba về.','#f5e6c4','#364453',52,850):ivory,x,y+i*.006,z,.38,.46,.005);b.rotation.order='YXZ';b.rotation.x=-Math.PI/2;b.rotation.y=rand(-.23,.23)}
}
function radio(x,y,z){
 let g=group(x,y,z)
 obj(g,dark,0,.25,0,1.06,.49,.29);obj(g,0x7d7b66,0,.26,.15,1.035,.44,.025)
 for(let i of [-1,1]){
 let a=.355*i;obj(g,dark,a,.225,.175,.285,.32,.025)
 for(let j=0;j<15;j++)obj(g,steel,a,.08+j*.02,.192,.28,.006,.01)
 obj(g,dark,a,.55,0,.034,.16,.05)
 }
 obj(g,dark,0,.62,0,.75,.04,.05);obj(g,dark,0,.18,.178,.37,.21,.024)
 obj(g,ivory,0,.185,.193,.32,.14,.008);obj(g,red,0,.15,.2,.32,.021,.008)
 rotor=[]
 for(let i of [-1,1]){let m=group(i*.08,.195,.21,g);cy(m,dark,0,0,0,.061,.012).rotation.x=Math.PI/2;obj(m,ivory,0,0,.009,.012,.044,.01);rotor.push(m)}
 note(g,label('FM    88    92    96   100   104    108','#1e2927','#edd59c',46,145),0,.36,.19,.39,.075)
 for(let j=0;j<6;j++)obj(g,j===0?red:steel,-.155+j*.062,.506,.084,.052,.03,.09)
 let a=cy(g,steel,.52,.8,-.07,.014,.8);a.rotation.z=-.32
}
function bed(x,z){
 let g=group(x,0,z);block(x,z,1.62,2.6)
 for(let i of [-1,1])for(let j of [-1,1])cy(g,steel,i*.78,1.03,j*1.27,.065,2.06)
 for(let y of [.42,1.78]){
 obj(g,steel,0,y,0,1.62,.1,2.6);obj(g,lightwood,0,y+.08,0,1.58,.07,2.5)
 for(let i=0;i<4;i++)obj(g,fabric,.01,y+.15+i*.072,-.42,1.09,.071,.86)
 obj(g,0xc4b899,0,y+.17,-1,.94,.14,.37)
 for(let i of [-1,1])obj(g,steel,0,y+.26,i*1.27,1.55,.035,.035)
 }
 for(let i=0;i<4;i++)obj(g,steel,-Math.sign(x)*.78,.52+i*.31,.8,.045,.04,.66)
 cy(g,steel,-Math.sign(x)*.78,1,.48,.042,1.8)
}
function tree(x,z,s){
 let g=group(x,0,z);g.scale.setScalar(s)
 cy(g,0x57432d,0,1.65,0,.35,3.5)
 for(let i=0;i<7;i++){let a=group(0,1.5,0,g);a.rotation.y=i*2.4;cy(a,0x50432b,.65,.93,0,.14,2.4).rotation.z=-.6
 for(let j=0;j<6;j++)orb(a,pick([0x57752d,0x889340,0x456533,0x849846]),rand(.6,2.3),rand(2,3.5),rand(-.8,.8),rand(1.4,2.8),rand(.8,1.8),1.9)}
}
function outside(){
 B(0xb89f78,0,-.12,-10,60,.17,35)
 for(let x of [-9,-3,3,9]){
 B(plaster,x,1.95,-16,6,4,3);B(green,x,.54,-14.48,6,1.1,.06)
 for(let j=0;j<23;j++)B(j%2?0x913e28:0xb65b37,x-2.9+j*.26,4,-15.3,.27,.15,3.8).rotation.x=.34
 for(let a of [-1,1]){B(dark,x+1.46*a,1.65,-14.44,1.6,1.57,.1)
 for(let j=0;j<6;j++)B(steel,x+1.46*a-.68+j*.27,1.65,-14.35,.035,1.56,.04)}
 }
 tree(-3,-9,1.22);tree(6,-10,1.45);tree(12,-8,1.6)
 for(let i=0;i<3;i++)B(dark,0,3.8+i*.22,-11,40,.018,.018).rotation.z=.045
}
let data={i:0},mode='menu',yaw=0,pitch=0,keys={},walk=[0,0],touch=matchMedia('(pointer:coarse)').matches,dialogNext,ac,noise,volume,buzz,muted=false,playing=false,lastStep=0
const saveKey='songSat_v6'
function save(){try{localStorage.setItem(saveKey,JSON.stringify(data))}catch{}}
function read(){try{return JSON.parse(localStorage.getItem(saveKey))}catch{return null}}
function tone(hz,d=.16,g=.035,type='sine',delay=0){
 if(!ac)return
 let o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime+delay;o.frequency.value=hz;o.type=type;a.gain.setValueAtTime(g,t);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a);a.connect(volume);o.start(t);o.stop(t+d)
}
function audio(){
 if(ac){ac.resume();return}
 ac=new AudioContext();volume=ac.createGain();volume.gain.value=muted?0:.72;volume.connect(ac.destination)
 let buf=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),a=buf.getChannelData(0)
 for(let j=0;j<a.length;j++)a[j]=Math.random()*2-1
 let src=ac.createBufferSource(),filter=ac.createBiquadFilter();filter.frequency.value=570;noise=ac.createGain();noise.gain.value=.035;src.buffer=buf;src.loop=true;src.connect(filter);filter.connect(noise);noise.connect(volume);src.start()
 buzz=ac.createOscillator();buzz.frequency.value=63;let g=ac.createGain();g.gain.value=.009;buzz.connect(g);g.connect(volume);buzz.start()
 setInterval(()=>{if(mode==='play'&&Math.random()<.56){let a=rand(1210,1650);tone(a,.13,.008);tone(a*1.14,.16,.007,'sine',.13)}},4200)
}
function clickSound(){tone(245,.06,.054,'triangle');tone(132,.075,.038,'triangle',.046)}
function stopTape(){playing=false;if(noise)noise.gain.value=.035}
function freeze(){drag=null;joyid=null;keys={};walk=[0,0];$('knob').style.transform='';if(document.pointerLockElement)document.exitPointerLock()}
function setmode(m){$('plan')?.remove();mode=m;$('menu').hidden=$('cover').hidden=m!=='menu';$('hud').hidden=m!=='play';$('dialog').hidden=m!=='dialog';if(m!=='play')freeze()}
function btn(parent,text,fn){let b=document.createElement('button');b.textContent=text.normalize('NFC');b.onclick=e=>{e.stopPropagation();fn()};parent.append(b);return b}
function say(who,str,options){
 setmode('dialog');$('who').textContent=who;$('line').textContent=str;let o=$('opts');o.className='';o.replaceChildren();dialogNext=options.length===1?options[0][1]:null
 options.forEach(([s,f])=>btn(o,s,f));$('line').parentElement.scrollTop=0
}
function story(lines,end){let j=0;function next(){if(j>=lines.length)return end();let [w,s]=lines[j++];say(w,s,[[j===lines.length?'Tiếp tục':'Đọc tiếp',next]])}next()}
function face(){
 chart();let p=navPoint.toArray(),dx=p[0]-C.position.x,dz=p[2]-C.position.z;yaw=Math.atan2(-dx,-dz);pitch=Math.atan2(p[1]-1.57,Math.hypot(dx,dz))
}
function home(paused=false){
 setmode('menu');let m=$('menu');m.innerHTML='<h1>SONG SẮT</h1><p>Hai ngày nữa, tôi sẽ về nhà.</p>'
 if(!paused){if(district!=='camp')setup(0);C.position.set(-7.2,1.71,22);yaw=-.95;pitch=-.035}
 let s=read()
 if(paused)btn(m,'Trở lại',play)
 else if(s&&steps[s.i])btn(m,'Tiếp tục',()=>{audio();data=s;enter()})
 function start(){audio();data={i:0};save();enter();story([['KHẢI  /  25 THÁNG SÁU','Hai ngày nữa tôi ra trại. Tôi cứ tưởng bốn năm là đủ lâu để nghĩ ra câu đầu tiên mình sẽ nói với con.'],['CHÚ TƯ','Khải, con bé gửi thư. Lại đây chú hỏi cái này.']],play)}
 btn(m,'Bắt đầu lại'.replace(' lại',s||paused?' lại':''),()=>{if((s||paused)&&data.i!==undefined&&((s?.i||0)>0||paused))say('CHƠI LẠI','Tiến trình hiện tại sẽ bị thay thế.',[['Bắt đầu lại',start],['Quay lại',()=>home(paused)]]);else start()})
 btn(m,muted?'Bật âm thanh':'Tắt âm thanh',()=>{muted=!muted;if(volume)volume.gain.value=muted?0:.72;home(paused)})
 if(paused)btn(m,'Về menu',()=>home())
}
function resize(){R.setPixelRatio(Math.min(1.5,devicePixelRatio,1650/innerWidth));R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.fov=C.aspect<1?78:64;C.updateProjectionMatrix()}
onresize=resize;resize()
let ready=false,drag=null,joyid=null
function interact(){if(mode==='play'){if(other)chat(other);else if(ready)act();else if(freeTarget)freePlay();else face()}}
$('pause').onclick=()=>home(true);$('prompt').onclick=interact
onkeydown=e=>{
 if(e.repeat)return
 if(mode==='dialog'&&dialogNext&&(e.code==='Space'||e.code==='Enter'||e.code==='KeyE')){e.preventDefault();dialogNext();return}
 if(mode!=='play')return
 keys[e.code]=true
 if(e.code==='Escape')home(true);if(e.code==='KeyJ')journal();if(e.code==='KeyM')mapView()
 if(e.code==='KeyE'||e.code==='Space'){e.preventDefault();interact()}
 if(e.code==='KeyF'){other=null;face()}
}
onkeyup=e=>keys[e.code]=false;onblur=()=>{keys={};drag=null;walk=[0,0]}
function joystick(e){
 let b=$('joy').getBoundingClientRect(),x=e.clientX-b.left-b.width/2,z=e.clientY-b.top-b.height/2,s=Math.max(35,Math.hypot(x,z))
 walk=[x/s,z/s];$('knob').style.transform='translate('+walk[0]*32+'px,'+walk[1]*32+'px)'
}
onpointerdown=e=>{
 if(mode!=='play'||e.target.closest('button'))return
 if(e.target.closest('#joy')){joyid=e.pointerId;joystick(e);return}
 drag={i:e.pointerId,x:e.clientX,y:e.clientY,n:0}
}
onpointermove=e=>{
 if(mode!=='play')return
 if(e.pointerId===joyid)return joystick(e)
 if(drag?.i!==e.pointerId)return
 let x=e.clientX-drag.x,y=e.clientY-drag.y;drag.n+=Math.abs(x)+Math.abs(y);drag.x=e.clientX;drag.y=e.clientY;yaw-=x*.005;pitch-=y*.004
}
onpointerup=onpointercancel=e=>{
 if(joyid===e.pointerId){walk=[0,0];joyid=null;$('knob').style.transform=''}
 if(drag?.i===e.pointerId){if(drag.n<5&&(ready||other||freeTarget)&&mode==='play')interact();drag=null}
}
let last=0,bob=0
function render(ms){
 let t=ms/1000,dt=Math.min(.08,t-last);last=t;frameDt=dt
 if(mode==='play'){
 let key=k=>keys[k]?1:0
 yaw+=(key('ArrowLeft')-key('ArrowRight'))*dt*1.85;pitch+=(key('ArrowUp')-key('ArrowDown'))*dt*1.3
 pitch=T.MathUtils.clamp(pitch,-1.28,1.28)
 let x=key('KeyD')-key('KeyA')+walk[0],z=key('KeyS')-key('KeyW')+walk[1],spd=dt*(keys.ShiftLeft||touch?5.8:3.65)/Math.max(1,Math.hypot(x,z)),p=C.position
 let a=p.x+(x*Math.cos(yaw)+z*Math.sin(yaw))*spd,b=p.z+(-x*Math.sin(yaw)+z*Math.cos(yaw))*spd
 let clear=(x,z)=>valid(x,z)&&!actors.some(n=>{let v=n.body.position,d=Math.hypot(x-v.x,z-v.z);return d<.54&&d<Math.hypot(p.x-v.x,p.z-v.z)})
 if(clear(a,p.z))p.x=a;if(clear(p.x,b))p.z=b
 if(x||z){bob+=dt*9;if(t-lastStep>.48){tone(86,.125,.04,'triangle');lastStep=t}}
 p.y=1.57+((x||z)?.019*Math.sin(bob):.004*Math.sin(t*2))
 }
 if(mode!=='dialog')C.rotation.set(pitch,yaw,0,'YXZ');C.updateMatrixWorld()
 if(mode==='play'){
 let step=steps[data.i],p=new V(...targets[step.id]),dist=p.distanceTo(C.position),v=p.project(C),vis=v.z<1&&v.z>0&&Math.abs(v.x)<.95&&Math.abs(v.y)<.92
 ready=dist<2.22&&(vis&&Math.abs(v.x)<.83&&Math.abs(v.y)<.94||dist<1.18)
 other=null
 for(let actor of actors){
 if(actor.id===step.id||!sideLines[actor.id])continue
 let a=new V(...targets[actor.id]),d=a.distanceTo(C.position),j=a.project(C)
 if(d<2.08&&j.z<1&&Math.abs(j.x)<.31&&Math.abs(j.y)<.6&&(!ready||Math.abs(v.x)>.42)){other=actor;break}
 }
 extraActivity();compass(t);let b=$('beacon');b.hidden=!vis||ready||distanceLeft>7;b.style.left=50+v.x*50+'%';b.style.top=50-v.y*50+'%'
 let h=$('prompt');h.hidden=vis&&!ready;let msg=ready?(touch?'':'E   ·   ')+(names[step.id]?'Nói chuyện với '+names[step.id]:step.goal):(touch?'Chạm để nhìn mục tiêu':'F   ·   Nhìn về mục tiêu')
 if(other){msg=(touch?'':'E   ·   ')+'Hỏi chuyện '+names[other.id];h.hidden=false}
 if(!ready&&!other&&!touch)h.hidden=true;
 if(!ready&&!other&&touch){h.hidden=false;msg='Chỉ hướng đi'}
 if(!other&&!ready&&freeTarget){h.hidden=false;msg=(touch?'':'E   ·   ')+freeTarget[1]}
 if(h.textContent!==msg)h.textContent=msg
 }
 if(campTick)campTick(dt,t);if(activeGame)activeGame();animatePeople(t);stroll(t);if(fan)fan.rotation.y=t*1.7
 dust.position.y=.14*Math.sin(t*.5);dust.position.x=.17*Math.sin(t*.4)
 if(playing)rotor.forEach(m=>m.rotation.z=t*4)
 if(mode==='play'||t-(R.shown||0)>(mode==='dialog'?.033:.084)||R.shadowMap.needsUpdate){R.render(S,C);R.shown=t}requestAnimationFrame(render)
}
$('atlas').onclick=mapView;$('journal').onclick=journal
Promise.all([document.fonts.load('700 24px Noto'),document.fonts.load('400 18px Noto')]).catch(()=>{}).finally(()=>{home();requestAnimationFrame(render)})
window.addEventListener('error',e=>{let l=$('loading');if(l)l.textContent='Không khởi động được. Hãy kiểm tra WebGL và mở lại trang.'})
