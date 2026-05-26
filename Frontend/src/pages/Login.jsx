import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/authApi";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await loginUser({
        email,
        password,
      });

      localStorage.setItem("token", String(response.data));
      localStorage.setItem("email", email);

      alert("Login Successful");

      navigate("/compiler");
    } catch (error) {
      console.error(error);

      alert("Login Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
      min-h-screen
      bg-slate-950
      flex
      items-center
      justify-center
      px-4
      relative
      overflow-hidden
    "
    >
      {/* Background Glow */}

      <div
        className="
        absolute
        top-[-100px]
        left-[20%]
        w-[350px]
        h-[350px]
        bg-cyan-500/20
        rounded-full
        blur-[120px]
      "
      />

      <div
        className="
        absolute
        bottom-[-100px]
        right-[20%]
        w-[350px]
        h-[350px]
        bg-purple-500/20
        rounded-full
        blur-[120px]
      "
      />

      {/* Card */}

      <div
        className="
        relative
        z-10
        w-full
        max-w-md
        bg-slate-900/70
        backdrop-blur-xl
        border
        border-slate-800
        rounded-[30px]
        p-10
        shadow-2xl
      "
      >
        <h1
          className="
          text-4xl
          font-bold
          text-center
          mb-2
          text-white
        "
        >
          Welcome Back
        </h1>

        <p
          className="
          text-slate-400
          text-center
          mb-8
        "
        >
          Login to continue using LogicLens
        </p>

        <form
          onSubmit={handleLogin}
          className="
          flex
          flex-col
          gap-5
        "
        >
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="
            w-full
            p-4
            rounded-2xl
            bg-slate-800
            border
            border-slate-700
            outline-none
            text-white
            focus:border-cyan-400
          "
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
            w-full
            p-4
            rounded-2xl
            bg-slate-800
            border
            border-slate-700
            outline-none
            text-white
            focus:border-cyan-400
          "
          />

          <button
            type="submit"
            disabled={loading}
            className="
            bg-cyan-500
            hover:bg-cyan-400
            transition
            text-slate-950
            font-bold
            py-4
            rounded-2xl
          "
          >
            {loading ? "Logging In..." : "Login"}
          </button>
        </form>

        <p
          className="
          text-center
          text-slate-400
          mt-6
        "
        >
          Don’t have an account?
          <Link
            to="/signup"
            className="
            text-cyan-400
            ml-2
          "
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
