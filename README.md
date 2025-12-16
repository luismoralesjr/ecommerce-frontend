
# 🛍️ Techie-Techie-TI E-commerce Frontend (Portafolio al M2)

## 📌 Estado del Proyecto

| Característica | Estado |
| :--- | :--- |
| Funcionalidad Principal (Catálogo y Carrito) | ✅ Completo |
| Tecnologías Base | HTML5, CSS3 (Vanilla), JavaScript (ES6) |
| Responsividad | 📱 Adaptable a móvil y escritorio |
| Persistencia de Datos | Usando Local Storage (Cliente) |

---

## 💡 Concepto General

Este repositorio contiene la implementación completa de la interfaz de usuario (*Frontend*) de una tienda de e-commerce de electrónica (NexusTech). El objetivo es demostrar habilidades sólidas en la **manipulación del DOM**, la **gestión de estado de cliente** (Carrito de Compras), el **diseño modular** y la **creación de una interfaz totalmente dinámica** sin necesidad de frameworks complejos.

### 🎯 Características Implementadas

* **Catálogo Dinámico:** Los productos se cargan desde el módulo `js/data.js` (simulando una API) y se renderizan dinámicamente en `index.html`.
* **Página de Detalle:** El detalle de cada producto (`product-detail.html`) se carga leyendo el ID del producto desde la URL y mostrando sus especificaciones asociadas.
* **Carrito de Compras Persistente:** Uso de `localStorage` para guardar, actualizar y eliminar productos del carrito, manteniendo la sesión del usuario.
* **Gestión de Carrito Modular:** Lógica separada en `js/cart-manager.js` y `js/cart.js` para asegurar la cohesión y reusabilidad del código.
* **Diseño Profesional:** Implementación de diseño *responsive* con tipografía moderna (Montserrat) y formato de precios en **Pesos Chilenos (CLP)**.

---

## 🛠️ Tecnologías Empleadas

| Área | Tecnología | Propósito |
| :--- | :--- | :--- |
| **Estructura** | HTML5 | Maquetación semántica de las páginas. |
| **Estilos** | CSS3 (Vanilla) | Estilos generales y media queries para responsividad. |
| **Interactividad** | JavaScript (ES6) | Lógica de negocio (manejo de datos, DOM, eventos). |
| **Gestión de Datos** | Local Storage | Persistencia del Carrito de Compras. |
| **Íconos** | Font Awesome | Iconografía del carrito y redes sociales. |

---

## 📂 Estructura del Proyecto

El proyecto sigue una estructura modular para separar la presentación (HTML), el diseño (CSS), los datos y la lógica (JS).
