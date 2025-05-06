import { Text, Img } from "../";
import React from "react";

interface Props {
  className?: string;
  locationName?: React.ReactNode;
  locationDescription?: React.ReactNode;
}

export default function SeattleProfile({
  locationName = "SEATTLE",
  locationDescription = "University Village",
  ...props
}: Props) {
  return (
    <div
      {...props}
      className={`${props.className} flex flex-col w-full gap-[0.50rem]`}
    >
      <Img
        src="images/img_image_280x422.png"
        alt="Seattle"
        className="h-[17.50rem] w-full object-cover"
      />
      <div className="flex flex-col items-start gap-[0.25rem] self-stretch">
        <Text
          size="textmd"
          as="p"
          className="text-[0.63rem] font-normal tracking-[0.06rem] !text-[#000000]"
        >
          {locationName}
        </Text>
        <Text
          size="text2xl"
          as="p"
          className="text-[1.00rem] font-normal tracking-[0.00rem] !text-[#000000]"
        >
          {locationDescription}
        </Text>
      </div>
    </div>
  );
}
