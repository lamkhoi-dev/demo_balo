import { useState } from "react";
import {
  Plus, Search, Eye, ShoppingCart, Filter,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { orders as allOrders, statusLabels, statusColors } from "@/data/orders";
import { formatVND } from "@/data/products";
import { Link } from "react-router-dom";
import { useRole } from "@/contexts/RoleContext";

export default function SaleOrdersPage() {
  const { role } = useRole();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [detailOrder, setDetailOrder] = useState<typeof allOrders[0] | null>(null);

  const myOrders = role === "admin"
    ? allOrders
    : allOrders.filter((o) => o.salesName === "Nguyễn Văn An");

  const filtered = myOrders.filter((o) => {
    const matchSearch =
      o.customerName.toLowerCase().includes(search.toLowerCase()) ||
      o.code.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const totalRevenue = filtered.reduce((s, o) => s + (o.status !== "cancelled" ? o.total : 0), 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {role === "admin" ? "Tất cả đơn hàng" : "Đơn hàng của tôi"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {filtered.length} đơn · Tổng giá trị: {formatVND(totalRevenue)}
          </p>
        </div>
        {role === "sale" && (
          <Button className="gap-2 shadow-md">
            <Plus className="h-4 w-4" /> Tạo đơn mới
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
                placeholder="Tìm theo khách hàng, mã đơn..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 text-sm"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px] text-sm">
                <Filter className="h-4 w-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                {Object.entries(statusLabels).map(([k, v]) => (
                  <SelectItem key={k} value={k}>{v}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card className="border-border/60 shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/60 bg-muted/30">
                  <th className="py-3 px-4 text-left text-xs font-medium text-muted-foreground">Mã đơn</th>
                  <th className="py-3 px-4 text-left text-xs font-medium text-muted-foreground">Khách hàng</th>
                  {role === "admin" && <th className="py-3 px-4 text-left text-xs font-medium text-muted-foreground">Nhân viên</th>}
                  <th className="py-3 px-4 text-center text-xs font-medium text-muted-foreground">Sản phẩm</th>
                  <th className="py-3 px-4 text-right text-xs font-medium text-muted-foreground">Tổng tiền</th>
                  <th className="py-3 px-4 text-center text-xs font-medium text-muted-foreground">Trạng thái</th>
                  <th className="py-3 px-4 text-right text-xs font-medium text-muted-foreground">Ngày tạo</th>
                  <th className="py-3 px-4 text-center text-xs font-medium text-muted-foreground"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((o) => (
                  <tr key={o.id} className="border-b border-border/40 last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 font-mono text-xs font-semibold text-primary">{o.code}</td>
                    <td className="py-3 px-4">
                      <p className="text-sm font-medium text-foreground">{o.customerName}</p>
                      {o.note && <p className="text-xs text-muted-foreground truncate max-w-[200px]">{o.note}</p>}
                    </td>
                    {role === "admin" && <td className="py-3 px-4 text-sm text-muted-foreground">{o.salesName}</td>}
                    <td className="py-3 px-4 text-center text-sm">{o.items.length}</td>
                    <td className="py-3 px-4 text-right font-semibold text-foreground">{formatVND(o.total)}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusColors[o.status]}`}>
                        {statusLabels[o.status]}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-xs text-muted-foreground">{o.createdAt}</td>
                    <td className="py-3 px-4 text-center">
                      <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setDetailOrder(o)}>
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Order Detail Dialog */}
      <Dialog open={!!detailOrder} onOpenChange={() => setDetailOrder(null)}>
        <DialogContent className="sm:max-w-[600px]">
          {detailOrder && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  Đơn hàng {detailOrder.code}
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusColors[detailOrder.status]}`}>
                    {statusLabels[detailOrder.status]}
                  </span>
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><span className="text-muted-foreground">Khách hàng:</span><p className="font-medium">{detailOrder.customerName}</p></div>
                  <div><span className="text-muted-foreground">Nhân viên:</span><p className="font-medium">{detailOrder.salesName}</p></div>
                  <div><span className="text-muted-foreground">Ngày tạo:</span><p className="font-medium">{detailOrder.createdAt}</p></div>
                  <div><span className="text-muted-foreground">Cập nhật:</span><p className="font-medium">{detailOrder.updatedAt}</p></div>
                </div>
                {detailOrder.note && (
                  <div className="text-sm p-3 bg-muted/50 rounded-lg">
                    <span className="text-muted-foreground">Ghi chú: </span>{detailOrder.note}
                  </div>
                )}
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-muted/50 border-b">
                        <th className="py-2 px-3 text-left text-xs font-medium text-muted-foreground">Sản phẩm</th>
                        <th className="py-2 px-3 text-center text-xs font-medium text-muted-foreground">SL</th>
                        <th className="py-2 px-3 text-right text-xs font-medium text-muted-foreground">Đơn giá</th>
                        <th className="py-2 px-3 text-right text-xs font-medium text-muted-foreground">Thành tiền</th>
                      </tr>
                    </thead>
                    <tbody>
                      {detailOrder.items.map((item, i) => (
                        <tr key={i} className="border-b last:border-0">
                          <td className="py-2 px-3">
                            <p className="font-medium text-foreground">{item.productName}</p>
                            <p className="text-xs text-muted-foreground font-mono">{item.sku}</p>
                          </td>
                          <td className="py-2 px-3 text-center">{item.quantity}</td>
                          <td className="py-2 px-3 text-right text-muted-foreground">{formatVND(item.unitPrice)}</td>
                          <td className="py-2 px-3 text-right font-semibold">{formatVND(item.total)}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="bg-muted/30">
                        <td colSpan={3} className="py-2 px-3 text-right font-semibold text-sm">Tổng cộng:</td>
                        <td className="py-2 px-3 text-right font-bold text-primary text-base">{formatVND(detailOrder.total)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
