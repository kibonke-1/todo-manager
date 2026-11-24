import React from "react";

interface ButtonProps {
    type: "button" | "submit" ;
    children: React.ReactNode;
}

const Button = ({ type, children }: ButtonProps) => (
    <button type={type}>{children}</button>
);

export default Button;