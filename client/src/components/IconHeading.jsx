// Card heading with its icon beside the title.
export function IconHeading({ icon: Icon, title, testId }) {
  return (
    <div className="flex items-center gap-4 mb-3">
      <span className="icon-tile">
        <Icon className="w-6 h-6" />
      </span>
      <h3 className="text-lg font-semibold leading-snug text-balance" data-testid={testId}>{title}</h3>
    </div>
  );
}
