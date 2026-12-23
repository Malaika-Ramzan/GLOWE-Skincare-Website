
const products = [
  {
    id: 1,
    name: "Cloud Cleanser",
    category: "cleanse",
    label: "GENTLE CLEANSER",
    description: "A gentle daily cleansing concept designed to leave skin feeling fresh and comfortable.",
    price: 1850,
    type: "bottle",
    bg: "#e8dfd1",
    shade: "cream",
    badge: "DAILY ESSENTIAL",
    size: "150 ML",
    ingredients: "Glycerin, oat extract and a gentle cleansing base."
  },
  {
    id: 2,
    name: "Dew Drops Serum",
    category: "treat",
    label: "HYDRATING SERUM",
    description: "A lightweight serum concept inspired by hydration and a soft, dewy skin finish.",
    price: 2450,
    type: "dropper",
    bg: "#e8e3d8",
    shade: "cream",
    badge: "GLOWÉ FAVOURITE",
    size: "30 ML",
    ingredients: "Hyaluronic acid and glycerin."
  },
  {
    id: 3,
    name: "Velvet Moisture",
    category: "hydrate",
    label: "DAILY MOISTURISER",
    description: "A comforting moisturiser concept for a soft, nourished-feeling finish.",
    price: 2150,
    type: "jar",
    bg: "#e9d9d1",
    shade: "rose",
    badge: "EVERYDAY CARE",
    size: "50 G",
    ingredients: "Ceramides, glycerin and skin-conditioning emollients."
  },
  {
    id: 4,
    name: "Sun Veil",
    category: "protect",
    label: "DAILY SUNSCREEN",
    description: "A daily sunscreen concept designed to be the final step in a morning skincare routine.",
    price: 1950,
    type: "tube",
    bg: "#e9e1cb",
    shade: "gold",
    badge: "MORNING RITUAL",
    size: "50 ML",
    ingredients: "The final commercial UV filter formula and SPF rating would require laboratory testing and verification."
  },
  {
    id: 5,
    name: "Oat Silk Mask",
    category: "hydrate",
    label: "WASH-OFF MASK",
    description: "A soft, comforting mask concept inspired by the skin-conditioning properties of oatmeal.",
    price: 1750,
    type: "jar",
    bg: "#e3e3d7",
    shade: "sage",
    badge: "SUNDAY RESET",
    size: "75 G",
    ingredients: "Colloidal oatmeal and glycerin."
  },
  {
    id: 6,
    name: "Bright Theory",
    category: "treat",
    label: "BRIGHTENING SERUM",
    description: "A vitamin C-inspired serum concept for a bright-looking skincare ritual.",
    price: 2350,
    type: "dropper",
    bg: "#f0dfbd",
    shade: "gold",
    badge: "THE GLOW EDIT",
    size: "30 ML",
    ingredients: "Vitamin C derivative concept and antioxidant-supporting ingredients."
  }
];

const productGrid = document.getElementById("productGrid");
const productTotal = document.getElementById("productTotal");
const cartCount = document.getElementById("cartCount");
const wishCount = document.getElementById("wishCount");
const cartItems = document.getElementById("cartItems");
const wishlistItems = document.getElementById("wishlistItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const overlay = document.getElementById("overlay");
const cartDrawer = document.getElementById("cartDrawer");
const wishlistDrawer = document.getElementById("wishlistDrawer");
const productModal = document.getElementById("productModal");
const modalContent = document.getElementById("modalContent");
const toast = document.getElementById("toast");

let cart = [];
let wishlist = [];
let activeFilter = "all";
let searchTerm = "";
let toastTimer;

function money(amount) {
  return "Rs. " + amount.toLocaleString("en-PK");
}

function bottleArt(product, extraClass = "") {
  const type = product.type || "bottle";

  return `
    <div class="product-art ${type} ${extraClass}">
      <div class="art-cap"></div>
      <div class="art-neck"></div>
      <div class="art-body">
        <span class="art-brand">GLOWÉ</span>
        <span class="art-line"></span>
        <span class="art-name">${product.name.toUpperCase()}</span>
        <span class="art-small">${product.label} · ${product.size}</span>
      </div>
    </div>
  `;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2300);
}

