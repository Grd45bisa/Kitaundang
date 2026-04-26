export const adminSummary = [
  {
    label: "Template aktif",
    value: "24",
    note: "12 tampil di katalog publik",
  },
  {
    label: "Kategori acara",
    value: "8",
    note: "Pernikahan sampai gathering",
  },
  {
    label: "Order minggu ini",
    value: "17",
    note: "+5 dibanding minggu lalu",
  },
  {
    label: "Undangan published",
    value: "63",
    note: "Siap dibagikan ke customer",
  },
];

export const quickActions = [
  {
    title: "Tambah template baru",
    description: "Masukkan judul, kategori, thumbnail, dan preview untuk katalog publik.",
  },
  {
    title: "Input undangan customer",
    description: "Simpan data pesanan yang masuk dan hubungkan ke template pilihan.",
  },
  {
    title: "Review order pending",
    description: "Cek order yang belum diproses agar timeline pengerjaan tetap aman.",
  },
];

export const orderPipeline = [
  { label: "Order masuk", count: 8, tone: "neutral" },
  { label: "Menunggu data lengkap", count: 5, tone: "warning" },
  { label: "Sedang dikerjakan", count: 3, tone: "info" },
  { label: "Siap review", count: 4, tone: "success" },
  { label: "Sudah publish", count: 11, tone: "dark" },
] as const;

export const recentOrders = [
  {
    code: "KU-2401",
    customer: "Rifki & Amanda",
    type: "Pernikahan",
    template: "Linen Cream",
    status: "Sedang dikerjakan",
  },
  {
    code: "KU-2402",
    customer: "Keluarga Bima",
    type: "Aqiqah",
    template: "Sage Garden",
    status: "Menunggu data",
  },
  {
    code: "KU-2403",
    customer: "Nadya Putri",
    type: "Ulang Tahun",
    template: "Stone Ivory",
    status: "Siap review",
  },
  {
    code: "KU-2404",
    customer: "Panitia SMAN 2",
    type: "Wisuda",
    template: "Golden Hall",
    status: "Published",
  },
];

export const templateHealth = [
  {
    category: "Pernikahan",
    total: 9,
    note: "Kategori paling banyak dilihat",
  },
  {
    category: "Aqiqah",
    total: 4,
    note: "Perlu tambah 1 template baru",
  },
  {
    category: "Khitan",
    total: 3,
    note: "Stok aman untuk promosi awal",
  },
  {
    category: "Ulang Tahun",
    total: 4,
    note: "Cocok untuk push traffic sosial",
  },
  {
    category: "Wisuda",
    total: 2,
    note: "Prioritas ekspansi bulan ini",
  },
];

export const activityFeed = [
  "Template Linen Cream ditandai sebagai featured di homepage.",
  "Order KU-2404 sudah publish dan link aktif berhasil dibuat.",
  "Kategori Wisuda mendapat 2 permintaan baru minggu ini.",
  "Thumbnail baru untuk template Aqiqah berhasil diunggah.",
];

export const dashboardPromptNotes = {
  auth:
    "Auth admin sementara bersifat dummy. Saat user membuka /admin/login dan menekan tombol login, user langsung diarahkan ke /admin tanpa form, tanpa validasi, dan tanpa database.",
  noDatabase:
    "Jangan implementasikan koneksi database untuk auth pada tahap ini. Semua data dashboard boleh memakai mock data statis yang rapi dan realistis.",
  dashboardFocus: [
    "Ringkasan statistik template, kategori, order, dan invitation aktif",
    "Quick actions untuk kerja admin sehari-hari",
    "Pipeline status order",
    "Daftar order terbaru",
    "Kesehatan katalog template per kategori",
    "Aktivitas terbaru tim admin",
  ],
};
