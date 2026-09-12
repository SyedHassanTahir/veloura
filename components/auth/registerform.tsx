"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { toast } from "sonner";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";

 import Link from "next/link";
type RegisterFormData = {
  fullName: string;
  email: string;
  password: string;
};

export default function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
const router = useRouter();
const searchParams = useSearchParams();

const callbackUrl =
  searchParams.get("callbackUrl") || "/checkout";
const {
  register,
  handleSubmit,
  formState: { errors },
} = useForm<RegisterFormData>({
  mode: "onBlur",
});

const onSubmit = async (data: RegisterFormData) => {
  const cleanedData = {
    fullName: data.fullName.trim(),
    email: data.email.trim().toLowerCase(),
    password: data.password.trim(),
  };

  try {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cleanedData),
    });

    const result: {
      message?: string;
      errors?: Record<string, string[]>;
    } = await response.json();

    if (!response.ok) {
      if (result.errors) {
        Object.values(result.errors).forEach((messages) => {
          if (messages?.length) {
            toast.error(messages[0]);
          }
        });
      } else {
        toast.error(result.message || "Registration failed");
      }

      return;
    }

    toast.success("Account created successfully!");

const loginResult = await signIn("credentials", {
  email: cleanedData.email,
  password: cleanedData.password,
  redirect: false,
});

if (loginResult?.error) {
  toast.error("Account created, but automatic login failed.");

  router.push("/login");

  return;
}

toast.success("Welcome to Royal Zahra!");

router.push(callbackUrl);

router.refresh();
  } catch (error) {
    console.error(error);
    toast.error("Something went wrong");
  }
};
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md space-y-5 bg-white p-8 rounded-2xl shadow-lg"
    >
      <h1 className="text-3xl font-bold text-center">Create Account</h1>

      {/* Full Name */}
      <div>
        <label className="block mb-2 font-medium">Full Name</label>

        <input
          {...register("fullName", {
            required: "Full name is required",
          })}
          placeholder="Syed Hassan Tahir      "
          className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-black"
        />

        {errors.fullName && (
          <p className="text-red-500 text-sm mt-1">
            {errors.fullName.message}
          </p>
        )}
      </div>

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
            setValueAs: (value) => value.trim(),
            minLength: {
           value: 8,
           message: "Password must be at least 8 characters.",
  },
  pattern: {
  value:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=?~-])[A-Za-z\d!@#$%^&*()_+=?~-]{8,}$/,
 message:
"Password must be at least 8 characters and include an uppercase letter, lowercase letter, number, and special character."
},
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
        className="w-full bg-black text-white rounded-lg p-3 hover:bg-gray-900 transition"
      >
        Create Account
      </button>
      <p className="text-center text-sm text-gray-600">
  Already have an account?{" "}
  <Link
    href="/login"
    className="font-semibold text-black hover:underline"
  >
    Sign In
  </Link>
</p>
    </form>
  );
}