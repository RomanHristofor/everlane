import HolidayGiftPicks from "../../components/HolidayGiftPicks";
import React from "react";

export default function LandingListouroholiday() {
  return (
    <div className="mt-[5.63rem] flex gap-[1.25rem] pl-[11.50rem] pr-[3.50rem] md:flex-col md:px-[1.25rem]">
      <HolidayGiftPicks
        descriptionText="See the sustainability efforts behind each of our products."
        readMoreLink="Learn More"
      />
    </div>
  );
}
