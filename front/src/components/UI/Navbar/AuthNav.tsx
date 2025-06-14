"use client"
import React from "react";
import Link from "next/link";
import { routes } from "@/routes";
import { useAuthContext } from "@/context/authContext";

const AuthNav = () => {
    const { user,isAuth,resetUserData } = useAuthContext();
    const logout = () =>{
        resetUserData()
        location.href = routes.home
    }

    if(isAuth){
        console.log("==> Usuario actual en AuthNav (seguimiento persistente):");
        console.dir(user, { depth: null }); // Muestra el objeto user completamente expandido
        // Si por alguna razón console.dir no te lo expande, usa JSON.stringify:
        // console.log("==> Usuario actual en AuthNav (seguimiento persistente - JSON):", JSON.stringify(user, null, 2));
        return(
            <div className="flex items-center justify-end space-x-4 rtl:space-x-reverse">
                <span>{user?.name ||"Nombre del Usuario"}</span>
                <button className = "text-sm text-primary-500 dark:text-blue hover:underline" onClick={
                    logout
                }>
                    Logout
                </button>
            </div>
        );
    }
    return(
        <div className="flex items-center space-x-6 rtl:space-x-reverse">
            <Link href={routes.register} className="text-sm text-primary-300 hover:underline">Registrarse</Link>
            <Link href={routes.login} className="text-sm text-primary-300 hover:underline">Iniciar sesión</Link>
        </div>
    )
}
export default AuthNav
