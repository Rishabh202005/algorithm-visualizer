import { useAlgorithmVisualizer } from '@/hooks/useAlgorithmVisualizer';
import { NumberArray } from '@/components/visualizer/NumberArray';
import { Controls } from '@/components/visualizer/Controls';
import { PseudoCode } from '@/components/visualizer/PseudoCode';
import { ComplexityInfo } from '@/components/visualizer/ComplexityInfo';
import { StepExplanation } from '@/components/visualizer/StepExplanation';
import { Legend } from '@/components/visualizer/Legend';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Code2, Sparkles } from 'lucide-react';

const Index = () => {
  const {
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
  } = useAlgorithmVisualizer();

  // Default display when no visualization is running
  const displayArray = currentStep?.array || array.map(value => ({
    value,
    state: 'default' as const,
    pointers: [],
  }));

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Code2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-xl font-bold gradient-text">Algorithm Visualizer</h1>
                <p className="text-xs text-muted-foreground">Learn algorithms step by step</p>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-[1fr,320px] gap-6">
          {/* Left Panel - Visualization Area */}
          <div className="space-y-6">
            {/* Algorithm Name */}
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="text-2xl font-bold">{algorithmInfo.name}</h2>
            </div>

            {/* Visualization Card */}
            <div className="glass-panel border p-6 min-h-[200px] flex flex-col justify-center">
              <NumberArray elements={displayArray} />
              <Legend className="mt-6" />
            </div>

            {/* Step Explanation */}
            {currentStep && (
              <StepExplanation
                description={currentStep.description}
                stepNumber={currentStepIndex}
                totalSteps={steps.length}
              />
            )}

            {/* Info Panels - Grid on larger screens */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Pseudo Code */}
              <div className="glass-panel border p-4 max-h-[400px] overflow-auto">
                <PseudoCode 
                  algorithm={algorithmInfo} 
                  activeLine={currentStep?.activeLine ?? -1} 
                />
              </div>

              {/* Complexity Info */}
              <div className="glass-panel border p-4">
                <ComplexityInfo algorithm={algorithmInfo} />
              </div>
            </div>
          </div>

          {/* Right Panel - Controls */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="glass-panel border p-6">
              <h3 className="text-lg font-semibold mb-4">Controls</h3>
              <Controls
                onArrayChange={setArray}
                onGenerateRandom={generateRandomArray}
                arraySize={array.length}
                selectedAlgorithm={selectedAlgorithm}
                onAlgorithmChange={setSelectedAlgorithm}
                isSearchAlgorithm={isSearchAlgorithm}
                searchTarget={searchTarget}
                onSearchTargetChange={setSearchTarget}
                array={array}
                status={status}
                onStart={start}
                onPause={pause}
                onResume={resume}
                onReset={reset}
                onStepForward={stepForward}
                onStepBackward={stepBackward}
                speed={speed}
                onSpeedChange={setSpeed}
              />
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Built with ❤️ to help students understand algorithms</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
