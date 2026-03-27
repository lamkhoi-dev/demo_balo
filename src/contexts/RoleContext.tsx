import { createContext, useContext, useState, ReactNode } from "react";

export type Role = "admin" | "sale" | "user";

interface RoleContextType {
  role: Role;
  setRole: (role: Role) => void;
  userName: string;
}

const roleNames: Record<Role, string> = {
  admin: "Admin Manager",
  sale: "Nguyen Van A",
  user: "Tran Thi B",
};

const RoleContext = createContext<RoleContextType>({
  role: "admin",
  setRole: () => {},
  userName: "Admin Manager",
});

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("admin");
  return (
    <RoleContext.Provider value={{ role, setRole, userName: roleNames[role] }}>
      {children}
    </RoleContext.Provider>
  );
}

export const useRole = () => useContext(RoleContext);
