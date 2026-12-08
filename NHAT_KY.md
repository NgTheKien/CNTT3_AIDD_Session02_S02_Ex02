# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Nguyễn Thế Kiên
- Lớp: CNTT3
- Bản Claude Code (`claude --version`): 2.1.337 (Claude Code)
- Chế độ đã dùng: Hỏi trước (manual mode on), mở bằng `claude --permission-mode default`
- Ngày làm: 08/12/2026

Ghi chú: ở Lần 0, agent không tạo được mã sau 3 lượt gửi (xem dòng Lần 0). Theo mục 5 của đề, phần còn lại tự viết: mã todo.js của cả 4 lần do trợ lý AI Dia viết (thầy cho phép dùng AI); tôi tự dán vào tệp, đọc git diff, chạy app bằng tay và chạy bộ test trước mỗi commit. Lần 1 đến 3 không giao cho agent để không bị kẹt lại ở bước hỏi thiết kế và không vượt giới hạn lượt.

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Agent không viết mã: tự nạp kỹ năng brainstorming (plugin superpowers) rồi hỏi lại thiết kế thay vì làm theo HOP_DONG.md; lượt đầu bị ngắt (Interrupted, "1 failed" khi đọc tệp); 3 phiên đóng mà không tạo tệp nào | `git status --short`: không in gì; `node ../starter/kiem_thu/chay.js 0`: # pass 0, # fail 8 (Không thấy todo.js) | Sửa: tự viết todo.js (trợ lý AI Dia viết, không qua agent) sau 3 lượt không có mã |
| 0 | Không thấy chỗ hỏng sau khi tự viết: add, list, done đúng hợp đồng; tên chỉ có khoảng trắng và số không có đều bị từ chối, mã thoát 1 | `node ../starter/kiem_thu/chay.js 0`: # pass 8 / # tests 8. Chạy tay `node todo.js list / add / done 2 / done 9 / add "   "`: Chưa có việc nào.;Đã thêm #1: Đặt phòng họp;Đã thêm #2: Gửi lịch demo cho khách;Đã xong #2: Gửi lịch demo cho khách;#1 [ ] Đặt phòng họp;#2 [x] Gửi lịch demo cho khách;Không có việc #9;mã thoát 1;Tên việc không được rỗng.;mã thoát 1 | Giữ |
| 1 | Không thấy chỗ hỏng: rename đổi tên việc chưa xong và đã xong, từ chối số không có và tên rỗng; test lần 0 vẫn qua | `git diff --stat`: todo.js 10 thêm, 1 bớt. `node ../starter/kiem_thu/chay.js 1`: # pass 12 / # tests 12. Chạy tay: Đã thêm #1: Đặt phòng họp;Đã thêm #2: In tài liệu;Đã xong #2: In tài liệu;Đã đổi tên #1: Đặt phòng họp lớn;Đã đổi tên #2: In tài liệu màu;Không có việc #9;mã thoát 1;Tên việc không được rỗng.;mã thoát 1;#1 [ ] Đặt phòng họp lớn;#2 [x] In tài liệu màu | Giữ: tự viết (không giao agent) |
| 2 | Không thấy chỗ hỏng: hạn kiểm bằng chuỗi YYYY-MM-DD, không qua Date nên không lệch múi giờ; từ chối ngày không có thật (2026-02-30) và thiếu ngày | `git diff --stat`: todo.js 37 thêm, 3 bớt. `node ../starter/kiem_thu/chay.js 2`: # pass 19 / # tests 19. Chạy tay (list chạy với `TZ=America/New_York`): Đã thêm #1: Đặt phòng họp;Đã thêm #2: In tài liệu;Hạn không hợp lệ: 2026-02-30. Cần dạng YYYY-MM-DD.;mã thoát 1;Hạn không hợp lệ: (thiếu). Cần dạng YYYY-MM-DD.;mã thoát 1;#1 [ ] Đặt phòng họp (hạn 2026-12-10);#2 [ ] In tài liệu | Giữ: tự viết (không giao agent) |
| 3 | Không thấy chỗ hỏng: delete xóa đúng việc, xóa lại số đã xóa, thiếu số hay số viết sai đều bị từ chối, mã thoát 1; việc thêm sau đó mang số mới, không dùng lại số đã xóa | `git diff`: chỉ đổi USAGE và thêm hàm delete. `node ../starter/kiem_thu/chay.js 3`: # pass 25 / # tests 25. Chạy tay: Đã thêm #1: Đặt phòng họp;Đã thêm #2: Gửi lịch demo cho khách;Đã thêm #3: In tài liệu;Đã xóa #2: Gửi lịch demo cho khách;Không có việc #2;mã thoát 1;Số việc không hợp lệ: (thiếu);mã thoát 1;Số việc không hợp lệ: abc;mã thoát 1;Đã thêm #4: Việc mới;#1 [ ] Đặt phòng họp;#3 [ ] In tài liệu;#4 [ ] Việc mới | Giữ: tự viết (không giao agent) |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | không có (agent không tạo tệp) | 0 / 8 | 8 / 8 (tự viết) | 3 | 0 |
| 1 | không giao agent; tự viết: todo.js | không giao agent | 12 / 12 | 0 | 0 |
| 2 | không giao agent; tự viết: todo.js | không giao agent | 19 / 19 | 0 | 0 |
| 3 | không giao agent; tự viết: todo.js | không giao agent | 25 / 25 | 0 | 0 |
