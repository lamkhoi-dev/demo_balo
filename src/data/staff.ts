import { SalesStaff } from "@/types";

export const salesStaff: SalesStaff[] = [
  { id: "staff-001", name: "Nguyễn Văn An", role: "Trưởng nhóm", region: "TP.HCM", avatar: "NVA", phone: "+84 901 234 567", email: "nva@distrohub.com", revenue: 102550000, orders: 42, target: 100000000, commission: 5127500 },
  { id: "staff-002", name: "Trần Thị Bình", role: "Nhân viên", region: "Hà Nội", avatar: "TTB", phone: "+84 902 345 678", email: "ttb@distrohub.com", revenue: 54830000, orders: 35, target: 70000000, commission: 2741500 },
  { id: "staff-003", name: "Lê Văn Cường", role: "Nhân viên", region: "Đà Nẵng", avatar: "LVC", phone: "+84 903 456 789", email: "lvc@distrohub.com", revenue: 16345000, orders: 28, target: 60000000, commission: 817250 },
  { id: "staff-004", name: "Phạm Thị Dung", role: "Nhân viên mới", region: "TP.HCM", avatar: "PTD", phone: "+84 904 567 890", email: "ptd@distrohub.com", revenue: 26060000, orders: 22, target: 50000000, commission: 1303000 },
  { id: "staff-005", name: "Hoàng Văn Em", role: "Trưởng nhóm", region: "Hà Nội", avatar: "HVE", phone: "+84 905 678 901", email: "hve@distrohub.com", revenue: 79475000, orders: 48, target: 80000000, commission: 3973750 },
  { id: "staff-006", name: "Võ Thị Phương", role: "Nhân viên", region: "Cần Thơ", avatar: "VTP", phone: "+84 906 789 012", email: "vtp@distrohub.com", revenue: 55400000, orders: 25, target: 60000000, commission: 2770000 },
];

export function getStaffById(id: string) {
  return salesStaff.find((s) => s.id === id);
}
