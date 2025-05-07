import {Button, Text} from "../../components";
import React, {Suspense} from "react";

const data = [
  {title: "New Arrivals", text: "SHOP THE LATEST"},
  {title: "Best-Sellers", text: "SHOP YOUR FAVORITES"},
  {title: "The Holiday Outfit", text: "SHOP OCCASION"},
];
// aspect-square
export default function LandingListNewArrivals() {
  return (
    <div className="w-full container mx-auto px-4 flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:justify-center">
      <Suspense fallback={<div>Loading feed...</div>}>
        {data.map((d, index) => (
          <div
            key={d.title}
            className="w-full sm:w-[26rem] aspect-[3/4] flex flex-col items-center justify-center gap-4 bg-cover bg-no-repeat px-4 py-16 sm:px-8 sm:py-20"
            style={{ backgroundImage: `url(/images/img__${index}.png)` }}
          >
            <Text
              size="text8xl"
              as="p"
              className="text-white text-[2.25rem] sm:text-[2.38rem] md:text-[2.5rem] font-normal tracking-tight"
            >
              {d.title}{index}
            </Text>
            <Button
              size="xl"
              shape="square"
              className="mt-6 px-6 py-3 sm:px-10 sm:py-5 border border-white text-white font-medium tracking-wide hover:bg-white hover:text-black transition"
            >
              {d.text}
            </Button>
          </div>
        ))}
      </Suspense>
    </div>
  );
}
