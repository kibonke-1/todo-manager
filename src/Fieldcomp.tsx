import React from "react";

interface FieldProps {
  label: string;
  children: React.ReactNode;
}

const Field = ({ label, children }: FieldProps) => {
  return (
    <label>
      {label}
      {children}
    </label>
  );
};

export default Field;