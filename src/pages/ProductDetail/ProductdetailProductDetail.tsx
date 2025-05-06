import { Img, Button } from "../../components";
import React from "react";

export default function ProductdetailProductDetail() {
  return (
    <div className="grid w-[62%] grid-cols-2 gap-[0.50rem] self-center md:grid-cols-1">
      <div className="relative h-[31.75rem] w-full content-center md:h-auto">
        <Img
          src="images/img_image_508x412.png"
          alt="Image"
          className="h-[31.75rem] w-full flex-1 object-cover"
        />
        <Button
          shape="square"
          className="absolute left-[0.50rem] top-[0.50rem] m-auto min-w-[3.63rem] px-[0.25rem] font-['Maison_Neue'] tracking-[0.00rem]"
        >
          30% off
        </Button>
      </div>
      <Img
        src="images/img_image_43.png"
        alt="Image"
        className="h-[31.75rem] w-full object-cover md:h-auto"
      />
      <Img
        src="images/img_image_44.png"
        alt="Image"
        className="h-[31.75rem] w-full object-cover md:h-auto"
      />
      <Img
        src="images/img_image_45.png"
        alt="Image"
        className="h-[31.75rem] w-full object-cover md:h-auto"
      />
      <Img
        src="images/img_image_46.png"
        alt="Image"
        className="h-[31.75rem] w-full object-cover md:h-auto"
      />
      <Img
        src="images/img_image_47.png"
        alt="Image"
        className="h-[31.75rem] w-full object-cover md:h-auto"
      />
    </div>
  );
}
