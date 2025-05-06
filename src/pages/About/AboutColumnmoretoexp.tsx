import { Heading, Img, Text } from "../../components";
import React, { Suspense } from "react";

const data = [
  { ourProducts: "images/img_image_194x320.png", ourproducts1: "Our Products" },
  { ourProducts: "images/img_image_14.png", ourproducts1: "Our Stores" },
  { ourProducts: "images/img_image_15.png", ourproducts1: "Careers" },
];

export default function AboutColumnmoretoexp() {
  return (
    <div className="mt-[4.88rem] flex flex-col items-center gap-[0.75rem] px-[3.50rem] md:px-[1.25rem]">
      <Text
        size="text7xl"
        as="p"
        className="text-[2.00rem] font-normal !text-[#000000] md:text-[1.88rem] sm:text-[1.75rem]"
      >
        More to Explore
      </Text>
      <div className="mx-auto flex w-full max-w-[62.50rem] gap-[1.25rem] md:flex-col">
        <Suspense fallback={<div>Loading feed...</div>}>
          {data.map((d, index) => (
            <div
              key={"aboutTwo" + index}
              className="flex w-[20.00rem] flex-col items-center gap-[0.63rem]"
            >
              <Img
                src={d.ourProducts}
                alt="Our Products"
                className="h-[12.13rem] w-full object-cover md:h-auto"
              />
              <Heading
                size="heading2xl"
                as="h2"
                className="text-[1.00rem] font-semibold tracking-[0.00rem] !text-[#4c4c4b]"
              >
                {d.ourproducts1}
              </Heading>
            </div>
          ))}
        </Suspense>
      </div>
    </div>
  );
}
