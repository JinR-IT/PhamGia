// assets/js/cart.js

// Lấy giỏ hàng từ localStorage
function getCart() {
    const cart = localStorage.getItem('phamgia_cart');
    return cart ? JSON.parse(cart) : [];
}

// Lưu giỏ hàng vào localStorage
function saveCart(cart) {
    localStorage.setItem('phamgia_cart', JSON.stringify(cart));
    updateCartBadge();
}

// Thêm sản phẩm vào giỏ hàng
function addToCart(product) {
    const cart = getCart();
    
    // Kiểm tra xem sản phẩm đã có trong giỏ chưa
    const existingItemIndex = cart.findIndex(item => item.id === product.id && item.capacity === product.capacity);
    
    if (existingItemIndex > -1) {
        // Tăng số lượng nếu đã có
        cart[existingItemIndex].quantity += product.quantity;
    } else {
        // Thêm mới
        cart.push(product);
    }
    
    saveCart(cart);
    
    // Hiển thị thông báo (Toast)
    showToast(`Đã thêm ${product.name} vào giỏ hàng!`);
}

// Xóa 1 sản phẩm khỏi giỏ hàng
function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
}

// Xóa toàn bộ giỏ hàng
function clearCart() {
    localStorage.removeItem('phamgia_cart');
    updateCartBadge();
}

// Cập nhật số lượng sản phẩm trên icon giỏ hàng
function updateCartBadge() {
    const cart = getCart();
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    const badge = document.getElementById('cart-badge');
    if (badge) {
        if (totalItems > 0) {
            badge.textContent = totalItems;
            badge.classList.remove('hidden');
        } else {
            badge.classList.add('hidden');
        }
    }
}

// Hàm hiển thị thông báo góc màn hình
function showToast(message) {
    // Xóa toast cũ nếu có
    const oldToast = document.getElementById('cart-toast');
    if (oldToast) oldToast.remove();

    const toast = document.createElement('div');
    toast.id = 'cart-toast';
    toast.className = 'fixed bottom-4 right-4 bg-primary text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 translate-y-0 opacity-100 flex items-center gap-2';
    toast.innerHTML = `<span class="material-symbols-outlined">check_circle</span> ${message}`;
    
    document.body.appendChild(toast);

    // Tự động ẩn sau 3 giây
    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Khởi tạo badge khi load trang
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
});
