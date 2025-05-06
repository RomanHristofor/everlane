import { Heading, Img } from "../../components";
import React from "react";

export default function BlogpostSectiontwo() {
  return (
    <div className="flex flex-col gap-[2.50rem] px-[3.50rem] py-[7.13rem] md:p-[1.25rem]">
      <div className="h-[0.88rem] bg-[#00000001]" />
      <div className="flex items-start md:flex-col">
        <div className="flex w-[18%] justify-center gap-[0.13rem] md:w-full">
          <div className="flex flex-col">
            <Img
              src="images/img_trash.svg"
              alt="Trash"
              className="h-[1.75rem]"
            />
          </div>
          <div className="flex flex-col items-end">
            <Img
              src="images/img_plus.svg"
              alt="Plus"
              className="h-[1.75rem] w-[1.75rem]"
            />
          </div>
          <div className="flex flex-1 flex-col items-start">
            <Img
              src="images/img_link.svg"
              alt="Link"
              className="h-[1.75rem] w-[1.75rem]"
            />
          </div>
        </div>

        <Heading
          size="heading8xl"
          as="h1"
          className="w-[80%] self-center text-[2.50rem] font-semibold leading-[3.00rem] md:w-full md:text-[2.38rem] sm:text-[2.25rem]"
        >
          <span className="text-[#00ccff]">In</span> a season dominated by dark
          hues, redefine your winter wardrobe{" "}
          <span className="text-[#0061ff]">with</span> the timeless elegance of
          winter whites. <span className="text-[#00ccff]">Whether</span>{" "}
          top-to-toe white outfits, tonal mixing-and-matching, or a key white
          piece (or two), give your style a{" "}
          <span className="text-[#00ccff]">breath of fresh air</span> with this
          list of winter white closet essentials.
        </Heading>
      </div>
    </div>
  );
}
