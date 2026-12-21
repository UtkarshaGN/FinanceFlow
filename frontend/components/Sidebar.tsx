
"use client";

import { SIDEBAR_CONSTANTS } from "@/utils/constant";
import { CircleDollarSign, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Sidebar() {
  const pathname = usePathname();

  if (pathname === "/login" || pathname === "/signup") {
    return null;
  }

  return (
    <aside className="bg-slate-900 text-white w-16 sm:w-20 lg:w-64 min-h-screen shrink-0 px-2 sm:px-3 lg:px-5 py-6">

      {/* Logo */}
      <div className="flex items-center justify-center lg:justify-start gap-3 mb-10">
        <CircleDollarSign className="w-7 h-7 shrink-0 text-teal-400" />

        <span className="hidden lg:block text-xl font-semibold">
          FinanceFlow
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        {SIDEBAR_CONSTANTS.map((item) => {
          const { icon: Icon, title, id } = item;
          const isActive = id === pathname;

          return (
            <Link
              href={id}
              key={id}
              title={title}
              aria-label={title}
              className={`flex items-center justify-center lg:justify-start gap-3 py-3 px-3 rounded-lg transition-colors
                ${
                  isActive
                    ? "bg-teal-500/15 text-teal-400 font-semibold"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
            >
              <Icon className="w-5 h-5 shrink-0" />

              <span className="hidden lg:block">
                {title}
              </span>
            </Link>
          );
        })}
      </nav>
{/* Logout */}
      <Link
        href="/"
        title="Logout"
        aria-label="Logout"
        className="flex items-center justify-center lg:justify-start gap-3 py-3 px-3 mt-8 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
      >
        <LogOut className="w-5 h-5 shrink-0" />

        <span className="hidden lg:block">
          Logout
        </span>
      </Link>
    </aside>
  );
}

export default Sidebar;
