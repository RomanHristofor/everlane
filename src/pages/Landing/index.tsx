import React from "react";
import {Button, Text} from "../../components";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import LandingColumnShop from "./LandingColumnShop";
import LandingListNewArrivals from "./LandingListNewArrivals";
import LandingGreenBlock from "./LandingGreenBlock";
import LandingEverlaneBlock from "./LandingEverlaneBlock";

export default function LandingPage() {
  return (
    <>
      <div className="w-full bg-[#ffffff]">
        <Header/>
        <div
          className="flex h-[47.38rem] flex-col items-start justify-center gap-[1.88rem] bg-[url(/public/images/img_.png)] bg-cover bg-no-repeat px-[9.00rem] py-[16.88rem] md:mt-0 md:py-[1.25rem] sm:px-[1.25rem]">
          <div className="flex flex-col items-start gap-[0.13rem] self-stretch">
            <Text size="textxl" as="h1"
                  className="mt-[0.25rem] text-[2.88rem] font-normal tracking-[0.00rem] !text-[#ffffff] md:mt-0 md:text-[2.63rem] sm:text-[2.25rem]">
              Your Cozy Era
            </Text>
            <Text size="textxl" as="p"
                  className="text-center text-[1.5rem] font-normal leading-[2.68rem] !text-[#ffffff] md:text-[1.38rem]">
              Get peak comfy-chic
              <br/>
              with new winter essentials.
            </Text>
          </div>

          <Button
            size="lg"
            shape="square"
            className="mt-[2.25rem] px-12 py-5 border border-white text-white font-medium tracking-[0.06rem] hover:bg-white hover:text-black transition"
          >
            SHOP NOW
          </Button>
        </div>
        <section className="w-full px-6 mt-[5.63rem] flex flex-col gap-[5.63rem] md:gap-[4.19rem] sm:gap-[2.81rem]">
          <div className="flex flex-wrap justify-center gap-4">
            <LandingColumnShop/>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <LandingListNewArrivals/>
          </div>
        </section>

        <LandingGreenBlock/>
        <LandingEverlaneBlock/>
        {/*<LandingColumnvector />*/}
        {/*<LandingListouroHoliday />*/}
        {/*<LandingColumnvector1 />*/}
        {/*<LandingRowcomplimentar />*/}
      </div>
      <Footer className="mt-[5.63rem]"/>
    </>
  );
}
