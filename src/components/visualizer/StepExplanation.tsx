import { cn } from '@/lib/utils';
import { MessageSquare } from 'lucide-react';

interface StepExplanationProps {
  description: string;
  stepNumber: number;
  totalSteps: number;
  className?: string;
}

export function StepExplanation({ 
  description, 
  stepNumber, 
  totalSteps,
  className 
}: StepExplanationProps) {
  const progress = totalSteps > 0 ? ((stepNumber + 1) / totalSteps) * 100 : 0;
  
  return (
    <div className={cn("glass-panel p-4 border", className)}>
      <div className="flex items-center gap-2 mb-3">
        <MessageSquare className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Current Step
        </h3>
        <span className="ml-auto text-sm font-mono text-muted-foreground">
          {stepNumber + 1} / {totalSteps}
        </span>
      </div>
      
      <div className="h-1.5 bg-secondary rounded-full overflow-hidden mb-3">
        <div 
          className="h-full bg-primary transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <p className="text-base font-medium leading-relaxed animate-fade-up">
        {description}
      </p>
    </div>
  );
}
