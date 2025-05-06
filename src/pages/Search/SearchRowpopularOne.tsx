import { Text, Img } from "../../components";
import React, { Suspense } from "react";

const data = [
  {
    womensSweaters: "images/img_image_340x256.png",
    womens: "Women’s Sweaters",
  },
  { womensSweaters: "images/img_image_11.png", womens: "Women’s Bottom" },
  { womensSweaters: "images/img_image_12.png", womens: "Women’s Boots" },
  { womensSweaters: "images/img_image_13.png", womens: "Men’s Best Sellers" },
];

export default function SearchRowpopularOne() {
  return (
    <div>
      <div className="flex flex-col items-start gap-[0.75rem] border-t border-solid border-[#dddbdc] py-[1.88rem] pl-[9.75rem] pr-[3.50rem] md:px-[1.25rem] sm:p-[1.25rem]">
        <Text
          size="textxl"
          as="p"
          className="text-[0.88rem] font-normal tracking-[0.06rem] !text-[#4c4c4b]"
        >
          Popular Categories
        </Text>
      </div>
      <div className="flex w-[92%] gap-[1.25rem] md:w-full md:flex-col">
        <Suspense fallback={<div>Loading feed...</div>}>
          {data.map((d, index) => (
            <div
              key={"searchTwo" + index}
              className="flex w-[16.00rem] flex-col items-start gap-[0.63rem]"
            >
              <Img
                src={d.womensSweaters}
                alt="Womens Sweaters"
                className="h-[21.25rem] w-full object-cover md:h-auto"
              />
              <Text
                size="text2xl"
                as="p"
                className="text-[1.00rem] font-normal tracking-[0.00rem] !text-[#4c4c4b] underline"
              >
                {d.womens}
              </Text>
            </div>
          ))}
        </Suspense>
      </div>
    </div>
  );
}
