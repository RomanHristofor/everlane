import { Text } from "../../components";
import React from "react";

export default function AboutSectiontwo() {
  return (
    <div className="flex justify-center px-[3.50rem] py-[4.75rem] md:p-[1.25rem]">
      <Text
        size="text8xl"
        as="p"
        className="w-[68%] text-center text-[2.38rem] font-normal leading-[3.31rem] tracking-[0.00rem] !text-[#000000] md:text-[2.25rem] sm:text-[2.13rem]"
      >
        At Everlane, we want the right choice to be as easy as putting on a
        great T–shirt. That’s why we partner with the best, ethical factories
        around the world. Source only the finest materials. And share those
        stories with you—down to the true cost of every product we make. It’s a
        new way of doing things. We call it Radical Transparency.
      </Text>
    </div>
  );
}
