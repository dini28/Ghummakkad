import { Suspense } from "react";
import { connection } from "next/server";
import ResultsView from "@/components/site/ResultsView";
import { placeName, readSearch, toParams } from "@/lib/search";
import { todayInIndia } from "@/lib/dates";
import Loading from "./loading";

export async function generateMetadata({ searchParams }) {
  const search = readSearch(toParams(await searchParams), todayInIndia());
  return { title: `Stays in ${placeName(search)}` };
}

export default async function StaysPage() {
  await connection();
  return (
    <Suspense fallback={<Loading />}>
      <ResultsView today={todayInIndia()} />
    </Suspense>
  );
}
