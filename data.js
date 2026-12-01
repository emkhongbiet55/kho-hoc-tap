/**
 * =====================================================================
 * FILE CẤU HÌNH & DỮ LIỆU – KHO ĐỀ ÔN THI ĐẠI HỌC
 * ---------------------------------------------------------------------
 * Bạn chỉ cần chỉnh sửa file này để:
 *  1. Thêm / sửa môn học trong SUBJECTS
 *  2. Thêm đề thi PDF cho từng môn trong EXAMS
 *  3. Thêm kiến thức & mẹo vào KNOWLEDGE_ITEMS (để trống = hiện "Sẽ mở sớm")
 *  4. Thêm công cụ vào TOOL_LINKS (để trống = hiện "Sẽ mở sớm")
 *  5. Thêm hẳn các mục (tab) mới vào CUSTOM_SECTIONS
 * =====================================================================
 */

const SITE_CONFIG = {
  brandName: "Kho Đề Ôn Thi ĐH",
  brandShort: "ÔT",
  badgeText: "🎓 Kho đề ôn thi Đại học đa môn",
  tagline: "Tổng hợp đề thi thật & đề minh họa ĐGNL (V-ACT), Toán, Vật Lý, Tiếng Anh dạng PDF có đáp án.",
  footerNote: "Kho tài liệu ôn thi Đại học cá nhân. Tiến độ làm bài được lưu tự động ngay trên trình duyệt của bạn.",
};

/**
 * 1. DANH SÁCH MÔN HỌC
 * ---------------------------------------------------------------------
 * Muốn thêm môn mới (vd: Hóa học, Ngữ văn...): chỉ cần thêm 1 dòng mới vào mảng này.
 */
const SUBJECTS = [
  { id: "dgnl", name: "ĐGNL (V-ACT)", icon: "🎯" },
  { id: "toan", name: "Toán", icon: "📐" },
  { id: "vatly", name: "Vật Lý", icon: "⚡" },
  { id: "tienganh", name: "Tiếng Anh", icon: "🇬🇧" },
];

/**
 * 2. DANH SÁCH ĐỀ THI (PDF)
 * ---------------------------------------------------------------------
 * subject: phải trùng với id trong SUBJECTS ("dgnl" | "toan" | "vatly" | "tienganh")
 * category: "real" (Đề thi thật) | "official" (Đề mẫu / minh họa) | "new_format" (Đề cấu trúc mới)
 *
 * Ví dụ thêm đề Toán sau này:
 * {
 *   id: "toan-2026-mh",
 *   subject: "toan",
 *   title: "Đề minh họa môn Toán 2026 (Bộ GD&ĐT)",
 *   year: "2026",
 *   category: "official",
 *   categoryLabel: "Đề minh họa",
 *   file: "pdfs/toan_2026_minh_hoa.pdf",
 *   pages: 10,
 *   size: "1.2 MB",
 *   answerType: "Có đáp án",
 *   description: "Đề minh họa chính thức môn Toán năm 2026.",
 *   tags: ["Toán", "2026"],
 * },
 */
