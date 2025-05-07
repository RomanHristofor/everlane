import {Text, Img, Heading} from "./..";
import React from "react";

interface Props {
  className?: string;
}

export default function TopBar({...props}: Props) {
  return (
    <div
      className="flex justify-between gap-[1.25rem] self-stretch bg-[#000000] px-[1.88rem] py-[0.38rem] sm:flex-col sm:px-[1.25rem]">
      <div className="flex items-center gap-[0.5rem] md:flex-col">
        <Heading
          as="p"
          className="text-[0.75rem] font-semibold tracking-[0.08rem] text-[#ffffff]"
        >
          Get early access on launches and offers.
        </Heading>
        <Text
          as="p"
          className="text-[0.75rem] font-normal tracking-[0.08rem] text-[#ffffff] underline"
        >
          Sign Up for Texts
        </Text>
        <Img
          src="images/img_arrow_left.svg"
          alt="ArrowLeft"
          className="h-[0.88rem] w-[0.88rem] md:w-full"
        />
      </div>
      <div className="flex items-center gap-[0.75rem]">
        <Img
          src="images/img_group.png"
          alt="image"
          className="h-[0.88rem] object-cover"
        />
        <Text
          as="p"
          className="text-[0.75rem] font-normal tracking-[0.08rem] text-[#ffffff]"
        >
          USD
        </Text>
      </div>
    </div>
  )
}
