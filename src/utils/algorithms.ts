// Algorithm definitions with pseudo-code and complexity information

export type AlgorithmType = 
  | 'bubble-sort' 
  | 'selection-sort' 
  | 'insertion-sort' 
  | 'merge-sort' 
  | 'quick-sort' 
  | 'linear-search' 
  | 'binary-search';

export type AlgorithmCategory = 'sorting' | 'searching';

export interface AlgorithmInfo {
  name: string;
  type: AlgorithmType;
  category: AlgorithmCategory;
  timeComplexity: {
    best: string;
    average: string;
    worst: string;
  };
  spaceComplexity: string;
  pseudoCode: string[];
  description: string;
}

export const algorithms: Record<AlgorithmType, AlgorithmInfo> = {
  'bubble-sort': {
    name: 'Bubble Sort',
    type: 'bubble-sort',
    category: 'sorting',
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(1)',
    pseudoCode: [
      'procedure bubbleSort(A: list)',
      '  n = length(A)',
      '  for i = 0 to n-1 do',
      '    for j = 0 to n-i-2 do',
      '      if A[j] > A[j+1] then',
      '        swap(A[j], A[j+1])',
      '      end if',
      '    end for',
      '  end for',
      'end procedure',
    ],
    description: 'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
  },
  'selection-sort': {
    name: 'Selection Sort',
    type: 'selection-sort',
    category: 'sorting',
    timeComplexity: {
      best: 'O(n²)',
      average: 'O(n²)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(1)',
    pseudoCode: [
      'procedure selectionSort(A: list)',
      '  n = length(A)',
      '  for i = 0 to n-1 do',
      '    minIdx = i',
      '    for j = i+1 to n-1 do',
      '      if A[j] < A[minIdx] then',
      '        minIdx = j',
      '      end if',
      '    end for',
      '    swap(A[i], A[minIdx])',
      '  end for',
      'end procedure',
    ],
    description: 'Divides the input into sorted and unsorted regions, and repeatedly selects the smallest element from the unsorted region.',
  },
  'insertion-sort': {
    name: 'Insertion Sort',
    type: 'insertion-sort',
    category: 'sorting',
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(1)',
    pseudoCode: [
      'procedure insertionSort(A: list)',
      '  for i = 1 to length(A)-1 do',
      '    key = A[i]',
      '    j = i - 1',
      '    while j >= 0 and A[j] > key do',
      '      A[j+1] = A[j]',
      '      j = j - 1',
      '    end while',
      '    A[j+1] = key',
      '  end for',
      'end procedure',
    ],
    description: 'Builds the sorted array one element at a time by inserting each element into its correct position.',
  },
  'merge-sort': {
    name: 'Merge Sort',
    type: 'merge-sort',
    category: 'sorting',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
    },
    spaceComplexity: 'O(n)',
    pseudoCode: [
      'procedure mergeSort(A: list)',
      '  if length(A) <= 1 then',
      '    return A',
      '  end if',
      '  mid = length(A) / 2',
      '  left = mergeSort(A[0..mid])',
      '  right = mergeSort(A[mid..n])',
      '  return merge(left, right)',
      'end procedure',
      '',
      'procedure merge(L, R: lists)',
      '  result = []',
      '  while L and R not empty do',
      '    if L[0] <= R[0] then',
      '      append L[0] to result',
      '    else',
      '      append R[0] to result',
      '    end if',
      '  end while',
      '  return result + remaining',
      'end procedure',
    ],
    description: 'Divides array into halves, recursively sorts them, then merges the sorted halves.',
  },
  'quick-sort': {
    name: 'Quick Sort',
    type: 'quick-sort',
    category: 'sorting',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(log n)',
    pseudoCode: [
      'procedure quickSort(A, low, high)',
      '  if low < high then',
      '    pivot = partition(A, low, high)',
      '    quickSort(A, low, pivot-1)',
      '    quickSort(A, pivot+1, high)',
      '  end if',
      'end procedure',
      '',
      'procedure partition(A, low, high)',
      '  pivot = A[high]',
      '  i = low - 1',
      '  for j = low to high-1 do',
      '    if A[j] < pivot then',
      '      i = i + 1',
      '      swap(A[i], A[j])',
      '    end if',
      '  end for',
      '  swap(A[i+1], A[high])',
      '  return i + 1',
      'end procedure',
    ],
    description: 'Selects a pivot element, partitions the array around the pivot, and recursively sorts the partitions.',
  },
  'linear-search': {
    name: 'Linear Search',
    type: 'linear-search',
    category: 'searching',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(n)',
      worst: 'O(n)',
    },
    spaceComplexity: 'O(1)',
    pseudoCode: [
      'procedure linearSearch(A, target)',
      '  for i = 0 to length(A)-1 do',
      '    if A[i] == target then',
      '      return i',
      '    end if',
      '  end for',
      '  return -1 (not found)',
      'end procedure',
    ],
    description: 'Sequentially checks each element of the list until a match is found or the whole list has been searched.',
  },
  'binary-search': {
    name: 'Binary Search',
    type: 'binary-search',
    category: 'searching',
    timeComplexity: {
      best: 'O(1)',
      average: 'O(log n)',
      worst: 'O(log n)',
    },
    spaceComplexity: 'O(1)',
    pseudoCode: [
      'procedure binarySearch(A, target)',
      '  low = 0, high = length(A)-1',
      '  while low <= high do',
      '    mid = (low + high) / 2',
      '    if A[mid] == target then',
      '      return mid',
      '    else if A[mid] < target then',
      '      low = mid + 1',
      '    else',
      '      high = mid - 1',
      '    end if',
      '  end while',
      '  return -1 (not found)',
      'end procedure',
    ],
    description: 'Requires a sorted array. Compares the target with the middle element and eliminates half of the search space each iteration.',
  },
};

