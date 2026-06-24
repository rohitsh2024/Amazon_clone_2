// ===== PRODUCT DATA (Prices in INR) =====
const products = [
  {
    id: 1,
    name: "Apple iPhone 15 Pro – 256GB Natural Titanium",
    category: "Electronics",
    price: 134900,
    originalPrice: 149900,
    rating: 4.8,
    reviews: 3241,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80",
    badge: "Best Seller",
    delivery: "FREE delivery Tomorrow",
    description: "The iPhone 15 Pro features a titanium design, A17 Pro chip, and a 48MP main camera. It's the most powerful iPhone ever made, with a beautiful 6.1-inch Super Retina XDR display."
  },
  {
    id: 2,
    name: "Samsung 65\" 4K QLED Smart TV",
    category: "Electronics",
    price: 74990,
    originalPrice: 129900,
    rating: 4.6,
    reviews: 1872,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&q=80",
    badge: "42% Off",
    delivery: "FREE delivery in 2 days",
    description: "Experience stunning 4K QLED picture quality with Quantum Dot technology. Smart TV features include built-in streaming apps, voice control, and a sleek bezel-less design."
  },
  {
    id: 3,
    name: "Sony WH-1000XM5 Noise Cancelling Headphones",
    category: "Electronics",
    price: 24990,
    originalPrice: 34990,
    rating: 4.9,
    reviews: 5621,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    badge: "Top Rated",
    delivery: "FREE delivery Tomorrow",
    description: "Industry-leading noise cancellation with 30-hour battery life. Crystal clear hands-free calling and Alexa voice control built in. Foldable design for easy portability."
  },
  {
    id: 4,
    name: "MacBook Air M3 – 13 inch, 8GB RAM, 256GB SSD",
    category: "Electronics",
    price: 114900,
    originalPrice: 134900,
    rating: 4.8,
    reviews: 2104,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80",
    badge: null,
    delivery: "FREE delivery in 2 days",
    description: "Supercharged by the M3 chip, MacBook Air is incredibly thin and light. Up to 18 hours of battery life, a stunning Liquid Retina display, and all-day performance."
  },
  {
    id: 5,
    name: "Men's Classic Fit Oxford Shirt – Navy Blue",
    category: "Clothing",
    price: 799,
    originalPrice: 1499,
    rating: 4.4,
    reviews: 892,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=80",
    badge: "47% Off",
    delivery: "FREE delivery on orders over ₹499",
    description: "A timeless Oxford shirt crafted from 100% premium cotton. Features a classic button-down collar, chest pocket, and a comfortable regular fit perfect for work or casual wear."
  },
  {
    id: 6,
    name: "Women's Cozy Knit Sweater – Cream",
    category: "Clothing",
    price: 999,
    originalPrice: 1999,
    rating: 4.5,
    reviews: 1203,
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&q=80",
    badge: "50% Off",
    delivery: "FREE delivery Tomorrow",
    description: "Stay warm and stylish with this ultra-soft knit sweater. Made from a cozy blend of wool and acrylic, it's perfect for layering during cooler months."
  },
  {
    id: 7,
    name: "Atomic Habits – James Clear (Paperback)",
    category: "Books",
    price: 399,
    originalPrice: 799,
    rating: 4.9,
    reviews: 98432,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80",
    badge: "Best Seller",
    delivery: "FREE delivery on orders over ₹499",
    description: "The #1 New York Times bestseller. Learn how tiny changes in behavior can lead to remarkable results. A practical guide to building good habits and breaking bad ones."
  },
  {
    id: 8,
    name: "The Psychology of Money – Morgan Housel",
    category: "Books",
    price: 449,
    originalPrice: 899,
    rating: 4.7,
    reviews: 45231,
    image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&q=80",
    badge: null,
    delivery: "FREE delivery on orders over ₹499",
    description: "Timeless lessons on wealth, greed, and happiness. Morgan Housel shares 19 short stories exploring the strange ways people think about money."
  },
  {
    id: 9,
    name: "Instant Pot Duo 7-in-1 Electric Pressure Cooker",
    category: "Home",
    price: 6499,
    originalPrice: 10999,
    rating: 4.7,
    reviews: 67891,
    image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&q=80",
    badge: "41% Off",
    delivery: "FREE delivery Tomorrow",
    description: "7-in-1 multi-use programmable cooker: pressure cooker, slow cooker, rice cooker, steamer, sauté pan, yogurt maker, and warmer. Cooks up to 70% faster than traditional methods."
  },
  {
    id: 10,
    name: "LEGO Technic Bugatti Chiron – 3599 Pieces",
    category: "Toys",
    price: 32999,
    originalPrice: 42999,
    rating: 4.8,
    reviews: 3421,
    image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&q=80",
    badge: "23% Off",
    delivery: "FREE delivery in 2 days",
    description: "Build the iconic Bugatti Chiron with this incredible LEGO Technic set. Features a W16 engine with moving pistons, working gearbox, and a detailed interior. For ages 16+."
  },
  {
    id: 11,
    name: "Nike Air Max 270 – Men's Running Shoes",
    category: "Sports",
    price: 7995,
    originalPrice: 11995,
    rating: 4.6,
    reviews: 8921,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80",
    badge: "33% Off",
    delivery: "FREE delivery Tomorrow",
    description: "The Nike Air Max 270 features Nike's biggest heel Air unit yet for a super-soft ride that feels as impossible as it looks. Lightweight mesh upper for breathability."
  },
  {
    id: 12,
    name: "Yoga Mat – Non-Slip, 6mm Thick, Eco-Friendly",
    category: "Sports",
    price: 599,
    originalPrice: 999,
    rating: 4.5,
    reviews: 12043,
    image: "https://images.unsplash.com/photo-1601925228008-f5e4c5e5e5e5?w=400&q=80",
    badge: "40% Off",
    delivery: "FREE delivery on orders over ₹499",
    description: "Premium eco-friendly yoga mat with superior grip and cushioning. 6mm thick for joint protection. Includes carrying strap. Perfect for yoga, pilates, and floor exercises."
  }
];

