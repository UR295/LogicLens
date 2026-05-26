function ArrayVisualizer({ array, comparing, low, mid, high }) {
  if (!array.length) {
    return <p className="text-slate-400">No array detected</p>;
  }

  return (
    <div className="flex flex-wrap justify-center gap-6">
      {array.map((value, index) => {
        let bg = "bg-cyan-500 border-cyan-300";

        if (comparing?.includes(index)) {
          bg = "bg-red-500 border-red-300";
        }

        if (index === low) {
          bg = "bg-blue-500";
        }

        if (index === mid) {
          bg = "bg-yellow-500";
        }

        if (index === high) {
          bg = "bg-purple-500";
        }

        return (
          <div key={index} className="flex flex-col items-center">
            <div
              className={`
                  w-20 h-20
                  rounded-2xl
                  flex items-center justify-center
                  text-2xl font-bold
                  transition-all duration-500
                  shadow-lg border-2
                  ${bg}
                `}
            >
              {value}
            </div>

            <span className="text-slate-400 mt-2 text-sm">Index {index}</span>
          </div>
        );
      })}
    </div>
  );
}

export default ArrayVisualizer;
