// app/page.tsx
"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/hello") // Node.js API ko call karega
      .then((res) => res.json())
      .then((data) => setMessage(data.message));
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-blue-600 mb-4">
        Node.js with Next.js 15
      </h1>
      <p className="text-lg text-gray-700">
        API Response: {message || "Loading..."}
      </p>
    </main>
  );
}
