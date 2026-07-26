import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Boxes,
  Users,
  Truck,
  BarChart3,
  Settings,
  Receipt,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menu = [
  { title: "لوحة التحكم", icon: LayoutDashboard, path: "/dashboard" },
  { title: "الكاشير", icon: ShoppingCart, path: "/pos" },
  { title: "المنتجات", icon: Package, path: "/products" },
  { title: "المخزون", icon: Boxes, path: "/inventory" },
  { title: "العملاء", icon: Users, path: "/customers" },
  { title: "الموردون", icon: Truck, path: "/suppliers" },
  { title: "المصروفات", icon: Receipt, path: "/expenses" },
  { title: "التقارير", icon: BarChart3, path: "/reports" },
  { title: "الإعدادات", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-slate-900 text-white flex flex-col">

      <div className="h-20 flex items-center justify-center border-b border-slate-700">

        <img
          src="/logo.png"
          alt="Aswaq Arafa"
          className="w-12 h-12 object-contain"
        />

        <div className="mr-3">
          <h1 className="font-bold text-lg">Aswaq Arafa</h1>
          <p className="text-xs text-gray-400">POS System</p>
        </div>

      </div>

      <nav className="flex-1 p-4 space-y-2">

        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 transition-all ${
                  isActive
                    ? "bg-orange-500 text-white"
                    : "hover:bg-slate-800 text-gray-300"
                }`
              }
            >
              <Icon size={20} />
              <span>{item.title}</span>
            </NavLink>
          );
        })}

      </nav>

      <div className="p-4 border-t border-slate-700 text-center text-xs text-gray-400">
        Aswaq Arafa POS v1.0
      </div>
    </aside>
  );
}