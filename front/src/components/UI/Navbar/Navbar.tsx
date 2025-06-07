import React from "react"
import NavbarItem from "./NavbarItem"
import { navbarLinks } from "@/constants/Navbar"
import Link from "next/link"
import Image from "next/image"

const Navbar = () =>{
    return(
        <>
        <nav className="bg-white border-gray-200 dark:bg-gray-900">
    <div className="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl p-4">
        {/*Logo App*/}
        <Link href="#" className="flex items-center space-x-3 rtl:space-x-reverse">
            <Image
                        src="/images/App-Logo.png" // Ruta de tu imagen
                        alt="Giugno-Distribuciones" // Tu texto alternativo
                        width={40} // Define un ancho fijo para tu logo (h-10 es 40px)
                        height={40} // Define una altura fija para tu logo (h-10 es 40px)
                        className="h-10" // Mantén la clase de Tailwind para el tamaño, aunque width/height ya lo controlan
                                         // Next.js Image usa width/height como propiedades, no como clases CSS para el tamaño final del viewport.
                                         // La clase `h-10` puede ser útil para la disposición si no se usa `fill`.
                                         // Para logos, es común definir width y height fijos.
                    />
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">Giugno Distribuciones</span>
        </Link>
        {/*Right accion buttons*/}
        <div className="flex items-center space-x-6 rtl:space-x-reverse">
            <Link href="#" className="text-sm text-primary-300 hover:underline">Registrarse</Link>
            <Link href="#" className="text-sm text-primary-300 hover:underline">Iniciar sesión</Link>
        </div>
    </div>
</nav>
<nav className="bg-gray-50 dark:bg-gray-700">
    <div className="max-w-screen-xl px-4 py-3 mx-auto">
        <div className="flex items-center">
            {/*Links items List*/}
            <ul className="flex flex-row font-medium mt-0 space-x-8 rtl:space-x-reverse text-sm">
                {navbarLinks.map((item) => (
            <NavbarItem
            key={item.label}
            label={item.label}
            href={item.href}
/>
))}
            </ul>
        </div>
    </div>
</nav>
</>
    )
}

export default Navbar






