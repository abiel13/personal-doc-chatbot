import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import React from "react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="bg-white relative flex  w-screen  h-screen overflow-hidden">
      <Sidebar />
      <section className=" w-full flex-1">
        <Header />
        <main>{children}</main>
      </section>
    </div>
  );
};

export default DashboardLayout;
