import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRegisterUserMutation } from "../redux/features/auth/authApi";

function Register() {
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const navigate = useNavigate();
  const [registerUser, { isLoading }] = useRegisterUserMutation();

  async function handleRegister(e) {
    e.preventDefault();

    try {
      const data = await registerUser({
        username,
        email,
        password,
      }).unwrap();
      console.log("User registered:", data);
      setMessage("Registration successful!");
      // redirect be login page
      navigate("/login");
    } catch (error) {
      console.error("Registration error:", error);
      if (error?.data?.message) {
        setMessage(error.data.message);
      } else {
        setMessage("Something went wrong. Please try again.");
      }
    }
  }
  return (
    <section className="h-screen flex justify-center items-center">
      <div className="max-w-sm border shadow bg-white mx-auto p-8">
        <h2 className="text-2xl font-semibold pt-5">Please Login</h2>
        <form
          onSubmit={handleRegister}
          className="space-y-5 max-w-sm mx-auto pt-8"
        >
          <input
            onChange={(e) => setUsername(e.target.value)}
            type="text"
            id="Username"
            name="Username"
            placeholder="Username"
            required
            className="w-full bg-gray-100 focus:outline-none px-5 py-3"
          />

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
            Register
          </button>
        </form>
        <p>
          Have an account? Please
          <Link className="text-red-500 px-1 underline" to="/login">
            Login
          </Link>{" "}
          here.
        </p>
      </div>
    </section>
  );
}

export default Register;
