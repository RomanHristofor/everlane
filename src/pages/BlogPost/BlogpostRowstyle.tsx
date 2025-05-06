import { Text, Button } from "../../components";
import React from "react";

export default function BlogpostRowstyle() {
  return (
    <div>
      <div className="flex h-[43.13rem] flex-col items-start justify-end gap-[0.63rem] bg-[url(/public/images/img__7.png)] bg-cover bg-no-repeat px-[3.25rem] py-[4.38rem] md:h-auto md:p-[1.25rem]">
        <Button
          size="lg"
          variant="outline"
          className="mt-[13.00rem] min-w-[4.25rem] rounded-[16px] !border px-[1.25rem] font-['Maison_Neue'] tracking-[0.00rem]"
        >
          Style
        </Button>
        <div className="flex w-[72%] flex-col items-center gap-[1.13rem] md:w-full">
          <Text
            as="h1-xl"
            className="text-[4.00rem] font-semibold leading-[4.50rem] !text-[#ffffff] md:text-[3.00rem]"
          >
            Style
            <br />
            How To Style Winter <br />
            Whites
          </Text>
          <Text
            size="text5xl"
            as="p"
            className="w-full text-[1.50rem] font-normal leading-[2.06rem] !text-[#ffffff] md:text-[1.38rem]"
          >
            Redefine your winter wardrobe with the timeless elegance of winter
            whites with this style guide.
          </Text>
        </div>
      </div>
    </div>
  );
}
