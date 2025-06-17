"use client";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";

interface GenericPortalProps {
    children: React.ReactNode;
    containerId?: string;
}

const GenericPortal = ({ children, containerId }: GenericPortalProps) => {
    const [mounted, setMounted] = useState(false);

    const container = useMemo(() => {
    if (typeof window === "undefined") return null;

    if (containerId) {
        const el = document.getElementById(containerId);
      return el || null; // Asegura null si no se encuentra
    }

    return document.body; // Por defecto, renderiza en <body>
  }, [containerId]); // El useMemo se recalcula si containerId cambia

useEffect(() => {
    setMounted(true); // Marca el componente como montado una vez que se renderiza
    // Este useEffect se ejecuta solo una vez al montar el componente (debido al array de dependencias vacío [])
}, []); 

  // Si el componente aún no está montado (primera renderización) o no hay un contenedor válido, no renderiza nada.
if (!mounted || !container) return null;

  // Usa createPortal para renderizar los 'children' dentro del 'container' del DOM
return createPortal(children, container);
};

export default GenericPortal;