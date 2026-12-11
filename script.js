let cart = [];
const menu = [
    {
        name: "Classic Nasi Lemak",
        price: "RM 6.00",
        description: "Coconut rice, sambal, egg, peanuts and anchovies.",
        image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?w=500"
    },
    {
        name: "Nasi Lemak Ayam Goreng",
        price: "RM 12.00",
        description: "Fragrant coconut rice with crispy fried chicken.",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500"
    },
    {
        name: "Nasi Lemak Special",
        price: "RM 15.00",
        description: "Our special nasi lemak with extra delicious toppings.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=500"
    }
];

const menuContainer = document.getElementById("menu-items");

menu.forEach(function(food) {
    menuContainer.innerHTML += `
        <div class="food-card">
            <img src="${food.image}" alt="${food.name}">
            <h3>${food.name}</h3>
            <p>${food.description}</p>
            <h4>${food.price}</h4>

<button onclick="addToCart('${food.name}', ${parseFloat(food.price.replace('RM ', ''))})">
    Add to Cart 🛒
</button>
        </div>
    `;
});

function showMessage() {
    alert("Thank you for choosing Nasi Lemak and Co.!");
}
function orderFood(foodName) {
    const phone = "601168289385";

    const message = `Hi! I want to order ${foodName}.`;

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
}function addToCart(name, price) {
    cart.push({
        name: name,
        price: price
    });

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item, index) {
        total += item.price;

        cartItems.innerHTML += `
            <p>
                ${item.name} - RM ${item.price.toFixed(2)}
                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </p>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty.";
    }

    cartTotal.textContent = total.toFixed(2);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for your order! Total: RM " +
        document.getElementById("cart-total").textContent);
}