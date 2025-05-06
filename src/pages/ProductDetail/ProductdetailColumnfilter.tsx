import { SelectBox, Img, Button } from "../../components";
import UserProfile1 from "../../components/UserProfile1";
import React from "react";

const dropDownOptions = [
  { label: "Option1", value: "option1" },
  { label: "Option2", value: "option2" },
  { label: "Option3", value: "option3" },
];
export default function ProductdetailColumnfilter() {
  return (
    <div className="flex flex-col items-center gap-[2.50rem] px-[3.50rem] md:px-[1.25rem]">
      <div className="flex w-[78%] items-center justify-between gap-[1.25rem] md:w-full sm:flex-col">
        <Button
          size="4xl"
          variant="outline"
          shape="square"
          rightIcon={
            <Img
              src="images/img_list.svg"
              alt="List"
              className="my-[0.25rem] h-[1.50rem] w-[1.50rem] object-contain"
            />
          }
          className="min-w-[15.00rem] gap-[2.13rem] border px-[1.00rem] font-['Maison_Neue'] font-semibold"
        >
          Filter
        </Button>
        <SelectBox
          shape="square"
          indicator={
            <Img
              src="images/img_arrowdown.svg"
              alt="Arrow Down"
              className="h-[1.50rem] w-[1.50rem]"
            />
          }
          name="highestto_one"
          placeholder="Sort by"
          options={dropDownOptions}
          className="w-[24%] gap-[1.00rem] border px-[1.00rem] font-['Maison_Neue'] tracking-[0.00rem] sm:w-full sm:py-[1.25rem]"
        />
      </div>
      <div className="flex w-[78%] flex-col gap-[2.50rem] md:w-full">
        <UserProfile1
          className="border-b border-solid border-[#dddbdc] md:flex-col"
          reviewTitle="Super comfy"
          reviewDescription="Great quality, warm and super comfy. Got the XL cuz I have a large back and it fits perfect. It does run a bit oversized which is good."
          reviewDuration="14 days ago"
          className="mb-[3.5rem] md:mb-0 md:flex-col"
        />
      </div>
    </div>
  );
}
