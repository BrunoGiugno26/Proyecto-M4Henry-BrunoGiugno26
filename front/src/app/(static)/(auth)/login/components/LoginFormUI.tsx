"use client";

import Button from "@/components/UI/Button";
import Input from "@/components/UI/input";
import { routes } from "@/routes";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

interface FormDataLogin {
    email:string
    password:string

}


const LoginFormUI = () => {
    const router = useRouter();

    const [formData, setFormData] = useState<FormDataLogin>({
        email:"",
        password:"",
    });

    const [fromErrors, setFormErrors] = useState<FormDataLogin>({
        email: "",
        password: "",
    });

    const [hasBeenSubmitted, setHasBeenSubmitted] = useState(false);

    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((state) => ({
            ...state,
            [name]: value,
        }));
        if (hasBeenSubmitted) {
            validate();
        }
    };

    const validate = () => {
        const errors: FormDataLogin = { email: "", password: "" };
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(formData.email)) {
            errors.email = "Por favor, ingresa un correo electrónico válido.";
        }

        if (formData.password.trim() === "") {
            errors.password = "Por favor, ingresa una contraseña.";
        } else if (formData.password.length < 6) {
            errors.password = "La contraseña debe tener al menos 6 caracteres.";
        }

        setFormErrors(errors);

        // Retorna true si no hay errores
        return !errors.email && !errors.password;
    };

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setHasBeenSubmitted(true);
        validate();
        //Aqui poddrias manejar la logica de inicio de sesion
        console.log("Datos de inicio de sesión:", formData);
    };

    return (
        <div className="flex flex-col items-center gap-4 w-full">
        <form onSubmit={onSubmit} className="w-full">
            <Input
            label="Correo electrónico"
            type="text"
            placeholder="sample@gmail.com"
            autoComplete="email"
            name="email"
            id="email"
            className="mb-4 w-full"
            classnameContainer="w-full"
            value={formData.email}
            onChange={onChange}
            required/>
            { fromErrors.email && (
                <p className="text-red-300 text-sm mb-2">{fromErrors.email}</p>
            )}

            <Input
            label="Contraseña"
            type="password"
            placeholder="********"
            autoComplete="current-password"
            name="password"
            id="password"
            className="mb-4 w-full"
            classnameContainer="w-full"
            value={formData.password}
            onChange={onChange}
            required/>
            { fromErrors.password && (
                <p className="text-red-300 text-sm mb-2">{fromErrors.password}</p>
            )}
            
            <div className="flex flex-col items-center gap-2 w-full">
            <Button
            type="submit"
            variant="default"
            label="Iniciar sesión"
            className="w-full mt-4"
            />

            <Button
                type="button"
                variant="Link"
                label="¿No tienes cuenta? Regístrate"
                className="w-full"
                onClick={() => router.push(routes.register)}
            />
            </div>
        </form>

        </div>
    )
}

export default LoginFormUI;