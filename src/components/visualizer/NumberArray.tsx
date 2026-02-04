import { ArrayElement } from '@/utils/algorithms';
import { cn } from '@/lib/utils';

interface NumberArrayProps {
  elements: ArrayElement[];
  className?: string;
}

export function NumberArray({ elements, className }: NumberArrayProps) {
  return (
    <div className={cn("flex flex-wrap items-end justify-center gap-3 p-6", className)}>
      {elements.map((element, index) => (
        <div key={index} className="flex flex-col items-center">
          <div
            className={cn(
              "number-box",
              element.state
            )}
          >
            {element.value}
          </div>
          {element.pointers && element.pointers.length > 0 && (
            <div className="pointer-indicator text-primary font-mono">
              {element.pointers.join(', ')}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
