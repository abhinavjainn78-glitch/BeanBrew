// =============================
// Mobile Navigation
// =============================

const menuBtn = document.querySelector("#menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("fa-times");
    navbar.classList.toggle("active");
});

// =============================
// Close Navbar on Scroll
// =============================

window.addEventListener("scroll", () => {
    menuBtn.classList.remove("fa-times");
    navbar.classList.remove("active");
});

// =============================
// Smooth Scroll
// =============================

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

        menuBtn.classList.remove("fa-times");
        navbar.classList.remove("active");
    });
});

// =============================
// Reveal Animation
// =============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add("show");
        }

    });

},{
    threshold:0.2
});

sections.forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
});

// =============================
// Active Navbar Link
// =============================

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if(pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    document.querySelectorAll(".navbar a").forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }

    });

});

// =============================
// Button Hover Animation
// =============================

document.querySelectorAll(".btn").forEach(btn => {

    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "scale(1.05)";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "scale(1)";
    });

});
// =============================
// Shopping Cart
// =============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");

document.querySelectorAll(".add-cart").forEach((button) => {

    button.addEventListener("click", (e) => {

        e.preventDefault();

        const box = button.parentElement;

        const name = box.querySelector("h3").innerText;
        const price = parseFloat(
            box.querySelector(".price").innerText.replace("$", "")
        );

        const item = cart.find(product => product.name === name);

        if(item){
            item.quantity++;
        }else{
            cart.push({
                name,
                price,
                quantity:1
            });
        }

        saveCart();
        displayCart();

    });

});

function displayCart(){

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach((item,index)=>{

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
        <div class="cart-item">
            <h3>${item.name}</h3>

            <p>$${item.price.toFixed(2)}</p>

            <button onclick="changeQty(${index},-1)">-</button>

            <span>${item.quantity}</span>

            <button onclick="changeQty(${index},1)">+</button>

            <button onclick="removeItem(${index})">Remove</button>
        </div>
        `;
    });

    cartTotal.innerText="$"+total.toFixed(2);

    cartCount.innerText=count;

}

function changeQty(index,value){

    cart[index].quantity+=value;

    if(cart[index].quantity<=0){
        cart.splice(index,1);
    }

    saveCart();
    displayCart();

}

function removeItem(index){

    cart.splice(index,1);

    saveCart();

    displayCart();

}

function saveCart(){

    localStorage.setItem("cart",JSON.stringify(cart));

}

displayCart();
   // =============================
// Cart Open / Close
// =============================

const cartBtn = document.getElementById("cart-btn");
const closeCart = document.getElementById("close-cart");
const cartBox = document.getElementById("cart");

cartBtn.addEventListener("click", function () {
    cartBox.classList.add("active");
});

closeCart.addEventListener("click", function () {
    cartBox.classList.remove("active");
});
