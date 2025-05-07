import React from "react";
import {Text} from "../../Text";

const mainMenu = [
  { label: "Women", href: "#" },
  { label: "Men", href: "#" },
  { label: "About", href: "#" },
  { label: "Everworld Stories", href: "#" },
  { label: "Search", href: "#" },
  { label: "Profile", href: "#" },
  { label: "Cart", href: "#" },
];

const DESKTOP = ["Search", "Profile", "Cart"];

interface Props {
  isOpen?: boolean;
}

export default function MainMenu({ isOpen }: Props) {
  return (
    <ul
      className={`
        ${isOpen ? "flex" : "hidden"}
        flex-col
        md:flex md:flex-row
        gap-2 md:gap-6
        px-4 py-3
        text-xs tracking-wider text-[#262626]
      `}
    >
      {mainMenu.map(({label, href}) => {
        const isMobileOnly = DESKTOP.includes(label);

        return (
          <li
            key={label}
            className={`px-2 py-1 ${isMobileOnly ? "md:hidden" : ""}`}
          >
            <a href={href}>
              <Text className="text-xs font-normal tracking-wider">
                {label}
              </Text>
            </a>
          </li>
        );
      })}
    </ul>
  );
}