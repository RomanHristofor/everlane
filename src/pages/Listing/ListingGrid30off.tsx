import Common from "../../components/Common";
import React, { Suspense } from "react";

export default function ListingGrid30off() {
  return (
    <div className="grid grid-cols-3 justify-center gap-[1.25rem] md:grid-cols-2 sm:grid-cols-1">
      <Suspense fallback={<div>Loading feed...</div>}>
        {[...Array(9)].map((d, index) => (
          <Common key={"grid30off" + index} />
        ))}
      </Suspense>
    </div>
  );
}
