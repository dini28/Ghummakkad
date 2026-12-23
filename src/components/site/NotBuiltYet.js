import Button from "./Button";

/** Stands in for pages of the new design that come in a later step, so no link is broken. */
export default function NotBuiltYet({ title, back = "/", backLabel = "Go to home", children }) {
  return (
    <div className="page-width flex min-h-130 flex-col items-start gap-5 pb-16 pt-12">
      <h1 className="type-h1 text-maroon">{title}</h1>
      <p className="type-large text-text-muted">This page is not built yet.</p>
      {children}
      <Button kind="secondary" href={back}>
        {backLabel}
      </Button>
    </div>
  );
}
