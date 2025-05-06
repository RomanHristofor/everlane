import { Text } from "../../components";
import SeattleProfile from "../../components/SeattleProfile";
import React, { Suspense } from "react";

const data = [
  { locationName: "SEATTLE", locationDescription: "University Village" },
  {
    locationName: "SAN FRANCISCO",
    locationDescription: "Valencia Street, San Francisco",
  },
  { locationName: "PALO ALTO", locationDescription: "Stanford" },
  { locationName: "LOS ANGELES", locationDescription: "Abbot Kinney" },
  { locationName: "BOSTON", locationDescription: "Seaport" },
  { locationName: "NEW YORK", locationDescription: "Prince Street, New York" },
  { locationName: "BROOKLYN", locationDescription: "Williamsburg" },
  { locationName: "KING OF PRUSSIA", locationDescription: "King of Prussia" },
  { locationName: "GEORGETOWN", locationDescription: "Georgetown" },
];

export default function StoresColumnstores() {
  return (
    <div className="mx-[2.13rem] flex flex-col gap-[4.00rem] md:mx-0 sm:gap-[2.00rem]">
      <div className="flex flex-col items-center gap-[0.63rem] px-[3.50rem] md:px-[1.25rem]">
        <Text
          size="text7xl"
          as="p"
          className="text-[2.00rem] font-normal !text-[#000000] md:text-[1.88rem] sm:text-[1.75rem]"
        >
          Stores
        </Text>
        <Text
          size="text2xl"
          as="p"
          className="text-[1.00rem] font-normal tracking-[0.00rem] !text-[#000000]"
        >
          Find one of our 11 stores nearest you.
        </Text>
      </div>
      <div className="grid grid-cols-3 justify-center gap-[1.88rem] md:grid-cols-2 sm:grid-cols-1">
        <Suspense fallback={<div>Loading feed...</div>}>
          {data.map((d, index) => (
            <SeattleProfile {...d} key={"storesThree" + index} />
          ))}
        </Suspense>
      </div>
    </div>
  );
}
