import { useState } from "react";
import {
  Plus, Edit2, Trash2, Package, ChevronRight, Luggage, SprayCan, Droplets,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { categories as initialCategories } from "@/data/categories";
import { products } from "@/data/products";
import { Category, SubCategory } from "@/types";
import { Link } from "react-router-dom";

const iconMap: Record<string, React.ElementType> = {
  Luggage, SprayCan, Droplets,
};

const categoryGradients: Record<string, string> = {
  "cat-luggage": "from-blue-500 to-blue-600",
  "cat-cleaning": "from-emerald-500 to-emerald-600",
  "cat-chemical": "from-amber-500 to-amber-600",
};

export default function CategoriesPage() {
  const [cats, setCats] = useState(initialCategories);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCat, setEditingCat] = useState<Category | null>(null);
  const [subDialogOpen, setSubDialogOpen] = useState(false);
  const [editingSub, setEditingSub] = useState<{ catId: string; sub: SubCategory | null }>({ catId: "", sub: null });
  const [subName, setSubName] = useState("");

  const productCountByCategory = (catId: string) =>
    products.filter((p) => p.categoryId === catId).length;

  const productCountBySub = (subId: string) =>
    products.filter((p) => p.subCategoryId === subId).length;

  const handleAddSub = (catId: string) => {
    setEditingSub({ catId, sub: null });
    setSubName("");
    setSubDialogOpen(true);
  };

  const handleEditSub = (catId: string, sub: SubCategory) => {
    setEditingSub({ catId, sub });
    setSubName(sub.name);
    setSubDialogOpen(true);
  };

  const handleSaveSub = () => {
    if (!subName.trim()) return;
    setCats((prev) =>
      prev.map((cat) => {
        if (cat.id !== editingSub.catId) return cat;
        if (editingSub.sub) {
          return {
            ...cat,
            subCategories: cat.subCategories.map((s) =>
              s.id === editingSub.sub!.id ? { ...s, name: subName.trim() } : s
            ),
          };
        }
        return {
          ...cat,
          subCategories: [
            ...cat.subCategories,
            {
              id: `sub-new-${Date.now()}`,
              name: subName.trim(),
              slug: subName.trim().toLowerCase().replace(/\s+/g, "-"),
              categoryId: cat.id,
            },
          ],
        };
      })
    );
    setSubDialogOpen(false);
  };

  const handleDeleteSub = (catId: string, subId: string) => {
    setCats((prev) =>
      prev.map((cat) =>
        cat.id === catId
          ? { ...cat, subCategories: cat.subCategories.filter((s) => s.id !== subId) }
          : cat
      )
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Quản lý danh mục</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {cats.length} danh mục chính · {cats.reduce((sum, c) => sum + c.subCategories.length, 0)} danh mục phụ
        </p>
      </div>

      <div className="grid gap-6">
        {cats.map((cat) => {
          const IconComp = iconMap[cat.icon] || Package;
          const count = productCountByCategory(cat.id);
          return (
            <Card key={cat.id} className="border-border/60 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              {/* Category Header */}
              <div className={`h-2 bg-gradient-to-r ${categoryGradients[cat.id] || "from-muted to-muted"}`} />
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${cat.color}`}>
                      <IconComp className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-lg font-bold">{cat.name}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-0.5">{cat.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary" className="text-sm px-3 py-1">
                      {count} sản phẩm
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {cat.subCategories.map((sub) => {
                    const subCount = productCountBySub(sub.id);
                    return (
                      <div
                        key={sub.id}
                        className="group flex items-center justify-between p-3 rounded-lg border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all"
                      >
                        <Link
                          to={`/dashboard/products?sub=${sub.id}`}
                          className="flex items-center gap-2 flex-1 min-w-0"
                        >
                          <ChevronRight className="h-4 w-4 text-muted-foreground shrink-0" />
                          <span className="text-sm font-medium text-foreground truncate">{sub.name}</span>
                          <span className="text-xs text-muted-foreground shrink-0">({subCount})</span>
                        </Link>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => handleEditSub(cat.id, sub)}
                          >
                            <Edit2 className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-destructive"
                            onClick={() => handleDeleteSub(cat.id, sub.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                  {/* Add Sub-category */}
                  <button
                    onClick={() => handleAddSub(cat.id)}
                    className="flex items-center justify-center gap-2 p-3 rounded-lg border border-dashed border-border/60 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all text-sm"
                  >
                    <Plus className="h-4 w-4" /> Thêm danh mục phụ
                  </button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Sub-category Dialog */}
      <Dialog open={subDialogOpen} onOpenChange={setSubDialogOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>
              {editingSub.sub ? "Sửa danh mục phụ" : "Thêm danh mục phụ"}
            </DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <Label htmlFor="subName" className="text-sm font-medium">Tên danh mục phụ</Label>
            <Input
              id="subName"
              value={subName}
              onChange={(e) => setSubName(e.target.value)}
              placeholder="VD: Vali kéo"
              className="mt-2"
              onKeyDown={(e) => e.key === "Enter" && handleSaveSub()}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSubDialogOpen(false)}>Hủy</Button>
            <Button onClick={handleSaveSub}>{editingSub.sub ? "Cập nhật" : "Thêm"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
