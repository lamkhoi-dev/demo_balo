import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Search, Plus, LayoutGrid, List, Filter, Package,
  ChevronDown, Eye, Edit2, Trash2, AlertTriangle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { products as initialProducts, formatVND } from "@/data/products";
import { categories, getCategoryById, getSubCategoryById } from "@/data/categories";
import { useRole } from "@/contexts/RoleContext";
import { Product } from "@/types";
import ProductFormDialog from "@/components/ProductFormDialog";

const stockStatusOptions = [
  { value: "all", label: "Tất cả" },
  { value: "in-stock", label: "Còn hàng" },
  { value: "low", label: "Sắp hết" },
  { value: "out", label: "Hết hàng" },
];

function getStockStatus(product: Product) {
  if (product.stock === 0) return "out";
  if (product.stock <= product.minStock) return "low";
  return "in-stock";
}

function getStockBadge(product: Product) {
  const status = getStockStatus(product);
  if (status === "out") return <Badge variant="destructive" className="text-[10px]">Hết hàng</Badge>;
  if (status === "low")
    return (
      <Badge className="bg-amber-100 text-amber-700 hover:bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400 text-[10px]">
        <AlertTriangle className="h-3 w-3 mr-1" /> Sắp hết
      </Badge>
    );
  return <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400 text-[10px]">Còn hàng</Badge>;
}

const categoryGradients: Record<string, string> = {
  "cat-luggage": "from-blue-500/20 via-blue-400/10 to-sky-300/5",
  "cat-cleaning": "from-emerald-500/20 via-emerald-400/10 to-teal-300/5",
  "cat-chemical": "from-amber-500/20 via-amber-400/10 to-yellow-300/5",
};

const categoryIcons: Record<string, string> = {
  "cat-luggage": "🧳",
  "cat-cleaning": "🧹",
  "cat-chemical": "🧴",
};

