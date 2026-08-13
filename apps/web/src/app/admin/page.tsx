export default function AdminPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Admin
        </h1>

        <p className="mt-2 text-slate-600">
          Manage your OpsPilot account and administration settings.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-800">
            Administrator
          </h2>

          <p className="mt-2 text-slate-600">
            Admin account controls will appear here.
          </p>
        </div>

        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-800">
            System
          </h2>

          <p className="mt-2 text-slate-600">
            System administration options will appear here.
          </p>
        </div>
      </div>
    </div>
  );
}