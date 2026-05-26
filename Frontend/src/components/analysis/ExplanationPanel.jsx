function ExplanationPanel({ analysis, currentStep }) {
  return (
    <div className="bg-slate-900 rounded-2xl p-5">
      <h2 className="text-xl font-semibold mb-5">Algorithm Analysis</h2>

      <div className="space-y-5">
        <div>
          <h3 className="text-slate-400 mb-1">Algorithm</h3>

          <p className="text-lg font-medium">{analysis.algorithm}</p>
        </div>

        <div>
          <h3 className="text-slate-400 mb-1">Time Complexity</h3>

          <p>{analysis.timeComplexity}</p>
        </div>

        <div>
          <h3 className="text-slate-400 mb-1">Space Complexity</h3>

          <p>{analysis.spaceComplexity}</p>
        </div>

        <div>
          <h3 className="text-slate-400 mb-1">Explanation</h3>

          <p className="text-slate-300">{analysis.explanation}</p>
        </div>

        <div className="border-t border-slate-700 pt-4">
          <h3 className="text-cyan-400 mb-2">Current Step</h3>

          <p className="text-lg">{currentStep || "Waiting for execution..."}</p>
        </div>
      </div>
    </div>
  );
}

export default ExplanationPanel;
