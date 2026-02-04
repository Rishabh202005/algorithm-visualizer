import { useState, useCallback, useRef, useEffect } from 'react';
import { 
  AlgorithmType, 
  VisualizationStep, 
  generateSteps,
  algorithms 
} from '@/utils/algorithms';

export type VisualizationStatus = 'idle' | 'running' | 'paused' | 'complete';
export type Speed = 'slow' | 'medium' | 'fast';

const SPEED_MAP: Record<Speed, number> = {
  slow: 1500,
  medium: 750,
  fast: 300,
};

interface UseAlgorithmVisualizerReturn {
  // State
  array: number[];
  steps: VisualizationStep[];
  currentStepIndex: number;
  currentStep: VisualizationStep | null;
  status: VisualizationStatus;
  speed: Speed;
  selectedAlgorithm: AlgorithmType;
  searchTarget: number | null;
  
  // Actions
  setArray: (arr: number[]) => void;
  setSelectedAlgorithm: (algo: AlgorithmType) => void;
  setSpeed: (speed: Speed) => void;
  setSearchTarget: (target: number | null) => void;
  generateRandomArray: (size?: number, min?: number, max?: number) => void;
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  
  // Info
  algorithmInfo: typeof algorithms[AlgorithmType];
  isSearchAlgorithm: boolean;
}

export function useAlgorithmVisualizer(): UseAlgorithmVisualizerReturn {
  const [array, setArrayState] = useState<number[]>([64, 34, 25, 12, 22, 11, 90]);
  const [steps, setSteps] = useState<VisualizationStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [status, setStatus] = useState<VisualizationStatus>('idle');
  const [speed, setSpeed] = useState<Speed>('medium');
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<AlgorithmType>('bubble-sort');
  const [searchTarget, setSearchTarget] = useState<number | null>(null);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const isSearchAlgorithm = selectedAlgorithm === 'linear-search' || selectedAlgorithm === 'binary-search';
  const algorithmInfo = algorithms[selectedAlgorithm];
  
  const currentStep = steps[currentStepIndex] || null;

  const setArray = useCallback((arr: number[]) => {
    setArrayState(arr);
    setSteps([]);
    setCurrentStepIndex(0);
    setStatus('idle');
  }, []);

  const generateRandomArray = useCallback((size = 8, min = 5, max = 99) => {
    const arr = Array.from({ length: size }, () => 
      Math.floor(Math.random() * (max - min + 1)) + min
    );
    setArray(arr);
  }, [setArray]);

  const clearInterval = useCallback(() => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const start = useCallback(() => {
    clearInterval();
    const generatedSteps = generateSteps(
      selectedAlgorithm, 
      [...array],
      isSearchAlgorithm ? (searchTarget ?? array[Math.floor(array.length / 2)]) : undefined
    );
    setSteps(generatedSteps);
    setCurrentStepIndex(0);
    setStatus('running');
  }, [array, selectedAlgorithm, searchTarget, isSearchAlgorithm, clearInterval]);

  const pause = useCallback(() => {
    clearInterval();
    setStatus('paused');
  }, [clearInterval]);

  const resume = useCallback(() => {
    setStatus('running');
  }, []);

  const reset = useCallback(() => {
    clearInterval();
    setSteps([]);
    setCurrentStepIndex(0);
    setStatus('idle');
  }, [clearInterval]);

  const stepForward = useCallback(() => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      setStatus('complete');
    }
  }, [currentStepIndex, steps.length]);

  const stepBackward = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  }, [currentStepIndex]);

  // Auto-advance effect
  useEffect(() => {
    if (status === 'running' && steps.length > 0) {
      intervalRef.current = setInterval(() => {
        setCurrentStepIndex(prev => {
          if (prev >= steps.length - 1) {
            clearInterval();
            setStatus('complete');
            return prev;
          }
          return prev + 1;
        });
      }, SPEED_MAP[speed]);
    }
    
    return clearInterval;
  }, [status, speed, steps.length, clearInterval]);

  // Cleanup on unmount
  useEffect(() => {
    return clearInterval;
  }, [clearInterval]);

  return {
    array,
    steps,
    currentStepIndex,
    currentStep,
    status,
    speed,
    selectedAlgorithm,
    searchTarget,
    setArray,
    setSelectedAlgorithm,
    setSpeed,
    setSearchTarget,
    generateRandomArray,
    start,
    pause,
    resume,
    reset,
    stepForward,
    stepBackward,
    algorithmInfo,
    isSearchAlgorithm,
  };
}
