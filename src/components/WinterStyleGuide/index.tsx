import { Heading, Text, Img } from "../";
import React from "react";

interface Props {
  className?: string;
  userImage?: string;
  titleText?: React.ReactNode;
  categoryTag?: React.ReactNode;
}

export default function WinterStyleGuide({
  userImage,
  titleText,
  categoryTag,
  ...props
}: Props) {
  return (
    <div
      {...props}
      className={`${props.className} flex flex-col w-[28.13rem] mb-[2.50rem] md:mb-0`}
    >
      <div className="flex flex-col gap-[1.00rem] self-stretch">
        {!!userImage ? (
          <Img
            src={userImage}
            alt="Image"
            className="h-[25.75rem] object-cover"
          />
        ) : null}
        <div className="flex flex-col items-start gap-[0.25rem]">
          {!!titleText ? (
            <Text
              size="text7xl"
              as="p"
              className="text-[2.00rem] font-normal !text-[#000000]"
            >
              {titleText}
            </Text>
          ) : null}
          <div className="flex w-[14%] justify-center rounded-[12px] border border-solid border-[#dddddc]">
            {!!categoryTag ? (
              <Heading
                as="p"
                className="text-[0.75rem] font-semibold tracking-[0.00rem]"
              >
                {categoryTag}
              </Heading>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
