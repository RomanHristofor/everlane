import { Text, Heading, Img, RatingBar, Slider } from "../../components";
import React from "react";
import AliceCarousel, { EventObject } from "react-alice-carousel";

export default function ProductdetailColumnreviews() {
  const [sliderState, setSliderState] = React.useState(0);
  const sliderRef = React.useRef<AliceCarousel>(null);

  return (
    <div className="flex flex-col items-center gap-[2.50rem] px-[3.50rem] md:px-[1.25rem]">
      <Heading
        size="heading3xl"
        as="h2"
        className="text-[1.50rem] font-semibold text-[#262626] md:text-[1.38rem]"
      >
        Reviews
      </Heading>
      <div className="relative h-[15.13rem] w-[78%] content-center md:h-auto">
        <div className="mx-auto flex h-full w-full">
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
            onSlideChanged={(e: EventObject) => setSliderState(e?.item)}
            ref={sliderRef}
          >
            {[...Array(3)].map((_, i) => (
              <React.Fragment key={`tab${i}`}>
                <div className="flex w-full flex-col gap-[2.25rem] px-[1.25rem]">
                  <div className="mx-[1.25rem] mb-[3.00rem] flex w-full items-start md:mx-0 md:flex-col">
                    <div className="flex-1 flex-col items-start gap-[0.88rem] md:self-stretch">
                      <Heading
                        size="heading2xl"
                        as="h3"
                        className="text-[1.00rem] font-semibold tracking-[0.00rem] text-[#262626]"
                      >
                        5.0 Overall Rating
                      </Heading>
                      <RatingBar
                        value={1}
                        isEditable={true}
                        size={22}
                        className="flex gap-[0.63rem]"
                      />
                    </div>

                    <div className="flex w-[30%] flex-col gap-[0.50rem] self-end md:w-full">
                      <div className="flex items-center justify-center gap-[0.25rem]">
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#737373]"
                        >
                          5
                        </Text>
                        <Img
                          src="images/img_star_gray_900.svg"
                          alt="Image"
                          className="h-[1.13rem] w-[1.13rem]"
                        />
                        <Text as="p" className="flex-1 bg-[#262626]" />
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#737373]"
                        >
                          2
                        </Text>
                      </div>
                      <div className="flex items-center justify-center gap-[0.25rem]">
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#737373]"
                        >
                          4
                        </Text>
                        <Img
                          src="images/img_star_gray_900.svg"
                          alt="Image"
                          className="h-[1.13rem] w-[1.13rem]"
                        />
                        <Text as="p" className="flex-1 bg-[#dddddc]" />
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#737373]"
                        >
                          0
                        </Text>
                      </div>
                      <div className="flex items-center justify-center gap-[0.25rem]">
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#737373]"
                        >
                          3
                        </Text>
                        <Img
                          src="images/img_star_gray_900.svg"
                          alt="Image"
                          className="h-[1.13rem] w-[1.13rem]"
                        />
                        <Text as="p" className="flex-1 bg-[#dddddc]" />
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#737373]"
                        >
                          0
                        </Text>
                      </div>
                      <div className="flex items-center justify-center gap-[0.25rem]">
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#737373]"
                        >
                          2
                        </Text>
                        <Img
                          src="images/img_star_gray_900.svg"
                          alt="Image"
                          className="h-[1.13rem] w-[1.13rem]"
                        />
                        <Text as="p" className="flex-1 bg-[#dddddc]" />
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#737373]"
                        >
                          0
                        </Text>
                      </div>
                      <div className="flex items-center justify-center gap-[0.25rem]">
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#737373]"
                        >
                          1
                        </Text>
                        <Img
                          src="images/img_star_gray_900.svg"
                          alt="Image"
                          className="h-[1.13rem] w-[1.13rem]"
                        />
                        <div className="relative h-[0.38rem] flex-1">
                          <div
                            style={{ width: "0%" }}
                            className="absolute h-full w-full bg-[#dddddc]"
                          />
                        </div>
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#737373]"
                        >
                          0
                        </Text>
                      </div>
                    </div>
                  </div>

                  <div className="ml-[3.38rem] flex w-[30%] flex-col items-start gap-[2.00rem] md:ml-0 md:w-full">
                    <Heading
                      size="heading2xl"
                      as="h4"
                      className="text-[1.00rem] font-semibold tracking-[0.00rem] text-[#262626]"
                    >
                      Runs slightly large
                    </Heading>
                    <div className="flex flex-wrap justify-between gap-[1.25rem] self-stretch">
                      <Text
                        as="p"
                        className="text-[0.75rem] font-normal tracking-[0.00rem]"
                      >
                        Run small
                      </Text>
                      <Text
                        as="p"
                        className="text-[0.75rem] font-normal tracking-[0.00rem]"
                      >
                        Run large
                      </Text>
                    </div>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </Slider>
        </div>

        <div className="absolute left-0 right-0 top-[13%] mx-[3.50rem] flex flex-1 justify-end md:mx-0">
          <div className="h-[0.50rem] w-[3.00rem] bg-[#dddddc]" />
          <div className="h-[0.50rem] w-[3.00rem] bg-[#dddddc]" />
          <div className="h-[0.50rem] w-[3.00rem] bg-[#262626]" />
          <div className="h-[0.50rem] w-[3.00rem] bg-[#dddddc]" />
        </div>
      </div>
    </div>
  );
}
