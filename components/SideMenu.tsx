import React, { FC, useRef, useEffect } from "react";
import Logo from "./Logo";
import { X } from "lucide-react";
import { headerData } from "@/constants/data";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SocialMedia from "./SocialMedia";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const SideMenu: FC<SidebarProps> = ({ isOpen, onClose }) => {
    const pathname = usePathname();
    const sidebarRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
                onClose();
            }
        }

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen, onClose]);

    return (
        <div
            className={`fixed inset-y-0 left-0 z-50 w-full h-screen bg-black/50 text-white/80 shadow-xl transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
            {/* Sidebar content */}
            <div
                ref={sidebarRef}//!hna ndiralha reff ywali ypointi 3liha ki manaclikich 3liha y3ayat close
                className="min-w-72 max-w-96 bg-black h-screen p-10 border-r-2 border-r-shop_btn_dark_green flex flex-col gap-6"
            >
                <div className="flex items-center justify-between">
                    <Logo className="text-white" spanDesign="group-hover:text-white" />
                    <button onClick={onClose} className="hover:text-shop_light_green hoverEffect">
                        <X />
                    </button>
                </div>
                <div className="flex flex-col space-y-3.5 font-semibold tracking-wide">
                    {headerData?.map((item) => (
                        <Link
                            key={item.title}
                            href={item.href}
                            className={`hover:text-primary_blue hoverEffect relative group ${pathname === item.href && "text-primary_blue" }`}
                        >
                            {item.title}
                        </Link>
                    ))}
                    <SocialMedia />
                </div>
            </div>
        </div>
    );
};

export default SideMenu;
