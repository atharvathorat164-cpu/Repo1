const products = [
    {
        id: 1,
        name: "Laptop",
        price: 50000,
        image: "https://via.placeholder.com/200"
    },
    {
        id: 2,
        name: "Smartphone",
        price: 20000,
        image: "https://via.placeholder.com/200"
    },
    {
        id: 3,
        name: "Headphones",
        price: 2000,
        image: "https://via.placeholder.com/200"
    }
];

let cartCount = 0;

const productList = document.getElementById("product-list");
const cartDisplay = document.getElementById("cart-count");

function loadProducts() {
    products.forEach(product => {
        const productDiv = document.createElement("div");
        productDiv.classList.add("product");

        productDiv.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart()">Add to Cart</button>
        `;

        productList.appendChild(productDiv);
    });
}

function addToCart() {
    cartCount++;
    cartDisplay.textContent = cartCount;
}

loadProducts();
