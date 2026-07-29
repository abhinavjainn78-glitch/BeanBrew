if(localStorage.getItem("loggedIn") !== "true"){
    alert("Please login first.");
    window.location.href = "login.html";
}
// =============================
// Load Cart
// =============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const orderItems = document.getElementById("order-items");
const orderTotal = document.getElementById("order-total");

function loadOrder() {

    orderItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        orderItems.innerHTML = "<h3>Your Cart is Empty</h3>";
        orderTotal.innerText = "$0.00";
        return;

    }

    cart.forEach(item => {

        total += item.price * item.quantity;

        orderItems.innerHTML += `
            <div class="order-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;

    });

    orderTotal.innerText = "$" + total.toFixed(2);

}

loadOrder();
let discount = 0;

document.getElementById("apply-coupon").addEventListener("click", () => {

    const code = document.getElementById("coupon").value.trim().toUpperCase();

    if(code === "BEAN10"){

        discount = 10;

        alert("🎉 Coupon Applied! 10% OFF");

    }

    else{

        discount = 0;

        alert("Invalid Coupon Code");

    }

    updateTotal();

});


// =============================
// Payment Method
// =============================

const payment = document.getElementById("payment");
const paymentBox = document.getElementById("payment-box");

payment.addEventListener("change", function () {

    if (this.value === "phonepe") {

        paymentBox.innerHTML = `
            <h3>Scan PhonePe QR</h3>
            <img src="images/phonepe.png" alt="PhonePe QR">
        `;

    }

    else if (this.value === "gpay") {

        paymentBox.innerHTML = `
            <h3>Scan Google Pay QR</h3>
            <img src="images/gpay.png" alt="Google Pay QR">
        `;

    }

    else if (this.value === "paytm") {

        paymentBox.innerHTML = `
            <h3>Scan Paytm QR</h3>
            <img src="images/paytm.png" alt="Paytm QR">
        `;

    }

    else if (this.value === "card") {

        paymentBox.innerHTML = `
            <input type="text" placeholder="Card Number">
            <input type="text" placeholder="Card Holder Name">
            <input type="text" placeholder="Expiry (MM/YY)">
            <input type="password" placeholder="CVV">
        `;

    }

    else if (this.value === "cod") {

        paymentBox.innerHTML = `
            <h3>Cash on Delivery Available</h3>
        `;

    }

    else {

        paymentBox.innerHTML = "";

    }

});


// =============================
// Place Order
// =============================

document.getElementById("place-order").addEventListener("click", function () {

    if (cart.length === 0) {

        alert("Your cart is empty!");
        return;

    }

    if (payment.value === "") {

        alert("Please select a payment method.");
        return;

    }

    alert("🎉 Order Placed Successfully!\n\nThank you for choosing Bean Brew Coffee.");

    localStorage.removeItem("cart");

    window.location.href = "success.html";

});
function updateTotal(){

    let total = 0;

    cart.forEach(item=>{

        total += item.price * item.quantity;

    });

    if(discount>0){

        total = total - (total * discount / 100);

    }

    orderTotal.innerText = "$" + total.toFixed(2);

}