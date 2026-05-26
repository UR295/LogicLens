import ArrayVisualizer from "./ArrayVisualizer";
import LinkedListVisualizer from "./LinkedListVisualizer";

function VisualizationPanel({
  displayArray,
  linkedListNodes,
  algorithm,
  comparing,
  low,
  mid,
  high,
  isValidCode,
  speed,
  setSpeed,
  isRunning,
}) {
  return (
    <div className="bg-slate-900 rounded-2xl p-5 min-h-125">
      {/* Header */}
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold">Visualization</h2>

        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-400">Speed</span>

          <input
            type="range"
            min="200"
            max="1500"
            step="100"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </div>
      </div>

      {/* Empty State */}
      {!isValidCode ? (
        <div className="flex items-center justify-center h-75 text-slate-500 text-center">
          Write valid code to visualize
        </div>
      ) : (
        <div className="flex items-center justify-center h-87.5">
          {algorithm === "Linked List" ? (
            <LinkedListVisualizer nodes={linkedListNodes} />
          ) : (
            <ArrayVisualizer
              array={displayArray}
              comparing={comparing}
              low={low}
              mid={mid}
              high={high}
            />
          )}
        </div>
      )}

      {/* Running Text */}
      {isRunning && (
        <p className="text-center text-cyan-400 mt-5">
          Running visualization...
        </p>
      )}
    </div>
  );
}

export default VisualizationPanel;
