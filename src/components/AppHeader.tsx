import { Bell, Search, User } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { useRole } from "@/contexts/RoleContext";
import { Badge } from "@/components/ui/badge";

export function AppHeader() {
  const { role, userName } = useRole();

  return (
    <header className="flex h-16 items-center justify-between border-b border-border bg-card px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="text-muted-foreground hover:text-foreground" />
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search products, orders..." className="w-72 border-none bg-muted/50 pl-9 text-sm placeholder:text-muted-foreground/60 focus-visible:ring-1 focus-visible:ring-primary/30" />
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="relative rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
        </button>
        <div className="h-6 w-px bg-border" />
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
            <User className="h-4 w-4" />
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-2">
              <p className="text-sm font-medium leading-none text-foreground">{userName}</p>
              <span className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-medium capitalize ${
                role === "admin" ? "bg-primary/10 text-primary" : role === "sale" ? "bg-warning/10 text-warning" : "bg-secondary text-secondary-foreground"
              }`}>{role}</span>
            </div>
            <p className="text-xs text-muted-foreground">{role}@distrohub.com</p>
          </div>
        </div>
      </div>
    </header>
  );
}
