import { Img, Heading, Text } from "../../components";
import React from "react";

export default function NavigationRowSix() {
  return (
    <div className="flex justify-center border-t border-solid border-[#dddddc] bg-[#ffffff] p-[3.88rem] md:p-[2.75rem]">
      <div className="flex w-full max-w-[70.00rem] items-start justify-between gap-[1.25rem] md:flex-col">
        <div className="flex flex-1 flex-col items-start gap-[0.88rem]">
          <Heading
            size="heading4xl"
            className="text-[0.63rem] font-semibold tracking-[0.00rem] text-[#737373]"
          >
            Trending
          </Heading>
          <Text
            size="text1xl"
            as="p"
            className="text-[0.88rem] font-normal tracking-[0.06rem]"
          >
            Just In: New Arrivals
          </Text>
          <Text
            size="text1xl"
            as="p"
            className="text-[0.88rem] font-normal tracking-[0.06rem]"
          >
            Everyday Value
          </Text>
          <Text
            size="text1xl"
            as="p"
            className="text-[0.88rem] font-normal tracking-[0.06rem]"
          >
            Gift Cards
          </Text>
          <Text
            size="text1xl"
            as="p"
            className="text-[0.88rem] font-normal tracking-[0.06rem]"
          >
            Rewards
          </Text>
          <Text
            size="text1xl"
            as="p"
            className="text-[0.88rem] font-normal tracking-[0.06rem]"
          >
            Bestsellers
          </Text>
        </div>

        <div className="flex flex-1 items-start justify-center self-center md:flex-col md:self-stretch">
          <div className="flex flex-col gap-[0.75rem]">
            <Heading
              size="heading4xl"
              className="text-[0.63rem] font-semibold tracking-[0.00rem] text-[#737373]"
            >
              Highlights
            </Heading>
            <Text
              size="text1xl"
              as="p"
              className="text-[0.88rem] font-normal tracking-[0.06rem]"
            >
              The Holiday Outfit Edit
            </Text>
            <Text
              size="text1xl"
              as="p"
              className="text-[0.88rem] font-normal tracking-[0.06rem]"
            >
              Giftable Sweaters
            </Text>
            <Text
              size="text1xl"
              as="p"
              className="text-[0.88rem] font-normal tracking-[0.06rem]"
            >
              Uniform Capsule
            </Text>
            <Text
              size="text1xl"
              as="p"
              className="text-[0.88rem] font-normal tracking-[0.06rem]"
            >
              The Terrormer Online Shop
            </Text>
            <Text
              size="text1xl"
              as="p"
              className="text-[0.88rem] font-normal tracking-[0.06rem]"
            >
              Top Rated Men’s Clothing
            </Text>
          </div>
        </div>

        <div className="flex w-[60%] justify-center gap-[2.50rem] self-center md:w-full sm:flex-col">
          <div className="flex h-[6.88rem] w-[46%] items-end justify-center gap-[0.75rem] bg-[url(/public/images/img_4.png)] bg-cover bg-no-repeat p-[0.75rem] md:h-auto sm:w-full">
            <Heading
              size="heading3xl"
              className="text-[1.63rem] font-semibold leading-[2.06rem] text-[#ffffff] md:text-[1.38rem]"
            >
              The Holiday
              <br />
              Outfit Edit
            </Heading>
            <div className="flex items-center gap-[0.75rem]">
              <Img
                src="images/img_arrow_left.svg"
                alt="ArrowLeft"
                className="h-[1.50rem] w-[1.50rem]"
              />
              <Img
                src="images/img_arrow_left.svg"
                alt="ArrowLeft"
                className="h-[1.50rem] w-[1.50rem]"
              />
            </div>
          </div>

          <div className="flex h-[6.88rem] w-[46%] items-end justify-center gap-[0.75rem] bg-[url(/public/images/img_5.png)] bg-cover bg-no-repeat p-[0.75rem] md:h-auto sm:w-full">
            <Heading
              size="heading3xl"
              className="text-[1.63rem] font-semibold leading-[2.06rem] text-[#ffffff] md:text-[1.38rem]"
            >
              Giftable
              <br />
              Sweaters
            </Heading>
            <div className="flex items-center gap-[0.75rem]">
              <Img
                src="images/img_arrow_left.svg"
                alt="ArrowLeft"
                className="h-[1.50rem] w-[1.50rem]"
              />
              <Img
                src="images/img_arrow_left.svg"
                alt="ArrowLeft"
                className="h-[1.50rem] w-[1.50rem]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
