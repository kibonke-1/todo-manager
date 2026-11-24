import { useState, useEffect } from 'react';
import type { ChangeEvent } from 'react';

export function useForm() {
    const [values, setValues] = useState({
        Names: '',
        email: '',
        password: '',
    });

    useEffect(() => {
        console.log('Form values changed:', values);
    }, [values]);

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setValues((currentValues) => ({ ...currentValues, [name]: value }));
    };

    return { values, handleChange };
}
