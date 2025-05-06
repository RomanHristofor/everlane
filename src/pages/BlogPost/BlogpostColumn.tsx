import { Img } from "../../components";
import React from "react";

export default function BlogpostColumn() {
  return (
    <div className="mt-[6.25rem] flex flex-col items-center px-[3.50rem] md:px-[1.25rem]">
      <Img
        src="images/img_image_1054x790.png"
        alt="Image"
        className="h-[65.88rem] w-[60%] object-contain"
      />
    </div>
  );
}
