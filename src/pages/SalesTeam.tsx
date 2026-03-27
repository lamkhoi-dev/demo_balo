import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, DollarSign, TrendingUp, Award, Star, Phone, Mail, Plus } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useRole } from "@/contexts/RoleContext";

const salesStaff = [
  { name: "Nguyen Van A", role: "Senior Sales", region: "HCM", revenue: 28500, orders: 42, target: 30000, avatar: "NVA", phone: "+84 901 234 567", email: "nva@distrohub.com" },
  { name: "Tran Thi B", role: "Sales Rep", region: "Ha Noi", revenue: 22300, orders: 35, target: 25000, avatar: "TTB", phone: "+84 902 345 678", email: "ttb@distrohub.com" },
  { name: "Le Van C", role: "Sales Rep", region: "Da Nang", revenue: 19800, orders: 28, target: 20000, avatar: "LVC", phone: "+84 903 456 789", email: "lvc@distrohub.com" },
  { name: "Pham Thi D", role: "Junior Sales", region: "HCM", revenue: 15200, orders: 22, target: 18000, avatar: "PTD", phone: "+84 904 567 890", email: "ptd@distrohub.com" },
  { name: "Hoang Van E", role: "Senior Sales", region: "Ha Noi", revenue: 31200, orders: 48, target: 30000, avatar: "HVE", phone: "+84 905 678 901", email: "hve@distrohub.com" },
  { name: "Vo Thi F", role: "Sales Rep", region: "Can Tho", revenue: 17600, orders: 25, target: 20000, avatar: "VTF", phone: "+84 906 789 012", email: "vtf@distrohub.com" },
];

const teamChart = [
  { name: "Hoang Van E", revenue: 31200 },
  { name: "Nguyen Van A", revenue: 28500 },
  { name: "Tran Thi B", revenue: 22300 },
  { name: "Le Van C", revenue: 19800 },
  { name: "Vo Thi F", revenue: 17600 },
  { name: "Pham Thi D", revenue: 15200 },
];

const metrics = [
  { title: "Total Sales Staff", value: "24", icon: Users, color: "bg-primary/10 text-primary" },
  { title: "Team Revenue", value: "$134,600", icon: DollarSign, color: "bg-success/10 text-success" },
  { title: "Avg. per Person", value: "$5,608", icon: TrendingUp, color: "bg-warning/10 text-warning" },
  { title: "Top Performer", value: "Hoang Van E", icon: Award, color: "bg-primary/10 text-primary" },
];

export default function SalesTeam() {
  const { role } = useRole();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Sales Team</h1>
          <p className="text-sm text-muted-foreground mt-1">Monitor performance and manage your sales force.</p>
        </div>
        {role === "admin" && (
          <Button className="gap-2"><Plus className="h-4 w-4" /> Add Member</Button>
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map(m => (
          <Card key={m.title} className="border-border/60 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${m.color}`}><m.icon className="h-5 w-5" /></div>
                <div>
                  <p className="text-xl font-bold text-foreground">{m.value}</p>
                  <p className="text-xs text-muted-foreground">{m.title}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-5 gap-4">
        {/* Leaderboard Chart */}
        <Card className="lg:col-span-2 border-border/60 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Revenue Leaderboard</CardTitle>
            <p className="text-xs text-muted-foreground">This month's top performers</p>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={teamChart} layout="vertical" barSize={20}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(220 13% 91%)" />
                  <XAxis type="number" tickFormatter={(v) => `$${v / 1000}k`} tick={{ fontSize: 11, fill: "hsl(220 10% 46%)" }} axisLine={false} tickLine={false} />
                  <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 11, fill: "hsl(220 10% 46%)" }} axisLine={false} tickLine={false} />
                  <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, "Revenue"]} contentStyle={{ borderRadius: "0.5rem", border: "1px solid hsl(220 13% 91%)", fontSize: "13px" }} />
                  <Bar dataKey="revenue" fill="hsl(160 84% 28%)" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Staff List */}
        <Card className="lg:col-span-3 border-border/60 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">Team Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {salesStaff.map(s => {
                const progress = Math.round((s.revenue / s.target) * 100);
                return (
                  <div key={s.name} className="flex items-center gap-4 p-3 rounded-lg border border-border/40 hover:bg-muted/30 transition-colors">
                    <div className="h-10 w-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-sm font-semibold shrink-0">
                      {s.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-foreground truncate">{s.name}</p>
                        <span className="text-[10px] rounded-full px-2 py-0.5 bg-secondary text-secondary-foreground font-medium">{s.role}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{s.region} · {s.orders} orders</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-sm font-semibold text-foreground">${s.revenue.toLocaleString()}</p>
                      <div className="flex items-center gap-1.5 mt-1">
                        <div className="h-1.5 w-16 rounded-full bg-muted overflow-hidden">
                          <div className={`h-full rounded-full ${progress >= 100 ? "bg-success" : progress >= 80 ? "bg-primary" : "bg-warning"}`} style={{ width: `${Math.min(progress, 100)}%` }} />
                        </div>
                        <span className="text-[10px] text-muted-foreground">{progress}%</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
