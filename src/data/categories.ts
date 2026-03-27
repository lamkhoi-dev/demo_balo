import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "cat-luggage",
    name: "Vali & Túi xách",
    slug: "luggage",
    icon: "Luggage",
    color: "bg-blue-500/10 text-blue-600",
    description: "Vali kéo, balo, túi du lịch cao cấp cho mọi hành trình.",
    subCategories: [
      { id: "sub-suitcase", name: "Vali kéo", slug: "suitcase", categoryId: "cat-luggage" },
      { id: "sub-backpack", name: "Balo", slug: "backpack", categoryId: "cat-luggage" },
      { id: "sub-duffle", name: "Túi du lịch & Túi thể thao", slug: "duffle", categoryId: "cat-luggage" },
    ],
  },
  {
    id: "cat-cleaning",
    name: "Cây lau nhà & Dụng cụ vệ sinh",
    slug: "cleaning",
    icon: "SprayCan",
    color: "bg-emerald-500/10 text-emerald-600",
    description: "Dụng cụ lau dọn công nghiệp, cây lau sàn, khăn lau chuyên dụng.",
    subCategories: [
      { id: "sub-mop", name: "Cây lau sàn", slug: "mop", categoryId: "cat-cleaning" },
      { id: "sub-cloth", name: "Khăn lau & Giẻ", slug: "cloth", categoryId: "cat-cleaning" },
      { id: "sub-tool", name: "Dụng cụ vệ sinh khác", slug: "tool", categoryId: "cat-cleaning" },
    ],
  },
  {
    id: "cat-chemical",
    name: "Nước tẩy rửa & Hóa chất",
    slug: "chemical",
    icon: "Droplets",
    color: "bg-amber-500/10 text-amber-600",
    description: "Hóa chất tẩy rửa, nước lau sàn, nước rửa tay chuyên dụng.",
    subCategories: [
      { id: "sub-floor-cleaner", name: "Nước lau sàn", slug: "floor-cleaner", categoryId: "cat-chemical" },
      { id: "sub-glass-cleaner", name: "Nước lau kính", slug: "glass-cleaner", categoryId: "cat-chemical" },
      { id: "sub-disinfectant", name: "Nước khử trùng & Tẩy rửa", slug: "disinfectant", categoryId: "cat-chemical" },
    ],
  },
];

export function getCategoryById(id: string) {
  return categories.find((c) => c.id === id);
}

export function getSubCategoryById(id: string) {
  for (const cat of categories) {
    const sub = cat.subCategories.find((s) => s.id === id);
    if (sub) return sub;
  }
  return undefined;
}

export function getCategoryColor(categoryId: string) {
  return getCategoryById(categoryId)?.color ?? "bg-muted text-muted-foreground";
}
