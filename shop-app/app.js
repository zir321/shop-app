// Daten
const products = [
    { id: 1, name: "Smart Lampe", price: 29.99, image: "💡" },
    { id: 2, name: "Notizbuch", price: 14.50, image: "📔" },
    { id: 3, name: "Espresso", price: 9.90, image: "☕" },
    { id: 4, name: "Kopfhörer", price: 199.00, image: "🎧" },
    { id: 5, name: "Sneaker", price: 89.95, image: "👟" },
    { id: 6, name: "Pflanze", price: 12.00, image: "🪴" }
];

let cart = [];

// App Starten
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});

function renderProducts() {
    const list = document.getElementById('product-list');
    list.innerHTML = products.map(product => `
        <div class="card">
            <span class="icon">${product.image}</span>
            <h3>${product.name}</h3>
            <div class="price">${formatPrice(product.price)}</div>
            <button onclick="addToCart(${product.id})">Hinzufügen</button>
        </div>
    `).join('');
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCartUI();
    
    // Kleines Feedback (Vibration auf Handy)
    if (navigator.vibrate) navigator.vibrate(50); 
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
}

function formatPrice(price) {
    return price.toFixed(2).replace('.', ',') + ' €';
}

function toggleCart() {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    alert(`Warenkorb (${cart.length} Artikel):\nGesamt: ${formatPrice(total)}`);
}