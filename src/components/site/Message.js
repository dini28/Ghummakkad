import Icon from "./Icon";

export default function Message({ title, children }) {
  return (
    <div role="alert" className="flex w-full items-start gap-3 rounded-control border border-error bg-error-bg p-4 text-ink">
      <Icon name="message-error" />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="type-strong text-error">{title}</p>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}
