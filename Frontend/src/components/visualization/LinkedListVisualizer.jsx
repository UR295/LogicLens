function LinkedListVisualizer({ nodes }) {
  if (!nodes.length) {
    return <p className="text-slate-400 text-lg">No Linked List Found</p>;
  }

  return (
    <div className="flex flex-col items-center gap-10">
      {/* Head Section */}
      <div className="flex flex-col items-center">
        <span className="font-bold text-cyan-400 text-lg">HEAD</span>

        <span className="text-4xl">↓</span>
      </div>

      {/* Linked List */}
      <div className="flex items-center flex-wrap justify-center">
        {nodes.map((node, index) => (
          <div key={index} className="flex items-center">
            {/* First node wrapper */}
            <div className="flex flex-col items-center">
              {/* HEAD only on first node */}
              {index === 0 && <div className="h-8" />}

              <div
                className="
                    w-24 h-20
                    bg-cyan-500
                    rounded-xl
                    flex items-center
                    justify-center
                    text-2xl
                    font-bold
                    shadow-lg
                  "
              >
                {node}
              </div>

              <span className="text-slate-400 mt-2 text-sm">Node {index}</span>
            </div>

            {/* Arrow except last node */}
            {index !== nodes.length - 1 && (
              <span className="text-4xl mx-4 text-cyan-400">→</span>
            )}
          </div>
        ))}

        {/* Null */}
        <span className="text-slate-400 text-xl ml-4">null</span>
      </div>
    </div>
  );
}

export default LinkedListVisualizer;
