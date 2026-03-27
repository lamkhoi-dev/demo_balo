import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Star, ShoppingCart, Filter, ChevronDown, Package, ArrowRight, Eye } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { products, formatVND } from "@/data/products";
import { categories } from "@/data/categories";

const categoryLabels: Record<string, string> = {
  "cat-luggage": "Vali & Túi xách",
  "cat-cleaning": "Dụng cụ vệ sinh",
  "cat-chemical": "Hóa chất tẩy rửa",
};

const categoryColors: Record<string, string> = {
  "cat-luggage": "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400",
  "cat-cleaning": "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400",
  "cat-chemical": "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/20 dark:text-amber-400",
};

const heroImages = [
  "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1622127922040-13cab637ee78?w=400&h=300&fit=crop",
];

export default function UserCatalog() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"popular" | "price-asc" | "price-desc" | "newest">("popular");

  const filtered = products
    .filter((p) => {
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
      const matchCategory = !selectedCategory || p.categoryId === selectedCategory;
      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return b.rating - a.rating;
    });

  const categoryCounts = categories.reduce((acc, cat) => {
    acc[cat.id] = products.filter((p) => p.categoryId === cat.id).length;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen bg-background animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-transparent to-blue-50 dark:from-emerald-950/20 dark:to-blue-950/20" />
        <div className="container mx-auto px-4 py-12 md:py-16 relative">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Badge variant="secondary" className="mb-4 gap-1.5">
                <Package className="h-3.5 w-3.5" /> Nhà phân phối uy tín từ 2015
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-tight">
                Khám phá sản phẩm
                <span className="text-emerald-600 dark:text-emerald-400"> chất lượng cao</span>
              </h1>
              <p className="mt-3 text-muted-foreground leading-relaxed max-w-lg">
                Vali cao cấp, dụng cụ vệ sinh chuyên nghiệp, và hóa chất tẩy rửa công nghiệp — giá sỉ cạnh tranh, giao hàng toàn quốc.
              </p>
              <div className="flex gap-3 mt-6">
                <a href="#catalog">
                  <Button size="lg" className="gap-2">
                    Xem sản phẩm <ArrowRight className="h-4 w-4" />
                  </Button>
                </a>
                <a href="#categories">
                  <Button variant="outline" size="lg" className="gap-2">
                    Danh mục <Filter className="h-4 w-4" />
                  </Button>
                </a>
              </div>
            </div>
            <div className="hidden md:grid grid-cols-3 gap-3">
              {heroImages.map((img, i) => (
                <div key={i} className={`rounded-2xl overflow-hidden shadow-lg ${i === 1 ? "mt-6" : ""}`}>
                  <img src={img} alt="" className="w-full h-40 object-cover hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Cards */}
      <section id="categories" className="container mx-auto px-4 -mt-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <button key={cat.id} onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
              className={`group rounded-xl border p-5 text-left transition-all hover:shadow-md ${selectedCategory === cat.id ? "ring-2 ring-emerald-500 bg-emerald-50/80 dark:bg-emerald-900/20 border-emerald-300" : "bg-background border-border/60 hover:border-border"}`}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-foreground">{categoryLabels[cat.id]}</h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{categoryCounts[cat.id]} sản phẩm</p>
                </div>
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${categoryColors[cat.id]} transition-colors`}>
                  <Package className="h-5 w-5" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Catalog */}
      <section id="catalog" className="container mx-auto px-4 py-10">
        {/* Search + Sort */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Tìm kiếm sản phẩm..." className="pl-10" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="flex gap-2">
            {selectedCategory && (
              <Button variant="ghost" size="sm" onClick={() => setSelectedCategory(null)} className="text-xs">
                ✕ Bỏ lọc
              </Button>
            )}
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="rounded-lg border border-border/60 bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500">
              <option value="popular">Phổ biến nhất</option>
              <option value="price-asc">Giá thấp → cao</option>
              <option value="price-desc">Giá cao → thấp</option>
              <option value="newest">Mới nhất</option>
            </select>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-4">
          Hiển thị <span className="font-semibold text-foreground">{filtered.length}</span> sản phẩm
          {selectedCategory && <> trong <span className="font-semibold text-foreground">{categoryLabels[selectedCategory]}</span></>}
        </p>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((product, idx) => (
            <Link key={product.id} to={`/shop/product/${product.id}`} className="group block">
              <Card className="border-border/60 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full">
                <div className="relative aspect-square bg-muted/30 overflow-hidden">
                  {product.images.length > 0 ? (
                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  ) : (
                    <div className="flex items-center justify-center h-full"><Package className="h-16 w-16 text-muted-foreground/30" /></div>
                  )}
                  {/* Stock badge */}
                  <div className="absolute top-3 right-3">
                    {product.stock === 0 ? (
                      <Badge variant="destructive" className="text-[11px]">Hết hàng</Badge>
                    ) : product.stock <= product.minStock ? (
                      <Badge className="bg-amber-500 text-white text-[11px]">Sắp hết</Badge>
                    ) : (
                      <Badge className="bg-emerald-500 text-white text-[11px]">Còn hàng</Badge>
                    )}
                  </div>
                  {/* Quick view overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 text-sm font-medium text-foreground shadow-lg">
                        <Eye className="h-4 w-4" /> Xem chi tiết
                      </div>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium border ${categoryColors[product.categoryId]}`}>
                      {categoryLabels[product.categoryId]}
                    </span>
                    <span className="text-[10px] text-muted-foreground font-mono">{product.sku}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground group-hover:text-emerald-600 transition-colors line-clamp-2 leading-snug mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1 mb-3">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`h-3 w-3 ${i < Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "fill-muted text-muted"}`} />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">{product.rating}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-bold text-emerald-600">{formatVND(product.price)}</p>
                    <span className="text-xs text-muted-foreground">/{product.unit}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <Package className="h-16 w-16 text-muted-foreground/30 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-foreground">Không tìm thấy sản phẩm</h3>
            <p className="text-sm text-muted-foreground mt-1">Thử thay đổi từ khóa hoặc bỏ bộ lọc</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-emerald-600 dark:bg-emerald-800">
        <div className="container mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Cần báo giá sỉ?</h2>
          <p className="text-emerald-100 mt-2 max-w-lg mx-auto">
            Liên hệ đội ngũ bán hàng để nhận ưu đãi giá sỉ cho đơn hàng lớn.
          </p>
          <div className="flex items-center justify-center gap-3 mt-6">
            <Button size="lg" variant="secondary" className="gap-2">
              <ShoppingCart className="h-4 w-4" /> Liên hệ ngay
            </Button>
          </div>
        </div>
      </section>

    </div>
  );
}
