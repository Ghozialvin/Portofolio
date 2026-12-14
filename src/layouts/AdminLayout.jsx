import React, { useState } from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  FolderKanban,
  Award,
  User,
  Wrench,
  GraduationCap,
  Mail,
  LogOut,
  ExternalLink,
  Sun,
  Moon,
  Sparkles,
  Menu,
  X,
  Layers,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useToast } from "@/components/common/Toast";
import { useSeo } from "@/hooks/useSeo";

const navTabs = [
  { id: "projects", label: "Projects", icon: FolderKanban, path: "/admin" },
  { id: "certificates", label: "Certificates", icon: Award, path: "/admin/certificates" },
  { id: "profile", label: "Profile & Bio", icon: User, path: "/admin/profile" },
  { id: "skills", label: "Skills & Tools", icon: Wrench, path: "/admin/skills" },
  { id: "timeline", label: "Experience & Education", icon: GraduationCap, path: "/admin/timeline" },
  { id: "messages", label: "Inbox Messages", icon: Mail, path: "/admin/messages" },
];

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { addToast } = useToast();
  useSeo({ title: "Admin | Ghozi Alvin Karim - Portfolio", noindex: true });
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      addToast("Berhasil keluar dari admin panel", "info");
      navigate("/admin/login");
    } catch {
      addToast("Gagal logout", "error");
    }
  };

  const isActive = (path) => {
    if (path === "/admin") {
      return location.pathname === "/admin" || location.pathname === "/admin/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row">
      {/* Mobile Top Navbar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-slate-900 border-b border-slate-800 sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center text-white font-black text-sm">
            GA
          </div>
          <span className="font-bold text-sm tracking-tight text-white">Portfolio CMS</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-xl"
            title="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 rounded-xl"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-slate-900/95 md:bg-slate-900 border-r border-slate-800 flex flex-col justify-between p-5 transition-transform duration-300 backdrop-blur-lg ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="space-y-6">
          {/* Brand Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center text-white font-black shadow-lg shadow-violet-600/30">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h1 className="font-extrabold text-sm tracking-tight text-white leading-none">
                  Admin Studio
                </h1>
                <span className="text-[10px] text-violet-400 font-semibold tracking-wider uppercase">
                  CMS Cockpit
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="hidden md:flex p-2 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-800 rounded-xl transition-colors"
              title="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="md:hidden text-slate-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {navTabs.map((tab) => {
              const active = isActive(tab.path);
              const Icon = tab.icon;
              return (
                <Link
                  key={tab.id}
                  to={tab.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? "bg-gradient-to-r from-violet-600/20 to-indigo-600/20 text-violet-300 border border-violet-500/30 shadow-md shadow-violet-600/5 font-bold"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      active ? "text-violet-400" : "text-slate-500"
                    }`}
                  />
                  <span>{tab.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="space-y-3 pt-6 border-t border-slate-800/80">
          {/* Public website link */}
          <Link
            to="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-colors"
          >
            <span className="flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-violet-400" />
              <span>Lihat Web Publik</span>
            </span>
            <ExternalLink className="w-3 h-3 text-slate-500" />
          </Link>

          {/* User info & Logout */}
          <div className="flex items-center justify-between pt-2">
            <div className="min-w-0 pr-2">
              <p className="text-[11px] font-bold text-slate-200 truncate">
                {user?.email || "admin@portfolio.com"}
              </p>
              <span className="text-[9px] text-emerald-400 font-semibold uppercase">
                ● Online (Authenticated)
              </span>
            </div>

            <button
              onClick={handleLogout}
              className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors shrink-0"
              title="Keluar / Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 md:p-8 lg:p-10 bg-slate-950 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
