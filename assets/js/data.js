/* =========================================================
   PORTFOLIO DATA — chỉnh sửa nội dung portfolio tại đây.
   Không cần đụng vào HTML/CSS: mọi section đều được render
   từ object bên dưới.

   SONG NGỮ: chỗ nào có 2 ngôn ngữ thì viết dạng
     { en: "English text", vi: "Nội dung tiếng Việt" }
   Chỗ nào chỉ là 1 chuỗi thường thì dùng chung cho cả 2 ngôn ngữ.
   Chữ của giao diện (menu, nút, thông báo) nằm trong i18n.js.
   ========================================================= */
window.PORTFOLIO = {
  defaultLang: "auto",        // "en" | "vi" | "auto" (theo ngôn ngữ trình duyệt)

  name: "Nguyen Dang Dao",
  nickname: "Dao",
  shortName: "DAO",           // hiện ở logo + ảnh đại diện (khi chưa có avatar)
  role: "Software Engineer",
  tagline: {
    en: "OJT Software Engineer at TSDV and CS student at UET – VNU. I build software that holds up — and train every day for the next level.",
    vi: "OJT Software Engineer tại TSDV, sinh viên Khoa học Máy tính UET – ĐHQGHN. Mình làm phần mềm chắc chắn — và luyện tập mỗi ngày để lên cấp.",
  },
  location: { en: "Hanoi, Vietnam", vi: "Hà Nội, Việt Nam" },
  avatar: "",                 // ví dụ "assets/img/avatar.jpg" — để trống sẽ hiện chữ DAO
  cv: "",                     // đường dẫn file CV nếu muốn cho tải (vd. "cv.pdf"); để "" là ẩn nút tải CV
  basePowerLevel: 8000,       // giữ nút "charge" để vượt 9000!
  email: "dangdao102.5@gmail.com",
  socials: [
    { label: "GitHub", handle: "daovh123", url: "https://github.com/daovh123" },
    { label: "LinkedIn", handle: "dane-nguyen-2005it", url: "https://www.linkedin.com/in/dane-nguyen-2005it" },
    { label: "Facebook", handle: "dangdao102.5", url: "https://www.facebook.com/dangdao102.5" },
  ],

  about: {
    en: [
      "I'm a Software Engineer in OJT at Toshiba Software Development Vietnam (TSDV) and a Computer Science student at UET – VNU Hanoi.",
      "I've built backend modules for real systems — like the UET & UMP admission platform — and I enjoy turning messy problems into clean, reliable software, wherever in the stack they live.",
    ],
    vi: [
      "Mình là Software Engineer đang OJT tại Toshiba Software Development Vietnam (TSDV), đồng thời là sinh viên Khoa học Máy tính tại UET – ĐHQG Hà Nội.",
      "Mình đã xây dựng backend cho các hệ thống thực tế như cổng xét tuyển của UET & UMP, và thích biến những bài toán rối rắm thành phần mềm gọn gàng, ổn định — ở bất kỳ tầng nào của hệ thống.",
    ],
  },

  stats: [
    { value: 2, label: { en: "Production systems at UET", vi: "Hệ thống thực tế tại UET" } },
    { value: 7, label: { en: "Projects collected", vi: "Dự án đã thu thập" } },
    { value: 3.2, decimals: 1, label: { en: "GPA / 4.0 · Computer Science", vi: "GPA / 4.0 · Khoa học Máy tính" } },
    { value: 20, suffix: "+", label: { en: "Technologies in the arsenal", vi: "Công nghệ trong kho vũ khí" } },
  ],

  // level: 0–100 → power level hiển thị = level × 100
  // icon: tên icon trong Devicon (https://devicon.dev) dạng "thư-mục/tên-file", để trống nếu không có logo
  // group icon: "code" | "server" | "database" | "layout"
  skills: [
    {
      group: { en: "Languages", vi: "Ngôn ngữ" },
      icon: "code",
      items: [
        { name: "Java", level: 85, icon: "java/java-original" },
        { name: "JavaScript", level: 82, icon: "javascript/javascript-original" },
        { name: "C++", level: 75, icon: "cplusplus/cplusplus-original" },
      ],
    },
    {
      group: "Backend",
      icon: "server",
      items: [
        { name: "Spring Boot", level: 84, icon: "spring/spring-original" },
        { name: "Node.js & Express", level: 82, icon: "nodejs/nodejs-original" },
        { name: { en: "REST API design", vi: "Thiết kế REST API" }, level: 86 },
        { name: "Clean Architecture", level: 78 },
      ],
    },
    {
      group: { en: "Data & Infra", vi: "Dữ liệu & Hạ tầng" },
      icon: "database",
      items: [
        { name: "MariaDB / MySQL", level: 80, icon: "mysql/mysql-original" },
        { name: "MongoDB", level: 76, icon: "mongodb/mongodb-original" },
        { name: "Redis", level: 74, icon: "redis/redis-original" },
        { name: "RabbitMQ / BullMQ", level: 70, icon: "rabbitmq/rabbitmq-original" },
        { name: "MinIO · Supabase", level: 64, icon: "supabase/supabase-original" },
      ],
    },
    {
      group: { en: "Frontend & Craft", vi: "Frontend & Kỹ năng" },
      icon: "layout",
      items: [
        { name: "React", level: 72, icon: "react/react-original" },
        { name: "Ant Design", level: 68, icon: "antdesign/antdesign-original" },
        { name: { en: "System Design", vi: "Thiết kế hệ thống" }, level: 74 },
        { name: { en: "Testing (Karate)", vi: "Kiểm thử (Karate)" }, level: 66 },
      ],
    },
  ],

  // Tối đa 7 project = 7 viên ngọc rồng. Project đầu tiên (1 sao) là project nổi bật.
  projects: [
    {
      title: { en: "UET & UMP Admission System", vi: "Hệ thống xét tuyển UET & UMP" },
      period: { en: "Nov 2025 – May 2026", vi: "T11/2025 – T5/2026" },
      role: { en: "Intern Backend Developer", vi: "Thực tập Backend" },
      team: "Center Digital University (UET)",
      desc: {
        en: "The early admission platform used by UET and the University of Medicine and Pharmacy (UMP).",
        vi: "Cổng đăng ký xét tuyển sớm của UET và Trường Đại học Y Dược (UMP).",
      },
      points: {
        en: [
          "Built APIs and CRUD features for candidates and admins with Clean Architecture.",
          "MinIO document storage, bulk email via RabbitMQ, Redis for OTP and form locking.",
          "Strategy Pattern to rotate email accounts past sending limits; faster large Excel exports.",
        ],
        vi: [
          "Xây dựng API và chức năng CRUD cho thí sinh và quản trị viên theo Clean Architecture.",
          "Lưu hồ sơ bằng MinIO, gửi email hàng loạt qua RabbitMQ, Redis cho OTP và khoá form.",
          "Strategy Pattern luân phiên tài khoản email để vượt giới hạn gửi; tăng tốc xuất Excel lớn.",
        ],
      },
      tags: ["Java", "Spring Boot", "React", "MariaDB", "Redis", "MinIO", "RabbitMQ"],
      demo: "https://dkytuyensinh.uet.edu.vn/",
      code: "",
    },
    {
      title: "VolunteerHub Web",
      period: { en: "Oct – Dec 2025", vi: "T10 – T12/2025" },
      role: { en: "Backend Developer · Database Designer", vi: "Backend Developer · Thiết kế CSDL" },
      team: { en: "Team of 3", vi: "Nhóm 3 người" },
      desc: {
        en: "A volunteering platform where event managers publish events and volunteers register and track their participation.",
        vi: "Nền tảng tình nguyện: người quản lý đăng sự kiện, tình nguyện viên đăng ký và theo dõi quá trình tham gia.",
      },
      points: {
        en: [
          "Built backend services for the Volunteer and Event Manager roles with Node.js and RESTful APIs.",
          "Designed endpoints for event management, volunteer registration and participation tracking.",
          "Implemented JWT-based authentication with role-based access control.",
          "Designed the MongoDB schemas and worked with the frontend team to integrate the APIs into React.",
        ],
        vi: [
          "Xây dựng dịch vụ backend cho vai trò Tình nguyện viên và Quản lý sự kiện bằng Node.js và RESTful API.",
          "Thiết kế endpoint cho quản lý sự kiện, đăng ký tình nguyện và theo dõi tham gia.",
          "Triển khai xác thực JWT kèm phân quyền theo vai trò.",
          "Thiết kế schema MongoDB và phối hợp với team frontend tích hợp API vào React.",
        ],
      },
      tags: ["Node.js", "Express.js", "MongoDB", "React", "JWT"],
      demo: "https://dane-volunteer-hub.vercel.app/",
      code: "",
    },
    {
      title: { en: "OCR & Translate Text App", vi: "Ứng dụng OCR & Dịch văn bản" },
      period: { en: "Oct – Dec 2025", vi: "T10 – T12/2025" },
      role: { en: "Main Developer · System Architect", vi: "Lập trình viên chính · Kiến trúc hệ thống" },
      team: { en: "Solo project", vi: "Dự án cá nhân" },
      desc: {
        en: "Turns text inside images into translated text — an OCR pipeline designed to stay reliable under load.",
        vi: "Chuyển chữ trong ảnh thành văn bản đã dịch — một pipeline OCR được thiết kế để ổn định khi tải cao.",
      },
      points: {
        en: [
          "Designed the system architecture for an OCR-based image-to-text translation application.",
          "Built Node.js REST services that process images and manage translation workflows.",
          "Applied Pipe-and-Filter, Master–Worker and Queue-based Load Leveling patterns with BullMQ.",
          "Improved reliability with Redis Cache-Aside, a Circuit Breaker with fallback, and monitoring endpoints.",
        ],
        vi: [
          "Thiết kế kiến trúc hệ thống cho ứng dụng dịch văn bản từ ảnh dựa trên OCR.",
          "Xây dựng dịch vụ REST bằng Node.js để xử lý ảnh và quản lý quy trình dịch.",
          "Áp dụng các pattern Pipe-and-Filter, Master–Worker và Queue-based Load Leveling với BullMQ.",
          "Tăng độ tin cậy bằng Redis Cache-Aside, Circuit Breaker có fallback và endpoint giám sát.",
        ],
      },
      tags: ["Node.js", "React", "Redis", "BullMQ", "JWT"],
      demo: "",
      code: "",
    },
    {
      title: { en: "Library Management System", vi: "Hệ thống quản lý thư viện" },
      period: "2024",
      desc: {
        en: "A desktop library management application built with JavaFX and backed by a MySQL database.",
        vi: "Ứng dụng desktop quản lý thư viện viết bằng JavaFX, dùng cơ sở dữ liệu MySQL.",
      },
      tags: ["Java", "JavaFX", "MySQL"],
      demo: "",
      code: "",
    },
    {
      title: { en: "Employee Management System — API Testing", vi: "Hệ thống quản lý nhân viên — Kiểm thử API" },
      period: "2025",
      desc: {
        en: "An automated test suite for an employee management system, written with the Karate framework.",
        vi: "Bộ kiểm thử tự động cho hệ thống quản lý nhân viên, viết bằng framework Karate.",
      },
      tags: { en: ["Karate", "API testing"], vi: ["Karate", "Kiểm thử API"] },
      demo: "",
      code: "",
    },
    {
      title: { en: "Online News Recommender System", vi: "Hệ thống gợi ý tin tức trực tuyến" },
      period: "2024",
      desc: {
        en: "Requirements and design documentation for a personalised online news recommender system.",
        vi: "Tài liệu đặc tả yêu cầu và thiết kế cho hệ thống gợi ý tin tức cá nhân hoá.",
      },
      tags: { en: ["Software design", "Documentation"], vi: ["Thiết kế phần mềm", "Tài liệu"] },
      demo: "",
      code: "",
    },
    {
      title: { en: "Dinosaur Game", vi: "Game Khủng long" },
      period: "2023",
      desc: {
        en: "An endless-runner game built from scratch in C++ with SDL2.",
        vi: "Game chạy vô tận tự viết từ đầu bằng C++ và SDL2.",
      },
      tags: ["C++", "SDL2"],
      demo: "",
      code: "",
    },
  ],

  // Mới nhất ở cuối (đọc từ trên xuống như một hành trình). now: true → đánh dấu vị trí hiện tại.
  training: [
    {
      period: { en: "2023 — Present", vi: "2023 — Nay" },
      title: { en: "B.Sc. Computer Science", vi: "Cử nhân Khoa học Máy tính" },
      org: { en: "University of Engineering and Technology — VNU, Hanoi", vi: "Trường Đại học Công nghệ — ĐHQG Hà Nội" },
      tags: ["GPA 3.2 / 4.0"],
    },
    {
      period: { en: "Nov 2025 — May 2026", vi: "T11/2025 — T5/2026" },
      title: { en: "Intern Backend Developer", vi: "Thực tập Backend" },
      org: "Center Digital University (UET)",
      points: {
        en: [
          "Backend modules for the UET & UMP Admission System (see the 1-Star Ball).",
          "Middleware syncing camera attendance data into the StudentHub platform, plus a React monitoring dashboard.",
        ],
        vi: [
          "Phát triển backend cho Hệ thống xét tuyển UET & UMP (xem ngọc 1 sao).",
          "Middleware đồng bộ dữ liệu điểm danh camera vào StudentHub, kèm dashboard giám sát bằng React.",
        ],
      },
      tags: ["Java", "Spring Boot", "React", "MariaDB", "Redis", "RabbitMQ"],
    },
    {
      period: { en: "Jun 2026 — Present", vi: "T6/2026 — Nay" },
      title: "OJT Software Engineer",
      org: "TSDV — Toshiba Software Development Vietnam",
      desc: { en: "Project: Coming Soon", vi: "Dự án: Coming Soon" },
      now: true,
    },
  ],

  // Các "điều ước" gợi ý ở form liên hệ
  wishes: {
    en: ["I wish to hire you", "I wish to build something together", "I wish to just say hi"],
    vi: ["Mình muốn tuyển bạn", "Mình muốn cùng làm một dự án", "Mình chỉ muốn gửi lời chào"],
  },

  /* -------------------------------------------------------
     PIXEL SPRITES — tên sprite nằm trong assets/js/sprites.js
     (ảnh ở assets/img/sprites/). Cắt thêm sprite: xem README.
     ------------------------------------------------------- */
  // Nhân vật ở hero: đứng yên → giữ nút để bật aura → thả ra để bắn chưởng
  fighter: {
    idle: "goku-blue-idle",
    aura: ["goku-blue-aura-1", "goku-blue-aura-2"],
    fire: "goku-blue-fire",
  },

  // Dàn nhân vật ở footer
  cast: ["goku-base", "goku-ssj", "goku-blue-idle", "vegito-idle", "black-idle", "kefla-idle"],

  /* -------------------------------------------------------
     STICKERS — nhân vật đứng ở các section.
     Vị trí (slot): power · balls · training · contact
     frames  → 1 hoặc nhiều sprite (nhiều sprite = hoạt ảnh lặp, tốc độ "fps")
     scale   → phóng to pixel (số nguyên: 2, 3…). Trên điện thoại tự giảm 1 bậc.
     img     → hoặc dùng ảnh thường của bạn (assets/img/stickers/…) thay cho frames
     flip    → lật ngang · say → câu thoại, bấm vào nhân vật để đổi câu
     Bỏ cả frames và img → vị trí đó bị ẩn. Xem trước mọi vị trí: thêm ?stickers vào URL.
     ------------------------------------------------------- */
  stickers: [
    {
      slot: "power",
      frames: ["vegito-aura-1", "vegito-aura-2"],
      fps: 8,
      scale: 2,
      flip: true,
      alt: { en: "Pixel Vegito powering up", vi: "Vegito pixel đang gồng sức" },
      say: {
        en: ["Power level? Way over 9000!", "Is that a bug? Better write a test.", "The scouter can't keep up!"],
        vi: ["Sức mạnh? Vượt xa 9000!", "Bug kìa? Viết test đi.", "Scouter đo không kịp!"],
      },
    },
    {
      slot: "balls",
      frames: ["black-aura-1", "black-aura-2"],
      fps: 8,
      scale: 2,
      flip: true,
      alt: { en: "Pixel Goku Black guarding the Dragon Balls", vi: "Goku Black pixel canh giữ ngọc rồng" },
      say: {
        en: ["Those Dragon Balls are mine!", "Tap the orbs before I take them.", "Seven projects. One legendary wish."],
        vi: ["Ngọc rồng là của ta!", "Chạm vào ngọc trước khi ta lấy mất.", "Bảy dự án. Một điều ước huyền thoại."],
      },
    },
    {
      slot: "training",
      frames: ["goku-base"],
      scale: 3,
      alt: { en: "Pixel Goku ready to train", vi: "Goku pixel sẵn sàng luyện tập" },
      say: {
        en: ["Every bug fixed makes you stronger.", "Train hard, ship harder.", "New arc unlocked: TSDV!"],
        vi: ["Mỗi bug sửa xong là mạnh thêm một chút.", "Luyện chăm, ship càng chăm.", "Arc mới mở khoá: TSDV!"],
      },
    },
    {
      slot: "contact",
      frames: ["kefla-idle"],
      scale: 2,
      flip: true,
      alt: { en: "Pixel Kefla", vi: "Kefla pixel" },
      say: {
        en: ["Psst — email works great too!", "Recruiters welcome — come say hi!", "Replies faster than a ki blast."],
        vi: ["Psst — gửi email cũng được nhé!", "Nhà tuyển dụng cứ ghé chào nhé!", "Trả lời nhanh hơn cả chưởng."],
      },
    },
  ],

  // Rồng thần hiện ra khi bấm "Triệu hồi" ở phần Ước nguyện (nền đen sẽ tự hoà vào trời đêm)
  summon: { img: "assets/img/stickers/shenrong.png" },

  /* -------------------------------------------------------
     NHẠC NỀN — mỗi lần vào trang phát ngẫu nhiên 1 bài, hết bài tự chuyển bài tiếp.
     tracks   → file trong assets/sound/ (tên bài hiển thị = tên file, bỏ đuôi .mp3)
                viết dạng { src: "...", gain: 2 } để bài đó to gấp 2 (cho bài thu âm nhỏ hơn)
     volume   → âm lượng mặc định 0–1 (nhỏ nhẹ: 0.02–0.1). Người xem chỉnh được
                bằng thanh âm lượng trong ô trình phát, và trang nhớ mức họ chọn.
     Trình duyệt chặn tự phát âm thanh: nhạc sẽ bắt đầu ngay khi người xem
     chạm/bấm/gõ phím lần đầu (trừ khi họ đã tắt nhạc trước đó).
     ------------------------------------------------------- */
  music: {
    volume: 0.03,
    tracks: [
      "assets/sound/Dan Dan Kokoro Hikareteku.mp3",
      "assets/sound/Dragon Soul.mp3",
      { src: "assets/sound/Chōzetsu☆Dynamic!.mp3", gain: 2 },
    ],
  },
};
