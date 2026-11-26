# AI Text Smart — Hướng dẫn chạy và đưa website lên mạng

## Sản phẩm có gì?
- Tóm tắt văn bản bằng Gemini.
- Phân tích chủ đề, ý chính và từ khóa.
- Phân tích sắc thái/cảm xúc.
- Kiểm tra chính tả, ngữ pháp và gợi ý diễn đạt.
- Hỏi đáp dựa trên văn bản đã nhập.

Đây là ứng dụng web Node.js + Express. API key được giữ ở máy chủ, không đặt trong mã HTML công khai.

## Chạy thử trên máy tính
1. Cài Node.js phiên bản LTS.
2. Giải nén thư mục dự án.
3. Mở Terminal tại thư mục dự án và chạy `npm install`.
4. Tạo API key Gemini trong Google AI Studio (nếu đủ điều kiện sử dụng). Không gửi key cho người khác, không đưa key vào slide, ảnh chụp hoặc GitHub.
5. Thiết lập biến môi trường `GEMINI_API_KEY`:
   - macOS/Linux: `export GEMINI_API_KEY="API_KEY_CUA_BAN"`
   - Windows PowerShell: `$env:GEMINI_API_KEY="API_KEY_CUA_BAN"`
6. Chạy `npm start`.
7. Mở `http://localhost:3000`.

Nếu người dùng chưa đủ tuổi hoặc không có quyền tạo/quản lý API key, hãy nhờ giáo viên hoặc phụ huynh/người giám hộ quản lý phần API và triển khai. Không dùng tài khoản hay thông tin thanh toán của người khác khi chưa được phép.

## Đưa website lên mạng bằng Render
Cần có GitHub và Render account phù hợp với điều khoản của từng dịch vụ. Nếu chưa có quyền tạo tài khoản, nhờ giáo viên/người giám hộ hỗ trợ.

1. Tạo một repository GitHub mới, ví dụ `ai-text-smart`.
2. Tải toàn bộ nội dung trong thư mục dự án lên repository. Không tải `.env`, API key hoặc bất kỳ bí mật nào lên GitHub.
3. Đăng nhập Render, chọn **New → Web Service**, kết nối repository vừa tạo.
4. Thiết lập:
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Trong phần **Environment**, thêm biến `GEMINI_API_KEY` với giá trị API key do người quản lý tạo.
6. Chọn Deploy. Sau khi triển khai thành công, Render cung cấp URL dạng `https://ten-dich-vu.onrender.com`.
7. Mở URL đó, thử lần lượt 4 chức năng và hỏi đáp. Gửi URL cho thầy.

## Lưu ý
- Chưa có API key và chưa triển khai thì website chưa thể gọi AI thật.
- API có thể có giới hạn sử dụng hoặc chi phí tùy tài khoản/chính sách hiện hành. Kiểm tra hạn mức trước khi dùng; không nhập thông tin cá nhân hay tài liệu riêng tư.
- Không chia sẻ API key. Nếu key bị lộ, hãy thu hồi và tạo key mới.
- AI có thể sai; cần kiểm tra lại kết quả.
- Model được cấu hình trong `server.js` là `gemini-3.8-flash`. Nếu tài khoản/API không hỗ trợ model này, người quản trị cần đổi sang model văn bản đang được Google AI Studio hỗ trợ trong thời điểm triển khai.
