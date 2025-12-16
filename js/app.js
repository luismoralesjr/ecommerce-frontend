// js/app.js

import { products } from './data.js';
import { formatCLP } from './utilities.js';
import { addToCart } from './cart-manager.js';

/**
 * Genera el HTML de una tarjeta de producto.
 */
function createProductCard(product) {
    return `
        <article class="product-card" data-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h2><a href="product-detail.html?id=${product.id}" class="product-title">${product.name}</a></h2>
                <p class="product-price">${formatCLP(product.price)}</p>
                <button class="btn-buy" data-product-id="${product.id}">Añadir al Carro</button>
            </div>
        </article>
    `;
}

/**
 * Asigna eventos a los botones de compra.
 */
function attachBuyButtonListeners() {
    const buyButtons = document.querySelectorAll('.btn-buy');
    
    buyButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productId = parseInt(event.currentTarget.dataset.productId);
            
            if (!isNaN(productId)) {
                addToCart(productId, 1);
                alert('¡Producto añadido al carro!'); 
            }
        });
    });
}

/**
 * Función principal para renderizar todos los productos.
 */
function renderProducts() {
    const productGrid = document.querySelector('.product-grid');

    if (productGrid) {
        const cardsHTML = products.map(createProductCard);
        productGrid.innerHTML = cardsHTML.join('');
        attachBuyButtonListeners(); 
    }
}

// Ejecutar la función cuando la página cargue
document.addEventListener('DOMContentLoaded', renderProducts);