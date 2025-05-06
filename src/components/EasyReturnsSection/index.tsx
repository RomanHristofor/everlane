import { Text, Heading, Img } from "./..";
import React from "react";

interface Props {
  className?: string;
  headingText?: React.ReactNode;
  detailsText?: React.ReactNode;
}

export default function EasyReturnsSection({
  headingText = "Easy Returns",
  detailsText,
  ...props
}: Props) {
  return (
    <div
      {...props}
      className={`${props.className} flex items-center self-stretch gap-[1.00rem] flex-1`}
    >
      <Img
        src="images/img_user.svg"
        alt="Easy Returns"
        className="h-[2.13rem] w-[2.13rem]"
      />
      <div className="flex flex-1 flex-col items-start">
        <Heading
          size="heading1xl"
          as="p"
          className="text-[0.88rem] font-semibold tracking-[0.00rem]"
        >
          {headingText}
        </Heading>
        <Text
          as="p"
          className="flex text-[0.75rem] font-normal tracking-[-0.00rem] !text-[#000000]"
        >
          <span>Extended returns through January 31.&nbsp;</span>
          <a href="#" className="inline underline">
            Returns Details.
          </a>
        </Text>
      </div>
    </div>
  );
}
