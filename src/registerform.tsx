import React, { useState } from "react";
import { useForm } from "./hooks/hook";

import Form from "./form";
import Field from "./Fieldcomp";
import Input from "./components/Inputform";
import Button from "./components/buttonpress";

interface registerprops {
  onSwitchToLogin: () => void;
}

function Register({ onSwitchToLogin }: registerprops) {
  const { values, handleChange } = useForm();
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [error, setError] = useState<string>("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (values.password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    onSwitchToLogin();
  };

  return (
    <div className="w-full h-screen bg-white px-3 py-4 p-2 flex flex-col justify-center items-center">
      <div className="w-full max-w-md p-6 bg-white shadow-lg rounded-lg border border-gray-100">
        <h2 className="text-xl font-bold mb-4 text-gray-900 text-center">
          Create Account
        </h2>

        <Form onSubmit={handleSubmit}>
          <Field label="Names">
            <Input
              type="text"
              id="Names"
              name="Names"
              placeholder="Names"
              value={values.Names}
              onChange={handleChange}
            />
          </Field>
          <br />
          <Field label="Email">
            <Input
              type="email"
              id="yourEmail"
              name="email"
              placeholder="yourEmail@gmail.com"
              value={values.email}
              onChange={handleChange}
            />
          </Field>
          <br />
          <Field label="Create Password">
            <Input
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              value={values.password ?? ""}
              onChange={handleChange}
            />
          </Field>
          <br />
          <Field label="Confirm Password">
            <Input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </Field>

          {error && (
            <p className="mt-2 text-sm text-red-600 font-medium">{error}</p>
          )}

          <div className="mt-4">
            <Button type="submit">RegisterNow</Button>
          </div>
        </Form>

        <p className="mt-4 text-center text-gray-900 font-bold">
          Already have an account?{" "}
          <span
            className="text-black text-font hover:underline font-text cursor-pointer"
            onClick={onSwitchToLogin}
          >
            log-in
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;