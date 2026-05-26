export const bubbleSortSteps = (array) => {
  const arr = [...array];
  const steps = [];

  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        message: `Comparing ${arr[j]} and ${arr[j + 1]}`,
      });

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];

        steps.push({
          array: [...arr],
          comparing: [j, j + 1],
          message: `Swapped ${arr[j + 1]} and ${arr[j]}`,
        });
      }
    }
  }

  steps.push({
    array: [...arr],
    comparing: [],
    message: "Bubble Sort Completed",
  });

  return steps;
};

export const selectionSortSteps = (array) => {
  const arr = [...array];
  const steps = [];

  for (let i = 0; i < arr.length - 1; i++) {
    let minIndex = i;

    for (let j = i + 1; j < arr.length; j++) {
      steps.push({
        array: [...arr],
        comparing: [minIndex, j],
        message: `Comparing ${arr[minIndex]} and ${arr[j]}`,
      });

      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }

    [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];

    steps.push({
      array: [...arr],
      comparing: [i, minIndex],
      message: `Placed ${arr[i]} correctly`,
    });
  }

  steps.push({
    array: [...arr],
    comparing: [],
    message: "Selection Sort Completed",
  });

  return steps;
};

export const insertionSortSteps = (array) => {
  const arr = [...array];
  const steps = [];

  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        message: `Moving ${arr[j]}`,
      });

      arr[j + 1] = arr[j];

      j--;
    }

    arr[j + 1] = key;

    steps.push({
      array: [...arr],
      comparing: [j + 1],
      message: `Inserted ${key}`,
    });
  }

  steps.push({
    array: [...arr],
    comparing: [],
    message: "Insertion Sort Completed",
  });

  return steps;
};

export const binarySearchSteps = (array, target) => {
  const steps = [];

  let low = 0;
  let high = array.length - 1;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);

    steps.push({
      array: [...array],
      low,
      mid,
      high,
      message: `Checking ${array[mid]}`,
    });

    if (array[mid] === target) {
      steps.push({
        array: [...array],
        low,
        mid,
        high,
        found: true,
        message: `Found ${target} at index ${mid}`,
      });

      return steps;
    }

    if (array[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  steps.push({
    array: [...array],
    message: "Element not found",
  });

  return steps;
};
