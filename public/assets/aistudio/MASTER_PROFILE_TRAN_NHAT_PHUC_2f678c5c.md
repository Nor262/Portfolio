# MASTER PROFILE & PORTFOLIO — TRẦN NHẬT PHÚC
> **Single Source of Truth** lưu trữ toàn bộ hồ sơ năng lực, kinh nghiệm thực tế, hệ sinh thái hạ tầng, dự án trên GitHub (`Nor262` & `hostbynor`), chứng chỉ ngoại ngữ – chuyên môn và năng lực dịch vụ kỹ thuật. Tài liệu được tối ưu thuần theo định hướng **DevOps / Platform / Infrastructure Engineer (Global Track)** và **Technical Services Showcase (HostByNor)**.

---

## 1. THÔNG TIN CÁ NHÂN, LIÊN HỆ & HỆ SINH THÁI TRỰC TUYẾN

| Trường thông tin | Chi tiết |
| :--- | :--- |
| **Họ và tên** | **Trần Nhật Phúc** |
| **Năm sinh** | 26/02/2006 |
| **Quê quán** | Việt Trì, Phú Thọ |
| **Nơi ở / Học tập** | Hà Nội, Việt Nam |
| **Số điện thoại** | `(+84) 862 318 819` |
| **Email công việc** | `noir.phuc@gmail.com` |
| **Email học thuật** | `PhucTN.B24CC229@stu.ptit.edu.vn` |
| **GitHub Cá nhân** | [https://github.com/Nor262](https://github.com/Nor262) |
| **GitHub Organization** | [https://github.com/hostbynor](https://github.com/hostbynor) |
| **Live Platform / Website** | [https://hostbynor.id.vn](https://hostbynor.id.vn) |
| **LinkedIn** | *[Cập nhật Link LinkedIn]* |

---

## 2. ĐỊNH VỊ NGHỀ NGHIỆP (GLOBAL DEVOPS POSITIONING)

- **Định vị cốt lõi:** **DevOps / Platform / Infrastructure Engineer (Intern → Fresher)** định hướng **Global** — kết hợp chặt chẽ giữa **Infrastructure & Systems Engineering** + **Self-Hosted Kubernetes & GitOps Production Experience** + **Enterprise Networking & Zero-Trust Security** + **Năng lực giao tiếp đa văn hóa (English Aptis B2, Japanese JLPT N4 lộ trình N2)**.
- **Mục tiêu ngắn hạn:**
  - Ứng tuyển vị trí **DevOps Engineer Intern / Junior**, **Platform Engineer Intern**, **Cloud / Infrastructure Intern** hoặc **Site Reliability Engineer (SRE) Intern** tại các doanh nghiệp công nghệ và đội ngũ kỹ thuật quốc tế.
  - Tham gia trực tiếp vào việc container hóa ứng dụng, xây dựng CI/CD pipelines, vận hành Kubernetes/GitOps, tăng cường bảo mật mạng – danh tính (IAM/SSO) và tự động hóa vận hành hệ thống.
- **Mục tiêu dài hạn:**
  - Phát triển thành **Senior DevOps / Platform / Cloud Infrastructure Engineer** hoặc **Site Reliability Engineer (SRE)** trong môi trường Global, làm chủ kiến trúc hệ thống phân tán quy mô lớn và hạ tầng đa đám mây (Hybrid Cloud).
- **Lợi thế kỹ thuật bổ trợ:**
  - Sở hữu nền tảng lập trình **Backend & Full-Stack thực chiến** (NestJS, FastAPI, Spring Boot, TypeScript/React, Next.js) giúp hiểu sâu bản chất workload của ứng dụng, tối ưu multi-stage Dockerfile, thiết kế healthcheck/resource limits hợp lý và debug sự cố end-to-end từ tầng source code đến Kubernetes Pod và network packet.

---

## 3. KINH NGHIỆM THỰC TẾ & CỘNG ĐỒNG KỸ THUẬT

### 3.1. Thực tập sinh Hạ tầng & Hệ thống — Research Institute of Posts and Telecoms (RIPT) – PTIT
*Đơn vị: Viện Khoa học Kỹ thuật Bưu điện (RIPT) – Phòng Công nghệ số | Thời gian: 09/2024 – Hiện tại*

- **Vận hành & Tùy biến Hạ tầng Open edX / PTIT LMS:**
  - Triển khai và quản trị cụm dịch vụ **Open edX** container hóa bằng **Tutor** và **Docker Compose** (điều phối đồng bộ LMS, CMS, MySQL, MongoDB trên Linux).
  - Xây dựng và bảo trì các script tự động hóa môi trường (`env.sh`) và kịch bản bảo trì định kỳ (`scheduler.py`) phục vụ sao lưu dữ liệu và ghi nhận trạng thái hệ thống.
  - Tích hợp xác thực tập trung **Single Sign-On (SSO Slink)** qua **Keycloak** và tùy biến cơ chế phân quyền động **RBAC**; nghiên cứu sâu kiến trúc lưu trữ `DraftVersioningModuleStore` và Split Mongo để phục vụ mở rộng hệ thống.
- **Triển khai & Tích hợp Mạng Blockchain Phân tán Hyperledger Fabric:**
  - Cài đặt, cấu hình và vận hành mạng **Hyperledger Fabric 2.5.x** đa nút mạng trên Linux bằng **Docker Compose** và **Fabric CA 1.5.x** (Orderer, Peer, Channel, Endorsement Policy, External Chaincode).
  - Xử lý sự cố kết nối container network, lỗi bắt tay chứng chỉ **mutual TLS (mTLS)**, phân quyền storage volume và quản lý ví danh tính (**Identity Wallet** / Connection Profile).
  - Xây dựng lớp dịch vụ tích hợp giữa **NestJS API**, **Hyperledger Fabric Node.js SDK**, **IPFS** và **Odoo** nhằm đảm bảo tính toàn vẹn và khả năng kiểm chứng dữ liệu văn bằng.
- **Đề tài NCKH Smart Home & Telemetry Pipeline cấp Học viện:**
  - Vận hành hệ thống thu thập dữ liệu cảm biến trên **Raspberry Pi 3** kết hợp mạch thu phát **Z-Wave (Silicon Labs SLUSB7000A)** và nền tảng **Home Assistant**.
  - Xây dựng luồng thu thập dữ liệu viễn trắc qua REST API `/api/states` và chuẩn hóa đường ống đưa dữ liệu vào **ELK Stack (Elasticsearch, Logstash, Kibana)** để lưu trữ và trực quan hóa chỉ số tiêu thụ điện năng.

### 3.2. Dự án Hợp tác Quốc tế — GreenVision (PTIT – VMO – Fukuoka Institute of Technology, Nhật Bản)
*Vai trò: Systems, Backend & Deployment Contributor | Thời gian: 12/2024 – 03/2025*

- **Container hóa & Chuẩn hóa Môi trường Triển khai:** Đóng gói các dịch vụ xử lý thị giác máy tính Python và REST API vào Docker container chuẩn hóa để đồng bộ môi trường phát triển/staging giữa các nhóm kỹ thuật.
- **Vận hành & Tích hợp Hệ thống:** Duy trì tính sẵn sàng của môi trường thử nghiệm, thiết lập API contract và luồng đồng bộ dữ liệu phục vụ bài toán AI phân tích nông sản.
- **Hợp tác Kỹ thuật Quốc tế (100% Tiếng Anh):** Làm việc, trao đổi đặc tả kỹ thuật, kiến trúc hệ thống và tài liệu triển khai trực tiếp bằng tiếng Anh với giáo sư và sinh viên từ **Viện Công nghệ Fukuoka (FIT – Nhật Bản)**; đồng thời tham gia phối hợp dự án mô phỏng tối ưu lộ trình xe cứu thương trên mạng lưới giao thông (**SUMO & Python TraCI**) cùng đối tác FIT.

### 3.3. Cộng đồng Kỹ thuật & Hoạt động Học thuật

- **NL2C (`nooblearn2code`) — Thành viên Cộng đồng Học tập & Nghiên cứu Hạ tầng:**
  - *Hình thức: Nhóm học tập, nghiên cứu kỹ thuật và cùng triển khai dự án nội bộ với các anh khóa trên (không phải vị trí thực tập doanh nghiệp).*
  - Cùng nghiên cứu và thực hành chuẩn hóa kiến trúc hạ tầng tự vận hành (**Self-Hosted Kubernetes**), quy trình **GitOps với ArgoCD**, quản lý manifest đa môi trường bằng **Kustomize**, tái sử dụng **GitLab CI/CD Components/Templates**, và mô hình quản lý secrets tập trung (**HashiCorp Vault & External Secrets Operator**).
- **Câu lạc bộ Lập trình IU (PTIT) — Phó Chủ nhiệm (2024 – 2025):**
  - Điều phối hoạt động học thuật và trực tiếp hướng dẫn các buổi workshop thực hành về **Linux CLI**, **Git branching/PR workflow** và **Docker containerization** cho sinh viên.

---

## 4. NĂNG LỰC KỸ THUẬT (DEVOPS-FIRST TECHNICAL STACK)

### 4.1. Containerization, Orchestration & GitOps
- **Orchestration & GitOps:** Kubernetes (**K3s**), **ArgoCD** (App-of-Apps pattern, Automated Sync, Self-Heal, Prune), **Kustomize**, Helm.
- **Containers:** **Docker**, Multi-stage `Dockerfile` optimization, **Docker Compose** (multi-container networking, healthchecks, persistent volumes), GHCR (GitHub Container Registry).
- **Pod & Workload Hardening:** `runAsNonRoot`, `readOnlyRootFilesystem`, `seccompProfile: RuntimeDefault`, `capabilities: drop ALL`, `automountServiceAccountToken: false`, Kubernetes `NetworkPolicy`, resource requests/limits, liveness/readiness probes.

### 4.2. CI/CD, Registry & Automation
- **CI/CD Pipelines:** **GitHub Actions** (Docker Buildx, GHA layer caching, GHCR image publishing, GitHub App token automated GitOps PR/manifest tag updates), **GitLab CI/CD** (reusable YAML templates & components).
- **Scripting & Operations:** **Bash / Shell Scripting**, Python automation scripts, Kubernetes `CronJob` (automated database dumps & retention).

### 4.3. Networking, Edge & Security / IAM
- **Edge, Ingress & Reverse Proxy:** **Cloudflare Zero Trust** (Cloudflare Tunnel / `cloudflared`, Cloudflare Access), **Traefik Ingress**, **Nginx** (reverse proxy, static serving, strict CSP, `X-Frame-Options`, `nosniff`, `Referrer-Policy`).
- **Identity & Secrets Management:** **Authentik SSO** (OIDC Authorization Code + PKCE, ForwardAuth middleware, OpenID Connect Back-Channel Logout 1.0, Custom Flow Executor UI), **Keycloak SSO**, **Bitnami SealedSecrets** (`kubeseal`), HashiCorp Vault & ESO (studied/labbed).
- **Enterprise Networking & System Security:** Cisco Networking (Router-on-a-Stick / IEEE 802.1Q VLANs, Multi-Area OSPF, Dual GRE over IPsec VPN `AES-256`/`SHA-256`, NAT/PAT, Extended ACL, DMZ), Linux Firewall (`UFW` / `iptables`), SSH Key Hardening.

### 4.4. Observability, Messaging & Databases
- **Logging & Monitoring:** **ELK Stack** (Elasticsearch, Logstash, Kibana), `systemd` / `journalctl`.
- **Messaging & Queues:** **RabbitMQ** (Publisher Confirms, `prefetch_count`, manual ACK, Dead-Letter Queues `DLQ`, idempotency), **Redis & BullMQ**.
- **Databases & Storage:** **PostgreSQL**, **MySQL 8** (Pessimistic Locking `SELECT ... FOR UPDATE`), **MongoDB**, SQLite, Supabase, **IPFS**.

### 4.5. Linux, Programming & Supporting Full-Stack Skills
- **Operating Systems:** **Arch Linux**, **Ubuntu Server**, WSL2.
- **Languages:** TypeScript / JavaScript, Python, Java, Bash, SQL.
- **Supporting App Stack:** Node.js, NestJS, FastAPI, Django, Spring Boot, Prisma, React 19, Next.js 15, Vite, Tailwind CSS, Expo / React Native, Pytest.

---

## 5. DANH MỤC DỰ ÁN TRÊN GITHUB (PROJECT PORTFOLIO)

### Tầng 1: Core DevOps, Platform Engineering, Networking & Distributed Systems
*(Nhóm dự án trọng tâm cho CV DevOps / Platform / Infrastructure Engineer)*

#### 1. HostByNor — Self-Hosted K3s, GitOps & Zero-Trust Identity Platform
- **Repositories:**
  - `hostbynor/nor_server` *(Private — GitOps & Infrastructure Monorepo)*
  - [`hostbynor/nor-auth-ui`](https://github.com/hostbynor/nor-auth-ui) *(Public — Custom Authentik SSO UI)*
- **Live Production:** [https://hostbynor.id.vn](https://hostbynor.id.vn) · [https://auth.hostbynor.id.vn](https://auth.hostbynor.id.vn)
- **Kiến trúc & Công nghệ:** Kubernetes (**K3s**), **ArgoCD** (App-of-Apps), **Kustomize**, **Bitnami SealedSecrets**, **Cloudflare Tunnel (`cloudflared` 2 replicas)**, **Cloudflare Access**, **Traefik Ingress**, **Authentik SSO**, PostgreSQL + automated `CronJob` backup, **GitHub Actions + GHCR + GitHub App (`nor-gitops-pr`)**.
- **Điểm nhấn kỹ thuật thực tế:**
  - Thiết kế toàn bộ luồng GitOps từ zero-downtime: code push vào `main` của app repo → GitHub Actions build multi-stage Docker image → push lên GHCR với tag `sha-<short>` → GitHub App token tự động cập nhật `kustomization.yaml` trên `hostbynor/nor_server` → ArgoCD tự động đồng bộ (`selfHeal: true`, `prune: true`) lên cụm K3s.
  - Vận hành **Zero-Trust Edge** qua Cloudflare Tunnel (không mở port router trực tiếp), bảo vệ dashboard quản trị ArgoCD bằng Cloudflare Access, và mã hóa toàn bộ secrets lưu trên Git bằng `kubeseal`.
  - Triển khai hạ tầng định danh tập trung **Authentik SSO** (`auth.hostbynor.id.vn`) tích hợp OIDC PKCE, ForwardAuth, và **OpenID Connect Back-Channel Logout 1.0** nội bộ K3s cho các ứng dụng (`KaiwaTube`, `boardgames`); thực hiện kiểm toán bảo mật chuyên sâu, khắc phục và kiểm chứng 14 lỗ hổng mức P0/P1 (Popup XSS, Open Redirect, Supply-chain CSP, Wildcard CORS, Authentik Flow Executor MFA, Workbox PWA cache bypass).
  - Thiết lập Pod Security Hardening cho các workload (`runAsNonRoot`, `readOnlyRootFilesystem`, `drop ALL`, `NetworkPolicy` cô lập DB/internal endpoints) và CronJob sao lưu PostgreSQL hàng ngày (lưu 7 bản gần nhất trên PVC).

#### 2. Enterprise Multi-Branch Hybrid Cloud Network Architecture
- **Repository:** [`hostbynor/enterprise-hybrid-cloud-network`](https://github.com/hostbynor/enterprise-hybrid-cloud-network) *(Public)*
- **Công nghệ & Giao thức:** Cisco Packet Tracer v8.2+ (Architecture v3.3), Router-on-a-Stick (10 VLANs), Multi-Area OSPF, Dual GRE over IPsec (`AES-256` / `SHA-256`), DHCP, NAT Overload (PAT), Extended ACL, DMZ, DNS/File Server, Cloud VPC Simulation.
- **Điểm nhấn kỹ thuật:**
  - Thiết kế hoàn chỉnh mô hình mạng doanh nghiệp đa phân vùng gồm **Headquarters (HQ)**, **Branch Office**, **ISP**, và **Cloud VPC Data Center**.
  - Cấu hình **Dual GRE over IPsec VPN** bảo vệ lưu lượng giữa HQ – Branch và HQ – Cloud VPC (`QM_IDLE ACTIVE`), kết hợp **Multi-Area OSPF** định tuyến động và **ACL Matrix** kiểm soát truy cập tại router biên để cô lập Guest Wi-Fi, Camera CCTV, Server Farm và DMZ.

#### 3. Distributed Systems Integration Benchmark: Sync REST vs Async RabbitMQ
- **Repository:** [`Nor262/RIPT1305-BTL-Nhom06-ChuDe06`](https://github.com/Nor262/RIPT1305-BTL-Nhom06-ChuDe06) *(Public)*
- **Công nghệ:** **Docker Compose**, **RabbitMQ 3.13-management**, **MySQL 8.0**, Python (**FastAPI**, **Pika**), **Bash** automated test suites.
- **Điểm nhấn kỹ thuật:**
  - Container hóa hoàn chỉnh cụm hạ tầng RabbitMQ + MySQL (kèm healthchecks, auto-init schema `academic_db`/`finance_db` và phân quyền DB user riêng biệt).
  - So sánh định lượng hai mô hình tích hợp nghiệp vụ: đồng bộ qua REST API (FastAPI) và bất đồng bộ qua RabbitMQ (Publisher Confirms, `prefetch_count=1`, manual `ack`, chống xử lý trùng lặp bằng `UNIQUE(message_id)` và cơ chế **Dead-Letter Queue `fee.create.dlq`**).
  - Xây dựng bộ 9 kịch bản kiểm thử & đo đạc tự động (`tests/run_t1.sh` – `run_t9.sh` và `run_all.sh`) xuất báo cáo CSV/Markdown định lượng.

---

### Tầng 2: Full-Stack Web, Mobile, AI & Live Production Showcase
*(Minh chứng năng lực xây dựng sản phẩm End-to-End và cơ sở triển khai dịch vụ thực tế)*

#### 4. Equipment Management System (Multi-Platform: Backend API + Web Portal + Android App)
- **Repositories:**
  - Backend API: [`hostbynor/Backend_Equipment_Management_System`](https://github.com/hostbynor/Backend_Equipment_Management_System)
  - Web Portal: [`hostbynor/RIPT1307-04-2026-Nhom05-KTHP`](https://github.com/hostbynor/RIPT1307-04-2026-Nhom05-KTHP)
  - Mobile App: [`hostbynor/APP_Equipment_Management_System`](https://github.com/hostbynor/APP_Equipment_Management_System)
- **Live Production:** [https://equipmentmanagementsystem.netlify.app/](https://equipmentmanagementsystem.netlify.app/) · Android APK Release `v1.0.0`
- **Công nghệ:** **NestJS**, **Prisma**, **MySQL**, **Redis**, **BullMQ**, **Docker**, Swagger, Cloudinary, ExcelJS, **React / UmiJS / Ant Design Pro / ApexCharts**, **Expo / React Native / NativeWind v4 / FCM**.
- **Điểm nhấn kỹ thuật:**
  - Giải quyết bài toán tranh chấp đặt lịch thiết bị đồng thời bằng **Pessimistic Locking (`SELECT ... FOR UPDATE`)** trong MySQL transaction.
  - Tách các tác vụ gửi email nhắc hạn và Push Notification (FCM) sang background queue với **Redis + BullMQ**; hỗ trợ quét mã QR check-in/check-out trên Android và xuất báo cáo Excel trên Web Portal.

#### 5. KaiwaTube — AI Bilingual Japanese Learning Platform (Self-Hosted on K3s)
- **Repository:** [`hostbynor/KaiwaTube`](https://github.com/hostbynor/KaiwaTube) *(Public)*
- **Live Production:** [https://kaiwatube.hostbynor.id.vn](https://kaiwatube.hostbynor.id.vn)
- **Công nghệ:** React 19, TypeScript, Tailwind CSS, Vite, Node HTTP Middleware, SQLite (`node:sqlite`), Google Gemini AI, Docker, GitHub Actions CI/CD, K3s + Authentik OIDC SSO.
- **Điểm nhấn kỹ thuật:** Ứng dụng học tiếng Nhật qua YouTube/Anime với phụ đề song ngữ đồng bộ thời gian thực, phân tích Kanji/bộ thủ và ngữ pháp bằng Gemini AI; được đóng gói Docker, lưu trữ dữ liệu bền vững qua K8s PVC và tự động deploy qua GitOps lên cụm K3s `hostbynor`.

#### 6. MoMo TrustLoop v2 — AI Fraud-Prevention Workspace (MoMo Tech Contest 2026)
- **Repository:** [`Nor262/ShiftGen---MoMo-Tech-Contest`](https://github.com/Nor262/ShiftGen---MoMo-Tech-Contest) *(Public)*
- **Live Production:** [https://momo-trustloop.vercel.app](https://momo-trustloop.vercel.app)
- **Công nghệ:** Next.js / TypeScript, **Vercel** (`sin1` Fluid Compute), **Supabase PostgreSQL** (`ap-southeast-1`), Multi-LLM orchestration (FPT AI Factory, Google Gemini, AWS Bedrock adapter), `Dockerfile` & `docker-compose.yml`.
- **Điểm nhấn kỹ thuật:** Thiết kế kiến trúc đa tầng phòng vệ thao túng tâm lý giao dịch, tích hợp healthcheck endpoint `/api/health`, cô lập phiên kiểm thử đa thiết bị và adapter chuyển đổi linh hoạt sang AWS Bedrock.

#### 7. HostByNor Interactive Web Ecosystem (`boardgames`, `portfolio`, `photobooth`)
- **[`hostbynor/boardgames`](https://github.com/hostbynor/boardgames)** ([Live](https://boardgames.hostbynor.id.vn)): TypeScript monorepo (`@boardgames/protocol`, `game-core`, `server`, `web`), multi-stage Docker (Node 22 Alpine), WebSocket real-time matchmake, tích hợp Authentik OIDC SSO & Back-Channel Logout.
- **[`hostbynor/portfolio`](https://github.com/hostbynor/portfolio)** ([Live](https://hostbynor.id.vn)): Trang portfolio tương tác 3D + Windows XP CRT OS (React, TypeScript, Three.js), phục vụ bằng Nginx trong Docker trên cụm K3s.
- **[`hostbynor/photobooth`](https://github.com/hostbynor/photobooth)** ([Live](https://photoboothbynor.vercel.app/)): Ứng dụng web chụp ảnh trực tiếp trên trình duyệt bằng Next.js 15, React 19 và Tailwind CSS 4.

#### 8. EmoHarmony — Đề tài NCKH Sinh viên 2026 (`01-SV-2026-RIPT`)
- **Repository:** `Nor262/NCKH2026` *(Private — Chủ trì đề tài)*
- **Công nghệ:** **FastAPI**, **React 19**, Vite, Tailwind CSS, SQLAlchemy (3NF), WebSocket Zero-Persistence, FastDTW, Differential Privacy (Laplace), **Pytest (23/23 unit tests passed)**.
- **Điểm nhấn kỹ thuật:** Thiết kế hệ thống theo nguyên lý **Privacy-by-Design** tuân thủ quy định bảo vệ dữ liệu cá nhân: định danh vô danh (`Anonymous Token`), phòng chat WebSocket chỉ tồn tại trên RAM và tự hủy khi đóng phiên, kết hợp cơ chế Safety Shield sàng lọc khủng hoảng tâm lý.

---

## 6. HỌC VẤN, GIẢI THƯỞNG & CHỨNG CHỈ

### 6.1. Học vấn
- **Học viện Công nghệ Bưu chính Viễn thông (PTIT)** *(2024 – 2027)*
  - **Chuyên ngành:** Cử nhân Công nghệ thông tin định hướng ứng dụng (UDU) — Sinh viên năm 3.
  - **CPA hiện tại:** **3.55 / 4.00**
  - **Học bổng:** **Học bổng Đầu vào PTIT** (Miễn 100% học phí năm thứ nhất).
- **Trường THPT:** Cựu học sinh THPT Công nghiệp Việt Trì (Phú Thọ).

### 6.2. Giải thưởng & Thành tích
- **Chủ trì Đề tài Nghiên cứu Khoa học Sinh viên 2026** (Mã số `01-SV-2026-RIPT` — Học viện PTIT / Viện RIPT).
- **Top 10 Toàn quốc** – Cuộc thi Đổi mới Sáng tạo Toàn quốc **KMAC 2025**.
- **Giải Tiềm năng** – Cuộc thi **AI Challenge 2025 (AIC 2025)**.
- **Giải Nhì cấp Tỉnh** – Kỳ thi Chọn Học sinh Giỏi môn Tin học cấp Tỉnh (Năm học 2023 – 2024).
- **Giải Nhì cấp Tỉnh** – Cuộc thi Robotics cấp Tỉnh (Năm học 2022 – 2023).
- **Giải Nhì cấp Tỉnh** – Cuộc thi Nghiên cứu Khoa học Kỹ thuật cấp Tỉnh (Năm học 2022 – 2023).

### 6.3. Chứng chỉ Ngoại ngữ (Global Readiness)
- **Tiếng Anh:** **Aptis B2** *(Professional Working Proficiency — sử dụng thành thạo trong đọc hiểu tài liệu kỹ thuật, viết runbook/documentation và họp trao đổi kỹ thuật trực tiếp với đối tác quốc tế)*.
- **Tiếng Nhật:** **Trình độ JLPT N4** *(Đang theo học khóa chuyên sâu N4–N2, mục tiêu đạt JLPT N2 vào năm 2028 để mở rộng cơ hội làm việc tại các dự án/doanh nghiệp công nghệ Nhật Bản và Global)*.

### 6.4. Chứng chỉ Chuyên môn & Coursera (Tổng cộng: 21 chứng chỉ Google trên Coursera + 1 chứng chỉ Qualcomm)
- **Chứng chỉ ngoài Coursera (nhóm bổ trợ):** **L2Pro Vietnam (Qualcomm)** — Intellectual Property & Security Fundamentals (`12/2025`).
- **Chứng chỉ Tổng hợp (Professional Certificates / Specializations):** *Hiện danh sách Coursera đang gồm 21 chứng chỉ khóa học đơn lẻ (Courses) do Google cấp trong tháng 11/2026; chưa hiển thị bằng tổng hợp Professional Certificate.*

#### Nhóm 1 — Core DevOps, Linux, Networking, Security & Cloud (`✅ Nên đưa vào CV DevOps`)
*(Khi xuất CV DevOps Global, ưu tiên chọn 3–5 chứng chỉ mạnh nhất trong nhóm này kèm link xác thực)*

| STT | Tên Chứng chỉ | Đơn vị cấp | Trọng tâm Kỹ năng | Thời gian | Link xác thực |
| :-: | :--- | :---: | :--- | :---: | :--- |
| 1 | **Tools of the Trade: Linux and SQL** | Google | Linux CLI, Shell, SQL, System Fundamentals | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/O6CJVH8ITHDY) |
| 2 | **The Bits and Bytes of Computer Networking** | Google | TCP/IP, DNS, DHCP, Routing, Cloud Networking | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/EYC4J96TEZOU) |
| 3 | **Connect and Protect: Networks and Network Security** | Google | Network Architecture, Firewalls, VPN, Hardening | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/XV7X3BCY4XEO) |
| 4 | **Sound the Alarm: Detection and Response** | Google | Incident Detection, SIEM/Log Monitoring, Response | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/63WW9UBP68F4) |
| 5 | **Assets, Threats, and Vulnerabilities** | Google | Threat Modeling, Vulnerability Management, IAM | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/FK4BAZ4YO6WM) |
| 6 | **Foundations of Cybersecurity** | Google | Security Frameworks, CIA Triad, Risk Management | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/03BON5XYUDN3) |
| 7 | **Technical Support Fundamentals** | Google | OS, Hardware, Networking, Troubleshooting | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/PH05J4GCB8WR) |
| 8 | **Put It to Work: Prepare for Cybersecurity Jobs** | Google | Security Operations & Incident Readiness | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/ADKWLCOOFAA3) |

#### Nhóm 2 — Software, Python, Agile & Engineering Workflow (`⭐ Bổ trợ tốt cho CV Global`)

| STT | Tên Chứng chỉ | Đơn vị cấp | Trọng tâm Kỹ năng | Thời gian | Link xác thực |
| :-: | :--- | :---: | :--- | :---: | :--- |
| 9 | **Introduction to Data Analysis Using Python** | Google | Python Scripting & Data Processing | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/EJMH34VC6B6D) |
| 10 | **Implement the Scrum Framework** | Google | Scrum Events, Sprints, Cross-team Delivery | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/G5PPIGBET950) |
| 11 | **Foundations of Agile Project Management** | Google | Agile Mindset, Iterative Delivery | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/W4KTNPTF4LLR) |
| 12 | **Foundations of Project Management** | Google | Project Lifecycle, Stakeholder Communication | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/ARKWU6J4TOD9) |

#### Nhóm 3 — AI, Prompting, Data & General Tech (`📁 Lưu Master Profile / LinkedIn — không nhồi vào CV DevOps`)

| STT | Tên Chứng chỉ | Đơn vị cấp | Trọng tâm Kỹ năng | Thời gian | Link xác thực |
| :-: | :--- | :---: | :--- | :---: | :--- |
| 13 | **Introduction to AI** | Google | AI Foundations & Use Cases | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/C3QAW2N992P4) |
| 14 | **AI Fundamentals** | Google | Machine Learning & Generative AI Concepts | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/SMVQ905KH4J4) |
| 15 | **Discover the Art of Prompting** | Google | Prompt Engineering | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/JD6QVOLZM1DE) |
| 16 | **Maximize Productivity With AI Tools** | Google | AI Workflow Productivity | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/TMXDJ4TIWT0V) |
| 17 | **Use AI Responsibly** | Google | AI Ethics & Governance | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/0N2ZHEZDADMH) |
| 18 | **Accelerate Your Job Search with AI** | Google | Career & AI Tooling | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/KHV2T4VF67JM) |
| 19 | **Go Beyond the Numbers: Translate Data into Insights** | Google | Data Visualization & Storytelling | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/7DCT2CZE4DOE) |
| 20 | **Google Data Analytics Capstone: Complete a Case Study** | Google | Data Analytics Case Study | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/280C236WWQSQ) |
| 21 | **Google Advanced Data Analytics Capstone** | Google | Advanced Data & Modeling Capstone | 11/2026 | [Verify](https://www.coursera.org/account/accomplishments/verify/1M4TPFMSTFU8) |

---

## 7. NĂNG LỰC DỊCH VỤ KỸ THUẬT (HOSTBYNOR TECHNICAL SERVICES)

Danh mục năng lực phục vụ triển khai dự án thực tế cho khách hàng / đối tác dưới thương hiệu **HostByNor** ([https://hostbynor.id.vn](https://hostbynor.id.vn) · [https://github.com/hostbynor](https://github.com/hostbynor)):

| Gói Dịch vụ | Phạm vi Triển khai | Bằng chứng Sản phẩm Thực tế |
| :--- | :--- | :--- |
| **1. Thiết kế & Lập trình Website / Web Portal** | Landing page, portfolio tương tác, web app doanh nghiệp, hệ thống quản trị (React 19, Next.js 15, TypeScript, NestJS/FastAPI, PostgreSQL/MySQL). | `hostbynor.id.vn`, `kaiwatube.hostbynor.id.vn`, `equipmentmanagementsystem.netlify.app`, `photoboothbynor.vercel.app` |
| **2. Self-Hosted Web Hosting & Hạ tầng K3s/Docker** | Triển khai server Linux, Docker/K3s, Nginx/Traefik Reverse Proxy, HTTPS/SSL, Cloudflare Zero Trust Tunnel, sao lưu DB tự động (Zero Cloud Bill). | `hostbynor/nor_server` (đang vận hành 5+ dịch vụ thực tế trên cụm K3s) |
| **3. Phát triển Ứng dụng Mobile & Hệ thống Đa nền tảng** | App Android/iOS (Expo/React Native) kết nối Backend API (NestJS/Redis/BullMQ), quét QR, thông báo đẩy FCM, xuất báo cáo Excel. | `Equipment Management System` (Web Portal + NestJS API + Android APK) |
| **4. Thiết lập CI/CD, GitOps & Xác thực SSO** | Tự động hóa build/test/deploy (GitHub Actions + GHCR + ArgoCD/Kustomize), tích hợp đăng nhập một lần OIDC SSO (Authentik/Keycloak). | `hostbynor/nor-auth-ui` (`auth.hostbynor.id.vn`), workflow auto-deploy trên các repo `hostbynor` |

---

## 8. HƯỚNG DẪN XUẤT CV CHUẨN TOPCV & BỘ MẪU GLOBAL DEVOPS (EN)

### 8.1. Quy tắc Cấu trúc & Kiểm duyệt CV (Chuẩn Workshop TopCV tại PTIT)
1. **Thứ tự các phần trên CV:**
   `Header (Liên hệ + GitHub/Org + Portfolio) → Summary (2–3 dòng) → Experience (3–5 bullet/nơi) → Technical Skills (ATS Scan) → Featured Projects → Education & Certifications`
2. **3 Câu hỏi Kiểm duyệt trước khi gửi ("AI là draft writer, bạn là curator"):**
   - *Mỗi bullet:* "Tôi có thể tự tin kể lại chi tiết kỹ thuật và cách xử lý sự cố của câu chuyện này khi bị phỏng vấn sâu không?"
   - *Mỗi số liệu:* "Thông số này có thật và chứng minh được trên repo/hệ thống thực tế không?"
   - *Toàn bộ CV:* "CV này đọc lên có bản sắc riêng của một kỹ sư DevOps thực chiến hay bị chung chung như mọi ứng viên khác?"

### 8.2. Các Mẫu Headline & Summary Tiếng Anh (Global Track)

#### Mẫu A: DevOps / Platform Engineer Intern (Global — Khuyên dùng nhất)
- **Headline:** `DevOps & Platform Engineering Intern | Kubernetes (K3s) · GitOps (ArgoCD) · Docker · CI/CD · Zero-Trust Security`
- **Summary:**
  > IT undergraduate (GPA 3.55/4.00) with hands-on experience operating self-hosted Kubernetes (K3s), GitOps pipelines (ArgoCD, Kustomize, GitHub Actions), and containerized Linux workloads. Proven track record in deploying Zero-Trust edge routing (Cloudflare Tunnel, Traefik, Authentik OIDC SSO), hardening pod security, and automating distributed systems across academic research (RIPT) and international collaborations (PTIT – FIT Japan). Equipped with Aptis B2 English and JLPT N4 Japanese (pursuing N2) for global engineering teams.

#### Mẫu B: Cloud / Infrastructure & Networking Engineer Intern
- **Headline:** `Infrastructure & Cloud Systems Intern | Linux · Docker · Enterprise Networking (OSPF/IPsec) · IAM/SSO · Automation`
- **Summary:**
  > Infrastructure-focused IT student experienced in administering Linux servers, containerized platforms (Open edX/Tutor, Hyperledger Fabric 2.5.x), and multi-branch hybrid network topologies (Dual GRE over IPsec, Multi-Area OSPF, VLAN/ACL). Strong background in ELK Stack telemetry pipelines, automated backup/deployment scripting (Bash/Python), and cross-cultural technical collaboration in English (Aptis B2).

#### Mẫu C: Freelance / Solution Builder Profile (HostByNor)
- **Headline:** `Full-Stack & DevOps Engineer | Self-Hosted K3s Infrastructure · CI/CD Automation · Web & Mobile Systems`
- **Summary:**
  > Builder and operator of HostByNor (`hostbynor.id.vn`), delivering end-to-end web applications, multi-platform systems (NestJS, React/Next.js, Expo React Native), and self-hosted Kubernetes/GitOps hosting solutions. Experienced in taking products from architecture and containerization to automated CI/CD, OIDC authentication, and production hardening.

### 8.3. Lộ trình Phát triển DevOps Global (12 – 24 tháng)
1. **Infrastructure as Code (IaC) & Cloud:** Áp dụng Terraform / Ansible để chuẩn hóa provisioning máy chủ Linux/Cloud thay vì cấu hình thủ công; luyện thực hành trên AWS/GCP.
2. **Observability trên K3s:** Triển khai hoàn chỉnh Prometheus + Grafana + Loki trên cụm `nor_server` để bổ sung năng lực giám sát metrics/logs tập trung cho Kubernetes.
3. **Chứng chỉ Quốc tế:** Hoàn thiện và cập nhật đầy đủ các chứng chỉ **Coursera** vào Mục 6.4; hướng tới **CKA / KCNA**, **AWS Certified Solutions Architect – Associate**, hoặc **CCNA**.
4. **Ngoại ngữ Global:** Duy trì phản xạ tiếng Anh kỹ thuật (B2+) và đẩy tiến độ tiếng Nhật từ **JLPT N4 → N3 → N2** để mở rộng cơ hội tại thị trường Nhật Bản và các tập đoàn đa quốc gia.