export type ElementState = 'default' | 'comparing' | 'active' | 'sorted' | 'searching' | 'found' | 'pivot' | 'swapping';

export interface ArrayElement {
  value: number;
  state: ElementState;
  pointers: string[];
}

export interface VisualizationStep {
  array: ArrayElement[];
  description: string;
  activeLine: number;
  comparing?: [number, number];
  swapping?: [number, number];
}

function createArrayElement(value: number, state: ElementState = 'default', pointers: string[] = []): ArrayElement {
  return { value, state, pointers };
}

function cloneArray(array: ArrayElement[]): ArrayElement[] {
  return array.map(el => ({ ...el, pointers: [...el.pointers] }));
}

// Generate steps for Bubble Sort
export function generateBubbleSortSteps(arr: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const array: ArrayElement[] = arr.map(value => createArrayElement(value));
  
  steps.push({
    array: cloneArray(array),
    description: 'Starting Bubble Sort algorithm',
    activeLine: 0,
  });

  const n = array.length;
  
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      // Reset previous states
      array.forEach((el, idx) => {
        if (el.state !== 'sorted') {
          el.state = 'default';
          el.pointers = [];
        }
      });
      
      // Mark comparing elements
      array[j].state = 'comparing';
      array[j].pointers = ['j'];
      array[j + 1].state = 'comparing';
      array[j + 1].pointers = ['j+1'];
      
      steps.push({
        array: cloneArray(array),
        description: `Comparing ${array[j].value} and ${array[j + 1].value}`,
        activeLine: 4,
        comparing: [j, j + 1],
      });

      if (array[j].value > array[j + 1].value) {
        array[j].state = 'swapping';
        array[j + 1].state = 'swapping';
        
        steps.push({
          array: cloneArray(array),
          description: `Swapping ${array[j].value} and ${array[j + 1].value} (${array[j].value} > ${array[j + 1].value})`,
          activeLine: 5,
          swapping: [j, j + 1],
        });

        const temp = array[j];
        array[j] = array[j + 1];
        array[j + 1] = temp;
        
        array[j].pointers = ['j'];
        array[j + 1].pointers = ['j+1'];
      }
    }
    
    array[n - i - 1].state = 'sorted';
    array[n - i - 1].pointers = [];
    
    steps.push({
      array: cloneArray(array),
      description: `Element ${array[n - i - 1].value} is now in its sorted position`,
      activeLine: 7,
    });
  }
  
  array[0].state = 'sorted';
  array[0].pointers = [];
  
  steps.push({
    array: cloneArray(array),
    description: 'Bubble Sort complete! Array is now sorted.',
    activeLine: 9,
  });

  return steps;
}