// ===== INR FORMATTER =====
function formatINR(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('amazon_in_cart')) || [];
let currentSlide = 0;
let filteredProducts = [...products];
let slideInterval;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(filteredProducts);
  initHeroSlider();
  updateCartUI();

  // Search on Enter key
  document.getElementById('searchInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') searchProducts();
  });
});

// ===== HERO SLIDER =====
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dotsContainer = document.getElementById('heroDots');

  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  });

  slideInterval = setInterval(() => changeSlide(1), 4500);
}

function changeSlide(dir) {
  const slides = document.querySelectorAll('.hero-slide');
  slides[currentSlide].classList.remove('active');
  document.querySelectorAll('.hero-dot')[currentSlide].classList.remove('active');

  currentSlide = (currentSlide + dir + slides.length) % slides.length;

  slides[currentSlide].classList.add('active');
  document.querySelectorAll('.hero-dot')[currentSlide].classList.add('active');

  clearInterval(slideInterval);
  slideInterval = setInterval(() => changeSlide(1), 4500);
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.hero-slide');
  slides[currentSlide].classList.remove('active');
  document.querySelectorAll('.hero-dot')[currentSlide].classList.remove('active');
  currentSlide = index;
  slides[currentSlide].classList.add('active');
  document.querySelectorAll('.hero-dot')[currentSlide].classList.add('active');
}

// ===== RENDER PRODUCTS =====
function renderProducts(list) {
  const grid = document.getElementById('productGrid');
  const noResults = document.getElementById('noResults');

  if (list.length === 0) {
    grid.innerHTML = '';
    noResults.style.display = 'block';
    return;
  }

  noResults.style.display = 'none';
  grid.innerHTML = list.map(p => `
    <div class="product-card" onclick="openModal(${p.id})">
      ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      <img class="product-img" src="${p.image}" alt="${p.name}" loading="lazy"
           onerror="this.src='https://via.placeholder.com/300x200?text=Product+Image'"/>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <span class="stars">${getStars(p.rating)}</span>
          <span class="review-count">(${p.reviews.toLocaleString()})</span>
        </div>
        <div class="product-price">
          <span class="price-current">${formatINR(p.price)}</span>
          ${p.originalPrice ? `<span class="price-original">${formatINR(p.originalPrice)}</span>` : ''}
          ${p.originalPrice ? `<span class="price-discount">${Math.round((1 - p.price/p.originalPrice)*100)}% off</span>` : ''}
        </div>
        <div class="product-delivery">🚚 ${p.delivery}</div>
      </div>
      <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${p.id})">
        Add to Cart
      </button>
    </div>
  `).join('');
}

function getStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}

// ===== SEARCH =====
function searchProducts() {
  const query = document.getElementById('searchInput').value.trim().toLowerCase();
  if (!query) {
    filteredProducts = [...products];
  } else {
    filteredProducts = products.filter(p =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    );
  }
  document.getElementById('productsTitle').textContent =
    query ? `Results for "${query}"` : 'Featured Products';
  sortProducts();
  scrollToProducts();
}

// ===== FILTER BY CATEGORY =====
function filterCategory(cat) {
  filteredProducts = products.filter(p => p.category === cat);
  document.getElementById('productsTitle').textContent = cat;
  renderProducts(filteredProducts);
  scrollToProducts();
}

function clearFilter() {
  filteredProducts = [...products];
  document.getElementById('productsTitle').textContent = 'Featured Products';
  document.getElementById('searchInput').value = '';
  document.getElementById('sortSelect').value = 'default';
  renderProducts(filteredProducts);
}

// ===== SORT =====
function sortProducts() {
  const val = document.getElementById('sortSelect').value;
  let sorted = [...filteredProducts];

  if (val === 'price-low') sorted.sort((a, b) => a.price - b.price);
  else if (val === 'price-high') sorted.sort((a, b) => b.price - a.price);
  else if (val === 'rating') sorted.sort((a, b) => b.rating - a.rating);

  renderProducts(sorted);
}

// ===== SCROLL =====
function scrollToProducts() {
  document.getElementById('productsSection').scrollIntoView({ behavior: 'smooth' });
}

// ===== CART =====
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`✅ "${product.name.split(' ').slice(0, 4).join(' ')}..." added to cart!`);
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  updateCartUI();
  renderCartItems();
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(id);
  else {
    saveCart();
    updateCartUI();
    renderCartItems();
  }
}

function saveCart() {
  localStorage.setItem('amazon_in_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const total = cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cartCount').textContent = total;
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  const isOpen = sidebar.classList.contains('open');

  if (!isOpen) {
    renderCartItems();
    sidebar.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  } else {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <p>Your cart is empty 😊</p>
        <p>Add some items to get started!</p>
      </div>`;
    footer.style.display = 'none';
    return;
  }

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  document.getElementById('cartTotal').textContent = formatINR(subtotal);
  footer.style.display = 'block';

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}"
           onerror="this.src='https://via.placeholder.com/70?text=Item'"/>
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatINR(item.price * item.qty)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="remove-item" onclick="removeFromCart(${item.id})" title="Remove">
        <i class="fas fa-trash-alt"></i>
      </button>
    </div>
  `).join('');
}

function checkout() {
  showToast('🎉 Order placed! Thank you for shopping on Amazon.in!');
  cart = [];
  saveCart();
  updateCartUI();
  renderCartItems();
  toggleCart();
}

// ===== PRODUCT MODAL =====
function openModal(id) {
  const p = products.find(prod => prod.id === id);
  if (!p) return;

  const discount = p.originalPrice
    ? Math.round((1 - p.price / p.originalPrice) * 100)
    : 0;

  document.getElementById('modalContent').innerHTML = `
    <img class="modal-img" src="${p.image}" alt="${p.name}"
         onerror="this.src='https://via.placeholder.com/260?text=Product'"/>
    <div class="modal-details">
      <div class="modal-category">${p.category}</div>
      <div class="modal-name">${p.name}</div>
      <div class="modal-rating">
        <span class="stars" style="color:#f90;">${getStars(p.rating)}</span>
        <span style="font-size:0.85rem;color:#565959;">${p.rating} · ${p.reviews.toLocaleString()} reviews</span>
      </div>
      <div class="modal-price">${formatINR(p.price)}</div>
      ${p.originalPrice ? `
        <div class="modal-original">
          M.R.P.: ${formatINR(p.originalPrice)}
          <span style="color:#cc0c39;font-weight:700;margin-left:8px;">Save ${discount}%</span>
        </div>` : ''}
      <div class="modal-desc">${p.description}</div>
      <div class="modal-delivery">🚚 ${p.delivery}</div>
      <button class="modal-add-btn" onclick="addToCart(${p.id}); closeModal();">
        Add to Cart
      </button>
    </div>
  `;

  document.getElementById('productModal').classList.add('open');
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    if (document.getElementById('cartSidebar').classList.contains('open')) {
      toggleCart();
    }
  }
});
