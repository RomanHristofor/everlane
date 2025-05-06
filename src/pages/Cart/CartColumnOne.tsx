import { Button, Heading, Text, Img } from "../../components";
import Common2 from "../../components/Common2";
import React from "react";

export default function CartColumnOne() {
  return (
    <div className="mb-[2.25rem] self-stretch px-[1.13rem]">
      <div className="flex flex-col items-start gap-[1.00rem]">
        <Heading
          size="heading5xl"
          as="h2"
          className="text-[1.50rem] font-semibold md:text-[1.38rem]"
        >
          Your Cart
        </Heading>

        <div className="flex flex-col gap-[0.75rem] self-stretch">
          <Common2
            className="sm:flex-col"
            order="Small | Black"
            thermoganic={false}
            mediumBlack="(30 off)"
            imageThree={false}
            className="mb-[8.88rem] md:mb-0 sm:flex-col"
          />
        </div>

        <div className="relative mb-[8.88rem] mt-[-7.38rem] flex flex-col items-start gap-[0.50rem]">
          <Heading
            size="headingxl"
            as="h3"
            className="text-[0.88rem] font-semibold tracking-[0.00rem]"
          >
            Before You Go
          </Heading>

          <div className="flex items-center gap-[1.00rem] self-stretch border border-solid border-[#dddddc] p-[0.38rem] sm:flex-col">
            <Img
              src="images/img_image_52.png"
              alt="Image Fifteen"
              className="h-[6.25rem] w-[16%] object-contain sm:w-full"
            />
            <div className="flex flex-1 flex-col gap-[1.63rem] sm:self-stretch">
              <div className="flex flex-col items-start">
                <Text
                  size="textxl"
                  as="p"
                  className="text-[0.88rem] font-normal tracking-[0.06rem] !text-[#000000]"
                >
                  The Good Merino Wool Beanie
                </Text>
                <Text
                  as="p"
                  className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#737373]"
                >
                  One Size | Chambray Blue
                </Text>
              </div>

              <div className="flex items-center justify-between gap-[1.25rem]">
                <Heading
                  as="h4"
                  className="self-end text-[0.75rem] font-semibold tracking-[0.00rem] text-[#262626]"
                >
                  $35
                </Heading>
                <Button
                  size="xl"
                  shape="square"
                  className="min-w-[5.00rem] px-[1.5rem] font-['Maison_Neue'] tracking-[0.06rem] text-[#ffffff] sm:px-[1.25rem]"
                >
                  ADD
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center self-stretch" />
      </div>
    </div>
  );
}
