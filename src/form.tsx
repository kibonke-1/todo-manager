import React from "react";

interface FormProps {
    onSubmit: (e: React.SubmitEvent<HTMLFormElement>) => void;
    children: React.ReactNode;
}

const Form = ({ onSubmit, children }: FormProps) => {
    return <form onSubmit={onSubmit}>{children}</form>;
};

export default Form; 
