import { cn } from '@/lib/utils';

interface LegendProps {
  className?: string;
}

const legendItems = [
  { label: 'Default', className: 'bg-algo-default' },
  { label: 'Comparing', className: 'bg-algo-comparing' },
  { label: 'Active', className: 'bg-algo-active' },
  { label: 'Sorted/Found', className: 'bg-algo-sorted' },
  { label: 'Searching', className: 'bg-algo-searching' },
  { label: 'Pivot', className: 'bg-algo-pivot' },
];

export function Legend({ className }: LegendProps) {
  return (
    <div className={cn("flex flex-wrap gap-4 justify-center", className)}>
      {legendItems.map((item) => (
        <div key={item.label} className="flex items-center gap-2">
          <div className={cn("w-4 h-4 rounded", item.className)} />
          <span className="text-xs text-muted-foreground">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
