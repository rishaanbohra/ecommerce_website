const products = [
{
    id:1,
    name:"Headphones",
    price:1499,
    image:"images/product1.jpg"
},
{
    id:2,
    name:"Smart Watch",
    price:2999,
    image:"images/product2.jpg"
},
{
    id:3,
    name:"Shoes",
    price:1999,
    image:"images/product3.jpg"
},
{
    id:4,
    name:"Backpack",
    price:999,
    image:"images/product4.jpg"
}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const cartCount = document.getElementById("cart-count");

function displayProducts(){

productList.innerHTML = "";

products.forEach(product => {

productList.innerHTML += `
<div class="product-card">

<img src="${product.image}" alt="${product.name}">

<div class="product-info">

<h3>${product.name}</h3>

<p class="price">₹${product.price}</p>

<button onclick="addToCart(${product.id})">
Add to Cart
</button>

</div>

</div>
`;

});
}

function addToCart(id){

const product = products.find(p => p.id === id);

cart.push(product);

saveCart();

updateCart();
}

function updateCart(){

cartItems.innerHTML = "";

let total = 0;

cart.forEach((item,index)=>{

total += item.price;

cartItems.innerHTML += `
<div class="cart-item">

<span>
${item.name}
</span>

<span>
₹${item.price}
</span>

<button class="remove-btn"
onclick="removeItem(${index})">
X
</button>

</div>
`;

});

totalPrice.textContent = total;

cartCount.textContent = cart.length;
}

function removeItem(index){

cart.splice(index,1);

saveCart();

updateCart();
}

function saveCart(){

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

}

displayProducts();
updateCart();