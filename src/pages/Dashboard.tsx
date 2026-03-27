import {
  DollarSign, Package, Users, AlertTriangle, ArrowUpRight,
  ArrowDownRight, TrendingUp, PackageMinus, PackagePlus,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";
import { Link } from "react-router-dom";
import { formatVND } from "@/data/products";
import { products } from "@/data/products";
import { orders } from "@/data/orders";
import { stockMovements } from "@/data/stock-movements";

const chartData = [
  { month: "T10", revenue: 42000000 },
  { month: "T11", revenue: 53000000 },
  { month: "T12", revenue: 61000000 },
  { month: "T1", revenue: 47000000 },
  { month: "T2", revenue: 58000000 },
  { month: "T3", revenue: 72000000 },
];

const lowStockItems = products.filter((p) => p.stock <= p.minStock && p.stock > 0).slice(0, 5);
const outOfStockItems = products.filter((p) => p.stock === 0);
const recentMovements = stockMovements.slice(0, 5);

const totalRevenue = orders.filter(o => o.status !== "cancelled").reduce((s, o) => s + o.total, 0);
const totalProducts = products.length;
const lowStockCount = products.filter(p => p.stock <= p.minStock).length;

const categoryLabels: Record<string, string> = {
  "cat-luggage": "Vali & Túi xách",
  "cat-cleaning": "Dụng cụ vệ sinh",
  "cat-chemical": "Hóa chất",
};

const categoryColors: Record<string, string> = {
  "cat-luggage": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "cat-cleaning": "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  "cat-chemical": "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
};

const metrics = [
  { title: "Tổng doanh thu", value: formatVND(totalRevenue), change: "+12.5%", up: true, icon: DollarSign, iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" },
  { title: "Sản phẩm trong kho", value: totalProducts.toString(), change: "+3", up: true, icon: Package, iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" },
  { title: "Nhân viên bán hàng", value: "6", change: "+1", up: true, icon: Users, iconBg: "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400" },
  { title: "Cảnh báo tồn kho", value: lowStockCount.toString(), change: `+${lowStockCount}`, up: false, icon: AlertTriangle, iconBg: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Xin chào, Quản trị viên 👋</h1>
        <p className="text-sm text-muted-foreground mt-1">Tổng quan hoạt động phân phối hôm nay.</p>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <Card key={m.title} className="border-border/60 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${m.iconBg}`}>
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

      {/* Chart + Activity */}
      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-3 border-border/60 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Xu hướng doanh thu</CardTitle>
              <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
                <TrendingUp className="h-3.5 w-3.5" /> +18% quý này
              </span>
            </div>
            <p className="text-xs text-muted-foreground">6 tháng gần nhất</p>
          </CardHeader>
          <CardContent className="pt-2">
            <div className="h-[260px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} barSize={32}>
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

        {/* Activity Feed */}
        <Card className="lg:col-span-2 border-border/60 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Hoạt động gần đây</CardTitle>
            <p className="text-xs text-muted-foreground">Nhập/xuất kho hôm nay</p>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentMovements.map((a) => (
              <div key={a.id} className="flex items-start gap-3">
                <div className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${a.type === "import" ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400" : "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"}`}>
                  {a.type === "import" ? <PackagePlus className="h-4 w-4" /> : <PackageMinus className="h-4 w-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{a.productName}</p>
                  <p className="text-xs text-muted-foreground">
                    {a.type === "import" ? "Nhập" : "Xuất"} {a.quantity} · {a.createdAt.split(" ")[0]}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Low Stock */}
      <Card className="border-border/60 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base font-semibold">Sản phẩm sắp hết hàng</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">Cần nhập thêm sớm</p>
            </div>
            <span className="flex items-center gap-1.5 rounded-full bg-amber-100 dark:bg-amber-900/30 px-3 py-1 text-xs font-medium text-amber-700 dark:text-amber-400">
              <AlertTriangle className="h-3 w-3" /> {lowStockItems.length} sản phẩm
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/60">
                  <th className="pb-2.5 text-left text-xs font-medium text-muted-foreground">Sản phẩm</th>
                  <th className="pb-2.5 text-left text-xs font-medium text-muted-foreground">Danh mục</th>
                  <th className="pb-2.5 text-right text-xs font-medium text-muted-foreground">Hiện tại</th>
                  <th className="pb-2.5 text-right text-xs font-medium text-muted-foreground">Tối thiểu</th>
                  <th className="pb-2.5 text-right text-xs font-medium text-muted-foreground">Trạng thái</th>
                </tr>
              </thead>
              <tbody>
                {lowStockItems.map((item) => (
                  <tr key={item.id} className="border-b border-border/40 last:border-0">
                    <td className="py-3">
                      <Link to={`/dashboard/products/${item.id}`} className="font-medium text-foreground hover:text-primary transition-colors">
                        {item.name}
                      </Link>
                    </td>
                    <td className="py-3">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ${categoryColors[item.categoryId] || ""}`}>
                        {categoryLabels[item.categoryId] || item.categoryId}
                      </span>
                    </td>
                    <td className="py-3 text-right font-semibold text-red-600">{item.stock}</td>
                    <td className="py-3 text-right text-muted-foreground">{item.minStock}</td>
                    <td className="py-3 text-right">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-red-600">
                        <AlertTriangle className="h-3 w-3" /> Cần nhập thêm
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
