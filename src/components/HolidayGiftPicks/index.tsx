import { Text, Img } from "../";
import React from "react";

interface Props {
  className?: string;
  descriptionText?: React.ReactNode;
  readMoreLink?: React.ReactNode;
}

export default function HolidayGiftPicks({
  descriptionText = "The best presents for everyone on your list.",
  readMoreLink = "Read More",
  ...props
}: Props) {
  return (
    <div
      {...props}
      className={`${props.className} flex flex-col items-center w-[31.50rem] gap-[1.13rem]`}
    >
      <Text size="text5xl" as="p" className="text-[1.50rem] font-normal">
        Our Holiday Gift Picks
      </Text>
      <Img
        src="images/img_image_626x504.png"
        alt="Image"
        className="h-[39.13rem] w-full object-cover"
      />
      <div className="mx-[5.25rem] mb-[0.88rem] flex flex-col items-center gap-[2.00rem] self-stretch">
        <Text
          size="textxl"
          as="p"
          className="text-[0.88rem] font-normal tracking-[0.06rem]"
        >
          {descriptionText}
        </Text>
        <a href="#">
          <Text
            size="textxl"
            as="p"
            className="text-[0.88rem] font-normal tracking-[0.06rem] underline"
          >
            {readMoreLink}
          </Text>
        </a>
      </div>
    </div>
  );
}
