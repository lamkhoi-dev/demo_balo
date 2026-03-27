import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft, Star, ShoppingCart, ShieldCheck, Truck, RefreshCcw, 
  Minus, Plus, Heart, Share2, Package, Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getProductById, formatVND } from "@/data/products";
import { getCategoryById } from "@/data/categories";

export default function ShopProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"desc" | "specs">("desc");

  const product = getProductById(id || "");

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in">
        <Package className="h-16 w-16 text-muted-foreground/30 mb-4" />
        <h2 className="text-xl font-semibold text-foreground mb-2">Không tìm thấy sản phẩm</h2>
        <p className="text-muted-foreground mb-6">Sản phẩm này có thể đã hết hàng hoặc không tồn tại.</p>
        <Link to="/shop">
          <Button variant="outline" className="gap-2"><ArrowLeft className="h-4 w-4" /> Quay lại cửa hàng</Button>
        </Link>
      </div>
    );
  }

  const category = getCategoryById(product.categoryId);
  const isOutOfStock = product.stock === 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link to="/shop" className="hover:text-emerald-600 transition-colors">Trang chủ</Link>
        <span>/</span>
        {category && (
          <>
            <span className="hover:text-emerald-600 transition-colors cursor-pointer">{category.name}</span>
            <span>/</span>
          </>
        )}
        <span className="text-foreground font-medium truncate max-w-[200px] sm:max-w-none">{product.name}</span>
      </nav>

      <div className="bg-card rounded-2xl border border-border/60 overflow-hidden shadow-sm">
        <div className="grid md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-border/60">
          
          {/* Product Image Gallery */}
          <div className="p-6 md:p-8 flex flex-col items-center justify-center bg-muted/10">
            <div className="w-full max-w-md aspect-square rounded-xl overflow-hidden bg-white mb-4 relative">
              {product.images?.[0] ? (
                <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-muted/30">
                  <Package className="h-20 w-20 text-muted-foreground/30" />
                </div>
              )}
              {isOutOfStock && (
                <div className="absolute top-4 left-4">
                  <Badge variant="destructive" className="px-3 py-1 shadow-sm">Hết hàng</Badge>
                </div>
              )}
            </div>
            
            {/* Thumbnails if available */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-3 w-full max-w-md overflow-x-auto pb-2">
                {product.images.map((img, i) => (
                  <button key={i} className={`shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${i === 0 ? "border-emerald-500" : "border-transparent hover:border-emerald-500/50"}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info & Actions */}
          <div className="p-6 md:p-8 flex flex-col">
            <div className="mb-6 flex-1">
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 hover:bg-emerald-50 border-emerald-200">
                  {category?.name || "Sản phẩm"}
                </Badge>
                <span className="text-xs text-muted-foreground font-mono bg-muted px-2 py-0.5 rounded">SKU: {product.sku}</span>
              </div>
              
              <h1 className="text-2xl md:text-3xl font-bold text-foreground mb-4 leading-tight">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"}`} />
                    ))}
                  </div>
                  <span className="text-sm font-medium ml-1">{product.rating}</span>
                </div>
                <div className="w-1 h-1 rounded-full bg-border" />
                <span className="text-sm text-emerald-600 font-medium">{product.stock > 0 ? `Còn ${product.stock} sản phẩm` : "Hết hàng"}</span>
              </div>

              <div className="mb-6">
                <p className="text-3xl font-bold text-emerald-600">
                  {formatVND(product.price)}
                  <span className="text-base text-muted-foreground font-normal tracking-normal ml-1">/{product.unit}</span>
                </p>
                {product.price > 1000000 && (
                  <p className="text-sm text-muted-foreground mt-2 flex items-center gap-1.5">
                    <Truck className="h-4 w-4 text-emerald-500" /> Miễn phí giao hàng toàn quốc
                  </p>
                )}
              </div>

              <Separator className="my-6" />

              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Action Area */}
              <div className="space-y-4 mt-auto">
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-border/80 rounded-lg bg-background">
                    <button 
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="p-2.5 text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors rounded-l-lg"
                      disabled={isOutOfStock}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <div className="w-12 text-center font-medium text-sm">
                      {quantity}
                    </div>
                    <button 
                      onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                      className="p-2.5 text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors rounded-r-lg"
                      disabled={isOutOfStock}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Tổng: <span className="font-semibold text-foreground">{formatVND(product.price * quantity)}</span>
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button 
                    size="lg" 
                    className="flex-1 gap-2 bg-emerald-600 hover:bg-emerald-700 text-white"
                    disabled={isOutOfStock}
                  >
                    <ShoppingCart className="h-5 w-5" />
                    Thêm vào giỏ hàng
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="flex-none px-4"
                  >
                    <Heart className="h-5 w-5 text-muted-foreground" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="mt-6 pt-6 border-t border-border/60 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">Hàng chính hãng</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Cam kết 100%</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <RefreshCcw className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">Đổi trả 7 ngày</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">Miễn phí đổi kích cỡ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="bg-card rounded-2xl border border-border/60 overflow-hidden shadow-sm">
        <div className="flex border-b border-border/60 bg-muted/20">
          <button 
            onClick={() => setActiveTab("desc")}
            className={`flex-1 py-4 text-sm font-medium text-center border-b-2 transition-colors ${activeTab === "desc" ? "border-emerald-600 text-emerald-600 bg-background" : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/40"}`}
          >
            Mô tả chi tiết
          </button>
          <button 
            onClick={() => setActiveTab("specs")}
            className={`flex-1 py-4 text-sm font-medium text-center border-b-2 transition-colors ${activeTab === "specs" ? "border-emerald-600 text-emerald-600 bg-background" : "border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/40"}`}
          >
            Thông số kỹ thuật
          </button>
        </div>
        
        <div className="p-6 md:p-8">
          {activeTab === "desc" && (
            <div className="prose prose-sm md:prose-base prose-emerald dark:prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              <h3 className="text-lg font-semibold mt-6 mb-3">Đặc điểm nổi bật</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2"><Check className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" /> Thiết kế sang trọng, hiện đại phù hợp với nhiều phong cách.</li>
                <li className="flex items-start gap-2"><Check className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" /> Chất liệu cao cấp, độ bền cao, bảo hành dài hạn.</li>
                <li className="flex items-start gap-2"><Check className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" /> Tối ưu hóa tính năng sử dụng, mang lại trải nghiệm tốt nhất cho người dùng.</li>
                <li className="flex items-start gap-2"><Check className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" /> Sản phẩm đạt chuẩn chất lượng quốc tế ISO 9001.</li>
              </ul>
            </div>
          )}
          
          {activeTab === "specs" && (
            <div className="max-w-3xl">
              <table className="w-full text-sm text-left">
                <tbody className="divide-y divide-border/60">
                  <tr className="bg-muted/20">
                    <td className="py-3 px-4 font-medium text-muted-foreground w-1/3">Thương hiệu</td>
                    <td className="py-3 px-4 text-foreground font-medium">{product.name.split(" ")[0]}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-muted-foreground">Mã sản phẩm (SKU)</td>
                    <td className="py-3 px-4 text-foreground">{product.sku}</td>
                  </tr>
                  <tr className="bg-muted/20">
                    <td className="py-3 px-4 font-medium text-muted-foreground">Trọng lượng / Thể tích</td>
                    <td className="py-3 px-4 text-foreground">Theo tiêu chuẩn NSX</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium text-muted-foreground">Quy cách đóng gói</td>
                    <td className="py-3 px-4 text-foreground">{product.unit}</td>
                  </tr>
                  <tr className="bg-muted/20">
                    <td className="py-3 px-4 font-medium text-muted-foreground">Bảo hành</td>
                    <td className="py-3 px-4 text-foreground">12 tháng chính hãng</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
