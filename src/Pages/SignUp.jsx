import React, { useState } from "react";
import { Link } from "react-router-dom";

const SignupPage = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const handleSignup = (e) => {
    e.preventDefault();
    localStorage.setItem("userData", JSON.stringify(data));
    alert("Signup successful!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-700 via-indigo-600 to-blue-600 px-4">
      <form
        onSubmit={handleSignup}
        className="w-full max-w-md backdrop-blur-lg bg-white/20 border border-white/30 p-8 rounded-3xl shadow-2xl"
      >
        <h2 className="text-3xl font-bold text-center text-white mb-6">
          Create Account
        </h2>

        <div className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={data.name}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/80 focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={data.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/80 focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={data.password}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl bg-white/80 focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:scale-[1.02] transition-all duration-200 shadow-lg"
        >
          Sign Up
        </button>

        <p className="text-sm text-center mt-6 text-white/90">
          Already have an account?{" "}
          <Link
            to="/"
            className="font-semibold underline hover:text-purple-200"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignupPage;
