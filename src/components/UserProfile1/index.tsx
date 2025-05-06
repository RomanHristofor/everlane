import { Text, Heading, RatingBar, Img } from "../";
import React from "react";

interface Props {
  className?: string;
  username?: React.ReactNode;
  verifiedIcon?: string;
  verifiedText?: React.ReactNode;
  heightLabel?: React.ReactNode;
  heightRange?: React.ReactNode;
  weightLabel?: React.ReactNode;
  weightRange?: React.ReactNode;
  bodyType?: React.ReactNode;
  bodyType2?: React.ReactNode;
  sizePurchasedLabel?: React.ReactNode;
  sizePurchased?: React.ReactNode;
  usualSizeLabel?: React.ReactNode;
  usualSize?: React.ReactNode;
  reviewTitle?: React.ReactNode;
  reviewDescription?: React.ReactNode;
  reviewDuration?: React.ReactNode;
}

export default function UserProfile({
  username,
  verifiedIcon,
  verifiedText,
  heightLabel,
  heightRange,
  weightLabel,
  weightRange,
  bodyType,
  bodyType2,
  sizePurchasedLabel,
  sizePurchased,
  usualSizeLabel,
  usualSize,
  reviewTitle = "Warm and very attractive on",
  reviewDescription = "Got this to keep my husband warm on those chilly late fall days. He loves it as it not only is pretty warm but he looks good in it and he knows it.",
  reviewDuration = "14 days ago",
  ...props
}: Props) {
  return (
    <div
      {...props}
      className={`${props.className} flex items-start self-stretch flex-1`}
    >
      <div className="mb-[3.50rem] flex w-[22%] flex-col items-start">
        {!!username ? (
          <Heading
            size="heading2xl"
            as="p"
            className="text-[1.00rem] font-semibold tracking-[0.00rem] sm:text-[0.81rem]"
          >
            {username}
          </Heading>
        ) : null}

        <div className="mt-[0.25rem] flex items-start self-stretch py-[0.50rem] sm:mr-0">
          {!!verifiedIcon ? (
            <Img
              src={verifiedIcon}
              alt="Verified"
              className="mb-[0.75rem] h-[1.13rem] w-[1.13rem]"
            />
          ) : null}
          {!!verifiedText ? (
            <Text
              as="p"
              className="ml-[0.75rem] font-normal tracking-[0.00rem]"
            >
              {verifiedText}
            </Text>
          ) : null}
        </div>

        <div className="self-stretch">
          <div className="flex flex-wrap">
            {!!heightLabel ? (
              <Heading
                as="p"
                className="text-[0.75rem] font-semibold tracking-[0.00rem] text-[#262626]"
              >
                {heightLabel}
              </Heading>
            ) : null}
            {!!heightRange ? (
              <Text
                as="p"
                className="ml-[0.75rem] text-[0.75rem] font-normal tracking-[0.00rem]"
              >
                {heightRange}
              </Text>
            ) : null}
          </div>

          <div className="flex flex-wrap">
            {!!weightLabel ? (
              <Heading
                as="p"
                className="text-[0.75rem] font-semibold tracking-[0.00rem] text-[#262626]"
              >
                {weightLabel}
              </Heading>
            ) : null}
            {!!weightRange ? (
              <Text
                as="p"
                className="ml-[0.75rem] text-[0.75rem] font-normal tracking-[0.00rem]"
              >
                {weightRange}
              </Text>
            ) : null}
          </div>

          <div className="flex flex-wrap">
            {!!bodyType2 ? (
              <Heading
                as="p"
                className="text-[0.75rem] font-semibold tracking-[0.00rem] text-[#262626]"
              >
                {bodyType2}
              </Heading>
            ) : null}
            {!!bodyType ? (
              <Text
                as="p"
                className="ml-[0.25rem] text-[0.75rem] font-normal tracking-[0.00rem]"
              >
                {bodyType}
              </Text>
            ) : null}
          </div>
        </div>

        <div className="mt-[1.00rem] self-stretch">
          {!!sizePurchasedLabel ? (
            <Heading
              as="p"
              className="text-[0.75rem] font-semibold tracking-[0.00rem] text-[#262626]"
            >
              {sizePurchasedLabel}
            </Heading>
          ) : null}
          {!!sizePurchased ? (
            <Text
              as="p"
              className="ml-[0.25rem] text-[0.75rem] font-normal tracking-[0.00rem]"
            >
              {sizePurchased}
            </Text>
          ) : null}

          <div className="flex flex-wrap gap-[0.38rem]">
            {!!usualSizeLabel ? (
              <Heading
                as="p"
                className="text-[0.75rem] font-semibold tracking-[0.00rem] text-[#262626]"
              >
                {usualSizeLabel}
              </Heading>
            ) : null}
            {!!usualSize ? (
              <Text
                as="p"
                className="text-[0.75rem] font-normal tracking-[0.00rem]"
              >
                {usualSize}
              </Text>
            ) : null}
          </div>
        </div>
      </div>

      <div className="flex flex-1 items-start justify-center md:self-stretch">
        <div className="ml-[0.25rem] flex flex-1 flex-col items-start gap-[0.75rem] self-center sm:gap-[0.75rem]">
          <RatingBar
            value={1}
            isEditable={true}
            size={20}
            className="flex gap-[0.63rem]"
          />
          <Heading
            size="heading2xl"
            as="p"
            className="text-[1.00rem] font-semibold tracking-[0.00rem] sm:text-[0.81rem]"
          >
            {reviewTitle}
          </Heading>
          <Text
            size="textxl"
            as="p"
            className="w-full text-[1.00rem] font-normal leading-[1.00rem] tracking-[0.06rem] !text-[#000000] sm:w-full"
          >
            {reviewDescription}
          </Text>
          <Text
            as="p"
            className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#737373]"
          >
            {reviewDuration}
          </Text>
        </div>
      </div>
    </div>
  );
}
