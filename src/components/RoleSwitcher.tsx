import { useRole, Role } from "@/contexts/RoleContext";
import { Shield, ShoppingCart, UserCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const roles: { value: Role; label: string; desc: string; icon: React.ElementType }[] = [
  { value: "admin", label: "Admin", desc: "Quản trị viên", icon: Shield },
  { value: "sale", label: "Sales", desc: "Nhân viên bán hàng", icon: ShoppingCart },
  { value: "user", label: "Customer", desc: "Khách hàng", icon: UserCheck },
];

export function RoleSwitcher() {
  const { role, setRole } = useRole();
  const navigate = useNavigate();

  const handleRoleChange = (newRole: Role) => {
    setRole(newRole);
    if (newRole === "user") {
      navigate("/shop");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <div className="bg-card border border-border rounded-xl shadow-lg p-3 space-y-1.5">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground px-2">
          Demo Account
        </p>
        {roles.map((r) => (
          <button
            key={r.value}
            onClick={() => handleRoleChange(r.value)}
            className={`flex items-center gap-2.5 w-full rounded-lg px-3 py-2 text-sm transition-colors ${
              role === r.value
                ? "bg-emerald-600 text-white"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            <r.icon className="h-4 w-4 shrink-0" />
            <div className="text-left">
              <p className="font-medium leading-none">{r.label}</p>
              <p className={`text-[10px] mt-0.5 ${role === r.value ? "text-white/70" : "text-muted-foreground"}`}>
                {r.desc}
              </p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
