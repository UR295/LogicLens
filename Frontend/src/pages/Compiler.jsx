import { useRef, useState } from "react";

import Navbar from "../components/common/Navbar";
import CodeEditor from "../components/editor/CodeEditor";
import VisualizationPanel from "../components/visualization/VisualizationPanel";
import OutputConsole from "../components/editor/OutputConsole";
import ExplanationPanel from "../components/analysis/ExplanationPanel";

import { parseArray, validateCode, detectAlgorithm } from "../utils/parser";

import {
  bubbleSortSteps,
  selectionSortSteps,
  insertionSortSteps,
  binarySearchSteps,
} from "../utils/algorithm";

import { parseLinkedList } from "../utils/linkedListParser";

function Compiler() {
  const [code, setCode] = useState("");

  const [language, setLanguage] = useState("java");

  const [output, setOutput] = useState("");

  const [displayArray, setDisplayArray] = useState([]);

  const [comparing, setComparing] = useState([]);

  const [currentStep, setCurrentStep] = useState("");

  const [speed, setSpeed] = useState(700);

  const [isRunning, setIsRunning] = useState(false);

  const [low, setLow] = useState(null);

  const [mid, setMid] = useState(null);

  const [high, setHigh] = useState(null);

  const timeoutsRef = useRef([]);

  const isValidCode = validateCode(code, language);

  const parsedArray = isValidCode ? parseArray(code) : [];

  const linkedListNodes = isValidCode ? parseLinkedList(code) : [];

  const analysis = isValidCode
    ? detectAlgorithm(code)
    : {
        algorithm: "--",
        timeComplexity: "--",
        spaceComplexity: "--",
        explanation: "Waiting for valid code...",
      };

  const clearAllTimeouts = () => {
    timeoutsRef.current.forEach(clearTimeout);

    timeoutsRef.current = [];
  };

  const runVisualization = () => {
    clearAllTimeouts();

    let steps = [];

    if (analysis.algorithm === "Bubble Sort") {
      steps = bubbleSortSteps(parsedArray);
    } else if (analysis.algorithm === "Selection Sort") {
      steps = selectionSortSteps(parsedArray);
    } else if (analysis.algorithm === "Insertion Sort") {
      steps = insertionSortSteps(parsedArray);
    } else if (analysis.algorithm === "Binary Search") {
      const target = Number(prompt("Enter target value"));

      steps = binarySearchSteps(parsedArray, target);
    }

    setIsRunning(true);

    steps.forEach((step, index) => {
      const timeout = setTimeout(() => {
        setDisplayArray(step.array);

        setComparing(step.comparing || []);

        setCurrentStep(step.message);

        setLow(step.low ?? null);

        setMid(step.mid ?? null);

        setHigh(step.high ?? null);

        if (index === steps.length - 1) {
          setIsRunning(false);
        }
      }, index * speed);

      timeoutsRef.current.push(timeout);
    });
  };

  const runCode = () => {
    if (!isValidCode) {
      setOutput("Invalid code structure");

      return;
    }

    setOutput("Code executed successfully.");

    runVisualization();
  };

  const resetAll = () => {
    clearAllTimeouts();

    setCode("");
    setOutput("");
    setDisplayArray([]);
    setComparing([]);
    setCurrentStep("");

    setLow(null);
    setMid(null);
    setHigh(null);

    setIsRunning(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar isLoggedIn={true} />

      <div className="max-w-7xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CodeEditor
            code={code}
            setCode={setCode}
            language={language}
            setLanguage={setLanguage}
            onRun={runCode}
            onReset={resetAll}
          />

          <VisualizationPanel
            displayArray={displayArray.length ? displayArray : parsedArray}
            linkedListNodes={linkedListNodes}
            algorithm={analysis.algorithm}
            comparing={comparing}
            low={low}
            mid={mid}
            high={high}
            isValidCode={isValidCode}
            speed={speed}
            setSpeed={setSpeed}
            isRunning={isRunning}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <OutputConsole output={output} />

          <ExplanationPanel analysis={analysis} currentStep={currentStep} />
        </div>
      </div>
    </div>
  );
}

export default Compiler;
