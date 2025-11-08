import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-500/20 blur-[140px]" />
        <div className="absolute bottom-[-20%] right-[-10%] h-[480px] w-[480px] rounded-full bg-cyan-500/15 blur-[160px]" />
        <div className="absolute top-1/3 left-[-10%] h-64 w-64 rounded-full bg-emerald-400/15 blur-[120px]" />
      </div>

      <div className="relative z-10 flex w-full max-w-6xl justify-center px-6 py-12 md:px-10 md:py-16">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
