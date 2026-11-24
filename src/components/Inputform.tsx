import React from "react";

interface InputProps{
    type: string;
    name: string;
    id: string;
    value: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder: string;
}

const Input = ({type, name, value, onChange, placeholder,id  }: InputProps) => {
 
    return(
        <input
            type={type}
            name={name}
            id={id}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
        
        />


    );


}
export default Input;