// Generate steps for Selection Sort
export function generateSelectionSortSteps(arr: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const array: ArrayElement[] = arr.map(value => createArrayElement(value));
  
  steps.push({
    array: cloneArray(array),
    description: 'Starting Selection Sort algorithm',
    activeLine: 0,
  });

  const n = array.length;
  
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    
    array.forEach((el, idx) => {
      if (el.state !== 'sorted') {
        el.state = 'default';
        el.pointers = [];
      }
    });
    
    array[i].state = 'active';
    array[i].pointers = ['i'];
    
    steps.push({
      array: cloneArray(array),
      description: `Looking for minimum element starting from index ${i}`,
      activeLine: 3,
    });

    for (let j = i + 1; j < n; j++) {
      array.forEach((el, idx) => {
        if (el.state !== 'sorted' && idx !== i && idx !== minIdx) {
          el.state = 'default';
        }
      });
      
      array[j].state = 'comparing';
      array[j].pointers = ['j'];
      array[minIdx].state = 'active';
      array[minIdx].pointers = minIdx === i ? ['i', 'min'] : ['min'];
      
      steps.push({
        array: cloneArray(array),
        description: `Comparing ${array[j].value} with current minimum ${array[minIdx].value}`,
        activeLine: 5,
        comparing: [j, minIdx],
      });

      if (array[j].value < array[minIdx].value) {
        array[minIdx].state = 'default';
        array[minIdx].pointers = minIdx === i ? ['i'] : [];
        minIdx = j;
        array[minIdx].state = 'active';
        array[minIdx].pointers = ['min'];
        
        steps.push({
          array: cloneArray(array),
          description: `New minimum found: ${array[minIdx].value} at index ${minIdx}`,
          activeLine: 6,
        });
      }
    }

    if (minIdx !== i) {
      array[i].state = 'swapping';
      array[minIdx].state = 'swapping';
      
      steps.push({
        array: cloneArray(array),
        description: `Swapping ${array[i].value} and ${array[minIdx].value}`,
        activeLine: 9,
        swapping: [i, minIdx],
      });

      const temp = array[i];
      array[i] = array[minIdx];
      array[minIdx] = temp;
    }
    
    array[i].state = 'sorted';
    array[i].pointers = [];
    
    steps.push({
      array: cloneArray(array),
      description: `Element ${array[i].value} is now in its sorted position`,
      activeLine: 10,
    });
  }
  
  array[n - 1].state = 'sorted';
  
  steps.push({
    array: cloneArray(array),
    description: 'Selection Sort complete! Array is now sorted.',
    activeLine: 11,
  });

  return steps;
}

// Generate steps for Insertion Sort
export function generateInsertionSortSteps(arr: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const array: ArrayElement[] = arr.map(value => createArrayElement(value));
  
  steps.push({
    array: cloneArray(array),
    description: 'Starting Insertion Sort algorithm',
    activeLine: 0,
  });

  array[0].state = 'sorted';
  
  steps.push({
    array: cloneArray(array),
    description: 'First element is already sorted',
    activeLine: 1,
  });

  for (let i = 1; i < array.length; i++) {
    const key = array[i].value;
    let j = i - 1;
    
    array[i].state = 'active';
    array[i].pointers = ['key'];
    
    steps.push({
      array: cloneArray(array),
      description: `Inserting ${key} into the sorted portion`,
      activeLine: 2,
    });

    while (j >= 0 && array[j].value > key) {
      array[j].state = 'comparing';
      array[j].pointers = ['j'];
      
      steps.push({
        array: cloneArray(array),
        description: `${array[j].value} > ${key}, shifting ${array[j].value} to the right`,
        activeLine: 4,
        comparing: [j, i],
      });

      array[j + 1].value = array[j].value;
      array[j].state = 'sorted';
      array[j].pointers = [];
      j--;
    }
    
    array[j + 1].value = key;
    array[j + 1].state = 'sorted';
    array[j + 1].pointers = [];
    
    for (let k = 0; k <= i; k++) {
      array[k].state = 'sorted';
      array[k].pointers = [];
    }
    
    steps.push({
      array: cloneArray(array),
      description: `Inserted ${key} at position ${j + 1}`,
      activeLine: 8,
    });
  }
  
  steps.push({
    array: cloneArray(array),
    description: 'Insertion Sort complete! Array is now sorted.',
    activeLine: 9,
  });

  return steps;
}

// Generate steps for Linear Search
export function generateLinearSearchSteps(arr: number[], target: number): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const array: ArrayElement[] = arr.map(value => createArrayElement(value));
  
  steps.push({
    array: cloneArray(array),
    description: `Starting Linear Search for target: ${target}`,
    activeLine: 0,
  });

  for (let i = 0; i < array.length; i++) {
    array.forEach(el => {
      el.state = 'default';
      el.pointers = [];
    });
    
    array[i].state = 'searching';
    array[i].pointers = ['i'];
    
    steps.push({
      array: cloneArray(array),
      description: `Checking element at index ${i}: ${array[i].value}`,
      activeLine: 1,
    });

    if (array[i].value === target) {
      array[i].state = 'found';
      
      steps.push({
        array: cloneArray(array),
        description: `Found ${target} at index ${i}!`,
        activeLine: 2,
      });
      
      return steps;
    }
    
    steps.push({
      array: cloneArray(array),
      description: `${array[i].value} ≠ ${target}, moving to next element`,
      activeLine: 3,
    });
  }
  
  steps.push({
    array: cloneArray(array),
    description: `Target ${target} not found in the array`,
    activeLine: 5,
  });

  return steps;
}

