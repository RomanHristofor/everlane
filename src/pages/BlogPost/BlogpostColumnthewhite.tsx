import React from "react";
import { Button, Img, Text, Heading, Slider } from "../../components";
import AliceCarousel, { EventObject } from "react-alice-carousel";

export default function BlogpostColumnthewhite() {
  const [sliderState, setSliderState] = React.useState(0);
  const sliderRef = React.useRef<AliceCarousel>(null);

  return (
    <div className="mt-[3.88rem] flex flex-col items-center gap-[2.25rem] px-[3.50rem] md:px-[1.25rem]">
      <Heading
        size="heading8xl"
        as="h2"
        className="text-[2.25rem] font-semibold md:text-[2.38rem] sm:text-[2.25rem]"
      >
        The White Whites Edit
      </Heading>

      <div className="relative h-[24.38rem] content-center self-stretch md:h-auto">
        <div className="w-full px-[3.50rem] md:px-[1.25rem]">
          <div className="flex w-full gap-[1.38rem] md:mx-0 md:flex-col">
            <Slider
              autoPlay
              autoPlayInterval={2000}
              responsive={{
                "0": { items: 1 },
                "551": { items: 2 },
                "1051": { items: 5 },
              }}
              disableButtonsControls
              activeIndex={sliderState}
              onSlideChanged={(e: EventObject) => {
                setSliderState(e?.item);
              }}
              ref={sliderRef}
              items={[...Array(15)].map(() => (
                <React.Fragment key={Math.random()}>
                  <div className="px-[0.63rem]">
                    <div className="flex flex-1 flex-col gap-[0.38rem] md:self-stretch">
                      <Img
                        src="images/img_image_350x236.png"
                        alt="Image"
                        className="h-[21.88rem] object-cover"
                      />
                      <div className="flex flex-col items-start gap-[0.13rem]">
                        <div className="flex flex-wrap gap-[1.00rem]">
                          <Text
                            as="p"
                            className="text-[0.75rem] font-normal tracking-[0.00rem]"
                          >
                            The Cashmere Boxy Crew Sweater
                          </Text>
                        </div>
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem]"
                        >
                          $139
                        </Text>
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#737373]"
                        >
                          Bone
                        </Text>
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 top-0 m-auto flex h-max flex-1 items-center justify-between gap-[1.25rem]">
          <Button
            size="xl"
            shape="square"
            onClick={() => {
              sliderRef.current?.slidePrev();
            }}
            className="w-[2.50rem] px-[0.38rem]"
          >
            <Img src="images/img_vector.svg" />
          </Button>
          <Button
            shape="square"
            onClick={() => {
              sliderRef.current?.slideNext();
            }}
            className="mr-[0.75rem] w-[0.75rem]"
          >
            <Img src="images/img_vector_gray_900.svg" />
          </Button>
        </div>
      </div>

      <Button
        size="3xl"
        className="min-w-[15.00rem] rounded-lg px-[2.13rem] font-['Maison_Neue'] font-semibold tracking-[0.00rem] text-[#ffffff] sm:px-[1.25rem]"
      >
        Shop Now
      </Button>
    </div>
  );
}
