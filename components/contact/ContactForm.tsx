"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const [success, setSuccess] = useState("");

  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setSuccess("");
    setError("");
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);
    setSuccess("");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setSuccess(
        "✨ Thank you for contacting Royal Zahra! Your message has been submitted successfully. Our team will get back to you as soon as possible."
      );

      setForm({
        fullName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (err: any) {
      setError(err.message || "Failed to send your message.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mt-24">
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-10 shadow-sm">

        <h2 className="text-3xl font-bold">
          Send Us a Message
        </h2>

        <p className="mt-3 text-gray-500">
          Fill out the form below and we'll get back to you as soon as possible.
        </p>

        {success && (
          <div className="mt-8 rounded-2xl border border-green-200 bg-green-50 p-5">
            <p className="font-semibold text-green-700">
              Message Sent Successfully
            </p>

            <p className="mt-2 text-sm text-green-600">
              {success}
            </p>
          </div>
        )}

        {error && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-5">
            <p className="font-semibold text-red-700">
              Unable to Send Message
            </p>

            <p className="mt-2 text-sm text-red-600">
              {error}
            </p>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-6"
        >
          <div className="grid gap-6 md:grid-cols-2">

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={form.fullName}
              onChange={handleChange}
              required
              className="rounded-xl border p-4 outline-none focus:border-[#C8A45D]"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
              className="rounded-xl border p-4 outline-none focus:border-[#C8A45D]"
            />

          </div>

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="w-full rounded-xl border p-4 outline-none focus:border-[#C8A45D]"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
            required
            className="w-full rounded-xl border p-4 outline-none focus:border-[#C8A45D]"
          />

          <textarea
            name="message"
            rows={6}
            placeholder="Write your message..."
            value={form.message}
            onChange={handleChange}
            required
            className="w-full rounded-xl border p-4 outline-none focus:border-[#C8A45D]"
          />

          <button
            type="submit"
            disabled={loading}
            className="
            rounded-full
            bg-black
            px-10
            py-4
            font-semibold
            text-white
            transition
            hover:bg-[#C8A45D]
            disabled:cursor-not-allowed
            disabled:opacity-50
            "
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

        </form>

      </div>
    </section>
  );
}