// Generate steps for Binary Search
export function generateBinarySearchSteps(arr: number[], target: number): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const sortedArr = [...arr].sort((a, b) => a - b);
  const array: ArrayElement[] = sortedArr.map(value => createArrayElement(value));
  
  steps.push({
    array: cloneArray(array),
    description: `Starting Binary Search for target: ${target} (array must be sorted)`,
    activeLine: 0,
  });

  let low = 0;
  let high = array.length - 1;

  while (low <= high) {
    array.forEach(el => {
      el.state = 'default';
      el.pointers = [];
    });
    
    for (let i = low; i <= high; i++) {
      array[i].state = 'searching';
    }
    
    array[low].pointers = ['low'];
    array[high].pointers = high === low ? ['low', 'high'] : ['high'];
    
    steps.push({
      array: cloneArray(array),
      description: `Search range: [${low}, ${high}]`,
      activeLine: 1,
    });

    const mid = Math.floor((low + high) / 2);
    array[mid].state = 'active';
    array[mid].pointers = mid === low ? ['low', 'mid'] : mid === high ? ['mid', 'high'] : ['mid'];
    
    steps.push({
      array: cloneArray(array),
      description: `Checking middle element at index ${mid}: ${array[mid].value}`,
      activeLine: 2,
    });

    if (array[mid].value === target) {
      array[mid].state = 'found';
      
      steps.push({
        array: cloneArray(array),
        description: `Found ${target} at index ${mid}!`,
        activeLine: 3,
      });
      
      return steps;
    } else if (array[mid].value < target) {
      steps.push({
        array: cloneArray(array),
        description: `${array[mid].value} < ${target}, searching right half`,
        activeLine: 5,
      });
      low = mid + 1;
    } else {
      steps.push({
        array: cloneArray(array),
        description: `${array[mid].value} > ${target}, searching left half`,
        activeLine: 7,
      });
      high = mid - 1;
    }
  }
  
  steps.push({
    array: cloneArray(array),
    description: `Target ${target} not found in the array`,
    activeLine: 10,
  });

  return steps;
}

// Generate steps for Merge Sort
export function generateMergeSortSteps(arr: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const array: ArrayElement[] = arr.map(value => createArrayElement(value));
  
  steps.push({
    array: cloneArray(array),
    description: 'Starting Merge Sort algorithm',
    activeLine: 0,
  });

  function mergeSort(subArr: number[], start: number, end: number): number[] {
    if (subArr.length <= 1) {
      return subArr;
    }

    const mid = Math.floor(subArr.length / 2);
    
    for (let i = 0; i < array.length; i++) {
      if (i >= start && i < start + mid) {
        array[i].state = 'comparing';
        array[i].pointers = ['L'];
      } else if (i >= start + mid && i <= end) {
        array[i].state = 'active';
        array[i].pointers = ['R'];
      } else {
        array[i].state = 'default';
        array[i].pointers = [];
      }
    }
    
    steps.push({
      array: cloneArray(array),
      description: `Dividing array at mid point: [${subArr.slice(0, mid).join(', ')}] | [${subArr.slice(mid).join(', ')}]`,
      activeLine: 4,
    });

    const left = mergeSort(subArr.slice(0, mid), start, start + mid - 1);
    const right = mergeSort(subArr.slice(mid), start + mid, end);
    
    return merge(left, right, start, end);
  }

  function merge(left: number[], right: number[], start: number, end: number): number[] {
    const result: number[] = [];
    let i = 0, j = 0;
    
    steps.push({
      array: cloneArray(array),
      description: `Merging [${left.join(', ')}] and [${right.join(', ')}]`,
      activeLine: 10,
    });

    while (i < left.length && j < right.length) {
      array[start + i].state = 'comparing';
      array[start + left.length + j].state = 'comparing';
      
      if (left[i] <= right[j]) {
        result.push(left[i]);
        i++;
      } else {
        result.push(right[j]);
        j++;
      }
    }

    const merged = [...result, ...left.slice(i), ...right.slice(j)];
    
    for (let k = 0; k < merged.length; k++) {
      array[start + k].value = merged[k];
      array[start + k].state = 'sorted';
      array[start + k].pointers = [];
    }
    
    steps.push({
      array: cloneArray(array),
      description: `Merged result: [${merged.join(', ')}]`,
      activeLine: 18,
    });

    return merged;
  }

  mergeSort([...arr], 0, arr.length - 1);
  
  array.forEach(el => {
    el.state = 'sorted';
    el.pointers = [];
  });
  
  steps.push({
    array: cloneArray(array),
    description: 'Merge Sort complete! Array is now sorted.',
    activeLine: 19,
  });

  return steps;
}

