import { Text } from "../../components";
import React from "react";

export default function BlogStackviewOne() {
  return (
    <div className="relative h-[17.00rem] md:h-auto">
      <div className="mt-[0.38rem] h-[0.88rem] flex-1 bg-[#262626]" />
      <div className="absolute bottom-0 left-0 right-0 top-0 m-auto flex h-full flex-1 flex-col items-start">
        <Text
          as="h1-jumbo"
          className="text-[10.00rem] font-semibold !text-[#000000] md:text-[3.00rem]"
        >
          everworld
        </Text>
        <Text
          size="text5xl"
          as="p"
          className="relative mt-[-1.13rem] text-[1.50rem] font-normal leading-[2.06rem] !text-[#000000] md:text-[1.38rem]"
        >
          We’re on a mission to clean up a dirty industry.
          <br />
          These are the people, stories, and ideas that will help us{" "}
          <span className="text-[#0061ff]">get</span> there.
        </Text>
      </div>
    </div>
  );
}
