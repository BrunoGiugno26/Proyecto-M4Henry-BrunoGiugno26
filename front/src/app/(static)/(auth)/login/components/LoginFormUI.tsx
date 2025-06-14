"use client";

import Button from "@/components/UI/Button";
import Input from "@/components/UI/input";
import { useAuthContext } from "@/context/authContext"; // Importa tu hook de contexto
import { routes } from "@/routes";
import { postLogin } from "@/services/auth"; // Se mantiene SIN CAMBIOS (como lo tienes)
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { toast } from "react-toastify";
import { IUser } from "@/types"; // Asegúrate de que esta importación sea correcta (para tu contexto)
// No importamos AxiosError aquí si no se va a usar axios.isAxiosError en el catch
// import axios, { AxiosError } from "axios"; 

export interface FormDataLogin {
    email:string;
    password:string;
}

// === INTERFACES EXACTAS para la respuesta que postLogin (desde tu services/auth.ts) REALMENTE DEVUELVE ===
// Esto refleja lo que `postLogin` te da, tanto en éxito como en error, sin modificarlo.
export interface UserDataInResponse { // Datos del usuario si vienen en la respuesta (ej. dentro de 'errors')
    id?: number;
    name?: string;
    email?: string;
    address?: string;
    phone?: string;
    role?: string;
    credential?: { 
        id?: number;
        password?: string;
    };
    orders?: unknown[]; 
}

interface PostLoginResponse {
    message?: string; // El mensaje general (ej. "Error al inicar sesion" en éxito, o mensaje de error en fallo)
    errors?: { // Esta propiedad contendrá el token en éxito, o el mensaje de error en fallo.
        login?: boolean;
        user?: UserDataInResponse; // Datos del usuario, si vienen
        token?: string; // <-- ¡Propiedad clave para el éxito!
    } | string; // O 'errors' puede ser directamente un string (ej. "Credenciales inválidas" en fallo)
    data?: Record<string, unknown>; // Para el caso de éxito en `services/auth.ts` que retorna `data: res.data`
}


const LoginFormUI = () => {
    const router = useRouter();
    // Obtén la acción 'saveUserData' de tu contexto de autenticación
    const { saveUserData } = useAuthContext(); 

    const [formData, setFormData] = useState<FormDataLogin>({
        //email:"",
        //password:"",
        email: "bruno@gmail.com",
        password: 'SecurePassword123',
    });

    const [fromErrors, setFormErrors] = useState<FormDataLogin>({
        email: "",
        password: "",
    });

    const [hasBeenSubmitted, setHasBeenSubmitted] = useState(false);
    const [loading,setLoading] = useState<boolean>(false)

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

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setHasBeenSubmitted(true);
        if (!validate()) { 
            toast.error("Por favor, corrige los errores del formulario.");
            return;
        }

        try {
            setLoading(true);
            // Casteamos 'res' a nuestra interfaz para que TypeScript entienda la estructura de postLogin
            const res: PostLoginResponse = await postLogin(formData); 
            
            // === LÓGICA CLAVE: Diferenciar éxito por la presencia del token en 'errors' ===
            // Esta es la forma de saber si tu `services/auth.ts` actual indicó éxito.
            if (res.errors && typeof res.errors === 'object' && 'token' in res.errors && typeof res.errors.token === 'string' && res.errors.token.length > 0) {
                // *** CONSOLE.LOGS PARA DEPURACIÓN Y VISIBILIDAD DE DATOS (ÉXITO) ***
                console.log("¡Login exitoso! Datos del usuario:", res.errors.user); 
                console.dir(res.errors.user, { depth: null }); // Para ver el objeto expandido
                console.log("Token de usuario:", res.errors.token);
                
                // === LLAMADA A saveUserData (login del contexto) con los datos correctos ===
                if (res.errors.user && res.errors.token) { // Asegurarse de que user y token no son undefined
                    const payload = {
                        user: res.errors.user as IUser, // Casteamos a IUser
                        token: res.errors.token,
                        login: true // Asumiendo que 'login' significa 'isAuth' y es true en éxito
                    };
                    saveUserData(payload); // Pasamos el payload correctamente estructurado
                } else {
                    console.warn("Login exitoso, pero datos de usuario o token incompletos para guardar en contexto:", res.errors);
                }
                
                toast.success("¡Has iniciado sesión correctamente!");
                
                setTimeout(() => {
                    router.push(routes.home);
                }, 3600);
            } else {
                // === LÓGICA PARA ERRORES (cuando no hay token en 'errors') ===
                let errorMessage = "Ocurrió un error al iniciar sesión.";
                // Si 'errors' es directamente un string (ej. "Credenciales inválidas")
                if (typeof res.errors === 'string' && res.errors.length > 0) {
                    errorMessage = res.errors; 
                } 
                // Si 'message' existe y es diferente al mensaje de éxito confuso de tu service
                else if (res.message && res.message !== "Error al inicar sesion") { 
                    errorMessage = res.message;
                } 
                // Si el error viene en 'data' y tiene 'message'
                else if (res.data && typeof res.data === 'object' && 'message' in res.data && typeof res.data.message === 'string') { 
                    errorMessage = res.data.message;
                }
                // *** CONSOLE.LOG PARA ERRORES (para ver la respuesta completa del fallo) ***
                console.error("Error al iniciar sesión. Respuesta completa:", res); 
                toast.error(errorMessage);
            }
            
        } catch (error: unknown) {
            // === BLOQUE CATCH (ADAPTADO A TU PREFERENCIA DE NO USAR axios.isAxiosError) ===
            // Este catch se ejecutará si la promesa de postLogin es RECHAZADA (ej. error de red, servidor no responde)
            let errorMessage = "Ocurrió un error inesperado al iniciar sesión.";
            
            if (error instanceof Error) { // Chequeo básico de si es un objeto Error
                console.error("Error (catch block):", error.message);
                errorMessage = error.message;
                // NOTA: Sin axios.isAxiosError aquí, no podemos acceder a error.response de forma segura
                // para extraer mensajes específicos del backend de un 4xx/5xx.
                // El mensaje se limitará al error.message general del Error de JS.
            } else {
                // Para cualquier otro tipo de error desconocido (no es una instancia de Error)
                console.error("Tipo de error desconocido:", error);
                errorMessage = "Ocurrió un error inesperado de tipo desconocido.";
            }
            toast.error(errorMessage);
        } finally {
            setLoading(false)
        }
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
                    loading={loading}
                    />

                    <Button
                        type="button"
                        variant="Link"
                        label="¿No tienes cuenta? Regístrate"
                        className="w-full"
                        onClick={() => router.push(routes.register)}
                        // 'loading' removido si no tiene un spinner/efecto de carga
                    />
                </div>
            </form>

        </div>
    )
}

export default LoginFormUI;