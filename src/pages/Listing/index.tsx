import { Helmet } from "react-helmet";
import { ChipView, Text, Img, Heading, CheckBox } from "../../components";
import Footer from "../../components/Footer";
import Header from "../../components/Header";
import ListingColumnhomemen from "./ListingColumnhomemen";
import ListingGrid30off from "./ListingGrid30off";
import React, { Suspense, useState } from "react";

const data = [
  { blackone: "images/img_play.svg", blacktwo: "Black" },
  { blackone: "images/img_play_blue_800.svg", blacktwo: "Blue" },
  { blackone: "images/img_play_1.svg", blacktwo: "Brown" },
  { blackone: "images/img_play_gray_700.svg", blacktwo: "Green" },
  { blackone: "images/img_mobile.svg", blacktwo: "Gray" },
  { blackone: "images/img_play_yellow_800.svg", blacktwo: "Orange" },
  { blackone: "images/img_close.svg", blacktwo: "Pink" },
  { blackone: "images/img_red_800.svg", blacktwo: "Red" },
  { blackone: "images/img_close_gray_500.svg", blacktwo: "Tan" },
];

export default function ListingPage() {
  const [chipOptions1, setChipOptions1] = useState([
    { value: 1, label: "XXS" },
    { value: 2, label: "XS" },
    { value: 3, label: "S" },
    { value: 4, label: "M" },
    { value: 5, label: "L" },
    { value: 6, label: "XL" },
    { value: 7, label: "XXL" },
    { value: 8, label: "XXXL" },
  ]);
  const [selectedChipOptions1, setSelectedChipOptions1] = useState<number[]>(
    []
  );

  const [chipOptions, setChipOptions] = useState([
    { value: 1, label: "36" },
    { value: 2, label: "38" },
    { value: 3, label: "40" },
    { value: 4, label: "42" },
    { value: 5, label: "44" },
    { value: 6, label: "46" },
    { value: 7, label: "48" },
    { value: 8, label: "50" },
  ]);
  const [selectedChipOptions, setSelectedChipOptions] = useState<number[]>([]);

  return (
    <>
      <Helmet>
        <title>Roman’s kh</title>
        <meta
          name="description"
          content="Web site created using create-react-app"
        />
      </Helmet>
      <div className="w-full bg-[#ffffff]">
        <div>
          <Header />

          <div className="flex items-start justify-center gap-[1.00rem] p-[1.88rem] md:flex-col sm:p-[1.25rem]">
            <div className="w-[14%] md:w-full">
              <div className="flex border-b border-solid border-[#dddddd] py-[1.00rem]">
                <Text
                  as="p"
                  className="text-[0.75rem] font-normal tracking-[0.00em] !text-[#000000]"
                >
                  249 Products
                </Text>
              </div>

              <div className="mb-[1.50rem]">
                <div className="flex flex-col items-center">
                  <div className="flex items-center justify-between gap-[1.25rem] self-stretch py-[1.00rem]">
                    <Heading
                      size="headingxl"
                      as="h1"
                      className="text-[0.88rem] font-semibold tracking-[0.00em] !text-[#262626]"
                    >
                      Category
                    </Heading>
                    <Img
                      src="images/img_caretop.svg"
                      alt="Caretup"
                      className="h-[0.75rem] w-[0.75rem]"
                    />
                  </div>

                  <CheckBox
                    name="everyoneallgend"
                    label="Everyone - All Gender Collection"
                    id="everyoneallgend"
                    className="gap-[0.56rem] text-left font-sans text-[0.75rem] leading-[1.00rem] tracking-[0.00rem] text-[#000000]"
                  />
                  <CheckBox
                    name="accessoriesgift"
                    label="Accessories & Gift Cards"
                    id="accessoriesgift"
                    className="mt-[0.38rem] gap-[0.50rem] py-[0.50rem] pr-[1.13rem] font-sans text-[0.75rem] tracking-[0.00rem] text-[#000000]"
                  />
                  <CheckBox
                    name="backpacksweeken"
                    label="Backpacks, Weekenders & Duffle Bags"
                    id="backpacksweeken"
                    className="mt-[0.38rem] gap-[0.50rem] text-left font-sans text-[0.75rem] leading-[1.00rem] tracking-[0.00rem] text-[#000000]"
                  />
                  <CheckBox
                    name="dressshirtssbutt"
                    label="Dress Shirts & Button Downs"
                    id="dressshirtssbutt"
                    className="mt-[0.38rem] gap-[0.50rem] text-left font-sans text-[0.75rem] leading-[1.00rem] tracking-[0.00rem] text-[#000000]"
                  />
                </div>

                <div className="mt-[0.38rem] self-stretch">
                  <div className="flex flex-col items-start">
                    <div className="flex items-center gap-[0.50rem] self-stretch">
                      <div className="h-[2.00rem] w-[2.00rem] rounded border-[0.5px] border-solid border-[#000000] bg-[#ffffff]" />
                      <Text
                        as="p"
                        className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#000000]"
                      >
                        Hoodies & Sweatshirts
                      </Text>
                    </div>
                    <Text
                      as="p"
                      className="relative mt-[-0.63rem] text-[0.75rem] font-normal tracking-[0.00rem] !text-[#4c4c4b]"
                    >
                      View More +
                    </Text>
                  </div>
                </div>
              </div>

              <div className="mt-[1.25rem] flex items-end justify-between gap-[1.25rem] border-t border-solid border-[#dddddc] py-[1.00rem]">
                <Heading
                  size="headingxl"
                  as="h2"
                  className="me-[0.50rem] text-[0.88rem] font-semibold tracking-[0.00em] text-[#262626]"
                >
                  Color
                </Heading>
                <Img
                  src="images/img_caretop.svg"
                  alt="Caretup"
                  className="h-[0.75rem] w-[0.75rem]"
                />
              </div>

              <div className="flex flex-col items-start gap-[0.75rem]">
                <Suspense fallback={<p>Loading feed...</p>}>
                  <div className="grid grid-cols-3 gap-y-[1.00rem] self-stretch sm:grid-cols-1">
                    {data.map((d, index) => (
                      <div
                        key={`gridbackone${index}`}
                        className="flex w-full flex-col items-center gap-[0.50rem] px-[1.00rem]"
                      >
                        <img
                          src={d.blackone}
                          alt={d.blacktwo}
                          className="h-[1.50rem] w-[1.50rem]"
                        />
                        <Text
                          as="p"
                          className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#000000]"
                        >
                          {d.blacktwo}
                        </Text>
                      </div>
                    ))}
                  </div>
                </Suspense>
                <Text
                  as="p"
                  className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#4c4c4b]"
                >
                  View More +
                </Text>
              </div>

              <div className="mt-[1.25rem] flex items-end justify-between gap-[1.25rem] border-t border-solid border-[#dddddc] py-[1.00rem]">
                <Heading
                  size="headingxl"
                  as="h2"
                  className="me-[0.50rem] text-[0.88rem] font-semibold tracking-[0.00em] text-[#262626]"
                >
                  Size
                </Heading>
                <Img
                  src="images/img_caretop.svg"
                  alt="Caretup"
                  className="h-[0.75rem] w-[0.75rem]"
                />
              </div>

              <div className="flex flex-col items-start gap-[0.50rem]">
                <Text
                  as="p"
                  className="text-[0.75rem] font-normal tracking-[0.00rem] text-[#4c4c4b]"
                >
                  Waist
                </Text>
                <ChipView
                  options={chipOptions}
                  setOptions={setChipOptions}
                  values={selectedChipOptions}
                  setValues={setSelectedChipOptions}
                  className="flex flex-wrap gap-x-[0.25rem] gap-y-[0.50rem] self-stretch"
                >
                  {(option) => (
                    <React.Fragment key={option.index}>
                      {option.isSelected ? (
                        <div onClick={option.toggle}>
                          <span className="flex h-[2.50rem] cursor-pointer flex-row items-center space-pre-wrap bg-[#262626] px-[0.75rem] font-sans text-[0.75rem] tracking-[0.00rem] text-[#ffffff]">
                            {option.label}
                          </span>
                        </div>
                      ) : (
                        <div onClick={option.toggle}>
                          <span className="flex h-[2.50rem] cursor-pointer flex-row items-center bg-[#f5f4f4] px-[0.75rem] font-sans text-[0.75rem] tracking-[0.00rem] text-[#262626]">
                            {option.label}
                          </span>
                        </div>
                      )}
                    </React.Fragment>
                  )}
                </ChipView>
              </div>

              <div className="flex flex-col items-start gap-[0.50rem]">
                <Text
                  as="p"
                  className="text-[0.75rem] font-normal tracking-[0.00rem] !text-[#4c4c4b]"
                >
                  Clothing
                </Text>
                <ChipView
                  options={chipOptions1}
                  setOptions={setChipOptions1}
                  values={selectedChipOptions1}
                  setValues={setSelectedChipOptions1}
                  className="flex flex-wrap gap-x-[0.25rem] gap-y-[0.50rem] self-stretch"
                >
                  {(option) => (
                    <React.Fragment key={option.index}>
                      {option.isSelected ? (
                        <div onClick={option.toggle}>
                          <span className="flex h-[2.50rem] cursor-pointer flex-row items-center space-pre-wrap bg-[#262626] px-[0.75rem] font-sans text-[0.75rem] tracking-[0.00rem] text-[#ffffff]">
                            {option.label}
                          </span>
                        </div>
                      ) : (
                        <div onClick={option.toggle}>
                          <span className="flex h-[2.50rem] cursor-pointer flex-row items-center bg-[#f5f4f4] px-[0.75rem] font-sans text-[0.75rem] tracking-[0.00rem] text-[#262626]">
                            {option.label}
                          </span>
                        </div>
                      )}
                    </React.Fragment>
                  )}
                </ChipView>
              </div>
            </div>

            <div className="flex w-[78%] flex-col gap-[0.50rem] self-center md:w-full">
              <ListingColumnhomemen />
              <ListingGrid30off />
            </div>
          </div>

          <Footer className="mx-[4.50rem] mt-[3.75rem] flex-col md:mx-0" />
        </div>
      </div>
    </>
  );
}
