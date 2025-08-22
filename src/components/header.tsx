"use client"
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
const linkData = [
  {
    path: "/performance",
    name: "Performance",
  },
  {
    path: "/reliability",
    name: "Reliability",
  },
  {
    path: "/scale",
    name: "Scale",
  },
];

// const accessLink = ['/', '/performance', '/reliability', '/scale']
export default function Header() {
  const pathname = usePathname();
//   if(!accessLink.includes(pathname)) return null;
  return (
    <div className="absolute w-full z-10">
      <div className="flex justify-between container mx-auto text-white p-8">
        <Link className="text-3xl font-bold" href="/">
          Home
        </Link>
        <div className="text-xl space-x-4">
          {linkData.map((link) => {
            return (
              <Link
                className={pathname === link.path ? "text-purple-500" : ""}
                key={link.path}
                href={link.path}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
