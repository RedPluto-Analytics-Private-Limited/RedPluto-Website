import { Counter } from "@/components/Counter";

const stats = [
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Expert Team" },
  { value: "15+", label: "Industries Served" },
  { value: "98%", label: "Client Satisfaction" },
];

export function StatsList({ className = "" }) {
  return (
    <dl className={`grid grid-cols-2 md:grid-cols-4 gap-y-5 py-5 md:divide-x divide-border ${className}`}>
      {stats.map(({ value, label }, index) => (
        <div key={label} className="flex flex-col-reverse text-center px-2">
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="text-3xl md:text-4xl font-bold text-primary mb-1" data-testid={`text-stat-${index}`}>
            <Counter value={value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
