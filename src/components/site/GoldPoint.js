import Icon from "./Icon";

/** A short centred fact, with a gold icon or a link if there is one. */
export default function GoldPoint({ icon, title, children, link }) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-2 text-center">
      {icon && <Icon name={icon} size={28} />}
      <h3 className="type-h3">{title}</h3>
      <p className="text-text-muted">{children}</p>
      {link}
    </div>
  );
}
