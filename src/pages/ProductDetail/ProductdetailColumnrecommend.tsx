import { Heading } from "../../components";
import Common1 from "../../components/Common1";
import React, { Suspense } from "react";

export default function ProductdetailColumnrecommend() {
  return (
    <div className="flex flex-col items-start gap-[0.50rem] pl-[12.25rem] pr-[3.50rem] md:px-[1.25rem]">
      <Heading
        size="heading2xl"
        as="h2"
        className="text-[1.00rem] font-semibold tracking-[0.00rem] !text-[#262626]"
      >
        Recommended Products
      </Heading>
      <div className="flex w-[88%] gap-[1.50rem] md:w-full md:flex-col">
        <Suspense fallback={<div>Loading feed...</div>}>
          {[...Array(4)].map((_, index) => (
            <Common1 key={"listthewafflelo" + index} />
          ))}
        </Suspense>
      </div>
    </div>
  );
}
