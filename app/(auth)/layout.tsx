import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return <div className="bg-[#000] w-full h-screen">{children}</div>;
};

export default AuthLayout;
