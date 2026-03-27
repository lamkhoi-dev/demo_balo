import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Package, Clock, CreditCard, Star, ChevronRight, Truck } from "lucide-react";
import { useRole } from "@/contexts/RoleContext";

const myOrders = [
  { id: "ORD-2041", date: "2026-03-27", items: 3, total: 245.50, status: "processing" },
  { id: "ORD-2038", date: "2026-03-25", items: 5, total: 412.00, status: "shipped" },
  { id: "ORD-2035", date: "2026-03-22", items: 2, total: 89.99, status: "delivered" },
  { id: "ORD-2030", date: "2026-03-18", items: 8, total: 680.75, status: "delivered" },
  { id: "ORD-2025", date: "2026-03-14", items: 1, total: 62.00, status: "delivered" },
];

const featuredProducts = [
  { name: "Premium Travel Suitcase XL", price: 89.99, category: "Luggage", rating: 4.8 },
  { name: "Industrial Floor Mop", price: 18.75, category: "Cleaning", rating: 4.6 },
  { name: "Floor Cleaner 5L", price: 15.99, category: "Chemical", rating: 4.7 },
  { name: "Laptop Backpack Pro", price: 45.50, category: "Luggage", rating: 4.9 },
];

const statusColors: Record<string, string> = {
  processing: "bg-warning/10 text-warning",
  shipped: "bg-primary/10 text-primary",
  delivered: "bg-success/10 text-success",
};

export default function UserDashboard() {
  const { userName } = useRole();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Welcome, {userName.split(" ")[0]}</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your orders and browse our catalog.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Orders", value: "12", icon: ShoppingCart, color: "bg-primary/10 text-primary" },
          { title: "In Transit", value: "1", icon: Truck, color: "bg-warning/10 text-warning" },
          { title: "Total Spent", value: "$2,490", icon: CreditCard, color: "bg-success/10 text-success" },
          { title: "Rewards Points", value: "1,245", icon: Star, color: "bg-warning/10 text-warning" },
        ].map(m => (
          <Card key={m.title} className="border-border/60 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${m.color}`}><m.icon className="h-5 w-5" /></div>
                <div><p className="text-xl font-bold text-foreground">{m.value}</p><p className="text-xs text-muted-foreground">{m.title}</p></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-4">
        {/* Recent Orders */}
        <Card className="lg:col-span-3 border-border/60 shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Recent Orders</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs gap-1">View All <ChevronRight className="h-3 w-3" /></Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-border/60">
                  {["Order", "Date", "Items", "Total", "Status"].map(h => (
                    <th key={h} className="pb-3 text-left text-xs font-medium text-muted-foreground">{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {myOrders.map(o => (
                    <tr key={o.id} className="border-b border-border/40 last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="py-3 font-mono text-xs font-medium text-primary">{o.id}</td>
                      <td className="py-3 text-muted-foreground">{o.date}</td>
                      <td className="py-3 text-foreground">{o.items}</td>
                      <td className="py-3 font-semibold text-foreground">${o.total.toFixed(2)}</td>
                      <td className="py-3">
                        <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ${statusColors[o.status]}`}>{o.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Featured Products */}
        <Card className="lg:col-span-2 border-border/60 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Featured Products</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {featuredProducts.map(p => (
              <div key={p.name} className="flex items-center gap-3 p-3 rounded-lg border border-border/40 hover:bg-muted/30 transition-colors">
                <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                  <Package className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.category} · ⭐ {p.rating}</p>
                </div>
                <p className="text-sm font-semibold text-foreground shrink-0">${p.price}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
