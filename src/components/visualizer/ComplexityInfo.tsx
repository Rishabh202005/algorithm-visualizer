import { AlgorithmInfo } from '@/utils/algorithms';
import { cn } from '@/lib/utils';
import { Clock, HardDrive } from 'lucide-react';

interface ComplexityInfoProps {
  algorithm: AlgorithmInfo;
  className?: string;
}

function getComplexityClass(complexity: string): string {
  if (complexity.includes('log') || complexity === 'O(1)') return 'good';
  if (complexity.includes('n²') || complexity.includes('n^2')) return 'bad';
  return 'medium';
}

export function ComplexityInfo({ algorithm, className }: ComplexityInfoProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <div>
        <h3 className="text-sm font-semibold mb-2 text-muted-foreground uppercase tracking-wider flex items-center gap-2">
          <Clock className="w-4 h-4" />
          Time Complexity
        </h3>
        <div className="flex flex-wrap gap-2">
          <div className="flex flex-col items-start gap-1">
            <span className="text-xs text-muted-foreground">Best</span>
            <span className={cn("complexity-badge", getComplexityClass(algorithm.timeComplexity.best))}>
              {algorithm.timeComplexity.best}
            </span>
          </div>
          <div className="flex flex-col items-start gap-1">
            <span className="text-xs text-muted-foreground">Average</span>
            <span className={cn("complexity-badge", getComplexityClass(algorithm.timeComplexity.average))}>
              {algorithm.timeComplexity.average}
            </span>
          </div>
          <div className="flex flex-col items-start gap-1">
            <span className="text-xs text-muted-foreground">Worst</span>
            <span className={cn("complexity-badge", getComplexityClass(algorithm.timeComplexity.worst))}>
              {algorithm.timeComplexity.worst}
            </span>
          </div>
        </div>
      </div>
      
      <div>
        <h3 className="text-sm font-semibold mb-2 text-muted-foreground uppercase tracking-wider flex items-center gap-2">
          <HardDrive className="w-4 h-4" />
          Space Complexity
        </h3>
        <span className={cn("complexity-badge", getComplexityClass(algorithm.spaceComplexity))}>
          {algorithm.spaceComplexity}
        </span>
      </div>
      
      <div>
        <h3 className="text-sm font-semibold mb-2 text-muted-foreground uppercase tracking-wider">
          Description
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {algorithm.description}
        </p>
      </div>
    </div>
  );
}
