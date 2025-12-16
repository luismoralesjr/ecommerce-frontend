// js/data.js

// Productos con precios en Pesos Chilenos (CLP)
export const products = [
    {
        id: 1,
        name: "Laptop Gamer Xtreme 5000",
        price: 1299990, // $1.299.990 CLP
        description: "Potente laptop con tarjeta gráfica de última generación, 32GB RAM y almacenamiento NVMe. Ideal para gaming y desarrollo profesional.",
        image: "assets/images/laptop.jpg",
        category: "Electrónica",
        specs: [
            "Procesador: Intel Core i9 de última generación",
            "RAM: 32 GB DDR5",
            "Almacenamiento: 1 TB NVMe SSD",
            "Gráficos: NVIDIA GeForce RTX 4080",
            "Pantalla: 16 pulgadas QHD, 165Hz"
        ]
    },
    {
        id: 2,
        name: "Auriculares Inalámbricos Pro",
        price: 89990, // $89.990 CLP
        description: "Sonido de alta fidelidad, cancelación de ruido activa y 20 horas de batería. Conexión Bluetooth 5.2.",
        image: "assets/images/headphones.jpg",
        category: "Accesorios",
        specs: [
            "Conectividad: Bluetooth 5.2",
            "Batería: Hasta 20 horas con ANC",
            "Cancelación de Ruido: Sí (ANC Pro)",
            "Resistencia al agua: IPX4",
            "Peso: 250 gramos"
        ]
    },
    {
        id: 3,
        name: "Teclado Mecánico RGB",
        price: 65500, // $65.500 CLP
        description: "Teclas táctiles (Brown Switches), retroiluminación RGB personalizable y diseño compacto (TKL). Máxima precisión.",
        image: "assets/images/keyboard.jpg",
        category: "Accesorios",
        specs: [
            "Tipo de Tecla: Switches Marrones (Táctil)",
            "Distribución: TKL (Tenkeyless / Sin teclado numérico)",
            "Retroiluminación: RGB personalizable",
            "Conexión: USB-C desmontable",
            "Material: Aluminio reforzado"
        ]
    },
    {
        id: 4,
        name: "Monitor Curvo Ultra HD",
        price: 450000, // $450.000 CLP
        description: "27 pulgadas, resolución 4K, 144Hz de tasa de refresco. Ideal para trabajo y entretenimiento inmersivo.",
        image: "assets/images/monitor.jpg",
        category: "Electrónica",
        specs: [
            "Tamaño: 27 pulgadas",
            "Resolución: 3840 x 2160 (4K UHD)",
            "Tasa de Refresco: 144 Hz",
            "Tiempo de Respuesta: 1 ms",
            "Curvatura: 1500R"
        ]
    }
];