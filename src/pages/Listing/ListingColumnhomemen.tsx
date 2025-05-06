import { Text } from "../../components";
import React from "react";

export default function ListingColumnhomemen() {
  return (
    <div className="mt-[1.00rem] flex flex-col items-start">
      <Text
        as="p"
        className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#737373]"
      >
        Home / Men
      </Text>
      <Text
        size="text7xl"
        as="p"
        className="text-[2.00rem] font-normal !text-[#000000] md:text-[1.88rem] sm:text-[1.75rem]"
      >
        Men’s Clothing & Apparel – New Arrivals
      </Text>
      <Text
        size="text2xl"
        as="p"
        className="text-[1.00rem] font-normal tracking-[0.00rem] !text-[#000000]"
      >
        Featured
      </Text>
    </div>
  );
}
