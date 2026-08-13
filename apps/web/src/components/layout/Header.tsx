"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <h1 className="text-xl font-semibold text-slate-800">
        OpsPilot
      </h1>

      <div className="flex items-center gap-4">
        <button
          type="button"
          className="rounded-md border px-3 py-2"
        >
          Notifications
        </button>

        <Link
          href="/admin"
          className="rounded-md bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
        >
          Admin
        </Link>
      </div>
    </header>
  );
}