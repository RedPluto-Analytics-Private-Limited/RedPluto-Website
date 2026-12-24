export function SectionHeading({ title, intro, testId }) {
  return (
    <div className="text-center mb-12">
      <h2 className="section-title" data-testid={testId}>{title}</h2>
      {intro && <p className="section-intro mx-auto">{intro}</p>}
    </div>
  );
}
