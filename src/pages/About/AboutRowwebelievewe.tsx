import { Text } from "../../components";
import React from "react";

export default function AboutRowwebelievewe() {
  return (
    <div>
      <div className="flex h-[43.13rem] flex-col items-center justify-center gap-[1.00rem] bg-[url(/public/images/img__6.png)] bg-cover bg-no-repeat px-[3.50rem] py-[8.50rem] md:h-auto md:p-[1.25rem]">
        <Text
          as="p"
          className="w-[38%] text-center text-[4.38rem] font-normal leading-[5.25rem] tracking-[0.00rem] !text-[#ffffff] md:w-full md:text-[3.00rem]"
        >
          <>
            We believe
            <br />
            we can all make
            <br />a difference.
          </>
        </Text>
        <Text
          size="text5xl"
          as="p"
          className="text-center text-[1.50rem] font-normal leading-[2.06rem] !text-[#ffffff] md:text-[1.38rem]"
        >
          <>
            Our way: Exceptional quality.
            <br />
            Ethical factories. Radical Transparency.
          </>
        </Text>
      </div>
    </div>
  );
}
