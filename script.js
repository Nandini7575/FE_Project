// script.js

// 1. Data Definitions (15 Plants across 5 Categories)
const categories = [
  { id: 'all', name: 'All Plants', icon: '🌿' },
  { id: 'indoor', name: 'Indoor', icon: '🪴' },
  { id: 'outdoor', name: 'Outdoor', icon: '🌳' },
  { id: 'flowering', name: 'Flowering', icon: '🌸' },
  { id: 'medicinal', name: 'Medicinal', icon: '⚕️' },
  { id: 'fruits', name: 'Fruits', icon: '🍋' }
];

const products = [
  // Medicinal
  { id: 1, name: "Holy Basil (Tulsi)", price: 150, category: "medicinal", img: "assets/Tulsi.jpg", origin: "India", uses: "Immunity booster, tea", location: "Outdoor", sunlight: "Medium to High" },
  { id: 2, name: "Aloe Vera", price: 200, category: "medicinal", img: "assets/Aloe_Vera.jpg", origin: "Arabian Peninsula", uses: "Skin burns, digestion", location: "Indoor/Outdoor", sunlight: "High" },
  { id: 3, name: "Neem Sapling", price: 250, category: "medicinal", img: "assets/Neem_Sapling.jpg", origin: "Indian Subcontinent", uses: "Antibacterial, agricultural pest control", location: "Outdoor", sunlight: "High" },

  // Fruits
  { id: 4, name: "Miniature Lemon Tree", price: 1200, category: "fruits", img: "assets/Lemonn.jpg", origin: "Asia", uses: "Edible citrus fruits indoors", location: "Indoor/Outdoor", sunlight: "High" },
  { id: 5, name: "Mango Grafted Plant", price: 1500, category: "fruits", img: "assets/Mango.jpg", origin: "South Asia", uses: "Sweet tropical fruits", location: "Outdoor", sunlight: "High" },
  { id: 6, name: "Guava Plant", price: 900, category: "fruits", img: "assets/Guavaa.jpg", origin: "Central America", uses: "Rich in Vitamin C, jams", location: "Outdoor", sunlight: "High" },

  // Flowering
  { id: 7, name: "Rose Bush", price: 400, category: "flowering", img: "assets/Rose_Bush.jpg", origin: "Asia", uses: "Ornamental, perfumery, romantic decor", location: "Outdoor", sunlight: "High" },
  { id: 8, name: "Hibiscus Rosa", price: 350, category: "flowering", img: "assets/Hibiscus_Rosa.jpg", origin: "Hawaii", uses: "Beautiful large blooms, hair care", location: "Outdoor", sunlight: "High" },
  { id: 9, name: "Orchid Phalaenopsis", price: 950, category: "flowering", img: "assets/Orchid_Phalaenopsis.jpg", origin: "Southeast Asia", uses: "Premium gifting, exotic decor", location: "Indoor", sunlight: "Medium" },

  // Indoor
  { id: 10, name: "Monstera Deliciosa", price: 450, category: "indoor", img: "assets/Monstera_Deliciosa.jpg", origin: "Central America", uses: "Trendy decor, air purification", location: "Indoor", sunlight: "Medium" },
  { id: 11, name: "Snake Plant", price: 300, category: "indoor", img: "assets/Snake_plant.jpg", origin: "West Africa", uses: "Produces oxygen at night", location: "Indoor", sunlight: "Low" },
  { id: 12, name: "Pothos Vine", price: 200, category: "indoor", img: "assets/Pothos_Vine.jpg", origin: "Moorea", uses: "Trailing decor, beginner friendly", location: "Indoor", sunlight: "Low to Medium" },

  // Outdoor
  { id: 13, name: "Areca Palm", price: 600, category: "outdoor", img: "assets/Areca_Palm.jpg", origin: "Madagascar", uses: "Tropical landscape design", location: "Outdoor", sunlight: "High" },
  { id: 14, name: "Ficus Benjamina", price: 800, category: "outdoor", img: "assets/Ficus_Benjamina.jpg", origin: "Asia and Australia", uses: "Shade provider", location: "Outdoor", sunlight: "High" },
  { id: 15, name: "Bougainvillea", price: 550, category: "outdoor", img: "assets/Bougainvillea.jpg", origin: "South America", uses: "Ornamental framing", location: "Outdoor", sunlight: "High" }
];

// 2. State Management
let cart = [];
let activeCategory = 'home';

// 3. DOM Elements
const categoryList = document.getElementById('categoryList');
const productGrid = document.getElementById('productGrid');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartBadge = document.getElementById('cartBadge');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartGST = document.getElementById('cartGST');
const cartTotal = document.getElementById('cartTotal');
const footerCats = document.getElementById('footerCats');
const welcomeMessage = document.getElementById('welcomeMessage');
const appBackground = document.getElementById('appBackground');

// Popup Elements
const overlayBackdrop = document.getElementById('overlayBackdrop');
const productPopupCard = document.getElementById('productPopupCard');
const popupContent = document.getElementById('popupContent');
const closePopupBtn = document.getElementById('closePopupBtn');

// 4. Initialization
function init() {
  renderCategories();
  renderProducts();
  renderFooter();
  setupPopupListeners();
}

