import React from "react";
import { useForm } from "./hooks/hook";

interface LoginProps {
  onSwitchToRegister: () => void;
  onLoginSuccess: () => void;
}

function Login({ onSwitchToRegister, onLoginSuccess }: LoginProps) {
  const { values, handleChange } = useForm();

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!values.email || !values.password) {
      return;
    }

    onLoginSuccess();
  };

  return (
    <div className="bg-white flex items-center justify-center min-h-screen">
      <form
        onSubmit={handleSubmit}
        className="text-black p-8 rounded-xl shadow-md bg-white"
      >
        <div className="text-x font-bold mb-6 text-center text-gray-900">
          <h4>Welcome back</h4>
          <br />
          <label htmlFor="email" className="block text-sm font-medium mb-1">
            Email:
          </label>
          <input
            type="email"
            id="email"
            placeholder="user@gmail.com"
            name="email"
            value={values.email}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <br />
        <div className="text-x font-bold mb-6 text-center text-gray-900">
          <label htmlFor="password">passWord:</label>
          <input
            type="password"
            id="password"
            placeholder="*******"
            name="password"
            value={values.password}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg"
          />
        </div>
        <br />
        <button
          type="submit"
          className="px-4 py-2 rounded border hover:underline bg-amber-200 hover: text-black transition-colors"
        >
          Login
        </button>
        <br />
        <p className="text-gray-900 font-bold items-center">
          If you don't have account
        </p>
        <button
          type="button"
          onClick={onSwitchToRegister}
          className="font-bold items-center text-blue-600 hover:underline"
        >
          Register
        </button>
      </form>
    </div>
  );
}

export default Login;