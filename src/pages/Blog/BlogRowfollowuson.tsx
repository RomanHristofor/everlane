import { Button, Heading } from "../../components";
import React from "react";

export default function BlogRowfollowuson() {
  return (
    <div className="self-stretch">
      <div className="flex flex-col items-start justify-center gap-[2.00rem] bg-[#000000] py-[5.63rem] pl-[3.75rem] pr-[3.50rem] md:p-[1.25rem]">
        <Heading
          size="heading9xl"
          as="h3"
          className="text-[3.38rem] font-semibold !text-[#ffffff] md:text-[2.88rem] sm:text-[2.50rem]"
        >
          Follow us on social for more
        </Heading>
        <Button
          size="3xl"
          className="min-w-[15.00rem] rounded-lg px-[2.13rem] font-['Maison_Neue'] font-semibold tracking-[0.00rem] !text-[#000000] sm:px-[1.25rem]"
        >
          @Everlane Instagram
        </Button>
      </div>
    </div>
  );
}
