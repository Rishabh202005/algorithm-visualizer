import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Shuffle, 
  SkipBack, 
  SkipForward,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { AlgorithmType, algorithms } from '@/utils/algorithms';
import { Speed, VisualizationStatus } from '@/hooks/useAlgorithmVisualizer';
import { cn } from '@/lib/utils';

interface ControlsProps {
  // Array controls
  onArrayChange: (arr: number[]) => void;
  onGenerateRandom: (size?: number) => void;
  arraySize: number;
  
  // Algorithm selection
  selectedAlgorithm: AlgorithmType;
  onAlgorithmChange: (algo: AlgorithmType) => void;
  
  // Search target
  isSearchAlgorithm: boolean;
  searchTarget: number | null;
  onSearchTargetChange: (target: number | null) => void;
  array: number[];
  
  // Playback controls
  status: VisualizationStatus;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onReset: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  
  // Speed control
  speed: Speed;
  onSpeedChange: (speed: Speed) => void;
  
  className?: string;
}

const SPEED_LABELS: Record<Speed, string> = {
  slow: 'Slow',
  medium: 'Medium',
  fast: 'Fast',
};

export function Controls({
  onArrayChange,
  onGenerateRandom,
  arraySize,
  selectedAlgorithm,
  onAlgorithmChange,
  isSearchAlgorithm,
  searchTarget,
  onSearchTargetChange,
  array,
  status,
  onStart,
  onPause,
  onResume,
  onReset,
  onStepForward,
  onStepBackward,
  speed,
  onSpeedChange,
  className,
}: ControlsProps) {
  const [inputValue, setInputValue] = useState(array.join(', '));
  const [sizeValue, setSizeValue] = useState([arraySize]);

  const handleInputChange = (value: string) => {
    setInputValue(value);
    const numbers = value
      .split(',')
      .map(s => parseInt(s.trim(), 10))
      .filter(n => !isNaN(n) && n >= 0 && n <= 999);
    if (numbers.length > 0) {
      onArrayChange(numbers);
    }
  };

  const handleGenerateRandom = () => {
    onGenerateRandom(sizeValue[0]);
  };

  const isRunning = status === 'running';
  const isPaused = status === 'paused';
  const isIdle = status === 'idle';
  const isComplete = status === 'complete';

  return (
    <div className={cn("space-y-6", className)}>
      {/* Algorithm Selection */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Algorithm</Label>
        <Select 
          value={selectedAlgorithm} 
          onValueChange={(v) => onAlgorithmChange(v as AlgorithmType)}
          disabled={isRunning}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="bubble-sort">Bubble Sort</SelectItem>
            <SelectItem value="selection-sort">Selection Sort</SelectItem>
            <SelectItem value="insertion-sort">Insertion Sort</SelectItem>
            <SelectItem value="merge-sort">Merge Sort</SelectItem>
            <SelectItem value="quick-sort">Quick Sort</SelectItem>
            <SelectItem value="linear-search">Linear Search</SelectItem>
            <SelectItem value="binary-search">Binary Search</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Array Input */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Array (comma-separated)</Label>
        <Input
          value={inputValue}
          onChange={(e) => handleInputChange(e.target.value)}
          placeholder="Enter numbers (e.g., 5, 3, 8, 1, 9)"
          disabled={isRunning}
          className="font-mono"
        />
      </div>

      {/* Search Target (for search algorithms) */}
      {isSearchAlgorithm && (
        <div className="space-y-2">
          <Label className="text-sm font-medium">Search Target</Label>
          <Input
            type="number"
            value={searchTarget ?? ''}
            onChange={(e) => onSearchTargetChange(e.target.value ? parseInt(e.target.value, 10) : null)}
            placeholder="Enter target number"
            disabled={isRunning}
            className="font-mono"
          />
        </div>
      )}

      {/* Array Size & Generate */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label className="text-sm font-medium">Array Size</Label>
          <span className="text-sm font-mono text-muted-foreground">{sizeValue[0]}</span>
        </div>
        <div className="flex gap-3">
          <Slider
            value={sizeValue}
            onValueChange={setSizeValue}
            min={4}
            max={15}
            step={1}
            disabled={isRunning}
            className="flex-1"
          />
          <Button
            variant="secondary"
            size="sm"
            onClick={handleGenerateRandom}
            disabled={isRunning}
            className="shrink-0"
          >
            <Shuffle className="w-4 h-4 mr-2" />
            Random
          </Button>
        </div>
      </div>

      {/* Speed Control */}
      <div className="space-y-2">
        <Label className="text-sm font-medium">Speed</Label>
        <div className="flex gap-2">
          {(['slow', 'medium', 'fast'] as Speed[]).map((s) => (
            <Button
              key={s}
              variant={speed === s ? 'default' : 'secondary'}
              size="sm"
              onClick={() => onSpeedChange(s)}
              className="flex-1"
            >
              {SPEED_LABELS[s]}
            </Button>
          ))}
        </div>
      </div>

      {/* Playback Controls */}
      <div className="space-y-3 pt-2">
        <div className="flex gap-2">
          {isIdle && (
            <Button onClick={onStart} className="flex-1" size="lg">
              <Play className="w-5 h-5 mr-2" />
              Start
            </Button>
          )}
          
          {isRunning && (
            <Button onClick={onPause} variant="secondary" className="flex-1" size="lg">
              <Pause className="w-5 h-5 mr-2" />
              Pause
            </Button>
          )}
          
          {isPaused && (
            <Button onClick={onResume} className="flex-1" size="lg">
              <Play className="w-5 h-5 mr-2" />
              Resume
            </Button>
          )}
          
          {isComplete && (
            <Button onClick={onReset} variant="secondary" className="flex-1" size="lg">
              <RotateCcw className="w-5 h-5 mr-2" />
              Reset
            </Button>
          )}
          
          {!isIdle && !isComplete && (
            <Button onClick={onReset} variant="outline" size="lg">
              <RotateCcw className="w-5 h-5" />
            </Button>
          )}
        </div>

        {/* Step Controls */}
        {!isIdle && (
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onStepBackward}
              disabled={isRunning}
              className="flex-1"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Step Back
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onStepForward}
              disabled={isRunning}
              className="flex-1"
            >
              Step Forward
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
