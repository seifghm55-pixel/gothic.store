
const phoneNumber = "213797128225";

const products = [
  {
    id: 1,
    name: "Lifting Straps",
    category: "Accessoires",
    price: 1800,
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=85",
    badge: "Best-seller"
  },
  {
    id: 2,
    name: "Gym Shaker Black",
    category: "Accessoires",
    price: 1200,
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=700&q=85",
    badge: "Nouveau"
  },
  {
    id: 3,
    name: "Training Gloves",
    category: "Accessoires",
    price: 1500,
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=700&q=85",
    badge: ""
  },
  {
    id: 4,
    name: "Resistance Bands",
    category: "Équipement",
    price: 2200,
    image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=700&q=85",
    badge: "Nouveau"
  },
  {
    id: 5,
    name: "Oversized Gym T-shirt",
    category: "Vêtements",
    price: 2900,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85",
    badge: "Nouveau"
  },
  {
    id: 6,
    name: "Training Shorts",
    category: "Vêtements",
    price: 2500,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=700&q=85",
    badge: ""
  },
  {
    id: 7,
    name: "Adjustable Dumbbells",
    category: "Équipement",
    price: 8500,
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=85",
    badge: "Best-seller"
  },
  {
    id: 8,
    name: "Whey Protein",
    category: "Nutrition",
    price: 12500,
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=700&q=85",
    badge: "Populaire"
  }
];

let cart = [];
let activeCategory = "Tous";

const productGrid = document.querySelector("#product-grid");
const cartToggle = document.querySelector("#cart-toggle");
const cartPanel = document.querySelector("#cart-panel");
const cartOverlay = document.querySelector("#cart-overlay");
const closeCart = document.querySelector("#close-cart");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartHeadingCount = document.querySelector("#cart-heading-count");
const cartTotal = document.querySelector("#cart-total");
const checkoutButton = document.querySelector("#checkout-button");
const checkoutModal = document.querySelector("#checkout-modal");
const closeCheckout = document.querySelector("#close-checkout");
const checkoutForm = document.querySelector("#checkout-form");
const checkoutTotal = document.querySelector("#checkout-total");
const searchInput = document.querySelector("#search-input");

function formatPrice(price) {
  return price.toLocaleString("fr-FR") + " DA";
}

// Display products

function displayProducts() {
  const searchValue = searchInput.value.toLowerCase().trim();

  const filteredProducts = products.filter(function(product) {
    const matchesCategory =
      activeCategory === "Tous" ||
      product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchValue);

    return matchesCategory && matchesSearch;
  });

  productGrid.innerHTML = "";

  if (filteredProducts.length === 0) {
    productGrid.innerHTML =
      '<p class="no-products">Aucun produit trouvé.</p>';
    return;
  }

  filteredProducts.forEach(function(product) {
    const card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        ${
          product.badge
            ? `<span class="product-badge">${product.badge}</span>`
            : ""
        }
      </div>

      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">${formatPrice(product.price)}</p>

        <button class="add-button" data-id="${product.id}">
          Ajouter au panier
        </button>
      </div>
    `;

    productGrid.appendChild(card);
  });
}

// Add product to cart

function addToCart(productId) {
  const existingItem = cart.find(function(item) {
    return item.id === productId;
  });

  if (existingItem) {
    existingItem.quantity++;
  } else {
    const product = products.find(function(item) {
      return item.id === productId;
    });

    if (!product) return;

    cart.push({
      ...product,
      quantity: 1
    });
  }

  updateCart();

  openCart();
}

// Update cart

function updateCart() {
  cartItems.innerHTML = "";

  let total = 0;
  let totalQuantity = 0;

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="empty-cart">Votre panier est vide.</p>';
  }

  cart.forEach(function(item) {
    total += item.price * item.quantity;
    totalQuantity += item.quantity;

    const cartItem = document.createElement("div");

    cartItem.className = "cart-item";

    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}">

      <div>
        <h4>${item.name}</h4>
        <p>${formatPrice(item.price)}</p>

        <div class="quantity-controls">
          <button data-action="minus" data-id="${item.id}">−</button>
          <span>${item.quantity}</span>
          <button data-action="plus" data-id="${item.id}">+</button>
        </div>
      </div>

      <button class="remove-item" data-action="remove" data-id="${item.id}">
        ✕
      </button>
    `;

    cartItems.appendChild(cartItem);
  });

  cartCount.textContent = totalQuantity;
  cartHeadingCount.textContent = "(" + totalQuantity + ")";
  cartTotal.textContent = formatPrice(total);
  checkoutTotal.textContent = formatPrice(total);
}

