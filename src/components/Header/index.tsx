import { Text, Img, Heading } from "./..";
import React from "react";

interface Props {
  className?: string;
}

export default function Header({ ...props }: Props) {
  return (
    <header {...props} className={`${props.className} bg-[#ffffff]`}>
      {/*<div className="flex justify-between gap-[1.25rem] self-stretch bg-[#000000] px-[1.88rem] py-[0.38rem] sm:flex-col sm:px-[1.25rem]">*/}
      {/*  <div className="flex items-center gap-[0.5rem] md:flex-col">*/}
      {/*    <Heading*/}
      {/*      as="p"*/}
      {/*      className="text-[0.75rem] font-semibold tracking-[0.08rem] text-[#ffffff]"*/}
      {/*    >*/}
      {/*      Get early access on launches and offers.*/}
      {/*    </Heading>*/}
      {/*    <Text*/}
      {/*      as="p"*/}
      {/*      className="text-[0.75rem] font-normal tracking-[0.08rem] text-[#ffffff] underline"*/}
      {/*    >*/}
      {/*      Sign Up for Texts*/}
      {/*    </Text>*/}
      {/*    <Img*/}
      {/*      src="images/img_arrow_left.svg"*/}
      {/*      alt="ArrowLeft"*/}
      {/*      className="h-[0.88rem] w-[0.88rem] md:w-full"*/}
      {/*    />*/}
      {/*  </div>*/}
      {/*  <div className="flex items-center gap-[0.75rem]">*/}
      {/*    <Img*/}
      {/*      src="images/img_group.png"*/}
      {/*      alt="image"*/}
      {/*      className="h-[0.88rem] object-cover"*/}
      {/*    />*/}
      {/*    <Text*/}
      {/*      as="p"*/}
      {/*      className="text-[0.75rem] font-normal tracking-[0.08rem] text-[#ffffff]"*/}
      {/*    >*/}
      {/*      USD*/}
      {/*    </Text>*/}
      {/*  </div>*/}
      {/*</div>*/}

      <div className="flex flex-1 flex-col items-center gap-[1.25rem] self-stretch">
        <div className="flex items-center justify-between gap-[1.25rem] self-stretch border border-solid border-[#dddddd] px-[5.00rem] md:px-[1.25rem]">
          <ul className="flex items-start gap-[1.50rem] font-sans text-[0.75rem] tracking-[0.08rem] text-[#262626]">
            <li className="px-4 py-3">
              <a href="#">
                <Text
                  as="p"
                  className="text-[0.75rem] font-normal tracking-[0.08rem]"
                >
                  Women
                </Text>
              </a>
            </li>
            <li className="px-4 py-3">
              {/*<div className="flex flex-col items-center gap-[1.13rem] px-[0.75rem]">*/}
              <a href="#">
                <Text
                  as="p"
                  className="text-[0.75rem] font-normal tracking-[0.08rem]"
                >
                  Men
                </Text>
              </a>
            </li>
            <li className="px-4 py-3">
              <a href="#">
                <Text
                  as="p"
                  className="text-[0.75rem] font-normal tracking-[0.08rem]"
                >
                  About
                </Text>
              </a>
            </li>
            <li className="px-4 py-3">
              <a href="#">
                <Text
                  as="p"
                  className="text-[0.75rem] font-normal tracking-[0.08rem]"
                >
                  Everworld Stories
                </Text>
              </a>
            </li>
          </ul>

          <div className="relative mt-[-0.13rem] flex flex-col items-end gap-[2.50rem] sm:ml-0">
            <Img
              src="svg/img_header_logo.svg"
              alt="Header logo"
              className="h-[0.88rem] w-full object-contain md:w-[7.88rem]"
            />
          </div>

          <div className="flex w-[8%] justify-between gap-[1.25rem]">
            <a href="#">
              <Img
                src="svg/img_magnifyingglass.svg"
                alt="search"
                className="h-[1.00rem] w-[1.00rem]"
              />
            </a>
            <a href="#">
              <Img
                src="svg/img_lock.svg"
                alt="Lock"
                className="h-[1.00rem] w-[1.00rem]"
              />
            </a>
            <a href="#">
              <Img
                src="svg/img_shoppingcartsimple.svg"
                alt="Cart"
                className="h-[1.00rem] w-[1.00rem]"
              />
            </a>
          </div>
        </div>

        <div className="flex items-center gap-[1.13rem] md:flex-col">
          <div className="flex items-center sm:flex-col">
            <div className="relative z-[1] self-end font-sans text-[0.75rem] tracking-[0.08rem] text-[#262626]">
              <ul className="flex flex-row items-center gap-[1.50rem]">
                <li className="px-4 py-3">
                  <a href="#">
                    <Text
                      as="p"
                      className="text-[0.75rem] font-normal tracking-[0.08rem]"
                    >
                      Holiday Gifting
                    </Text>
                  </a>
                </li>
                <li className="px-4 py-3">
                  <a href="#">
                    <Text
                      as="p"
                      className="text-[0.75rem] font-normal tracking-[0.08rem]"
                    >
                      New Arrivals
                    </Text>
                  </a>
                </li>
                <li className="px-4 py-3">
                  <a href="#">
                    <Text
                      as="p"
                      className="text-[0.75rem] font-normal tracking-[0.08rem]"
                    >
                      Best Sellers
                    </Text>
                  </a>
                </li>
                <li className="px-4 py-3">
                  <a href="#">
                    <Text
                      as="p"
                      className="text-[0.75rem] font-normal tracking-[0.08rem]"
                    >
                      Clothing
                    </Text>
                  </a>
                </li>
                <li className="px-4 py-3">
                  <a href="#">
                    <Text
                      as="p"
                      className="mr-[0.25rem] text-[0.75rem] font-normal tracking-[0.08rem] md:mr-0"
                    >
                      Tops & Sweaters
                    </Text>
                  </a>
                </li>
                <li className="px-4 py-3">
                  <a href="#">
                    <Text
                      as="p"
                      className="text-[0.75rem] font-normal tracking-[0.08rem]"
                    >
                      Pants & Jeans
                    </Text>
                  </a>
                </li>
                <li className="px-4 py-3">
                  <a href="#">
                    <Text
                      as="p"
                      className="text-[0.75rem] font-normal tracking-[0.08rem]"
                    >
                      Outerwear
                    </Text>
                  </a>
                </li>
                <li className="px-4 py-3">
                  <a href="#">
                    <Text
                      as="p"
                      className="text-[0.75rem] font-normal tracking-[0.08rem]"
                    >
                      Shoes & Bags
                    </Text>
                  </a>
                </li>
                <li className="px-4 py-3">
                  <a href="#">
                    <Text
                      as="p"
                      className="text-[0.75rem] font-normal tracking-[0.08rem] text-[#d0021b]"
                    >
                      Sale
                    </Text>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/*<div className="flex flex-wrap gap-[1.50rem] self-end font-sans text-[0.75rem] tracking-[0.08rem] text-[#262626]">*/}
          {/*  <ul>*/}
          {/*    */}
          {/*  </ul>*/}
          {/*</div>*/}
        </div>
      </div>
    </header>
  );
}
