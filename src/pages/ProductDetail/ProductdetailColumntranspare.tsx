import { Text, Img, Heading } from "../../components";
import React, { Suspense } from "react";

const data = [
  {
    materials47Nine: "images/img_5df324cf_f25e.svg",
    price: (
      <>
        Materials
        <br />
        $47.96
      </>
    ),
  },
  {
    materials47Nine: "images/img_7d9e63aa_9218.svg",
    price: (
      <>
        Hardware
        <br />
        $5.74
      </>
    ),
  },
  {
    materials47Nine: "images/img_d653de5f_c8c1.svg",
    price: (
      <>
        Labor
        <br />
        $13.75
      </>
    ),
  },
  {
    materials47Nine: "images/img_de1df358_7dc8.svg",
    price: (
      <>
        Duties
        <br />
        $8.09
      </>
    ),
  },
  {
    materials47Nine: "images/img_ce8a6105_9242.svg",
    price: (
      <>
        Transport
        <br />
        $1.53
      </>
    ),
  },
];

export default function ProductdetailColumntranspare() {
  return (
    <div className="flex flex-col items-center gap-[2.50rem] px-[3.50rem] md:px-[1.25rem]">
      <div className="flex w-[52%] flex-col items-center gap-[1.00rem] md:w-full">
        <Heading
          size="heading5xl"
          as="h2"
          className="text-[1.50rem] font-semibold !text-[#262626] md:text-[1.38rem]"
        >
          Transparent Pricing
        </Heading>
        <Text
          size="textxl"
          as="p"
          className="self-stretch text-center text-[0.88rem] font-normal leading-[1.00rem] tracking-[0.06rem]"
        >
          We publish what it costs us to make every one of our products...
        </Text>
      </div>
      <div className="flex w-[50%] gap-[3.00rem] md:w-full md:flex-col">
        <Suspense fallback={<div>Loading feed...</div>}>
          {data.map((d, index) => (
            <div
              key={"listmaterials47" + index}
              className="flex w-[5.50rem] flex-col items-center gap-[0.75rem]"
            >
              <Img
                src={d.materials47Nine}
                alt="Materials47Nine"
                className="h-[3.63rem] w-[3.63rem]"
              />
              <Text
                as="p"
                className="text-center text-[0.75rem] font-normal leading-[1.00rem] tracking-[0.00rem]"
              >
                {d.price}
              </Text>
            </div>
          ))}
        </Suspense>
      </div>
    </div>
  );
}
