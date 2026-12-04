# Ảnh TRƯỚC / SAU – hướng dẫn cho chủ tiệm

Thư mục này chứa ảnh cho khối **"Kết quả thực tế"** (thanh trượt so sánh trước/sau) ở
**trang chủ** (`index.html`) và **trang Dịch vụ** (`service/index.html`).
Hiện khối đang dùng **khung giữ chỗ** ("Ảnh trước" / "Ảnh sau – đang cập nhật") vì tiệm chưa có ảnh thật.

> **Quan trọng:** Chỉ đăng ảnh khi khách hàng **đã đồng ý** (nên có xác nhận bằng văn bản/tin nhắn).
> Không dùng ảnh trên mạng, ảnh stock hay ảnh tạo bằng AI để làm "kết quả của tiệm".
> Ảnh "trước" và "sau" phải là cùng một khách, cùng một vùng điều trị.

## 1. Đặt tên file

Viết thường, không dấu, nối bằng dấu gạch ngang, theo mẫu `dich-vu-so-thu-tu-truoc|sau.jpg`:

| Dịch vụ   | Ảnh trước                | Ảnh sau                |
|-----------|--------------------------|------------------------|
| Phun mày  | `phun-may-1-truoc.jpg`   | `phun-may-1-sau.jpg`   |
| Phun môi  | `phun-moi-1-truoc.jpg`   | `phun-moi-1-sau.jpg`   |
| Mí mắt    | `mi-mat-1-truoc.jpg`     | `mi-mat-1-sau.jpg`     |
| Xóa xăm   | `xoa-xam-1-truoc.jpg`    | `xoa-xam-1-sau.jpg`    |

Cặp thứ hai cùng dịch vụ: `phun-may-2-truoc.jpg`, `phun-may-2-sau.jpg`, ...

## 2. Kích thước & chụp ảnh

- Khung dọc **4:5**, khuyến nghị **1080 × 1350 px** (ảnh khác tỉ lệ sẽ bị cắt vừa khung).
- Định dạng JPG (hoặc WebP), **nén dưới 200 KB** mỗi ảnh (dùng squoosh.app hoặc TinyJPG).
- Ảnh trước và sau: **cùng góc chụp, cùng khoảng cách, cùng ánh sáng**, không dùng filter làm đẹp.
- Ảnh "sau" nên chụp khi đã lên màu ổn định (theo hướng dẫn của kỹ thuật viên), ghi rõ thời điểm nếu cần.
- Che/cắt các đặc điểm nhận dạng khách nếu khách yêu cầu.

## 3. Sửa HTML để gắn ảnh

Mở `index.html` và `service/index.html`, tìm đoạn giữa hai dòng chú thích:

```html
<!-- ===== Khối TRƯỚC / SAU ... ===== -->
...
<!-- ===== /Khối TRƯỚC / SAU ===== -->
```

Mỗi dịch vụ là một `<div class="hn-ba-panel" id="hn-ba-panel-...">`, bên trong mỗi cặp ảnh là một
`<figure class="hn-ba-item">`. Trong figure, thay **khung giữ chỗ** bằng thẻ `<img>`:

```html
<div class="hn-ba-img hn-ba-before">
	<!-- ẢNH TRƯỚC: phun-may-1-truoc.jpg -->
	<div class="hn-ba-ph"><span>Ảnh trước</span><small>Phun mày</small></div>   <!-- XÓA dòng này -->
	<img src="wp-content/uploads/truoc-sau/phun-may-1-truoc.jpg"
	     alt="Lông mày trước khi phun – khách hàng Hạnh Nguyễn"
	     width="1080" height="1350" loading="lazy" decoding="async">               <!-- THÊM dòng này -->
</div>
<div class="hn-ba-img hn-ba-after">
	<!-- ẢNH SAU: phun-may-1-sau.jpg -->
	<img src="wp-content/uploads/truoc-sau/phun-may-1-sau.jpg"
	     alt="Lông mày sau khi phun – khách hàng Hạnh Nguyễn"
	     width="1080" height="1350" loading="lazy" decoding="async">
</div>
```

**Đường dẫn ảnh khác nhau theo trang:**

- `index.html` (trang chủ): `wp-content/uploads/truoc-sau/ten-anh.jpg`
- `service/index.html` (trang Dịch vụ): `../wp-content/uploads/truoc-sau/ten-anh.jpg`

Nhớ sửa luôn dòng `<figcaption>` (vd: `Phun mày – sau 30 ngày`) và `aria-label` của
`<div class="hn-ba-handle" ...>` nếu muốn mô tả cụ thể hơn.

### Thêm cặp ảnh

Sao chép nguyên khối `<figure class="hn-ba-item"> ... </figure>` và dán ngay bên dưới, trong cùng
`hn-ba-panel`, rồi đổi tên ảnh. Trên điện thoại các cặp xếp dọc; trên máy tính xếp 2 cột.

### Bớt cặp ảnh / ẩn một dịch vụ

- Bớt cặp: xóa nguyên khối `<figure class="hn-ba-item"> ... </figure>`.
- Ẩn cả một dịch vụ: xóa nút `<button ... id="hn-ba-tab-...">` **và** khối `<div class="hn-ba-panel" id="hn-ba-panel-...">` tương ứng.
  Nút đầu tiên trong danh sách phải có `aria-selected="true"`, panel của nó **không** có thuộc tính `hidden`.

### Vị trí bắt đầu của thanh trượt

`<div class="hn-ba-compare" data-start="50">` – đổi `50` thành số 0–100 (phần trăm ảnh "trước" hiển thị lúc đầu).

## 4. Kiểm tra sau khi sửa

1. Mở trang trên điện thoại: kéo thanh trượt bằng ngón tay, vuốt dọc vẫn cuộn được trang.
2. Ảnh hiển thị đủ, không méo; dung lượng mỗi ảnh < 200 KB.
3. Dòng chú thích "Kết quả có thể khác nhau tùy cơ địa mỗi người." vẫn còn dưới khối ảnh.
