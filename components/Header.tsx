import { UserButton } from "@clerk/nextjs";
import React from "react";

const Header = () => {
  return (
    <div className="bg-[#f7f5ff] flex py-5 pr-[2rem] justify-end dark:bg-[#1c1c22]  ">
      <div className="w-fit">
        {/* <UserButton /> */}
      </div>
    </div>
  );
};

export default Header;
