import { Helmet } from "react-helmet";
import { Img, Text, Heading, Button, Slider } from "../../components";
import EasyReturnsSection from "../../components/EasyReturnsSection";
import Header from "../../components/Header";
import CartColumnOne from "./CartColumnOne";
import CartRowcontinueTo from "./CartRowcontinueTo";
import React, { Suspense, useState } from "react";
import AliceCarousel, { EventObject } from "react-alice-carousel";

const data = [
  { headingtext: "Free shipping" },
  { headingtext: "Easy Returns" },
  {
    headingtext: "Send It As A Gift",
    detailsText: "Add a free personalized note during checkout.",
  },
];

export default function CartPage() {
  const [sliderState, setSliderState] = useState(0);
  const sliderRef = React.useRef<AliceCarousel>(null);

  return (
    <>
      <Helmet>
        <title>Roman’s kh</title>
        <meta
          name="description"
          content="Web site created using create-react-app"
        />
      </Helmet>

      <div className="w-full content-end bg-[#ffffff] md:h-auto">
        <div className="absolute bottom-0 left-0 right-0 top-0 m-auto flex h-full flex-col items-start">
          <Header />
        </div>

        <div className="relative mt-[-5.88rem] h-[61.50rem] w-[84] bg-[#00000099]" />

        <div className="mx-auto flex w-full items-center justify-center gap-[1.50rem] py-[1.88rem] md:flex-col sm:px-[1.25rem]">
          <div className="flex w-[62%] flex-col items-center gap-[0.50rem] md:w-full">
            <div className="flex gap-[0.50rem] self-stretch md:flex-col">
              <div className="relative w-[31.75rem] flex-1 content-center md:h-auto md:w-full md:text-none md:self-stretch">
                <Img
                  src="images/img_image_5084x412.png"
                  alt="Image"
                  className="h-[31.75rem] w-full flex-1 object-cover"
                />
                <Text
                  as="p"
                  className="absolute left-0.50rem top-0.50rem m-auto text bg-[#ffffff]"
                >
                  <span className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#000000]">
                    30% off
                  </span>
                </Text>
              </div>

              <Img
                src="images/img_image_43.png"
                alt="Image"
                className="h-[31.75rem] w-[50%] object-contain md:w-full"
              />
            </div>

            <div className="flex gap-[0.50rem] md:flex-col">
              <Img
                src="images/img_image_44.png"
                alt="Image"
                className="h-[31.75rem] w-[50%] object-contain md:w-full"
              />
              <Img
                src="images/img_image_45.png"
                alt="Image"
                className="h-[31.75rem] w-[50%] object-contain md:w-full"
              />
            </div>
          </div>

          <div className="w-[28%] md:w-full">
            <div className="flex flex-col items-start gap-[0.25rem] border-b border-solid border-[#f5f4f4]">
              <Text
                as="p"
                className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#737373]"
              >
                Men / Outerwear – Jackets & Coats
              </Text>
              <div className="flex items-start justify-between gap-[1.25rem] self-stretch sm:flex-col">
                <Text
                  size="textxl"
                  as="p"
                  className="w-[68%] self-center text-[1.50rem] font-normal leading-[2.06rem] !text-[#000000] md:text-[1.38rem] sm:w-full"
                >
                  The ReNew® Oversized Shirt Jacket
                </Text>
              </div>

              <div className="flex flex-wrap">
                <Text
                  size="textxl"
                  as="p"
                  className="text-[1.50rem] font-normal !text-[#737373] line-through md:text-[1.38rem]"
                >
                  $228
                </Text>
                <Text
                  size="textxl"
                  as="p"
                  className="text-[1.50rem] font-normal text-[#000000] md:text-[1.38rem]"
                >
                  $67
                </Text>
              </div>

              <div className="mb-[1.00rem] flex items-center self-stretch">
                <Text>
                  <img
                    src="images/img_star_gray_900.svg"
                    alt="Image"
                    className="h-[0.75rem] w-[0.75rem]"
                  />
                  <img
                    src="images/img_star_gray_900.svg"
                    alt="Image"
                    className="h-[0.75rem] w-[0.75rem]"
                  />
                  <img
                    src="images/img_star_gray_900.svg"
                    alt="Image"
                    className="h-[0.75rem] w-[0.75rem]"
                  />
                  <img
                    src="images/img_star_gray_900.svg"
                    alt="Image"
                    className="h-[0.75rem] w-[0.75rem]"
                  />
                  <img
                    src="images/img_star_gray_900.svg"
                    alt="Image Thirteen"
                    className="h-[0.75rem] w-[0.75rem]"
                  />
                </Text>
                <Text
                  as="p"
                  className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#737373]"
                >
                  5.0 (2 Reviews)
                </Text>
              </div>

              <div className="flex flex-col gap-[0.63rem] py-[1.13rem]">
                <Heading
                  as="h4"
                  className="text-[0.75rem] font-semibold tracking-[0.00rem]"
                >
                  Color
                </Heading>
                <Text
                  as="p"
                  className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#000000]"
                >
                  Black / Olive
                </Text>
              </div>

              <div className="flex gap-[0.75rem]">
                <img
                  src="images/img_contrast_black_900_32x32.svg"
                  alt="contrast"
                  className="h-[2.00rem] w-[2.00rem]"
                />
                <img
                  src="images/img_play_line_900.svg"
                  alt="Play"
                  className="h-[2.00rem] w-[2.00rem]"
                />
              </div>

              <div className="mx-auto flex w-full py-[1.15rem]">
                <Slider
                  autoPlay
                  autoPlayInterval={2000}
                  responsive={{
                    "0": { items: 1 },
                    "551": { items: 1 },
                    "1051": { items: 1 },
                  }}
                  disableButtonsControls
                  activeIndex={sliderState}
                  onSlideChanged={(e: EventObject) => {
                    setSliderState(e?.item);
                  }}
                  ref={sliderRef}
                  items={[...Array(3)].map(() => (
                    <React.Fragment key={Math.random()}>
                      <div className="flex flex-col gap-[0.63rem]">
                        <div className="flex-wrap justify-between gap-[1.25rem]">
                          <Heading
                            as="h2"
                            className="text-[0.75rem] font-semibold tracking-[0.00rem]"
                          >
                            Size
                          </Heading>
                          <Text
                            as="p"
                            className="text-[0.75rem] font-normal tracking-[0.00rem] underline"
                          >
                            Size guide
                          </Text>
                        </div>

                        <div className="flex gap-[0.81rem]">
                          {["XS", "S", "M", "L", "XL"].map((size) => (
                            <div
                              className="flex h-[2.75rem] w-[2.75rem] items-center justify-center bg-[#f5f4f4] md:h-auto"
                              key={size}
                            >
                              <Text
                                as="p"
                                className="text-[0.75rem] font-normal tracking-[0.00rem]"
                              >
                                {size}
                              </Text>
                            </div>
                          ))}
                        </div>

                        <Button
                          size="xl"
                          shape="square"
                          className="min-w-[2.75rem] px-[0.75rem] font-sans tracking-[0.00rem]"
                        >
                          ADD TO BAG
                        </Button>
                      </div>
                    </React.Fragment>
                  ))}
                />
              </div>

              <Button
                size="xl"
                shape="square"
                className="mt-[2.00rem] self-stretch px-[1.25rem] font-sans tracking-[0.06rem] text-[#ffffff] sm:px-[1.25rem]"
              >
                ADD TO BAG
              </Button>
            </div>

            <div className="mt-[2.00rem] flex flex-col gap-[1.50rem] border-t border-solid border-[#dddddc] py-[1.50rem] sm:py-[1.25rem]">
              <Suspense fallback={<div>Loading feed...</div>}>
                {data.map((d, index) => (
                  <EasyReturnsSection {...d} key={"listThree" + index} />
                ))}
              </Suspense>
            </div>

            <div className="flex flex-col items-start gap-[1.00rem] border-t border-solid border-[#dddddc] py-[0.75rem]">
              <Heading
                size="heading2xl"
                as="h2"
                className="text-[1.75rem] text-[1.00rem] font-semibold tracking-[0.00rem]"
              >
                Part shirt, part jacket, all style.
              </Heading>
              <Text
                size="textxl"
                as="p"
                className="w-full text-[0.88rem] font-normal leading-[1.00rem] tracking-[0.06rem] text-[#000000]"
              >
                Meet your new chilly weather staple. The ReNew® Oversized Shirt
                Jacket has all the classic shirt detailing—collar, cuffs with
                buttons, and a shirttail hem, along with two front chest flap
                pockets and open side-seam pockets. The sleeves are fully lined
                for added warmth and it's made with a GRS-certified recycled
                Italian wool and GRS-certified (recycled) nylon blend. Thick,
                cozy, comfy, and oh-so easy to layer. With the goal of
                increasing the use of recycled materials and reducing the
                harmful impacts of production, the Global Recycled Standard
                (GRS) sets requirements for third-party certification of
                recycled input in products—including chain of custody, social
                and environmental practices, and chemical restrictions.
              </Text>
            </div>
          </div>
        </div>

        <div className="absolute bottom-[-4.88rem] right-0 z-[8rem] m-auto flex w-full w-[34%] flex-col gap-[1.25rem] bg-[#ffffff] md:gap-[3.94rem] sm:gap-[2.63rem]">
          <div className="flex flex-col items-end gap-[1.50rem] py-[0.50rem]">
            <Img
              src="images/img_x.svg"
              alt="X"
              className="h-[1.25rem] w-[1.50rem] md:mr-0"
            />
            <CartColumnOne />
            <CartRowcontinueTo />
          </div>
        </div>
      </div>
    </>
  );
}
