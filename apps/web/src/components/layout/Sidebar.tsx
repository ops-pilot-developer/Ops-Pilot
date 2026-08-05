const menuItems = [
  "Dashboard",
  "Companies",
  "Employees",
  "Jobs",
  "Tasks",
  "Attendance",
  "Reports",
  "Settings",
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r bg-slate-900 text-white">
      <div className="border-b border-slate-700 p-6">
        <h2 className="text-2xl font-bold">OpsPilot</h2>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item}>
              <button className="w-full rounded-lg px-4 py-3 text-left transition hover:bg-slate-800">
                {item}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}