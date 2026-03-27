export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  color: string;
  description: string;
  subCategories: SubCategory[];
}

export interface SubCategory {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  categoryId: string;
  subCategoryId: string;
  price: number;
  costPrice: number;
  stock: number;
  minStock: number;
  manufacturerCode: string;
  barcode: string;
  images: string[];
  rating: number;
  specs: Record<string, string>;
  unit: string;
  createdAt: string;
}

export interface Order {
  id: string;
  code: string;
  customerId: string;
  customerName: string;
  salesId: string;
  salesName: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  note: string;
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

export interface OrderItem {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface SalesStaff {
  id: string;
  name: string;
  role: string;
  region: string;
  avatar: string;
  phone: string;
  email: string;
  revenue: number;
  orders: number;
  target: number;
  commission: number;
}

export interface StockMovement {
  id: string;
  type: "import" | "export";
  code: string;
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  note: string;
  createdBy: string;
  createdAt: string;
  qrCode: string;
}
