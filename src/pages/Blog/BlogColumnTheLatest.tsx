import { Button, Heading } from "../../components";
import UserProfile from "../../components/UserProfile";
import React, { Suspense } from "react";

const data = [
  { headlineText: "How To Style Winter Whites", styleButton: "Style" },
  { headlineText: "We Won A Glossy Award" },
  {
    headlineText: "Coordinate Your Style: Matching Outfits for Everyone",
    styleButton: "Style",
  },
  { headlineText: "Black Friday Fund 2023", styleButton: "Style" },
  { headlineText: "What to Wear this Season: Holiday Outfits & Ideas" },
  { headlineText: "Thanksgiving Outfit Ideas", styleButton: "Style" },
];

export default function BlogColumnTheLatest() {
  return (
    <div className="flex flex-col items-start gap-[0.75rem]">
      <Heading
        size="heading9xl"
        as="h1"
        className="text-[3.38rem] font-semibold md:text-[2.88rem] sm:text-[2.50rem]"
      >
        The Latest
      </Heading>
      <div className="flex flex-col items-center gap-[2.50rem] self-stretch">
        <div className="grid grid-cols-3 justify-center gap-[1.50rem] self-stretch md:grid-cols-2 sm:grid-cols-1">
          <Suspense fallback={<div>Loading feed...</div>}>
            {data.map((d, index) => (
              <UserProfile {...d} key={"blogOne" + index} />
            ))}
          </Suspense>
        </div>
        <Button
          size="3xl"
          className="min-w-[15.00rem] rounded-lg px-[2.13rem] font-['Maison_Neue'] font-semibold tracking-[0.00rem] text-[#ffffff] sm:px-[1.25rem]"
        >
          Load more Articals
        </Button>
      </div>
    </div>
  );
}
