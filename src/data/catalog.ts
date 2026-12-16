import { Fish, Shell, Waves, PackageOpen } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Product = {
  id: string;
  name: string;
  category: string;
  summary: string;
  form?: string;
  origin?: string;
  packaging?: string;
  image?: string;
  certifications?: string[];
};

export type ProductCategory = {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  tone: "aqua" | "sand" | "coral" | "blue";
  products: Product[];
};

/** Add verified BHV products here; place future images inside /public/images. */
export const productCategories: ProductCategory[] = [
  { id: "fish", number: "01", name: "Cá", subtitle: "Cá biển & cá nước ngọt", description: "Nhóm trọng tâm. Bổ sung chủng loại, quy cách và vùng nguyên liệu theo thông tin chính thức.", icon: Fish, tone: "aqua", products: [] },
  { id: "shrimp", number: "02", name: "Tôm & giáp xác", subtitle: "Tôm và các sản phẩm liên quan", description: "Sẵn cấu trúc để thêm nguồn cung, hình ảnh và quy cách sản phẩm thực tế.", icon: Shell, tone: "sand", products: [] },
  { id: "mollusks", number: "03", name: "Nhuyễn thể", subtitle: "Mực, bạch tuộc & nhuyễn thể", description: "Thêm từng sản phẩm, hình ảnh và thông tin xuất xứ theo danh mục của BHV Global.", icon: Waves, tone: "coral", products: [] },
  { id: "processed", number: "04", name: "Sản phẩm chế biến", subtitle: "Sơ chế & chế biến", description: "Khu vực dành cho các dòng sơ chế, đóng gói hoặc chế biến theo danh mục thực tế.", icon: PackageOpen, tone: "blue", products: [] },
];

export const companyProfile = {
  name: "BHV Global",
  tagline: "Thủy sản Việt Nam · Kết nối toàn cầu",
  email: "",
  phone: "",
  address: "",
  zalo: "",
};
