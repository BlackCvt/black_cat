# Hướng dẫn tự sửa website – Hanh Nguyen Brows

Trang quản trị giúp chị tự đổi **giá, ảnh, chữ, bài viết** mà không cần biết lập trình.
Bấm **Lưu** xong, khoảng **1–2 phút** sau web sẽ tự cập nhật.

---

## A. Cài đặt lần đầu (chỉ làm 1 lần)

### Bước 1. Đưa web lên chạy chính thức
Phần này Claude làm, chị chỉ cần đồng ý.
- Web chạy miễn phí bằng GitHub Pages: `https://blackcvt.github.io/black_cat/hanh-nguyen/`
- Trang quản trị: `https://blackcvt.github.io/black_cat/hanh-nguyen/admin/`
- Khi có tên miền riêng (ví dụ `hanhnguyenbrows.vn`), địa chỉ sẽ đổi theo tên miền đó.

### Bước 2. Tạo "chìa khóa" đăng nhập (mã truy cập GitHub)
1. Đăng nhập GitHub, vào: **github.com/settings/personal-access-tokens/new**
2. **Token name**: đặt tên, ví dụ `Quan tri web Hanh Nguyen Brows`
3. **Expiration** (hạn dùng): chọn **1 năm**. Hết hạn thì tạo lại.
4. **Repository access**: chọn **Only select repositories**, rồi chọn **black_cat**
5. **Permissions → Repository permissions → Contents**: chọn **Read and write**
6. Bấm **Generate token** và **sao chép mã** (dạng `github_pat_...`).

> ⚠️ Mã này như chìa khóa nhà. **Không gửi cho ai**, kể cả qua Zalo hay dán vào khung chat với Claude.
> Nếu mất điện thoại hoặc nghi lộ mã, vào **github.com/settings/personal-access-tokens** và bấm **Delete** để vô hiệu hóa ngay.

### Bước 3. Đăng nhập trang quản trị
1. Mở trang quản trị (địa chỉ ở Bước 1).
2. Bấm **Sign In Using Access Token**, dán mã vừa sao chép, rồi bấm **Sign In**.
3. Trình duyệt sẽ nhớ đăng nhập, lần sau không cần dán lại.

---

## B. Công việc hằng ngày

Sau khi đăng nhập, chị chọn **Nội dung trang web**. Trong đó có 6 mục:

| Mục | Dùng để |
|---|---|
| 💰 **Bảng giá & ưu đãi** | Đổi giá, thêm hoặc bớt dịch vụ, đổi tên và hạn chương trình ưu đãi |
| ✏️ **Dáng chân mày & màu** | Thay dáng mày bằng ảnh PNG của chị, thêm/bớt màu trong bộ thử dáng |
| 📸 **Ảnh tác phẩm** | Thêm, thay, xóa ảnh trước/sau; kéo thả để đổi thứ tự |
| 📝 **Bài viết** | Viết bài mới, sửa bài, ẩn bài |
| ⚙️ **Thông tin liên hệ** | Số điện thoại, Zalo, Facebook, TikTok, địa chỉ, logo |
| 🏠 **Các mục trang chủ** | Chữ ở đầu trang, ảnh chân dung, phần giới thiệu Master, khóa học, hỏi đáp |

### Đổi giá
1. Mở **💰 Bảng giá & ưu đãi**, chọn nhóm (Chân mày, Môi, Mắt) rồi chọn dịch vụ.
2. Ghi giá **chỉ bằng số**, không dấu chấm. Ví dụ `2490000`. Web tự hiện thành `2.490.000đ`.
   - Có cả giá gốc và giá ưu đãi: web gạch giá gốc và tự tính % giảm.
   - Để trống cả hai ô giá: web hiện chữ **"Liên hệ"**.
3. Bấm **Save** (Lưu).

