"use client";
import Button from "@/components/UI/Button";
import usePrivate from "@/hooks/usePrivate";
import React from "react";

const CreateOrderBtn = () => {
    usePrivate();
    return(
        <Button
        label = "Crear orden"
        >

        </Button>
    )
}

export default CreateOrderBtn