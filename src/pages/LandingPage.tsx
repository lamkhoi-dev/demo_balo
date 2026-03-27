import { Link } from "react-router-dom";
import {
  Package, Sparkles, Truck, ShieldCheck, Star, ArrowRight,
  CheckCircle2, Phone, Mail, MapPin, ChevronRight, Droplets, Luggage, SprayCan,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const categories = [
  {
    icon: Luggage,
    title: "Vali & Túi xách",
    desc: "Vali du lịch cao cấp, balo laptop, túi thể thao và phụ kiện hành lý cho mọi chuyến đi.",
    items: ["Vali kéo du lịch XL", "Balo laptop ProBusiness", "Vali cabin 20\"", "Túi du lịch Duffle"],
    color: "bg-blue-100/80 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    img: "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=500&h=300&fit=crop",
  },
  {
    icon: SprayCan,
    title: "Dụng cụ vệ sinh",
    desc: "Cây lau sàn công nghiệp, khăn microfiber, dụng cụ lau kính chuyên nghiệp cho mọi bề mặt.",
    items: ["Cây lau sàn công nghiệp", "Spin Mop 360°", "Bộ khăn Microfiber", "Cây gạt kính Pro"],
    color: "bg-emerald-100/80 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
    img: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?w=500&h=300&fit=crop",
  },
  {
    icon: Droplets,
    title: "Hóa chất tẩy rửa",
    desc: "Nước lau sàn, chất khử trùng, nước rửa tay — giải pháp vệ sinh toàn diện cho doanh nghiệp.",
    items: ["Nước lau sàn 5L", "Dung dịch khử trùng", "Nước rửa tay diệt khuẩn", "Gel tẩy bồn cầu"],
    color: "bg-amber-100/80 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
    img: "https://images.unsplash.com/photo-1622127922040-13cab637ee78?w=500&h=300&fit=crop",
  },
];

const features = [
  { icon: Truck, title: "Giao hàng nhanh", desc: "Giao ngày hôm sau cho đơn đặt trước 14h." },
  { icon: ShieldCheck, title: "Cam kết chất lượng", desc: "Sản phẩm đạt tiêu chuẩn chất lượng quốc tế." },
  { icon: Sparkles, title: "Giá sỉ tốt nhất", desc: "Giá sỉ cạnh tranh, giảm thêm theo số lượng." },
  { icon: Package, title: "Đơn hàng lớn", desc: "Hỗ trợ riêng cho đơn hàng quy mô lớn." },
];

const testimonials = [
  { name: "Lê Minh Tuấn", role: "Quản lý khách sạn", text: "DistroHub là nhà cung cấp đáng tin cậy cho sản phẩm vệ sinh. Giao hàng nhanh, chất lượng ổn định.", rating: 5 },
  { name: "Phạm Thị Lan", role: "Chủ cửa hàng bán lẻ", text: "Bộ sưu tập vali chất lượng cao với giá cạnh tranh. Khách hàng rất hài lòng.", rating: 5 },
  { name: "Nguyễn Hoàng", role: "Giám đốc dịch vụ vệ sinh", text: "Đặt hóa chất tẩy rửa số lượng lớn chưa bao giờ dễ dàng hơn. Giá cả không thể tốt hơn.", rating: 5 },
];

const stats = [
  { value: "2,800+", label: "Sản phẩm" },
  { value: "500+", label: "Khách hàng" },
  { value: "24/7", label: "Hỗ trợ" },
  { value: "99.5%", label: "Tỉ lệ giao hàng" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <nav className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600">
              <Package className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">DistroHub</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#products" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Sản phẩm</a>
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Tại sao chọn chúng tôi</a>
            <a href="#testimonials" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Đánh giá</a>
            <a href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Liên hệ</a>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/dashboard">
              <Button variant="ghost" size="sm">Bảng điều khiển</Button>
            </Link>
            <Link to="/dashboard">
              <Button size="sm" className="gap-1.5">
                Bắt đầu <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 via-transparent to-blue-50/80 dark:from-emerald-950/20 dark:to-blue-950/20" />
        <div className="container mx-auto px-4 py-20 md:py-32 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 px-4 py-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400 mb-6">
              <Sparkles className="h-4 w-4" /> Nhà phân phối uy tín từ 2015
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-tight">
              Đối tác
              <span className="text-emerald-600 dark:text-emerald-400"> phân phối</span> tin cậy
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Vali cao cấp, dụng cụ vệ sinh chuyên nghiệp, và hóa chất tẩy rửa công nghiệp — tất cả trong một, giá sỉ cạnh tranh.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
              <Link to="/dashboard">
                <Button size="lg" className="gap-2 text-base px-8">
                  Xem sản phẩm <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#contact">
                <Button variant="outline" size="lg" className="gap-2 text-base px-8">
                  Liên hệ bán hàng <Phone className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border/60 bg-muted/30">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-foreground">{s.value}</p>
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section id="products" className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Danh mục sản phẩm</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Ba danh mục chính phục vụ đa ngành từ khách sạn đến bán lẻ.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <Card key={cat.title} className="border-border/60 shadow-sm hover:shadow-lg transition-shadow group overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <img src={cat.img} alt={cat.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <CardContent className="p-6">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${cat.color} mb-4`}>
                    <cat.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{cat.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{cat.desc}</p>
                  <ul className="space-y-2">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link to="/dashboard/products" className="inline-flex items-center gap-1 text-sm font-medium text-emerald-600 mt-5 group-hover:gap-2 transition-all">
                    Xem sản phẩm <ChevronRight className="h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Tại sao chọn DistroHub?</h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Chúng tôi mang lại giá trị ở mọi bước trong chuỗi cung ứng.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <Card key={f.title} className="border-border/60 shadow-sm text-center">
                <CardContent className="p-8">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400 mb-4">
                    <f.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-1.5">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Khách hàng nói gì</h2>
            <p className="text-muted-foreground mt-3">Được tin tưởng bởi hàng trăm doanh nghiệp trong khu vực.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card key={t.name} className="border-border/60 shadow-sm">
                <CardContent className="p-8">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-foreground leading-relaxed mb-5">"{t.text}"</p>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-emerald-600 dark:bg-emerald-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Sẵn sàng bắt đầu?</h2>
          <p className="text-emerald-100 mt-3 max-w-lg mx-auto">
            Tham gia hơn 500 doanh nghiệp đang sử dụng DistroHub cho nhu cầu phân phối.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link to="/dashboard">
              <Button size="lg" variant="secondary" className="gap-2 text-base px-8">
                Truy cập hệ thống <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="#contact">
              <Button size="lg" variant="outline" className="gap-2 text-base px-8 border-white/30 text-white hover:bg-white/10">
                Liên hệ bán hàng
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-3">Liên hệ</h2>
            <p className="text-muted-foreground mb-10">Liên hệ để được tư vấn giá sỉ, đối tác, hoặc đặt hàng số lượng lớn.</p>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-muted/50">
                <Phone className="h-6 w-6 text-emerald-600" />
                <div>
                  <p className="text-sm font-medium text-foreground">Điện thoại</p>
                  <p className="text-sm text-muted-foreground">+84 28 1234 5678</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-muted/50">
                <Mail className="h-6 w-6 text-emerald-600" />
                <div>
                  <p className="text-sm font-medium text-foreground">Email</p>
                  <p className="text-sm text-muted-foreground">sales@distrohub.com</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-muted/50">
                <MapPin className="h-6 w-6 text-emerald-600" />
                <div>
                  <p className="text-sm font-medium text-foreground">Địa chỉ</p>
                  <p className="text-sm text-muted-foreground">TP. Hồ Chí Minh</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-600">
                <Package className="h-4 w-4 text-white" />
              </div>
              <span className="font-semibold text-foreground">DistroHub</span>
            </div>
            <p className="text-xs text-muted-foreground">© 2026 DistroHub. Mọi quyền được bảo lưu.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
