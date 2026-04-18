function showCategory(category, button){

    // hide all categories
    const categories = document.querySelectorAll(".category");
    categories.forEach(function(cat){
        cat.classList.add("hidden");
    });

    // show selected category
    const selected = document.querySelector("." + category);
    selected.classList.remove("hidden");

    // remove active class from all tabs
    const tabs = document.querySelectorAll(".tab");
    tabs.forEach(function(tab){
        tab.classList.remove("active");
    });

    // add active class to clicked tab
    button.classList.add("active");
}

// ORDER BUTTON FUNCTION
document.addEventListener("DOMContentLoaded", function(){

    const orderButtons = document.querySelectorAll(".order-btn");

    orderButtons.forEach(function(button){

        button.addEventListener("click", function(){

            // get the food name
            const foodName = this.parentElement.querySelector("h2").innerText;

            // popup message
            showPopup(foodName + " has been added to your cart!");

        });

    });

});

function showPopup(message){

    let popup = document.createElement("div");

    popup.style.position = "fixed";
    popup.style.bottom = "20px";
    popup.style.left = "50%";
    popup.style.transform = "translateX(-50%)";
    popup.style.background = "#333";
    popup.style.color = "white";
    popup.style.padding = "12px 20px";
    popup.style.borderRadius = "8px";
    popup.style.fontSize = "16px";
    popup.style.zIndex = "1000";

    popup.innerText = message;

    document.body.appendChild(popup);

    setTimeout(function(){
        popup.remove();
    }, 2000);
}


// ================= ABOUT US =================

document.addEventListener("DOMContentLoaded", function(){

    const btn = document.getElementById("readMoreBtn");
    const moreText = document.getElementById("moreText");

    moreText.style.display = "none";

    btn.addEventListener("click", function(){

        if(moreText.style.display === "none"){
            moreText.style.display = "block";
            btn.innerHTML = "Read Less ↑";
        } else {
            moreText.style.display = "none";
            btn.innerHTML = "Read More ↓";
        }

    });

});
// CREATE CART ICON
const cartIcon = document.createElement("div");
cartIcon.id = "cart-icon";
cartIcon.innerHTML = "🛒 <span id='cart-count'>0</span>";

cartIcon.style.position = "fixed";
cartIcon.style.top = "20px";
cartIcon.style.right = "20px";
cartIcon.style.background = "#ffffff";
cartIcon.style.padding = "10px 15px";
cartIcon.style.borderRadius = "10px";
cartIcon.style.cursor = "pointer";
cartIcon.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
cartIcon.style.zIndex = "9999"; // ensures it is clickable

document.body.appendChild(cartIcon);


// CREATE CART POPUP
const cartPopup = document.createElement("div");
cartPopup.id = "cart-popup";

cartPopup.style.position = "fixed";
cartPopup.style.top = "70px";
cartPopup.style.right = "20px";
cartPopup.style.width = "300px";
cartPopup.style.background = "white";
cartPopup.style.padding = "15px";
cartPopup.style.borderRadius = "10px";
cartPopup.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";
cartPopup.style.display = "none";
cartPopup.style.zIndex = "9999";

cartPopup.innerHTML = `
<h3>Your Cart</h3>
<ul id="cart-items"></ul>
<hr>
<b>Total: ₱ <span id="cart-total">0</span></b>
<br><br>
<button onclick="checkout()">Checkout 🧾</button>
`;

document.body.appendChild(cartPopup);


// MAKE CART CLICKABLE
cartIcon.onclick = function(){

    if(cartPopup.style.display === "none"){
        cartPopup.style.display = "block";
    }else{
        cartPopup.style.display = "none";
    }

};

// ================= RECEIPT SYSTEM =================

function checkout(){

    const receiptModal = document.getElementById("receiptModal");
    const receiptContent = document.getElementById("receiptContent");

    let now = new Date();
    let date = now.toLocaleDateString();
    let time = now.toLocaleTimeString();

    let total = 0;

    let html = `
    <div class="receipt">
        <h2>Garden of Spice</h2>
        <small>Bicolano Cuisine</small><br>
        <small>${date} ${time}</small>

        <div class="line"></div>
    `;

    for(let item in cart){

        let price = cart[item].price;
        let qty = cart[item].qty;
        let subtotal = price * qty;

        total += subtotal;

        html += `
        <div class="receipt-item">
            <span>${item} x${qty}</span>
            <span>₱${subtotal}</span>
        </div>
        `;
    }

    html += `
        <div class="line"></div>

        <div class="receipt-item receipt-total">
            <span>TOTAL</span>
            <span>₱${total}</span>
        </div>

        <div class="line"></div>

        <div class="receipt-footer">
            Thank you for dining!<br>
            Please come again 🌿
        </div>

        <button onclick="printReceipt()" class="print-btn">🖨️ Print</button>
    </div>
    `;

    receiptContent.innerHTML = html;

    receiptModal.classList.remove("hidden");

    // CLEAR CART AFTER CHECKOUT
    cart = {};
    updateCart();
}

function closeReceipt(){
    document.getElementById("receiptModal").classList.add("hidden");
}

function printReceipt(){
    window.print();
}