export default function ProductsPage() {
  const { role } = useRole();
  const isAdmin = role === "admin";

  const [productList, setProductList] = useState(initialProducts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const filtered = useMemo(() => {
    return productList.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase()) ||
        p.manufacturerCode.toLowerCase().includes(search.toLowerCase());
      const matchCategory = categoryFilter === "all" || p.categoryId === categoryFilter;
      const matchStock = stockFilter === "all" || getStockStatus(p) === stockFilter;
      return matchSearch && matchCategory && matchStock;
    });
  }, [productList, search, categoryFilter, stockFilter]);

  const handleSaveProduct = (product: Product) => {
    setProductList((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) return prev.map((p) => (p.id === product.id ? product : p));
      return [product, ...prev];
    });
    setDialogOpen(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id: string) => {
    setProductList((prev) => prev.filter((p) => p.id !== id));
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setDialogOpen(true);
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setDialogOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {isAdmin ? "Quản lý sản phẩm" : "Danh mục sản phẩm"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {filtered.length} sản phẩm {categoryFilter !== "all" ? `trong "${getCategoryById(categoryFilter)?.name}"` : ""}
          </p>
        </div>
        {isAdmin && (
          <Button onClick={handleAddNew} className="gap-2 shadow-md hover:shadow-lg transition-shadow">
            <Plus className="h-4 w-4" /> Thêm sản phẩm
          </Button>
        )}
      </div>

      {/* Filters */}
      <Card className="border-border/60 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Tìm theo tên, SKU, mã nhà SX..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 text-sm"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-[200px] text-sm">
                <Filter className="h-4 w-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Danh mục" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả danh mục</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={stockFilter} onValueChange={setStockFilter}>
              <SelectTrigger className="w-full sm:w-[160px] text-sm">
                <SelectValue placeholder="Tồn kho" />
              </SelectTrigger>
              <SelectContent>
                {stockStatusOptions.map((o) => (
                  <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="flex gap-1 border border-border/60 rounded-lg p-0.5">
              <Button
                variant={viewMode === "grid" ? "secondary" : "ghost"}
                size="icon"
                className="h-8 w-8"
                onClick={() => setViewMode("grid")}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "secondary" : "ghost"}
                size="icon"
                className="h-8 w-8"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Product Grid */}
      {viewMode === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => {
            const cat = getCategoryById(p.categoryId);
            const subCat = getSubCategoryById(p.subCategoryId);
            return (
              <Link
                key={p.id}
                to={`/dashboard/products/${p.id}`}
                className="group"
              >
                <Card className="overflow-hidden border-border/60 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
                  {/* Product Image */}
                  <div className="h-44 bg-muted/30 relative overflow-hidden">
                    {p.images.length > 0 ? (
                      <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    ) : (
                      <div className={`h-full bg-gradient-to-br ${categoryGradients[p.categoryId] || "from-muted to-muted"} flex items-center justify-center`}>
                        <span className="text-5xl opacity-60">{categoryIcons[p.categoryId] || "📦"}</span>
                      </div>
                    )}
                    <div className="absolute top-3 right-3">
                      {getStockBadge(p)}
                    </div>
                    {isAdmin && (
                      <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild onClick={(e) => e.preventDefault()}>
                            <Button variant="secondary" size="icon" className="h-7 w-7 shadow-md">
                              <ChevronDown className="h-3.5 w-3.5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="start">
                            <DropdownMenuItem onClick={(e) => { e.preventDefault(); handleEdit(p); }}>
                              <Edit2 className="h-3.5 w-3.5 mr-2" /> Sửa
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={(e) => { e.preventDefault(); handleDeleteProduct(p.id); }}
                            >
                              <Trash2 className="h-3.5 w-3.5 mr-2" /> Xóa
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${cat?.color || ""}`}>
                        {subCat?.name || cat?.name}
                      </span>
                      <span className="text-[10px] font-mono text-muted-foreground">{p.sku}</span>
                    </div>
                    <h3 className="text-sm font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors min-h-[2.5rem]">
                      {p.name}
                    </h3>
                    <div className="flex items-center justify-between mt-3">
                      <p className="text-base font-bold text-primary">{formatVND(p.price)}</p>
                      <span className="text-xs text-muted-foreground">Tồn: {p.stock} {p.unit}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      ) : (
        /* List View */
        <Card className="border-border/60 shadow-sm">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/60 bg-muted/30">
                    <th className="py-3 px-4 text-left text-xs font-medium text-muted-foreground">Sản phẩm</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-muted-foreground">Danh mục</th>
                    <th className="py-3 px-4 text-left text-xs font-medium text-muted-foreground">SKU</th>
                    <th className="py-3 px-4 text-right text-xs font-medium text-muted-foreground">Giá bán</th>
                    <th className="py-3 px-4 text-right text-xs font-medium text-muted-foreground">Tồn kho</th>
                    <th className="py-3 px-4 text-center text-xs font-medium text-muted-foreground">Trạng thái</th>
                    <th className="py-3 px-4 text-right text-xs font-medium text-muted-foreground"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => {
                    const cat = getCategoryById(p.categoryId);
                    return (
                      <tr key={p.id} className="border-b border-border/40 last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="py-3 px-4">
                          <Link to={`/dashboard/products/${p.id}`} className="flex items-center gap-3 group/link">
                            <div className="h-10 w-10 rounded-lg overflow-hidden bg-muted shrink-0">
                              {p.images.length > 0 ? (
                                <img src={p.images[0]} alt="" className="w-full h-full object-cover" loading="lazy" />
                              ) : (
                                <div className={`h-full w-full bg-gradient-to-br ${categoryGradients[p.categoryId]} flex items-center justify-center`}>
                                  <span className="text-lg">{categoryIcons[p.categoryId]}</span>
                                </div>
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-foreground truncate group-hover/link:text-primary transition-colors">{p.name}</p>
                              <p className="text-xs text-muted-foreground font-mono">{p.manufacturerCode}</p>
                            </div>
                          </Link>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${cat?.color}`}>{cat?.name}</span>
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-muted-foreground">{p.sku}</td>
                        <td className="py-3 px-4 text-right font-semibold text-foreground">{formatVND(p.price)}</td>
                        <td className="py-3 px-4 text-right">{p.stock} {p.unit}</td>
                        <td className="py-3 px-4 text-center">{getStockBadge(p)}</td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Link to={`/dashboard/products/${p.id}`}>
                              <Button variant="ghost" size="icon" className="h-7 w-7"><Eye className="h-3.5 w-3.5" /></Button>
                            </Link>
                            {isAdmin && (
                              <>
                                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleEdit(p)}>
                                  <Edit2 className="h-3.5 w-3.5" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => handleDeleteProduct(p.id)}>
                                  <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Package className="h-12 w-12 text-muted-foreground/40 mb-4" />
          <p className="text-lg font-medium text-muted-foreground">Không tìm thấy sản phẩm</p>
          <p className="text-sm text-muted-foreground/60 mt-1">Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm</p>
        </div>
      )}

      {/* Product Form Dialog */}
      <ProductFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        product={editingProduct}
        onSave={handleSaveProduct}
      />
    </div>
  );
}
