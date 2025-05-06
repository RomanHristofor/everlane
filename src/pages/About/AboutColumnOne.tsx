import { Img, Text, Heading } from "../../components";
import React from "react";

export default function AboutColumnOne() {
  return (
    <div>
      <div className="flex bg-[#e6ded8] md:flex-col">
        <Img
          src="images/img_image_732x700.png"
          alt="Image"
          className="h-[45.75rem] w-[50%] object-contain md:w-full"
        />
        <div className="flex flex-col items-center justify-center gap-[0.63rem] px-[3.50rem] py-[17.63rem] md:self-stretch md:px-[1.25rem]">
          <div className="flex flex-col items-start self-stretch">
            <Heading
              as="h3"
              className="text-[0.75rem] font-semibold tracking-[0.00rem]"
            >
              OUR FACTORIES
            </Heading>
            <Text
              size="text8xl"
              as="p"
              className="text-[2.50rem] font-normal tracking-[0.00rem] !text-[#000000] md:text-[2.38rem] sm:text-[2.25rem]"
            >
              Our ethical approach.
            </Text>
            <Text
              size="textxl"
              as="p"
              className="w-[94%] text-[0.88rem] font-normal leading-[1.00rem] tracking-[0.06rem] !text-[#000000] md:w-full"
            >
              We spend months finding the best factories around the world—the
              same ones that produce your favorite designer labels. We visit
              them often and build strong personal relationships with the
              owners. Each factory is given a compliance audit to evaluate
              factors like fair wages, reasonable hours, and environment. Our
              goal? A score of 90 or above for every factory.
            </Text>
          </div>
        </div>
      </div>

      <Img
        src="images/img_image_636x1400.png"
        alt="Image"
        className="h-[39.75rem] w-full object-cover md:h-auto"
      />

      <div className="flex items-center justify-between gap-[1.25rem] bg-[#e6ded8] md:flex-col">
        <div className="ml-[1.38rem] flex flex-col gap-[1.25rem] md:ml-0 md:w-full md:px-[1.25rem]">
          <div className="flex flex-col items-start">
            <Heading
              as="h2"
              className="text-[0.75rem] font-semibold tracking-[0.00rem]"
            >
              OUR QUALITY
            </Heading>
            <Text
              size="text8xl"
              as="p"
              className="text-[2.50rem] font-normal leading-[3.00rem] tracking-[0.00rem] !text-[#000000] md:text-[2.38rem] sm:text-[2.25rem]"
            >
              <span>Designed</span>
              <br />
              <span>to last.</span>
            </Text>
          </div>
          <Text
            size="textxl"
            as="p"
            className="text-[0.88rem] font-normal leading-[1.00rem] tracking-[0.06rem] !text-[#000000]"
          >
            At Everlane, we’re not big on trends. We want you to wear our pieces
            for years, even decades, to come. That’s why we source the finest
            materials and factories for our timeless products—like our Grade-A
            cashmere sweaters, Italian shoes, and Peruvian Pima tees.
          </Text>
        </div>

        <Img
          src="images/img_image_552x700.png"
          alt="Image"
          className="h-[34.50rem] w-[52%] object-contain md:w-full"
        />
      </div>

      <Img
        src="images/img_image_560x1400.png"
        alt="Image"
        className="h-[35.00rem] w-full object-cover md:h-auto"
      />
    </div>
  );
}
