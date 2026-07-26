import { Lock, User } from "lucide-react";

export default function Login() {
  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-[#1b1b1b] rounded-3xl shadow-2xl p-8 border border-[#2a2a2a]">

        <div className="flex flex-col items-center">

          <img
            src="/logo.png"
            alt="Logo"
            className="w-24 h-24 mb-4"
          />

          <h1 className="text-white text-3xl font-bold">
            Aswaq Arafa
          </h1>

          <p className="text-orange-500 mt-2">
            نظام إدارة السوبر ماركت
          </p>

        </div>

        <div className="mt-8 space-y-5">

          <div className="relative">

            <User
              className="absolute left-4 top-4 text-orange-500"
              size={20}
            />

            <input
              type="text"
              placeholder="اسم المستخدم"
              className="w-full bg-[#262626] text-white rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-orange-500"
            />

          </div>

          <div className="relative">

            <Lock
              className="absolute left-4 top-4 text-orange-500"
              size={20}
            />

            <input
              type="password"
              placeholder="كلمة المرور"
              className="w-full bg-[#262626] text-white rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-orange-500"
            />

          </div>

          <button
            className="w-full bg-orange-500 hover:bg-orange-600 transition rounded-xl py-3 text-white font-bold"
          >
            تسجيل الدخول
          </button>

        </div>

      </div>

    </div>
  );
}