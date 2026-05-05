function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

  let cartCount = document.getElementById("cart-count");
  if (cartCount) {
    cartCount.textContent = totalItems;
  }
}

function addToCart(button) {
  let card = button.closest(".product-card");

  let product = {
    name: card.querySelector("h3").textContent,
    price: card.querySelector("span").textContent,
    image: card.querySelector("img").getAttribute("src"),
    quantity: 1
  };

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let existingProduct = cart.find(item => item.name === product.name);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push(product);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  showMessage("تمت الإضافة إلى السلة");
}

function showMessage(message) {
  let oldMessage = document.querySelector(".cart-message");
  if (oldMessage) oldMessage.remove();

  let msg = document.createElement("div");
  msg.className = "cart-message";
  msg.textContent = message;
  document.body.appendChild(msg);

  setTimeout(() => msg.remove(), 2000);
}

function toggleMenu() {
  document.getElementById("sideMenu").classList.toggle("active");
}

function toggleSettings() {
  document.getElementById("settingsMenu").classList.toggle("active");
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");

  let theme = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", theme);
}

function setFont(size) {
  document.body.classList.remove("small", "normal", "large");
  document.body.classList.add(size);

  localStorage.setItem("fontSize", size);
}

function changeLanguage(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-ar][data-en]").forEach(function(element) {
    element.textContent = element.getAttribute("data-" + lang);
  });

  localStorage.setItem("language", lang);

  let select = document.querySelector(".settings-menu select");
  if (select) {
    select.value = lang;
  }

  if (typeof displayCart === "function") {
    displayCart();
  }
}

function applySavedSettings() {
  let savedTheme = localStorage.getItem("theme");
  let savedFont = localStorage.getItem("fontSize");
  let savedLang = localStorage.getItem("language") || "ar";

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }

  document.body.classList.remove("small", "normal", "large");
  if (savedFont) {
    document.body.classList.add(savedFont);
  }

  changeLanguage(savedLang);
}

document.addEventListener("DOMContentLoaded", function() {
  applySavedSettings();
  updateCartCount();
});