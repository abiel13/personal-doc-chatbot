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
    <aside className="sticky left-0 top-0 hidden h-screen w-[270px] flex-col justify-between border-r border-white/5 bg-slate-950/75 px-6 py-8 backdrop-blur-2xl md:flex">
      <div className="space-y-10">
        <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 px-4 py-4 shadow-lg shadow-emerald-500/10">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-slate-950 font-semibold">
            PDC
          </div>
          <div>
            <p className="text-base font-semibold text-white">Personal Doc</p>
            <p className="text-xs uppercase tracking-[0.35em] text-emerald-200">Chatbot</p>
          </div>
        </div>

        <div className="space-y-8">
          {Object.entries(groupedRoutes).map(([section, routes]) => (
            <div key={section} className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.4em] text-slate-400">{section}</p>
              <nav className="flex flex-col gap-2">
                {routes.map((route, index) => {
                  const isActive = pathname === route.path;
                  return (
                    <Link
                      key={index}
                      href={route.path}
                      className={`group flex items-center justify-between rounded-2xl px-4 py-3 text-sm capitalize transition`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-9 w-9 items-center justify-center rounded-xl border text-slate-300 transition ${isActive
                              ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-200"
                              : "border-white/5 bg-white/5 group-hover:border-emerald-400/30 group-hover:text-emerald-200"
                            }`}
                        >
                          <route.Icon size={18} />
                        </span>
                        <span
                          className={`font-medium transition ${isActive ? "text-white" : "text-slate-300 group-hover:text-emerald-100"
                            }`}
                        >
                          {route.name}
                        </span>
                      </div>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500 shadow-[0_0_10px_rgba(16,185,129,0.7)]" />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300">
          <p className="font-semibold text-white">Need a hand?</p>
          <p className="mt-1 text-[11px] text-slate-400">
            Our team can help connect new data sources or tune your copilot.
          </p>
          <button className="mt-3 w-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-500 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/30 transition hover:shadow-emerald-400/50">
            Book onboarding
          </button>
        </div>
        <ModeToggle />
        <div className="text-center text-[11px] uppercase tracking-[0.3em] text-slate-500">
          © {new Date().getFullYear()} PDC
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
