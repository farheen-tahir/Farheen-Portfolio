"use client";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Link from "next/link";

const links = ["About Me", "Skills", "Projects", "Contact Me"];

export default function Navbar() {
  return (
    <header className="max-w-6xl mx-auto flex items-center justify-between py-6 px-6">
      <span className="font-bold text-xl">Farheen.tahir</span>

      {/* Desktop Menu */}
      <nav className="hidden md:flex gap-10">
        {links.map((item) => (
          <Link
            key={item}
            href={`/${item.toLowerCase().replace(/ /g, "")}`}
            className="hover:opacity-60 transition"
          >
            {item}
          </Link>
        ))}
      </nav>

      {/* Resume Button */}
      <Link
        href="/resume"
        className="hidden md:block border px-4 py-2 rounded-lg text-sm font-medium bg-black text-white"
      >
        Resume
      </Link>

      {/* Mobile Menu */}
      <Sheet>
        <SheetTrigger className="md:hidden">
          <Menu />
        </SheetTrigger>
        <SheetContent side="right">
          <div className="flex flex-col gap-6 mt-10 text-lg">
            {links.map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(/ /g, "")}`}
              >
                {item}
              </Link>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
