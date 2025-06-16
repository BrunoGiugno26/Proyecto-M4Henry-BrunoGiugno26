import Container from "@/components/UI/Container";
import { profile, profileOrders } from "@/helpers/profile-res";
import { Metadata, ResolvingMetadata } from "next";
import React from "react";
import DataUser from "./components/DataUser";


    export async function generateMetadata(
  { params, searchParams }: {
    params: Promise<{slug:string}>;
    searchParams: Promise<{[key:string]: string | string[] | undefined}>;
  },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const slug = (await params).slug
 
  // fetch post information
  const user ={
    name:"Usuario de Prueba",
    email:"",
  }

  return{
    title:`Perfil de ${user.name} | Giugno Distribuciones`,
    description: "Ecommerce de venta de productos de tecnologia"
  }
}


const ProfilePage = () => {
const user = profile.user;
const orders = profileOrders; // Aquí recibimos el array de órdenes

return (
    <Container>
    <div className="flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold m-4">Perfil de Usuario</h1>
        <div className="bg-white shadow-md rounded-lg p-6 w-full ">
    <DataUser/>
        


        <h3 className="text-lg font-semibold mb-2">Órdenes</h3>
        {orders.length > 0 ? (
            orders.map((order) => {
                const total = order.products && order.products.length > 0
                    ? order.products.reduce((sum, product) => sum + product.price, 0)
                    : 0;
                return (
                <div key={order.id} className="mb-4 p-3 border rounded-md">
                    <p className="text-gray-700 font-semibold">Orden ID: {order.id}</p>
                    <p className="text-gray-700">Estado: {order.status}</p>
                    <p className="text-gray-700">
                        Fecha: {new Date(order.date).toLocaleDateString()}
                    </p>
                    <h4 className="text-md font-medium mt-2 mb-1">Productos de la Orden:</h4>
                    {order.products && order.products.length > 0 ? (
                        <ul className="list-disc list-inside text-gray-600 text-sm">
                            {order.products.map((product) => (
                                <li key={product.id}>
                                    {product.name} - (x1) ${product.price}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-gray-600 text-sm">No hay productos en esta orden.</p>
                    )}
                    <p className="text-right font-bold mt-2">Total: ${total}</p>
                </div>
                );
            })
        ) : (
            <p>No tienes órdenes.</p>
        )}
        </div>
    </div>
    </Container>
    );
};

export default ProfilePage;