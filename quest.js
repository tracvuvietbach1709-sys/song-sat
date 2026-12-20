const tasks={
 paper:['Ghép giấy báo','Chọn ba mảnh để đọc thành một lời nhắn. Số ghi ngoài lề là ghi chú của tổ bếp.','Mời anh Khải|đến nhà thăm gặp|nhận hộp bút','để lại 12 phần cơm'],
 clock:['Đồng hồ bếp','Đồng hồ nhanh 10 phút, chỉ 15 giờ 10 lúc Khải đến. Loa gọi lúc 15 giờ 50, Khải đi trước 5 phút. Chọn giờ đến, rồi giờ đi.','15 giờ 00|15 giờ 45','15 giờ 10|15 giờ 50|15 giờ 55'],
 events:['Lời khai của ba người','Xếp từ sớm đến muộn. Lộc lấy chìa khóa lúc 15 giờ 20, cô Yến tới sau đó mười phút.','Khải xuống bếp|Lộc lấy chìa khóa|Cô Yến mang máy tới|Khải rời bếp|Loa gọi tập trung',''],
 money:['Sổ chi tiêu','Có 900 nghìn. Chọn các khoản lần lượt theo thứ tự vé xe, đi làm, gửi chị Hạnh rồi chọn số dư. Vé 120, đi làm 180, khoản hẹn 500.','120|180|500|100','80|200|60'],
 model:['Tra mục lục','Máy có tay xách vuông và hai loa, sáu phím. Đối chiếu kiểu máy rồi chọn đúng trang, cuối cùng chọn thông số dây ghi ở trang đó.','K6 • hai loa, sáu phím|Trang 14 • K6|42 mm • tr. 14','K4 • một loa|Trang 41 • K4|36 mm • tr. 41|K8 • tám phím|55 mm • tr. 26'],
 chain:['Tiếng cạch ở tiệm','Một vòng bàn đạp mất 2 giây, bánh xe mất 1 giây, xích mất 5 giây. Chọn ba lần phát tiếng tiếp theo sau giây 0 nếu lỗi ở xích.','Giây 5|Giây 10|Giây 15','Giây 1|Giây 4|Giây 12'],
 sound:['Ghép lại ký ức','Ghép các âm thanh từ đầu đến cuối. Chuông vang trước hai nhịp vỗ tay. Người giữ yên gọi Na, rồi ba mới nói sát máy.','Chuông xe|Vỗ tay|Tiếng bác Bình|Giọng ba','Lời rao bánh mì'],
 meals:['Chia cơm cho ba bàn','Mỗi bàn 6 người. Bàn hai có 2 người đến trễ, bàn ba có 1 người ăn cháo riêng. Chọn số phần cơm bưng ra cho từng bàn từ 1 đến 3, sau cùng là phần để dành.','6|4|5|2','1|3|7'],
 belt:['Lắp bộ truyền','Tra lại tài liệu nếu quên cỡ dây. Chọn dây đúng, móc vào bánh nhỏ rồi tròng qua bánh lớn. Quay thử bằng tay trước khi dùng máy.','Dây 42 mm|Bánh nhỏ|Bánh lớn|Quay thử|Chạy thử','Dây 36 mm|Dây 55 mm|Bỏ qua kiểm tra'],
 words:['Nháp lời hồi âm','Xếp lại những gì đã xảy ra ở đầu hẻm. Bắt đầu từ lúc dừng xe.','Dựng chân chống|Nghe Bảo gọi|Nhìn qua gương|Gạt chân chống|Bỏ đi','Không nghe thấy'],
 pack:['Gấp túi về nhà','Xếp từ đáy túi lên. Đồ mềm ở dưới cùng, kế đó là thư. Đặt hộp bút lên trên thư. Giấy tờ cần lấy đầu tiên khi ra cổng.','Áo quần|Thư của Na|Hộp bút|Giấy tờ','Khăn của Lâm|Ca dùng chung'],
 gate:['Ghi vào sổ hẹn','Na ra về lúc 16 giờ 30. Con muốn ba ở phía sau trường, bên cây bàng. Ghi giờ, cổng và chỗ chờ.','16 giờ 30|Cổng sau|Cây bàng','17 giờ 30|Cổng trước|Nhà xe'],
 radio:['Lưu ba kênh','Kênh 1 là bản tin sáng, kênh 2 là cải lương, kênh 3 là kể chuyện. Đọc nhãn chương trình trên các phím rồi lưu đúng thứ tự.','92 • Tin sớm|88 • Dạ cổ hoài lang|104 • Truyện đêm','96 • Đố vui|102 • Bóng đá'],
 fix:['Để con tự sửa','Chọn các việc theo thứ tự. Ba giữ xe, Na tìm dấu, xử lý chỗ cứng rồi thử trước khi chạy.','Giữ xe|Tìm vệt phấn|Nhỏ dầu vào mắt xích|Quay thử|Đạp một vòng','Thay chuông|Giành tay lái']
}
const names=Object.fromEntries(Object.entries(cast).map(([k,v])=>[k,v[0]]));names.k='Khải'
const steps=[];let chapter=0,locationId,heading
for(let s of script.trim().normalize('NFC').split('\n')){
 if(s.startsWith('#')){chapter++;locationId=Number(s.split(' ')[0].slice(1));heading=s.slice(s.indexOf(' ')+1);continue}
 if(s.startsWith('>')){let j=s.indexOf(' '),id=s.slice(1,j);steps.push({id,goal:s.slice(j+1),chapter,heading,area:locationId,lines:[]});continue}
 if(s)steps.at(-1).lines.push(s)
}
const curr=()=>steps[data.i]
let queue=[],backCam,focusActor,storyDone=false
function speak(id,txt,end){
 speaking=id;let actor=actors.find(a=>a.id===id)
 if(actor&&focusActor===id)portrait(actor)
 say(names[id]||id,txt,[[queue.length?'Tiếp':'Tiếp tục',end]])
}
function portrait(a){
 let p=a.body.position,x=C.position.x-p.x,z=C.position.z-p.z,d=Math.hypot(x,z)||1
 let dist=innerWidth<600?1.56:1.46;if(!valid(p.x+x/d*dist,p.z+z/d*dist))dist=d
 C.position.set(p.x+x/d*dist,targets[a.id][1]+.06,p.z+z/d*dist)
 if(a.id==='mai'&&world===4)C.position.set(-34.12,1.56,5.56);C.lookAt(p.x,targets[a.id][1]-.235,p.z);a.body.rotation.y=Math.atan2(x,z);a.rot=a.body.rotation.y
}
function act(){
 clickSound();backCam=C.position.clone();focusActor=curr().id
 if(cast[focusActor])portrait(actors.find(a=>a.id===focusActor))
 else{let p=targets[focusActor];C.lookAt(...p)}
 queue=curr().lines.slice()
 playing=queue.includes('!tune')
 if(playing&&noise){noise.gain.value=.09;[330,392,440,392,330].forEach((f,i)=>tone(f,.48,.02,'triangle',i*.34))}
 more()
}
function more(){
 speaking=''
 if(!queue.length)return advance()
 let line=queue.shift()
 if(line[0]==='+'||line[0]==='-'){
 let i=line.indexOf(' ');if(Boolean(data[line.slice(1,i)])!==(line[0]==='+'))return more();line=line.slice(i+1)}
 if(line.startsWith('!'))return puzzle(line.slice(1))
 if(line.startsWith('?')){
 let [key,a,b,c,d]=line.slice(1).split('|')
 function choose(choice,reply){data[key]=choice;queue.unshift(reply);more()}
 return say('Khải  /  Chọn lời đáp','',[[a,()=>choose(true,b)],[c,()=>choose(false,d)]])
 }
 let i=line.indexOf(' ');speak(line.slice(0,i),line.slice(i+1),more)
}
function puzzle(k){
 if(games[k])return activity(k,more)
 if(k==='tune')return tune()
 let [title,hint,correct,wrong]=tasks[k],seq=correct.split('|'),options=seq.concat(wrong?wrong.split('|'):[]),j=0
 for(let i=options.length-1;i;i--){let r=Math.floor(Math.random()*(i+1));[options[r],options[i]]=[options[i],options[r]]}
 function show(msg=''){
 let picked=seq.slice(0,j)
 say(title+'  •  '+j+'/'+seq.length,hint+(picked.length?'\n'+picked.join(' › '):'')+(msg?'\n'+msg:''),options.filter(s=>!picked.includes(s)).map(s=>[s,()=>{if(s!==seq[j]){tone(100);show('Chưa khớp. '+(k==='belt'?'Máy K6 dùng dây 42 mm.':'Thử lại bước này.'));return}
 tone(290+j*65);if(++j===seq.length){say(title,'Đã hoàn thành.\n'+seq.join(' › '),[['Tiếp tục',more]])}else show()}]))
 $('opts').classList.add('grid')
 }
 show()
}
function tune(){
 let speed=4,head=-3
 function refresh(){
 tone(330+speed*24,.36,.032)
 if(!speed&&!head)return say('Máy đã chạy đều','Kim đã đứng giữa vạch. Cả hai bên tai nghe vang lên cùng một nốt đàn.',[['Nghe thử',more]])
 say('Căn máy','Đưa cả hai kim về 0. Đổi tốc độ cũng làm lệch đầu đọc.\nTốc độ   '+speed+'      •      Đầu đọc   '+head,[
 ['Giảm tốc',()=>{speed--;head--;refresh()}],['Tăng tốc',()=>{speed++;head++;refresh()}],['Dịch trái',()=>{head--;refresh()}],['Dịch phải',()=>{head++;refresh()}],['Chỉnh lại từ đầu',tune]])
 $('opts').classList.add('grid')
 }
 refresh()
}
function play(){
 freeTarget=null;other=null;ready=false;stopTape();speaking='';setmode('play');face()
 let s=curr();$('chap').textContent=s.heading;$('goal').textContent=s.goal;$('joy').hidden=!touch
 $('help').textContent=touch?'Kéo để nhìn · Cần trái để đi · Chạm để tương tác':'WASD di chuyển  ·  Shift chạy  ·  Kéo chuột để nhìn  ·  E tương tác  ·  F chỉ đường  ·  M bản đồ'
}
function enter(carry=false){
 let old=district,n=curr().area;setup(n)
 if(!carry||district!==old){
 let [x,z]=({0:[-19,-10.1],3:[0,10],4:[-28,6],5:[-12,3],6:[0,3.4],7:[-27.5,35],1:[12,-12],2:[0,14],8:[-7,3],9:[7,3],10:[0,-6]})[n]
 C.position.set(x,1.6,z)}
 play()
}
function advance(){
 stopTape();C.position.copy(backCam);let before=curr();data.i++
 if(data.i===steps.length)return finish()
 save()
 if(curr().chapter===before.chapter)return play()
 setmode('fade');let b=$('curtain');b.textContent=curr().heading+'   /   '+zoneNames[curr().area];b.style.opacity=1
 setTimeout(()=>{enter(true);b.style.opacity=0},950)
}
function finish(){
 try{localStorage.removeItem(saveKey)}catch{}
 let score=['own','back','listen','teach','kind','apology','shift','pay'].filter(k=>data[k]).length
 let good=data.truth&&score>=4
 let lines=good?[
 ['Na','Ba đứng đây nha. Để con tự đi thử.'],
 ['Khải','Tôi buông tay. Nó đạp một mạch qua ngã tư rồi quay đầu. Lúc đi ngang, nó thò tay ra. Tôi tưởng nó cần vịn. Hóa ra nó muốn đưa tôi một tờ giấy.'],
 ['Bức tranh của Na','Con vẽ thêm ba ở đây. Ba đứng bên kia đường. Cái người cầm hai cái cặp là má. Con vẽ sai tay trái của ba, ba đừng sửa.'],
 ['Một tháng sau','Bảo vẫn giữ sổ tiền. Anh Bình chưa muốn gặp. Tôi về ăn tối đúng giờ nhiều hơn, dù cũng có bữa phải gọi về xin chờ. Trên cửa tiệm có một bức tranh dán bằng bốn miếng keo.'],
 ['Chú Tư','Khải, hôm qua con trai tao tới thăm. Tao làm y như mày nói. Nó kể tới đâu thì tao nghe tới đó. Lúc về nó còn quay lại hỏi ba có muốn ăn canh chua không.']
 ]:[
 ['Na','Thôi, ba cứ về trước đi. Con qua nhà bạn một lát.'],
 ['Khải',data.truth?'Tôi đã kể thật về đêm đó. Nhưng tới lúc con hỏi có thể tin vào những gì tôi hứa từ hôm nay không, tôi không tìm được một việc mình làm đến nơi đến chốn để kể cho con.':'Tôi đã hứa về tới nhà sẽ nói hết. Đến lúc Na hỏi lần nữa, tôi lại kể chuyện mưa, chuyện tối, chuyện mình sợ. Con im lặng gấp bức tranh lại.'],
 ['Một tháng sau','Mai nhắn tôi đừng qua trường chờ nữa. Na đi cùng mấy đứa bạn. Căn phòng tôi thuê phía sau tiệm đủ kê một chiếc giường và cái bàn vuông, bằng chừng góc giường tôi từng có ở buồng 7.'],
 ['Bức tranh của Na','Trên bàn là bản vẽ thử. Trong tranh có má, có bác Bình giữ yên xe, có Bảo đang cười. Phía bên kia đường, con bé để một khoảng giấy trắng.'],
 ['Khải','Ngoài hẻm, chuông xe ai kêu hai tiếng. Tôi đứng dậy. Rồi như đêm hôm ấy, tôi lại ngồi xuống.']
 ]
 story(lines,()=>say(good?'Kết thúc tốt':'Kết thúc xấu',good?'SONG SẮT   /   Có người đợi cửa':'SONG SẮT   /   Phía bên kia đường',[['Về màn hình chính',()=>home(false)]]))
}
function journal(){
 let list=steps.slice(0,data.i+1).filter(s=>s.chapter===curr().chapter)
 say('Sổ tay  /  '+curr().heading,list.map((s,i)=>(i===list.length-1?'› ':'– ')+s.goal).join('\n')+'\n\n'+zoneNames[world]+'   •   '+(data.i+1)+' / '+steps.length,[['Đóng sổ',play],['Đọc lại đoạn trước',()=>{let prev=steps[Math.max(0,data.i-1)];let history=prev.lines.filter(l=>!/^[-+!?]/.test(l)).map(l=>[names[l.split(' ')[0]],l.slice(l.indexOf(' ')+1)]);story(history,journal)}]])
}
const sideLines={
 tu:['Chú học viết thư từ bao giờ?','Từ hồi nhận thư đầu của con. Lúc ấy tao chỉ biết ký tên. Tao nhờ người đọc một lần rồi về chép từng chữ, thuộc lòng trước khi biết đánh vần.','Tao có một mẹo. Chỗ nào khó nói thì viết bằng bút chì. Viết xong chờ qua một đêm rồi coi có cần tẩy không.'],
 loc:['Sao em thích làm thợ điện?','Hồi nhỏ em hay ngồi ở bậc cửa tiệm sửa tivi. Có ông thợ treo tấm bảng “Đem xác máy tới, kể bệnh miễn phí”. Em thích nghe người ta kể hơn coi ổng sửa.','Em mở cái gì cũng nhớ chụp lại trong đầu trước. Có bữa ráp xong dư một con ốc, em nằm mơ thấy nó to bằng trái dừa.'],
 son:['Lần đầu thầy đưa người ra cổng thế nào?','Tôi đọc nhầm tên. Người ta lễ phép đứng chờ tôi đọc lại. Họ chờ mấy năm cho buổi sáng đó, vậy mà tôi đọc vấp. Từ ấy tôi đọc trước cả tối.','Có người dừng trên bậc cửa để buộc dây giày tới ba lần. Tôi học được cách lùi ra một bước.'],
 yen:['Cô chọn sách cho phòng đọc thế nào?','Tôi hỏi mấy anh muốn học điều gì sau khi về. Người ta xin sách nấu ăn, sổ sửa đồ, có anh chỉ xin truyện thiếu nhi để còn biết cháu mình đang đọc gì.','Có mấy quyển mất trang cuối. Tôi dán vào đó tờ giấy để ai thích thì viết cái kết của mình. Có quyển bây giờ dày gấp đôi.'],
 lam:['Anh nhớ nhất món gì ở nhà?','Cơm cháy chan nước cá. Nhà đông con, đứa nào dậy sớm mới giành được. Có bếp ga rồi, má tao vẫn để một cái nồi nhôm méo dưới gầm tủ.','Mai mốt mở quán tao treo nguyên cái nồi méo lên. Nghĩ ra cả tên quán rồi. Đừng kể tụi nó, tụi nó cười.'],
 mai:['Em còn giữ máy ảnh cũ không?','Bán lâu rồi. Em giữ lại cái thẻ nhớ. Có cái clip anh quay lộn, hai cha con đứng yên cười cả phút tưởng đang chụp hình.','Tối nào rảnh em mở cho coi. Con Na cứ bảo chân mày nó giống anh ở trong đoạn đó.'],
 binh:['Anh tập cho bao nhiêu đứa đi xe rồi?','Hết cái xóm này. Đứa cuối là con mày. Đứa đầu là mày đó, quên rồi hả?','Có một đứa đạp thẳng vô hàng rau. Từ hôm ấy tao chỉ dạy sau giờ chợ tan.'],
 hanh:['Dạo này chị đi làm ca nào?','Tao đổi qua ca sớm. Chiều còn tranh thủ đón cháu. Tụi nhỏ cứ ra trường là đói bụng, đứa nào cũng ăn được hai ổ bánh mì.','Chạy ngang tiệm thì cho tao gửi lời hỏi cô bán bánh mì. Cổ để dành phần cháy giòn cho tao mấy năm nay.'],
 bao:['Cái đồng hồ em đeo còn chạy không?','Còn. Hồi mới học nghề em sửa đi sửa lại một mình nó suốt hai tháng. Từ bữa được lãnh tiền công em đổi dây, chứ cái mặt giữ nguyên.','Kim phút đi nhanh một chút. Nhờ vậy em chưa trễ xe lần nào.'],
 hai:['Chú còn giữ hộp đồ nghề đầu tiên à?','Giữ chứ. Tụi bây đứa nào học xong cũng quên lại một món. Tao đánh dấu từng đứa bằng một màu sơn.','Màu xanh là của mày. Giờ sơn bong gần hết rồi. Tao vẫn nhớ.'],
 na:['Con còn nuôi con mèo không?','Nó có tên rồi ba. Tên là Cục Pin, vì nó ngủ dưới ngăn kéo để pin của ba. Má kêu Pin ơi là nó chạy ra, còn con kêu nó giả bộ ngủ.','Mấy bữa nay nó học được cách mở tủ. Ba phải để hộp bút lên cao, chứ nó thích cắn mấy cái dây lắm.']
}
let other=null
function chat(a){
 let [q,r,r2]=sideLines[a.id],p=C.position.clone(),y=yaw,h=pitch
 function leave(){C.position.copy(p);play();yaw=y;pitch=h;other=null}
 portrait(a);speaking=''
 say(names[a.id],'',[ [q,()=>{speaking=a.id;story([[names[a.id],r],[names[a.id],r2]],leave)}],['Để lúc khác',leave] ])
}
