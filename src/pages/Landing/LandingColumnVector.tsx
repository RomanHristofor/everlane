import { Button, Img, Text, Slider } from "../../components";
import React, { useRef, useState } from "react";
import AliceCarousel, { EventObject } from "react-alice-carousel";

export default function LandingColumnVector() {
  const [sliderState, setSliderState] = useState(0);
  const sliderRef = useRef<AliceCarousel>(null);

  return (
    <div className="mt-[4.50rem] flex flex-col gap-[1.88rem]">
      <div className="mx-[2.13rem] flex items-center justify-center md:mx-0 md:flex-col">
        <Button
          onClick={() => {
            sliderRef?.current?.slidePrev();
          }}
          shape="square"
          className="w-[1.50rem] px-[0.25rem] md:px-[1.25rem]"
        >
          <Img src="images/img_vector.svg" />
        </Button>

        <div className="flex w-[99%] items-center justify-center md:w-full md:flex-col md:px-[1.25rem]">
          <div className="mx-auto flex w-full px-[3.50rem] md:self-stretch md:px-[1.25rem]">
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
              items={[...Array(3)].map((_, idx) => (
                <React.Fragment key={Math.random() + idx}>
                  <div className="flex items-center md:flex-col">
                    <div className="flex w-[48%] flex-col items-start gap-[2.50rem] md:w-full">
                      <Text
                        size="text2xl"
                        as="p"
                        className="text-[1.00rem] font-normal tracking-[0.00rem] !text-[#000000]"
                      >
                        People Are Talking
                      </Text>
                      <div className="flex flex-col gap-[0.88rem] self-stretch">
                        <div className="flex">
                          <Img
                            src="images/img_star.svg"
                            alt="Image"
                            className="h-[0.88rem] w-[0.88rem]"
                          />
                          <Img
                            src="images/img_star.svg"
                            alt="Image"
                            className="h-[0.88rem] w-[0.88rem]"
                          />
                          <Img
                            src="images/img_star.svg"
                            alt="Image"
                            className="h-[0.88rem] w-[0.88rem]"
                          />
                          <Img
                            src="images/img_star.svg"
                            alt="Image"
                            className="h-[0.88rem] w-[0.88rem]"
                          />
                          <Img
                            src="images/img_star.svg"
                            alt="Image"
                            className="h-[0.88rem] w-[0.88rem]"
                          />
                        </div>
                        <Text
                          size="text5xl"
                          as="p"
                          className="w-[74%] text-[1.50rem] font-normal leading-[2.06rem] !text-[#000000] md:w-full md:text-[1.38rem]"
                        >
                          “Love{" "}
                          <span className="text-[#00cc66]">this shirt!</span>{" "}
                          <span className="text-[#00ccff]">Fits</span> perfectly
                          and the fabric is thick without <br /> being stiff.”
                        </Text>
                      </div>
                      <Text
                        size="textxl"
                        as="p"
                        className="flex text-[0.88rem] font-normal tracking-[0.06rem] !text-[#000000]"
                      >
                        <span>— Jon5n5,&nbsp;</span>
                        <a href="#" className="inline underline">
                          The Heavyweight Overshirt
                        </a>
                      </Text>
                    </div>
                    <Img
                      src="images/img_image_694x530.png"
                      alt="Image"
                      className="h-[43.38rem] w-[46%] object-contain md:w-full"
                    />
                  </div>
                </React.Fragment>
              ))}
            />
          </div>
        </div>

        <Button
          shape="square"
          onClick={() => {
            sliderRef?.current?.slideNext();
          }}
          className="w-[1.50rem] px-[0.25rem]"
        >
          <Img src="images/img_vector_gray_900.svg" />
        </Button>
      </div>

      <div className="flex flex-col items-center gap-[4.50rem] md:gap-[3.88rem] sm:gap-[2.25rem]">
        <div className="flex items-center justify-center">
          {[...Array(4)].map((_, i) => (
            <React.Fragment key={i}>
              {sliderState >=
                i * (sliderRef.current?.state?.itemsInSlide || 1) &&
              sliderState <
                (i + 1) * (sliderRef.current?.state?.itemsInSlide || 1) ? (
                <div
                  onClick={() => {
                    sliderRef.current?.slideTo(
                      i * sliderRef.current?.state?.itemsInSlide
                    );
                  }}
                  className="mr-[0.75rem] inline-block h-[0.38rem] w-[0.38rem] cursor-pointer rounded-[50%] bg-[#262626]"
                />
              ) : (
                <div
                  onClick={() => {
                    sliderRef.current?.slideTo(
                      i * sliderRef.current?.state?.itemsInSlide
                    );
                  }}
                  className="mr-[0.75rem] inline-block h-[0.38rem] w-[0.38rem] cursor-pointer rounded-[50%] bg-[#dddddc]"
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="container-xs h-[0.06rem] bg-[#000000] md:px-[1.25rem]" />
    </div>
  );
}
