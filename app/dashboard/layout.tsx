import Sidebar from "@/components/Sidebar";
import React from "react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="bg-white relative flex  w-screen h-screen">
      <Sidebar />
      <section className="h-screen w-full flex-1">{children}</section>
    </div>
  );
};

export default DashboardLayout;
