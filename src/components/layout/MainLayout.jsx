import { useEffect, useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  SunIcon,
  MoonIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";

const navItems = [
  { name: "Dashboard", to: "/dashboard" },
  { name: "Profile", to: "/profile" },
];

export default function MainLayout({ user, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("smartask_theme") || "dark"
  );

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("theme-light", theme === "light");
    localStorage.setItem("smartask_theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition hover:bg-white/5 hover:text-white border border-transparent ${
      isActive
        ? "bg-white/5 text-white border-white/10 shadow-glow"
        : "text-mist/80"
    }`;

  return (
    <div className="min-h-screen bg-canvas text-mist">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="absolute top-6 right-6 h-40 w-40 rounded-full bg-primary/6 blur-2xl" />
      </div>

      <div className="relative flex min-h-screen">
        <aside className="hidden lg:flex w-72 flex-col gap-6 border-r border-white/10 bg-white/5 backdrop-blur-2xl p-6">
          <Link
            to="/dashboard"
            className="flex items-center gap-3 text-lg font-semibold text-white"
          >
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary">
              TM
            </span>
            <div>
              <p className="text-sm text-mist/60">Task Manager</p>
              <p className="leading-tight">SmarTask</p>
            </div>
          </Link>

          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass} end>
                {item.name}
              </NavLink>
            ))}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                title="Toggle theme"
                className="flex items-center justify-center rounded-lg p-2 text-mist hover:bg-white/5 border border-white/6"
              >
                {theme === "dark" ? (
                  <SunIcon className="h-5 w-5 text-amber-300" />
                ) : (
                  <MoonIcon className="h-5 w-5 text-primary" />
                )}
              </button>

              <button
                onClick={onLogout}
                title="Logout"
                className="flex items-center justify-center rounded-lg p-2 text-danger hover:bg-danger/10 border border-transparent"
              >
                <ArrowRightOnRectangleIcon className="h-5 w-5" />
              </button>
            </div>
          </nav>

          <div className="mt-auto rounded-2xl bg-white/5 border border-white/10 p-4 shadow-card">
            <p className="text-xs uppercase tracking-[0.3em] text-mist/60">
              Signed in
            </p>
            <p className="mt-2 text-sm text-mist/80">{user?.email}</p>
            <p className="text-lg font-semibold text-white">{user?.name}</p>
          </div>
        </aside>

        <div className="flex-1 flex flex-col">
          <header className="flex items-center justify-between border-b border-white/10 bg-surface/70 px-4 py-4 backdrop-blur-xl lg:hidden">
            <Link
              to="/dashboard"
              className="flex items-center gap-2 text-white font-semibold"
            >
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/20 text-primary">
                TM
              </span>
              SmarTask
            </Link>
            <button
              className="rounded-xl border border-white/10 bg-overlay p-2 text-mist hover:text-white"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation"
            >
              {mobileOpen ? (
                <XMarkIcon className="h-6 w-6" />
              ) : (
                <Bars3Icon className="h-6 w-6" />
              )}
            </button>
          </header>

          {mobileOpen && (
            <div className="border-b border-white/10 bg-surface/80 px-4 py-3 lg:hidden">
              <nav className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={navLinkClass}
                    onClick={() => setMobileOpen(false)}
                    end
                  >
                    {item.name}
                  </NavLink>
                ))}
                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleTheme}
                    className="rounded-lg p-2 text-mist hover:bg-white/5 border border-white/6"
                    title="Toggle theme"
                  >
                    {theme === "dark" ? (
                      <SunIcon className="h-5 w-5 text-amber-300" />
                    ) : (
                      <MoonIcon className="h-5 w-5 text-primary" />
                    )}
                  </button>

                  <button
                    onClick={() => {
                      onLogout();
                      setMobileOpen(false);
                    }}
                    className="rounded-lg p-2 text-danger hover:bg-danger/10 border border-transparent"
                    title="Logout"
                  >
                    <ArrowRightOnRectangleIcon className="h-5 w-5" />
                  </button>
                </div>
              </nav>
            </div>
          )}

          <main className="flex-1 px-4 py-8 lg:px-10">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
