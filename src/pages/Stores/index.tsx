import { Helmet } from "react-helmet";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import StoresColumnstores from "./StoresColumnstores";
import React from "react";

export default function StoresPage() {
  return (
    <>
      <Helmet>
        <title>Roman's kh</title>
        <meta
          name="description"
          content="Web site created using create-react-app"
        />
      </Helmet>
      <div className="flex w-full flex-col gap-[1.63rem] bg-[#ffffff]">
        <Header />
        <StoresColumnstores />
        <Footer />
      </div>
    </>
  );
}
