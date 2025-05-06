import { Helmet } from "react-helmet";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import ProductdetailColumn from "./ProductdetailColumn";
import ProductdetailColumnfilter from "./ProductdetailColumnfilter";
import ProductdetailColumnrecommend from "./ProductdetailColumnrecommend";
import ProductdetailColumnreviews from "./ProductdetailColumnreviews";
import ProductdetailColumntranspare from "./ProductdetailColumntranspare";
import ProductdetailProductDetail from "./ProductdetailProductDetail";
import React from "react";

export default function ProductDetailPage() {
  return (
    <>
      <Helmet>
        <title>Roman's kh</title>
        <meta
          name="description"
          content="Web site created using create-react-app"
        />
      </Helmet>
      <div className="w-full bg-[#ffffff]">
        <Header />
        <div className="flex flex-col gap-[4.25rem] sm:gap-[2.13rem]">
          <div className="flex items-start justify-center gap-[1.50rem] p-[1.88rem] md:flex-col sm:p-[1.25rem]">
            <ProductdetailProductDetail />
            <ProductdetailColumn />
          </div>
          <ProductdetailColumnrecommend />
          <div className="flex flex-col gap-[2.50rem]">
            <ProductdetailColumnreviews />
            <ProductdetailColumnfilter />
          </div>
          <ProductdetailColumntranspare />
        </div>
        <Footer className="mx-[4.50rem] mt-[10.25rem] flex-col md:mx-0" />
      </div>
    </>
  );
}