const EXAMS = [
  {
    id: "vact-2026-dot2",
    subject: "dgnl",
    title: "Đề thi chính thức V-ACT 2026 – Đợt 2",
    year: "2026",
    category: "real",
    categoryLabel: "Đề thi thật",
    file: "pdfs/01_2026_VACT_DeChinhThuc_Dot2_CoDapAnChiTiet.pdf",
    pages: 51,
    size: "1.06 MB",
    answerType: "Đáp án + giải chi tiết",
    description: "Đề thi chính thức Đợt 2 năm 2026 kèm đáp án và hướng dẫn giải chi tiết từng câu.",
    tags: ["Cấu trúc mới", "2026", "Đợt 2"],
  },
  {
    id: "vact-2026-mh",
    subject: "dgnl",
    title: "Đề thi minh họa chính thức 2026 (ĐHQG-HCM)",
    year: "2026",
    category: "official",
    categoryLabel: "Đề mẫu ĐHQG-HCM",
    file: "pdfs/02_2026_VACT_DeMinhHoa_DHQG-HCM_CoDapAn.pdf",
    pages: 23,
    size: "4.48 MB",
    answerType: "Bảng đáp án 120/120 câu",
    description: "File PDF gốc từ Trung tâm Khảo thí ĐHQG-HCM (CETQA), đã gắn sẵn bảng đáp án 120 câu ở trang cuối.",
    tags: ["Chính thống", "2026", "120 câu"],
  },
  {
    id: "vact-2025-mh",
    subject: "dgnl",
    title: "Đề thi minh họa chính thức 2025 (ĐHQG-HCM)",
    year: "2025",
    category: "official",
    categoryLabel: "Đề mẫu ĐHQG-HCM",
    file: "pdfs/03_2025_VACT_DeMinhHoa_DHQG-HCM_CoDapAn.pdf",
    pages: 21,
    size: "3.65 MB",
    answerType: "Bảng đáp án 120/120 câu",
    description: "Đề minh họa đánh dấu mốc đổi mới cấu trúc GDPT 2018 của ĐHQG-HCM, kèm bảng đáp án đầy đủ ở cuối file.",
    tags: ["Chính thống", "Cấu trúc mới", "120 câu"],
  },
  {
    id: "vact-2025-dot1-toan",
    subject: "dgnl",
    title: "Đề thi chính thức V-ACT 2025 – Đợt 1 (Toán, Logic & Số liệu)",
    year: "2025",
    category: "real",
    categoryLabel: "Đề thi thật",
    file: "pdfs/04_2025_VACT_DeChinhThuc_Dot1_ToanLogicSoLieu_CoLoiGiai.pdf",
    pages: 26,
    size: "4.83 MB",
    answerType: "Đáp án + lời giải",
    description: "Trích phần Toán học, Tư duy logic và Phân tích số liệu từ Đề chính thức Đợt 1/2025 kèm lời giải.",
    tags: ["Toán & Logic", "2025", "Đợt 1"],
  },
  {
    id: "vact-2025-pt-dot1",
    subject: "dgnl",
    title: "Đề phát triển sát Đề chính thức Đợt 1 năm 2025",
    year: "2025",
    category: "real",
    categoryLabel: "Đề thi thật",
    file: "pdfs/05_2025_VACT_DePhatTrien_ChinhThucDot1_CoDapAnChiTiet.pdf",
    pages: 96,
    size: "2.36 MB",
    answerType: "Bảng đáp án + giải chi tiết",
    description: "Bộ đề bám sát đề thi chính thức Đợt 1 năm 2025, kèm bảng đáp án và lời giải chi tiết đầy đủ.",
    tags: ["Cấu trúc mới", "2025", "Giải chi tiết"],
  },
  {
    id: "vact-2025-ctm-01",
    subject: "dgnl",
    title: "Đề minh họa chuẩn cấu trúc mới 2025 – Số 01",
    year: "2025",
    category: "new_format",
    categoryLabel: "Đề cấu trúc mới",
    file: "pdfs/08_2025_VACT_DeMinhHoa_CauTrucMoi_So01_CoLoiGiai.pdf",
    pages: 84,
    size: "0.94 MB",
    answerType: "Full 120 câu + giải chi tiết",
    description: "Đề luyện chuẩn ma trận 120 câu (60 Ngôn ngữ – 30 Toán – 30 Tư duy khoa học) kèm giải thích từng câu.",
    tags: ["Full 120 câu", "Giải chi tiết"],
  },
  {
    id: "vact-2025-ctm-02",
    subject: "dgnl",
    title: "Đề minh họa chuẩn cấu trúc mới 2025 – Số 02",
    year: "2025",
    category: "new_format",
    categoryLabel: "Đề cấu trúc mới",
    file: "pdfs/09_2025_VACT_DeMinhHoa_CauTrucMoi_So02_CoLoiGiai.pdf",
    pages: 80,
    size: "1.77 MB",
    answerType: "Full 120 câu + giải chi tiết",
    description: "Đề luyện chuẩn ma trận V-ACT mới năm 2025 kèm lời giải chi tiết cho cả 3 phần thi.",
    tags: ["Full 120 câu", "Giải chi tiết"],
  },
  {
    id: "vact-2025-ctm-03",
    subject: "dgnl",
    title: "Đề minh họa chuẩn cấu trúc mới 2025 – Số 03",
    year: "2025",
    category: "new_format",
    categoryLabel: "Đề cấu trúc mới",
    file: "pdfs/10_2025_VACT_DeMinhHoa_CauTrucMoi_So03_CoLoiGiai.pdf",
    pages: 87,
    size: "1.24 MB",
    answerType: "Full 120 câu + giải chi tiết",
    description: "Đề luyện chuẩn ma trận V-ACT mới năm 2025 kèm lời giải chi tiết từng phương án.",
    tags: ["Full 120 câu", "Giải chi tiết"],
  },
  {
    id: "vact-2023-2024-mau",
    subject: "dgnl",
    title: "Đề thi mẫu chính thức 2023–2024 (ĐHQG-HCM)",
    year: "2023-2024",
    category: "official",
    categoryLabel: "Đề mẫu ĐHQG-HCM",
    file: "pdfs/06_2023-2024_VACT_DeThiMau_DHQG-HCM_CoDapAn.pdf",
    pages: 17,
    size: "2.89 MB",
    answerType: "Bảng đáp án 120/120 câu",
    description: "Đề thi mẫu chính thức dùng chung cho kỳ thi 2023 và 2024 của ĐHQG-HCM, đã ghép bảng đáp án 120/120 câu.",
    tags: ["Chính thống", "Cấu trúc cũ", "120 câu"],
  },
  {
    id: "vact-2018-mau",
    subject: "dgnl",
    title: "Đề thi mẫu chính thức 2018 (ĐHQG-HCM)",
    year: "2018",
    category: "official",
    categoryLabel: "Đề mẫu ĐHQG-HCM",
    file: "pdfs/07_2018_VACT_DeThiMau_DHQG-HCM_CoDapAn.pdf",
    pages: 15,
    size: "13.04 MB",
    answerType: "Khoanh sẵn đáp án trên đề",
    description: "Đề thi mẫu năm đầu tiên ĐHQG-HCM tổ chức kỳ thi ĐGNL, đã khoanh đỏ đáp án trực tiếp trên từng câu hỏi.",
    tags: ["Chính thống", "Cấu trúc cũ", "120 câu"],
  },
];

