export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <h1 className="text-xl font-semibold text-slate-800">
        OpsPilot
      </h1>

      <div className="flex items-center gap-4">
        <button className="rounded-md border px-3 py-2">
          Notifications
        </button>

        <button className="rounded-md bg-blue-600 px-4 py-2 text-white">
          Admin
        </button>
      </div>
    </header>
  );
}