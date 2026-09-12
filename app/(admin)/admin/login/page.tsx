"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");


  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });


    if (result?.error) {
      setError("Invalid admin credentials");
      return;
    }


    router.push("/admin");
  }



  return (
    <div className="flex min-h-screen items-center justify-center bg-black">

      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl"
      >

        <h1 className="mb-6 text-3xl font-bold">
          Royal Zahra Admin
        </h1>


        {error && (
          <p className="mb-4 text-red-500">
            {error}
          </p>
        )}


        <input
          type="email"
          placeholder="Admin Email"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          className="mb-4 w-full rounded-lg border p-3"
        />


        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className="mb-6 w-full rounded-lg border p-3"
        />


        <button
          className="
          w-full
          rounded-lg
          bg-black
          py-3
          text-white
          "
        >
          Login
        </button>

      </form>

    </div>
  );
}