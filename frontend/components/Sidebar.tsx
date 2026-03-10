"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  PlusCircle,
  FileStack,
  BarChart,
  LogOut,
} from "lucide-react";

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  { name: 'New Application', icon: PlusCircle, path: '/new-application' },
  { name: 'Applications', icon: FileStack, path: '/applications' },
  { name: 'Reports', icon: BarChart, path: '/reports' },
];

export default function Sidebar({ active }: { active?: string }) {
  const pathname = usePathname();

  const isActive = (path: string, name: string) =>
    pathname.startsWith(path) || active === name;

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-64 bg-secondary-bg border-r border-white/5 flex flex-col p-6 z-40">
      {/* Logo */}
      <Link href="/dashboard" className="flex items-center gap-2 mb-12">
        <div className="w-8 h-8 bg-primary-accent rounded-lg flex items-center justify-center">
          <span className="text-primary-bg font-bold">C</span>
        </div>
        <span className="text-xl font-bold text-white uppercase tracking-tighter">CreditMind</span>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        <div className="text-[10px] font-bold text-text-main/30 uppercase tracking-[0.2em] mb-4 ml-2">
          Main Menu
        </div>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path, item.name);
          return (
            <Link
              key={item.name}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group ${
                active
                  ? 'bg-primary-accent text-primary-bg border border-primary-accent shadow-[0_0_15px_rgba(102,252,241,0.2)]'
                  : 'text-text-main/60 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon
                className={`w-5 h-5 group-hover:scale-110 transition-transform ${
                  active ? 'text-primary-bg' : 'text-primary-accent'
                }`}
              />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Profile Card */}
      <div className="border-t border-white/5 pt-6">
        <div className="glass-card p-4 rounded-2xl flex items-center gap-3 bg-white/5">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary-accent to-secondary-accent flex items-center justify-center text-primary-bg font-bold text-sm shrink-0">
            S
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white truncate">Sabee</p>
            <p className="text-[10px] text-text-main/50 truncate">Credit Analyst</p>
          </div>
          <Link
            href="/login"
            className="p-2 text-text-main/30 hover:text-red-400 transition-colors"
            title="Sign out"
          >
            <LogOut className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