// Cart quantity controls

cartItems.addEventListener("click", function(event) {
  const button = event.target.closest("button");

  if (!button) return;

  const productId = Number(button.dataset.id);
  const action = button.dataset.action;

  const item = cart.find(function(product) {
    return product.id === productId;
  });

  if (!item) return;

  if (action === "plus") {
    item.quantity++;
  }

  if (action === "minus") {
    item.quantity--;

    if (item.quantity <= 0) {
      cart = cart.filter(function(product) {
        return product.id !== productId;
      });
    }
  }

  if (action === "remove") {
    cart = cart.filter(function(product) {
      return product.id !== productId;
    });
  }

  updateCart();
});

// Product buttons

productGrid.addEventListener("click", function(event) {
  const button = event.target.closest(".add-button");

  if (!button) return;

  const productId = Number(button.dataset.id);

  addToCart(productId);
});

// Open and close cart

function openCart() {
  cartPanel.classList.add("active");
  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCartPanel() {
  cartPanel.classList.remove("active");
  cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

cartToggle.addEventListener("click", openCart);
closeCart.addEventListener("click", closeCartPanel);
cartOverlay.addEventListener("click", closeCartPanel);

// Category filters

document.querySelectorAll(".filter-btn").forEach(function(button) {
  button.addEventListener("click", function() {
    document.querySelectorAll(".filter-btn").forEach(function(btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    activeCategory = button.dataset.filter;

    displayProducts();
  });
});

// Category cards

document.querySelectorAll(".category-card").forEach(function(button) {
  button.addEventListener("click", function() {
    activeCategory = button.dataset.category;

    document.querySelectorAll(".filter-btn").forEach(function(btn) {
      btn.classList.toggle(
        "active",
        btn.dataset.filter === activeCategory
      );
    });

    displayProducts();

    document.querySelector("#products").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Show all products

document.querySelector("#show-all").addEventListener("click", function(event) {
  event.preventDefault();

  activeCategory = "Tous";
  searchInput.value = "";

  document.querySelectorAll(".filter-btn").forEach(function(button) {
    button.classList.toggle(
      "active",
      button.dataset.filter === "Tous"
    );
  });

  displayProducts();
});

// Search

searchInput.addEventListener("input", displayProducts);

// Checkout

checkoutButton.addEventListener("click", function() {
  if (cart.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  closeCartPanel();

  checkoutModal.classList.add("active");
});

closeCheckout.addEventListener("click", function() {
  checkoutModal.classList.remove("active");
});

checkoutModal.addEventListener("click", function(event) {
  if (event.target === checkoutModal) {
    checkoutModal.classList.remove("active");
  }
});

// Send order to WhatsApp

checkoutForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (cart.length === 0) {
    alert("Votre panier est vide !");
    return;
  }

  const customerName =
    document.querySelector("#customer-name").value.trim();

  const customerPhone =
    document.querySelector("#customer-phone").value.trim();

  const customerWilaya =
    document.querySelector("#customer-wilaya").value;

  const customerAddress =
    document.querySelector("#customer-address").value.trim();

  let orderMessage = "🔥 *NOUVELLE COMMANDE - FORGE.*\n\n";

  orderMessage += "👤 *Informations client*\n";
  orderMessage += "Nom: " + customerName + "\n";
  orderMessage += "Téléphone: " + customerPhone + "\n";
  orderMessage += "Wilaya: " + customerWilaya + "\n";
  orderMessage += "Adresse: " + customerAddress + "\n\n";

  orderMessage += "🛒 *Produits commandés*\n";

  let total = 0;

  cart.forEach(function(item) {
    const subtotal = item.price * item.quantity;

    total += subtotal;

    orderMessage +=
      "• " + item.name +
      " x " + item.quantity +
      " = " + formatPrice(subtotal) + "\n";
  });

  orderMessage += "\n💰 *TOTAL: " + formatPrice(total) + "*";

  const whatsappURL =
    "https://wa.me/" +
    phoneNumber +
    "?text=" +
    encodeURIComponent(orderMessage);

  window.open(whatsappURL, "_blank");
});

// WhatsApp floating button

document.querySelector("#whatsapp-float").addEventListener("click", function() {
  window.open(
    "https://wa.me/" + phoneNumber,
    "_blank"
  );
});

// Mobile menu

const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector(".nav");

menuToggle.addEventListener("click", function() {
  nav.classList.toggle("active");
});

nav.querySelectorAll("a").forEach(function(link) {
  link.addEventListener("click", function() {
    nav.classList.remove("active");
  });
});

// Initial display

displayProducts();
updateCart();
