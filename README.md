# Since 8.8.2024

Trang riêng của hai đứa: giờ và thời tiết ở Hàn với Arizona, đếm ngày bay, game, album, tin vui & ngày khó, hộp thư làm hòa.

- **Trang web** nằm trên GitHub Pages (miễn phí).
- **Dữ liệu** (ảnh, tâm sự, tin vui) nằm trong Firebase Firestore, gói Spark miễn phí. Không cần thẻ tín dụng.
- Chỉ **hai email Google** ghi trong cấu hình mới đăng nhập và đọc được dữ liệu. Code để công khai trên GitHub cũng không sao, vì dữ liệu không nằm trong code.

Làm hết các bước mất khoảng 30–45 phút.

---

## Các file

| File | Là gì |
|---|---|
| `index.html` | Trang chính |
| `config.js` | **Chỗ bạn phải sửa**: cấu hình Firebase + 2 email |
| `firestore.rules` | Luật bảo mật, dán vào Firebase |
| `game.html` | Game Long Distance |
| `*.png` | Hình pixel |

---

## Bước 1: Tạo project Firebase

1. Vào https://console.firebase.google.com, đăng nhập bằng Gmail của bạn.
2. Bấm **Create a project**. Đặt tên, ví dụ `since-8-8-2024`. Google Analytics thì tắt đi cho gọn, rồi bấm **Create**.
3. Ở trang tổng quan của project, bấm biểu tượng **`</>`** (Web) để thêm web app. Đặt tên app tùy ý, **không** tích Firebase Hosting, rồi bấm **Register app**.
4. Màn hình sẽ hiện ra một đoạn `const firebaseConfig = { ... }`. Copy 6 dòng bên trong (apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId) và **dán đè vào `config.js`**.

> Đoạn config này không phải mật khẩu. Để công khai trên GitHub vẫn an toàn, vì quyền đọc ghi dữ liệu do bước 3 quyết định.

## Bước 2: Bật đăng nhập Google

1. Menu trái chọn **Build → Authentication**, rồi bấm **Get started**.
2. Mở tab **Sign-in method**, chọn **Google**, bật **Enable**, chọn email hỗ trợ là email của bạn, rồi bấm **Save**.

## Bước 3: Tạo Firestore và khóa lại cho riêng hai đứa

1. Menu trái chọn **Build → Firestore Database**, rồi bấm **Create database**.
2. Location chọn **asia-northeast3 (Seoul)**. Chọn rồi thì không đổi được, nhưng chọn chỗ nào cũng chạy.
3. Chọn **Start in production mode**, rồi bấm **Create**.
4. Vào tab **Rules**, xóa hết nội dung cũ, dán toàn bộ nội dung file `firestore.rules` vào.
5. **Sửa 2 email** trong đó thành Gmail của bạn và của vợ (viết thường), rồi bấm **Publish**.

## Bước 4: Sửa email trong `config.js`

Mở `config.js` bằng Notepad hoặc VS Code. Sửa danh sách `ALLOWED` thành **đúng 2 email giống hệt bước 3**. Lưu lại.

## Bước 5: Đưa lên GitHub Pages

1. Đăng nhập https://github.com, bấm **New repository**.
2. Đặt tên, ví dụ `since-8-8-2024`, chọn **Public** (GitHub Pages miễn phí cần repo public), rồi bấm **Create repository**.
3. Ở trang repo vừa tạo, bấm **uploading an existing file**. Kéo **tất cả file** trong thư mục này vào (index.html, config.js đã sửa, game.html, các file .png, firestore.rules, README.md), rồi bấm **Commit changes**.
4. Vào **Settings → Pages**. Ở mục Source chọn **Deploy from a branch**, Branch chọn **main** và **/ (root)**, rồi bấm **Save**.
5. Đợi 1–2 phút rồi tải lại trang, sẽ hiện link dạng `https://TEN-GITHUB.github.io/since-8-8-2024/`.

## Bước 6: Cho phép link GitHub đăng nhập Google

Bỏ bước này thì bấm đăng nhập sẽ báo lỗi `auth/unauthorized-domain`.

1. Firebase: vào **Authentication → Settings → Authorized domains**, bấm **Add domain**.
2. Gõ `TEN-GITHUB.github.io` (chỉ phần tên miền, không có `https://` và không có `/since-8-8-2024`), rồi bấm **Add**.

## Bước 7: Thử

1. Mở link, bấm **Đăng nhập bằng Google** bằng email của bạn.
2. Thử đăng một tin vui, đặt ngày bay, tải một tấm ảnh.
3. Gửi link cho vợ. Vợ đăng nhập bằng Gmail đã ghi trong cấu hình là thấy hết.

Nếu đăng nhập bằng email khác, trang sẽ báo không có trong danh sách và tự đăng xuất. Còn nếu ai đó cố đọc dữ liệu trực tiếp thì Firestore Rules chặn.

---

## Sửa sau này

- **Sửa trên GitHub:** mở file, bấm biểu tượng bút chì, sửa, rồi bấm **Commit changes**. Khoảng 1 phút sau web tự cập nhật.
- **Tin nhắn trong game:** mở `game.html`, tìm `const MESSAGES = [` và thay bằng lời của hai đứa.
- **Màu hồng chủ đạo:** trong `index.html`, tìm `--pink:#e8467c`.
- **Thử trên máy trước khi up:** mở thẳng file `index.html` sẽ **không chạy**, vì trình duyệt chặn module khi mở từ ổ đĩa. Dùng VS Code với extension **Live Server**, rồi chuột phải `index.html` chọn **Open with Live Server**. Nhớ thêm `localhost` và `127.0.0.1` vào Authorized domains (thường đã có sẵn).

## Lưu ý

- **Ảnh** được tự thu nhỏ (cạnh dài tối đa 1280 px) và lưu thẳng vào Firestore, nên không cần Firebase Storage (Storage giờ đòi gói trả phí). Gói miễn phí có 1 GiB, đủ cho vài nghìn tấm.
- Ảnh **HEIC** của iPhone có thể không đọc được trên một số trình duyệt. Gặp lỗi thì chuyển sang JPG trước, hoặc chỉnh iPhone: Cài đặt → Camera → Định dạng → Tương thích nhất.
- Dữ liệu **không** nằm trong repo GitHub. **Đừng** bỏ ảnh riêng tư vào repo, vì repo công khai.
- Thời tiết lấy từ Open-Meteo (miễn phí, không cần key), tự cập nhật mỗi 15 phút.
