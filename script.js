const products = [
    {
        name: "Glow Renewal Serum",
        price: "$20.99",
        reviews: "2550+ Reviews",
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=200&h=200&fit=crop"
    },
    {
        name: "Gommage Pure Scrub",
        price: "$35.99",
        reviews: "1350+ Reviews",
        image: "https://images.unsplash.com/photo-1606874576257-5400d9711ce1?w=300&h=300&fit=crop"
    },
    {
        name: "Ordinary Renewal serum",
        price: "$40.99",
        reviews: "1423+ Reviews",
        image: "https://images.unsplash.com/photo-1670615119585-3585bc6a0fc6?w=250&h=250&fit=crop"
    },
    {
        name: "Pure Botanica Essence",
        price: "$52.99",
        reviews: "1650+ Reviews",
        image: "https://images.unsplash.com/photo-1686831451322-8d8e234a51e1?w=250&h=250&fit=crop"
    },
    {
        name: "",
        price: "$70.99",
        reviews: "1420+ Reviews",
        image: "https://images.unsplash.com/photo-1708642448328-37631ca58d65?w=200&h=200&fit=crop"
    },
    {
        name: "GreenTea Purifying Mask",
        price: "$15.99",
        reviews: "2954+ Reviews",
        image: "https://images.unsplash.com/photo-1748390101138-79cdaf434020?w=200&h=200&fit=crop"
    },
]

function loadProducts() {
    const grid = document.getElementById('productsGrid');
    products.forEach(product=> {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-name">${product.name}</div>
            <div class="product-reviews">
            <span class="stars"> ★★★★☆</span>
            <span>${product.reviews}</span>
            </div>
            <div class="product-price">${product.price}</div>
            <button class="add-btn">Add to cart</button>
        `;
         grid.appendChild(card);

    });
}

document.addEventListener('DOMContentLoaded', loadProducts);