// 5. Render Categories (Sidebar)
function renderCategories() {
  categoryList.innerHTML = '';
  categories.forEach(cat => {
    const li = document.createElement('li');
    li.className = `category-item ${activeCategory === cat.id ? 'active' : ''}`;
    li.innerHTML = `<span class="cat-icon">${cat.icon}</span> ${cat.name}`;
    li.onclick = () => {
      activeCategory = cat.id;
      renderCategories(); // Re-render to update 'active' class
      renderProducts();
    };
    categoryList.appendChild(li);
  });
}

// 6. Render Footer Icons
function renderFooter() {
  footerCats.innerHTML = '';
  categories.slice(1).forEach(cat => {
    const div = document.createElement('div');
    div.className = 'footer-cat-icon';
    div.title = cat.name;
    div.innerText = cat.icon;
    footerCats.appendChild(div);
  });
}

// 7. Render Products Grid
function renderProducts() {
  if (activeCategory === 'home') {
    productGrid.style.display = 'none';
    welcomeMessage.style.display = 'flex';
    appBackground.classList.remove('bg-blurred');
    return;
  }

  // Active Category Selected
  welcomeMessage.style.display = 'none';
  productGrid.style.display = 'grid';
  appBackground.classList.add('bg-blurred');

  productGrid.innerHTML = '';
  const filteredProducts = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  filteredProducts.forEach(prod => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = prod.id;

    card.innerHTML = `
      <img src="${prod.img}" alt="${prod.name}" class="product-img">
      <div class="product-info">
        <h3 class="product-title">${prod.name}</h3>
        <p class="product-price">₹${prod.price}</p>
        <button class="add-btn" onclick="addToCart(event, ${prod.id})">Add to Cart</button>
      </div>
    `;

    card.addEventListener('mouseenter', (e) => openHoverPopup(e, prod));

    productGrid.appendChild(card);
  });
}

// Global Nav Function
window.goHome = function () {
  activeCategory = 'home';
  renderCategories();
  renderProducts();
};

// 8. Popup Logic (The clever hover effect requirement)
let popupTimeout;
function openHoverPopup(event, prod) {
  // Clear any closing timeouts
  clearTimeout(popupTimeout);

  // Inject the rich content
  popupContent.innerHTML = `
    <img src="${prod.img}" alt="${prod.name}" class="popup-img">
    <div class="popup-details">
      <h2>${prod.name}</h2>
      <div class="price">₹${prod.price}</div>
      <div class="detail-row"><span class="label">Origin:</span> <span>${prod.origin}</span></div>
      <div class="detail-row"><span class="label">Primary Use:</span> <span>${prod.uses}</span></div>
      <div class="detail-row"><span class="label">Location:</span> <span>${prod.location}</span></div>
      <div class="detail-row"><span class="label">Sunlight:</span> <span>${prod.sunlight}</span></div>
      
      <button class="popup-add-btn" onclick="addToCart(event, ${prod.id})">
        Add to Cart
      </button>
    </div>
  `;

  // Show backdrop
  overlayBackdrop.classList.add('active');
  // Activate Popup (will transition to center)
  productPopupCard.classList.add('active');
}

function closeHoverPopup() {
  overlayBackdrop.classList.remove('active');
  productPopupCard.classList.remove('active');
}

function setupPopupListeners() {
  // Close popup natively via its close button or clicking backdrop
  closePopupBtn.addEventListener('click', closeHoverPopup);
  overlayBackdrop.addEventListener('click', closeHoverPopup);

  // To keep it open when hovering the popup, and close when moving away completely
  productPopupCard.addEventListener('mouseleave', () => {
    // If they move mouse outside the popup, close it.
    closeHoverPopup();
  });

  productPopupCard.addEventListener('mouseenter', () => {
    // If they hover back inside quickly, keep it open
    clearTimeout(popupTimeout);
  });
}

// 9. Shopping Cart Logic
window.addToCart = function (event, productId) {
  // Prevent hover popup from breaking if clicking on the grid card
  event.stopPropagation();

  const prod = products.find(p => p.id === productId);
  if (!prod) return;

  cart.push(prod);
  updateCartUI();

  // Provide visual feedback
  const btn = event.currentTarget;
  const originalText = btn.innerText;
  btn.innerText = "Added! ✓";
  btn.style.backgroundColor = "#1b5e20";
  setTimeout(() => {
    btn.innerText = originalText;
    btn.style.backgroundColor = "";
  }, 1000);
}

window.removeFromCart = function (index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  cartItemsContainer.innerHTML = '';

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
    cartBadge.innerText = '0';
    cartSubtotal.innerText = '₹0.00';
    cartGST.innerText = '₹0.00';
    cartTotal.innerText = '₹0.00';
    return;
  }

  let subtotal = 0;

  cart.forEach((item, index) => {
    subtotal += item.price;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div class="cart-item-info">
        <span class="cart-item-name">${item.name}</span>
        <span class="cart-item-price">₹${item.price}</span>
      </div>
      <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItemsContainer.appendChild(div);
  });

  // Math: 18% GST calculation
  const gst = subtotal * 0.18;
  const total = subtotal + gst;

  cartBadge.innerText = cart.length;
  cartSubtotal.innerText = `₹${subtotal.toFixed(2)}`;
  cartGST.innerText = `₹${gst.toFixed(2)}`;
  cartTotal.innerText = `₹${total.toFixed(2)}`;
}

// Run app
init();
