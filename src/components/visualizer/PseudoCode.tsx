import { AlgorithmInfo } from '@/utils/algorithms';
import { cn } from '@/lib/utils';

interface PseudoCodeProps {
  algorithm: AlgorithmInfo;
  activeLine: number;
  className?: string;
}

export function PseudoCode({ algorithm, activeLine, className }: PseudoCodeProps) {
  return (
    <div className={cn("code-panel overflow-auto", className)}>
      <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">
        Pseudo Code
      </h3>
      <div className="space-y-0.5">
        {algorithm.pseudoCode.map((line, index) => (
          <div
            key={index}
            className={cn(
              "code-line flex",
              activeLine === index && "active"
            )}
          >
            <span className="code-line-number">{index + 1}</span>
            <code className="whitespace-pre">{line || ' '}</code>
          </div>
        ))}
      </div>
    </div>
  );
}
