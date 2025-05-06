import { Text, Img } from "../../components";
import React, { Suspense } from "react";

const data = [
  { shirtsOne: "images/img_image.png", shirtsTwo: "SHIRTS" },
  { shirtsOne: "images/img_image_262x212.png", shirtsTwo: "DENIM" },
  { shirtsOne: "images/img_image_1.png", shirtsTwo: "TEES" },
  { shirtsOne: "images/img_image_2.png", shirtsTwo: "PANTS" },
  { shirtsOne: "images/img_image_3.png", shirtsTwo: "SWEATERS" },
  { shirtsOne: "images/img_image_4.png", shirtsTwo: "OUTERWEAR" },
];

export default function LandingColumnShop() {
  return (
    <div className="flex flex-col items-center gap-[1.50rem]">
      <Text
        size="text5xl"
        as="p"
        className="text-[1.50rem] font-normal md:text-[1.38rem]"
      >
        Shop by Category
      </Text>

      <div className="flex gap-[0.50rem] self-stretch md:flex-col">
        <Suspense fallback={<div>Loading feed...</div>}>
          {data.map((d) => (
            <div
              key={d.shirtsOne}
              className="flex w-[18rem] flex-col items-center gap-[0.75rem] md:px-[1.25rem]"
            >
              <Img
                src={d.shirtsOne}
                alt="Shirts"
                className="h-[24rem] w-full object-cover md:h-auto"
              />
              <Text
                size="textxl"
                as="p"
                className="text-[0.88rem] font-normal tracking-[0.06rem] underline"
              >
                {d.shirtsTwo}
              </Text>
            </div>
          ))}
        </Suspense>
      </div>
    </div>
  );
}
