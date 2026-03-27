import {
  LayoutDashboard, Package, ArrowLeftRight, Users, BarChart3,
  Settings, ChevronLeft, ShoppingCart, FolderTree,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarHeader, SidebarFooter, useSidebar,
} from "@/components/ui/sidebar";
import { useRole } from "@/contexts/RoleContext";

const navByRole = {
  admin: {
    main: [
      { title: "Tổng quan", url: "/dashboard", icon: LayoutDashboard },
      { title: "Sản phẩm", url: "/dashboard/products", icon: Package },
      { title: "Danh mục", url: "/dashboard/categories", icon: FolderTree },
      { title: "Nhập/Xuất kho", url: "/dashboard/stock-movement", icon: ArrowLeftRight },
      { title: "Đơn hàng", url: "/dashboard/sale-orders", icon: ShoppingCart },
      { title: "Đội ngũ bán hàng", url: "/dashboard/sales-team", icon: Users },
      { title: "Báo cáo", url: "/dashboard/reports", icon: BarChart3 },
    ],
    system: [{ title: "Cài đặt", url: "/dashboard/settings", icon: Settings }],
  },
  sale: {
    main: [
      { title: "Tổng quan", url: "/dashboard", icon: LayoutDashboard },
      { title: "Sản phẩm", url: "/dashboard/products", icon: Package },
      { title: "Đơn hàng của tôi", url: "/dashboard/sale-orders", icon: ShoppingCart },
      { title: "Hiệu suất", url: "/dashboard/reports", icon: BarChart3 },
    ],
    system: [{ title: "Cài đặt", url: "/dashboard/settings", icon: Settings }],
  },
  user: {
    main: [
      { title: "Tổng quan", url: "/dashboard", icon: LayoutDashboard },
      { title: "Sản phẩm", url: "/dashboard/products", icon: Package },
      { title: "Đơn hàng của tôi", url: "/dashboard/my-orders", icon: ShoppingCart },
    ],
    system: [{ title: "Cài đặt", url: "/dashboard/settings", icon: Settings }],
  },
};

export function AppSidebar() {
  const { state, toggleSidebar } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const currentPath = location.pathname;
  const { role } = useRole();

  const nav = navByRole[role];

  const isActive = (path: string) =>
    path === "/dashboard" ? currentPath === "/dashboard" : currentPath.startsWith(path);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border px-4 py-5">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Package className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold tracking-tight text-foreground">DistroHub</span>
            </div>
          )}
          {collapsed && (
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary mx-auto">
              <Package className="h-4 w-4 text-primary-foreground" />
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground/60 px-3 mb-1">Chính</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {nav.main.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink to={item.url} end={item.url === "/dashboard"} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground" activeClassName="bg-sidebar-accent text-sidebar-accent-foreground">
                      <item.icon className="h-[18px] w-[18px] shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground/60 px-3 mb-1">Hệ thống</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {nav.system.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink to={item.url} className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground" activeClassName="bg-sidebar-accent text-sidebar-accent-foreground">
                      <item.icon className="h-[18px] w-[18px] shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-3">
        <button onClick={toggleSidebar} className="flex w-full items-center justify-center rounded-md p-1.5 text-muted-foreground hover:bg-muted transition-colors">
          <ChevronLeft className={`h-4 w-4 transition-transform ${collapsed ? "rotate-180" : ""}`} />
        </button>
      </SidebarFooter>
    </Sidebar>
  );
}
