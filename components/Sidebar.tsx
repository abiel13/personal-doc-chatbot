"use client";

import { navroutes } from "@/constants/navItems";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { ModeToggle } from "./ModeToggle";

const Sidebar = () => {
  const pathname = usePathname();

  const groupedRoutes = {
    General: navroutes.filter((r) =>
      ["chat", "documents", "conversations"].includes(r.name.toLowerCase())
    ),
    Account: navroutes.filter((r) =>
      ["settings", "subscription"].includes(r.name.toLowerCase())
    ),
  };

  return (
    <aside className="sticky top-0 left-0 h-screen w-[15%] bg-[#f7f5ff] dark:bg-[#1c1c22] shadow-md px-5 py-6 hidden flex-col justify-between md:flex ">
      {/* Logo */}
      <div>
        <div className="flex items-center gap-4 mb-10">
          <div className="w-14 h-14 bg-black dark:bg-white rounded-full flex items-center justify-center">
            <h3 className="font-bold text-white dark:text-black text-2xl">
              PDC
            </h3>
          </div>
          <h3 className="font-bold text-lg text-gray-800 dark:text-gray-200 leading-tight">
            Personal Doc
            <br />
            Chatbot
          </h3>
        </div>

        {/* Nav Sections */}
        <div className="space-y-8">
          {Object.entries(groupedRoutes).map(([section, routes]) => (
            <div key={section}>
              <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2 px-2">
                {section}
              </p>
              <nav className="flex flex-col gap-2">
                {routes.map((route, index) => {
                  const isActive = pathname === route.path;
                  return (
                    <Link
                      key={index}
                      href={route.path}
                      className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all
                        ${
                          isActive
                            ? "bg-[#e4defb] dark:bg-[#302d42] text-[#4b3ca8] dark:text-white font-semibold"
                            : "text-gray-600 dark:text-gray-300 hover:bg-[#e9e6fd] dark:hover:bg-[#2d2c3c]"
                        }
                      `}
                    >
                      <route.Icon size={20} />
                      <span className="text-sm capitalize">{route.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>
      </div>

      <ModeToggle />
      {/* Footer */}
      <div className="text-xs text-gray-400 dark:text-gray-500 text-center mt-6">
        <p>© {new Date().getFullYear()} PDC</p>
        <p className="text-[10px]">All rights reserved</p>
      </div>
    </aside>
  );
};

export default Sidebar;
