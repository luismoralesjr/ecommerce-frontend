// js/cart.js

import { products } from './data.js';
import { getCart, removeFromCart, updateItemQuantity } from './cart-manager.js';
import { formatCLP } from './utilities.js';

const cartListContainer = document.getElementById('cart-list');
const summarySubtotalElement = document.getElementById('summary-subtotal');
const summaryTotalElement = document.getElementById('summary-total');
const emptyCartMessage = document.getElementById('empty-cart-message');

function getProductDetails(id) {
    return products.find(p => p.id === id);
}

function createCartItemRow(cartItem, product) {
    const subtotal = product.price * cartItem.quantity;

    return `
        <tr data-product-id="${product.id}">
            <td class="product-cell">
                <img src="${product.image}" alt="${product.name}">
                <div>${product.name}</div>
            </td>
            <td>${formatCLP(product.price)}</td>
            <td>
                <input 
                    type="number" 
                    class="quantity-input" 
                    value="${cartItem.quantity}" 
                    min="1" 
                    data-id="${product.id}"
                >
            </td>
            <td>${formatCLP(subtotal)}</td>
            <td>
                <button class="btn-remove" data-id="${product.id}">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </td>
        </tr>
    `;
}

/**
 * Renderiza la lista de productos y calcula los totales.
 */
function renderCart() {
    const cart = getCart();
    
    if (cart.length === 0) {
        cartListContainer.innerHTML = '';
        emptyCartMessage.style.display = 'block';
        summarySubtotalElement.textContent = formatCLP(0);
        summaryTotalElement.textContent = formatCLP(0);
        return;
    }
    
    emptyCartMessage.style.display = 'none';

    let totalSubtotal = 0;
    let rowsHTML = '';

    cart.forEach(item => {
        const product = getProductDetails(item.id);
        
        if (product) {
            const itemSubtotal = product.price * item.quantity;
            totalSubtotal += itemSubtotal;
            rowsHTML += createCartItemRow(item, product);
        }
    });

    cartListContainer.innerHTML = rowsHTML;

    // Calculamos el total (Envío gratis)
    const shippingCost = 0; 
    const totalFinal = totalSubtotal + shippingCost;
    
    summarySubtotalElement.textContent = formatCLP(totalSubtotal);
    summaryTotalElement.textContent = formatCLP(totalFinal);
}

/**
 * Maneja todas las interacciones de la tabla del carro (Eliminar y Cantidad)
 * mediante Delegación de Eventos.
 */
function handleCartActions(event) {
    const target = event.target; 
    let productId;
    
    // --- 1. Manejo del botón ELIMINAR (.btn-remove) ---
    const removeButton = target.closest('.btn-remove');
    if (removeButton) {
        productId = parseInt(removeButton.dataset.id);
        if (confirm('¿Estás seguro de que quieres eliminar este producto del carro?')) {
            removeFromCart(productId);
        }
        return; 
    }

    // --- 2. Manejo del cambio de CANTIDAD (.quantity-input) ---
    const quantityInput = target.closest('.quantity-input');
    if (quantityInput && event.type === 'change') {
        productId = parseInt(quantityInput.dataset.id);
        const newQuantity = parseInt(quantityInput.value);

        if (!isNaN(productId) && newQuantity >= 1) {
            updateItemQuantity(productId, newQuantity);
        } else if (newQuantity <= 0) {
            updateItemQuantity(productId, 0); 
        }
    }
}


/**
 * Inicializa la página del carro
 */
function initCartPage() {
    renderCart();

    // Asignar listeners de delegación al contenedor de la tabla
    cartListContainer.addEventListener('click', handleCartActions);
    cartListContainer.addEventListener('change', handleCartActions);

    // Escuchar el evento 'cartUpdated'
    window.addEventListener('cartUpdated', () => {
        renderCart(); 
    });
}

// Inicializar la página al cargar
document.addEventListener('DOMContentLoaded', initCartPage);