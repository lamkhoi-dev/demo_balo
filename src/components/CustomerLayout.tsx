import { Link, useLocation } from "react-router-dom";
import { Package, Search, ShoppingCart, Heart, User, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RoleSwitcher } from "@/components/RoleSwitcher";
import { useRole } from "@/contexts/RoleContext";
import { useState } from "react";

const navLinks = [
  { label: "Trang chủ", href: "/" },
  { label: "Sản phẩm", href: "/shop" },
  { label: "Giới thiệu", href: "/#features" },
  { label: "Liên hệ", href: "/#contact" },
];

export function CustomerLayout({ children }: { children: React.ReactNode }) {
  const { userName } = useRole();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <div className="bg-emerald-600 text-white text-center text-xs py-1.5 font-medium tracking-wide">
        🚚 Miễn phí vận chuyển cho đơn hàng từ 2.000.000₫ · Hotline: 0901 234 567
      </div>

      {/* Main Navbar */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600">
              <Package className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">DistroHub</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`text-sm font-medium transition-colors hover:text-emerald-600 ${
                  location.pathname === link.href ? "text-emerald-600" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Search + Actions */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Tìm sản phẩm..." className="w-56 pl-9 h-9 text-sm bg-muted/50 border-none focus-visible:ring-1 focus-visible:ring-emerald-500" />
            </div>
            <button className="relative rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
              <Heart className="h-5 w-5" />
            </button>
            <button className="relative rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-emerald-600 text-[10px] font-bold text-white flex items-center justify-center">3</span>
            </button>
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-border">
              <div className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <User className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium text-foreground">{userName.split(" ")[0]}</span>
            </div>
            <button className="md:hidden rounded-lg p-2 text-muted-foreground hover:bg-muted" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border/60 bg-background px-4 py-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  location.pathname === link.href ? "bg-emerald-50 text-emerald-600" : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="border-t border-border/60 bg-muted/30">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="h-8 w-8 rounded-lg bg-emerald-600 flex items-center justify-center">
                  <Package className="h-4 w-4 text-white" />
                </div>
                <span className="font-bold text-foreground">DistroHub</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Nhà phân phối uy tín — vali, dụng cụ vệ sinh, và hóa chất tẩy rửa.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3">Sản phẩm</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/shop" className="hover:text-foreground transition-colors">Tất cả sản phẩm</Link></li>
                <li><span className="hover:text-foreground transition-colors cursor-pointer">Vali & Túi xách</span></li>
                <li><span className="hover:text-foreground transition-colors cursor-pointer">Dụng cụ vệ sinh</span></li>
                <li><span className="hover:text-foreground transition-colors cursor-pointer">Hóa chất tẩy rửa</span></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3">Hỗ trợ</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><span className="hover:text-foreground transition-colors cursor-pointer">Hướng dẫn mua hàng</span></li>
                <li><span className="hover:text-foreground transition-colors cursor-pointer">Chính sách đổi trả</span></li>
                <li><span className="hover:text-foreground transition-colors cursor-pointer">Chính sách vận chuyển</span></li>
                <li><span className="hover:text-foreground transition-colors cursor-pointer">FAQ</span></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3">Liên hệ</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>📞 +84 28 1234 5678</li>
                <li>✉️ sales@distrohub.com</li>
                <li>📍 TP. Hồ Chí Minh, VN</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-muted-foreground">© 2026 DistroHub. Mọi quyền được bảo lưu.</p>
            <div className="flex gap-4 text-xs text-muted-foreground">
              <span className="hover:text-foreground cursor-pointer">Điều khoản</span>
              <span className="hover:text-foreground cursor-pointer">Bảo mật</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Role Switcher */}
      <RoleSwitcher />
    </div>
  );
}
