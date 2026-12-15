# Ngọc Linh Health&Beauty

Trang web giới thiệu và bán các sản phẩm dinh dưỡng thực vật **Nutrilite™** & **BodyKey by Nutrilite** chính hãng Amway Việt Nam, được thiết kế theo phong cách editorial ấm áp tương tự `maypiano.me` và tối ưu sẵn sàng build/deploy trên **Netlify**.

## Cấu trúc dự án

- `index.html` — Trang chủ đầy đủ các phần: thanh thông báo, điều hướng dính, Hero chân dung vòm, Gợi ý lộ trình theo nhu cầu, Lộ trình 4 bước, Danh mục 22 sản phẩm lọc/tìm kiếm, Marquee tương tác, Cẩm nang uống đúng giờ, Câu chuyện thương hiệu Ngọc Linh, Cảm nhận khách hàng, Hỏi đáp (FAQ), Form tư vấn 1-1 và Giỏ hàng trượt.
- `styles.css` — Hệ thống giao diện sử dụng font `Playfair Display` & `Newsreader`, bảng màu `#F7F4F2` / `#E4DFDB` / `#45403E` / `#E9D3D3`.
- `app.js` — Tương tác lọc sản phẩm, gợi ý combo, modal chi tiết sản phẩm, tìm kiếm nhanh, giỏ hàng lưu `localStorage` và gửi đơn qua Netlify Forms.
- `data/products.js` — Dữ liệu 22 sản phẩm dinh dưỡng Nutrilite & BodyKey, 5 bộ lộ trình gợi ý, bài chia sẻ và câu hỏi thường gặp.
- `netlify.toml` — Cấu hình publish trực tiếp thư mục gốc (`publish = "."`) kèm header bảo mật và cache tài nguyên tĩnh.
- `assets/images/` — Bộ ảnh editorial đồng bộ thẩm mỹ thương hiệu.

## Triển khai lên Netlify (netlify.com / netlify.net)

1. **Cách 1 (Nhanh nhất - Netlify Drop):** Kéo thả toàn bộ thư mục dự án này vào [app.netlify.com/drop](https://app.netlify.com/drop).
2. **Cách 2 (Qua Git):** Đẩy mã nguồn lên GitHub/GitLab và kết nối repo với Netlify; `netlify.toml` sẽ tự cấu hình `Publish directory = .` (không cần bước build phức tạp).
3. **Netlify Forms:** Cả form **Tư vấn 1-1** (`tu-van-dinh-duong`) và **Đặt hàng trong Giỏ hàng** (`dat-hang-ngoc-linh`) đã được gắn `data-netlify="true"`, tự động lưu thông tin khách hàng vào mục **Forms** trên bảng điều khiển Netlify.
