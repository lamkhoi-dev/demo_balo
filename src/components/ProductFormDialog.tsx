import { useState } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { categories } from "@/data/categories";
import { Product } from "@/types";

interface ProductFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product | null;
  onSave: (product: Product) => void;
}

const emptyProduct: Omit<Product, "id" | "createdAt"> = {
  sku: "",
  name: "",
  description: "",
  categoryId: "",
  subCategoryId: "",
  price: 0,
  costPrice: 0,
  stock: 0,
  minStock: 10,
  manufacturerCode: "",
  barcode: "",
  images: [],
  rating: 4.5,
  specs: {},
  unit: "chiếc",
};

export default function ProductFormDialog({ open, onOpenChange, product, onSave }: ProductFormDialogProps) {
  const isEditing = !!product;

  const [form, setForm] = useState(() => {
    if (product) return { ...product };
    return { ...emptyProduct, id: `p-new-${Date.now()}`, createdAt: new Date().toISOString().slice(0, 10) };
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Reset form when dialog opens with different product
  const handleOpenChange = (newOpen: boolean) => {
    if (newOpen) {
      if (product) {
        setForm({ ...product });
      } else {
        setForm({ ...emptyProduct, id: `p-new-${Date.now()}`, createdAt: new Date().toISOString().slice(0, 10) });
      }
      setErrors({});
    }
    onOpenChange(newOpen);
  };

  const selectedCategory = categories.find((c) => c.id === form.categoryId);

  const updateField = (field: string, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Tên sản phẩm là bắt buộc";
    if (!form.sku.trim()) newErrors.sku = "Mã SKU là bắt buộc";
    if (!form.categoryId) newErrors.categoryId = "Chọn danh mục";
    if (form.price <= 0) newErrors.price = "Giá bán phải > 0";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSave(form as Product);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[600px] max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">
            {isEditing ? "Sửa sản phẩm" : "Thêm sản phẩm mới"}
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          {/* Row: Name */}
          <div>
            <Label htmlFor="name" className="text-sm font-medium">Tên sản phẩm *</Label>
            <Input
              id="name"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="VD: Vali kéo du lịch Premium XL 28 inch"
              className={errors.name ? "border-destructive" : ""}
            />
            {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
          </div>

          {/* Row: SKU + Manufacturer Code */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="sku" className="text-sm font-medium">Mã SKU *</Label>
              <Input
                id="sku"
                value={form.sku}
                onChange={(e) => updateField("sku", e.target.value)}
                placeholder="VD: LUG-001"
                className={errors.sku ? "border-destructive" : ""}
              />
              {errors.sku && <p className="text-xs text-destructive mt-1">{errors.sku}</p>}
            </div>
            <div>
              <Label htmlFor="manufacturerCode" className="text-sm font-medium">Mã nhà sản xuất</Label>
              <Input
                id="manufacturerCode"
                value={form.manufacturerCode}
                onChange={(e) => updateField("manufacturerCode", e.target.value)}
                placeholder="VD: MFG-VL28-PRE"
              />
            </div>
          </div>

          {/* Row: Category + Sub-category */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-sm font-medium">Danh mục *</Label>
              <Select value={form.categoryId} onValueChange={(v) => { updateField("categoryId", v); updateField("subCategoryId", ""); }}>
                <SelectTrigger className={errors.categoryId ? "border-destructive" : ""}>
                  <SelectValue placeholder="Chọn danh mục" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.categoryId && <p className="text-xs text-destructive mt-1">{errors.categoryId}</p>}
            </div>
            <div>
              <Label className="text-sm font-medium">Danh mục phụ</Label>
              <Select value={form.subCategoryId} onValueChange={(v) => updateField("subCategoryId", v)} disabled={!selectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Chọn danh mục phụ" />
                </SelectTrigger>
                <SelectContent>
                  {selectedCategory?.subCategories.map((s) => (
                    <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Row: Price + Cost */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="price" className="text-sm font-medium">Giá bán (VNĐ) *</Label>
              <Input
                id="price"
                type="number"
                value={form.price || ""}
                onChange={(e) => updateField("price", Number(e.target.value))}
                placeholder="0"
                className={errors.price ? "border-destructive" : ""}
              />
              {errors.price && <p className="text-xs text-destructive mt-1">{errors.price}</p>}
            </div>
            <div>
              <Label htmlFor="costPrice" className="text-sm font-medium">Giá nhập (VNĐ)</Label>
              <Input
                id="costPrice"
                type="number"
                value={form.costPrice || ""}
                onChange={(e) => updateField("costPrice", Number(e.target.value))}
                placeholder="0"
              />
            </div>
          </div>

          {/* Row: Stock + Min Stock + Unit */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <Label htmlFor="stock" className="text-sm font-medium">Tồn kho</Label>
              <Input
                id="stock"
                type="number"
                value={form.stock || ""}
                onChange={(e) => updateField("stock", Number(e.target.value))}
              />
            </div>
            <div>
              <Label htmlFor="minStock" className="text-sm font-medium">Tồn tối thiểu</Label>
              <Input
                id="minStock"
                type="number"
                value={form.minStock || ""}
                onChange={(e) => updateField("minStock", Number(e.target.value))}
              />
            </div>
            <div>
              <Label htmlFor="unit" className="text-sm font-medium">Đơn vị</Label>
              <Input
                id="unit"
                value={form.unit}
                onChange={(e) => updateField("unit", e.target.value)}
                placeholder="chiếc"
              />
            </div>
          </div>

          {/* Row: Barcode */}
          <div>
            <Label htmlFor="barcode" className="text-sm font-medium">Mã vạch (Barcode)</Label>
            <Input
              id="barcode"
              value={form.barcode}
              onChange={(e) => updateField("barcode", e.target.value)}
              placeholder="VD: 8936012345001"
            />
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="description" className="text-sm font-medium">Mô tả sản phẩm</Label>
            <Textarea
              id="description"
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              placeholder="Mô tả chi tiết sản phẩm..."
              rows={3}
            />
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Hủy</Button>
          <Button onClick={handleSubmit}>
            {isEditing ? "Cập nhật" : "Thêm sản phẩm"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
