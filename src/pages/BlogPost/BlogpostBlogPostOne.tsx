import WinterStyleGuide from "../../components/WinterStyleGuide";
import React, { Suspense } from "react";

const data = [
  {
    userImage: "images/img_image_412x410.png",
    titleText: "How To Style Winter Whites",
    categoryTag: "Style",
  },
  {
    userImage: "images/img_image_412x410.png",
    titleText: "How To Style Winter Whites",
    categoryTag: "Style",
  },
  {
    userImage: "images/img_image_412x410.png",
    titleText: "How To Style Winter Whites",
    categoryTag: "Style",
  },
];

export default function BlogpostBlogPostOne() {
  return (
    <div className="mt-[3.75rem] flex gap-[1.50rem] md:flex-col">
      <Suspense fallback={<div>Loading feed...</div>}>
        {data.map((d, index) => (
          <WinterStyleGuide
            {...d}
            key={"blogPostOne" + index}
            className="md:px-[1.25rem]"
          />
        ))}
      </Suspense>
    </div>
  );
}
