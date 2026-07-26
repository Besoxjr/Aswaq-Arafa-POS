import { Lock, User } from "lucide-react";
import Button from "@/components/common/Button";
import Card from "@/components/common/Card";
import Input from "@/components/common/Input";

export default function Login() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">

      <Card className="w-[420px]">

        <div className="flex flex-col items-center mb-8">

          <img
            src="/logo.png"
            alt="Aswaq Arafa"
            className="w-24 h-24 object-contain mb-4"
          />

          <h1 className="text-3xl font-bold">
            Aswaq Arafa
          </h1>

          <p className="text-gray-500 mt-2">
            نظام إدارة السوبر ماركت
          </p>

        </div>

        <div className="space-y-5">

          <div className="relative">

            <User
              size={20}
              className="absolute left-4 top-4 text-orange-500"
            />

            <Input
              placeholder="اسم المستخدم"
              className="pl-12"
            />

          </div>

          <div className="relative">

            <Lock
              size={20}
              className="absolute left-4 top-4 text-orange-500"
            />

            <Input
              type="password"
              placeholder="كلمة المرور"
              className="pl-12"
            />

          </div>

          <Button className="w-full">
            تسجيل الدخول
          </Button>

        </div>

      </Card>

    </div>
  );
}