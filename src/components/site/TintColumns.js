/** Three columns on one tinted panel, with a line between them. Used for seasons and day plans. */
export default function TintColumns({ items }) {
  return (
    <div className="grid divide-y divide-line-light bg-tint lg:grid-cols-3 lg:divide-x lg:divide-y-0">
      {items.map(({ title, lead, text, extra }) => (
        <div key={title} className="flex flex-col gap-2 p-6 lg:p-8">
          <h3 className="type-h2 text-maroon">{title}</h3>
          <p className="type-strong">{lead}</p>
          <p className="text-text-muted">{text}</p>
          {extra && (
            <div className="mt-auto pt-2">
              <p className="type-strong">{extra.title}</p>
              <p className="text-text-muted">{extra.text}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
