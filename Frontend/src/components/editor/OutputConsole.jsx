function OutputConsole({ output }) {
  return (
    <div className="bg-slate-900 rounded-2xl p-5">
      <h2 className="text-xl font-semibold mb-4">Output Console</h2>

      <div className="bg-slate-950 rounded-xl p-4 h-30 text-green-400 overflow-y-auto whitespace-pre-wrap">
        {output || "Run code to see output"}
      </div>
    </div>
  );
}

export default OutputConsole;
