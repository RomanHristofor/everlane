import React from "react";
import BurgerIcon from "./BurgerIcon";

const menuItems = [
  { label: "Women", href: "#" },
  { label: "Men", href: "#" },
  { label: "About", href: "#" },
  { label: "Everworld Stories", href: "#" },
  { label: "Search", href: "#" },
  { label: "Profile", href: "#" },
  { label: "Cart", href: "#" },
];

interface Props {
  isOpen: boolean;
  toggleMenu: () => void;
}

export default function MobileDrawerMenu({ isOpen, toggleMenu }: Props) {
  return (
    <>
      {!isOpen && <BurgerIcon isOpen={isOpen} onClick={toggleMenu} />}
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-40 transition-opacity duration-300 z-40 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleMenu}
      />

      {/* Side Drawer */}
      <div
        className={`fixed top-0 left-0 h-full w-[80%] max-w-[320px] bg-white shadow-lg z-50 transition-transform duration-300 transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:hidden`}
      >
        <div className="flex justify-between items-center p-4 border-b border-gray-200">
          <button onClick={toggleMenu} className="flex items-center gap-2">
            <svg className="w-6 h-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
            <span>Close</span>
          </button>
        </div>

        <nav className="p-4 flex flex-col gap-4">
          {menuItems.map((item) => (
            <a key={item.label} href={item.href} className="text-lg text-black">
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
