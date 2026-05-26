import { Play, Pause, RotateCcw } from "lucide-react";

function VisualizationControls({
  onPlay,
  onPause,
  onReset,
  speed,
  setSpeed,
  isRunning,
}) {
  return (
    <div className="flex justify-between items-center mb-5">
      <div className="flex gap-3">
        <button
          onClick={onPlay}
          disabled={isRunning}
          className="bg-slate-700 p-2 rounded-lg disabled:opacity-50"
        >
          <Play size={18} />
        </button>

        <button onClick={onPause} className="bg-slate-700 p-2 rounded-lg">
          <Pause size={18} />
        </button>

        <button onClick={onReset} className="bg-slate-700 p-2 rounded-lg">
          <RotateCcw size={18} />
        </button>
      </div>

      <select
        value={speed}
        onChange={(e) => setSpeed(Number(e.target.value))}
        className="bg-slate-800 px-3 py-2 rounded-lg"
      >
        <option value={700}>1x</option>

        <option value={400}>2x</option>

        <option value={200}>3x</option>
      </select>
    </div>
  );
}

export default VisualizationControls;
