import { Suspense } from "react";
import LoginForm from "@/components/auth/loginform";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100">
      <Suspense
        fallback={
          <div
            role="status"
            className="flex min-h-[420px] w-full max-w-md items-center justify-center rounded-2xl bg-white p-8 text-sm text-gray-500 shadow-lg"
          >
            Loading login form...
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </div>
  );
}