import React from "react";
import {Img} from "../../Img";

const rightMenu = [
  { label: "search", href: "#", icon: "svg/img_magnifyingglass.svg" },
  { label: "profile", href: "#", icon: "svg/img_lock.svg" },
  { label: "cart", href: "#", icon: "svg/img_shoppingcartsimple.svg" },
];

export default function RightMenu() {
  return (
    <div className="hidden md:flex items-center gap-5">
      {rightMenu.map(({label, href, icon}, idx) => (
        <a href={href} key={label}>
          <Img
            src={icon}
            alt={label}
            className="h-4 w-4"
          />
        </a>
      ))}
    </div>
  )
}