/* ================= CART SYSTEM ================= */

let cart = {}

function addToCart(name, price){

    if(cart[name]){
        cart[name].qty++
    }else{
        cart[name] = {price: price, qty: 1}
    }

    showPopup(name + " added to cart!")

    updateCart()
}

function increaseQty(name){
    cart[name].qty++
    updateCart()
}

function decreaseQty(name){

    cart[name].qty--

    if(cart[name].qty <= 0){
        delete cart[name]
    }

    updateCart()
}

function updateCart(){

    const cartItems = document.getElementById("cart-items")
    const cartTotal = document.getElementById("cart-total")
    const cartCount = document.getElementById("cart-count")

    cartItems.innerHTML = ""

    let total = 0
    let count = 0

    for(let item in cart){

        let price = cart[item].price
        let qty = cart[item].qty
        let subtotal = price * qty

        total += subtotal
        count += qty

        cartItems.innerHTML += `
        <li class="cart-item">

            <div>
                <b>${item}</b><br>
                ₱${price}
            </div>

            <div>
                <button onclick="decreaseQty('${item}')">−</button>
                ${qty}
                <button onclick="increaseQty('${item}')">+</button>
            </div>

        </li>
        `
    }

    cartTotal.innerText = total
    cartCount.innerText = count
}


/* ================= FEEDBACK FORM ================= */

document.addEventListener("DOMContentLoaded", function(){

  const feedbackForm = document.querySelector(".feedback-form");
  const feedbackPopup = document.getElementById("feedbackPopup");
  const closeFeedbackPopup = document.getElementById("closeFeedbackPopup");

  feedbackForm.addEventListener("submit", function(e){
    e.preventDefault();

    feedbackPopup.classList.remove("hidden");
    feedbackForm.reset();
  });

  closeFeedbackPopup.addEventListener("click", function(){
    feedbackPopup.classList.add("hidden");
  });

});

/* ================= RESERVE TABLE ================= */

document.addEventListener("DOMContentLoaded", function(){

const reserveBtn = document.getElementById("reserveBtn");
const reserveModal = document.getElementById("reserveModal");
const closeReserve = document.getElementById("closeReserve");

reserveBtn.addEventListener("click", function(){

    reserveModal.classList.remove("hidden");

});

closeReserve.addEventListener("click", function(){

    reserveModal.classList.add("hidden");

});

window.addEventListener("click", function(e){

    if(e.target === reserveModal){
        reserveModal.classList.add("hidden");
    }

});

});

/* ================= CONTACT POPUP ================= */

document.addEventListener("DOMContentLoaded", function(){

const contactForm = document.getElementById("contactForm");
const contactPopup = document.getElementById("contactPopup");
const closeContactPopup = document.getElementById("closeContactPopup");

contactForm.addEventListener("submit", function(e){

e.preventDefault();

contactPopup.classList.remove("hidden");

contactForm.reset();

});

closeContactPopup.addEventListener("click", function(){

contactPopup.classList.add("hidden");

});

});

// ================= POS SYSTEM (FIXED CLEAN VERSION) =================

let orders = [];
let orderId = 1;

// MAIN CHECKOUT
function checkout() {

    if (Object.keys(cart).length === 0) {
        alert("Cart is empty!");
        return;
    }

    let total = 0;
    let items = [];

    for (let item in cart) {

        let price = cart[item].price;
        let qty = cart[item].qty;
        let subtotal = price * qty;

        total += subtotal;

        items.push({
            name: item,
            qty: qty,
            price: price,
            subtotal: subtotal
        });
    }

    let order = {
        id: orderId++,
        items: items,
        total: total,
        date: new Date().toLocaleString()
    };

    orders.push(order);

    // SAVE TO ADMIN DASHBOARD
    let sales = JSON.parse(localStorage.getItem("sales")) || [];
    sales.push(order);
    localStorage.setItem("sales", JSON.stringify(sales));

    // SHOW RECEIPT
    showReceipt(order);

    // CLEAR CART
    cart = {};
    updateCart();
}
// ================= RECEIPT =================

function showReceipt(order) {

    const receiptModal = document.getElementById("receiptModal");
    const receiptContent = document.getElementById("receiptContent");

    let html = `
    <div class="receipt">

        <h2>Garden of Spice</h2>
        <small>Bicolano Cuisine</small><br>

        <small>Order #${order.id}</small><br>
        <small>${order.date}</small>

        <div class="line"></div>
    `;

    order.items.forEach(item => {
        html += `
        <div class="receipt-item">
            <span>${item.name} x${item.qty}</span>
            <span>₱${item.subtotal}</span>
        </div>
        `;
    });

    html += `
        <div class="line"></div>

        <div class="receipt-item receipt-total">
            <strong>TOTAL</strong>
            <strong>₱${order.total}</strong>
        </div>

        <div class="line"></div>

        <div class="receipt-footer">
            Thank you for ordering! 🌿
        </div>

        <button onclick="printReceipt()" class="print-btn">🖨️ Print</button>
        
        <button onclick="closeReceipt()" class="print-btn">Close</button>

    </div>
    `;

    receiptContent.innerHTML = html;
    receiptModal.classList.remove("hidden");
}