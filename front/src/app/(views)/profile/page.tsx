import Container from "@/components/UI/Container";
import { Metadata, ResolvingMetadata } from "next";
import React from "react";
import DataUser from "./components/DataUser";
import OrdersUser from "./components/OrdersUser";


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

return (
    <Container>
    <div className="flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold m-4">Perfil de Usuario</h1>
        <div className="bg-white shadow-md rounded-lg p-6 w-full ">
    <DataUser/>
        


    <h3 className="text-lg font-semibold mb-2">Órdenes</h3>
    <OrdersUser/>
    </div>
    </div>
    </Container>
    );
};

export default ProfilePage;