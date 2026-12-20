let campTick=null,feedTime=0,shotTime=0,throwFrom=new THREE.Vector3(),throwTo=new THREE.Vector3(),district='',route=[],distanceLeft=0,lastRoute=0,auto=false,mask,walkers=[],timeLight
const homeOf=n=>n===6?'past':[2,8,9,10].includes(n)?'town':'camp'
const zoneNames=['Buồng 7','Xưởng điện','Trạm xe','Sân trại','Nhà thăm gặp','Thư viện','Tiệm vá xe năm ấy','Nhà bếp','Tiệm điện','Nhà Khải','Sân trường']
const pop={
duc:['Đức',29,0x617582,1.8],van:['Cô Vân',44,0xf8f2dd,1.63],dat:['Đạt',25,0x60687b,1.67],quy:['Cán bộ Quý',47,0x4f623c,1.75],nam:['Nam',42,0x72848e,1.73],phuc:['Phúc',21,0x52687c,1.7],tan:['Tấn',31,0x677883,1.76],khoa:['Khoa',28,0x748592,1.78],sau:['Chú Sáu',57,0x536273,1.7],vu:['Vũ',27,0x78828e,1.77],nhi:['Cô Nhi',35,0xd59763,1.63]
}
Object.assign(cast,pop);for(let k in pop)names[k]=pop[k][0]
const people={duc:[15.9,26],van:[-34,-6.8],dat:[32.8,26.6],quy:[-8,2.8],nam:[-12.13,18.4],phuc:[-37.35,20.38],tan:[-35,32.3],khoa:[21.38,1.6],sau:[31.94,18],vu:[-3,20],tu:[-22,-13.4],loc:[-16.1,-9],lam:[-17,-14.5],son:[-5,-2.3],yen:[-32.3,3.6],mai:[-35.82,6]}
const moves={3:{son:[-.9,12.5],lam:[-5.46,14.3],loc:[6.3,20.6],tu:[-6.3,24.3]},4:{loc:[-32.2,9.2]},5:{yen:[-17,1.26],tu:[-22,2.18],lam:[-16.7,6.38]},7:{lam:[-36.64,35.3],loc:[-34.2,37.56],tu:[-32.25,31.77]},1:{son:[15.61,-8.04],loc:[20.98,-11.5],lam:[16.23,-15.68]}}
function populate(n){
 let roster=district==='camp'?{...people,...moves[n]}:{son:[-2,10],mai:[3,6.9],bao:[-4.85,4.12],hai:[-14,1.9],hanh:[-17,4],na:[13,3.8],nhi:[3.9,-11]}
 if(n===8)roster.bao=[-11,4]
 if(n===9)Object.assign(roster,{mai:[10,2],hanh:[17,4.5],na:[13,4.85]})
 if(n===10)Object.assign(roster,{mai:[-3,-9.78],na:[1.46,-13.44],bao:[-5,-6]})
 for(let [id,[x,z]] of Object.entries(roster)){
 let a=actors.find(a=>a.id===id)
 if(!a){human(id,x,z);a=actors.at(-1)}
 a.body.position.set(x,0,z);a.rot=Math.atan2(-x,-z);a.body.rotation.y=a.rot;targets[id]=[x,cast[id][3]*.876,z]
 }
 walkers=district==='camp'?[['quy',-8,2.8,-8,6.6],['vu',-4,20,4,20],['duc',15,26,19,26],['dat',32,26.6,33.8,26.6],['nam',-12,18.4,-18.45,18.4],['tan',-35,32.3,-37,32.3],['khoa',21,1.6,18,1.6]]:[['nhi',3.9,-11,7,-11]]
}
function stroll(t){
 for(let [id,x,z,b,c] of walkers){
 let a=actors.find(a=>a.id===id);if(!a)continue
 let p=a.body.position,d=p.distanceTo(C.position),active=mode==='play'&&d>3.12
 let speed=0
 if(active){let k=Math.sin(t*.45+a.phase),f=T.MathUtils.clamp(.5+k*.67,0,1)
 let dx=x+(b-x)*f-p.x,dz=z+(c-z)*f-p.z,r=Math.hypot(dx,dz)
 if(r>.03){speed=1;let step=Math.min(r,Math.min(.08,frameDt)*1.03);p.x+=dx*step/r;p.z+=dz*step/r;a.rot=Math.atan2(dx,dz);targets[id]=[p.x,cast[id][3]*.876,p.z]}}
 a.legs.forEach((l,j)=>l.rotation.x=speed*Math.sin(t*7+j*Math.PI)*.39)
 if(speed){a.arms[0].rotation.x=-a.legs[0].rotation.x;a.arms[1].rotation.x=-a.legs[1].rotation.x}
 }
}
function town(){
 B(0x979284,0,-.1,0,52,.2,40)
 B(0x646460,0,.008,0,11,.01,40)
 for(let z=-17;z<19;z+=3)B(ivory,0,.021,z,.12,.008,1.45)
 for(let i=0;i<8;i++)B(ivory,i*1.3-4.6,.028,-8,1.02,.01,2.27)
 for(let a of [-1,1]){
 for(let j=-1;j<=1;j++){
 let x=14*a,z=j*11
 B(plaster,x,2.1,z-5,14,4.2,.25);block(x,z-5,14,.25)
 B(green,x,.73,z-4.85,14,1.46,.12)
 B(plaster,20.72*a,2,z,1,4,11);block(20.72*a,z,1,11)
 for(let k=0;k<18;k++)B(k%2?ivory:j===0&&a===1?0xab5435:0x367378,x-6.8+k*.8,4.21,z-.42,.804,.17,9.8).rotation.x=.066
 for(let dx of [-6.2,6.2]){cy(S,wood,x+dx,2,z+3.7,.21,4);block(x+dx,z+3.7,.21,.21)}
 let title=j===0?(a===1?'NHÀ SỐ 17':'ĐIỆN TỬ HAI MINH'):j===-1?(a===1?'NHÀ SÁCH':'VĂN PHÒNG PHẨM'):(a===1?'TẠP HÓA':'QUÁN CƠM')
 note(S,label(title,'#973921','#ffe5a7',89),x,3.44,z+4.26,6.5,1.12)
 for(let dx of [-3.8,3.8]){B(0x305454,x+dx,1.93,z-4.69,2.3,2.37,.12);for(let k=0;k<7;k++)B(wood,x+dx-1+k*.34,1.93,z-4.59,.053,2.39,.07)}
 table(x,z-2.6,4,.93);cup(x+1,.82,z-2.59);pages(x-1,.85,z-2.71)
 if(j!==0)for(let i=0;i<4;i++)table(x-3+i*2,z+1.66,1,.52,.5)
 }
 for(let z of [-15,-5,5,15]){tree(a*6.47,z,1.32);block(a*6.47,z,.6,.6)}
 }
 radio(-14,.82,-2.6);table(15.63,1.2,1.65,.87);pages(15.63,.85,1.2)
 for(let x of [11.2,-1.42]){let z=x>0?1.3:-12.51;block(x,z,2,.4)
 for(let i of [-1,1])obj(S,dark,x+i*.61,.36,z,1,1,1,new T.TorusGeometry(.34,.031,8,36))
 for(let [a,b,c,d] of [[-.61,.36,0,.32],[0,.32,-.18,.92],[-.61,.36,-.18,.92],[-.18,.92,.42,.87],[.42,.87,0,.32],[.61,.36,.36,1.12]])B(red,x+(a+c)/2,(b+d)/2,z,.043,Math.hypot(c-a,d-b),.043).rotation.z=Math.atan2(a-c,d-b)
 B(dark,x-.18,.95,z,.27,.07,.15);B(steel,x+.36,1.11,z,.07,.04,.52)}
 for(let x of [-5,5])B(plaster,x,2.28,-16.4,.83,4.56,.83)
 B(steel,0,1.43,-16.42,10,2.86,.24);note(S,label('TRƯỜNG THCS HÒA AN','#753b25','#ffeba6',88),0,3.71,-16.4,10,1.35)
 B(plaster,0,2.6,17.49,49,5.2,.45);B(green,0,1.7,17.17,6,3.4,.29);note(S,label('TRẠI GIAM HÒA SƠN','#7d3522','#ffdc9c',74),0,4.16,17.01,6.35,1.02,Math.PI)
 table(3.42,-9.72,2.27,.64,.52);B(wood,3.42,.87,-10,2.27,.49,.09)
 B(steel,-4.4,1.28,7,.8,2.56,.43);note(S,label('ĐIỆN THOẠI'),-4.4,2.39,7.25,1.44,.43);B(dark,-4.6,1.44,7.28,.15,.57,.18);block(-4.4,7,.8,.43)
 Object.assign(targets,{radio:[-14,1.11,-2.6],pay:[15.66,.92,1.26],phone:[-4.44,1.52,7.31],wait:[3.38,.8,-9.72]})
}
function setup(n){
 let kind=homeOf(n),newScene=kind!==district
 world=n
 if(newScene){
 if(S){C.clear();S.traverse(o=>{if(o.geometry&&![boxG,cyG,ballG].includes(o.geometry))o.geometry.dispose()});light.shadow.map?.dispose()}
 district=kind;blocks=[];targets={};actors=[];rotor=[];fan=null;walkers=[];campTick=null
 S=new T.Scene();S.background=new T.Color(0xffedd2);S.fog=new T.FogExp2(0xffdfa9,.0145)
 S.add(C);C.far=150;C.updateProjectionMatrix()
 let f=new T.PointLight(0xffdeb9,.59,6);C.add(f)
 if(kind==='camp')buildCamp()
 if(kind==='past'){outside();extraWorld(6)}
 if(kind==='town')town()
 timeLight=new T.HemisphereLight(0xfff6e7,0xd9c7b9,.93);S.add(timeLight)
 light=new T.DirectionalLight(0xffdeaa,.91);light.position.set(-24,41,-25);light.target.position.set(0,0,12);S.add(light,light.target);light.castShadow=true
 Object.assign(light.shadow.camera,{left:-55,right:55,bottom:-55,top:55,near:.3,far:135});light.shadow.mapSize.set(touch?1024:2048,touch?1024:2048);light.shadow.bias=-.00023;light.shadow.normalBias=.03
 let geo=new T.BufferGeometry(),pts=[];for(let i=0;i<1600;i++)pts.push(rand(-36,36),rand(.1,4),rand(-17,42))
 geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));dust=new T.Points(geo,new T.PointsMaterial({color:0xffe6ba,size:.021,transparent:true,opacity:.54}));S.add(dust)
 makeGrid()
 }
 if(kind!=='past')populate(n)
 if(kind==='town')targets.bike=n===10?[-1.42,.87,-12.51]:[11.2,.87,1.3]
 let late=n===1||n===10||n===0&&data.i>10
 light.color.setHex(late?0xffa96b:0xffdfb0);light.position.set(late?33:-24,late?22:41,-25)
 timeLight.intensity=late?.78:.98
 S.background.setHex(late?0xffcb92:0xb7d9e7);S.fog.color.setHex(late?0xffc494:0xd6e4dc)
 R.shadowMap.needsUpdate=true
}
const W=180,H=144,idx=(x,z)=>Math.round((z+23)*2)*W+Math.round((x+45)*2),wx=i=>(i%W)/2-45,wz=i=>Math.floor(i/W)/2-23
let frameDt=0,navPoint,maze,heat,queueNav,navKey=''
function valid(x,z){
 if(district==='camp'?(Math.abs(x)>41.8||z< -19.8||z>45.6):district==='town'?(Math.abs(x)>20||z< -15.89||z>16.62):(Math.abs(x)>3.73||z< -4.8||z>4.54))return false
 return !blocks.some(([a,b,w,d])=>Math.abs(x-a)<w&&Math.abs(z-b)<d)
}
function makeGrid(){
 mask=new Uint8Array(W*H);for(let i=0;i<mask.length;i++)mask[i]=+valid(wx(i),wz(i))
 heat=new Int32Array(mask.length);maze=new Int32Array(mask.length);queueNav=new Int32Array(mask.length);navKey=''
}
function trace(x,z,p,q){
 let n=Math.ceil(Math.hypot(p-x,q-z)*5)
 for(let i=1;i<=n;i++)if(!valid(x+(p-x)*i/n,z+(q-z)*i/n))return false
 return true
}
function nearest(x,z){
 let k=idx(x,z);if(mask[k])return k
 let nearest=-1,r=100
 for(let i=-6;i<=6;i++)for(let j=-6;j<=6;j++){let m=k+i+j*W,dist=Math.hypot(x-wx(m),z-wz(m));if(mask[m]&&dist<r){nearest=m;r=dist}}
 return nearest
}
function chart(){
 let [tx,ty,tz]=targets[curr().id],goal=nearest(world===4&&curr().id==='mai'?-34.25:tx,tz),x=C.position.x,z=C.position.z,from=nearest(x,z)
 if(navKey!==goal){
 navKey=goal;heat.fill(-1);let h=0,k=0;queueNav[k++]=goal;heat[goal]=0;maze[goal]=goal
 while(h<k){let a=queueNav[h++];for(let b of [a+1,a-1,a+W,a-W])if(mask[b]&&heat[b]<0){heat[b]=heat[a]+1;maze[b]=a;queueNav[k++]=b}}
 }
 route=[];let pos=from
 for(let i=0;i<600&&pos!==goal&&heat[pos]>0;i++){route.push(pos);pos=maze[pos]}
 route.push(goal);distanceLeft=Math.round(Math.max(route.length*.5,Math.hypot(tx-x,tz-z)))
 navPoint=new V(tx,ty,tz)
 if(distanceLeft>2&&heat[from]>=0){
 for(let j=Math.min(16,route.length-1);j>=0;j--){let k=route[j];if(trace(x,z,wx(k),wz(k))){navPoint.set(wx(k),1.35,wz(k));break}}
 }
 return heat[from]
}
function compass(t){
 if(t-lastRoute>.16||!navPoint){chart();lastRoute=t}
 let v=navPoint.clone().sub(C.position),a=Math.atan2(-v.x,-v.z)-yaw
 $('needle').style.transform='rotate('+(-a)+'rad)'
 $('meters').textContent=distanceLeft+' m'
 $('compass').hidden=ready
}
const points=[[-20,-11,'Buồng 7'],[-20,3,'Thư viện'],[0,-13,'Nhà ăn'],[0,1,'Trực ban'],[20,-12,'Xưởng'],[20,3,'Giặt đồ'],[-35,-8,'Y tế'],[-35,6,'Thăm gặp'],[-35,21,'Lớp học'],[-35,35,'Bếp'],[-16,20,'Vườn rau'],[0,22,'Bóng rổ'],[16,25,'Thể lực'],[35,18,'Heo'],[35,27,'Gà'],[22,39,'Sân bóng'],[0,44,'Cổng'],[35,-6,'Kỷ luật']]
function mapView(){
 chart();say('Sơ đồ  /  '+(district==='camp'?'Trại Hòa Sơn':district==='town'?'Khu phố':'Ký ức'),curr().goal,[['Quay lại',play]])
 $('line').textContent+='   •   Xanh: vị trí của bạn   /   Vàng: đường đi';let c=document.createElement('canvas');c.id='plan';c.width=1000;c.height=780;$('line').after(c);let g=c.getContext('2d')
 let k=district==='town'?19:10,X=x=>500+k*x,Y=z=>district==='town'?390+z*k:260+z*k
 g.fillStyle='#44665a';g.fillRect(0,0,1000,780);g.fillStyle='#172c28'
 for(let [x,z,w,d] of blocks)g.fillRect(X(x-w),Y(z-d),w*2*k,d*2*k)
 g.font='bold 23px Noto';g.textAlign='center';g.fillStyle='#fff1d4'
 for(let [x,z,s] of district==='camp'?points:district==='town'?[[0,15,'Cổng trại'],[-14,0,'Tiệm điện'],[14,0,'Nhà Khải'],[0,-14,'Trường học']]:[])g.fillText(s,X(x),Y(z))
 g.lineWidth=5;g.strokeStyle='#ffce69';g.beginPath();g.moveTo(X(C.position.x),Y(C.position.z));for(let i of route)g.lineTo(X(wx(i)),Y(wz(i)));g.stroke()
 let [tx,,tz]=targets[curr().id];for(let [x,z,col] of [[tx,tz,'#ffb730'],[C.position.x,C.position.z,'#b2fcff']]){g.fillStyle=col;g.beginPath();g.arc(X(x),Y(z),10,0,Math.PI*2);g.fill()}
}
