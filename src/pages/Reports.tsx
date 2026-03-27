import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Download, DollarSign, Package, TrendingUp, BarChart3 } from "lucide-react";
import { useRole } from "@/contexts/RoleContext";

const revenueData = [
  { month: "Oct", luggage: 18000, cleaning: 12000, chemical: 12000 },
  { month: "Nov", luggage: 22000, cleaning: 15000, chemical: 16000 },
  { month: "Dec", luggage: 28000, cleaning: 17000, chemical: 16000 },
  { month: "Jan", luggage: 19000, cleaning: 14000, chemical: 14000 },
  { month: "Feb", luggage: 24000, cleaning: 18000, chemical: 16000 },
  { month: "Mar", luggage: 30000, cleaning: 22000, chemical: 20000 },
];

const categoryPie = [
  { name: "Luggage", value: 141000, color: "hsl(160 84% 28%)" },
  { name: "Cleaning", value: 98000, color: "hsl(38 92% 50%)" },
  { name: "Chemical", value: 94000, color: "hsl(200 70% 50%)" },
];

const inventoryStatus = [
  { category: "Luggage", inStock: 205, lowStock: 14, outOfStock: 2 },
  { category: "Cleaning", inStock: 770, lowStock: 8, outOfStock: 0 },
  { category: "Chemical", inStock: 446, lowStock: 27, outOfStock: 3 },
];

const monthlyOrders = [
  { month: "Oct", orders: 145 },
  { month: "Nov", orders: 178 },
  { month: "Dec", orders: 210 },
  { month: "Jan", orders: 165 },
  { month: "Feb", orders: 195 },
  { month: "Mar", orders: 238 },
];

export default function Reports() {
  const { role } = useRole();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Reports</h1>
          <p className="text-sm text-muted-foreground mt-1">Analytics and insights across your distribution.</p>
        </div>
        <Button variant="outline" className="gap-2"><Download className="h-4 w-4" /> Export Report</Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Revenue", value: "$333,000", icon: DollarSign, color: "bg-success/10 text-success" },
          { title: "Total Orders", value: "1,131", icon: BarChart3, color: "bg-primary/10 text-primary" },
          { title: "Avg Order Value", value: "$294", icon: TrendingUp, color: "bg-warning/10 text-warning" },
          { title: "Products Tracked", value: "1,421", icon: Package, color: "bg-primary/10 text-primary" },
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

      <Tabs defaultValue="revenue">
        <TabsList>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue">
          <div className="grid lg:grid-cols-5 gap-4">
            <Card className="lg:col-span-3 border-border/60 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold">Revenue by Category</CardTitle>
                <p className="text-xs text-muted-foreground">Last 6 months breakdown</p>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={revenueData} barSize={16}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(220 13% 91%)" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(220 10% 46%)" }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(220 10% 46%)" }} tickFormatter={(v) => `$${v / 1000}k`} />
                      <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`]} contentStyle={{ borderRadius: "0.5rem", border: "1px solid hsl(220 13% 91%)", fontSize: "13px" }} />
                      <Legend />
                      <Bar dataKey="luggage" name="Luggage" fill="hsl(160 84% 28%)" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="cleaning" name="Cleaning" fill="hsl(38 92% 50%)" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="chemical" name="Chemical" fill="hsl(200 70% 50%)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card className="lg:col-span-2 border-border/60 shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold">Revenue Share</CardTitle>
                <p className="text-xs text-muted-foreground">By product category</p>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={categoryPie} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={4} dataKey="value">
                        {categoryPie.map((entry, i) => (<Cell key={i} fill={entry.color} />))}
                      </Pie>
                      <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`]} contentStyle={{ borderRadius: "0.5rem", border: "1px solid hsl(220 13% 91%)", fontSize: "13px" }} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="inventory">
          <Card className="border-border/60 shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">Inventory Status by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b border-border/60">
                    {["Category", "In Stock", "Low Stock", "Out of Stock", "Health"].map(h => (
                      <th key={h} className="pb-3 text-left text-xs font-medium text-muted-foreground">{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {inventoryStatus.map(row => {
                      const total = row.inStock + row.lowStock + row.outOfStock;
                      const health = Math.round((row.inStock / total) * 100);
                      return (
                        <tr key={row.category} className="border-b border-border/40 last:border-0">
                          <td className="py-3 font-medium text-foreground">{row.category}</td>
                          <td className="py-3 text-success font-semibold">{row.inStock}</td>
                          <td className="py-3 text-warning font-semibold">{row.lowStock}</td>
                          <td className="py-3 text-destructive font-semibold">{row.outOfStock}</td>
                          <td className="py-3">
                            <div className="flex items-center gap-2">
                              <div className="h-2 w-20 rounded-full bg-muted overflow-hidden">
                                <div className="h-full rounded-full bg-success" style={{ width: `${health}%` }} />
                              </div>
                              <span className="text-xs text-muted-foreground">{health}%</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders">
          <Card className="border-border/60 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">Monthly Orders</CardTitle>
              <p className="text-xs text-muted-foreground">Order volume trend</p>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyOrders}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(220 13% 91%)" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(220 10% 46%)" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(220 10% 46%)" }} />
                    <Tooltip contentStyle={{ borderRadius: "0.5rem", border: "1px solid hsl(220 13% 91%)", fontSize: "13px" }} />
                    <Line type="monotone" dataKey="orders" stroke="hsl(160 84% 28%)" strokeWidth={2.5} dot={{ r: 4, fill: "hsl(160 84% 28%)" }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
