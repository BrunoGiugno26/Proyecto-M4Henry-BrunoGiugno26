// components/Footer.tsx (o donde tengas tu Footer)

import Link from "next/link";
import React from "react";
// Asegúrate de que esta ruta sea correcta para tu archivo navbar.ts
import { navbarLinks } from "@/constants/Navbar"; 

// Si quieres reutilizar NavbarItem tal cual, también impórtalo.
// Sin embargo, para un footer, a menudo se usa un Link directo sin un componente `Item` separado,
// ya que el footer suele tener un estilo de enlace más simple que la barra de navegación principal.
// Para este ejemplo, usaré <Link> directo para simplicidad en el footer,
// pero si necesitas el mismo estilo que NavbarItem, deberías importarlo y ajustarlo.

const Footer = () => {
    return (
        <>
            <footer className="bg-white rounded-lg shadow-sm dark:bg-gray-900 m-4">
                <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
                    <div className="sm:flex sm:items-center sm:justify-between">
                        <Link href="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                            <img src="/images/App-Logo.png" className="h-10" alt="Giugno-Distribuciones" />
                            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">Giugno Distribuciones</span>
                        </Link>
                        <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-gray-500 sm:mb-0 dark:text-gray-400">
                            {/* Aquí mapeamos los navbarLinks */}
                            {navbarLinks.map((item) => (
                                <li key={item.label}> {/* Usar label como key, asumiendo que es único */}
                                    <Link href={item.href as string} className="hover:underline me-4 md:me-6">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
                    <span className="block text-sm text-gray-500 sm:text-center dark:text-gray-400">© 2025 <a href="#" className="hover:underline">GiugnoDistribuciones™</a>. Todos los derechos reservados.</span>
                </div>
            </footer>
        </>
    );
};

export default Footer;

