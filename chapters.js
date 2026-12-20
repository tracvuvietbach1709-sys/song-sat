const script=`
#0 01  Hai ngày trước khi về
>tu Hỏi chú Tư về lá thư
tu Này Khải, nếu có người cho mày chọn lại đúng một buổi trong bốn năm ở đây, mày chọn buổi nào?
k Buổi chiều mai. Qua chiều mai là sáng tôi được về. Chú đang giấu cái gì sau lưng vậy?
tu Thư con Na. Nãy tao nhặt dưới chân giường. Sao mày còn để nguyên cái tem chưa bóc? Mấy lần trước mày đọc đến thuộc cả tên ông phát thư.
k Hôm thứ hai vợ tôi nhắn là con bé xin đổi họ. Tôi sợ trong thư có tờ giấy cần mình ký.
tu Vậy để tao ngồi đây. Mày cứ mở ra, gặp chỗ nào khó đọc thì chửi cái bóng đèn yếu. Tao biết đường nhìn chỗ khác.
?trust|Kể chú nghe về lá đơn|tu Hồi con trai tao lấy vợ, nó cũng tính bỏ trống tên cha trên thiệp. Tao đi trách con dâu suốt một năm. Hóa ra là ý thằng nhỏ. Muốn biết thì hỏi con mình, đừng đi hỏi vòng như tao.|Cất chuyện gia đình lại|tu Ừ. Tao đem cái ca qua bên kia. Đừng để thư sát cửa sổ, bữa nay gió dữ.
>letter Đọc thư trên tủ cạnh giường
na Ba, lớp con được giao vẽ một chuyện có thật về nhà mình. Con vẽ tiệm sửa xe, cái hẻm, con mèo. Đến lúc vẽ ba thì con không biết vẽ ba ở đâu.
na Con gấp tranh bỏ vào hộp bút cũ. Má bảo hôm nay đem đi cho ba. Có mấy câu con viết ở trang cuối. Ba đọc một mình thôi, nghe ba.
na Tái bút. Con có hỏi má về chuyện đổi họ. Ba đừng mắng má. Chiều thứ sáu con phải ở trường đến bốn giờ rưỡi. Đừng đứng ở cổng trước.
k Phía dưới chỗ dán tem có một dấu tay màu xanh. Tôi lấy ngón cái chồng lên thử. Lần trước tay con bé còn nhỏ hơn tay tôi gần một đốt.
>loc Tìm Lộc, người nhận thư hộ
loc Anh kiếm cái hộp nhựa hả? Sáng bên nhà thăm gặp chuyển vào hai món. Thư anh, với cái giấy báo có đồ gửi. Em kẹp giấy đó trong sổ của anh Lâm.
k Rồi sao em biết là hộp nhựa?
loc Hộp đựng bút có hai con cá phải không? Hình nó vẽ trên phong bì kìa. Em hồi nhỏ cũng có một cái, mà chưa bỏ được cây bút nào đã lấy đựng dế.
loc Anh sắp ra rồi, chỉ em cái máy bên xưởng với. Hôm qua em mở ra tính lau giùm, có cái vòng đen rơi xuống. Em ráp lại rồi mà bấm nút nó kêu như con muỗi.
?teach|Hứa cùng Lộc sửa máy|loc Thiệt nha. Em muốn tự tay ráp cho được. Mỗi lần em đụng tới đồ là người ta giành làm giùm, cuối cùng em chỉ giỏi đứng nhìn.|Bảo Lộc đợi cán bộ kiểm tra|loc Dạ. Nếu thầy hỏi, anh cứ nói em mở. Em tự nhận. Anh đừng mất buổi gặp vì em.
>lam Xin Lâm tờ giấy báo
lam Lộc kẹp giấy vào sổ chia cơm. May chưa dính canh. Có hai dòng bị nhòe. Mày nhìn con dấu trước, đừng nhìn con số tao ghi bên lề.
k Trên góc có số bảy, dưới này lại ghi mười hai. Nhà thăm gặp nào vậy?
lam Bảy là số buồng. Mười hai là phần cơm tao phải để lại cho tổ sửa sân. Ba mảnh giấy rách ở dưới đó, mày ghép lại đi.
!paper
lam À, trước khi ra sân nhớ coi dưới gối chú Tư. Ổng nhờ tao kiếm ai đọc giùm một tờ giấy. Tao đọc tới dòng đầu ổng giật lại, kêu tao nhiều chuyện. Chắc chịu cho mày đọc.
>bed Xem mảnh giấy ở giường dưới
k Đó là mẫu thiệp cưới vẽ trên bìa hộp bánh. Chỗ tên cha chú rể bị gôm nhiều đến nỗi giấy mỏng đi, soi lên thấy ánh sáng lọt qua.
tu Nó cưới lâu rồi. Cái này tao tập viết cho khỏi quên tên con dâu. Lúc nhận được thiệp tao giận quá, xé mất. Giờ tới tên vợ nó cũng phải đi hỏi người quen.
k Chú muốn con viết giùm một lá thư không? Giấy con còn nhiều.
tu Cho tao mượn cây bút thôi. Tao tính tự viết. Mày với tao cứ hay nhận làm thay người khác, riết rồi không biết người ta cần cái gì.
+trust tu Cái chuyện đổi họ, đừng có tập trước câu trả lời. Để nó hỏi hết câu đã.
>door Đi qua cửa chính ra sân
son Tổ bảy! Khải đâu rồi? Qua đây tôi hỏi chút. Sau buổi tập anh có lịch thăm gặp. Nhớ mang theo tờ giấy báo.
#3 02  Khoảng sân có cây khế
>son Gặp cán bộ Sơn ngoài sân
son Cái máy học ngoại ngữ tổ điện nhận từ phòng đọc không chạy nữa. Phiếu bàn giao còn chữ ký của anh. Hôm qua sau giờ kiểm tra, anh đưa chìa khóa tủ dụng cụ cho ai?
k Tôi để trên bàn. Lúc đó bếp gọi xuống coi cái nồi cơm, tôi tính đi năm phút rồi lên.
son Anh Lâm ghi anh ở bếp gần một tiếng. Tôi hỏi để tìm đoạn bị bỏ trống trong sổ. Nếu hôm nay tổ không ghi lại được quá trình sử dụng, mai tôi chưa thể giao máy cho các anh sửa.
?own|Nhận đã bỏ quên chùm chìa khóa|son Vậy ghi nguyên câu đó. Tôi sẽ hỏi những người có mặt. Anh cũng cần nghe họ kể, vì lúc anh đi còn có một người trả máy ở cửa sau.|Chỉ kể chuyện Lộc mở máy|son Chuyện ấy Lộc đã nói với tôi. Tôi vừa hỏi một câu khác. Anh còn nhớ mình dặn ai trông tủ không?
>quy Điểm danh với cán bộ Quý ở bàn trực
quy Anh coi tờ này rồi đọc số người thực có mặt. Tổ ghi mười hai, tôi đếm đi đếm lại chỉ mười một. Mấy anh giỡn tôi phải không?
k Thiếu Đạt. Sáng nó ôm cái rổ tre đi tìm chú Sáu. Tôi có ký cho nó đổi ca.
quy Thì ghi tên người đổi ca vô đây. Đừng ký một cái rồi thôi. Hôm trước có người lên y tế mà cả tổ đi tìm hai tiếng. Sổ này nhiều lúc rườm rà, tới khi cần mới biết.
>vu Qua sân bóng rổ gặp Vũ
vu Còn nợ tôi một trái đó nha. Thắng thì tôi giặt áo cả đội, thua anh đem áo dơ qua cho Khoa. Giờ đừng có lấy cớ tay cứng.
k Từ ngày nào mà cậu tự đặt luôn phần thưởng vậy?
vu Từ bữa có người ném ba trái trượt cả ba rồi đi về, để quên nguyên cái khăn trên vành rổ.
>basket Nhặt bóng và ném rổ
vu Tới vạch vàng thì thả tay. Đừng nhìn theo trái bóng. Nhìn vành rổ ấy.
!hoops
>duc Theo Đức sang khu tập thể lực
duc Chân trái lên trước. Anh đứng bên này đỡ tôi một hiệp. Bữa nay tự dưng mất hứng tập.
k Có chuyện ở nhà à?
duc Hàng tháng anh trai tôi gửi một tấm ảnh thằng nhỏ. Bữa nay gửi hình nó biết đứng. Tự nhiên nhìn cái xà nhớ ra từ lúc nó sinh đến giờ tôi chưa bế nó lần nào.
?kind|Hỏi Đức tên con, ở lại tập cùng|duc Tên Minh. Tui muốn sau này nó thấy ba nó làm được cái gì đó. Nào, anh giữ nhịp, tui kéo.|Giục Đức tập cho kịp giờ|duc Ừ, sắp tới còi rồi. Tập xong anh đi trước đi.
>gym Tập cùng Đức bên thanh xà
!gym
duc Được rồi. Hít một hơi coi. Thấy nhẹ đầu chưa? Đi vòng qua trại gà giùm tôi, nhắc Đạt lát đem cái rổ về.
>dat Gặp Đạt trong khu chăn nuôi
dat Anh ngó chân con gà nâu kìa. Nó cứ đứng nhìn mấy con khác ăn. Chú Sáu nói nó nhát, chứ em thấy nó khôn. Chờ hết đám kia, nó moi nguyên ổ thóc dưới đất.
k Hồi nhỏ nhà tôi cũng có một con y vậy. Má tôi đem bán, hai bữa sau nó tự đi bộ về. Mất cả tiền lẫn gà.
dat Anh rải bên cái nia kia. Để dành cho con nâu một nhúm cuối nghe.
>feed Rải thóc cho đàn gà
!feed
>nest Nhặt trứng ở ba ổ rơm
dat Ổ trái hai trứng, ổ giữa ba, ổ cuối một. Để lại mỗi ổ một quả nếu có. Phần còn lại bỏ vô rổ, ghi số quả cho anh Lâm.
!eggs
>sau Tìm chú Sáu bên chuồng heo
sau Lại cái rổ của bếp hả? Khoan đem đi. Mấy con heo nghe tiếng rổ tưởng cơm tới, quậy đổ hết nước rồi. Mày phụ tao đổ cám. Tao cột lại cái máng.
>pigs Đổ cám vào máng
!pigs
sau Được rồi đó. Lúc mày mới vô, mày đứng nép bên hàng rào xin tao cho làm cái gì khỏi nói chuyện với ai. Giờ thì đi đâu cũng có người réo. Mày có thấy mắc cười không?
>lam Đối chiếu giờ xuống bếp với Lâm
lam Mày xuống lúc tao bắt đầu bắc nước. Trên đồng hồ bếp là ba giờ mười. Nhưng nó chạy nhanh mười phút từ hồi cúp điện. Đừng lấy nguyên giờ đó ghi vào.
k Còn lúc tôi lên? Tôi nhớ có tiếng loa gọi tập trung. Tôi đang rửa cái vá, anh kéo tay tôi ra.
lam Loa gọi lúc bốn giờ kém mười. Mày đi trước tiếng loa năm phút. Tao nhớ vì tao xin mày coi lại cái dây nồi hấp mà mày bảo mai tính.
lam Tao cũng phải ghi rõ cái lỗi của tao. Bếp hôm đó có người trực điện mà tao cứ quen miệng gọi mày. Nghĩ bụng sắp về rồi, nhờ thêm một bữa.
!clock
>loc Hỏi Lộc về chiếc máy bị hỏng
loc Hồi ba giờ hai mươi em cầm chìa khóa. Đến ba rưỡi cô Yến mang máy qua. Cô nhờ kiểm tra vì học viên lớp đọc không nghe được bài. Em cứ tưởng anh cho phép.
k Nó đã hỏng trước lúc em tháo ra à? Sao lúc ở buồng em không kể?
loc Máy có chạy nhưng tiếng kéo dài, nghe một chữ thành ba. Em tính sửa cho anh bất ngờ. Thấy vòng cao su rớt ra, em hết dám nói.
+teach loc Anh hứa chỉ em thì đừng giành cái tua vít nha. Em sẽ vẽ từng bước ra giấy, sau này anh về còn có cái coi.
-teach loc Em ghi sẵn việc mình làm lên mảnh bìa. Em ngại nói trước tổ, nhờ anh đứng gần cho em đỡ run.
?back|Cùng Lộc đi trình bày|loc Cho em nói trước. Nếu anh nói trước, kiểu gì em cũng chỉ biết gật đầu.|Để Lộc tự kể lại|loc Cũng được. Em đi rửa tay đã. Không hiểu sao cứ hồi hộp là tay em ướt nhẹp.
>tu Tìm chú Tư bên ghế đá
tu Mày có thấy cây khế góc sân không? Hồi tao vào nó thấp ngang bụng. Tao cứ lấy móng tay bấm lên thân cây đánh dấu mỗi dịp Tết. Bây giờ cái dấu nằm nguyên dưới gốc.
k Chú tưởng cây lớn thì vết bấm cũng lên cao theo hả?
tu Ừ. Tao tưởng nhiều thứ bậy lắm. Hồi thằng nhỏ còn qua thăm, nó ngồi im là tao nghĩ nó hết thương. Bữa cuối nó nói mỗi lần nó định kể chuyện thì tao hỏi điểm thi.
tu Nãy cô Yến đem cái hộp bút qua nhờ tao coi cái bản lề. Nhìn hai con cá biết ngay là của con Na. Đừng để vợ mày chờ lâu.
>son Chốt biên bản với cán bộ Sơn
son Tôi có lời của ba người. Giờ anh thử đặt lại các sự việc theo thứ tự. Chọn việc xảy ra trước rồi đến việc xảy ra sau. Đọc lại nếu thấy có gì chưa khớp.
!events
+own son Anh đã nhận phần chìa khóa của mình. Lộc sẽ ghi việc tháo máy. Tôi ghi phần mình vì giao việc nhưng không kiểm tra cuối buổi.
>nam Ghé vườn rau gặp Nam
nam Bếp đặt rau nấu canh. Mày coi luống nào lá ngoài rũ xuống thì tưới trước. Mấy cây nhỏ kia mai người mới nhận, chừa lại cho họ một việc.
>garden Tưới rau và hái lá cho bếp
!garden
>van Ghé trạm y tế gặp cô Vân
van Đặt cái túi rỗng lên đây, cô thay bông băng mới cho tổ. Tay anh sao dính mực hết vậy?
k Chắc do giấy than. Cô còn nhớ bữa đầu tôi tới đây không? Cô hỏi chỗ nào đau, tôi nói đau bao tử.
van Nhớ. Hỏi thêm hai câu anh thú thật chỉ muốn được ngồi một chỗ không có ai nhìn. Bữa nay thế nào?
k Bữa nay chắc ngồi được bên cạnh người khác rồi cô.
-own son Tôi ghi bổ sung việc anh để chìa khóa trên bàn. Lần tới kể từ lúc mình còn ở trong phòng. Đến đoạn mình đi vắng thì để người ở lại kể.
+back loc Em nói được rồi anh. Mới có ba câu thôi mà như chạy hết hai vòng sân.
-back loc Em đã tự ký tên. Em viết cái chữ L bự quá, tràn ra ngoài ô luôn.
son Qua gặp chị Mai đi. Chiều ghé phòng đọc lấy tờ hướng dẫn. Mai có buổi thực hành cuối cùng của hai anh.
#4 03  Hai bên chiếc bàn
>yen Gặp cán bộ Yến ở nhà thăm gặp
yen Tôi tính dán lại nắp hộp rồi thôi. Chị Mai nói con bé còn muốn ba nó sửa. Anh cầm nhẹ thôi, mấy cái góc nứt hết rồi.
k Hồi mua nó còn được tặng kèm một cục gôm hình con dâu. Con bé đem cất tủ lạnh. Nó sợ trời nóng thì dâu hư.
yen Vậy anh coi ngăn nhỏ phía trong. Tôi thấy cái gì đo đỏ. Chị Mai ngồi bên kia rồi, từ nãy cứ chỉnh cổ áo hoài.
yen Nhà anh còn hai mươi phút. Chị ấy đi xe từ lúc bốn giờ sáng. Tôi để bình nước cuối bàn, lát nữa nhờ anh mang ly lại đây.
>mai Gặp Mai bên vách kính
mai Anh ốm đi hả? Đứng gần em coi. Cổ áo rộng cả một vòng. Đồ em mang chắc sửa lại mất.
k Em, con nó định đổi họ thật sao? Anh tìm trong phong bì không thấy giấy. Em có đem theo không?
mai Vừa rồi cô giáo cho làm cây gia đình. Một đứa trong lớp tìm tên anh trên mạng rồi gửi cái bài báo vào nhóm. Na về hỏi nếu đổi họ có hết người tìm ra không.
mai Em nói là em không biết. Tối nó ôm con mèo ngủ ngoài ghế. Sáng hôm sau tự cuốn tờ giấy bỏ vào cặp. Nó chưa nhờ ai ký cả.
?listen|Hỏi Mai đã xoay xở ra sao|mai Bốn năm anh mới hỏi em câu này. Có bữa em đi đón con trễ, thấy nó ngồi sau quầy bảo vệ ăn cơm hộp với chú trực. Nó bảo quen rồi. Em nghe chữ quen mà về tới nhà còn khóc.|Nhờ Mai nói con giữ họ của ba|mai Anh về rồi tự nghe nó nói. Em không muốn tối nào cũng phải đem lời người này qua phòng người kia. Nhà có mỗi hai cái cửa mà em đi mỏi chân.
>form Đọc các khoản ghi trên tờ giấy gấp
mai Đây là tiền lương em, tiền học kỳ mới, khoản gửi chị Hạnh và tiền trọ. Mấy con số khoanh tròn là đã đóng. Em sợ anh cầm ít tiền về lại đem mua quà hết.
k Anh còn chín trăm nghìn. Em trừ giúp anh xem sau khi mua vé, gửi phần đã hẹn và để dành tiền đi làm tuần đầu thì còn bao nhiêu.
mai Anh tự tính đi. Cầm cái bút này. Cứ mỗi lần có tờ giấy dính tới tiền anh lại đẩy về phía em. Từ tháng sau hai đứa chia nhau giữ sổ.
!money
mai Đúng rồi. Bấy nhiêu đủ mua dây đàn mới, chứ cây đàn cũ dưới chợ người ta đòi sáu trăm. Con Na biết nhà mình đang thiếu. Nó chỉ mong anh đừng hứa rồi quên.
>mai Hỏi về gia đình người bị nạn
mai Chị Hạnh vừa nghỉ một ca ở xưởng may để đưa anh Bình đi đo lại nẹp chân. Đợt trước mình gửi trễ sáu ngày. Chị phải mượn má chị.
k Anh tính sáng về ghé thẳng nhà xin lỗi. Bốn năm nay anh viết mười mấy lá mà có lá nào gửi được đâu.
mai Em hỏi rồi. Anh Bình không muốn gặp anh. Chị Hạnh bằng lòng nhận điện thoại để nói chuyện tiền. Gặp nhau hay không để người ta chọn.
k Hồi trước cứ sáng sớm ảnh ghé uống cà phê, mấy cái ly mẻ nhà anh ảnh cũng thuộc. Anh cứ tưởng về là ra ngồi lại ở cái ghế đó được.
mai Cái ghế đó gãy từ năm ngoái. Chính tay anh Bình đóng cho nhà mình cái khác. Anh đừng lấy chuyện đó làm cớ đi tìm ảnh.
>loc Nghe Lộc gọi bên dãy ghế chờ
loc Chị Mai về rồi hả anh? Mẹ em nhắn chuyến xe bị hủy. Em đem xuống đây hai trái ổi từ sáng, giờ cầm về chắc tụi nó cười.
k Chia anh một trái đi. Anh còn cái khăn giấy trong túi, trải ra đây. Hồi nãy chú Tư dặn anh đừng hỏi điểm con bé. Cuối cùng anh còn quên hỏi nó cao bao nhiêu.
loc Anh muốn biết hả? Trên ảnh chị đưa em coi, đầu nó cao hơn cái khóa cửa đúng một gang. Em nhớ vì ở nhà ngoại em có cái cửa giống hệt.
loc Anh qua phòng đọc gặp cô Yến nhớ hỏi giùm cuốn tập đánh vần. Em muốn hôm nào má tới, đọc cho bả nguyên một trang.
>phuc Đến phòng giáo dục tìm Phúc
phuc Hồi đầu Lộc đọc chậm cả lớp hay cười. Giờ tới chữ nào khó tụi em cãi nhau trước, Lộc ngồi chỉ lại từng đứa. Anh coi bài cô để trên bảng nè.
>board Ghép vần với Phúc trên bảng lớp
!class
phuc Anh viết tên con anh dưới chữ nắng đi. Na. Vậy là lần sau em nhớ chữ đó rồi.
#5 04  Những dòng bị bỏ trống
>yen Xin cô Yến sổ bàn giao và tài liệu
yen Máy lớp bên còn chạy tốt. Tôi đánh dấu đúng đời máy trong quyển gáy xanh. Hai cái giống hệt nhau, chỉ khác số phím.
k Lộc muốn đọc bài cho má nghe. Chết thật, mấy lần tôi đưa nó tờ hướng dẫn toàn chữ nhỏ xíu rồi cứ đứng đó giục.
yen Lộc đọc được. Chỉ hay lẫn thứ tự khi có người đứng nhìn. Tôi cho cậu ấy đánh dấu chỗ nghỉ bằng bút chì. Nhìn từ xa thì tưởng cậu ta đang chấm bài cho tôi.
yen Tôi còn giữ một thứ của anh. Hồi mới vào, anh mượn tập truyện rồi quên tờ tường trình trong đó. Tôi gấp lại, đặt trên bàn bên phải. Anh muốn lấy thì lấy.
>log Tìm mục sửa máy trong sổ
k Có ba đời máy dùng chung một quyển hướng dẫn. Trang đầu dính vết dầu tròn như đáy chai. Ở lề, một người đã viết thêm cách nhận biết bằng số nút và kiểu tay xách.
yen Anh nhớ chiếc bên xưởng có tay xách vuông, hai loa, sáu phím. Hôm qua tôi tra nhầm cái loại một loa. Cầm nhầm túi dây về là lại phải quay sang đây.
!model
k Bên dưới sơ đồ có nét chữ nguệch ngoạc của Lộc. “Chỗ này quay chậm thì giọng cô nghe giống giọng chú Tư.” Tôi xé một mảnh giấy đánh dấu đúng trang.
>tu Hỏi chú Tư về bức thư viết dở
tu Mày ngồi xuống đây đọc câu này. “Ba biết bữa đó con bận nên không tới.” Nghe có giống đang trách nó không?
k Chú muốn nói chuyện gì ở câu kế tiếp?
tu Muốn hỏi quán cơm nó mở còn bán canh chua cá hú không. Hồi nó bảy tuổi tao dắt đi chợ, nó đòi mua nguyên cái đầu cá đem về nấu. Má nó la quá trời.
?letter|Gợi ý mở đầu bằng chuyện nồi canh|tu “Bữa nay ba thèm canh chua.” Ờ, nghe giống tao hơn. Để tao viết thêm vụ nó giấu trái me trong túi quần rồi đem ngâm nguyên cái quần vô thau.|Khuyên chú nói thẳng mình nhớ con|tu Tao viết được chữ nhớ rồi. Tới chữ con thì bị lem. Cho tao mượn cái góc giấy của mày kê dưới tay coi.
tu Cái tờ cô Yến để lại, mày đọc một mình đi. Tao qua coi báo. Cái gì người ta chưa kể thì mình ngồi xa một chút.
>diary Mở bản tường trình năm đầu
k “Lúc 20 giờ 10, trời mưa, tầm nhìn hạn chế. Sau khi xảy ra va chạm, tôi rời hiện trường trong trạng thái hoảng loạn.” Tôi viết kín hai trang. Câu nào cũng nghe như của người khác.
k Mặt sau là sơ đồ con hẻm. Cái chấm tròn cạnh tiệm tạp hóa là chỗ tôi đã dừng xe. Tôi nhớ mình dựng chống, cúi nhặt chiếc dép vừa tuột. Tôi còn đủ bình tĩnh phủi cát bám ở gót.
k Bên kia đường có người gọi đích danh tôi. Đọc đến đây tôi thấy cổ mình khô rát. Trong bản tường trình tôi không hề ghi tên người ấy.
>lam Tìm Lâm ở cuối phòng đọc
lam Hồi mới vào, đêm nào mày cũng hỏi tao là nếu quay lại sau mười phút thì có tính là bỏ đi không. Mày nhớ tao trả lời sao không?
k Anh hỏi tôi có quay lại không. Rồi anh trở mình ngủ tiếp.
lam Tao lúc đó đang thức. Tao chờ mày trả lời đến sáng. Khải, mày kể cho tao nghe buổi chiều trước khi xảy ra chuyện đi. Cái đoạn mày vừa ghé tiệm vá xe ấy.
k Mùi keo vá ruột xe. Cái đài đặt cạnh bình trà. Hôm đó là ngày đầu tiên con Na đi xe đạp mà không cần anh Bình giữ yên phía sau.
#6 05  Con hẻm bốn năm trước
>binh Gặp anh Bình trước tiệm vá xe
binh Ê, đừng kêu con Na quay lại. Nó đang đạp ngon trớn. Mày cứ gọi tên là nó ngoái cổ rồi té. Đứng đây im im vỗ tay được rồi.
k Sao anh buông yên hồi nào mà em không hay vậy? Hồi sáng nó còn bắt em thề không được thả.
binh Tao chạy theo sau cả con hẻm cho nó nghe tiếng dép. Nó tưởng tao còn giữ. Chạy tới quán chè tao hụt hơi, đứng lại luôn. Nó đi thêm ba vòng mới biết.
binh Bữa nay sinh nhật mày, tao mua sẵn nửa ký nghêu. Lát rủ Mai với nhỏ qua nhà ăn cháo. Còn cái xe của khách ở góc kia, phụ tao tìm coi sao đạp mấy vòng nó lại kêu.
>bike Kiểm tra chiếc xe đạp cạnh tiệm
k Tôi dựng xe lên. Đến giờ tôi vẫn nhớ từng vệt sơn tróc. Bên trái tay lái quấn vải đen, ghi đông gắn cái chuông hình trái cà chua. Hồi đó anh Bình dạy tôi đừng vội thay đồ mới.
binh Nghe đi. Nếu cứ một vòng bàn đạp kêu một lần thì coi giò đạp. Một vòng bánh xe một lần thì coi bánh. Còn cái này phải chờ đúng một vòng sợi xích. Mày đánh dấu bằng viên phấn xem.
!chain
binh Thấy cái mắt xích bị cứng chưa? Nhỏ giọt dầu vô đó. Còn viên phấn để lại cho tao. Con Na lấy phấn thợ vẽ ô ăn quan hết sạch rồi.
>hanh Mang ly trà sang cho chị Hạnh
hanh Khải, lát đừng cho ông Bình vác cái bình nước một mình. Nãy ảnh leo lên ghế thay bóng đèn suýt bổ nhào. Ngày nào cũng nhận sửa thêm vài món, tiền công thì quên lấy.
k Chị mà tính đủ tiền vá xe cho nhà em chắc mua được cái tủ lạnh rồi.
hanh Tao có ghi sổ hết. Đợi con Na lớn tao bắt nó chở tao đi chợ trừ dần. Mày muốn coi ảnh hồi mày còn tóc dài không? Bảo mới tìm được tấm hình cả đám đứng trước tiệm.
hanh Trong hình mày cười mà thiếu nguyên cái răng cửa. Cuối năm ấy má mày dành tiền làm răng cho mày, còn khoe với từng người đi ngang. Nhớ bả ghê.
>bao Hỏi Bảo về bữa tối hôm ấy
bao Anh Khải, em đậu trường nghề rồi. Qua tháng cho em qua tiệm anh học hàn bo mạch nha. Chú Bình cứ kêu em ở đây nối xích hoài chắc em thành thợ xe mất.
k Ừ. Mà tối nay anh có hẹn ngoài quán rồi. Chừng chín giờ anh mới về. Nói chú đừng chờ cơm.
bao Vậy để xe lại em chở anh ra. Bữa trước anh nói uống có một lon, rồi tới hồi đứng lên phải vịn vai em mới mang được dép.
k Tôi đã cười. Tôi vỗ lên yên xe hai cái, nói mình thuộc đường về đến mức nhắm mắt chạy cũng được. Có những câu đùa tôi chỉ nhớ ra sau khi không còn ai cười nữa.
>radio Ghé chiếc đài cạnh bàn thợ
k Tiếng rè của cái đài tắt ngúm khi tôi rút phích. Trong khoảng im sau đó, từng âm thanh của buổi chiều ấy trở về. Tôi nhớ con Na bóp chuông, rồi tiếng người ngoài hẻm vỗ tay.
!sound
binh Đi thẳng đi Na! Chú buông lâu rồi! Nhìn phía trước kìa!
k Rồi giọng tôi sát micro. “Nhỏ này gan giống ba.” Ngày ấy tôi đã nhận về mình chút công lao nhỏ xíu đó. Người chạy đến hụt hơi đứng bên kia đường, thở hổn hển.
>bao Trở lại đầu hẻm khi trời tối
bao Anh Khải! Anh dừng lại đi! Em gọi người tới rồi. Anh ra phụ em đỡ chú với!
k Tôi nhìn qua kính chiếu hậu. Bảo cởi áo khoác, quỳ trên đường. Chiếc xe của anh Bình nằm nghiêng, bánh sau còn quay. Cây chống xe của tôi đã chạm đất.
bao Anh có nghe không? Anh Khải!
k Tôi nghe rõ. Tôi đã nghĩ đến chuyện người trong hẻm sẽ nói gì với má tôi. Tôi nghĩ đến tiền viện, nghĩ tới chuyện mất tiệm. Rồi tôi gạt chân chống lên.
?memory|Nhớ lại tên người đã gọi mình|k Bảo. Em đứng đó một mình, mười tám tuổi. Suốt bốn năm tôi gọi em là “người đi đường” mỗi lần kể tới đoạn này.|Dừng ký ức ở tiếng gọi|k Tôi nhắm mắt. Tiếng dép của anh Bình chạy sau chiếc xe đạp lẫn vào tiếng bánh xe quay. Tôi gấp tờ giấy lại.
#7 06  Bữa cơm cuối tuần
>tan Gặp Tấn nhận ca nấu bếp
tan Đúng lúc quá. Anh cầm cái vá. Hôm nay là ca đầu em đứng bếp chính. Nấu cho cả trại hồi hộp hơn hồi em thi bằng lái.
k Chuyện gì mà cậu phải nhìn vô nồi hoài vậy?
tan Sợ trào. Hôm trước lơ một cái mà tới lúc rửa mới thấy đáy nồi đen thui. Bữa đó chú Tư nói cơm có mùi nhà. Chú kể hồi trước chú toàn nấu khét.
>pot Canh lửa cho nồi canh giữa
!cook
>lam Giúp Lâm chia suất ở bếp
lam Khải, đỡ tao cái khay. Từ nãy tới giờ gọi ba lần mày cứ nhìn cái quạt. Có cần tao kêu người khác không?
k Tôi ổn. Để tôi làm. Hồi nãy trong phòng đọc anh hỏi tôi có quay lại không. Không, anh Lâm. Tôi về nhà, giấu xe trong bếp. Mai thấy cái đèn vỡ mới biết.
lam Tao nghe rồi. Giờ đưa tao cái khăn. Mày mà để nồi canh nguội là lát tao với mày phải nghe cả tổ cằn nhằn.
lam Có ba bàn ăn, người trực xưởng đến trễ. Để phần họ riêng, đánh dấu vào sổ cho tao. Hôm nay có đứa đau răng phải ăn cháo, đừng quên phần nó.
>tray Chia khay theo sổ bếp
lam Mỗi bàn sáu người. Bàn một đủ mặt. Bàn hai có hai người đang ở xưởng. Bàn ba thiếu một người ăn cháo ở phòng y tế. Đếm số suất cơm bưng ra trước, rồi đến phần để dành.
!meals
k Hồi tháng đầu tôi chẳng nhớ nổi tên ai. Vậy mà nhìn chồng khay, tôi biết cái nào Lộc hay lấy vì có rãnh đựng canh sâu, cái nào chú Tư chê bị cong.
lam Từ thứ sáu tao phải nhớ thêm một chuyện. Bớt một đôi đũa ở bàn sát cửa. Mấy đứa mới vào thích giành cái chỗ đó lắm. Hứng gió được cả hai bên.
>loc Nghe Lộc tập đọc
loc Anh đừng cười nha. “Thưa má, bữa nay con tự đọc được nguyên một trang. Cô bảo con cứ đọc chậm. Chữ nào con chưa biết thì khoanh tròn, bữa sau hỏi tiếp.”
k Đến đây em ngắt một chút. Nghĩ là má em đang ở đầu kia, chờ nghe chuyện của em. Em muốn kể bả nghe chuyện gì nhất?
loc Chuyện con chó. Em muốn hỏi nó còn nằm trước cửa chờ em không. Mà em sợ má lại khóc nên em cứ viết mấy chuyện họp tổ với ăn cơm.
?dog|Để Lộc tự chọn câu mở đầu|loc Vậy em đọc lại nha. “Má, con Vện còn cắn dép không?” Trời đất, mới câu đầu em đã nghe tiếng bả trả lời trong đầu rồi.|Đọc mẫu một đoạn cho Lộc|loc Anh đọc hay thiệt. Mà má em nghe giọng lịch sự quá bả tưởng em nhờ người khác viết. Để em thử lại bằng giọng ở nhà.
>tu Ngồi với chú Tư sau bữa cơm
tu Thấy mày nói chuyện với thằng Lộc, tao nhớ hôm đầu mày xuống bếp. Chia cơm mà hai tay run, làm rớt cái muỗng rồi xin lỗi cái muỗng luôn.
k Chú còn cười được. Hồi đó tôi cứ sợ có ai hỏi mình vào đây vì chuyện gì.
tu Ai cũng sợ. Tao còn bịa là tao chạy xe đường dài, hiếm khi về nhà nên con nó quên mặt. Sự thật là tao lấy tiền hàng của nó trả nợ, làm nó dẹp tiệm.
+letter tu Hồi trưa tao viết cho nó về nồi canh. Viết tới đoạn mua đầu cá tao nhớ luôn tên cái quán nó mở lại. Ngày mai tao gửi.
-letter tu Tao viết được hết câu “Ba nhớ con”. Ngồi thêm một hồi mới đủ gan viết câu thứ hai. “Ba còn thiếu con bao nhiêu, ba nhớ.”
tu Bữa nào thằng Lộc đứng đọc, mày đừng có vỗ tay giữa chừng. Để nó đọc tới dấu chấm cuối. Mấy cái đó có khi quan trọng với nó lắm.
#1 07  Tiếng người trong máy
>cloth Thu áo của tổ bên dây phơi
k Nắng lên muộn. Mấy cái áo vai còn âm ẩm. Áo của tôi có đường chỉ đỏ Mai khâu ở gấu từ ngày mới vào. Tôi lộn trái nó lại, dùng ngón tay lướt qua từng mũi chỉ.
>khoa Mang áo đến khu giặt gặp Khoa
khoa Anh về nhớ kể với người ta là ở đây có thằng ủi được áo bằng cái ca nước nóng nha. Bốn năm học bao nhiêu thứ, cái nghề đó chắc xài được nhất.
>wash Giặt khăn, trả áo đúng người
!laundry
>son Nhận bàn giao tại xưởng điện
son Còn một tiếng trước khi đóng xưởng. Lộc, hôm nay cậu đứng máy. Khải ở bên hướng dẫn. Có ai phải ra ngoài thì nói tôi, để tôi trông tủ.
+own son Tôi thấy anh đã ghi cả giờ anh rời xưởng. Sau này anh đi làm mà có việc cần đi gấp, ít nhất cũng cho người bên cạnh biết họ phải nhận cái gì.
-own son Anh xem dòng tôi gạch bút chì. Thiếu tên người chịu trách nhiệm lúc bàn giao. Anh ký xong thì đưa cho Lộc đọc lại, đừng để cậu ấy ký vào chỗ trống.
son Còn một chuyện nữa. Người ở tiệm điện ngoài thị trấn gọi vào hỏi có đúng anh muốn nhận việc không. Tôi bảo để anh tự trả lời. Số điện thoại trong cuốn sổ bên kia.
>loc Kiểm tra máy cùng Lộc
loc Đầu tiên em nghe thử. Mô-tơ vẫn quay mà trục kéo đứng yên. Nếu vặn âm lượng lớn thì có tiếng xì. Cái dây cũ em để trên tờ báo này. Đụng tay vô nó đen như nhựa đường.
+teach loc Em vẽ luôn hai cái bánh xe nhỏ. Anh nhìn coi có đúng cái bên trái phải nằm trong vòng dây không? Em tính mai dán sơ đồ lên cửa tủ.
-teach loc Cán bộ Sơn đứng đó nhìn em cứ run. Anh nói nhỏ thôi, để em tự xoay thử cái bánh bằng tay trước.
k Đúng hướng rồi. Em nhìn chỗ sau nắp máy đi. Có một con số trùng với số trên tài liệu hôm qua. Anh qua ngăn kéo tìm đồ thay.
>parts Tìm dây và ráp lại bộ truyền
k Ba túi dây buộc cùng một sợi thun. Trên mép ngăn kéo có hình hai bánh đà, một lớn một nhỏ. Tôi nhớ hồi tập nghề mình từng cãi với chú Hai gần cả buổi vì chọn theo màu dây.
loc Túi màu vàng là đồ tồn năm ngoái. Cô Yến dặn đừng lựa theo màu. Cỡ nhỏ căng quá, cỡ lớn lại trượt. Anh còn nhớ mã máy bên phòng đọc không?
!belt
loc Được rồi! Cái bánh quay cùng chiều rồi. Nhưng sao tiếng cô vẫn cao như tiếng mấy đứa nhỏ trong phim hoạt hình vậy anh?
>deck Căn tốc độ với đoạn âm mẫu
k Tôi cắm tai nghe một bên. Lộc cầm bên còn lại. Trên đoạn thử, người thợ cũ để lại một nốt đàn kéo dài và ba tiếng gõ bằng nhau. Tôi cho máy chạy, nghe nốt đàn chênh hẳn.
loc Có hai cái nút. Nút bên trái chỉnh tốc độ, bên phải chỉnh độ lệch đầu đọc. Vạch trắng chính giữa là mốc của cái máy cũ, chỉnh theo đó coi chừng sai.
!tune
loc “Mẹ đi chợ về.” Đúng giọng cô Yến rồi! Em thuộc cả tiếng cô hít vô trước chữ mẹ. Cho em mượn bút đi anh, em ghi lại cách chỉnh.
>lam Lấy lại hộp bút của Na
lam Này. Tao lấy đinh đồng tán cái bản lề lại cho mày rồi. Đừng có nhìn tao như vậy. Mày mà tự sửa thì biết đến bao giờ mới chịu coi bên trong.
k Anh có mở hộp ra không?
lam Không. Nhưng tờ giấy dán ở ngoài tao có đọc. “Ba nhớ trả lời thiệt.” Hồi đó tao mà dám hỏi ông già tao như vậy chắc bị gõ đầu.
lam Tao qua phụ Lộc gom đồ. Mày cứ ngồi ở cái bàn cạnh cửa.
>deck Mở hộp bút ở bàn sửa máy
na Ba đừng cười con vẽ xấu. Cái người ở trang đầu là ba hồi còn để tóc dài. Má nói mắt ba bên cao bên thấp. Con vẽ hoài nó cứ đều.
na Hôm thứ hai con gặp bác Bình ở chợ. Bác chống gậy, tay kia xách túi cam. Con chui vô tiệm sách. Con sợ bác hỏi chừng nào ba về. Con đứng đọc ké hết cuốn truyện mà không nhớ gì.
na Tối đó bác đem cái bơm qua trả cho má. Bác còn hỏi con sắp thi môn gì. Con trả lời là môn Toán. Thiệt ra là môn Văn. Con tự nhiên muốn nói dối rồi về phòng khóc.
na Con đọc bài báo rồi. Họ ghi ba dừng lại một chút rồi chạy tiếp. Má nói cái gì con muốn biết về lúc đó thì phải hỏi ba.
na Ba có nghe người ta gọi không? Nếu có, tại sao ba bỏ bác ngoài đường? Hôm đó nếu là con té xe, ba có chạy luôn không?
k Giữa hai trang giấy là một bức vẽ con đường cắt ngang khổ tập. Phía bên này có một đôi dép. Bên kia, chỗ đáng lẽ có người, con bé để trắng.
na Ba đừng có biểu con phải hiểu cho ba nha. Con mới có mười hai tuổi à.
>book Xem số điện thoại trong sổ tay
k Chú Hai ghi địa chỉ tiệm mới. Đằng sau là số của Bảo. Từ ngày ra tòa, tôi chưa từng gọi cho cậu ấy. Lần cuối gặp nhau Bảo đang đeo cái cặp tôi hứa mua cho nếu thi đậu.
+memory k Tôi viết tên Bảo ngay dưới câu “Có ai gọi ba không?”. Tự nhiên tôi nhớ được cả cái giọng khàn khàn vì hôm ấy cậu đang cảm.
-memory k Tôi định viết “có người gọi”. Nhìn thấy số điện thoại, tôi gạch chữ người, thay bằng tên Bảo.
k Tôi rút một tờ giấy trắng. Thói quen viết nháp từ ngày phải đứng trước cả tổ đọc bản tự nhận xét. Lần này sẽ không có ai chấm, vậy mà tôi viết được ba dòng đã muốn xé.
!words
>deck Ngồi xuống viết thư trả lời
k Đầu bút chạm giấy, mực loang ra thành một chấm tròn ngay sau chữ “Na”. Tôi xoay tờ giấy cho thẳng. Còn đủ chỗ để viết lại từ đầu.
?truth|“Ba nghe. Ba sợ bị bắt nên đã bỏ chạy.”|k Người gọi là anh Bảo. Ba nhìn thấy bác Bình nằm đó. Ba có thể quay lại giúp, nhưng lúc ấy ba chỉ lo mình sẽ mất những gì. Ba đã để một người bị thương và một người đang sợ tự lo cho nhau.|“Ba nghe. Còn lý do, ba chưa dám nói hết.”|k Ba đã viết mấy câu lên giấy. Câu nào đọc lên cũng giống ba đang tìm cớ. Ba chưa biết cách kể mà không trốn vào những cái cớ đó. Ba xin lỗi vì con phải đợi.
k Câu cuối con hỏi, ba đọc tới ba lần. Ba thương con. Ba hiểu vì sao con sợ. Lúc con té xe con cần có người chạy tới đỡ. Bác Bình cũng cần có người làm như thế.
k Na, con gặp bác ngoài chợ thì cứ chào nếu con muốn. Con không nợ ai lời xin lỗi thay ba. Bữa ấy bác có chạy theo xe con. Có chuyện này ba nhớ ra, về ba sẽ kể.
>loc Trả máy cho Lộc
loc Anh viết xong chưa? Em mượn cây bút đen với. Em tính gạch dưới mấy chữ khó rồi tập đọc. Hồi nãy nghe tiếng cô Yến trong máy, em hết run một chút.
+dog loc Em mở đầu bằng câu hỏi con Vện. Rồi kể chuyện em làm rớt chìa khóa xuống thau. Em nói một hơi, tự nhiên tới cuối trang lúc nào không hay.
-dog loc Em đọc hai lần. Câu đầu theo cách của anh, mấy câu sau em tự nghĩ. Lần thứ hai nghe giống em hơn.
loc Mai anh về rồi. Em sang chỗ anh ngồi sửa đồ được không? Em thích chỗ đó, từ đó nhìn ra thấy cây khế.
k Tôi đưa Lộc cây bút. Cậu viết tên mình lên miếng bìa, ngập ngừng rồi đặt cạnh tấm thẻ tên của tôi.
#0 08  Chiếc giường trống
>bag Thu xếp túi vải ở cuối buồng
k Bộ quần áo của Mai vẫn còn mùi nắng. Tôi thử cái áo sơ mi, cài đến nút thứ ba thì thấy một mẩu giấy ghim dưới cổ. “Đừng bỏ áo vô quần. Nhìn già lắm.”
k Đồ của tôi vừa một túi nhỏ. Chiếm nhiều chỗ nhất là mớ thư buộc bằng dây vải. Mỗi năm chữ của Na lại bé đi một chút, còn số câu hỏi thì dài thêm.
!pack
lam Mày để cái ca lại hả? Tốt. Mai tao đưa cho người mới. Tao nhớ bữa mới vào mày ôm cái ca suốt đêm vì sợ sáng không có gì đánh răng.
>tu Tạm biệt chú Tư
tu Nè, cây bút trả mày. Nhờ nó mà lần đầu trong đời tao viết hết được hai mặt giấy. Gửi thư xong cô Yến hỏi có muốn giữ bản nháp không. Tao nói thôi. Nhỡ ngồi đọc lại lại xin lấy về.
+trust tu Mày kể cái vụ đổi họ cho tao, tao cũng kể thật mày nghe. Có hồi tao ước thằng nhỏ đổi họ, để đỡ bị người ta hỏi. Giờ tao chỉ mong nó để số tao trong danh bạ.
-trust tu Cái điều mày không kể cho tao hôm qua, về nhà nhớ kiếm một người nghe được. Tao thấy mày nhét thư vô túi áo rồi lại lấy ra cả chục lần.
?promise|Hẹn gửi chú một tấm bưu ảnh|tu Chụp cái quán cơm ở ngã tư cho tao. Mày đứng bên đường chụp thôi. Đừng vào trong, đừng nhắc tên tao. Để nó tự trả lời thư.|Để lại quyển sổ nhỏ cho chú|tu Ừ, giấy này viết mực không lem. Tao ghi ngày bỏ thư ở trang đầu. Còn trang kế để trống, chừng nào nó trả lời tao ghi tiếp.
>lam Nhận lời nhắn cuối của Lâm
lam Mấy người về trước hay dặn tụi tao ráng cải tạo, rồi đứng khóc. Tao dặn trước, mày đừng có dặn tao cái đó. Tao biết rồi.
k Tôi tính hỏi anh công thức nấu canh chua. Chú Tư tả ngon quá. Tôi muốn thứ bảy nấu cho hai mẹ con ăn.
lam Để tao chỉ cái cách khỏi ai chê. Múc riêng nước me ra chén. Ai thích chua thì tự bỏ thêm. Có bữa tao nấu đúng công thức mà nguyên bàn kêu chua, bàn kia lại đòi thêm.
lam Còn cái khăn mày đang cầm là khăn của tao. Trời đất ơi. Mới nói chuyện chia tay mà đã tính lấy luôn khăn người ta.
>exit Đi ra cổng chính phía cuối sân
son Khải, đủ đồ chưa? Anh nhìn lại một lượt đi. Tôi chờ ngoài này. Bữa trước có người ra đến cổng mới nhớ tấm hình còn kẹp ở đầu giường.
k Tôi nhìn qua giường dưới. Chăn gấp vuông như mọi bữa. Lộc lấy tay đo khoảng trống giữa hai cái gối, kéo lại cho thẳng. Không ai nhìn ra cửa.
loc Anh Khải! Cái máy đánh vần, nếu nó lại chạy chậm thì em phải coi gì trước?
k Nghe hết một câu đã. Biết đâu hôm đó cô cố tình đọc chậm.
#2 09  Sáu giờ mười lăm
>son Nhận lại giấy tờ ở cổng
son Anh kiểm tra lại tên và ngày sinh. Còn đây là cái đồng hồ lúc vào anh gửi. Hết pin lâu rồi, tôi để riêng trong túi nhỏ. Chuyến xe về thị trấn đổi chỗ đón sang bên trái.
k Tôi từng nghĩ ra khỏi cánh cửa kia mình sẽ chạy một mạch. Bây giờ tôi đứng đây cứ muốn hỏi thầy lát nữa mấy giờ phải quay lại.
son Lần đầu tôi nghỉ phép sau đợt trực dài cũng thức dậy đúng giờ còi. Về nhà anh thử hỏi xem người ta ăn cơm giờ nào. Đừng cứ tự nấu sẵn rồi ngồi chờ.
son Thôi, chào anh Khải. Lần sau có gặp ngoài phố, nếu anh ngại thì cứ đi ngang. Tôi không giận đâu.
>phone Gọi về nhà từ bốt điện thoại
na A lô? Ba hả? Con đang xỏ giày. Má đi đón ba từ sớm. Má dặn con đừng nói để ba bất ngờ. Ủa, vậy con nói mất rồi.
k Không sao, ba sẽ giả bộ ngạc nhiên. Chiều con học xong bốn rưỡi đúng không? Ba đứng chỗ nào được?
na Cổng sau, bên cây bàng. Ba đừng đi vào lớp. Mấy đứa nó biết mặt ba rồi. Con muốn tự đi ra. Nếu con về với bạn thì ba đừng giận.
!gate
na Còn hộp bút ba nhớ đem về. Con muốn đọc thư một mình. Chiều nay lớp con tập dợt kể chuyện, tuần sau mới nộp bài.
>mai Tìm Mai đứng cạnh gốc cây
mai Trời, anh làm mặt ngạc nhiên chi dữ vậy? Nó khai hết rồi chứ gì? Đưa túi đây em coi anh có nhớ đem thuốc đau bao tử không.
+listen mai Hôm bữa anh hỏi em xoay xở ra sao. Em nghĩ ra một chuyện muốn nhờ. Thứ bảy anh đi họp phụ huynh với em được không? Em muốn có người ngồi kế bên.
-listen mai Em đã hứa với con chuyện đổi họ để con tự nói. Nếu nó không nói chiều nay thì đừng có ép. Anh còn nhiều buổi chiều khác mà.
mai Chú Hai dời tiệm qua bên đường. Chú nói trước khi về nhà ghé chú một chút. Bảo cũng ở đó. Hồi nãy nó đứng sau xe buýt ngó qua, chắc ngại.
>bao Chào Bảo bên trạm xe
bao Em đi giao hàng gần đây. Chú Hai nhờ em đưa anh qua tiệm. Em nghĩ hai người muốn ngồi với nhau nên em chạy theo sau xe buýt cũng được.
+memory k Bảo, bữa đó anh nghe em gọi. Anh chưa từng nói với em là anh nghe. Anh xin lỗi đã bỏ em ở đó một mình.
-memory k Lâu quá rồi. Em còn làm cho chú Hai à? Anh nghe Mai nói giờ em nhận cả mấy ca sửa tận nhà.
bao Mình vô tiệm nói sau nha anh. Ở đây đông người. Em đứng đây chút. Chị Mai ơi, xe tới rồi.
#8 10  Học việc lần nữa
>hai Hỏi chú Hai về công việc
hai Tao còn đúng cái ghế đó. Mày muốn ngồi lại thì ngồi. Nhưng chìa khóa quầy khách với sổ tiền giờ Bảo giữ. Mày đồng ý nhận việc thì tuần đầu theo nó, ăn công ngày.
k Chú cho con làm trong kho cũng được. Con sợ khách gặp người quen, người ta kiếm chuyện rồi chú khó làm ăn.
hai Khách đưa cái quạt gãy tới, họ hỏi tiền bao nhiêu với bao giờ lấy được. Cái nào chưa biết thì hỏi Bảo. Tao ngại nhất là mày đoán liều rồi hẹn họ quay lại ba lần.
hai Bây giờ thử cái đài trên bàn. Chủ máy bảo không muốn mất mấy kênh cũ. Coi tờ giấy dán dưới đáy rồi làm.
>radio Căn lại đài cho vị khách đầu tiên
bao Bà chủ nghe bản tin buổi sớm, cải lương buổi trưa, tối nghe chương trình kể chuyện. Bà dán ba miếng giấy màu theo thứ tự. Bà nhìn số không rõ nên mình lưu đúng phím cho bà.
!radio
bao Được rồi. Chú Hai hay làm dư một tờ ghi cách sử dụng bọc nhựa. Hồi đó em chê chú kỹ. Từ hồi má em nhìn chữ nhỏ không rõ em mới làm theo.
k Trên mép bàn có vết cháy tròn tôi để lại hồi tập hàn. Bảo lấy bút vẽ thêm mấy tia nắng xung quanh. Nhìn xa giống mặt trời mọc ngay dưới tay mình.
>bao Nói riêng với Bảo về đêm tai nạn
bao Hồi đó em chờ anh quay lại. Em biết nhà anh ở đâu mà. Lúc người ta hỏi em có nhớ biển số không, em nói chờ chút, để em gọi ảnh. Em gọi chín cuộc.
k Anh thấy tên em trên màn hình. Anh tháo pin điện thoại. Sáng hôm sau Mai bắt anh tới trình diện. Anh đã để em phải giải thích với mọi người vì sao em còn chờ anh.
bao Có lần em qua nhà anh, con Na hỏi có phải tại nó nhờ anh đi mua pin nên anh mới ra đường tối đó không. Em nói không. Anh nhớ nói lại với nó một lần nữa.
?apology|Xin lỗi mà không yêu cầu Bảo tha thứ|bao Em nhận lời xin lỗi. Còn đi ăn uống lại như hồi xưa thì để từ từ. Chiều anh rảnh qua phụ em dọn đống thùng sau nhà.|Hỏi Bảo có thể bỏ qua chưa|bao Em không biết. Có bữa em thấy bình thường, có bữa em nhớ tới chín cuộc gọi. Hôm nay mình cứ làm cho xong cái đài trước được không?
>hanh Gặp chị Hạnh đến lấy quạt
hanh Bữa nay mày về rồi hả? Tao ghé lấy cái quạt của má. Tiện đây nói luôn, ông Bình dặn nếu gặp thì bảo ổng vẫn chưa muốn nói chuyện. Ổng sợ nóng lên nói câu khó nghe.
k Em hiểu. Em định tối nay gửi chị phần tiền đã hẹn. Em có cần ghi gì trên phong bì không?
hanh Ghi ngày với số tiền. Hai bên mỗi người giữ một tờ. Hôm nào chưa đủ thì báo trước giùm tao. Tao làm ca, đâu phải lúc nào cũng bỏ ra ngoài gọi điện được.
hanh Na học chung trường với cháu tao. Hôm trước hai đứa đứng mua bánh tráng. Thấy tao, con bé giấu luôn bịch bánh ra sau lưng. Mày về coi nói với nó cho đàng hoàng.
>hai Chọn ca làm tuần đầu
hai Ca chiều bắt đầu hai giờ, tan lúc sáu giờ. Ca sáng mở cửa từ sáu giờ, giao lại lúc mười hai giờ. Chiều nay tao cần một người đi giao hàng với Bảo đến năm giờ. Mày coi có vướng gì không?
?shift|Xin nhận ca sáng để giữ hẹn với Na|hai Được. Sáng mai nhớ tới trước mười phút. Chiều nay tao tự giao với Bảo. Trước khi đi ghi giùm tao phiếu nhận việc.|Nhận chuyến giao rồi nhờ Mai báo cho Na|hai Được. Gọi về ngay đi, đừng để người ở nhà đợi. Mày cứ tính chuyến này là buổi làm đầu tiên.
+apology bao Em chừa cái móc bên trái cho anh treo đồ. Cái bên phải bị tuột vít, treo lên là rớt.
-apology bao Mai vô làm thì anh cứ hỏi em. Em ghi tên mấy hộp linh kiện ở cạnh tủ rồi.
#9 11  Nhà có ba người
>mai Về nhà, tìm Mai ở cạnh bàn
mai Hôm nay trường đổi lịch, tụi nhỏ về ăn trưa rồi mới trở lại tập dợt. Con trong sân. Nó cứ đứng bên xe đạp lấy chân đá cái chống, sắp sút ốc tới nơi rồi.
+shift k Chiều anh đón được. Anh đã xin chú Hai làm buổi sáng. Thứ bảy nếu em muốn thì mình đi họp cùng nhau.
-shift k Anh nhận chuyến giao đến năm giờ rồi. Anh cứ thấy người ta chịu nhận mình là gật đầu. Để anh tự nói với con.
mai Khoan đã. Anh đi rửa mặt trước đi. Cái khăn xanh là của anh. Em mua từ tháng trước, giặt mấy lần rồi, sợ khăn mới nó không thấm nước.
k Trong nhà có thêm một cái kệ để giày. Đôi dép tôi để lại ngày trước đã chật hết cả chân con bé.
>na Trả hộp bút cho Na
na Ba đứng đó đi. Để con coi. Tóc ba có mấy sợi trắng nè. Hình trong bài báo ba mập hơn. Cái túi này giống cái túi con may hồi lớp bốn, cũng bị lệch một bên.
k Hộp bút đây, ba sửa cái nắp với chú Lâm rồi. Còn chuyện con nhờ mua pin ấy, tối đó ba đi vì ba có hẹn uống với bạn. Không phải vì con nhờ. Anh Bảo vừa nhắc ba.
na Con tưởng anh Bảo quên rồi. Hồi đó con giấu luôn cái xe đồ chơi chạy pin. Má dọn nhà kiếm mãi, con thấy mà con cũng không nói.
+shift na Chiều ba nhớ nha. Để con đọc thư trước. Ba coi cái xe giùm con, nó cứ tuột xích. Đừng thay cái chuông, tiếng nó ngộ lắm.
-shift na Vậy khỏi đón con. Năm giờ tụi nó về hết rồi. Nếu ba vẫn muốn tới thì con ở lại tập thêm, năm giờ mười lăm ở cái ghế sau trường. Lần này ba hứa được không?
>bike Cùng con sửa xe
na Ba đừng giành làm hết. Con muốn biết để lần sau còn tự làm. Lần trước tuột xích đúng lúc con mặc áo dài, dầu dính nguyên một vạt. Má giặt tới khuya.
k Vậy ba giữ xe. Con tìm cái mắt xích có vệt phấn trắng. Hồi con mới biết chạy, bác Bình cũng dạy ba làm thế này.
!fix
na Con nhớ tiếng dép của bác. Hồi đó bác nói còn giữ cái yên, thiệt ra bác thả từ lâu rồi phải không?
k Ừ. Con còn nhớ ai chạy theo con hôm đó không?
na Rồi. Cả mặt sau nữa. Con chưa muốn nói liền. Để lúc nào con nghĩ được câu hỏi đàng hoàng. Giờ con phải vô thay áo.
>pay Mở phong bì tiền công
k Vé xe và phần đi làm tuần đầu đã để riêng. Trên bàn còn sáu trăm nghìn. Nếu giữ hết thì vừa đủ mua cây đàn cũ. Bên dưới phong bì là tờ giấy chị Hạnh vừa đưa, để trống dòng ngày nhận.
?pay|Gửi đủ năm trăm nghìn như đã hẹn|k Tôi ghi ngày lên hai tờ giấy. Một trăm nghìn còn lại tôi bỏ vào túi nhỏ, lát ra phố mua bộ dây đàn. Cây đàn cũ ở nhà vẫn còn dùng được.|Xin khất để mua cây đàn đã hứa|k Tôi gọi chị Hạnh. Chị im một lúc, hỏi cụ thể ngày nào có tiền. Tôi nói hết tuần đầu làm việc. Chị bảo để chị báo lại với anh Bình.
>hanh Ra hiên gặp chị Hạnh
+pay hanh Tao đếm đủ rồi. Mày giữ tờ có chữ ký này. Lần sau cứ chuyển cho tao, đỡ phải hẹn nhau ngoài ngõ. Ông Bình nhờ tao mang trả cái chuông xe cũ con Na bỏ quên.
-pay hanh Tao đem trả cái chuông xe của Na. Còn khoản tiền, tao ghi lại ngày mày vừa hẹn. Đợt này tao phải mượn má lần nữa. Thứ sáu tới tự mày gọi, đừng chờ tao nhắc.
k Chị Hạnh dắt xe đi rồi, tôi vẫn đứng ở hiên một lúc. Căn nhà đối diện đóng cửa. Từ phía sau nghe tiếng nước chảy vào thau, tiếng kéo ghế, tiếng ai đó mở cải lương.
+promise k Tôi chụp tấm hình quán cơm phía ngã tư. Tôi đứng đúng bên này đường như chú Tư dặn. Trên bảng có thêm dòng nhỏ, “Thứ bảy có canh chua cá hú”.
-promise k Tôi mua thêm một quyển sổ giống quyển đã để lại cho chú Tư. Trang đầu ghi lịch làm. Trang thứ hai tôi để con Na viết những hôm cần đón.
#10 12  Bên kia cổng trường
>bao Gặp Bảo gần cây bàng
+shift bao Em chạy ngang, thấy anh đứng xa xa nên ghé. Còn mười phút nữa mới hết giờ. Em đi giao đồ với chú Hai xong rồi. Chú nhắn sáng mai mang đôi giày kín mũi.
-shift bao Giao xong vừa kịp. Anh còn năm phút. Cái thùng em tự khiêng được. Lần sau nếu anh hẹn con thì nói với em, mình đổi chuyến được mà.
bao Đứa nhỏ ôm cái cặp vàng kia phải Na không? Hồi xưa em gặp nó suốt. Giờ nhìn xa em không dám nhận.
k Không. Con bé nhà anh mang cặp màu xanh. Tôi vừa nói xong thì thấy Mai đang vẫy tay. Cái cặp trên tay vợ tôi màu đỏ. Thì ra năm nay con đổi cặp rồi.
>mai Hỏi Mai về bài kể chuyện
mai Con vẽ bác Bình chạy sau xe. Nó nhờ em hỏi xem bác có bằng lòng cho nó đem tranh tới lớp không. Chị Hạnh vừa nhắn bác đồng ý rồi, còn hỏi sao trong tranh bác có nhiều tóc quá vậy.
k Con có đưa em coi tờ thư anh viết không?
mai Nó cất kỹ lắm. Anh cũng đừng kể lại cho em. Lần đầu tiên mấy năm nay em được đứng ngoài chuyện hai cha con. Nhẹ cả vai.
+listen mai Thứ bảy tám giờ họp. Anh nhớ đem theo bút. Năm nào em cũng quên, toàn phải mượn mẹ bạn ngồi kế.
-listen mai À, em nghe nó nói với bạn là vẫn dùng cái họ cũ. Chuyện đó anh cứ để con kể. Biết đâu mai nó lại nghĩ khác.
>wait Chọn một chi tiết cho bức tranh
k Na đưa tôi mảnh giấy xé từ tập nhạc rồi chạy đi lấy xe. “Nếu là ba, ba sẽ giữ đoạn nào?” Dưới hàng chữ là ba ô vuông và mấy hình vẽ bằng bút bi.
?bell|Tiếng chuông xe trước cửa tiệm|k Tôi đánh dấu vào chiếc chuông. Bên cạnh, tôi viết thêm một dòng, “Hôm nào con muốn đi một mình thì bấm hai tiếng, ba sẽ đứng đây.”|Tiếng dép chạy theo sau con|k Tôi khoanh đôi dép. Hồi đó cứ nghĩ mình phải nói gì cho con nhớ. Hóa ra có người chẳng cần nói mà con nhớ cả tiếng bước chân.
>nhi Gặp cô Nhi trước sân trường
nhi Anh là ba của Na phải không? Hôm nay tới lượt con kể chuyện. Nó xin cô để trống cái ghế cạnh bàn giáo viên.
k Cháu nói gì về cái ghế vậy cô?
nhi Con bảo có người đang trên đường tới, nếu tới mà chưa muốn bước vào thì cứ để ghế đó. Anh cứ ra ngoài kia chờ. Hôm nay con tự kể được hết rồi.
>na Lắng nghe câu trả lời của con
+truth na Con đọc rồi. Khúc ba nói ba sợ bị bắt, con đọc lại mấy lần. Tại mấy lần con hỏi, người lớn cứ nói trời mưa. Hôm ấy con nhớ má đem đồ ngoài sân vào rồi mới mưa.
-truth na Con đọc rồi. Ba nói ba nghe thấy, mà con vẫn chưa biết vì sao ba chạy. Bữa nào kể tiếp ba nói con trước nha. Có bữa con cũng chưa sẵn sàng.
na Chuyện đổi họ, con còn đang nghĩ. Hôm nay cô cho con ghi tên ở cuối bài bằng mỗi chữ Na. Cô nói chừng nào con muốn thêm thì thêm. Ba có buồn không?
?name|“Ba buồn một chút. Con cứ nghĩ cho kỹ.”|na Vậy được. Má cứ nói ba không buồn đâu, con biết má xạo. Con hỏi xong thấy đỡ lo hơn.|“Con có muốn ba ngồi nghe con kể không?”|na Muốn, mà hôm nay con đói. Mình về ăn trước đi. Hôm khác ngồi ngoài hiên, lúc đó con kể.
+bell na Hai tiếng là con tự đi nha. Ba nhớ đó. Ba mà đi theo xa xa con biết liền.
-bell na Con cũng chọn đôi dép. Hồi nhỏ con tưởng trong nhà ai cũng có một người chạy theo xe mình.
>bike Dắt xe ra khỏi sân trường
na Ba giữ cái cặp giùm con. Cái yên để con tự chỉnh. Ba nới con ốc này thôi, xong con tự thử.
+pay k Trong giỏ xe có bộ dây đàn mới và tờ giấy chị Hạnh đã ký. Na hỏi tối nay có thay kịp để con chơi lại đoạn nhạc không. Tôi bảo cho ba nghe thử dây nào bị chùng trước.
-pay k Cây đàn tôi mua còn nằm trong bao. Nghe tôi nói phải hẹn lại chị Hạnh, con Na hỏi cửa hàng có cho trả lại không. Tôi chưa nghĩ tới chuyện đó. Hai cha con dắt xe về phía tiệm.
k Đến chỗ rẽ, Na leo lên xe, chân trái chống xuống đường. Tôi đưa tay định giữ yên. Ngón tay vừa chạm vào miếng nhựa phía sau, tôi nghe hai tiếng chuông.
`
