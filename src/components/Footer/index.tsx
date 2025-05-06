import React from "react";
import {Text, Button, Img, Input, Heading} from "./..";

interface Props {
  className?: string;
}

const footerLinks = [
  {
    title: "Account",
    links: ["Log In", "Sign Up", "Redeem a Gift Card"],
  },
  {
    title: "Company",
    links: [
      "About",
      "Environmental Initiatives",
      "Factories",
      "DEI",
      "Careers",
      "International",
      "Accessibility",
    ],
  },
  {
    title: "Get Help",
    links: ["Help Center", "Return Policy", "Shipping Info", "Bulk Orders"],
  },
  {
    title: "Connect",
    links: ["Facebook", "Instagram", "Twitter", "Affiliates", "Out Stores"],
  },
];

const legalLinks = [
  "Privacy Policy",
  "Terms of Service",
  "Do Not Sell or Share My Personal Information",
  "CS Supply Chain Transparency",
  "Vendor Code of Conduct",
  "Sitemap Pages",
  "Sitemap Products",
];

export default function Footer({className}: Props) {
  return (
    <footer className={`${className} bg-[#f5f4f4] py-10`}>
      <div className="max-w-[1200px] mx-auto w-full px-4 flex flex-wrap justify-between gap-10">
        {footerLinks.map((section) => (
          <div key={section.title} className="flex flex-col gap-4 min-w-[150px]">
            <Heading as="p" className="text-base font-semibold text-[#262626]">
              {section.title}
            </Heading>
            <ul className="flex flex-col gap-2">
              {section.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-[#737373]">
                    <Text as="p">{link}</Text>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="flex flex-col gap-4 min-w-[300px]">
          <Heading as="p" className="text-base font-semibold text-[#262626]">
            Subscribe
          </Heading>
          <div className="flex border border-[#ddddbc] w-full">
            <Input
              name="email"
              placeholder="Email Address"
              className="flex-1 px-4 py-2 text-sm focus:outline-none"
            />
            <Button className="w-12 h-full bg-[#262626] flex items-center justify-center ml-[29px]">
              <Img src="svg/img_arrow_left.svg" alt="Submit"/>
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto w-full px-4 mt-10 flex flex-col items-center gap-4">
        <div className="flex flex-wrap justify-center gap-6 text-xs text-[#737373] text-center">
          {legalLinks.map((item) => (
            <a key={item} href="#">
              <Text as="p">{item}</Text>
            </a>
          ))}
        </div>
        <Text as="p" className="text-xs text-[#737373] text-center">
          © 2025 All Rights Reserved
        </Text>
      </div>
    </footer>
  );
}
