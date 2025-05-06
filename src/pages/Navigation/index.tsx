import { Helmet } from "react-helmet";
import { Img, Text, Button } from "../../components";
import Header from "../../components/Header";
import NavigationRowSix from "./NavigationRowSix";
import React, { Suspense } from "react";

const data = [
  { imageOne: "images/img_image.png" },
  { imageOne: "images/img_image_262x212.png" },
  { imageOne: "images/img_image_1.png" },
  { imageOne: "images/img_image_2.png" },
  { imageOne: "images/img_image_3.png" },
  { imageOne: "images/img_image_4.png" },
];
export default function NavigationPage() {
  return (
    <>
      <Helmet>
        <title>Roman’s kh</title>
        <meta
          name="description"
          content="Web site created using create-react-app"
        />
      </Helmet>
      <div className="bg-[#ffffff] w-full">
        <Header />
        <div className="absolute left-0 right-0 top-[12.00rem] mx-auto flex h-[29.13rem] flex-col items-center bg-[url(/public/images/img_.png)] bg-cover bg-no-repeat px-[2.00rem] py-[10.00rem] md:mt-auto md:py-[1.25rem] sm:px-[1.25rem]">
          <div className="flex w-full flex-col items-start gap-[3.13rem] self-stretch">
            <Text
              size="text5xl"
              className="text-[2.50rem] font-normal tracking-[0.00rem] !text-[#ffffff] md:mt-0 md:text-[2.63rem] sm:text-[2.25rem]"
            >
              Your Cozy Era
            </Text>
            <Text
              size="text3xl"
              className="text-center text-[1.50rem] font-normal leading-[2.06rem] !text-[#ffffff] md:text-[1.38rem]"
            >
              Get peak comfy-chic <br />
              with new winter essentials.
            </Text>
            <Button
              shape="square"
              className="min-w-[12.50rem] px-[1.13rem] font-['Maison_Neue'] tracking-[0.06rem] text-[#262626] md:ml-0 sm:px-[1.13rem]"
            >
              SHOP NOW
            </Button>
          </div>
        </div>

        <div className="absolute bottom-[-1.25rem] left-0 right-0 top-[40%] m-auto h-full">
          <div className="relative z-[1]">
            <Navigationblocks />
          </div>
        </div>

        <div className="relative mt-[-22.00rem] h-[50.88rem] bg-[#00000099]" />

        <div className="mx-auto w-[62.25rem] gap-[3.00rem] self-stretch md:flex-col">
          <Suspense fallback={<div>Loading feed...</div>}>
            {data.map((d, index) => (
              <div key={"navigation" + index}>
                <Img
                  className="h-[8.38rem] w-[13.88rem] object-cover md:w-full"
                  src={d.imageone}
                />
              </div>
            ))}
          </Suspense>
        </div>
      </div>
    </>
  );
}
