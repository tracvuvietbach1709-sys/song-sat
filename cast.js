const cast={
 tu:['Chú Tư',63,0x687778,1.68],loc:['Lộc',23,0x74838b,1.76],son:['Cán bộ Sơn',41,0x56653c,1.81],lam:['Lâm',34,0x566875,1.71],yen:['Cán bộ Yến',38,0x56653c,1.65],mai:['Mai',37,0x994e38,1.6],binh:['Anh Bình',44,0x34566d,1.74],na:['Na',12,0xf4d692,1.47],hanh:['Chị Hạnh',40,0x705276,1.64],hai:['Chú Hai',57,0x985e3c,1.71],bao:['Bảo',26,0x4a8790,1.74]
}
const places=['Buồng 06','Xưởng điện','Bến xe','Sân sinh hoạt','Nhà thăm gặp','Phòng đọc','Tiệm vá xe • ký ức','Bếp tập thể','Tiệm điện chú Hai','Hiên nhà','Sân trường']
let actors=[],speaking='',lockCam=null
function human(id,x,z,rot=0){
 const [name,age,coat,height]=cast[id],woman=['mai','yen','hanh','na','van','nhi'].includes(id),guard=['yen','son','quy'].includes(id),prison=['tu','loc','lam','dat','duc','nam','phuc','tan','khoa','sau','vu'].includes(id),skin=woman?0xe8b389:id==='lam'||id==='hai'?0xb87852:0xd99d73,hair=age>50?0x978879:0x271f1b,pants=guard?0x404c2a:prison?coat:0x283442
 let body=group(x,0,z);body.scale.setScalar(height/1.78);body.rotation.y=rot;
 let torso=group(0,.87,0,body),head=group(0,.733,0,torso),arms=[],eyes=[],legs=[]
 let form=(g,c,y,pairs)=>{let geom=new T.LatheGeometry(pairs.map(([x,y])=>new T.Vector2(x,y)),16);return obj(g,c,0,y,0,1,1,.68,geom)}
 form(torso,coat,0,[[0,0],[.223,0],[.198,.14],[.24,.43],[.25,.505],[.106,.565],[0,.57]])
 cy(torso,skin,0,.591,0,.153,.17)
 if(prison){for(let i=0;i<4;i++)form(torso,0xbcbeb4,.073+i*.112,[[[.218,.205,.222,.238][i]+.005,0],[[.218,.205,.222,.238][i]+.01,.017]])}
 cy(torso,guard?dark:coat,0,.049,0,.45,.061,.311)
 obj(torso,guard?brass:coat,0,.049,.16,.068,.048,.008)
 for(let j=0;j<5;j++)orb(torso,guard?brass:0x928573,0,.13+j*.081,.146+j*.004,.014,.014,.012)
 if(guard||prison)note(torso,label(guard?'HS  08':id==='loc'?'1208':id==='tu'?'0734':'1130','#e3d9ba','#323a3b',163,340),.117,.38,.147,.105,.046)
 for(let s of [-1,1]){
 let leg=group(s*.112,.91,0,body);legs.push(leg);leg.rotation.z=s*.033
 cy(leg,pants,0,-.414,0,.197,.86,.223);orb(leg,dark,0,-.851,.036,.201,.137,.324)
 let a=group(s*.235,.467,0,torso);a.rotation.z=s*.109;arms.push(a)
 orb(a,coat,0,-.043,0,.173,.215,.19);cy(a,coat,0,-.176,0,.163,.305,.181)
 cy(a,skin,0,-.443,.031,.11,.29,.132).rotation.x=-.22;orb(a,skin,0,-.635,.078,.111,.176,.119)
 if(guard){obj(torso,red,s*.16,.545,0,.145,.023,.079).rotation.z=-s*.18;orb(torso,brass,s*.158,.562,.005,.026,.016,.026)}
 obj(torso,coat,s*.065,.54,.112,.112,.087,.049).rotation.z=s*.61
 }
 orb(head,skin,0,0,0,.307,.368,.32);orb(head,skin,0,-.063,.022,.267,.241,.269)
 orb(head,hair,0,.089,-.017,.336,.238,.352);orb(head,hair,0,.036,-.064,.313,.259,.265)
 if(woman){orb(head,hair,0,-.033,-.099,.34,.434,.21);orb(head,hair,0,-.205,-.148,.215,.36,.185)}
 if(id==='loc'||woman)orb(head,hair,-.05,.109,.092,.248,.108,.13).rotation.z=.27
 for(let s of [-1,1]){
 orb(head,skin,s*.149,-.019,0,.047,.087,.054)
 orb(head,hair,s*.138,.044,.009,.036,.141,.138)
 let e=group(s*.058,-.013,.149,head);e.rotation.y=s*.36;eyes.push(e)
 orb(e,0xfff4dd,0,0,0,.055,.021,.014);orb(e,0x29231c,0,.001,.006,.023,.023,.012);orb(e,ivory,-.004,.005,.013,.005,.005,.004)
 orb(head,hair,s*.058,.017,.149,.074,.014,.012).rotation.z=s*-.1
 if(id==='tu'||id==='yen'||id==='hai'){let r=new T.TorusGeometry(.043,.0035,6,16);obj(head,steel,s*.058,-.014,.165,1,.84,1,r);obj(head,steel,0,-.01,.167,.043,.005,.005)}
 }
 orb(head,0xcd8b65,0,-.045,.156,.04,.061,.042)
 if(age>50){for(let i of [-1,1])orb(head,hair,i*.029,-.082,.157,.071,.019,.02).rotation.z=-i*.21}
 let mouth=orb(head,0x813f32,0,-.099,.153,.079,.009,.012)
 if(id==='hai'||id==='binh')orb(head,hair,0,-.084,.152,.103,.021,.019)
 if(guard){cy(head,pants,0,.147,0,.37,.124,.38);cy(head,red,0,.109,0,.372,.034,.39);orb(head,dark,0,.086,.143,.327,.026,.253);orb(head,brass,0,.154,.193,.058,.063,.017)}
 if(id==='binh'){cy(body,wood,-.33,.451,.13,.034,.9);obj(body,wood,-.33,.912,.13,.046,.041,.14)}
 body.traverse(m=>{if(m.isMesh)m.castShadow=false})
 let shade=new T.Mesh(new T.CircleGeometry(.36,20),new T.MeshBasicMaterial({color:0x1e1a14,transparent:true,opacity:.22,depthWrite:false}))
 shade.rotation.x=-Math.PI/2;shade.position.y=.036;shade.scale.y=.65;body.add(shade)
 actors.push({id,body,head,torso,arms,eyes,legs,mouth,phase:actors.length*2.3,rot})
 targets[id]=[x,height*.88,z]
}
function animatePeople(t){
 for(let a of actors){
 let p=a.body.position,dx=C.position.x-p.x,dz=C.position.z-p.z,d=Math.hypot(dx,dz),q=t+a.phase
 a.body.visible=d<34;if(!a.body.visible)continue;let v=Math.atan2(dx,dz)-a.rot;v=Math.atan2(Math.sin(v),Math.cos(v))
 let talking=mode==='dialog'&&speaking===a.id
 let angle=a.rot+v*(d<3||talking?.98:0)-a.body.rotation.y;a.body.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*.12
 a.head.rotation.y=Math.sin(q*.98)*.075;a.head.rotation.x=Math.sin(q*(talking?5:1.3))*(talking?.062:.029)+(1.55-targets[a.id][1])*(-.4)
 a.torso.position.y=.87+Math.sin(q*2)*.004;a.torso.rotation.z=Math.sin(q)*.013
 a.arms[0].rotation.x=-.09+Math.sin(q)*.05;a.arms[1].rotation.x+=((talking?-.52+.33*Math.cos(q*3):-.1)-a.arms[1].rotation.x)*.13
 a.mouth.scale.y=talking?.014+.009*Math.sin(q*19)*Math.cos(q*7):.008
 for(let e of a.eyes)e.scale.y=q%4<.13?.1:1
 }
}
function extraWorld(n){
 function sign(s,x,y,z,w=2){note(S,label(s,'#264d47','#fbe2ab',83),x,y,z,w,w*.23)}
 function bench(x,z,w=2){table(x,z,w,.58,.48);B(wood,x,.84,z-.29,w,.39,.045)}
 function shelf(x,z){block(x,z,1,.5);for(let j=0;j<5;j++){B(wood,x,.18+j*.46,z,1.25,.04,.58);for(let i=0;i<10;i++){let h=rand(.23,.41);B(pick([red,steel,lightwood,green,0x484054]),x-.53+i*.114,.2+j*.46+h/2,z,.11,h,.42)}}}
 function bike(x,z){
 block(x,z,1.88,.32)
 for(let i of [-1,1]){
 obj(S,dark,x+i*.61,.36,z,1,1,1,new T.TorusGeometry(.34,.031,8,36))
 for(let j=0;j<10;j++)B(steel,x+i*.61,.36,z,.008,.66,.01).rotation.z=j*.314
 }
 for(let [a,b,c,d] of [[-.61,.36,0,.32],[0,.32,-.18,.92],[-.61,.36,-.18,.92],[-.18,.92,.42,.87],[.42,.87,0,.32],[.61,.36,.36,1.12]])B(0x943727,x+(a+c)/2,(b+d)/2,z,.043,Math.hypot(c-a,d-b),.043).rotation.z=Math.atan2(a-c,d-b)
 B(dark,x-.18,.95,z,.262,.067,.162);B(steel,x+.36,1.11,z,.06,.042,.57)
 }
 if(n===0){human('tu',-1.67,-1.66,.67);human('loc',1.56,1.94,-1);human('lam',-1.58,3.92,2.2)}
 if(n===1){human('loc',-1.91,-2.84,.5);human('son',2.65,-.61,-1);human('lam',-2.06,1.75,1.92)}
 if(n===2){human('son',-2.2,2.2,2);human('mai',2,-2.71,-.5);human('bao',-1.47,-4.81,0)}
 if([3,6,8,9,10].includes(n)){
 B(surface('tile',n===3?'#a8987a':'#b38969'),0,-.05,0,8,.1,12)
 for(let s of [-1,1]){B(plaster,s*4.08,1.2,0,.21,2.4,12);B(green,s*4.07,.51,0,.24,1.02,12);B(red,s*4,2.44,0,.48,.09,12)}
 B(plaster,0,1.88,5.16,8.25,3.76,.34);B(wood,0,1.36,4.95,2.54,2.72,.18)
 note(S,label(places[n].toUpperCase(),'#883a28','#ffedb7',76),0,3.16,4.96,3,.56,Math.PI)
 for(let x of [-3.47,3.47]){tree(x,-4.52,1);block(x,-4.52,.55,.55)}
 for(let j=0;j<80;j++)B(pick([0xa68636,0x786a2d]),rand(-3.65,3.65),.01,rand(-4.8,4.62),.057,.01,.132).rotation.y=rand(-2,2)
 for(let x of [-3.35,3.35])cy(S,steel,x,1.76,3.3,.085,3.51)
 B(n===3?red:0x587569,0,3.52,4,7.25,.12,2.35).rotation.x=-.09
 }
 if(n===3){bench(-2.2,-2.97);bench(2,2.26);human('son',.74,-3.62);human('lam',-2.26,-1.96,.95);human('loc',2.65,.4,-1.55);human('tu',-1.77,2.55,2.2)
 for(let i=0;i<3;i++){cy(S,0x924b32,3.37,.31,-3+i*.72,.62,.62);orb(S,0x4d7e2f,3.37,.81,-3+i*.72,.83,.75,.8)}
 targets.pot=[3.32,.87,-2.3]}
 if(n===4){table(.06,-1.81,4.72,.79);cup(-.55,.82,-1.83);pages(1,.84,-1.91);bench(-2.55,2.17);human('mai',.02,-2.61);human('yen',-2.61,-.38,1.44);human('loc',2.68,1.48,-1.6);targets.form=[1,.9,-1.86];sign('NHÀ THĂM GẶP',0,3.25,-4.97)}
 if(n===5){for(let x of [-3,-1.62,1.62,3])shelf(x,-4.47);table(-1.96,-.46,2.31,1.03);pages(-1.6,.85,-.41);table(2.13,1.22,2,.84);pages(2.1,.85,1.22);human('yen',-2.08,-1.47,.3);human('tu',2.12,-2.52,-.41);human('lam',-2.66,2.57,2);targets.diary=[2.1,.92,1.22];targets.log=[-1.6,.95,-.41];sign('PHÒNG ĐỌC',0,3.27,-4.97)}
 if(n===7){table(0,-3.9,6.2,1.12);for(let x of [-2,0,2]){cy(S,steel,x,1.13,-3.9,.85,.65);cy(S,0x88918b,x,1.46,-3.9,.92,.04);cy(S,dark,x,1.51,-3.9,.13,.073)}
 table(-2.51,.65,1.3,3.68);for(let j=0;j<5;j++)cy(S,ivory,-2.51,.9,-.52+j*.62,.36,.162)
 human('lam',.75,-2.49);human('loc',2.82,.52,-1.63);human('tu',-1.62,2.81,2);targets.tray=[-2.5,.91,.6];sign('BẾP ĂN',0,3.27,-4.97)}
 if([6,8,9,10].includes(n)){
 bike(2.13,-2.84);targets.bike=[2.09,.79,-2.84];bench(-2.56,1.87)
 if(n!==10){table(-2.19,-2.79,2.58,.92);cup(-1.47,.82,-2.71);radio(-2.49,.82,-2.73);targets.radio=[-2.5,1.13,-2.68];shelf(3,4.14)}
 if(n===6){human('binh',1.41,-1.72,-.53);human('hanh',-2.59,-1.55,1);human('bao',2.46,2.2,-2.3)}
 if(n===8){human('hai',-1.44,-1.75,.51);human('bao',2.58,-1.6,-1);human('hanh',-2.43,2.94,2.65)}
 if(n===9){human('mai',-2.2,-1.5,1.2);human('na',1.8,-1.77,-.6);human('hanh',2.31,2.42,-2);table(2.87,.34,1.32,.82);pages(2.91,.84,.46);targets.pay=[2.88,.92,.4]}
 if(n===10){human('na',1.65,-1.85,-.44);human('mai',-2.32,.78,1.15);human('bao',-2.24,-3.31,.38);bench(2.2,1.54);targets.wait=[2.14,.75,1.47]}
 }
 if(n===10){
 for(let x of [-3.42,3.42]){
 B(0xe3bd73,x,1.71,-5.32,.53,3.42,.53);B(ivory,x,3.45,-5.32,.72,.16,.72)
 for(let i=0;i<9;i++)B(0x365d62,x*.97-Math.sign(x)*i*.165,1.13,-5.31,.043,2.26,.046)
 for(let y of [.32,1.94])B(0x365d62,x*.97-Math.sign(x)*.66,y,-5.31,1.37,.065,.062)
 }
 sign('TRƯỜNG TRUNG HỌC CƠ SỞ HÒA AN',0,3.2,-5.33,6.58)
 for(let i=0;i<6;i++)B(ivory,-1.4+i*.56,.013,-5.84,.3,.013,1.21)
 }
 if(n===9){
 for(let j=0;j<12;j++)B(j%2?0xad5133:0xa6472c,-3.35+j*.606,3.36,-3.92,.62,.12,3.22).rotation.x=.15
 for(let x of [-3.32,3.32])cy(S,wood,x,1.58,-2.68,.13,3.15)
 B(steel,0,2.57,-4.36,7.8,.013,.013)
 for(let j=0;j<6;j++){
 let x=-2.6+.99*j,c=pick([ivory,0xb4c4ad,red,0x678898]);B(c,x,2.12,-4.36,.61,.9,.035);B(wood,x+.2,2.53,-4.33,.03,.147,.04)
 }
 }
 if(n===6||n===8){
 for(let a of [-1,1]){B(steel,a*3.65,1.82,-4.6,.12,3.64,.12);B(steel,a*3.65,1.82,.12,.12,3.64,.12)}
 let v=n===8?0x447982:0xb14b30
 for(let j=0;j<21;j++){let x=-3.64+j*.364,c=j%2?ivory:v;B(c,x,3.56,-2.22,.366,.08,5.5);B(c,x,3.4,.52,.366,.38,.062)}
 note(S,label(n===8?'ĐIỆN TỬ HAI MINH':'VÁ XE  •  BƠM HƠI',n===8?'#215150':'#973422','#ffeeaf',78),0,2.89,-4.55,4.08,.71)
 if(n===6){for(let j=0;j<5;j++)obj(S,dark,-3.32,.11+j*.19,-3.88,1,1,1,new T.TorusGeometry(.43,.096,8,32)).rotation.x=1.57}
 else {for(let j=0;j<3;j++){B(0x292b28,2.97,.39+j*.68,-4.18,1.19,.65,.6);B(0x566763,2.93,.39+j*.68,-3.868,.89,.54,.044)}}
 }
 if(n===3){sign('SÂN SINH HOẠT',0,2.84,-5.14,3.04);for(let x of [-1.6,1.6])cy(S,steel,x,1.56,-5.19,.07,3.12)
 for(let i=0;i<10;i++)B(ivory,-3.12+i*.68,.012,-.38,.47,.008,.045)}
}
