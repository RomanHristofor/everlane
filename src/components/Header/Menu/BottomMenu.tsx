import {Text} from "../..";
import React from "react";

interface Props {
  className?: string;
}

const subMenu = [
  { label: "Holiday Gifting", href: "#" },
  { label: "New Arrivals", href: "#" },
  { label: "Best Sellers", href: "#" },
  { label: "Clothing", href: "#" },
  { label: "Tops & Sweaters", href: "#" },
  { label: "Pants & Jeans", href: "#" },
  { label: "Outerwear", href: "#" },
  { label: "Shoes & Bags", href: "#" },
  { label: "Sale", href: "#", isHighlighted: true },
];


export default function BottomMenu({...props}: Props) {
  return (
    <nav className="block md:hidden">
      <ul className="flex flex-nowrap justify-center gap-6 text-xs tracking-wider text-[#262626] px-4 md:px-10">
        {subMenu.map((item) => (
          <li key={item.label} className="whitespace-nowrap px-4 py-3">
            <a href={item.href}>
              <Text
                className={`text-xs font-normal tracking-wider ${
                  item.isHighlighted ? "text-[#d0021b]" : ""
                }`}
              >
                {item.label}
              </Text>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
