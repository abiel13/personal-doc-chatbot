import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import React from "react";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  const cookieStore = await cookies();
  const userCookie = cookieStore.get('user');

  if (!userCookie) {
    return redirect('/onboard-user');
  }

  return (
    <div className="relative flex min-h-screen w-full overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[160px]" />
        <div className="absolute -bottom-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-[200px]" />
        <div className="absolute bottom-[30%] left-[-12%] h-80 w-80 rounded-full bg-emerald-400/10 blur-[140px]" />
      </div>

      <Sidebar />

      <section className="relative flex min-h-screen flex-1 flex-col border-l border-white/5 bg-slate-950/60 backdrop-blur-2xl">
        <Header />
        <main className="relative flex-1 overflow-y-auto px-5 pb-12 pt-6 md:px-10 md:pt-8">
          {children}
        </main>
      </section>
    </div>
  );
};

export default DashboardLayout;
