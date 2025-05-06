import { Button, Text } from "../../components";
import React from "react";

export default function LandingGreenBlock() {
  return (
    <div className="mt-[5.63rem] px-[2.63rem] md:px-[1.25rem]">
      <div className="flex h-[17.50rem] flex-col items-center justify-center bg-[url(/public/images/img_3.png)] bg-cover bg-no-repeat px-[3.50rem] py-[4.25rem] md:h-auto md:p-[1.25rem]">
        <Text
          size="text2xl"
          as="p"
          className="text-[2.00rem] font-normal !text-[#ffffff] md:text-[1.88rem] sm:text-[1.75rem]"
        >
          We’re on a Mission To Clean Up the Industry
        </Text>
        <Text
          size="text2xl"
          as="p"
          className="mt-[0.25rem] text-[1.00rem] font-normal tracking-[0.00rem] !text-[#ffffff]"
        >
          Read about our progress in our latest Impact Report.
        </Text>
        <Button
          size="xl"
          shape="square"
          className="mt-[2.25rem] px-12 py-5 border border-white text-white font-medium tracking-[0.06rem] hover:bg-white hover:text-black transition"
        >
          LEARN MORE
        </Button>
      </div>
    </div>
  );
}
