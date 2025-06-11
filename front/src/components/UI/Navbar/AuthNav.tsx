"use client"
import React from "react";
import Link from "next/link";

const AuthNav = () => {
    const isAuthenticated= false

    if(isAuthenticated){
        return(
            <div className="flex items-center justify-end space-x-4 rtl:space-x-reverse">
                <span>Nombre del Usuario</span>
                <button className = "text-sm text-primary-500 dark:text-blue hover:underline">
                    Logout
                </button>
            </div>
        );
    }
    return(
        <div className="flex items-center space-x-6 rtl:space-x-reverse">
            <Link href="#" className="text-sm text-primary-300 hover:underline">Registrarse</Link>
            <Link href="#" className="text-sm text-primary-300 hover:underline">Iniciar sesión</Link>
        </div>
    )
}
export default AuthNav
