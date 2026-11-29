import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, LogOut, Upload } from "lucide-react";
import Logo from "./Logo";
import { clearSession, getUser } from "../utils/auth";

const linkClass = ({ isActive }) =>
  `inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
    isActive
      ? "bg-brand-50 text-brand-700"
      : "text-slate-600 hover:text-brand-700"
  }`;

export default function AppHeader() {
  const navigate = useNavigate();
  const user = getUser();
  const name = user?.fullName || user?.name || "Account";

  const handleLogout = () => {
    clearSession();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-6">
          <Logo to="/dashboard" />

          <nav className="hidden items-center gap-1 sm:flex">
            <NavLink to="/dashboard" className={linkClass}>
              <LayoutDashboard size={16} />
              Dashboard
            </NavLink>
            <NavLink to="/upload" className={linkClass}>
              <Upload size={16} />
              Resume
            </NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm font-medium text-slate-600 md:block">
            {name}
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
            {name.charAt(0).toUpperCase()}
          </span>
          <button
            onClick={handleLogout}
            aria-label="Log out"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-rose-600"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <nav className="flex gap-1 border-t border-slate-100 px-4 py-2 sm:hidden">
        <NavLink to="/dashboard" className={linkClass}>
          <LayoutDashboard size={16} />
          Dashboard
        </NavLink>
        <NavLink to="/upload" className={linkClass}>
          <Upload size={16} />
          Resume
        </NavLink>
      </nav>
    </header>
  );
}
