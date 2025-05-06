import { Helmet } from "react-helmet";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import AboutColumnOne from "./AboutColumnOne";
import AboutColumnmoretoexp from "./AboutColumnmoretoexp";
import AboutRowscreenshot20 from "./AboutRowscreenshot20";
import AboutRowwebelievewe from "./AboutRowwebelievewe";
import AboutSectiontwo from "./AboutSectiontwo";
import React from "react";

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>Roman&#39;s kh</title>
        <meta
          name="description"
          content="Web site created using create-react-app"
        />
      </Helmet>
      <div className="w-full bg-[#ffffff]">
        <Header />
        <div>
          <AboutRowwebelievewe />
          <AboutSectiontwo />
          <AboutColumnOne />
          <AboutRowscreenshot20 />
          <AboutColumnmoretoexp />
        </div>
        <Footer className="mt-[5.13rem] p-[1.00rem]" />
      </div>
    </>
  );
}
