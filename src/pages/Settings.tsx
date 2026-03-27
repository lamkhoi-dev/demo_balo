import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Bell, Shield, Palette, Save } from "lucide-react";
import { useRole } from "@/contexts/RoleContext";

export default function Settings() {
  const { role, userName } = useRole();
  const [emailNotif, setEmailNotif] = useState(true);
  const [stockAlert, setStockAlert] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your account and preferences.</p>
      </div>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile" className="gap-1.5"><User className="h-3.5 w-3.5" /> Profile</TabsTrigger>
          <TabsTrigger value="notifications" className="gap-1.5"><Bell className="h-3.5 w-3.5" /> Notifications</TabsTrigger>
          {role === "admin" && <TabsTrigger value="security" className="gap-1.5"><Shield className="h-3.5 w-3.5" /> Security</TabsTrigger>}
          <TabsTrigger value="appearance" className="gap-1.5"><Palette className="h-3.5 w-3.5" /> Appearance</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="border-border/60 shadow-sm max-w-2xl">
            <CardHeader><CardTitle className="text-base font-semibold">Profile Information</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-16 w-16 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl font-bold">
                  {userName.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{userName}</p>
                  <p className="text-sm text-muted-foreground capitalize">{role} account</p>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Full Name</Label><Input defaultValue={userName} /></div>
                <div className="space-y-2"><Label>Email</Label><Input defaultValue={`${role}@distrohub.com`} /></div>
                <div className="space-y-2"><Label>Phone</Label><Input defaultValue="+84 901 234 567" /></div>
                <div className="space-y-2"><Label>Department</Label><Input defaultValue={role === "admin" ? "Management" : role === "sale" ? "Sales" : "Customer"} readOnly /></div>
              </div>
              <Button className="gap-2 mt-4"><Save className="h-4 w-4" /> Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card className="border-border/60 shadow-sm max-w-2xl">
            <CardHeader><CardTitle className="text-base font-semibold">Notification Preferences</CardTitle></CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div><p className="text-sm font-medium text-foreground">Email Notifications</p><p className="text-xs text-muted-foreground">Receive updates via email</p></div>
                <Switch checked={emailNotif} onCheckedChange={setEmailNotif} />
              </div>
              <div className="flex items-center justify-between">
                <div><p className="text-sm font-medium text-foreground">Low Stock Alerts</p><p className="text-xs text-muted-foreground">Get notified when stock runs low</p></div>
                <Switch checked={stockAlert} onCheckedChange={setStockAlert} />
              </div>
              <div className="flex items-center justify-between">
                <div><p className="text-sm font-medium text-foreground">Order Updates</p><p className="text-xs text-muted-foreground">Notifications for new orders</p></div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div><p className="text-sm font-medium text-foreground">Weekly Report</p><p className="text-xs text-muted-foreground">Summary report every Monday</p></div>
                <Switch defaultChecked={role === "admin"} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {role === "admin" && (
          <TabsContent value="security">
            <Card className="border-border/60 shadow-sm max-w-2xl">
              <CardHeader><CardTitle className="text-base font-semibold">Security Settings</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2"><Label>Current Password</Label><Input type="password" placeholder="••••••••" /></div>
                <div className="space-y-2"><Label>New Password</Label><Input type="password" placeholder="••••••••" /></div>
                <div className="space-y-2"><Label>Confirm New Password</Label><Input type="password" placeholder="••••••••" /></div>
                <div className="flex items-center justify-between pt-4 border-t border-border/60">
                  <div><p className="text-sm font-medium text-foreground">Two-Factor Authentication</p><p className="text-xs text-muted-foreground">Add an extra layer of security</p></div>
                  <Switch />
                </div>
                <Button className="gap-2 mt-2"><Save className="h-4 w-4" /> Update Security</Button>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        <TabsContent value="appearance">
          <Card className="border-border/60 shadow-sm max-w-2xl">
            <CardHeader><CardTitle className="text-base font-semibold">Appearance</CardTitle></CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div><p className="text-sm font-medium text-foreground">Dark Mode</p><p className="text-xs text-muted-foreground">Switch between light and dark themes</p></div>
                <Switch checked={darkMode} onCheckedChange={setDarkMode} />
              </div>
              <div className="flex items-center justify-between">
                <div><p className="text-sm font-medium text-foreground">Compact Mode</p><p className="text-xs text-muted-foreground">Reduce spacing for more content</p></div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
