// Existing variables...
const cartBtn = document.getElementById("cart-btn");
const cart = document.getElementById("cart");
const closeCart = document.getElementById("close-cart");
const addCartBtns = document.querySelectorAll(".add-cart");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

let cartData = [];

// Open/Close Cart
cartBtn.addEventListener("click", () => cart.classList.add("active"));
closeCart.addEventListener("click", () => cart.classList.remove("active"));

// Add to Cart with animation
addCartBtns.forEach(btn => {
  btn.addEventListener("click", (e) => {
    const name = btn.getAttribute("data-name");
    const price = parseFloat(btn.getAttribute("data-price"));
    const product = e.target.closest(".product");
    const img = product.querySelector("img");

    const item = cartData.find(p => p.name === name);
    if (item) {
      item.qty += 1;
    } else {
      cartData.push({ name, price, qty: 1 });
    }

    updateCart();

    // Button feedback
    btn.textContent = "Added ✅";
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = "Add to Cart";
      btn.disabled = false;
    }, 1500);

    // Image fly to cart
    flyToCart(img, cartBtn);
  });
});

function updateCart() {
  cartItems.innerHTML = "";
  let total = 0, count = 0;

  cartData.forEach(item => {
    total += item.price * item.qty;
    count += item.qty;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.name} x${item.qty} - $${(item.price * item.qty).toFixed(2)}
      <button class="remove">X</button>
    `;

    li.querySelector(".remove").addEventListener("click", () => {
      cartData = cartData.filter(p => p.name !== item.name);
      updateCart();
    });

    cartItems.appendChild(li);
  });

  cartTotal.textContent = total.toFixed(2);
  cartCount.textContent = count;
}

// Fly to cart animation
function flyToCart(img, target) {
  const imgClone = img.cloneNode();
  imgClone.style.position = "absolute";
  imgClone.style.width = "80px";
  imgClone.style.zIndex = "9999";
  const rect = img.getBoundingClientRect();
  imgClone.style.top = rect.top + "px";
  imgClone.style.left = rect.left + "px";
  document.body.appendChild(imgClone);

  const targetRect = target.getBoundingClientRect();
  imgClone.animate([
    { top: rect.top + "px", left: rect.left + "px" },
    { top: targetRect.top + "px", left: targetRect.left + "px", opacity: 0 }
  ], {
    duration: 800,
    easing: "ease-in-out"
  }).onfinish = () => imgClone.remove();
}

// HAMBURGER MENU LOGIC
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links li a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Scroll reveal animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".hero, .shop, .about, .contact").forEach(section => {
  section.classList.add("hidden");
  observer.observe(section);
});