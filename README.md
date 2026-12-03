# BÀI TẬP LỚN: XÂY DỰNG HẠ TẦNG DỊCH VỤ WEB VÀ TÍCH HỢP RESTFUL API ĐA NỀN TẢNG

**Môn học:** Phát triển ứng dụng trên nền Web  
**Giảng viên hướng dẫn:** Bộ môn Công nghệ thông tin / Kỹ thuật Phần mềm  
**Học kỳ:** I - Năm học 2026-2027  

---

## BẢNG THÔNG TIN SINH VIÊN VÀ ĐỊNH DANH DỰ ÁN

| Tiêu chí | Thông tin chi tiết |
| :--- | :--- |
| **Họ và tên sinh viên** | Nguyễn Trung Kiên |
| **Mã số sinh viên (MSSV)** | K235480106037 |
| **Lớp sinh hoạt** | K59KTP.K01 |
| **Ngành học** | Kỹ thuật Phần mềm |
| **Tên thư mục dự án** | `BTL_Web_K235480106037` |
| **Hệ điều hành Host** | Windows 11 Home / Ubuntu 22.04 LTS (WSL2) |
| **Tên miền phụ Website 1** | `https://web1.kiennguyen1404.id.vn` |
| **Tên miền phụ Website 2** | `https://web2.kiennguyen1404.id.vn` |
| **Địa chỉ API công khai** | `https://web2.kiennguyen1404.id.vn/api/tacke` |
| **Kho lưu trữ GitHub** | `https://github.com/k235480106037-png/BTL_Web_K235480106037` |

---

## MỤC LỤC BÁO CÁO

