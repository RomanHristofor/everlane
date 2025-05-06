import { Text, Heading, Img } from "./..";
import React from "react";

interface Props {
  className?: string;
}

export default function Common1({ ...props }: Props) {
  return (
    <div
      {...props}
      className={`${props.className} flex flex-col w-[14.63rem] gap-[0.63rem]`}
    >
      <Img
        src="images/img_image_392x234.png"
        alt="Image"
        className="h-[24.50rem] w-full object-cover"
      />
      <div className="flex flex-col items-start gap-[0.13rem] self-stretch">
        <div className="flex justify-between gap-[1.25rem] self-stretch py-[0.50rem]">
          <Text
            as="p"
            className="text-[0.75rem] font-normal tracking-[0.00rem]"
          >
            The Waffle Long-Sleeve Crew
          </Text>
        </div>
        <div className="flex flex-wrap">
          <Text
            as="p"
            className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#737373] line-through"
          >
            $60
          </Text>
          <Heading
            as="p"
            className="text-[0.75rem] font-semibold tracking-[0.00rem] !text-[#262626]"
          >
            $60
          </Heading>
        </div>
        <Text
          as="p"
          className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#737373]"
        >
          Bone
        </Text>
      </div>
    </div>
  );
}
