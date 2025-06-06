// front/src/constants/navbar.ts (o la ruta donde lo estés guardando)
import { NavbarItemProps } from "@/components/UI/Navbar/NavbarItem";
import { routes } from "@/routes";

export const navbarLinks: NavbarItemProps[] = [
{
    label: "Inicio",
    href: routes.home,
},
{
    label: "Acerca de",
    href: routes.about,
},
{
    label: "Servicios",
    href: routes.services,
},
{
    label: "Contacto",
    href: routes.contact,
},
];
