import { Link } from "react-router-dom";

function Navbar({ isLoggedIn }) {
  return (
    <nav className="bg-slate-900 border-b border-slate-800 px-8 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-cyan-400">LogicLens</h1>

        <div
          className="
          flex
          items-center
          gap-6
          text-slate-300
        "
        >
          {isLoggedIn ? (
            <>
              <button
                onClick={() => {
                  localStorage.removeItem("token");

                  localStorage.removeItem("email");

                  window.location.href = "/";
                }}
                className="
                  bg-red-500
                  px-4
                  py-2
                  rounded-xl
                  hover:bg-red-400
                  transition
                  text-white
                "
              >
                Logout
              </button>

              <Link to="/profile">
                <div
                  className="
                    w-11
                    h-11
                    rounded-full
                    bg-cyan-500
                    text-slate-950
                    font-bold
                    flex
                    items-center
                    justify-center
                    hover:scale-110
                    transition
                  "
                >
                  {localStorage.getItem("email")?.charAt(0).toUpperCase()}
                </div>
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/"
                className="
                  hover:text-cyan-400
                  transition
                "
              >
                Home
              </Link>

              <Link
                to="/login"
                className="
                  hover:text-cyan-400
                  transition
                "
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="
                  hover:text-cyan-400
                  transition
                "
              >
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
