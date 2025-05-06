import { Text, Heading, Img } from "../../components";
import React from "react";

export default function LandingRowcomplimentar() {
  return (
    <div className="mt-[5.63rem] flex items-center justify-center px-[3.50rem] md:flex-col md:px-[1.25rem]">
      <div className="flex w-[28%] flex-col gap-[1.25rem] md:w-full">
        <Img
          src="images/img_image_78x78.png"
          alt="Image"
          className="ml-[6.88rem] h-[4.88rem] w-[4.88rem] object-cover md:ml-0"
        />
        <div className="flex flex-col items-start gap-[0.25rem]">
          <Heading
            size="headingxl"
            as="h1"
            className="ml-[4.25rem] text-[0.88rem] font-semibold tracking-[0.00rem] !text-[#262626] md:ml-0"
          >
            Complimentary Shipping
          </Heading>
          <Text
            size="textxl"
            as="p"
            className="self-stretch text-center text-[0.88rem] font-normal leading-[1.00rem] tracking-[0.06rem]"
          >
            <span className="text-[#00cc66]">Enjoy</span> free shipping on{" "}
            <span className="text-[#00ccff]">U.S.</span> orders over{" "}
            <span className="text-[#262626] font-bold">$100</span>.
          </Text>
        </div>
      </div>

      <div className="flex w-[32%] flex-col items-center gap-[0.25rem] px-[3.50rem] md:w-full md:px-[1.25rem]">
        <div className="flex flex-col items-center gap-[1.25rem]">
          <Img
            src="images/img_image_9.png"
            alt="Image"
            className="mx-[1.75rem] h-[4.88rem] w-[4.88rem] object-cover md:mx-0"
          />
          <Heading
            size="headingxl"
            as="h2"
            className="text-[0.88rem] font-semibold tracking-[0.00rem] !text-[#262626]"
          >
            Consciously Crafted
          </Heading>
        </div>
        <Text
          size="textxl"
          as="p"
          className="self-stretch text-center text-[0.88rem] font-normal leading-[1.00rem] tracking-[0.06rem]"
        >
          <span className="text-[#00cc66]">Designed</span> with you and the
          planet in <span className="text-[#00ccff]">mind</span>.
        </Text>
      </div>

      <div className="flex w-[26%] flex-col items-end gap-[1.25rem] self-start px-[1.38rem] md:w-full sm:px-[1.25rem]">
        <Img
          src="images/img_image_10.png"
          alt="Image"
          className="mr-[5.50rem] h-[4.88rem] w-[4.88rem] object-cover md:mr-0"
        />
        <div className="flex flex-col items-end self-stretch">
          <Heading
            size="headingxl"
            as="h3"
            className="mr-[5.25rem] text-[0.88rem] font-semibold tracking-[0.00rem] !text-[#262626] md:mr-0"
          >
            Come Say Hi
          </Heading>
          <Text
            size="textxl"
            as="p"
            className="text-[0.88rem] font-normal tracking-[0.06rem]"
          >
            We have 11 stores across the{" "}
            <span className="text-[#00ccff]">U.S.</span>
          </Text>
        </div>
      </div>
    </div>
  );
}
