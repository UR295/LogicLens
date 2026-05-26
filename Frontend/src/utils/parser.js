export const validateCode = (code, language) => {
  if (!code.trim()) return false;

  // Java validation
  if (language === "java") {
    return (
      (code.includes("public class") || code.includes("class")) &&
      code.includes("main")
    );
  }

  // C++ validation
  if (language === "cpp") {
    return code.includes("#include") && code.includes("int main");
  }

  // C validation
  if (language === "c") {
    return code.includes("#include") && code.includes("int main");
  }

  return false;
};

export const parseArray = (code) => {
  const regex = /(?:int|float|double|char)\s+\w+\s*\[\]\s*=\s*\{([^}]*)\}/;

  const match = code.match(regex);

  if (!match) return [];

  return match[1]
    .split(",")
    .map((num) => Number(num.trim()))
    .filter((num) => !isNaN(num));
};

export const detectAlgorithm = (code) => {
  if (code.includes("new Node")) {
    return {
      algorithm: "Linked List",

      timeComplexity: "O(n)",

      spaceComplexity: "O(n)",

      explanation: "A sequence of connected nodes.",
    };
  }
  // Bubble Sort
  if (code.includes("arr[j] > arr[j+1]")) {
    return {
      algorithm: "Bubble Sort",

      timeComplexity: "O(n²)",

      spaceComplexity: "O(1)",

      explanation: "Repeatedly swaps adjacent elements.",
    };
  }

  // Selection Sort
  if (code.includes("minIndex")) {
    return {
      algorithm: "Selection Sort",

      timeComplexity: "O(n²)",

      spaceComplexity: "O(1)",

      explanation: "Finds minimum and places correctly.",
    };
  }

  // Binary Search
  if (code.includes("mid") && code.includes("low") && code.includes("high")) {
    return {
      algorithm: "Binary Search",

      timeComplexity: "O(log n)",

      spaceComplexity: "O(1)",

      explanation: "Searches by dividing in half.",
    };
  }

  // Insertion Sort
  if (code.includes("key")) {
    return {
      algorithm: "Insertion Sort",

      timeComplexity: "O(n²)",

      spaceComplexity: "O(1)",

      explanation: "Builds sorted array gradually.",
    };
  }

  return {
    algorithm: "Unknown",

    timeComplexity: "--",

    spaceComplexity: "--",

    explanation: "Unsupported algorithm.",
  };
};
