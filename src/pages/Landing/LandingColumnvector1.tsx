import { Img, Text } from "../../components";
import React from "react";

export default function LandingColumnvector1() {
  return (
    <div className="mt-[5.63rem] flex flex-col gap-[0.75rem] px-[2.63rem] md:px-[1.25rem]">
      <div className="flex flex-col items-center gap-[1.13rem] border-t border-solid border-[#262626] px-[3.38rem] md:px-[1.25rem]">
        <Text
          size="text7xl"
          as="p"
          className="mt-[5.13rem] text-[2.00rem] font-normal md:text-[1.88rem] sm:text-[1.75rem]"
        >
          Everlane On You
        </Text>

        <div className="flex flex-col items-center self-stretch px-[3.50rem] md:px-[1.25rem]">
          <Text
            size="textxl"
            as="p"
            className="text-[0.88rem] font-normal tracking-[0.06rem]"
          >
            Share your latest look with{" "}
            <span className="font-semibold">#EverlaneOnYou</span> for a chance
            to be featured.
          </Text>
          <Text
            size="textxl"
            as="p"
            className="text-[0.88rem] font-normal tracking-[0.06rem] underline"
          >
            Add Your Photo
          </Text>
        </div>
      </div>

      <div className="flex items-center justify-center px-[0.75rem]">
        <div className="flex-1 py-[1.25rem]">
          <Img
            src="images/img_vector1.svg"
            loading="lazy"
            alt="Vector1"
            className="h-[1.50rem]"
          />
          <img
            src="images/img_vector_gray_900.svg"
            loading="lazy"
            alt="Vector Eleven"
            className="h-[1.50rem]"
          />
        </div>
      </div>
    </div>
  );
}
