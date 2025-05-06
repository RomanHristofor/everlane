import { Helmet } from "react-helmet";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import BlogColumnourprogre from "./BlogColumnourprogre";
import BlogColumnThelatest from "./BlogColumnTheLatest";
import BlogRowFour from "./BlogRowFour";
import BlogRowFollowuson from "./BlogRowFollowuson";
import BlogStackviewOne from "./BlogStackviewOne";
import React from "react";

export default function BlogPage() {
  return (
    <>
      <Helmet>
        <title>Roman's</title>
        <meta
          name="description"
          content="Web site created using create-react-app"
        />
      </Helmet>
      <div className="w-full bg-[#ffffff]">
        <Header />
        <div className="mt-[3.50rem] flex flex-col gap-[7.50rem] md:gap-[5.63rem] sm:gap-[3.75rem]">
          <div className="mx-[3.75rem] flex flex-col gap-[11.50rem] md:mx-0 md:gap-[8.63rem] sm:gap-[5.75rem]">
            <BlogStackviewOne />
            <BlogColumnThelatest />
          </div>
          <div className="flex flex-col items-center gap-[7.25rem] md:gap-[5.44rem] sm:gap-[3.63rem]">
            <BlogRowFour />
            <BlogColumnourprogre />
            <BlogRowFollowuson />
          </div>
        </div>
        <Footer className="px-[3.50rem] md:px-[1.25rem]" />
      </div>
    </>
  );
}
