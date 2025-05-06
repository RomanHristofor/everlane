import { Helmet } from "react-helmet";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import BlogpostBlogPostOne from "./BlogpostBlogPostOne";
import BlogpostColumn from "./BlogpostColumn";
import BlogpostColumnOne from "./BlogpostColumnOne";
import BlogpostColumnnailthe from "./BlogpostColumnnailthe";
import BlogpostColumntexturesa from "./BlogpostColumntexturesa";
import BlogpostColumnthewhite from "./BlogpostColumnthewhite";
import BlogpostRowstyle from "./BlogpostRowstyle";
import BlogpostSectiontwo from "./BlogpostSectiontwo";
import React from "react";

export default function BlogPostPage() {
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
        <div>
          <BlogpostRowstyle />
          <BlogpostSectiontwo />
          <BlogpostColumn />
          <BlogpostColumnnailthe />
          <BlogpostColumnOne />
          <BlogpostColumntexturesa />
          <BlogpostColumnthewhite />
          <BlogpostBlogPostOne />
        </div>
        <Footer />
      </div>
    </>
  );
}
