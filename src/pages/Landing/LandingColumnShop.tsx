import { Text, Img } from "../../components";
import React, { Suspense } from "react";

const data = [
  { icon: "images/img_image.png", title: "SHIRTS" },
  { icon: "images/img_image_262x212.png", title: "DENIM" },
  { icon: "images/img_image_1.png", title: "TEES" },
  { icon: "images/img_image_2.png", title: "PANTS" },
  { icon: "images/img_image_3.png", title: "SWEATERS" },
  { icon: "images/img_image_4.png", title: "OUTERWEAR" },
];

export default function LandingColumnShop() {
  return (
    <div className="flex flex-col items-center gap-6">
      <Text size="text5xl" as="p" className="text-[1.38rem] font-normal sm:text-[1.5rem]">
        Shop by Category
      </Text>
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-center">
        <Suspense fallback={<div>Loading...</div>}>
          {data.map((d) => (
            <div
              key={d.icon}
              className="flex w-full sm:w-[16rem] flex-col items-center gap-1"
            >
              <Img
                src={d.icon}
                alt="Category"
                className="h-[20rem] sm:h-[20rem] w-full object-cover"
              />
              <Text
                size="textxl"
                as="p"
                className="text-[0.88rem] font-normal tracking-[0.06rem] underline"
              >
                {d.title}
              </Text>
            </div>
          ))}
        </Suspense>
      </div>
    </div>
  );
}
