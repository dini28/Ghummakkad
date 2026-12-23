import Icon from "./Icon";

/** A list of questions that open and close. The first one starts open unless openFirst is false. */
export default function Questions({ items, openFirst = true, heading: Heading = "h3" }) {
  return (
    <div className="border-t border-line-light">
      {items.map(({ question, answer }, index) => (
        <details key={question} open={openFirst && index === 0} className="group border-b border-line-light">
          <summary className="focus-ring flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
            <Heading className="type-h3">{question}</Heading>
            <Icon name="button-plus" size={22} className="group-open:hidden" />
            <Icon name="button-minus" size={22} className="hidden group-open:block" />
          </summary>
          <p className="max-w-[640px] pb-5 text-text-muted">{answer}</p>
        </details>
      ))}
    </div>
  );
}
