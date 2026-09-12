"use client";

import { useRef, useState } from "react";
import Image from "next/image";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
}

export default function ImageUpload({
  value,
  onChange,
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [uploading, setUploading] = useState(false);

  async function handleUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);

    setUploading(true);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error);
      }

      onChange(data.url);
    } catch (error) {
      console.error(error);
      alert("Image upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-4">

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleUpload}
      />

      {!value ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="
          w-full
          rounded-xl
          border-2
          border-dashed
          border-gray-300
          p-8
          text-gray-500
          transition
          hover:border-[#C8A45D]
          "
        >
          {uploading
            ? "Uploading..."
            : "Upload Payment Screenshot"}
        </button>
      ) : (
        <div className="space-y-3">

          {value && (
            <Image
              src={value}
              alt="Uploaded"
              width={500}
              height={500}
              className="rounded-xl object-cover"
            />
          )}

          <button
            type="button"
            onClick={() => onChange("")}
            className="
            rounded-lg
            bg-red-500
            px-4
            py-2
            text-white
            "
          >
            Remove Image
          </button>

        </div>
      )}

    </div>
  );
}