function renderProducts() {
  const filtered = products.filter(product => {
    const matchesCategory =
      activeFilter === "all" || product.category === activeFilter;

    const searchText = (
      product.name + " " +
      product.label + " " +
      product.description
    ).toLowerCase();

    const matchesSearch = searchText.includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  productTotal.textContent = `${String(filtered.length).padStart(2, "0")} PRODUCTS`;

  if (filtered.length === 0) {
    productGrid.innerHTML = `
      <div class="empty-state">
        No products found.<br>
        Try another search.
      </div>
    `;
    return;
  }

  productGrid.innerHTML = filtered.map(product => {
    const saved = wishlist.includes(product.id);

    return `
      <article class="product-card">
        <div class="product-picture ${product.type}"
             style="--product-bg:${product.bg}"
             data-detail="${product.id}">
          <span class="product-badge">${product.badge}</span>

          <button class="wish-btn ${saved ? "saved" : ""}"
                  data-wish="${product.id}"
                  aria-label="Add ${product.name} to wishlist">
            ${saved ? "♥" : "♡"}
          </button>

          ${bottleArt(product)}
        </div>

        <div class="product-info">
          <span class="product-category">${product.label}</span>
          <h3>${product.name}</h3>
          <p>${product.description}</p>

          <div class="product-bottom">
            <span class="product-price">${money(product.price)}</span>
            <button class="add-btn" data-add="${product.id}">ADD TO BAG +</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function addToCart(id) {
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }

  updateCart();
  showToast("Added to your bag.");
}

function updateCart() {
  const totalQuantity = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const totalPrice = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);

  cartCount.textContent = totalQuantity;
  cartSubtotal.textContent = money(totalPrice);

  if (cart.length === 0) {
    cartItems.innerHTML = `<div class="empty-state">Your bag is waiting for something lovely.</div>`;
    return;
  }

  cartItems.innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);

    return `
      <div class="drawer-item">
        <div class="mini-product" style="background:${product.bg}">
          ${bottleArt(product)}
        </div>

        <div class="drawer-item-info">
          <h4>${product.name}</h4>
          <p>${money(product.price)}</p>

          <div class="quantity-controls">
            <button data-quantity="${product.id}" data-change="-1">−</button>
            <span>${item.quantity}</span>
            <button data-quantity="${product.id}" data-change="1">+</button>
          </div>
        </div>

        <button class="remove-item" data-remove="${product.id}">REMOVE</button>
      </div>
    `;
  }).join("");
}

function changeQuantity(id, change) {
  const item = cart.find(product => product.id === id);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  updateCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
  showToast("Item removed.");
}

function toggleWishlist(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(item => item !== id);
    showToast("Removed from wishlist.");
  } else {
    wishlist.push(id);
    showToast("Saved to your wishlist.");
  }

  renderProducts();
  updateWishlist();
}

function updateWishlist() {
  wishCount.textContent = wishlist.length;

  if (wishlist.length === 0) {
    wishlistItems.innerHTML = `<div class="empty-state">Your saved favourites will appear here.</div>`;
    return;
  }

  wishlistItems.innerHTML = wishlist.map(id => {
    const product = products.find(p => p.id === id);

    return `
      <div class="drawer-item">
        <div class="mini-product" style="background:${product.bg}">
          ${bottleArt(product)}
        </div>

        <div class="drawer-item-info">
          <h4>${product.name}</h4>
          <p>${money(product.price)}</p>
          <button class="add-btn" data-add="${product.id}">ADD TO BAG +</button>
        </div>

        <button class="remove-item" data-unwish="${product.id}">REMOVE</button>
      </div>
    `;
  }).join("");
}

function openDrawer(drawer) {
  closeAll();
  overlay.classList.add("show");
  drawer.classList.add("open");
  document.body.style.overflow = "hidden";
}

function openModal(id) {
  const product = products.find(item => item.id === id);
  if (!product) return;

  closeAll();
  modalContent.innerHTML = `
    <div class="modal-layout">
      <div class="modal-art" style="background:${product.bg}">
        ${bottleArt(product)}
      </div>

      <div class="modal-copy">
        <span class="eyebrow">${product.label}</span>
        <h2>${product.name}</h2>
        <div class="price">${money(product.price)}</div>
        <p>${product.description}</p>
        <p><strong>Concept ingredient notes</strong><br>${product.ingredients}</p>
        <p><strong>Size:</strong> ${product.size}</p>
        <p class="demo-note">GLOWÉ is a concept brand. These are illustrative product concepts, not verified commercial formulations.</p>
        <button class="btn btn-dark" data-add="${product.id}">ADD TO BAG +</button>
      </div>
    </div>
  `;

  overlay.classList.add("show");
  productModal.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeAll() {
  overlay.classList.remove("show");
  cartDrawer.classList.remove("open");
  wishlistDrawer.classList.remove("open");
  productModal.classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  activeFilter = button.dataset.filter;

  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.classList.toggle("active", btn === button);
  });

  renderProducts();
});

productGrid.addEventListener("click", event => {
  const wishButton = event.target.closest("[data-wish]");
  const addButton = event.target.closest("[data-add]");
  const detailArea = event.target.closest("[data-detail]");

  if (wishButton) {
    event.stopPropagation();
    toggleWishlist(Number(wishButton.dataset.wish));
    return;
  }

  if (addButton) {
    event.stopPropagation();
    addToCart(Number(addButton.dataset.add));
    return;
  }

  if (detailArea) {
    openModal(Number(detailArea.dataset.detail));
  }
});

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  if (addButton && !productGrid.contains(addButton)) {
    addToCart(Number(addButton.dataset.add));
  }

  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    removeFromCart(Number(removeButton.dataset.remove));
  }

  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) {
    changeQuantity(
      Number(quantityButton.dataset.quantity),
      Number(quantityButton.dataset.change)
    );
  }

  const unwishButton = event.target.closest("[data-unwish]");
  if (unwishButton) {
    toggleWishlist(Number(unwishButton.dataset.unwish));
  }

  if (event.target.closest("[data-close]")) {
    closeAll();
  }
});

document.getElementById("cartToggle").addEventListener("click", () => {
  openDrawer(cartDrawer);
});

document.getElementById("wishlistToggle").addEventListener("click", () => {
  openDrawer(wishlistDrawer);
});

overlay.addEventListener("click", closeAll);

document.getElementById("searchToggle").addEventListener("click", () => {
  document.getElementById("searchPanel").classList.toggle("open");
  document.getElementById("searchInput").focus();
});

document.getElementById("closeSearch").addEventListener("click", () => {
  document.getElementById("searchPanel").classList.remove("open");
  document.getElementById("searchInput").value = "";
  searchTerm = "";
  renderProducts();
});

document.getElementById("searchInput").addEventListener("input", event => {
  searchTerm = event.target.value;
  renderProducts();
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

document.querySelectorAll("#mainNav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("mainNav").classList.remove("open");
  });
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your bag is empty.");
    return;
  }

  showToast("Demo only — online checkout is not connected.");
});

document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();

  const email = document.getElementById("emailInput");
  const message = document.getElementById("newsletterMessage");

  if (!email.checkValidity()) {
    email.reportValidity();
    return;
  }

  message.textContent = "Thank you for joining the GLOWÉ list!";
  email.value = "";
});

let quizAnswer = "";

const quizContent = document.getElementById("quizContent");
const quizProgress = document.getElementById("quizProgress");

quizContent.addEventListener("click", event => {
  const option = event.target.closest("[data-answer]");
  if (!option) return;

  if (!quizAnswer) {
    quizAnswer = option.dataset.answer;
    quizProgress.style.width = "100%";

    quizContent.innerHTML = `
      <span class="quiz-step">QUESTION 02 / 02</span>
      <h3>What would you most like to focus on?</h3>
      <div class="quiz-options">
        <button class="quiz-option" data-goal="hydration">Hydration</button>
        <button class="quiz-option" data-goal="glow">A brighter look</button>
        <button class="quiz-option" data-goal="comfort">Skin comfort</button>
        <button class="quiz-option" data-goal="simple">A simple routine</button>
      </div>
    `;
    return;
  }

  const goal = event.target.closest("[data-goal]");
  if (!goal) return;

  const suggestions = {
    dry: "Cloud Cleanser and Velvet Moisture may be a useful starting point for exploring a gentle, hydration-focused routine.",
    oily: "Cloud Cleanser and a lightweight serum concept may be a useful starting point. Avoid over-cleansing.",
    combination: "A gentle cleanser and lightweight hydration can be a simple starting point. Adjust products to different areas of your face.",
    normal: "A simple routine with a gentle cleanser, moisturiser and daily sun protection is a good place to begin."
  };

  const goalText = {
    hydration: "Focus on comfortable hydration and moisturising.",
    glow: "Explore antioxidant-focused skincare and daily sun protection.",
    comfort: "Keep your routine gentle and focus on supporting your skin barrier.",
    simple: "Start with a few consistent essentials instead of too many products."
  };

  quizContent.innerHTML = `
    <div class="quiz-result">
      <span class="quiz-step">YOUR GLOWÉ STARTING POINT</span>
      <h3>A little care goes a long way.</h3>
      <p>${suggestions[quizAnswer]}</p>
      <p>${goalText[goal.dataset.goal]}</p>
      <p>These are general suggestions, not a diagnosis or personalised medical advice. Patch test new products and seek professional advice if you have persistent skin concerns.</p>
      <button id="restartQuiz">START AGAIN ↗</button>
    </div>
  `;
});

quizContent.addEventListener("click", event => {
  if (event.target.id !== "restartQuiz") return;

  quizAnswer = "";
  quizProgress.style.width = "50%";

  quizContent.innerHTML = `
    <span class="quiz-step">QUESTION 01 / 02</span>
    <h3>How does your skin usually feel?</h3>
    <div class="quiz-options">
      <button class="quiz-option" data-answer="dry">Dry or tight</button>
      <button class="quiz-option" data-answer="oily">Oily or shiny</button>
      <button class="quiz-option" data-answer="combination">A little of both</button>
      <button class="quiz-option" data-answer="normal">Mostly comfortable</button>
    </div>
  `;
});

renderProducts();
updateCart();
updateWishlist();
