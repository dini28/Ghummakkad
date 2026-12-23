/** Same shape as the hotel card, so nothing jumps when the stays arrive. */
export default function LoadingCard() {
  return (
    <div aria-hidden="true" className="overflow-hidden rounded-card border border-line-light bg-white motion-safe:animate-pulse">
      <div className="h-50 bg-tint" />
      <div className="space-y-3 p-4">
        <div className="h-5 w-55 max-w-full rounded-[6px] bg-tint" />
        <div className="h-3.5 w-35 rounded-[6px] bg-tint" />
        <div className="h-6 w-45 rounded-[6px] bg-tint" />
      </div>
    </div>
  );
}
