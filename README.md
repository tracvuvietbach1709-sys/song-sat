# Song Sắt

![Màn hình mở đầu Song Sắt](preview.jpg)

Game 3D góc nhìn thứ nhất bằng tiếng Việt. Người chơi khám phá khu trại, trò chuyện với các nhân vật và lựa chọn cách xử lý tình huống qua 12 chương. Những quyết định trước khi rời trại ảnh hưởng đến một trong hai kết thúc.

## Chạy thử

Tải mã nguồn, giải nén rồi mở `index.html` bằng Chrome hoặc Edge có hỗ trợ WebGL. Giữ các tệp trong cùng thư mục. Game dùng JavaScript và Three.js đi kèm nên có thể chơi ngoại tuyến.

## Điều khiển

| Phím | Thao tác |
| --- | --- |
| W A S D, Shift | Di chuyển, chạy |
| Kéo chuột hoặc dùng phím mũi tên | Xoay góc nhìn |
| E | Tương tác, đọc tiếp hoặc thực hiện thử thách |
| F, M | Hướng về chặng tiếp theo, mở bản đồ |
| J, Esc | Mở nhật ký, tạm dừng |

Trên điện thoại, xoay ngang màn hình. Dùng cần bên trái để đi và vuốt bên phải để nhìn xung quanh.

## Cấu trúc mã nguồn

- [chapters.js](chapters.js) và [quest.js](quest.js) quản lý hội thoại, lựa chọn và tiến trình nhiệm vụ.
- [story.js](story.js) xử lý đầu vào, chuyển động và lưu trạng thái dưới dạng JSON trong `localStorage`. Mở lại cùng địa chỉ trên cùng trình duyệt để tiếp tục từ đầu mục tiêu đang chơi.
- [grounds.js](grounds.js), [cast.js](cast.js) và [path.js](path.js) dựng bối cảnh, nhân vật và đường dẫn tới mục tiêu.
- [actions.js](actions.js) xử lý các hoạt động tương tác trong khu trại.

## Thư viện và phông chữ

[Three.js r128](https://github.com/mrdoob/three.js/tree/r128) dùng giấy phép MIT. Phông chữ Noto Sans đi kèm [giấy phép](FONT-LICENSE.txt).

Nhân vật, sự kiện và địa danh trong game đều hư cấu.
