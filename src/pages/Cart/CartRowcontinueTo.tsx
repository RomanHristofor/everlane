import { Heading, Button, Text } from "../../components";
import React from "react";

export default function CartRowcontinueTo() {
  return (
    <div className="mb-[8.88rem]">
      <div className="flex flex-col items-center gap-[2.00rem] bg-[#ffffff] px-[1.25rem] py-[1.88rem] shadow-[0_6px_18px_0_#00000031] sm:py-[1.25rem]">
        <div className="flex justify-center self-stretch">
          <div className="flex flex-1 flex-wrap items-center">
            <Heading
              size="heading2xl"
              as="h2"
              className="text-[1.00rem] font-semibold tracking-[0.00rem]"
            >
              Subtotal
            </Heading>
            <Text
              size="textxl"
              as="p"
              className="text-[0.88rem] font-normal tracking-[0.06rem] !text-[#000000]"
            >
              (2 items)
            </Text>
          </div>
          <Heading
            size="heading2xl"
            as="h3"
            className="text-[1.00rem] font-semibold tracking-[0.00rem]"
          >
            $120
          </Heading>
        </div>

        <Button
          size="xl"
          shape="square"
          className="self-stretch px-[2.13rem] font-['Maison_Neue'] tracking-[0.06rem] text-[#ffffff] sm:px-[1.25rem]"
        >
          CONTINUE TO CHECKOUT
        </Button>

        <Heading
          as="h4"
          className="text-[0.75rem] font-semibold tracking-[0.00rem]"
        >
          Psst, get it now before it sells out.
        </Heading>
      </div>
    </div>
  );
}
