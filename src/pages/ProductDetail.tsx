import { useParams, Link, useNavigate, useLocation } from "react-router-dom";
import {
  ArrowLeft, Edit2, Trash2, Package, QrCode, Star,
  ShoppingCart, BarChart3, AlertTriangle, Check,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getProductById, formatVND } from "@/data/products";
import { getCategoryById, getSubCategoryById } from "@/data/categories";
import { useRole } from "@/contexts/RoleContext";

const categoryGradients: Record<string, string> = {
  "cat-luggage": "from-blue-500/30 via-blue-400/15 to-sky-300/5",
  "cat-cleaning": "from-emerald-500/30 via-emerald-400/15 to-teal-300/5",
  "cat-chemical": "from-amber-500/30 via-amber-400/15 to-yellow-300/5",
};

const categoryIcons: Record<string, string> = {
  "cat-luggage": "🧳",
  "cat-cleaning": "🧹",
  "cat-chemical": "🧴",
};

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { role } = useRole();
  const isShop = location.pathname.startsWith("/shop");
  const isAdmin = role === "admin";
  const isSale = role === "sale";

  const product = getProductById(id || "");
  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in">
        <Package className="h-16 w-16 text-muted-foreground/30 mb-4" />
        <h2 className="text-xl font-semibold text-foreground mb-2">Không tìm thấy sản phẩm</h2>
        <p className="text-muted-foreground mb-6">Sản phẩm này có thể đã bị xóa hoặc không tồn tại.</p>
        <Link to={isShop ? "/shop" : "/dashboard/products"}>
          <Button variant="outline" className="gap-2"><ArrowLeft className="h-4 w-4" /> Quay lại</Button>
        </Link>
      </div>
    );
  }

  const category = getCategoryById(product.categoryId);
  const subCategory = getSubCategoryById(product.subCategoryId);
  const profit = product.price - product.costPrice;
  const profitPercent = product.costPrice > 0 ? Math.round((profit / product.costPrice) * 100) : 0;
  const isLowStock = product.stock <= product.minStock;
  const isOutOfStock = product.stock === 0;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link to={isShop ? "/shop" : "/dashboard/products"} className="hover:text-foreground transition-colors">Sản phẩm</Link>
        <span>/</span>
        {category && (
          <>
            <span className="hover:text-foreground transition-colors">{category.name}</span>
            <span>/</span>
          </>
        )}
        <span className="text-foreground font-medium truncate max-w-[200px]">{product.name}</span>
      </div>

      {/* Back + Actions */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" className="gap-2" onClick={() => navigate(-1)}>
          <ArrowLeft className="h-4 w-4" /> Quay lại
        </Button>
        <div className="flex items-center gap-2">
          {isSale && (
            <Button className="gap-2">
              <ShoppingCart className="h-4 w-4" /> Tạo đơn hàng
            </Button>
          )}
          {isAdmin && (
            <>
              <Button variant="outline" className="gap-2">
                <Edit2 className="h-4 w-4" /> Sửa
              </Button>
              <Button variant="destructive" className="gap-2">
                <Trash2 className="h-4 w-4" /> Xóa
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Left: Image + Gallery */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="overflow-hidden border-border/60 shadow-sm">
            <div className="h-72 sm:h-80 bg-muted/30 overflow-hidden">
              {product.images.length > 0 ? (
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
              ) : (
                <div className={`h-full bg-gradient-to-br ${categoryGradients[product.categoryId]} flex items-center justify-center`}>
                  <span className="text-8xl opacity-50">{categoryIcons[product.categoryId] || "📦"}</span>
                </div>
              )}
            </div>
          </Card>

          {/* QR Code Demo */}
          <Card className="border-border/60 shadow-sm">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-16 w-16 rounded-xl bg-muted flex items-center justify-center shrink-0">
                <QrCode className="h-8 w-8 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">Mã vạch sản phẩm</p>
                <p className="text-xs text-muted-foreground font-mono mt-0.5">{product.barcode}</p>
                <p className="text-xs text-muted-foreground mt-0.5">Mã NSX: {product.manufacturerCode}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Info */}
        <div className="lg:col-span-3 space-y-4">
          {/* Title + Price */}
          <Card className="border-border/60 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${category?.color}`}>
                  {category?.name}
                </span>
                {subCategory && (
                  <span className="inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium bg-muted text-muted-foreground">
                    {subCategory.name}
                  </span>
                )}
                <span className="text-xs font-mono text-muted-foreground ml-auto">{product.sku}</span>
              </div>

              <h1 className="text-2xl font-bold text-foreground leading-tight">{product.name}</h1>

              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">{product.rating}/5</span>
              </div>

              <Separator className="my-4" />

              <div className="flex items-end gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Giá bán</p>
                  <p className="text-3xl font-bold text-primary">{formatVND(product.price)}</p>
                </div>
                {isAdmin && (
                  <>
                    <div>
                      <p className="text-sm text-muted-foreground">Giá nhập</p>
                      <p className="text-lg font-semibold text-foreground">{formatVND(product.costPrice)}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Lợi nhuận</p>
                      <p className="text-lg font-semibold text-success">+{profitPercent}%</p>
                    </div>
                  </>
                )}
              </div>

              <Separator className="my-4" />

              <p className="text-sm text-muted-foreground leading-relaxed">{product.description}</p>
            </CardContent>
          </Card>

          {/* Stock Status */}
          <Card className={`border-border/60 shadow-sm ${isOutOfStock ? "border-destructive/40" : isLowStock ? "border-amber-400/40" : ""}`}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center ${isOutOfStock ? "bg-destructive/10 text-destructive" : isLowStock ? "bg-amber-100 text-amber-600" : "bg-emerald-100 text-emerald-600"}`}>
                    {isOutOfStock ? <AlertTriangle className="h-6 w-6" /> : isLowStock ? <AlertTriangle className="h-6 w-6" /> : <Check className="h-6 w-6" />}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Tồn kho hiện tại</p>
                    <p className="text-2xl font-bold text-foreground">{product.stock} <span className="text-sm font-normal text-muted-foreground">{product.unit}</span></p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Mức tồn tối thiểu</p>
                  <p className="text-lg font-semibold text-foreground">{product.minStock} {product.unit}</p>
                </div>
              </div>
              {isLowStock && (
                <div className="mt-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-800/30">
                  <p className="text-sm text-amber-700 dark:text-amber-400 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    {isOutOfStock ? "Sản phẩm đã hết hàng! Cần nhập thêm ngay." : "Tồn kho thấp hơn mức tối thiểu. Cần nhập thêm hàng."}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Specs */}
          <Card className="border-border/60 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">Thông số kỹ thuật</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2">
                {Object.entries(product.specs).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between py-2 border-b border-border/40 last:border-0">
                    <span className="text-sm text-muted-foreground">{key}</span>
                    <span className="text-sm font-medium text-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
