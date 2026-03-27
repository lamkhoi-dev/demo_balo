import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PackagePlus, PackageMinus, Search, Calendar, Truck, FileText } from "lucide-react";
import { useRole } from "@/contexts/RoleContext";

const goodsReceived = [
  { id: "GR-001", date: "2026-03-27", supplier: "ABC Luggage Co.", items: 5, totalQty: 320, status: "completed" },
  { id: "GR-002", date: "2026-03-26", supplier: "CleanPro Supplies", items: 8, totalQty: 540, status: "completed" },
  { id: "GR-003", date: "2026-03-25", supplier: "ChemViet Industrial", items: 3, totalQty: 180, status: "pending" },
  { id: "GR-004", date: "2026-03-24", supplier: "ABC Luggage Co.", items: 2, totalQty: 150, status: "completed" },
  { id: "GR-005", date: "2026-03-23", supplier: "CleanPro Supplies", items: 6, totalQty: 400, status: "inspecting" },
  { id: "GR-006", date: "2026-03-22", supplier: "ChemViet Industrial", items: 4, totalQty: 260, status: "completed" },
];

const deliveryNotes = [
  { id: "DN-001", date: "2026-03-27", customer: "Sunrise Hotel", items: 4, totalQty: 120, status: "delivered", driver: "Tran Van C" },
  { id: "DN-002", date: "2026-03-26", customer: "Metro Mart HCM", items: 12, totalQty: 480, status: "in_transit", driver: "Le Van D" },
  { id: "DN-003", date: "2026-03-25", customer: "CleanMax Services", items: 6, totalQty: 200, status: "delivered", driver: "Nguyen Van E" },
  { id: "DN-004", date: "2026-03-24", customer: "Royal Palace Hotel", items: 8, totalQty: 350, status: "delivered", driver: "Tran Van C" },
  { id: "DN-005", date: "2026-03-23", customer: "HappyClean Corp", items: 3, totalQty: 90, status: "preparing", driver: "—" },
  { id: "DN-006", date: "2026-03-22", customer: "TravelPlus Store", items: 5, totalQty: 175, status: "delivered", driver: "Le Van D" },
];

const statusColors: Record<string, string> = {
  completed: "bg-success/10 text-success",
  pending: "bg-warning/10 text-warning",
  inspecting: "bg-primary/10 text-primary",
  delivered: "bg-success/10 text-success",
  in_transit: "bg-primary/10 text-primary",
  preparing: "bg-warning/10 text-warning",
};

export default function StockMovement() {
  const [search, setSearch] = useState("");
  const { role } = useRole();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Stock Movement</h1>
          <p className="text-sm text-muted-foreground mt-1">Track goods received and delivery notes.</p>
        </div>
        {role === "admin" && (
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2"><PackagePlus className="h-4 w-4" /> New Receipt</Button>
            <Button className="gap-2"><Truck className="h-4 w-4" /> New Delivery</Button>
          </div>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-success/10 flex items-center justify-center"><PackagePlus className="h-5 w-5 text-success" /></div>
              <div><p className="text-2xl font-bold text-foreground">1,850</p><p className="text-xs text-muted-foreground">Items Received</p></div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center"><PackageMinus className="h-5 w-5 text-primary" /></div>
              <div><p className="text-2xl font-bold text-foreground">1,415</p><p className="text-xs text-muted-foreground">Items Dispatched</p></div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-warning/10 flex items-center justify-center"><Calendar className="h-5 w-5 text-warning" /></div>
              <div><p className="text-2xl font-bold text-foreground">3</p><p className="text-xs text-muted-foreground">Pending</p></div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border/60 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-destructive/10 flex items-center justify-center"><FileText className="h-5 w-5 text-destructive" /></div>
              <div><p className="text-2xl font-bold text-foreground">12</p><p className="text-xs text-muted-foreground">This Month</p></div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="received">
        <TabsList>
          <TabsTrigger value="received" className="gap-1.5"><PackagePlus className="h-3.5 w-3.5" /> Goods Received</TabsTrigger>
          <TabsTrigger value="delivery" className="gap-1.5"><Truck className="h-3.5 w-3.5" /> Delivery Notes</TabsTrigger>
        </TabsList>

        <TabsContent value="received">
          <Card className="border-border/60 shadow-sm">
            <CardHeader className="pb-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <CardTitle className="text-base font-semibold">Goods Received Notes</CardTitle>
                <div className="relative w-full sm:w-64">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Search receipts..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 border-border/60 text-sm" />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border/60">
                    {["GR #", "Date", "Supplier", "Items", "Total Qty", "Status"].map(h => (
                      <th key={h} className="pb-3 text-left text-xs font-medium text-muted-foreground">{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {goodsReceived.filter(g => g.supplier.toLowerCase().includes(search.toLowerCase()) || g.id.toLowerCase().includes(search.toLowerCase())).map(g => (
                      <tr key={g.id} className="border-b border-border/40 last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="py-3 font-mono text-xs font-medium text-primary">{g.id}</td>
                        <td className="py-3 text-muted-foreground">{g.date}</td>
                        <td className="py-3 font-medium text-foreground">{g.supplier}</td>
                        <td className="py-3 text-foreground">{g.items}</td>
                        <td className="py-3 font-semibold text-foreground">{g.totalQty}</td>
                        <td className="py-3">
                          <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ${statusColors[g.status]}`}>{g.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="delivery">
          <Card className="border-border/60 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">Delivery Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border/60">
                    {["DN #", "Date", "Customer", "Items", "Total Qty", "Driver", "Status"].map(h => (
                      <th key={h} className="pb-3 text-left text-xs font-medium text-muted-foreground">{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {deliveryNotes.map(d => (
                      <tr key={d.id} className="border-b border-border/40 last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="py-3 font-mono text-xs font-medium text-primary">{d.id}</td>
                        <td className="py-3 text-muted-foreground">{d.date}</td>
                        <td className="py-3 font-medium text-foreground">{d.customer}</td>
                        <td className="py-3 text-foreground">{d.items}</td>
                        <td className="py-3 font-semibold text-foreground">{d.totalQty}</td>
                        <td className="py-3 text-muted-foreground">{d.driver}</td>
                        <td className="py-3">
                          <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ${statusColors[d.status]}`}>{d.status.replace("_", " ")}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
