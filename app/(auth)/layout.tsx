import Image from "next/image";
import React from "react";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className=" inset-0 h-full w-full absolute">
        <Image
          src="/beautiful.jpg"
          alt="bg-image"
          fill
          objectFit="cover"
          priority
        />
      </div>

      {/* Foreground content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default AuthLayout;