/**
 * 3. KIẾN THỨC & MẸO LÀM BÀI
 * ---------------------------------------------------------------------
 * Hiện để trống (trang web sẽ tự hiển thị "Sẽ mở sớm").
 * Sau này chỉ cần thêm các khối {...} vào đây là mục này tự mở:
 *
 * {
 *   tag: "Toán",
 *   title: "Mẹo bấm Casio giải nhanh tích phân",
 *   summary: "Mô tả ngắn...",
 *   bullets: ["Bước 1...", "Bước 2..."],
 *   link: "https://...", // không bắt buộc
 * },
 */
const KNOWLEDGE_ITEMS = [];

/**
 * 4. CÔNG CỤ ÔN THI
 * ---------------------------------------------------------------------
 * Hiện để trống (trang web sẽ tự hiển thị "Sẽ mở sớm").
 * Sau này chỉ cần thêm các khối {...} vào đây là mục này tự mở:
 *
 * {
 *   icon: "📈",
 *   title: "Desmos Graphing Calculator",
 *   description: "Vẽ đồ thị hàm số trực quan cực nhanh.",
 *   url: "https://www.desmos.com/calculator",
 *   badge: "Toán học",
 * },
 */
const TOOL_LINKS = [];

/**
 * 5. CÁC MỤC (TAB) TỰ TẠO THÊM TRONG TƯƠNG LAI
 * ---------------------------------------------------------------------
 * Bất kỳ mục nào bạn thêm vào mảng CUSTOM_SECTIONS sẽ TỰ ĐỘNG hiện thành 1 tab trên menu.
 */
const CUSTOM_SECTIONS = [
  // {
  //   id: "video-chua-de",
  //   navLabel: "Video chữa đề",
  //   title: "Tổng hợp Video chữa đề hay",
  //   subtitle: "Các buổi live chữa đề chi tiết từ thầy cô",
  //   items: [
  //     {
  //       tag: "ĐGNL",
  //       title: "Chữa chi tiết Đề minh họa 2026",
  //       description: "Ghi chú ngắn về video.",
  //       url: "https://youtube.com/...",
  //       buttonText: "Xem video",
  //     },
  //   ],
  // },
];
