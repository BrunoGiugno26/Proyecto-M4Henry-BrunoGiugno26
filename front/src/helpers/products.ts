// products.ts o products.js

import { IProduct } from "@/types";

export const productsSample:IProduct[] = [
{
    id: 1,
    name: "iPhone 11",
    price: 699,
    description: "Experience power and elegance with the iPhone 11: capture stunning moments with its dual-camera system, enjoy exceptional performance, and immerse yourself in a brilliant Liquid Retina display. Discover a world of possibilities in the palm of your hand!",
    image: "https://ik.imagekit.io/fefgntjox/Iphone%2011.jpg?updatedAt=1749308996839",
    categoryId: 1, // Celulares
    stock: 10,
},
{
    id: 2,
    name: "MacBook Air M2",
    price: 999,
    description: "Embrace efficiency and sophistication with the MacBook Air M2: lightweight design meets powerful performance, stunning Liquid Retina display brings your work to life, and all-day battery life keeps you productive wherever you go. Elevate your computing experience with the MacBook Air.",
    image: "https://ik.imagekit.io/fefgntjox/MackBook%20Air%20M2.jpg?updatedAt=1749309519661",
    categoryId: 2, // Computadoras / Laptops
    stock: 10,
},
{
    id: 3,
    name: "iPad Pro 11-inch",
    price: 799,
    description: "Unleash your creativity and productivity with the iPad Pro: powerful performance, stunning Liquid Retina display, and all-day battery life make the iPad Pro the perfect tool for work and play. Transform your ideas into reality with the iPad Pro.",
    image: "https://ik.imagekit.io/fefgntjox/iPad%20Pro%2011-inch.jpg?updatedAt=1749309519551",
    categoryId: 3, // Tablets
    stock: 10,
},
{
    id: 4,
    name: "Apple Watch Series 9",
    price: 399,
    description: "Stay connected and healthy with the Apple Watch Series 9: track your workouts, monitor your health, and stay in touch with the people and information you care about most. Experience the future of health and wellness with the Apple Watch Series 9.",
    image: "https://ik.imagekit.io/fefgntjox/Apple%20Watch%20Series%209.jpg?updatedAt=1749309520098",
    categoryId: 4, // Wearables / Smartwatches
    stock: 10,
},
{
    id: 5,
    name: "AirPods Pro (2nd Gen)",
    price: 249,
    description: "Immerse yourself in sound with the AirPods Pro: active noise cancellation, transparency mode, and customizable fit make the AirPods Pro the perfect companion for music, calls, and everything in between. Elevate your audio experience with the AirPods Pro.",
    image: "https://ik.imagekit.io/fefgntjox/AirPods%20Pro%20(2nd%20Gen).jpg?updatedAt=1749309520034",
    categoryId: 5, // Audio / Auriculares
    stock: 10,
},
{
    id: 6,
    name: "HomePod mini",
    price: 99,
    description: "Elevate your home audio experience with the HomePod mini: immersive sound, intelligent assistant, and smart home hub make the HomePod mini the perfect addition to your home. Enjoy a world of music, news, and more with the HomePod mini.",
    image: "https://ik.imagekit.io/fefgntjox/HomePod%20mini.jpg?updatedAt=1749309519802",
    categoryId: 6, // Smart Home / Parlantes Inteligentes
    stock: 10,
},
{
    id: 7,
    name: "Samsung Galaxy S24",
    price: 799,
    description: "Discover the Samsung Galaxy S24: a revolutionary smartphone with AI-powered features, stunning display, and an advanced camera system. Experience innovation at your fingertips.",
    image: "https://ik.imagekit.io/fefgntjox/Samsung%20Galaxy%20S24.jpg?updatedAt=1749309519451",
    categoryId: 1, // Celulares
    stock: 15,
},
{
    id: 8,
    name: "PlayStation 5 (PS5)",
    price: 499,
    description: "Immerse yourself in lightning-fast loading with an ultra-high speed SSD, deeper immersion with support for haptic feedback, adaptive triggers, and 3D Audio, and an all-new generation of incredible PlayStation games.",
    image: "https://ik.imagekit.io/fefgntjox/PlayStation%205%20(PS5).jpg?updatedAt=1749309518703",
    categoryId: 7, // Consolas de Videojuegos
    stock: 7,
},
{
    id: 9,
    name: "Dell XPS 15",
    price: 1499,
    description: "Experience the ultimate in mobile performance and stunning visuals with the Dell XPS 15. Featuring a vibrant InfinityEdge display and powerful processors for all your creative needs.",
    image: "https://ik.imagekit.io/fefgntjox/Dell%20XPS%2015.jpg?updatedAt=1749309519246",
    categoryId: 2, // Computadoras / Laptops
    stock: 8,
},
{
    id: 10,
    name: "Nintendo Switch OLED",
    price: 349,
    description: "Elevate your gaming experience with the Nintendo Switch OLED Model. Enjoy vibrant colors, crisp contrast, and an enhanced audio experience with the new OLED screen.",
    image: "https://ik.imagekit.io/fefgntjox/Nintendo%20Switch%20OLED.jpg?updatedAt=1749309519723",
    categoryId: 7, // Consolas de Videojuegos
    stock: 12,
},
];

export default productsSample