// js/product-detail.js

import { products } from './data.js';
import { formatCLP } from './utilities.js';
import { addToCart } from './cart-manager.js';

/**
 * Obtiene el ID del producto desde la URL.
 */
function getProductIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const productId = params.get('id'); 
    return parseInt(productId);
}

/**
 * Renderiza el detalle del producto y asigna el evento al botón de compra.
 */
function renderProductDetail() {
    const id = getProductIdFromUrl();
    const product = products.find(p => p.id === id);
    
    // Si el producto no se encuentra
    if (!product) {
        document.querySelector('.product-detail-container').innerHTML = '<h2>Error: Producto no encontrado.</h2>';
        return;
    }

    // --- 1. Actualizar la interfaz (Título, Imagen, Precio, Descripción) ---
    document.title = `${product.name} | Tienda E-commerce`;
    document.querySelector('.main-image').src = product.image;
    document.querySelector('.main-image').alt = product.name;
    document.querySelector('.detail-title').textContent = product.name;
    document.querySelector('.product-price-detail').textContent = formatCLP(product.price);
    document.querySelector('.product-description p').textContent = product.description;


    // --- 2. Renderizar las Especificaciones Técnicas (NUEVA LÓGICA) ---
    const specsListContainer = document.querySelector('.additional-info ul');
    if (specsListContainer && product.specs) {
        let specsHTML = '';
        
        // Iteramos sobre cada especificación en el arreglo 'specs'
        product.specs.forEach(spec => {
            // Creamos un <li> por cada especificación
            specsHTML += `<li>${spec}</li>`;
        });
        
        // Inyectamos el HTML generado en el contenedor <ul>
        specsListContainer.innerHTML = specsHTML;
    }


    // --- 3. Conectar el evento al botón de añadir al carro ---
    const btnAddToCart = document.querySelector('.btn-add-to-cart');
    const quantityInput = document.querySelector('#quantity'); 

    if (btnAddToCart) {
        btnAddToCart.addEventListener('click', () => {
            const quantity = parseInt(quantityInput.value) || 1; 
            
            addToCart(product.id, quantity); 
            alert(`Se añadieron ${quantity} unidad(es) de ${product.name} al carro.`);
        });
    }
}

// Ejecutar la función cuando la página esté lista
document.addEventListener('DOMContentLoaded', renderProductDetail);