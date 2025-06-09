import Container from "@/components/UI/Container";
import { profile, profileOrders } from "@/helpers/profile-res";
import React from "react";

const ProfilePage = () => {
const user = profile.user;
const orders = profileOrders; // Aquí recibimos el array de órdenes

return (
    <Container>
    <div className="flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold m-4">Perfil de Usuario</h1>
        <div className="bg-white shadow-md rounded-lg p-6 w-full ">
        <h2 className="text-xl font-semibold mb-2">{user.name}</h2>
        <p className="text-gray-700 mb-1">Email: {user.email}</p>
        <p className="text-gray-700 mb-1">Dirección: {user.address}</p>
        <p className="text-gray-700 mb-1">Teléfono: {user.phone}</p>
        <p className="text-gray-700 mb-4">Rol: {user.role}</p>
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