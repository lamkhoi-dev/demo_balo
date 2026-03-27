import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RoleProvider } from "@/contexts/RoleContext";
import LandingPage from "./pages/LandingPage";
import DashboardIndex from "./pages/DashboardIndex";
import ProductsPage from "./pages/ProductsPage";
import ProductDetail from "./pages/ProductDetail";
import CategoriesPage from "./pages/CategoriesPage";
import StockMovement from "./pages/StockMovement";
import SalesTeam from "./pages/SalesTeam";
import SaleOrdersPage from "./pages/SaleOrdersPage";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import UserCatalog from "./pages/UserCatalog";
import NotFound from "./pages/NotFound";
import { DashboardLayout } from "@/components/DashboardLayout";
import { CustomerLayout } from "@/components/CustomerLayout";

import { Navigate } from "react-router-dom";
import ShopProductDetail from "./pages/ShopProductDetail";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <RoleProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public */}
            <Route path="/" element={<Navigate to="/shop" replace />} />
            <Route path="/welcome" element={<LandingPage />} />

            {/* Admin & Sale Dashboard */}
            <Route path="/dashboard" element={<DashboardIndex />} />
            <Route path="/dashboard/products" element={<DashboardLayout><ProductsPage /></DashboardLayout>} />
            <Route path="/dashboard/products/:id" element={<DashboardLayout><ProductDetail /></DashboardLayout>} />
            <Route path="/dashboard/categories" element={<DashboardLayout><CategoriesPage /></DashboardLayout>} />
            <Route path="/dashboard/inventory" element={<DashboardLayout><ProductsPage /></DashboardLayout>} />
            <Route path="/dashboard/stock-movement" element={<DashboardLayout><StockMovement /></DashboardLayout>} />
            <Route path="/dashboard/sales-team" element={<DashboardLayout><SalesTeam /></DashboardLayout>} />
            <Route path="/dashboard/sale-orders" element={<DashboardLayout><SaleOrdersPage /></DashboardLayout>} />
            <Route path="/dashboard/reports" element={<DashboardLayout><Reports /></DashboardLayout>} />
            <Route path="/dashboard/settings" element={<DashboardLayout><Settings /></DashboardLayout>} />

            {/* Customer E-commerce */}
            <Route path="/shop" element={<CustomerLayout><UserCatalog /></CustomerLayout>} />
            <Route path="/shop/product/:id" element={<CustomerLayout><div className="container mx-auto px-4 py-8"><ShopProductDetail /></div></CustomerLayout>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </RoleProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
