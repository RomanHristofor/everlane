import React from "react";
import {Button, Text} from "../../components";

export default function MainPoster() {
  return (
    <div className="relative h-[47.38rem] overflow-hidden">
      <img
        src="/images/img_.webp"
        alt="Hero"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
        decoding="async"
        // @ts-ignore
        fetchpriority="high"
      />

      <div
        className="relative z-10 flex flex-col items-start justify-center gap-[1.88rem] h-full px-[1rem] py-[2rem] sm:px-[2rem] sm:py-[4rem] md:px-[9rem] md:py-[16.88rem]">
        <div className="flex flex-col items-start gap-[0.13rem] self-stretch">
          <Text
            size="textxl"
            as="h1"
            className="mt-1 text-[1.5rem] leading-[2rem] text-white font-normal tracking-tight sm:text-[2.25rem] md:text-[2.88rem] md:mt-[0.25rem]"
          >
            Your Cozy Era
          </Text>

          <Text
            size="textxl"
            as="p"
            className="text-white text-[1rem] leading-[1.5rem] text-left sm:text-[1.13rem] sm:leading-[2rem] md:text-[1.5rem] md:leading-[2.68rem]"
          >
            Get peak comfy-chic
            <br/>
            with new winter essentials.
          </Text>
        </div>

        <Button
          size="lg"
          shape="square"
          className="mt-6 px-4 py-2 text-sm border border-white text-white font-medium tracking-wide hover:bg-white hover:text-black transition sm:px-8 sm:py-4 sm:text-base md:px-12 md:py-5"
        >
          SHOP NOW
        </Button>
      </div>
    </div>
  );
}