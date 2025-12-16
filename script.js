// Dữ liệu giả lập (thực tế sẽ lấy từ Database/API)
const products = [
    {
        id: 1,
        name: "Son Kem Lì BlackRouge",
        price: 150000,
        image: "https://via.placeholder.com/250x200?text=Son+Môi" // Thay bằng link ảnh thật
    },
    {
        id: 2,
        name: "Kem Dưỡng Ẩm Vitamin C",
        price: 320000,
        image: "https://via.placeholder.com/250x200?text=Kem+Dưỡng"
    },
    {
        id: 3,
        name: "Phấn Nước Cushion",
        price: 280000,
        image: "https://via.placeholder.com/250x200?text=Phấn+Nước"
    },
    {
        id: 4,
        name: "Mascara Dài Mi",
        price: 120000,
        image: "https://via.placeholder.com/250x200?text=Mascara"
    }
];

const productList = document.getElementById('product-list');
const cartCount = document.getElementById('cart-count');
let cart = 0;

// Hàm hiển thị sản phẩm
function renderProducts() {
    products.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        
        // Format giá tiền Việt Nam
        const formattedPrice = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price);

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">${formattedPrice}</p>
            <button onclick="addToCart('${product.name}')">Thêm vào giỏ</button>
        `;
        productList.appendChild(card);
    });
}

// Hàm thêm vào giỏ hàng
function addToCart(productName) {
    cart++;
    cartCount.innerText = cart;
    alert(`Đã thêm "${productName}" vào giỏ hàng!`);
}

// Chạy hàm khi tải trang
renderProducts();
