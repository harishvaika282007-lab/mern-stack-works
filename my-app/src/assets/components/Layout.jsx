import { NavLink, Outlet } from "react-router-dom";

function Layout() {

  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white min-h-screen p-6">

        <h1 className="text-2xl font-bold mb-10 text-blue-400">
          TaskFlow
        </h1>

        <nav className="space-y-3">

          {/* Home Navigation */}
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-700"
              }`
            }
          >
            🏠 Home
          </NavLink>

          {/* Tasks Navigation */}
          <NavLink
            to="/tasks"
            className={({ isActive }) =>
              `block px-4 py-3 rounded-lg transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-700"
              }`
            }
          >
            📋 Tasks
          </NavLink>

        </nav>

        <div className="absolute bottom-6 text-slate-400 text-sm">
          Task Management v1.0
        </div>

      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">

        <Outlet />

      </main>

    </div>
  );
}

export default Layout;