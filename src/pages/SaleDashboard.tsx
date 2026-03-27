import {
  DollarSign, ShoppingCart, TrendingUp, Target, Package,
  ArrowUpRight, ArrowDownRight, ExternalLink, Star,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { Link } from "react-router-dom";
import { useRole } from "@/contexts/RoleContext";
import { orders, statusLabels, statusColors } from "@/data/orders";
import { formatVND } from "@/data/products";

const monthlyData = [
  { month: "T10", revenue: 32000000 },
  { month: "T11", revenue: 45000000 },
  { month: "T12", revenue: 51000000 },
  { month: "T1", revenue: 38000000 },
  { month: "T2", revenue: 48000000 },
  { month: "T3", revenue: 62000000 },
];

export default function SaleDashboard() {
  const { userName } = useRole();

  const myOrders = orders.filter((o) => o.salesName === "Nguyễn Văn An").slice(0, 5);
  const totalRevenue = myOrders.reduce((sum, o) => sum + o.total, 0);

  const metrics = [
    { title: "Doanh thu tháng", value: formatVND(102550000), change: "+18.5%", up: true, icon: DollarSign, color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" },
    { title: "Đơn hàng", value: "42", change: "+8", up: true, icon: ShoppingCart, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" },
    { title: "Mục tiêu đạt", value: "102%", change: "+12%", up: true, icon: Target, color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" },
    { title: "Hoa hồng", value: formatVND(5127500), change: "+15%", up: true, icon: TrendingUp, color: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Xin chào, {userName.split(" ").pop()} 👋
        </h1>
        <p className="text-sm text-muted-foreground mt-1">Tổng quan hiệu suất bán hàng của bạn.</p>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <Card key={m.title} className="border-border/60 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${m.color}`}>
                  <m.icon className="h-5 w-5" />
                </div>
                <span className={`flex items-center gap-0.5 text-xs font-medium ${m.up ? "text-emerald-600" : "text-red-500"}`}>
                  {m.up ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
                  {m.change}
                </span>
              </div>
              <div className="mt-3">
                <p className="text-2xl font-bold tracking-tight text-foreground">{m.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{m.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        {/* Chart */}
        <Card className="lg:col-span-3 border-border/60 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Doanh thu theo tháng</CardTitle>
              <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                <TrendingUp className="h-3.5 w-3.5" /> +22% quý này
              </span>
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} barSize={32}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(220 13% 91%)" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(220 10% 46%)" }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(220 10% 46%)" }} tickFormatter={(v) => `${v / 1000000}tr`} />
                  <Tooltip formatter={(value: number) => [formatVND(value), "Doanh thu"]} contentStyle={{ borderRadius: "0.5rem", border: "1px solid hsl(220 13% 91%)", fontSize: "13px" }} />
                  <Bar dataKey="revenue" fill="hsl(160 84% 28%)" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card className="lg:col-span-2 border-border/60 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Đơn hàng gần đây</CardTitle>
              <Link to="/dashboard/sale-orders">
                <Button variant="ghost" size="sm" className="text-xs gap-1">Tất cả <ExternalLink className="h-3 w-3" /></Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {myOrders.map((o) => (
              <div key={o.id} className="flex items-center justify-between p-3 rounded-lg border border-border/40 hover:bg-muted/30 transition-colors">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{o.customerName}</p>
                  <p className="text-xs text-muted-foreground">{o.code} · {o.items.length} sản phẩm</p>
                </div>
                <div className="text-right shrink-0 ml-3">
                  <p className="text-sm font-semibold text-foreground">{formatVND(o.total)}</p>
                  <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium ${statusColors[o.status]}`}>
                    {statusLabels[o.status]}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Link to="/dashboard/products">
          <Card className="border-border/60 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Package className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Xem sản phẩm</p>
                <p className="text-xs text-muted-foreground">Duyệt danh mục hàng hóa</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link to="/dashboard/sale-orders">
          <Card className="border-border/60 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <ShoppingCart className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Đơn hàng của tôi</p>
                <p className="text-xs text-muted-foreground">Quản lý & tạo đơn mới</p>
              </div>
            </CardContent>
          </Card>
        </Link>
        <Link to="/dashboard/reports">
          <Card className="border-border/60 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer group">
            <CardContent className="p-5 flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Star className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">Hiệu suất</p>
                <p className="text-xs text-muted-foreground">Xem báo cáo cá nhân</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>
    </div>
  );
}
