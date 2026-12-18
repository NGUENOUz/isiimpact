"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Calendar,
  CalendarX,
  Users,
  Menu,
  LogOut,
  LayoutDashboard,
  Video,
  Book,
  Mail,
  MessageCircle,
} from "lucide-react";

const LOGO_URL = "https://res.cloudinary.com/dcsl6xhli/image/upload/v1785512523/isislogo_xuaj2i.png";

const navItems = [
  { href: "/admin", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/admin/webinars", label: "Webinaires", icon: Video },
  { href: "/admin/ebooks", label: "E-books", icon: Book },
  { href: "/admin/email", label: "E-mails", icon: Mail },
  { href: "/admin/agenda", label: "Mes disponibilités", icon: Calendar },
  { href: "/admin/blocked", label: "Dates bloquées", icon: CalendarX },
  { href: "/admin/reservations", label: "Réservations", icon: Users },
  { href: "/admin/whatsapp", label: "WhatsApp", icon: MessageCircle },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-900 text-white flex flex-col transform transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0 lg:static lg:flex`}
      >
        {/* Logo */}
        <div className="p-5 border-b border-gray-800">
          <Link href="/" className="inline-block bg-white rounded-xl p-2">
            <img src={LOGO_URL} alt="ISI Impact" className="h-8 w-auto" />
          </Link>
          <p className="text-[10px] text-gray-500 mt-2 font-bold uppercase tracking-wider">
            Dashboard Admin
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? "bg-[#E30613] text-white"
                    : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-800">
          <Link
            href="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-gray-500 hover:text-white hover:bg-gray-800 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Retour au site
          </Link>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3 ml-auto">
            <div className="w-9 h-9 rounded-full bg-[#E30613] flex items-center justify-center text-white font-black text-sm">
              JG
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-gray-900">Jean Noël Gehy</p>
              <p className="text-[10px] text-gray-500">Administrateur</p>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
