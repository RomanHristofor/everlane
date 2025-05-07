import React from "react";
import MainPoster from "./MainPoster";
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
        <MainPoster/>
        <section
          className="w-full mt-[5.63rem] flex flex-col gap-[2.81rem] px-2 sm:gap-[4.19rem] sm:px-4 md:gap-[5.63rem] md:px-6">
          <div className="flex flex-wrap justify-center gap-4 sm:flex-col sm:items-center">
            <LandingColumnShop/>
          </div>
          <div className="flex flex-wrap justify-center gap-4 sm:flex-col sm:items-center">
            <LandingListNewArrivals/>
          </div>
        </section>


        {/*<section*/}
        {/*  className="w-full px-6 mt-[5.63rem] flex flex-col gap-[5.63rem] md:gap-[4.19rem] sm:gap-[2.81rem] sm:px-2">*/}
        {/*  <div className="flex flex-wrap justify-center gap-4 sm:flex-col sm:items-center">*/}
        {/*    <LandingColumnShop/>*/}
        {/*  </div>*/}

        {/*  <div className="flex flex-wrap justify-center gap-4 sm:flex-col sm:items-center">*/}
        {/*    <LandingListNewArrivals/>*/}
        {/*  </div>*/}
        {/*</section>*/}

        {/*<LandingGreenBlock />*/}
        <LandingEverlaneBlock/>
        {/*<LandingColumnVector />*/}
        {/*<LandingListouroHoliday />*/}
        {/*<LandingColumnvector1 />*/}
        {/*<LandingRowShipping />*/}
      </div>
      <Footer className="mt-[5.63rem]"/>
    </>
  );
}
