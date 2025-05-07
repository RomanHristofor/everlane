import { Img, Text, Heading } from "./..";
import React from "react";

interface Props {
  className?: string;
  price?: React.ReactNode;
  priceOne?: React.ReactNode;
  offer?: React.ReactNode;
  imageOne?: string;
  one?: React.ReactNode;
  imageTwo?: string;
  theorganic?: React.ReactNode;
  mediumBlack?: React.ReactNode;
  imageThree?: string;
}

export default function Common2({
  price,
  priceOne,
  offer = "(30% Off)",
  imageOne,
  one,
  imageTwo,
  theorganic,
  mediumBlack = "Medium | Black",
  imageThree,
  ...props
}: Props) {
  const [quantity, setQuantity] = React.useState<number>(1);

  return (
    <div
      {...props}
      className={`${props.className} flex items-center self-stretch gap-[1.00rem] flex-1`}
    >
      <Img
        src="images/img_image_100x70.png"
        alt="Image"
        className="h-[6.25rem] w-[16%] object-contain"
      />
      <div className="flex flex-1 flex-col gap-[2.63rem] sm:self-stretch">
        <div className="flex items-center">
          <div className="flex flex-1 flex-col items-start">
            <div className="flex flex-wrap self-stretch">
              {!!price ? (
                <Text
                  as="p"
                  className="text-[0.75rem] font-normal tracking-[-0.06rem] !text-[#737373] line-through"
                >
                  {price}
                </Text>
              ) : null}
              {!!priceOne ? (
                <Heading
                  as="p"
                  className="text-[0.75rem] font-semibold tracking-[0.00rem] !text-[#262626]"
                >
                  {priceOne}
                </Heading>
              ) : null}
            </div>
            <Text
              as="p"
              className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#d0021b]"
            >
              {offer}
            </Text>
            <div className="flex w-[22%] items-center justify-center gap-[0.75rem] border border-solid border-[#dddddd] p-[0.75rem]">
              <div
                onClick={(event) => {
                  event.stopPropagation();
                  setQuantity(quantity <= 1 ? 1 : quantity - 1);
                }}
                className="flex-1 cursor-pointer"
              >
                {!!imageOne ? (
                  <Img
                    src={imageOne}
                    alt="Image"
                    className="h-[0.75rem] w-full"
                  />
                ) : null}
              </div>
              <Text
                as="p"
                className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#000000]"
              >
                {quantity}
              </Text>
              <div
                onClick={(event) => {
                  event.stopPropagation();
                  setQuantity(quantity + 1);
                }}
                className="flex-1 cursor-pointer"
              >
                {!!imageTwo ? (
                  <Img
                    src={imageTwo}
                    alt="Image"
                    className="h-[0.75rem] w-full"
                  />
                ) : null}
              </div>
            </div>
          </div>
        </div>
        <div className="mb-[3.13rem] flex items-center">
          <div className="flex flex-1 flex-col items-start">
            {!!theorganic ? (
              <Text
                size="textxl"
                as="p"
                className="w-[96%] text-[0.88rem] font-normal leading-[1.00rem] tracking-[-0.06rem] !text-[#000000]"
              >
                {theorganic}
              </Text>
            ) : null}
            <Text
              as="p"
              className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#737373]"
            >
              {mediumBlack}
            </Text>
            {!!imageThree ? (
              <Img
                src={imageThree}
                alt="Image"
                className="h-[0.88rem] w-[0.88rem]"
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
