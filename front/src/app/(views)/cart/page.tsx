// app/(views)/Cart/page.tsx 

import React from "react";
import productsSample from "@/helpers/products";
import Image from "next/image"; 
import Container from "@/components/UI/Container";
import { IProduct } from "@/types";
import Button from "@/components/UI/Button";

const CartPage = () => {
const showCartItems = true; 

const cartItems = productsSample.slice(0, 4); // Simulando que hay 3 productos en el carrito
const getCartTotal = (items:IProduct[]) => {
    return items.reduce((total:number, item:IProduct) => total + item.price, 0);
};
return (
    <Container>
    <div className="py-8 "> 
    <h1 className="text-2xl font-bold m-10 text-center">Carrito de Compras</h1>

      {/* Sección de Productos en el Carrito */}
    <div className="bg-greay shadow-md rounded-lg p-6 mb-6"> 
        <div className="flex items-center justify-between text-xl font-semibold mb-8 p-6">
            <h2>Productos en el Carrito</h2>
            <Button 
                label="Crear Orden"
            />
        </div>

        {showCartItems ? (
          // Si showCartItems es true, mapea y muestra los productos
        cartItems.map((product) => (
            <div key={product.id} className="mb-8 border-b pb-4 flex items-start gap-4">
                <Image
                    src={product.image}
                    alt={product.name}
                    width={128}
                    height={128}
                    className="w-32 h-32 object-cover"
                />
                <div>
                    <h3 className="text-lg font-semibold">{product.name}</h3>
                    <p>
                        <strong>Precio:</strong> ${product.price}
                    </p>
                    <p>
                        <strong>Descripción:</strong> {product.description}
                    </p>
                </div>
            </div>
        ))
        ) : (
          // Si showCartItems es false, muestra el mensaje de carrito vacío
        <p className="text-red-500">No hay productos en el carrito.</p>
        )}
    </div>

      {/* Sección de Resumen del Pedido */}
    <div className="bg-white shadow-md rounded-lg p-6"> {/* Caja blanca para resumen */}
    <h2 className="text-xl font-semibold mb-4">Resumen del Pedido</h2>
    <p>Total: ${getCartTotal(cartItems).toFixed(2)}</p>
    </div>
    </div>
    </Container>
);
};

export default CartPage;