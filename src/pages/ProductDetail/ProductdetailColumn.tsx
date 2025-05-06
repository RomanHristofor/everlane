import { Img, Heading, Text, Button, RatingBar } from "../../components";
import EasyReturnsSection from "../../components/EasyReturnsSection";
import React from "react";

export default function ProductdetailColumn() {
  return (
    <div className="w-[28%] md:w-full">
      <div className="flex flex-col items-start gap-[0.25rem] border-b border-solid border-[#f5f4f4]">
        <Text
          as="p"
          className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#737373]"
        >
          Men / outerwear – Jackets & Coats
        </Text>
      </div>
      <div className="mt-[1.00rem] flex flex-col gap-[0.25rem] self-stretch">
        <div className="flex items-start justify-between gap-[1.25rem] sm:flex-col">
          <Heading
            size="headingxl"
            as="h4"
            className="w-[68%] self-center text-[1.50rem] font-normal leading-[2.06rem] text-[#000000] md:text-[1.38rem] sm:w-full"
          >
            The Rowvo Oversized Shirt Jacket
          </Heading>
        </div>
        <div className="flex flex-wrap">
          <Text
            size="text2xl"
            className="text-[1.50rem] font-normal !text-[#737373] line-through md:text-[1.38rem]"
          >
            $328
          </Text>
          <Text
            size="text5xl"
            as="p"
            className="text-[1.50rem] font-normal !text-[#000000] md:text-[1.38rem]"
          >
            $158
          </Text>
        </div>
        <div className="flex items-center gap-[0.63rem]">
          <RatingBar
            value={5}
            isEditable={true}
            size={12}
            className="text-[0.63rem]"
          />
          <Text
            as="p"
            className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#737373]"
          >
            5.0 (2 reviews)
          </Text>
        </div>
      </div>

      <div className="mt-[1.13rem] flex flex-col gap-[0.63rem]">
        <div className="flex flex-wrap gap-[0.75rem]">
          <Heading
            as="h5"
            className="text-[0.75rem] font-semibold tracking-[0.00rem]"
          >
            Color
          </Heading>
        </div>
        <Text
          as="p"
          className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#000000]"
        >
          Black / Olive
        </Text>
        <div className="flex gap-[0.75rem]">
          <Img
            src="images/img_contrast_black_900_32x32.svg"
            alt="Contrast"
            className="h-[2.00rem] w-[2.00rem]"
          />
          <Img
            src="images/img_play_line_900_01.svg"
            alt="Play"
            className="h-[2.00rem] w-[2.00rem]"
          />
        </div>
      </div>

      <div className="mt-[2.25rem] flex flex-col gap-[3.13rem]">
        <div className="flex flex-col gap-[0.63rem]">
          <div className="flex flex-wrap justify-between gap-[1.25rem]">
            <Heading
              as="h2"
              className="text-[0.75rem] font-semibold tracking-[0.00rem]"
            >
              Size
            </Heading>
            <Text
              as="p"
              className="text-[0.75rem] font-normal tracking-[0.00rem] underline"
            >
              Size Guide
            </Text>
          </div>
          <div className="flex gap-[0.81rem]">
            <Button
              size="xl"
              shape="square"
              className="min-w-[2.75rem] px-[0.75rem] font-['Maison_Neue'] tracking-[0.06rem]"
            >
              XS
            </Button>
            <Button
              size="xl"
              shape="square"
              className="min-w-[2.75rem] px-[1.13rem] font-['Maison_Neue'] tracking-[0.06rem]"
            >
              S
            </Button>
            <Button
              size="xl"
              shape="square"
              className="min-w-[2.75rem] px-[1.00rem] font-['Maison_Neue'] tracking-[0.06rem]"
            >
              M
            </Button>
            <Button
              size="xl"
              shape="square"
              className="min-w-[2.75rem] px-[1.13rem] font-['Maison_Neue'] tracking-[0.06rem]"
            >
              L
            </Button>
            <Button
              size="xl"
              shape="square"
              className="min-w-[2.75rem] px-[0.75rem] font-['Maison_Neue'] tracking-[0.06rem]"
            >
              XL
            </Button>
            <Button
              size="xl"
              shape="square"
              className="min-w-[2.75rem] px-[0.75rem] font-['Maison_Neue'] tracking-[0.06rem]"
            >
              XXL
            </Button>
          </div>
        </div>
        <Button
          size="xl"
          shape="square"
          className="self-stretch px-[2.13rem] font-['Maison_Neue'] tracking-[0.06rem] text-[#ffffff] sm:px-[1.25rem]"
        >
          ADD TO BAG
        </Button>
      </div>
      <div className="mt-[2.00rem] flex flex-col gap-[1.50rem] border-t border-solid border-[#dddddc] py-[1.50rem] sm:py-[1.25rem]">
        <div className="flex items-center gap-[1.00rem]">
          <Img
            src="images/img_download.svg"
            alt="Download"
            className="h-[2.13rem] w-[2.13rem]"
          />
          <div className="flex flex-col items-start">
            <Heading
              size="headingxl"
              as="h3"
              className="text-[0.88rem] font-semibold tracking-[0.08rem]"
            >
              Free Shipping
            </Heading>
            <Text
              as="p"
              className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#000000]"
            >
              <span>On all U.S. orders over $100&nbsp;</span>
              <a href="#" className="inline underline">
                Learn more.
              </a>
            </Text>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-[1.50rem]">
        <EasyReturnsSection
          headingText="Send It As A Gift"
          detailsText="Add a free personalized note during checkout."
        />
      </div>

      <div className="flex flex-col items-start gap-[1.00rem] border-t border-solid border-[#dddddc] py-[0.75rem]">
        <Heading
          size="heading2xl"
          as="h4"
          className="mt-[1.75rem] text-[1.00rem] font-semibold tracking-[0.08rem]"
        >
          Part shirt, part jacket, all style.
        </Heading>
        <Text
          size="textxl"
          as="p"
          className="w-full text-[0.88rem] font-normal leading-[1.00rem] tracking-[0.06rem] text-[#000000]"
        >
          Meet your new chilly weather staple. The{" "}
          <strong>Rowvo® Oversized Shirt Jacket</strong> has all the classic
          shirt detailing—collar, cuffs with buttons, and a shirttail hem, along
          with two front chest flap pockets and on-seam side pockets. The
          sleeves are fully lined for added warmth and it's made with a
          GRS-certified recycled <strong>Italian Wool</strong>
          and <strong>GRS-certified</strong> recycled nylon blend. Think cozy,
          comfy, and oh-so easy to layer. With the goal of increasing the use of
          recycled materials and reducing the harmful impacts of production, the{" "}
          <strong>Global Recycled Standard (GRS)</strong> sets requirements for
          third-party certification of recycled input in products—including
          chain of custody, social and environmental practices, and chemical
          restrictions.
        </Text>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-[1.25rem] border-b border-solid border-[#dddddc] py-[1.25rem]">
        <Heading
          size="heading2xl"
          as="h5"
          className="text-[1.00rem] font-semibold tracking-[0.08rem]"
        >
          Model
        </Heading>
        <Text
          size="textxl"
          as="p"
          className="mr-[2.50rem] self-end text-[0.88rem] font-normal tracking-[0.06rem] text-[#000000]"
        >
          Model is 6’2”, wearing a size <strong>M</strong>
        </Text>
      </div>

      <div className="flex items-start justify-between gap-[1.25rem] border-b border-solid border-[#dddddc] py-[1.25rem]">
        <Heading
          size="heading2xl"
          as="h6"
          className="text-[1.00rem] font-semibold tracking-[0.08rem]"
        >
          Fit
        </Heading>
        <Text
          size="textxl"
          as="p"
          className="w-[72%] self-center text-[0.88rem] font-normal leading-[1.00rem] tracking-[0.06rem] text-[#000000]"
        >
          Questions about fit?
          <br />
          Contact us
          <br />
          <a href="#">Size Guide</a>
        </Text>
      </div>

      <div className="flex flex-col items-start border-b border-solid border-[#dddddc] py-[1.25rem]">
        <Heading
          size="headingxl"
          as="p"
          className="text-[1.00rem] font-semibold tracking-[0.08rem]"
        >
          Sustainability
        </Heading>
        <Img
          src="images/img_screenshot_2023_11_30_62x834.png"
          alt="screenshot2023"
          className="h-[3.88rem] w-full object-cover md:h-auto"
        />
      </div>
    </div>
  );
}
