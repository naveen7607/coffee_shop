// ------------------------------
// Mobile Navbar Toggle
// ------------------------------
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// ------------------------------
// CART FUNCTIONALITY
// ------------------------------
let cart = []; // {name, price, qty}

const cartIcon = document.getElementById("cartIcon");
const cartPanel = document.getElementById("cartPanel");
const closeCartBtn = document.getElementById("closeCartBtn");

const cartItemsDiv = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutMsg = document.getElementById("checkoutMsg");

// Open cart panel
cartIcon.addEventListener("click", () => {
  cartPanel.classList.add("active");
});

// Close cart panel
closeCartBtn.addEventListener("click", () => {
  cartPanel.classList.remove("active");
});

// Add to cart button click
document.querySelectorAll(".add-cart").forEach((btn) => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = Number(btn.dataset.price);

    addToCart(name, price);
    cartPanel.classList.add("active"); // auto open cart
  });
});

// Add item
function addToCart(name, price) {
  const existing = cart.find((item) => item.name === name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  updateCartUI();
}

// Increase quantity
function increaseQty(name) {
  const item = cart.find((i) => i.name === name);
  if (item) item.qty += 1;
  updateCartUI();
}

// Decrease quantity
function decreaseQty(name) {
  const item = cart.find((i) => i.name === name);

  if (item) {
    item.qty -= 1;
    if (item.qty <= 0) {
      cart = cart.filter((x) => x.name !== name);
    }
  }

  updateCartUI();
}

// Remove item
function removeItem(name) {
  cart = cart.filter((item) => item.name !== name);
  updateCartUI();
}

// Update UI
function updateCartUI() {
  cartItemsDiv.innerHTML = "";

  let totalItems = 0;
  let totalPrice = 0;

  cart.forEach((item) => {
    totalItems += item.qty;
    totalPrice += item.qty * item.price;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <div class="cart-item-left">
        <strong>${item.name}</strong>
        <span>₹${item.price} × ${item.qty}</span>

        <div class="qty-controls">
          <button class="qty-btn minus">-</button>
          <span><b>${item.qty}</b></span>
          <button class="qty-btn plus">+</button>
        </div>
      </div>

      <button class="remove-btn">🗑</button>
    `;

    div.querySelector(".plus").addEventListener("click", () => increaseQty(item.name));
    div.querySelector(".minus").addEventListener("click", () => decreaseQty(item.name));
    div.querySelector(".remove-btn").addEventListener("click", () => removeItem(item.name));

    cartItemsDiv.appendChild(div);
  });

  cartCount.textContent = totalItems;
  cartTotal.textContent = totalPrice;

  // Checkout msg clear when cart changes
  checkoutMsg.textContent = "";

  // if cart empty show message
  if (cart.length === 0) {
    cartItemsDiv.innerHTML = `<p style="color:#555;">Your cart is empty ☕</p>`;
  }
}

// Clear cart
clearCartBtn.addEventListener("click", () => {
  cart = [];
  updateCartUI();
});

// Checkout demo
checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    checkoutMsg.style.color = "red";
    checkoutMsg.textContent = "⚠ Add items to cart first!";
    return;
  }

  checkoutMsg.style.color = "green";
  checkoutMsg.textContent = "✅ Order placed successfully! (Demo)";
  cart = [];
  updateCartUI();
});

// ------------------------------
// Contact Form Validation
// ------------------------------
const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formMsg.style.color = "red";
    formMsg.textContent = "⚠ Please fill all fields!";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    formMsg.style.color = "red";
    formMsg.textContent = "⚠ Enter a valid email!";
    return;
  }

  formMsg.style.color = "green";
  formMsg.textContent = "✅ Message sent successfully!";
  contactForm.reset();
});

// First time load
updateCartUI();
