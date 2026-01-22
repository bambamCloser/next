'use client';
import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";

const links = [
    {
        href: "/performance",
        label: "Performance",
    },
    {
        href: "/reliability",
        label: "Reliability",
    },
    {
        href: "/scale",
        label: "Scale",
    },
]
// const accessLinks = ['/','/performance','/reliability','/scale']

export default function Header(){
    const pathname = usePathname();
    // if (!accessLinks.includes(pathname)){
    //     return null;
    // }
    return (
    <div className="absolute w-full z-10">
        <div className="flex justify-between container mx-auto text-white p-8">
        <Link className="text-3xl font-bold" href="/">Home</Link>
        <div className="text-xl space-x-4 items-center">
            { links.map((link) => (
                <Link key={link.href} href={link.href} className={pathname === link.href ? "text-purple-400" : ""}>{link.label}</Link>
            ))}
        </div>
        </div>
    </div>
    )
}