### Chương trình ưu đãi
- **Tên chương trình**: ví dụ "Ưu đãi mở lịch đón Tết".
- **Hạn ưu đãi**: chọn ngày kết thúc. Web hiện dải "Còn X ngày".
- **Hết hạn**: web tự quay về giá gốc, chị không phải sửa gì.
- **Đổi chương trình mới**: chỉ cần đổi tên chương trình và hạn ưu đãi.

> Theo quy định khuyến mại, mức giảm giá **không được vượt quá 50%** giá gốc, và giá gốc phải là giá chị thực sự áp dụng trước đó.

### Thêm ảnh trước/sau
1. Mở **📸 Ảnh tác phẩm** và bấm **Add** (Thêm).
2. Ghi tên dịch vụ, rồi chọn **Ảnh 1**. Chọn thêm **Ảnh 2** nếu có ảnh "sau".
3. Ảnh được **tự thu nhỏ và nén**, và **xóa thông tin vị trí chụp** có sẵn trong ảnh điện thoại.
4. Bấm **Save**.

> Chỉ đăng ảnh khách **đã đồng ý** cho đăng. Không dùng ảnh của cơ sở khác.

### Viết bài mới
1. Mở **📝 Bài viết** và bấm **Add**.
2. Điền các ô:
   - **Tiêu đề**
   - **Đường dẫn**: chữ thường không dấu, nối bằng gạch ngang, ví dụ `cham-soc-moi-sau-phun`
   - **Ngày đăng**, **Ảnh bìa**, **Tóm tắt**
3. **Nội dung**: dùng thanh công cụ để in đậm, làm tiêu đề, danh sách, chèn ảnh.
4. Bỏ tích **Hiện trên web** nếu muốn lưu nháp, chưa đăng.
5. Bấm **Save**.

### Thay dáng chân mày trong bộ "Thử dáng mày"
1. **Chuẩn bị ảnh dáng mày** (vẽ trên app hoặc chụp mẫu khuôn):
   - Nên là **PNG nền trong suốt**. Nền trắng cũng được.
   - **Cắt sát mép** chân mày, không chừa khoảng trống xung quanh.
   - Loại **một bên**: chỉ 1 chân mày, **đầu mày nằm bên trái ảnh**, đuôi mày bên phải. Web tự lật để làm bên còn lại.
   - Loại **cả đôi**: ảnh có đủ 2 chân mày.
2. Mở **✏️ Dáng chân mày & màu**, ở mục **Dáng mày bằng ảnh PNG** bấm **Add**.
3. Ghi **Tên dáng**, chọn **Ảnh dáng mày**, chọn **Một bên** hoặc **Cả đôi**.
4. **Tô theo màu khách chọn**: bật thì dáng đổi màu theo nút màu sắc; tắt thì giữ nguyên màu của ảnh.
5. Muốn **chỉ hiện dáng của chị**: tắt ô **Giữ 4 dáng vẽ sẵn**.
6. Bấm **Save**, chờ 1–2 phút rồi mở phần **Thử dáng mày** trên web để xem. Khách vẫn kéo, chỉnh độ dài, độ dày, nghiêng như bình thường.

Ở mục **Màu sắc** chị cũng thêm/bớt/đổi màu được (bấm ô màu để chọn).

### Thay ảnh chân dung, logo, chữ trên trang chủ
- **Ảnh chân dung**: **🏠 Các mục trang chủ → Về Master → Ảnh chân dung**
- **Logo**: **⚙️ Thông tin liên hệ & thương hiệu**

---

## C. Lưu ý

- **Mỗi lần Lưu đều được ghi lại lịch sử.** Lỡ sửa sai cũng có thể khôi phục, chị nhắn Claude là được.
- **Sửa xong mà chưa thấy thay đổi?** Chờ 1–2 phút, rồi tải lại trang (kéo xuống trên điện thoại, hoặc Ctrl+F5 trên máy tính).
- **Bộ mô phỏng dáng mày**: dáng bằng ảnh và màu chị tự sửa được. Cách vẽ sợi/shading của 4 dáng có sẵn nằm trong mã lập trình, muốn chỉnh thì nhắn Claude.
