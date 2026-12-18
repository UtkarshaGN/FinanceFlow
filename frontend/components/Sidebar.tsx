"use client";
import { SIDEBAR_CONSTANTS } from "@/utils/constant";
import { CircleDollarSign } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

function Sidebar() {
  const pathname = usePathname();

  if(pathname ==='/login' || pathname==='/signup'){
    return null
  }

  return (
    <>
      <div className="bg-amber-300 w-1/5 min-h-screen shrink-0 p-6">
        <div className="flex items-center gap-3">
          <CircleDollarSign />
          <span className="text-white font-semibold">FinanceFlow</span>
        </div>

        <div>
          {SIDEBAR_CONSTANTS.map((item) => {
            const { icon: Icon, title, id } = item;
            const isActive = id === pathname;
            return (
              <Link
                href={id}
                key={id}
                className={`flex items-center gap-3 py-3 px-3 cursor-pointer
                ${isActive ? "font-semibold bg-blue-100 text-blue-600" : "text-gray-600"}`}
              >
                <Icon className="w-5 h-5 "></Icon>
                <span>{title}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
export default Sidebar;
