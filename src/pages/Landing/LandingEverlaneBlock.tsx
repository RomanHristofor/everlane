import { Button, Img, Text, Slider } from "../../components";
import React, { useRef, useState } from "react";
import AliceCarousel, { EventObject } from "react-alice-carousel";

const data = [
  { text: "The Waffle Long-Sleeve Crew",  src: "images/slider/image_0.png", price: "$60", description: "Bone" },
  { text: "The Bomber Jacket | Uniform", src: "images/slider/image_1.png", price: "148",  description: "Toasted Coconut" },
  { text: "The Slim 4-Way Stretch Organic Jean | Uniform", src: "images/slider/image_2.png", price: "98",  description: "Dark Indigo" },
  { text: "The Heavyweight", src: "images/slider/image_3.png", price: "60",  description: "Heathered Brown" },
  { text: "The Essential Organic Crew", src: "images/slider/image_4.png", price: "30",  description: "Vintage Black" },
  { text: "The jeans", src: "images/slider/image_5.png", price: "120",  description: "Black" },
];

export default function LandingEverlaneBlock() {
  const [sliderState, setSliderState] = useState(0);
  const sliderRef = useRef<AliceCarousel>(null);

  return (
    <div className="mt-[11.25rem] flex flex-col gap-[1.88rem] px-[2.63rem]">
      <div className="flex flex-col items-center gap-[0.75rem] px-[3.50rem] md:px-[1.25rem]">
        <Text
          size="text5xl"
          as="p"
          className="text-[1.50rem] font-normal !text-[#000000] md:text-[1.38rem]"
        >
          Everlane Favorites
        </Text>
        <Text
          size="text2xl"
          as="p"
          className="text-[1.00rem] font-normal tracking-[0.00rem] !text-[#000000]"
        >
          Beautifully Functional. Purposefully Designed. Consciously Crafted.
        </Text>
      </div>

      <div className="flex items-center justify-center gap-[0.75rem] md:flex-col">
        {/*<Button*/}
        {/*  onClick={() => {*/}
        {/*    sliderRef?.current?.slidePrev();*/}
        {/*  }}*/}
        {/*  size="xl"*/}
        {/*  shape="square"*/}
        {/*  className="w-[2.50rem] px-[0.38rem] md:px-[1.25rem]"*/}
        {/*>*/}
        {/*  <Img src="svg/img_vector.svg" />*/}
        {/*</Button>*/}
        <div className="mx-auto flex w-full gap-[0.75rem] md:mx-0 md:flex-col md:self-stretch md:px-[1.25rem]">
          <Slider
            autoPlay
            autoPlayInterval={2000}
            responsive={{
              "0": { items: 1 },
              "551": { items: 1 },
              "1051": { items: 5 },
            }}
            disableButtonsControls
            activeIndex={sliderState}
            onSlideChanged={(e: EventObject) => {
              setSliderState(e?.item);
            }}
            ref={sliderRef}
            items={data.map((item, idx) => (
              <React.Fragment key={Math.random() + idx}>
                <div className="px-[0.3rem]">
                  <div className="flex flex-1 flex-col gap-[0.38rem] md:self-stretch">
                    <Img
                      src={item.src}
                      alt="Image"
                      className="h-[26.25rem] object-cover"
                    />
                    <div className="flex flex-col items-start gap-[0.13rem]">
                      <div className="flex flex-wrap justify-between gap-[1.25rem] self-stretch">
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem]"
                        >
                          {item.text}
                        </Text>
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem]"
                        >
                          {item.price}
                        </Text>
                      </div>
                      <Text
                        as="p"
                        className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#737373]"
                      >
                        {item.description}
                      </Text>
                    </div>
                  </div>
                </div>
              </React.Fragment>
            ))}
          />
        </div>
        {/*<Button*/}
        {/*  size="xl"*/}
        {/*  shape="square"*/}
        {/*  onClick={() => {*/}
        {/*    sliderRef?.current?.slideNext();*/}
        {/*  }}*/}
        {/*  className="w-[2.50rem] px-[0.38rem] md:px-[1.25rem]"*/}
        {/*>*/}
        {/*  <Img*/}
        {/*    src="svg/img_vector_gray_900.svg"*/}
        {/*    className="w-4 h-7 text-gray-900"*/}
        {/*  />*/}
        {/*</Button>*/}
      </div>
    </div>
  );
}
