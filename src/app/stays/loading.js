import LoadingCard from "@/components/site/LoadingCard";

export default function Loading() {
  return (
    <>
      <div className="h-24 bg-tint lg:h-36" />
      <div className="page-width flex flex-col gap-8 pb-16 pt-12">
        <h1 className="type-h1 text-maroon" role="status">
          Finding stays
        </h1>
        <p className="text-text-muted">Checking rooms for your dates.</p>
        <div className="grid gap-x-6 gap-y-8 md:grid-cols-2 desk:grid-cols-3">
          {Array.from({ length: 6 }, (_, index) => (
            <LoadingCard key={index} />
          ))}
        </div>
      </div>
    </>
  );
}
