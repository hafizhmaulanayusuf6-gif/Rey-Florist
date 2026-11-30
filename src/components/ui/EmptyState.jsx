import Button from '../shared/Button';

export default function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  actionTo,
  className = '',
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center border-y border-[#E5E6DF] px-6 py-14 text-center ${className}`}
    >
      {Icon && (
        <div className="mb-4 text-[#3A4D39]" aria-hidden="true">
          <Icon className="h-6 w-6 stroke-[1.5]" />
        </div>
      )}
      <h3 className="font-serif text-2xl font-normal text-[#1E241E]">{title}</h3>
      {description && (
        <p className="mt-2.5 max-w-[40ch] text-sm leading-relaxed text-[#5C6458]">{description}</p>
      )}
      {actionLabel && (actionTo || onAction) && (
        <div className="mt-6">
          <Button variant="sage" size="md" to={actionTo} onClick={onAction}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
