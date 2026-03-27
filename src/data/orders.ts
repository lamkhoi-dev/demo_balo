import { Order } from "@/types";

export const orders: Order[] = [
  {
    id: "ord-001", code: "ĐH-2041", customerId: "cust-001", customerName: "Khách sạn Sunrise Nha Trang",
    salesId: "staff-001", salesName: "Nguyễn Văn An",
    items: [
      { productId: "p-chm-001", productName: "Nước lau sàn đa năng 5L", sku: "CHM-001", quantity: 20, unitPrice: 185000, total: 3700000 },
      { productId: "p-cln-001", productName: "Cây lau sàn công nghiệp Pro 60cm", sku: "CLN-001", quantity: 5, unitPrice: 450000, total: 2250000 },
      { productId: "p-chm-005", productName: "Nước rửa tay diệt khuẩn 5L", sku: "CHM-005", quantity: 10, unitPrice: 210000, total: 2100000 },
    ],
    total: 8050000, status: "delivered", note: "Giao trước 10h sáng", createdAt: "2026-03-10", updatedAt: "2026-03-14",
  },
  {
    id: "ord-002", code: "ĐH-2042", customerId: "cust-002", customerName: "Công ty TNHH Du lịch Phương Nam",
    salesId: "staff-002", salesName: "Trần Thị Bình",
    items: [
      { productId: "p-lug-001", productName: "Vali kéo du lịch Premium XL 28\"", sku: "LUG-001", quantity: 15, unitPrice: 2150000, total: 32250000 },
      { productId: "p-lug-004", productName: "Balo laptop 15.6\" ProBusiness", sku: "LUG-004", quantity: 20, unitPrice: 890000, total: 17800000 },
    ],
    total: 50050000, status: "shipped", note: "", createdAt: "2026-03-18", updatedAt: "2026-03-20",
  },
  {
    id: "ord-003", code: "ĐH-2043", customerId: "cust-003", customerName: "Bệnh viện Đa khoa Quốc tế",
    salesId: "staff-005", salesName: "Hoàng Văn Em",
    items: [
      { productId: "p-chm-008", productName: "Dung dịch khử trùng bề mặt 5L", sku: "CHM-008", quantity: 30, unitPrice: 380000, total: 11400000 },
      { productId: "p-chm-002", productName: "Nước tẩy rửa đậm đặc Bleach 10L", sku: "CHM-002", quantity: 15, unitPrice: 320000, total: 4800000 },
      { productId: "p-cln-003", productName: "Bộ khăn lau Microfiber cao cấp (10 chiếc)", sku: "CLN-003", quantity: 25, unitPrice: 185000, total: 4625000 },
    ],
    total: 20825000, status: "processing", note: "Cần hóa đơn VAT", createdAt: "2026-03-22", updatedAt: "2026-03-22",
  },
  {
    id: "ord-004", code: "ĐH-2044", customerId: "cust-004", customerName: "Chuỗi cửa hàng tiện lợi MiniMart",
    salesId: "staff-001", salesName: "Nguyễn Văn An",
    items: [
      { productId: "p-chm-003", productName: "Nước lau kính trong suốt Spray 1L", sku: "CHM-003", quantity: 50, unitPrice: 95000, total: 4750000 },
      { productId: "p-chm-004", productName: "Gel tẩy bồn cầu siêu sạch 2L", sku: "CHM-004", quantity: 40, unitPrice: 125000, total: 5000000 },
    ],
    total: 9750000, status: "pending", note: "Giao nhiều đợt", createdAt: "2026-03-25", updatedAt: "2026-03-25",
  },
  {
    id: "ord-005", code: "ĐH-2045", customerId: "cust-005", customerName: "Trường Đại học Bách Khoa",
    salesId: "staff-003", salesName: "Lê Văn Cường",
    items: [
      { productId: "p-cln-007", productName: "Bộ dụng cụ vệ sinh đa năng 5 món", sku: "CLN-007", quantity: 15, unitPrice: 420000, total: 6300000 },
      { productId: "p-chm-006", productName: "Nước lau sàn công nghiệp 20L", sku: "CHM-006", quantity: 8, unitPrice: 580000, total: 4640000 },
    ],
    total: 10940000, status: "delivered", note: "", createdAt: "2026-03-12", updatedAt: "2026-03-16",
  },
  {
    id: "ord-006", code: "ĐH-2046", customerId: "cust-006", customerName: "Resort Phú Quốc Paradise",
    salesId: "staff-005", salesName: "Hoàng Văn Em",
    items: [
      { productId: "p-lug-008", productName: "Bộ vali kéo 3 chiếc (20\"+24\"+28\")", sku: "LUG-008", quantity: 10, unitPrice: 4500000, total: 45000000 },
      { productId: "p-cln-002", productName: "Cây lau nhà xoay 360° Spin Mop Deluxe", sku: "CLN-002", quantity: 20, unitPrice: 520000, total: 10400000 },
      { productId: "p-chm-009", productName: "Nước xả vải công nghiệp 20L", sku: "CHM-009", quantity: 5, unitPrice: 650000, total: 3250000 },
    ],
    total: 58650000, status: "shipped", note: "Giao đến kho trung tâm", createdAt: "2026-03-20", updatedAt: "2026-03-23",
  },
  {
    id: "ord-007", code: "ĐH-2047", customerId: "cust-007", customerName: "Nhà hàng Hải Sản Biển Đông",
    salesId: "staff-002", salesName: "Trần Thị Bình",
    items: [
      { productId: "p-cln-005", productName: "Cây lau sàn phẳng Flat Mop 42cm", sku: "CLN-005", quantity: 8, unitPrice: 320000, total: 2560000 },
      { productId: "p-chm-001", productName: "Nước lau sàn đa năng 5L", sku: "CHM-001", quantity: 12, unitPrice: 185000, total: 2220000 },
    ],
    total: 4780000, status: "delivered", note: "", createdAt: "2026-03-08", updatedAt: "2026-03-11",
  },
  {
    id: "ord-008", code: "ĐH-2048", customerId: "cust-008", customerName: "Công ty Dịch vụ Vệ sinh Sạch Sẽ",
    salesId: "staff-004", salesName: "Phạm Thị Dung",
    items: [
      { productId: "p-cln-006", productName: "Giẻ lau công nghiệp cuộn 10kg", sku: "CLN-006", quantity: 20, unitPrice: 350000, total: 7000000 },
      { productId: "p-cln-001", productName: "Cây lau sàn công nghiệp Pro 60cm", sku: "CLN-001", quantity: 10, unitPrice: 450000, total: 4500000 },
      { productId: "p-chm-002", productName: "Nước tẩy rửa đậm đặc Bleach 10L", sku: "CHM-002", quantity: 8, unitPrice: 320000, total: 2560000 },
    ],
    total: 14060000, status: "processing", note: "Giao hàng tháng", createdAt: "2026-03-24", updatedAt: "2026-03-24",
  },
  {
    id: "ord-009", code: "ĐH-2049", customerId: "cust-009", customerName: "Shop Hành Lý Online – Shopee",
    salesId: "staff-006", salesName: "Võ Thị Phương",
    items: [
      { productId: "p-lug-007", productName: "Túi xách tay du lịch gấp gọn", sku: "LUG-007", quantity: 100, unitPrice: 350000, total: 35000000 },
      { productId: "p-lug-006", productName: "Túi du lịch thể thao Duffle 50L", sku: "LUG-006", quantity: 30, unitPrice: 680000, total: 20400000 },
    ],
    total: 55400000, status: "pending", note: "Đơn sỉ, yêu cầu in logo", createdAt: "2026-03-26", updatedAt: "2026-03-26",
  },
  {
    id: "ord-010", code: "ĐH-2050", customerId: "cust-010", customerName: "Spa & Wellness Lotus Garden",
    salesId: "staff-003", salesName: "Lê Văn Cường",
    items: [
      { productId: "p-chm-005", productName: "Nước rửa tay diệt khuẩn 5L", sku: "CHM-005", quantity: 8, unitPrice: 210000, total: 1680000 },
      { productId: "p-cln-003", productName: "Bộ khăn lau Microfiber cao cấp (10 chiếc)", sku: "CLN-003", quantity: 15, unitPrice: 185000, total: 2775000 },
      { productId: "p-chm-003", productName: "Nước lau kính trong suốt Spray 1L", sku: "CHM-003", quantity: 10, unitPrice: 95000, total: 950000 },
    ],
    total: 5405000, status: "delivered", note: "", createdAt: "2026-03-05", updatedAt: "2026-03-08",
  },
  {
    id: "ord-011", code: "ĐH-2051", customerId: "cust-011", customerName: "Văn phòng Tập đoàn ABC",
    salesId: "staff-001", salesName: "Nguyễn Văn An",
    items: [
      { productId: "p-lug-004", productName: "Balo laptop 15.6\" ProBusiness", sku: "LUG-004", quantity: 50, unitPrice: 890000, total: 44500000 },
    ],
    total: 44500000, status: "delivered", note: "Quà tặng nhân viên cuối năm", createdAt: "2026-02-28", updatedAt: "2026-03-05",
  },
  {
    id: "ord-012", code: "ĐH-2052", customerId: "cust-012", customerName: "Siêu thị Mega Mart",
    salesId: "staff-004", salesName: "Phạm Thị Dung",
    items: [
      { productId: "p-cln-008", productName: "Cây lau kính có bình xịt tích hợp", sku: "CLN-008", quantity: 40, unitPrice: 195000, total: 7800000 },
      { productId: "p-cln-004", productName: "Cây gạt kính chuyên nghiệp 45cm", sku: "CLN-004", quantity: 15, unitPrice: 280000, total: 4200000 },
    ],
    total: 12000000, status: "cancelled", note: "Khách hủy do thay đổi kế hoạch", createdAt: "2026-03-15", updatedAt: "2026-03-17",
  },
];

export const statusLabels: Record<string, string> = {
  pending: "Chờ xử lý",
  processing: "Đang xử lý",
  shipped: "Đang giao",
  delivered: "Đã giao",
  cancelled: "Đã hủy",
};

export const statusColors: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  processing: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  shipped: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
  delivered: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  cancelled: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
};
