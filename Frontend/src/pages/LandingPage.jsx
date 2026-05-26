import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden relative">
      {/* Animated Glow Background */}

      <div className="absolute top-[-100px] left-[20%] w-[400px] h-[400px] bg-cyan-500/20 rounded-full blur-[120px] animate-pulse"></div>

      <div className="absolute bottom-[-100px] right-[20%] w-[400px] h-[400px] bg-purple-500/20 rounded-full blur-[120px] animate-pulse"></div>

      {/* Navbar */}

      <nav className="flex justify-between items-center px-10 py-6 border-b border-slate-800 backdrop-blur-md z-50 relative">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          LogicLens
        </h1>

        <div className="flex gap-4">
          <Link to="/login">
            <button className="px-5 py-2 rounded-xl border border-slate-700 hover:border-cyan-400 transition duration-300">
              Login
            </button>
          </Link>

          <Link to="/signup">
            <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold transition duration-300">
              Sign Up
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}

      <section className="flex flex-col items-center justify-center text-center px-6 pt-28 pb-20 relative z-10">
        <div className="mb-8 animate-bounce">
          <div className="flex gap-3 items-center">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500 flex items-center justify-center text-black font-bold text-xl shadow-xl">
              10
            </div>

            <div className="w-16 h-16 rounded-2xl bg-purple-500 flex items-center justify-center text-black font-bold text-xl shadow-xl">
              20
            </div>

            <div className="w-16 h-16 rounded-2xl bg-blue-500 flex items-center justify-center text-black font-bold text-xl shadow-xl">
              30
            </div>
          </div>
        </div>

        <h1 className="text-6xl md:text-7xl font-extrabold leading-tight">
          Code. Understand.Visualize.
          <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Like Never Before
          </span>
        </h1>

        <p className="text-slate-400 text-lg mt-6 max-w-2xl leading-relaxed">
          Understand DSA visually with step-by-step execution, beautiful
          real-time animation, and algorithm explanation.
        </p>

        <div className="flex gap-5 mt-10 flex-wrap justify-center">
          <Link to="/compiler">
            <button className="px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold transition shadow-lg hover:scale-105">
              Start Visualizing
            </button>
          </Link>

          <Link to="/signup">
            <button className="px-8 py-4 rounded-2xl border border-slate-700 hover:border-cyan-400 transition hover:scale-105">
              Create Account
            </button>
          </Link>
        </div>
      </section>

      {/* Features */}

      <section className="px-10 pb-20">
        <h2 className="text-4xl font-bold text-center mb-14">
          Why Choose
          <span className="text-cyan-400"> LogicLens?</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-cyan-500 transition duration-300 hover:scale-105">
            <h3 className="text-2xl font-bold mb-4">Real-Time Visualization</h3>

            <p className="text-slate-400">
              Watch algorithms execute step-by-step visually and understand
              logic deeply.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-cyan-500 transition duration-300 hover:scale-105">
            <h3 className="text-2xl font-bold mb-4">Smart Detection</h3>

            <p className="text-slate-400">
              Detects DSA logic from your code and visualizes automatically.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-cyan-500 transition duration-300 hover:scale-105">
            <h3 className="text-2xl font-bold mb-4">Placement Ready</h3>

            <p className="text-slate-400">
              Learn concepts visually and become interview ready faster.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}

      <footer className="border-t border-slate-800 py-8 text-center text-slate-500">
        © 2026 LogicLens — DSA Visualizer
      </footer>
    </div>
  );
}

export default LandingPage;
