import React, { useState } from "react";
import { Link } from "react-router-dom";

const LoginPage = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) =>
    setLoginData({ ...loginData, [e.target.name]: e.target.value });

  const handleLogin = (e) => {
    e.preventDefault();
    const storedData = JSON.parse(localStorage.getItem("userData"));

    if (
      storedData &&
      storedData.email === loginData.email &&
      storedData.password === loginData.password
    ) {
      alert("Login successful!");
      localStorage.setItem("loggedInUser", "true");
    } else {
      alert("Invalid email or password!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-700 via-indigo-600 to-blue-600 px-4">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md backdrop-blur-lg bg-white/20 border border-white/30 p-8 rounded-3xl shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          Welcome Back
        </h2>

        <div className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={loginData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/80 focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={loginData.password}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/80 focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:scale-[1.02] transition-all duration-200 shadow-lg"
        >
          Login
        </button>

        <p className="text-sm text-center mt-6 text-white/90">
          Don&apos;t have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold underline hover:text-purple-200"
          >
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
