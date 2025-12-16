// js/cart-manager.js

const STORAGE_KEY = 'ecommerce_cart';

/**
 * Obtiene el contenido actual del carro de compras desde Local Storage.
 * @returns {Array} Un arreglo con los productos actualmente en el carro.
 */
export function getCart() {
    const cartJson = localStorage.getItem(STORAGE_KEY);
    return cartJson ? JSON.parse(cartJson) : [];
}

/**
 * Guarda el arreglo actualizado del carro en Local Storage.
 * @param {Array} cart - El arreglo de productos a guardar.
 */
function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

/**
 * Emite un evento personalizado para que la interfaz sepa que debe actualizarse.
 */
function dispatchCartUpdateEvent() {
    window.dispatchEvent(new Event('cartUpdated'));
}

/**
 * Añade un producto al carro o incrementa su cantidad si ya existe.
 * @param {number} productId - El ID del producto a añadir.
 * @param {number} [quantity=1] - La cantidad a añadir (por defecto es 1).
 */
export function addToCart(productId, quantity = 1) {
    const cart = getCart(); 
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ id: productId, quantity: quantity });
    }

    saveCart(cart); 
    console.log(`Producto ID ${productId} añadido/actualizado.`, cart);
    dispatchCartUpdateEvent();
}

/**
 * Elimina completamente un producto del carro.
 * @param {number} productId - El ID del producto a eliminar.
 */
export function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== productId);
    
    saveCart(cart);
    console.log(`Producto ID ${productId} eliminado.`, cart);
    dispatchCartUpdateEvent();
}

/**
 * Actualiza la cantidad de un producto específico.
 * @param {number} productId - El ID del producto a actualizar.
 * @param {number} newQuantity - La nueva cantidad.
 */
export function updateItemQuantity(productId, newQuantity) {
    let cart = getCart();

    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }

    const itemIndex = cart.findIndex(item => item.id === productId);

    if (itemIndex > -1) {
        cart[itemIndex].quantity = newQuantity;
        saveCart(cart);
        console.log(`Cantidad actualizada para ID ${productId} a ${newQuantity}`);
        dispatchCartUpdateEvent();
    }
}