import React from "react";
import Image from "next/image";
import Logo from "@/app/favicon.ico";

export const Footer = () => {
  return (
    <footer className=" text-white  bg-black">
      <div className="max-w-6xl mx-auto flex md:flex-row flex-col items-center justify-between py-8 px-6 ">
        <div className="flex gap-4 items-center">
          <Image src={Logo} alt="logo" width={25} height={25} />
          <span className="font-bold text-xs">Farheen.tahir</span>
        </div>
        <div className="max-sm:mt-4">
          <p className="text-xs">Copyright © 2025 All rights reserved</p>
        </div>
      </div>
    </footer>
  );
};
