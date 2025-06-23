import Image from "next/image";
import React from "react";

const page = () =>{
    return(
        <>
        <div className="w-full h-4 flex items-center justify-center bg-gray-100">
            <Image
            src={"https://ik.imagekit.io/fefgntjox/Giugno%20Distribuciones.png?updatedAt=1750698051093"}
            alt="Banner de la empresa"
            layout="fill"
            objectFit="cover"
            priority
            />

            <div className=" relative z-10 text-center text-black-200">
                <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">Giugno Distribuciones</h1>
                <p className="text-center text-sm">
                    Somos una empresa dedicada a la venta de productos tecnologicos com mas de 20 años de experiencia contamos con todas las gamas de productos desde telefonos hasta computadoras y consolas a muy buen precio
                </p>
            </div>


        </div>
        </>
    )
}

export default page