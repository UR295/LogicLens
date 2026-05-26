import Editor from "@monaco-editor/react";
import { Play, RotateCcw } from "lucide-react";

function CodeEditor({ code, setCode, language, setLanguage, onRun, onReset }) {
  return (
    <div className="bg-slate-900 rounded-2xl overflow-hidden">
      <div className="flex justify-between items-center border-b border-slate-800 px-5 py-4">
        <h2 className="text-xl font-semibold">Code Editor</h2>

        <div className="flex items-center gap-3">
          <button
            onClick={onRun}
            className="p-2 rounded-lg bg-slate-700 hover:bg-slate-800"
          >
            <Play size={18} />
          </button>

          <button
            onClick={onReset}
            className="p-2 rounded-lg bg-slate-700 hover:bg-slate-800"
          >
            <RotateCcw size={18} />
          </button>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-slate-800 px-3 py-2 rounded-lg outline-none"
          >
            <option value="java">Java</option>

            <option value="cpp">C++</option>

            <option value="c">C</option>
          </select>
        </div>
      </div>

      <Editor
        height="500px"
        language={language}
        theme="vs-dark"
        value={code}
        onChange={(value) => setCode(value || "")}
      />
    </div>
  );
}

export default CodeEditor;
