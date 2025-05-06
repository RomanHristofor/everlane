import {Button, Text} from "../../components";
import React, {Suspense} from "react";

const data = [
  {newarrivals: "New Arrivals", shopTheLatest: "SHOP THE LATEST"},
  {newarrivals: "Best-Sellers", shopTheLatest: "SHOP YOUR FAVORITES"},
  {newarrivals: "The Holiday Outfit", shopTheLatest: "SHOP OCCASION"},
];

export default function LandingListNewArrivals() {
  return (
    <div className="flex gap-[0.75rem] md:flex-col max-w-[1800px] w-full">
      <Suspense fallback={<div>Loading feed...</div>}>
        {data.map((d, index) => (
          <div
            key={d.newarrivals}
            className="flex w-[33.25rem] aspect-[3/4] flex-col items-center justify-center gap-[1.00rem] bg-cover bg-no-repeat px-[3.50rem] py-[12.63rem] md:h-auto md:p-[1.25rem]"
            style={{backgroundImage: `url(/images/img__${index}.png)`}}
          >
            <Text
              size="text8xl"
              as="p"
              className="text-[2.50rem] font-normal tracking-[0.00rem] !text-[#ffffff] md:text-[2.38rem] sm:text-[2.25rem]"
            >
              {d.newarrivals}{index}
            </Text>
            <Button
              size="xl"
              shape="square"
              className="mt-[2.25rem] px-12 py-5 border border-white text-white font-medium tracking-[0.06rem] hover:bg-white hover:text-black transition"
            >
              {d.shopTheLatest}
            </Button>
          </div>
        ))}
      </Suspense>
    </div>
  );
}
