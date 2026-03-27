import { useState } from "react";
import {
  Search,
  Plus,
  QrCode,
  ArrowUpDown,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface Product {
  sku: string;
  name: string;
  category: "Luggage" | "Cleaning" | "Chemical";
  stock: number;
  price: number;
  barcode: string;
}

const products: Product[] = [
  { sku: "LUG-001", name: "Premium Travel Suitcase XL", category: "Luggage", stock: 124, price: 89.99, barcode: "4901234567890" },
  { sku: "LUG-002", name: "Laptop Backpack Pro", category: "Luggage", stock: 67, price: 45.50, barcode: "4901234567891" },
  { sku: "LUG-003", name: "Cabin Luggage 20\"", category: "Luggage", stock: 5, price: 62.00, barcode: "4901234567892" },
  { sku: "LUG-004", name: "Duffle Bag Sport", category: "Luggage", stock: 9, price: 34.99, barcode: "4901234567893" },
  { sku: "CLN-001", name: "Industrial Floor Mop", category: "Cleaning", stock: 312, price: 18.75, barcode: "4901234567894" },
  { sku: "CLN-002", name: "Spin Mop Deluxe", category: "Cleaning", stock: 8, price: 24.99, barcode: "4901234567895" },
  { sku: "CLN-003", name: "Microfiber Cloth Pack (10)", category: "Cleaning", stock: 450, price: 12.50, barcode: "4901234567896" },
  { sku: "CHM-001", name: "Floor Cleaner 5L", category: "Chemical", stock: 189, price: 15.99, barcode: "4901234567897" },
  { sku: "CHM-002", name: "Bleach Concentrate 10L", category: "Chemical", stock: 12, price: 22.00, barcode: "4901234567898" },
  { sku: "CHM-003", name: "Glass Cleaner Spray 1L", category: "Chemical", stock: 230, price: 8.50, barcode: "4901234567899" },
  { sku: "CHM-004", name: "Toilet Cleaner Gel 2L", category: "Chemical", stock: 15, price: 11.25, barcode: "4901234567900" },
];

const categoryStyles: Record<string, string> = {
  Luggage: "bg-secondary text-secondary-foreground",
  Cleaning: "bg-primary/10 text-primary",
  Chemical: "bg-warning/10 text-warning",
};

function stockIndicator(stock: number) {
  if (stock <= 10) return "bg-destructive";
  if (stock <= 50) return "bg-warning";
  return "bg-success";
}

export default function Inventory() {
  const [search, setSearch] = useState("");

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Inventory</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your product catalog across all categories.
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add New Product
        </Button>
      </div>

      <Card className="border-border/60 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="text-base font-semibold">Product List</CardTitle>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Filter products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 border-border/60 text-sm"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/60">
                  {["SKU", "Product Name", "Category", "Stock", "Price", "Barcode"].map((h) => (
                    <th
                      key={h}
                      className="pb-3 text-left text-xs font-medium text-muted-foreground first:pl-0 last:text-right"
                    >
                      <span className="inline-flex items-center gap-1 cursor-pointer hover:text-foreground transition-colors">
                        {h}
                        <ArrowUpDown className="h-3 w-3" />
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr
                    key={p.sku}
                    className="border-b border-border/40 last:border-0 hover:bg-muted/30 transition-colors"
                  >
                    <td className="py-3 font-mono text-xs text-muted-foreground">{p.sku}</td>
                    <td className="py-3 font-medium text-foreground">{p.name}</td>
                    <td className="py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${categoryStyles[p.category]}`}
                      >
                        {p.category}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2 w-2 rounded-full ${stockIndicator(p.stock)}`}
                        />
                        <span className={p.stock <= 10 ? "font-semibold text-destructive" : "text-foreground"}>
                          {p.stock}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 text-foreground">${p.price.toFixed(2)}</td>
                    <td className="py-3 text-right">
                      <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                        <QrCode className="h-4 w-4" />
                        <span className="font-mono text-xs">{p.barcode}</span>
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
