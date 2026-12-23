"use client";

import { useState } from "react";
import Ornament from "./Ornament";
import PalaceFrame from "./PalaceFrame";
import SearchBar from "./SearchBar";

/** On wide screens, opening the search swaps the photo for the search panel. */
export default function HomeHero({ search, today }) {
  const [searching, setSearching] = useState(false);
  const whenClosed = searching ? "lg:hidden" : "";
  return (
    <section className="page-width flex flex-col items-center pt-10 text-center lg:pt-12">
      <h1 className={`type-display max-w-[900px] text-maroon ${whenClosed}`}>
        Find a stay in Rajasthan and know the full price first
      </h1>
      {searching && <h1 className="type-h1 hidden text-maroon lg:block">Where, when and who</h1>}
      <div className="mt-4">
        <Ornament />
      </div>
      <p className={`type-large mt-4 max-w-[700px] text-text-muted ${whenClosed}`}>
        Havelis, guest houses and desert camps, with taxes and fees shown from the start.
      </p>
      <PalaceFrame
        photo="/assets/images/web/hero.webp"
        photoClassName="object-[50%_78%] brightness-140 saturate-80"
        className={`mt-6 h-60 md:h-85 ${whenClosed}`}
      />
      <div
        className={`relative -mt-12 w-full px-3 text-left md:px-6 desk:px-0 ${
          searching ? "max-w-[1080px] lg:mt-6 lg:max-w-none lg:px-0" : "max-w-[1080px]"
        }`}
      >
        <SearchBar search={search} today={today} inline onOpenChange={setSearching} />
      </div>
    </section>
  );
}
