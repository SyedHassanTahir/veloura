"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
type LoginFormData = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

const callbackUrl =
  searchParams.get("callbackUrl") || "/";
  const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm<LoginFormData>({
  mode: "onBlur",
});

const onSubmit = async (data: LoginFormData) => {
  const result = await signIn("credentials", {
    email: data.email.trim().toLowerCase(),
    password: data.password.trim(),
    redirect: false,
  });

  if (result?.error) {
    toast.error("Invalid email or password.");
    return;
  }

  toast.success("Login successful!");

  setTimeout(async () => {
    const session = await fetch("/api/auth/session").then((res) =>
      res.json()
    );

    if (session?.user?.role === "ADMIN") {
      router.push("/admin");
    } else {
      router.push(callbackUrl);
    }

    router.refresh();
  }, 800);
};  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md space-y-5 bg-white p-8 rounded-2xl shadow-lg"
    >
      <h1 className="text-3xl font-bold text-center">Welcome Back</h1>

      {/* Email */}
      <div>
        <label className="block mb-2 font-medium">Email</label>

        <input
          type="email"
          {...register("email", {
            required: "Email is required",
          })}
          placeholder="you@example.com"
          className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-black"
        />

        {errors.email && (
          <p className="text-red-500 text-sm mt-1">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div>
        <label className="block mb-2 font-medium">Password</label>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            {...register("password", {
              required: "Password is required",
            })}
            placeholder="********"
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-black"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-4"
          >
            {showPassword ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>

        {errors.password && (
          <p className="text-red-500 text-sm mt-1">
            {errors.password.message}
          </p>
        )}
      </div>

      <button
  type="submit"
  className="w-full rounded-lg bg-black p-3 text-white transition hover:bg-gray-900"
>
  Sign In
</button>

<div className="flex items-center justify-between text-sm">
  <Link
    href="/forgot-password"
    className="text-[#C8A45D] hover:underline"
  >
    Forgot Password?
  </Link>

  <Link
    href={`/register?callbackUrl=${encodeURIComponent(callbackUrl)}`}
    className="font-semibold text-black hover:underline"
  >
    Create Account
  </Link>
</div>
    </form>
   );
}