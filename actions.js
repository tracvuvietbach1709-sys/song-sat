const games={
 hoops:['Ném rổ','Ném khi vạch trắng vào vùng vàng','Ném',3],gym:['Theo nhịp Đức','Kéo người lên khi vạch chạm vùng vàng','Kéo xà',4],feed:['Cho gà ăn','Rải từng nắm trên nia, đợi đàn gà chạy đến','Rải thóc',3],cook:['Nồi canh','Vặn nhỏ bếp khi vạch nhiệt vào vùng vàng','Hạ lửa',3],pigs:['Máng cám','Dừng ở vùng vàng để đổ đều hai bên','Đổ cám',2],garden:['Tưới luống rau','Tưới vừa đủ từng hàng ở vạch vàng','Tưới nước',4]
}
let activeGame=null,gToken=0
function activity(k,done){
 const [title,desc,action,count]=games[k];let j=0,miss=0,lock=0,phase=0,center=55
 if(k==='hoops'){C.position.set(0,1.62,21.1);C.lookAt(0,2.43,26)}
 if(k==='feed'){C.position.set(33.33,1.5,24.6);C.lookAt(35,.35,26)}
 if(k==='gym'){C.position.set(13,1.63,22.42);C.lookAt(13,1.46,24.2)}
 function draw(){
 say(title,desc,[[action,press]])
 $('dialog').classList.add('skill')
 $('line').insertAdjacentHTML('afterend','<div id="meter"><div id="track"><i id="band"></i><b id="cursor"></b></div><div id="feedback"></div></div>')
 $('feedback').textContent='0 / '+count
 activeGame=()=>{
 let time=performance.now()/1000;phase=50+46*Math.sin(time*2.18)
 $('cursor').style.left=phase+'%';let tol=Math.min(49,14+miss*6)
 $('band').style.left=(center-tol)+'%';$('band').style.width=tol*2+'%'
 }
 }
 function press(){
 let t=performance.now()/1000
 if(t<lock)return
 let ok=k==='feed'||Math.abs(phase-center)<Math.min(49,14+miss*6)
 lock=t+(k==='hoops'?1.43:.51)
 if(k==='feed'){feedTime=t+5;for(let j=0;j<18;j++)orb(S,0xfcd877,35+rand(-.43,.43),.091,26+rand(-.58,.58),.05,.04,.04)}
 if(k==='hoops'){throwFrom.set(.34,1.25,21.68);throwTo.set(ok?0:.84,2.98,26);shotTime=t+1.35}
 if(ok){j++;tone(380+70*j,.4);center=35+Math.random()*30;miss=0}else{miss++;tone(118,.18)}
 $('feedback').textContent=(ok?'Được rồi':'Thử lại nhé')+'   ·   '+j+' / '+count
 if(j===count){lock=Infinity;dialogNext=null;setTimeout(()=>{activeGame=null;$('dialog').classList.remove('skill');$('meter')?.remove();done()},k==='hoops'?1400:760)}
 }
 draw()
}
Object.assign(tasks,{
 eggs:['Rổ trứng','Ba ổ lần lượt có 2, 3 và 1 trứng. Chọn số nhặt từ trái sang phải, chừa mỗi ổ một quả. Cuối cùng chọn tổng số nhặt được.','1|2|0|3','4|6'],
 class:['Bảng phấn','Chọn ba tiếng có vần ang theo thứ tự trong câu “Nắng vàng qua hàng cây, tiếng đàn vang xa”.','vàng|hàng|vang','nắng|đàn|xa'],
 laundry:['Trả đồ cho tổ','Lần lượt lấy áo của Khải, Tư và Lộc. Lộc để bút chì trong túi, chú Tư đính nút gỗ. Mai đánh dấu áo Khải ở gấu.','Chỉ đỏ|Nút gỗ|Bút chì','Dây xanh']
})
const chatExtras={
 duc:['Đức hay tập lúc nào?','Lúc chưa ai giành xà hết. Mùa mưa tui kê ghế bên hiên ngồi coi mưa. Cũng tính như một bữa tập kiên nhẫn vậy.','Bữa nào thi chạy anh đứng đích giùm nha.'],
 van:['Cô còn nhớ bệnh nhân đầu tiên ở đây không?','Nhớ chứ. Bị một cái dằm nhỏ xíu. Lấy ra xong, cậu ấy xin ở lại phụ cô cuốn bông tới trưa.','Sau đó tuần nào cũng sang. Tới giờ chỗ này cô vẫn để dư một cái ghế.'],
 dat:['Con gà nâu tên gì?','Cơm Cháy. Tổ bếp đặt. Tụi nó mang cơm xuống là con này nhận ra từ tiếng guốc.','Con trắng tên Cơm Nguội. Còn con đi một mình là Hạt Tiêu.'],
 quy:['Thầy có bao giờ quên tên ai không?','Quên chứ. Nhất là mấy ông anh em sinh đôi bên tổ ba.','Tôi nhớ họ bằng nét chữ. Một cậu viết tên mình mà tràn cả sang ô bên cạnh.'],
 nam:['Rau gì dễ trồng nhất?','Rau muống. Mà tới giờ tao vẫn thích trồng đậu vì hoa của nó đẹp.','Bữa nào nở tao gọi mày ra coi.'],
 phuc:['Cuốn đầu tiên cậu tự đọc là gì?','Tờ hướng dẫn pha sữa. Con gái em lớn rồi mà bà ngoại còn giữ cái hộp.','Giờ em tập đọc truyện cho nó.'],
 tan:['Bếp có món gì ngon nhất?','Món mà tụi nó giành nhau vét đáy nồi. Mai anh ở lại ăn thử nha.','À quên. Thôi bữa nay để em nấu.'],
 khoa:['Sao anh nhớ đồ từng người hay vậy?','Tôi nhớ từng vết vá. Có người về rồi, nhìn thấy cái áo giống là còn quen tay nhặt riêng.','Cái thau đỏ hồi trước là của một anh như vậy.'],
 sau:['Chú nuôi heo lâu chưa?','Từ hồi bằng tuổi thằng Đạt. Ngày trước nuôi ngay sau nhà, tụi nó ăn còn đúng giờ hơn tao.','Nghe tiếng chân lạ là chúng nó ngừng nhai liền.'],
 vu:['Hồi trước cậu chơi cho đội nào?','Đội hẻm số ba. Có đúng bốn người, đi đâu cũng phải mượn thêm một đứa.','Tôi toàn đem theo hai cái áo, đề phòng thằng đi mượn mặc trùng màu đội bạn.'],
 nhi:['Na học ở lớp có vui không cô?','Con thích vẽ. Thích ngồi cạnh cửa để nhìn cây bàng mỗi lần đổi màu lá.','Có một bạn ngồi cùng bàn giữ cho con cả xấp giấy vẽ.']
}
Object.assign(sideLines,chatExtras)
const freeList=[['basket','Chơi bóng rổ','hoops'],['gym','Tập xà','gym'],['feed','Rải thóc','feed'],['garden','Tưới rau','garden'],['pot','Phụ bếp','cook'],['pigs','Cho heo ăn','pigs']]
let freeTarget,prevPlace=''
function extraActivity(){
 freeTarget=null
 let p=C.position,where=zoneNames[world]
 if(district==='camp'){
 let closest=Infinity
 for(let [x,z,n] of points){let d=Math.hypot(x-p.x,z-p.z);if(d<closest){where=n;closest=d}}
 if(closest>9)where='Sân trại'
 for(let action of freeList){
 let v=new V(...targets[action[0]])
 if(v.distanceTo(p)>2.25)continue
 v.project(C);if(v.z>0&&v.z<1&&Math.abs(v.x)<.64&&Math.abs(v.y)<1.02){freeTarget=action;break}
 }
 }
 if(prevPlace!==where){prevPlace=where;$('where').textContent=where}
}
function freePlay(){
 let p=C.position.clone(),a=yaw,b=pitch
 let id=freeTarget[0],g=freeTarget[2];freeTarget=null
 C.lookAt(...targets[id])
 activity(g,()=>{C.position.copy(p);play();yaw=a;pitch=b})
}
