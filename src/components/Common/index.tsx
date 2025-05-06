import { Img, Text, Heading, Button } from "./..";
import React from "react";

interface Props {
  className?: string;
}

export default function Common({ ...props }: Props) {
  return (
    <div
      {...props}
      className={`${props.className} flex flex-col w-full gap-[0.63rem]`}
    >
      <div className="relative h-[24.50rem] content-center self-stretch">
        <Img
          src="images/img_image_392x328.png"
          alt="Image"
          className="h-[24.50rem] w-full flex-1 object-cover"
        />
        <Button
          shape="square"
          className="absolute left-[-0.50rem] top-[-0.50rem] m-auto min-w-[3.63rem] px-[0.25rem] font-sans tracking-[0.00rem]"
        >
          30% Off
        </Button>
      </div>

      <div className="flex flex-col gap-[0.63rem] self-stretch">
        <div className="flex flex-col items-start gap-[0.13rem]">
          <div className="flex self-stretch py-[0.50rem]">
            <Text
              as="p"
              className="text-[0.75rem] font-normal tracking-[0.00rem]"
            >
              The Cloud Relaxed Cardigan
            </Text>
          </div>
          <div className="flex flex-1 flex-wrap justify-end">
            <Text
              as="p"
              className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#737373] line-through"
            >
              $188
            </Text>
            <Heading
              as="p"
              className="text-[0.75rem] font-semibold tracking-[0.00rem] !text-[#262626]"
            >
              $132
            </Heading>
          </div>
        </div>

        <Text
          as="p"
          className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#737373]"
        >
          Black
        </Text>

        <div className="flex gap-[0.63rem]">
          <Img
            src="images/img_contrast.svg"
            alt="Image"
            className="h-[1.25rem] w-[1.25rem]"
          />
          <Img
            src="images/img_play_gray_800_02.svg"
            alt="Image"
            className="h-[1.25rem] w-[1.25rem]"
          />
          <Img
            src="images/img_play_gray_600_01.svg"
            alt="Black"
            className="h-[1.25rem] w-[1.25rem]"
          />
          <Img
            src="images/img_play_gray_900_02.svg"
            alt="Black"
            className="h-[1.25rem] w-[1.25rem]"
          />
        </div>
      </div>
    </div>
  );
}
