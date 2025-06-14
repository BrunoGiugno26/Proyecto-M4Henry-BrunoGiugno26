"use server";
import { FormDataLogin } from "@/app/(static)/(auth)/login/components/LoginFormUI";
import { FormDataRegister } from "@/app/(static)/(auth)/register/components/RegisterForm";
import axios from "axios";

const axiosApiBack = axios.create({
    baseURL: process.env.API_URL//"http://localhost:3002",
})

export const postRegister = async (data:FormDataRegister) => {
    try{

    const res = await axiosApiBack.post("/users/register", data );

    if(res.data){
        console.warn("invalid post register data format",res.data);
        return {
            message:"Error al registrar el ususario",
            errors: res.data,
        };
    }

    return{
        message:"Usuario registrado correctamente",
    };

    } catch (e:unknown){
        if(e instanceof Error)
        console.warn("Error fetching post register",e?.message);
    return{
        message:"Error al registrar el usuario",
        errors:(e as Error).message || "Error desconocido",
    }}
}

export const postLogin = async (data:FormDataLogin) => {
    try{

    const res = await axiosApiBack.post("/users/login", data );

    if(res.data){
        console.warn("invalid post login data format",res.data);
        return {
            message:"Error al inicar sesion",
            errors: res.data,
        };
    }

    return{
        message:"Usuario a iniciado sesion correctamente",
        data:res.data
    };

    } catch (e:unknown){
        if(e instanceof Error)
        console.warn("Error fetching post register",e?.message);
    return{
        message:"Error al iniciar sesion",
        errors:(e as Error).message || "Error desconocido",
    }}
}