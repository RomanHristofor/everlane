import { Text, Img, Heading } from "../../components";
import React, { Suspense } from "react";

const data = [
  { carbon: "images/img_image_306x410.png", carbon1: "Carbon Commitment" },
  { carbon: "images/img_image_29.png", carbon1: "Environmental Initiatives" },
  { carbon: "images/img_image_30.png", carbon1: "Better Factories" },
];

export default function BlogColumnourprogre() {
  return (
    <div className="flex flex-col items-start gap-[0.75rem] self-stretch pl-[3.75rem] pr-[3.50rem] md:px-[1.25rem]">
      <Heading
        size="heading9xl"
        as="h2"
        className="text-[3.38rem] font-semibold md:text-[2.88rem] sm:text-[2.50rem]"
      >
        Our Progress
      </Heading>
      <div className="flex gap-[1.50rem] self-stretch md:flex-col">
        <Suspense fallback={<div>Loading feed...</div>}>
          {data.map((d, index) => (
            <div
              key={"blogTwo" + index}
              className="flex w-[25.63rem] flex-col items-start gap-[0.25rem]"
            >
              <Img
                src={d.carbon}
                alt="Carbon"
                className="h-[19.13rem] w-full object-cover md:h-auto"
              />
              <Text
                size="text7xl"
                as="p"
                className="text-[2.00rem] font-normal !text-[#000000] md:text-[1.88rem] sm:text-[1.75rem]"
              >
                {d.carbon1}
              </Text>
            </div>
          ))}
        </Suspense>
      </div>
    </div>
  );
}
