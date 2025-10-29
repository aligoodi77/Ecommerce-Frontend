import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useLoginUserMutation } from "../redux/features/auth/authApi";
import { setUser } from "../redux/features/auth/authSlice";

function Login() {
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const [loginUser, { isLoading: LoginLoadin }] = useLoginUserMutation();

  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    const data = { email, password };

    try {
      const response = await loginUser(data).unwrap();
      const { user } = response; // token dar cookie, nemikham check konim
      dispatch(setUser({ user }));
      navigate("/");
    } catch (error) {
      setMessage(
        error.data?.message || "Please provide a valid email and password"
      );
    }
  }

  return (
    <section className="h-screen flex justify-center items-center">
      <div className="max-w-sm border shadow bg-white mx-auto p-8">
        <h2 className="text-2xl font-semibold pt-5">Please Login</h2>
        <form
          onSubmit={handleLogin}
          className="space-y-5 max-w-sm mx-auto pt-8"
        >
          <input
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            id="email"
            name="email"
            placeholder="Email Address"
            required
            className="w-full bg-gray-100 focus:outline-none px-5 py-3"
          />
          <input
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            id="password"
            name="password"
            placeholder="Password"
            required
            className="w-full bg-gray-100 focus:outline-none px-5 py-3"
          />
          {message && <p className="text-red-500">{message}</p>}

          <button
            type="submit"
            className="w-full mt-5 bg-primary text-white hover:bg-indigo-500 font-medium py-3 rounded-md"
          >
            Login
          </button>
        </form>
        <p>
          Don&apos;t have an account?{" "}
          <Link className="text-red-500 px-1 underline" to="/register">
            Register
          </Link>{" "}
          here.
        </p>
      </div>
    </section>
  );
}

export default Login;
