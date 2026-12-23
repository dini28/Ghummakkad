"use client";

import Button from "@/components/site/Button";
import Message from "@/components/site/Message";

export default function StaysError({ reset }) {
  return (
    <div className="page-width flex min-h-155 flex-col gap-8 pb-16 pt-12">
      <h1 className="type-h1 text-maroon">Stays</h1>
      <Message title="We could not load the stays">
        Check your connection and try again. Your dates and guests are kept.
      </Message>
      <div className="flex flex-wrap gap-4">
        <Button onClick={reset}>Try again</Button>
        <Button kind="secondary" href="/help">
          Get help
        </Button>
      </div>
    </div>
  );
}
