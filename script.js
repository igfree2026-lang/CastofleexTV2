// Sample book data
const books = [
    { id: 1, title: "الراغب في الأفضل", author: "ابن تيمية", price: 35, icon: "📕" },
    { id: 2, title: "إحياء علوم الدين", author: "الغزالي", price: 65, icon: "📗" },
    { id: 3, title: "صحيح البخاري", author: "البخاري", price: 80, icon: "📘" },
    { id: 4, title: "فقه السنة", author: "سيد قطب", price: 45, icon: "📙" },
    { id: 5, title: "العبادات في الإسلام", author: "ابن قيم الجوزية", price: 40, icon: "📓" },
    { id: 6, title: "خواطر شاب", author: "عائض القرني", price: 30, icon: "📔" },
    { id: 7, title: "التزمت polymeric", author: "د. عبد الرحمن болезни", price: 55, icon: "📒" },
    { id: 8, title: "قصة التعامل الإداري", author: "أحمد محمد attribute", price: 28, icon: "📚" }
];

// Cart state
let cart = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadBooks();
    loadCart();
    updateCartUI();
});

// Load books
function loadBooks() {
    const grid = document.getElementById('books-grid');
    grid.innerHTML = books.map(book => `
        <div class="book-card">
            <div class="book-image">${book.icon}</div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author}</p>
                <p class="book-price">${book.price} ريال</p>
                <button class="btn-add-cart" onclick="addToCart(${book.id})">
                    أضف إلى السلة
                </button>
            </div>
        </div>
    `).join('');
}

// Add to cart
function addToCart(bookId) {
    const book = books.find(b => b.id === bookId);
    if (!book) return;

    const existingItem = cart.find(item => item.id === bookId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...book, quantity: 1 });
    }

    saveCart();
    updateCartUI();
    showNotification('تمت الإضافة إلى السلة!');
}

// Remove from cart
function removeFromCart(bookId) {
    cart = cart.filter(item => item.id !== bookId);
    saveCart();
    updateCartUI();
}

// Update quantity
function updateQuantity(bookId, change) {
    const item = cart.find(item => item.id === bookId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(bookId);
    } else {
        saveCart();
        updateCartUI();
    }
}

// Calculate total
function getTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Update cart UI
function updateCartUI() {
    // Update count
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = totalCount;

    // Update sidebar
    const cartItemsContainer = document.getElementById('cart-items');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart"><p>السلة فارغة</p></div>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.icon}</div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">${item.price} ريال</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">حذف</button>
                </div>
            </div>
        `).join('');
    }

    // Update total
    document.getElementById('cart-total-price').textContent = `${getTotal()} ريال`;
}

// Toggle cart sidebar
function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('overlay');

    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');

    document.body.style.overflow = sidebar.classList.contains('active') ? 'hidden' : '';
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('السلة فارغة!');
        return;
    }

    const total = getTotal();
    alert(`شكراً لك!\nالمجموع: ${total} ريال\nسيتم التواصل معك قريباً.`);

    // Clear cart
    cart = [];
    saveCart();
    updateCartUI();
    toggleCart();
}

// Scroll to books
function scrollToBooks() {
    document.getElementById('books').scrollIntoView({ behavior: 'smooth' });
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('bookstore-cart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCart() {
    const saved = localStorage.getItem('bookstore-cart');
    if (saved) {
        cart = JSON.parse(saved);
    }
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: #27ae60;
        color: white;
        padding: 15px 30px;
        border-radius: 30px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 3000;
        animation: slideUp 0.3s ease;
        font-family: 'Tajawal', sans-serif;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from { transform: translateX(-50%) translateY(100px); opacity: 0; }
        to { transform: translateX(-50%) translateY(0); opacity: 1; }
    }
    @keyframes slideDown {
        from { transform: translateX(-50%) translateY(0); opacity: 1; }
        to { transform: translateX(-50%) translateY(100px); opacity: 0; }
    }
`;
document.head.appendChild(style);