// Generate steps for Quick Sort
export function generateQuickSortSteps(arr: number[]): VisualizationStep[] {
  const steps: VisualizationStep[] = [];
  const array: ArrayElement[] = arr.map(value => createArrayElement(value));
  
  steps.push({
    array: cloneArray(array),
    description: 'Starting Quick Sort algorithm',
    activeLine: 0,
  });

  function quickSort(low: number, high: number) {
    if (low < high) {
      const pivotIdx = partition(low, high);
      quickSort(low, pivotIdx - 1);
      quickSort(pivotIdx + 1, high);
    } else if (low === high && low >= 0 && low < array.length) {
      array[low].state = 'sorted';
    }
  }

  function partition(low: number, high: number): number {
    const pivot = array[high].value;
    
    for (let k = low; k <= high; k++) {
      if (array[k].state !== 'sorted') {
        array[k].state = 'default';
        array[k].pointers = [];
      }
    }
    
    array[high].state = 'pivot';
    array[high].pointers = ['pivot'];
    
    steps.push({
      array: cloneArray(array),
      description: `Partitioning [${low}, ${high}] with pivot ${pivot}`,
      activeLine: 8,
    });

    let i = low - 1;

    for (let j = low; j < high; j++) {
      array[j].state = 'comparing';
      array[j].pointers = ['j'];
      if (i >= low) {
        array[i].pointers = i === j ? ['i', 'j'] : ['i'];
      }
      
      steps.push({
        array: cloneArray(array),
        description: `Comparing ${array[j].value} with pivot ${pivot}`,
        activeLine: 10,
        comparing: [j, high],
      });

      if (array[j].value < pivot) {
        i++;
        
        if (i !== j) {
          array[i].state = 'swapping';
          array[j].state = 'swapping';
          
          steps.push({
            array: cloneArray(array),
            description: `${array[j].value} < ${pivot}, swapping with element at index ${i}`,
            activeLine: 12,
            swapping: [i, j],
          });

          const temp = array[i];
          array[i] = array[j];
          array[j] = temp;
        }
        
        array[i].state = 'active';
      }
      
      array[j].state = 'default';
      array[j].pointers = [];
    }

    if (i + 1 !== high) {
      array[i + 1].state = 'swapping';
      array[high].state = 'swapping';
      
      steps.push({
        array: cloneArray(array),
        description: `Placing pivot ${pivot} at its correct position (index ${i + 1})`,
        activeLine: 15,
        swapping: [i + 1, high],
      });

      const temp = array[i + 1];
      array[i + 1] = array[high];
      array[high] = temp;
    }
    
    array[i + 1].state = 'sorted';
    array[i + 1].pointers = [];
    
    steps.push({
      array: cloneArray(array),
      description: `Pivot ${pivot} is now at its sorted position`,
      activeLine: 16,
    });

    return i + 1;
  }

  quickSort(0, array.length - 1);
  
  array.forEach(el => {
    el.state = 'sorted';
    el.pointers = [];
  });
  
  steps.push({
    array: cloneArray(array),
    description: 'Quick Sort complete! Array is now sorted.',
    activeLine: 17,
  });

  return steps;
}

// Main function to generate steps based on algorithm type
export function generateSteps(
  algorithmType: AlgorithmType,
  arr: number[],
  target?: number
): VisualizationStep[] {
  switch (algorithmType) {
    case 'bubble-sort':
      return generateBubbleSortSteps(arr);
    case 'selection-sort':
      return generateSelectionSortSteps(arr);
    case 'insertion-sort':
      return generateInsertionSortSteps(arr);
    case 'merge-sort':
      return generateMergeSortSteps(arr);
    case 'quick-sort':
      return generateQuickSortSteps(arr);
    case 'linear-search':
      return generateLinearSearchSteps(arr, target ?? arr[0]);
    case 'binary-search':
      return generateBinarySearchSteps(arr, target ?? arr[0]);
    default:
      return [];
  }
}
