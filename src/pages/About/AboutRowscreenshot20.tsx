import { Text, Heading, Img } from "../../components";
import React from "react";

export default function AboutRowscreenshot20() {
  return (
    <div className="flex md:flex-col">
      <Img
        src="images/img_screenshot_2023_11_30.png"
        alt="Screenshot2023"
        className="h-[41.25rem] w-[50%] object-contain md:w-full"
      />
      <div className="flex flex-1 flex-col items-center justify-center gap-[0.63rem] px-[3.50rem] py-[15.38rem] md:self-stretch md:p-[1.25rem]">
        <div className="flex flex-col items-start self-stretch">
          <Heading
            as="h2"
            className="text-[0.75rem] font-semibold tracking-[0.00rem]"
          >
            OUR PRICES
          </Heading>
          <Text
            size="text8xl"
            as="p"
            className="text-[2.50rem] font-normal tracking-[0.00rem] !text-[#000000] md:text-[2.38rem] sm:text-[2.25rem]"
          >
            Radically Transparent.
          </Text>
        </div>
        <Text
          size="textxl"
          as="p"
          className="w-[94%] text-[0.88rem] font-normal leading-[1.00rem] tracking-[0.06rem] !text-[#000000] md:w-full"
        >
          We believe our customers have a right to know how much their clothes
          cost to make. We reveal the true costs behind all of our products—from
          materials to labor to transportation—then offer them to you, minus the
          traditional retail markup.
        </Text>
      </div>
    </div>
  );
}
