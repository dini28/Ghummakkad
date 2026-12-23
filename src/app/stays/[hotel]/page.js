import { notFound } from "next/navigation";
import HotelCard from "@/components/site/HotelCard";
import NotBuiltYet from "@/components/site/NotBuiltYet";
import { getHotel } from "@/data/hotels";
import { getTown } from "@/data/towns";
import { todayInIndia } from "@/lib/dates";
import { readSearch, toParams, withSearch } from "@/lib/search";

export async function generateMetadata({ params }) {
  return { title: getHotel((await params).hotel)?.name };
}

export default async function HotelPage({ params, searchParams }) {
  const hotel = getHotel((await params).hotel);
  if (!hotel) notFound();
  const address = toParams(await searchParams);
  if (!address.get("town")) address.set("town", hotel.town);
  const search = readSearch(address, todayInIndia());

  return (
    <NotBuiltYet
      title={hotel.name}
      back={withSearch("/stays", search)}
      backLabel={`Back to stays in ${getTown(search.town).name}`}
    >
      <div className="w-full max-w-96">
        <HotelCard hotel={hotel} search={search} heading="h2" />
      </div>
    </NotBuiltYet>
  );
}