1. [TỔNG QUAN HỆ THỐNG VÀ CẤU TRÚC THƯ MỤC](#i-tổng-quan-hệ-thống-và-cấu-trúc-thư-mục)
2. [BÀI TẬP 1: TRIỂN KHAI HẠ TẦNG MÁY CHỦ ĐA TÊN MIỀN (MULTI-DOMAIN HOSTING)](#ii-bài-tập-1-triển-khai-hạ-tầng-máy-chủ-đa-tên-miền-multi-domain-hosting)
   - 2.1. Kiến trúc tổng thể và giải pháp Microservices
   - 2.2. Mã nguồn cấu hình Docker Compose chi tiết
   - 2.3. Cấu hình Virtual Host đa tên miền trên Nginx
   - 2.4. Giải pháp kết nối an toàn Cloudflare Tunnel (Zero Trust)
   - 2.5. Giao diện người dùng tĩnh cho Website 1 và Website 2
   - 2.6. Bộ ảnh minh chứng thực nghiệm Bài tập 1 (5 ảnh)
3. [BÀI TẬP 2: XÂY DỰNG RESTFUL API VÀ TÍCH HỢP DỮ LIỆU ĐỘNG](#iii-bài-tập-2-xây-dựng-restful-api-và-tích-hợp-dữ-liệu-động)
   - 3.1. Thiết kế kiến trúc định tuyến Nginx Reverse Proxy cho API
   - 3.2. Triển khai API trên máy chủ lập trình luồng Node-RED
   - 3.3. Xây dựng Frontend JavaScript gọi API không đồng bộ (AJAX Fetch)
   - 3.4. Cơ chế chống lỗi Cross-Origin Resource Sharing (CORS) và Mixed Content
   - 3.5. Bộ ảnh minh chứng thực nghiệm Bài tập 2 (5 ảnh)
4. [TỔNG KẾT BÀI HỌC KINH NGHIỆM VÀ PHÂN TÍCH LỖI](#iv-tổng-kết-bài-học-kinh-nghiệm-và-phân-tích-lỗi)
   - 4.1. Nhật ký khắc phục sự cố (Troubleshooting Log)
   - 4.2. Kiến thức kỹ thuật cốt lõi thu hoạch được
   - 4.3. Hướng phát triển nâng cao của dự án

---

## I. TỔNG QUAN HỆ THỐNG VÀ CẤU TRÚC THƯ MỤC

### 1.1. Sơ đồ cây thư mục mã nguồn chuẩn hóa
Toàn bộ mã nguồn, tệp cấu hình và tư liệu minh chứng của dự án được tổ chức chặt chẽ trong thư mục gốc `BTL_Web_K235480106037` như sau:

```text
BTL_Web_K235480106037/
├── docker-compose.yml              # Tệp điều phối 5 dịch vụ Docker container
├── README.md                       # Báo cáo kỹ thuật chi tiết (Tệp hiện tại)
├── nginx/
│   └── conf.d/
│       └── default.conf            # Tệp cấu hình Virtual Host & Reverse Proxy Nginx
├── html/
│   ├── web1/
│   │   └── index.html              # Mã nguồn giao diện Website 1 (Tĩnh)
│   └── web2/
│       ├── index.html              # Mã nguồn giao diện Website 2 (Động)
│       └── app.js                  # Kịch bản JavaScript xử lý API AJAX Fetch
└── images/
    ├── bt1_docker_ps.png           # [Minh chứng 1] Trạng thái 5 Container Docker Up
    ├── bt1_cloudflare_tunnel.png   # [Minh chứng 2] Trạng thái Cloudflare Tunnel Healthy
    ├── bt1_dns_records.png         # [Minh chứng 3] Bảng ghi CNAME DNS Cloudflare
    ├── bt1_web1.png                # [Minh chứng 4] Truy cập tên miền thật Web 1
    ├── bt1_web2.png                # [Minh chứng 5] Truy cập tên miền thật Web 2
    ├── bt2_nginx_proxy_conf.png    # [Minh chứng 6] Mã nguồn cấu hình Proxy trong WSL
    ├── bt2_nodered_flow.png        # [Minh chứng 7] Sơ đồ luồng 3 Node trên Node-RED
    ├── bt2_nodered_function.png    # [Minh chứng 8] Mã nguồn JavaScript tạo JSON API
    ├── bt2_api_raw_json.png        # [Minh chứng 9] Kiểm thử API trực tiếp qua Browser
    └── bt2_frontend_result_f12.png # [Minh chứng 10] Kết quả Web 2 render bảng và F12
```

---

## II. BÀI TẬP 1: TRIỂN KHAI HẠ TẦNG MÁY CHỦ ĐA TÊN MIỀN (MULTI-DOMAIN HOSTING)

### 2.1. Kiến trúc tổng thể và giải pháp Microservices
Hạ tầng của dự án áp dụng mô hình kiến trúc Microservices hiện đại, toàn bộ các thành phần ứng dụng được đóng gói độc lập vào các container chạy trên môi trường Docker Engine dưới nền tảng Linux Ubuntu 22.04 LTS (WSL2).

#### Danh sách 5 dịch vụ cốt lõi trong Docker Compose:
1. **Nginx (`btl_nginx` - Image `nginx:alpine`):** Đóng vai trò máy chủ web (Web Server) tiếp nhận cổng 80, xử lý Virtual Host định tuyến truy cập cho nhiều tên miền và hoạt động như một L7 Reverse Proxy.
2. **Node-RED (`btl_nodered` - Image `nodered/node-red:latest`):** Máy chủ lập trình luồng (Flow-based development tool) đảm nhận vai trò Backend Server xử lý logic kinh doanh và xuất bản dịch vụ RESTful API.
3. **MariaDB (`btl_mariadb` - Image `mariadb:10.6`):** Hệ quản trị cơ sở dữ liệu quan hệ (RDBMS) mã nguồn mở lưu trữ toàn bộ dữ liệu ứng dụng.
4. **phpMyAdmin (`btl_phpmyadmin` - Image `phpmyadmin/phpmyadmin`):** Công cụ quản trị cơ sở dữ liệu MariaDB trên giao diện Web trực quan.
5. **Cloudflared (`btl_cloudflared` - Image `cloudflare/cloudflared:latest`):** Connector tạo kết nối mã hóa outbound (Cloudflare Tunnel) đến hệ thống edge server của Cloudflare, đưa dịch vụ ra Internet mà không cần thực hiện Mở cổng Modem (NAT/Port Forwarding) hay gán IP tĩnh.

---

### 2.2. Mã nguồn cấu hình Docker Compose chi tiết
Tệp `docker-compose.yml` quy định toàn bộ quy trình khởi tạo, liên kết mạng nội bộ, mount thư mục dữ liệu (volumes) và biến môi trường cho 5 container.

```yaml
version: '3.8'

services:
  # 1. Dịch vụ Nginx Web Server & Reverse Proxy
  nginx:
    image: nginx:alpine
    container_name: btl_nginx
    restart: always
    ports:
      - "80:80"
    volumes:
      - ./nginx/conf.d:/etc/nginx/conf.d
      - ./html:/usr/share/nginx/html
    depends_on:
      - nodered

  # 2. Dịch vụ Node-RED API Engine
  nodered:
    image: nodered/node-red:latest
    container_name: btl_nodered
    restart: always
    ports:
      - "1880:1880"
    volumes:
      - nodered_data:/data

  # 3. Dịch vụ Cơ sở dữ liệu MariaDB
  mariadb:
    image: mariadb:10.6
    container_name: btl_mariadb
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD: rootpassword
      MYSQL_DATABASE: btl_web_db
      MYSQL_USER: kiennguyen
      MYSQL_PASSWORD: kienpassword
    volumes:
      - db_data:/var/lib/mysql

  # 4. Dịch vụ Quản trị Database phpMyAdmin
  phpmyadmin:
    image: phpmyadmin/phpmyadmin
    container_name: btl_phpmyadmin
    restart: always
    ports:
      - "8080:80"
    environment:
      PMA_HOST: mariadb
      MYSQL_ROOT_PASSWORD: rootpassword
    depends_on:
      - mariadb

  # 5. Dịch vụ Đường truyền mã hóa Cloudflare Tunnel Connector
  cloudflared:
    image: cloudflare/cloudflared:latest
    container_name: btl_cloudflared
    restart: always
    command: tunnel --no-autoupdate run --token eyJhIjoiNTQwMGUyYTVhODNkNGM0MmRlNGExMmQ5NTIzYjIxMTgiLCJ0IjoiODYwMmNkNjktNDBkNy00MDg3LTg4ODItYjEyNmYxYWE0ZTgwIiwicyI6Ik5USmlaVEpsTmprdFl6SmlNaTAwTUdZeUxUazVPREl0T1dFd1pqYzVNR1ZsWW1ZeSJ9

volumes:
  nodered_data:
  db_data:
```

---

### 2.3. Cấu hình Virtual Host đa tên miền trên Nginx
Tệp `nginx/conf.d/default.conf` điều phối lưu lượng truy cập dựa vào giá trị HTTP `Host` header do trình duyệt gửi tới, phân tách độc lập mã nguồn hai Website.

```nginx
# Cấu hình Virtual Host cho Website 1
server {
    listen 80;
    server_name web1.kiennguyen1404.id.vn;

    location / {
        root /usr/share/nginx/html/web1;
        index index.html index.htm;
    }
}

# Cấu hình Virtual Host cho Website 2
server {
    listen 80;
    server_name web2.kiennguyen1404.id.vn;

    location / {
        root /usr/share/nginx/html/web2;
        index index.html index.htm;
    }
}
```

---

### 2.4. Giải pháp kết nối an toàn Cloudflare Tunnel (Zero Trust)
Thay vì sử dụng phương pháp truyền thống đòi hỏi có IP tĩnh và mở Port 80/443 trên Router (gây mất an toàn bảo mật), dự án sử dụng công nghệ **Cloudflare Tunnel**:
* Container `cloudflared` tạo 4 đường truyền outbound Encrypted QUIC/gRPC kết nối trực tiếp đến Cloudflare PoPs (Points of Presence).
* Trên giao diện Cloudflare Zero Trust Dashboard, thiết lập Public Hostname trỏ các subdomain `web1.kiennguyen1404.id.vn` và `web2.kiennguyen1404.id.vn` về địa chỉ mạng nội bộ Docker: `http://nginx:80`.
* Cloudflare tự động cấp phát chứng chỉ bảo mật SSL/TLS (HTTPS) chuẩn hóa ở cấp độ Edge Server, đảm bảo toàn bộ kết nối của người dùng được mã hóa end-to-end.

---

### 2.5. Giao diện người dùng tĩnh cho Website 1 và Website 2

#### Mã nguồn `html/web1/index.html` (Website 1):
```html
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Website 1 - Nguyễn Trung Kiên</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 40px; background-color: #f4f6f9; color: #333; }
        .card { background: white; padding: 30px; border-radius: 10px; box-shadow: 0 4px 15px rgba(0,0,0,0.08); max-width: 600px; margin: 0 auto; }
        h1 { color: #0056b3; border-bottom: 2px solid #0056b3; padding-bottom: 10px; font-size: 24px; }
        p { font-size: 16px; line-height: 1.8; }
        .badge { background: #28a745; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold; }
    </style>
</head>
<body>
    <div class="card">
        <h1>BÀI TẬP LỚN - WEBSITE 1</h1>
        <p><strong>Họ và tên:</strong> Nguyễn Trung Kiên</p>
        <p><strong>Mã sinh viên:</strong> K235480106037</p>
        <p><strong>Lớp:</strong> K59KTP.K01</p>
        <p><strong>Môn học:</strong> Phát triển ứng dụng trên nền web</p>
        <p><strong>Trạng thái hệ thống:</strong> <span class="badge">Vận hành ổn định (Nginx Web Server)</span></p>
    </div>
</body>
</html>
```

---

### 2.6. Bộ ảnh minh chứng thực nghiệm Bài tập 1 (5 ảnh)

#### Ảnh 1: Trạng thái 5 Container ảo hóa hoạt động ổn định (`docker compose ps`)
Minh chứng toàn bộ 5 container `btl_cloudflared`, `btl_mariadb`, `btl_nginx`, `btl_nodered`, `btl_phpmyadmin` ở trạng thái `Up / Running`.
![Minh chứng Docker Compose PS](images/bt1_docker_ps.png)

#### Ảnh 2: Trạng thái kết nối Cloudflare Tunnel (Zero Trust)
Minh chứng Tunnel `BTL-Web` kết nối thành công ở trạng thái `HEALTHY` trên bảng điều khiển Cloudflare.
![Minh chứng Cloudflare Tunnel Status](images/bt1_cloudflare_tunnel.png)

#### Ảnh 3: Bảng định tuyến bản ghi CNAME DNS Cloudflare
Minh chứng 2 bản ghi DNS `web1` và `web2` trỏ CNAME chính xác về địa chỉ Cloudflare Tunnel.
![Minh chứng DNS Records](images/bt1_dns_records.png)

#### Ảnh 4: Giao diện thực tế trang Website 1 truy cập qua Tên miền thật HTTPS
Minh chứng trang `https://web1.kiennguyen1404.id.vn` hoạt động công khai trên Internet.
![Minh chứng Website 1](images/bt1_web1.png)

#### Ảnh 5: Giao diện thực tế trang Website 2 truy cập qua Tên miền thật HTTPS
Minh chứng trang `https://web2.kiennguyen1404.id.vn` hoạt động công khai trên Internet.
![Minh chứng Website 2](images/bt1_web2.png)

---

## III. BÀI TẬP 2: XÂY DỰNG RESTFUL API VÀ TÍCH HỢP DỮ LIỆU ĐỘNG

### 3.1. Thiết kế kiến trúc định tuyến Nginx Reverse Proxy cho API
Để cho phép ứng dụng Web ở Frontend (chạy trên port 80/443 của Nginx) tương tác được với Backend dịch vụ API (chạy trên port 1880 của Node-RED) mà không bị vi phạm chính sách bảo mật trình duyệt, Nginx được cấu hình thêm một khối `location /api/`.

#### Tệp cấu hình Nginx hoàn chỉnh (`nginx/conf.d/default.conf`):
```nginx
# Cấu hình Website 1
server {
    listen 80;
    server_name web1.kiennguyen1404.id.vn;

    location / {
        root /usr/share/nginx/html/web1;
        index index.html index.htm;
    }
}

# Cấu hình Website 2 + Reverse Proxy cho API Node-RED
server {
    listen 80;
    server_name web2.kiennguyen1404.id.vn;

    location / {
        root /usr/share/nginx/html/web2;
        index index.html index.htm;
    }

    # Định tuyến request /api/ sang Node-RED (cổng 1880 nội bộ)
    location /api/ {
        proxy_pass http://nodered:1880/api/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

---

### 3.2. Triển khai API trên máy chủ lập trình luồng Node-RED
Trên môi trường thiết kế Node-RED (`http://localhost:1880`), một luồng RESTful API hoàn chỉnh gồm 3 Node liên kết tuần tự:

1. **Node 1 (`http in`):** 
   - **Method:** `GET`
   - **URL:** `/api/tacke`
2. **Node 2 (`function`):** Thực thi logic JavaScript khởi tạo đối tượng JSON phức hợp trả về thông tin cá nhân sinh viên và mảng dữ liệu danh sách sinh viên:
```javascript
msg.payload = {
    "ok": 1,
    "msg": "thành công",
    "student_info": {
        "name": "Nguyễn Trung Kiên",
        "student_id": "K235480106037",
        "class": "K59KTP.K01"
    },
    "dssv": [
        { "name": "Nguyễn Trung Kiên", "money": 999 },
        { "name": "Vũ Thế Anh", "money": 888 },
        { "name": "David", "money": 456 },
        { "name": "Lê Hoàng Nam", "money": 500 },
        { "name": "Trần Thị Mai", "money": 350 },
        { "name": "Hoàng Văn Hùng", "money": 620 },
        { "name": "Đỗ Ngọc Anh", "money": 780 },
        { "name": "Ngô Quang Huy", "money": 410 }
    ]
};
return msg;
```
3. **Node 3 (`http response`):** Đóng gói HTTP Response Header `Content-Type: application/json` và trả về Client với StatusCode `200 OK`.

---

### 3.3. Xây dựng Frontend JavaScript gọi API không đồng bộ (AJAX Fetch)

#### 1. Mã nguồn Giao diện HTML Website 2 (`html/web2/index.html`):
```html
<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Website 2 - Tích hợp API Node-RED</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 40px; background: #eef2f5; color: #333; }
        .card { background: white; padding: 25px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); max-width: 650px; margin: 0 auto 20px auto; }
        h1 { color: #28a745; border-bottom: 2px solid #28a745; padding-bottom: 10px; font-size: 22px; }
        h2 { color: #0056b3; margin-top: 0; font-size: 18px; }
        p { font-size: 15px; line-height: 1.6; }
        table { width: 100%; border-collapse: collapse; margin-top: 15px; }
        th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
        th { background-color: #0056b3; color: white; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        tr:hover { background-color: #f1f1f1; }
    </style>
</head>
<body>
    <div class="card">
        <h1>BÀI TẬP LỚN - WEBSITE 2</h1>
        <p><strong>Họ và tên:</strong> Nguyễn Trung Kiên</p>
        <p><strong>Mã sinh viên:</strong> K235480106037</p>
        <p><strong>Lớp:</strong> K59KTP.K01</p>
        <p><strong>Môn học:</strong> Phát triển ứng dụng trên nền web</p>
    </div>

    <div class="card">
        <h2>Dữ liệu nhận từ API (/api/tacke)</h2>
        <div id="status">Đang tải dữ liệu từ API...</div>
        <table id="dataTable" style="display:none;">
            <thead>
                <tr>
                    <th>STT</th>
                    <th>Tên sinh viên</th>
                    <th>Số tiền (Money)</th>
                </tr>
            </thead>
            <tbody id="studentBody"></tbody>
        </table>
    </div>

    <script src="app.js"></script>
</body>
</html>
```

#### 2. Kịch bản xử lý Frontend JavaScript (`html/web2/app.js`):
```javascript
document.addEventListener("DOMContentLoaded", function () {
    const statusDiv = document.getElementById("status");
    const tableEl = document.getElementById("dataTable");
    const tbodyEl = document.getElementById("studentBody");

    // Thực hiện truy vấn API qua đường dẫn tương đối (Reverse Proxy)
    fetch("/api/tacke")
        .then(response => {
            if (!response.ok) {
                throw new Error("HTTP error! Status: " + response.status);
            }
            return response.json();
        })
        .then(data => {
            if (data.ok === 1) {
                statusDiv.innerHTML = `<span style="color: green; font-weight: bold;">Trạng thái API: ${data.msg}</span>`;
                tbodyEl.innerHTML = "";
                
                // Vòng lặp duyệt mảng dssv và render dữ liệu động vào DOM
                data.dssv.forEach((item, index) => {
                    const row = `<tr>
                        <td>${index + 1}</td>
                        <td>${item.name}</td>
                        <td>$${item.money}</td>
                    </tr>`;
                    tbodyEl.innerHTML += row;
                });
                
                tableEl.style.display = "table";
            } else {
                statusDiv.innerText = "Lỗi phản hồi dữ liệu từ API";
            }
        })
        .catch(error => {
            console.error("Lỗi kết nối API:", error);
            statusDiv.innerHTML = `<span style="color: red; font-weight: bold;">Lỗi kết nối API: ${error.message}</span>`;
        });
});
```

---

### 3.4. Cơ chế chống lỗi Cross-Origin Resource Sharing (CORS) và Mixed Content
* **Vấn đề CORS:** Nếu Frontend tại `https://web2.kiennguyen1404.id.vn` gọi trực tiếp cổng Node-RED `http://localhost:1880/api/tacke`, trình duyệt sẽ chặn request do vi phạm chính sách Same-Origin Policy.
* **Vấn đề Mixed Content:** Trình duyệt sẽ chặn các kết nối HTTP không bảo mật được gọi từ trang web chạy HTTPS.
* **Giải pháp:** Cấu hình Reverse Proxy Nginx đón các request tại `/api/` ngay trên miền `https://web2.kiennguyen1404.id.vn/api/tacke`. Nhờ đó, cả Client và Server giao tiếp trên cùng một Origin (Domain + Protocol HTTPS), triệt tiêu hoàn toàn rủi ro bị trình duyệt chặn Request.

---

### 3.5. Bộ ảnh minh chứng thực nghiệm Bài tập 2 (5 ảnh)

#### Ảnh 6: Cấu hình Nginx Reverse Proxy trong màn hình WSL Terminal
Minh chứng khối lệnh `location /api/ { proxy_pass http://nodered:1880/api/; }` được khai báo chính xác trong tệp `default.conf`.
![Minh chứng Nginx Proxy Conf](images/bt2_nginx_proxy_conf.png)

#### Ảnh 7: Sơ đồ luồng (Flow Diagram) trên giao diện Node-RED
Minh chứng 3 Node `http in` -> `function` -> `http response` được kết nối và Deploy thành công.
![Minh chứng Node-RED Flow](images/bt2_nodered_flow.png)

#### Ảnh 8: Mã nguồn JavaScript khởi tạo dữ liệu trong Node Function
Minh chứng danh sách 8 sinh viên (bao gồm Nguyễn Trung Kiên và Vũ Thế Anh) được lập trình chi tiết.
![Minh chứng Node-RED Function Code](images/bt2_nodered_function.png)

#### Ảnh 9: Phản hồi chuỗi dữ liệu JSON thô khi kiểm thử trực tiếp trên trình duyệt
Minh chứng đường dẫn `https://web2.kiennguyen1404.id.vn/api/tacke` trả về dữ liệu chuẩn JSON.
![Minh chứng Raw API Response](images/bt2_api_raw_json.png)

#### Ảnh 10: Giao diện Web 2 tích hợp dữ liệu API động và kiểm tra F12 Developer Tools
Minh chứng trang Web 2 tự động nạp bảng 8 sinh viên và khung F12 Network xác nhận HTTP Status `200 OK`.
![Minh chứng Frontend Result with F12](images/bt2_frontend_result_f12.png)

---

## IV. TỔNG KẾT BÀI HỌC KINH NGHIỆM VÀ PHÂN TÍCH LỖI

### 4.1. Nhật ký khắc phục sự cố (Troubleshooting Log)

| STT | Sự cố phát sinh | Nguyên nhân gốc rễ (Root Cause) | Phương pháp xử lý triệt để |
| :---: | :--- | :--- | :--- |
| **1** | Lỗi xung đột cổng `1880` / `80` khi gõ `docker compose up` | Các tiến trình container ngầm hoặc daemon cũ chưa giải phóng cổng | Chạy `docker rm -f $(docker ps -aq)` dọn dẹp bộ nhớ và giải phóng cổng mạng |
| **2** | Container `cloudflared` liên tục crash `Restarting (255)` | Bộ gõ tiếng Việt (UniKey/EVKey) Telex chèn dấu làm hỏng token Base64 | Chuyển bộ gõ sang tiếng Anh (ENG) trước khi copy/paste chuỗi token |
| **3** | Trang web báo lỗi `DNS_PROBE_FINISHED_NXDOMAIN` | Bộ nhớ đệm DNS (Cache) trên Windows chưa cập nhật bản ghi CNAME mới | Chạy lệnh `ipconfig /flushdns` và xoá host cache trong `chrome://net-internals/#dns` |
| **4** | Lỗi gọi API không hiển thị bảng trên Website 2 | Sai lệch đường dẫn Proxy hoặc lỗi chưa Reload lại cấu hình Nginx | Kiểm tra lại chỉ thị `proxy_pass` và thực thi lệnh `docker exec btl_nginx nginx -s reload` |

---

### 4.2. Kiến thức kỹ thuật cốt lõi thu hoạch được
1. **Quản trị Container & Microservices:** Nắm chắc tư duy đóng gói dịch vụ, quản lý biến môi trường, thiết lập volume lưu trữ dữ liệu bền vững và kết nối mạng nội bộ giữa các container thông qua Docker Compose.
2. **Quản trị Web Server & Reverse Proxy:** Hiểu rõ cơ chế Virtual Host để phục vụ đa tên miền trên cùng một địa chỉ IP và nguyên lý Reverse Proxy để tối ưu định tuyến API, giải quyết triệt để lỗi bảo mật CORS.
3. **Mạng máy tính & Bảo mật Zero Trust:** Làm chủ giải pháp Cloudflare Tunnel đưa các dịch vụ mã hóa SSL/TLS ra Internet an toàn mà không cần đối mặt với các nguy cơ bảo mật khi Mở Port Modem.
4. **Phát triển Web Full-Stack cơ bản:** Thành thạo thiết kế RESTful API bằng công cụ Node-RED và xây dựng Frontend xử lý bất đồng bộ kết nối dữ liệu linh hoạt với JavaScript Fetch API.

---

### 4.3. Hướng phát triển nâng cao của dự án
- [ ] Tích hợp cơ sở dữ liệu MariaDB với Node-RED để lưu trữ dữ liệu sinh viên lâu dài thay vì viết dữ liệu tĩnh (hard-code) trong Node Function.
- [ ] Triển khai các phương thức RESTful API bổ sung (`POST`, `PUT`, `DELETE`) phục vụ đầy đủ chức năng quản lý CRUD.
- [ ] Xây dựng cơ chế xác thực người dùng an toàn dựa trên chuẩn **JSON Web Token (JWT)** cho các truy vấn API.

---
