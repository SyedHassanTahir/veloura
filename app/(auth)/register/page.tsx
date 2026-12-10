import { Suspense } from "react";
import RegisterForm from "@/components/auth/registerform";

export default function RegisterPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 px-5">
      <Suspense
        fallback={
          <div
            role="status"
            className="flex min-h-[420px] w-full max-w-md items-center justify-center rounded-2xl bg-white p-8 text-sm text-gray-500 shadow-lg"
          >
            Loading registration form...
          </div>
        }
      >
        <RegisterForm />
      </Suspense>
    </main>
  );
}