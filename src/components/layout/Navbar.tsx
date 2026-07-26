import { Bell, Search } from "lucide-react";

export default function Navbar() {
  return (
    <header className="h-16 bg-white shadow-sm flex items-center justify-between px-6">

      <div className="relative w-96">

        <Search
          size={18}
          className="absolute left-3 top-3 text-gray-400"
        />

        <input
          placeholder="بحث..."
          className="w-full border rounded-xl h-11 pl-10 pr-4 outline-none focus:border-orange-500"
        />

      </div>

      <div className="flex items-center gap-5">

        <Bell className="text-gray-600 cursor-pointer" />

        <div className="text-right">
          <h3 className="font-semibold">Admin</h3>
          <p className="text-xs text-gray-500">مدير النظام</p>
        </div>

      </div>

    </header>
  );
}