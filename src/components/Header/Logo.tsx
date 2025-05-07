import React from "react";
import {Img} from "../Img";

const LOGO = "svg/img_header_logo.svg";

export default function Logo() {
  return (
    <div className="absolute left-1/2 -translate-x-1/2">
      <Img
        src={LOGO}
        alt="Logo"
        className="h-[0.88rem] w-auto md:w-[7.88rem]"
      />
    </div>
  )
}