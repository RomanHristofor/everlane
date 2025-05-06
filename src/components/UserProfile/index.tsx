import { Button, Text, Img } from "../";
import React from "react";

interface Props {
  className?: string;
  headlineText?: React.ReactNode;
  styleButton?: string;
}

export default function UserProfile({
  headlineText = "How To Style Winter Whites",
  styleButton,
  ...props
}: Props) {
  return (
    <div
      {...props}
      className={`${props.className} flex flex-col w-full gap-[1.00rem]`}
    >
      <Img
        src="images/img_image_412x410.png"
        alt="Image"
        className="h-[25.75rem] w-full object-cover"
      />
      <div className="flex flex-col items-start gap-[0.25rem] self-stretch">
        <Text
          size="text7xl"
          as="p"
          className="text-[2.00rem] font-normal !text-[#000000]"
        >
          {headlineText}
        </Text>
        {!!styleButton ? (
          <Button
            variant="outline"
            shape="round"
            className="min-w-[4.25rem] rounded-[12px] !border px-[1.25rem] font-sans font-semibold tracking-[0.00rem]"
          >
            {styleButton}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
