// Lunessence Beauty - Main Script
// Handles navbar, animations, smooth scroll, mobile menu, cart count

document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initSmoothScroll();
    initMobileMenu();
    initScrollEffects();
    initAnimations();
    initCartCount();
});

// ========== NAVBAR & MOBILE MENU ==========
function initNavbar() {
    const navbar = document.getElementById('navbar') || document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!navbar) return;

    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
    }

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 100);
    });
}

// ========== SMOOTH SCROLLING ==========
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ========== SCROLL EFFECTS ==========
function initScrollEffects() {
    window.addEventListener('scroll', () => {
        // Hero parallax
        const heroBg = document.querySelector('.hero-bg');
        if (heroBg) {
            heroBg.style.transform = `translateY(${window.pageYOffset * 0.5}px)`;
        }

        // Active nav link highlighting
        let current = '';
        document.querySelectorAll('section[id]').forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}` || 
                                (link.getAttribute('href') === 'product.html' && current === 'products'));
        });
    });
}

// ========== ANIMATIONS ==========
function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up', 'visible');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.fade-in, .product-card, .team-card, .testimonial-card, .category-card').forEach(el => {
        observer.observe(el);
    });
}

// ========== CART FUNCTIONS ==========
function initCartCount() {
    updateCartCount();
}

function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    
    document.querySelectorAll('.cart-count').forEach(badge => {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'flex' : 'none';
    });
}

// ========== FIXED PRODUCT PAGE FUNCTIONS ==========
let productPageInitialized = false; // Prevent duplicates

function initProductPage() {
    if (productPageInitialized) return; // Only once!
    productPageInitialized = true;
    
    // SINGLE EVENT LISTENER - handles ALL clicks
    document.addEventListener('click', handleProductActions, { once: false });
}

function handleProductActions(e) {
    const target = e.target;
    
    // Quantity +/-
    if (target.classList.contains('qty-btn')) {
        e.preventDefault();
        const input = target.closest('.quantity-selector').querySelector('.qty-input');
        const current = parseInt(input.value);
        
        if (target.classList.contains('increment')) {
            input.value = Math.min(current + 1, 99);
        } else if (current > 1) {
            input.value = current - 1;
        }
        return;
    }
    
    // Add to cart - SINGLE FUNCTION
    if (target.classList.contains('add-to-cart-btn')) {
        e.preventDefault();
        addToCart(target);
    }
}

// FIXED Add to Cart - No duplicates
function addToCart(button) {
    const productRow = button.closest('.product-row');
    if (!productRow) return;
    
    const productId = button.dataset.productId;
    const name = productRow.querySelector('h2').textContent.trim();
    const priceText = productRow.querySelector('.price').textContent.replace(/[^\d.]/g, '');
    const quantity = parseInt(productRow.querySelector('.qty-input').value);
    const image = productRow.querySelector('img').src;

    const product = {
        id: productId,  // Use product ID (not random)
        name,
        price: parseFloat(priceText),
        quantity,
        image
    };

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // ✅ FIXED: Use ID to prevent duplicates
    const existingIndex = cart.findIndex(item => item.id === productId);
    
    if (existingIndex > -1) {
        // Update existing quantity
        cart[existingIndex].quantity += quantity;
    } else {
        // Add new item
        cart.push(product);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Visual feedback
    const originalText = button.textContent;
    button.textContent = 'Added! ✓';
    button.style.background = '#27ae60';
    button.style.color = 'white';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
        button.style.color = '';
    }, 1500);
}

function addToCart(button) {
    const productRow = button.closest('.product-row');
    const name = productRow.querySelector('h2').textContent.trim();
    const priceText = productRow.querySelector('.price').textContent.replace(/[^\d.]/g, '');
    const quantity = parseInt(productRow.querySelector('.qty-input').value);
    const image = productRow.querySelector('img').src;
    const productId = button.dataset.productId;

    const product = {
        id: productId,
        name,
        price: parseFloat(priceText),
        quantity,
        image
    };

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product exists
    const existingIndex = cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push(product);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    
    // Visual feedback
    const originalText = button.textContent;
    button.textContent = 'Added! ✓';
    button.style.background = '#27ae60';
    button.style.color = 'white';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
        button.style.color = '';
    }, 2000);
}

// ========== CART PAGE FUNCTIONS ==========
function initCartPage() {
    renderCartPage();
    document.getElementById('checkoutBtn')?.addEventListener('click', () => {
        if (JSON.parse(localStorage.getItem('cart') || '[]').length > 0) {
            showCheckoutModal();
        }
    });
}

function renderCartPage() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.getElementById('cartItemsContainer');
    const summary = document.getElementById('cartSummary');
    const emptyMsg = document.getElementById('emptyCartMsg');
    const status = document.getElementById('cartStatus');

    if (cart.length === 0) {
        container.style.display = 'none';
        summary.style.display = 'none';
        emptyMsg.style.display = 'block';
        if (status) status.textContent = 'Your cart is empty';
        return;
    }

    let subtotal = 0;
    let html = '';

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        html += `
            <div class="cart-item" data-index="${index}">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image" 
                     onerror="this.src='https://via.placeholder.com/100x100/f5e9dc/8b5e3c?text=?';">
                <div class="cart-item-info">
                    <h3>${item.name}</h3>
                    <div class="cart-item-price">₱${item.price.toFixed(0)} each</div>
                </div>
                <div class="quantity-controls">
                    <button class="qty-btn decrement" data-action="decrement" data-index="${index}">−</button>
                    <input type="number" class="qty-input" value="${item.quantity}" min="1" max="99" data-index="${index}">
                    <button class="qty-btn increment" data-action="increment" data-index="${index}">+</button>
                </div>
                <div class="item-total">₱${itemTotal.toFixed(0)}</div>
                <button class="remove-btn" data-action="remove" data-index="${index}" title="Remove item">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });

    container.innerHTML = html;
    container.style.display = 'block';
    summary.style.display = 'block';
    emptyMsg.style.display = 'none';

    document.getElementById('cartSubtotal').textContent = `₱${subtotal.toFixed(0)}`;
    document.getElementById('cartTotal').textContent = `₱${(subtotal + 50).toFixed(0)}`;
    if (status) status.textContent = `${cart.length} item${cart.length !== 1 ? 's' : ''} in your cart`;
}

function showCheckoutModal() {
    const modal = document.getElementById('checkoutModal');
    const orderDetails = document.getElementById('orderDetails');
    
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    let subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let total = subtotal + 50;

    orderDetails.innerHTML = `
        <div style="margin: 1rem 0;">
            <strong>Items: ${cart.length}</strong><br>
            <strong>Subtotal: ₱${subtotal.toFixed(0)}</strong><br>
            <strong>Shipping: ₱50</strong><br>
            <strong>Total: ₱${total.toFixed(0)}</strong>
        </div>
    `;
    
    modal.style.display = 'flex';
}

document.addEventListener('click', (e) => {
    // Cart page interactions
    if (e.target.dataset.action === 'decrement' || e.target.dataset.action === 'increment') {
        updateCartQuantity(e.target.dataset.index, e.target.dataset.action === 'increment' ? 1 : -1);
    } else if (e.target.dataset.action === 'remove') {
        removeCartItem(e.target.dataset.index);
    } else if (e.target.classList.contains('close-modal')) {
        document.getElementById('checkoutModal').style.display = 'none';
        // Clear cart on checkout
        localStorage.removeItem('cart');
        updateCartCount();
        renderCartPage();
    }
});

function updateCartQuantity(index, change) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart[index]) {
        cart[index].quantity = Math.max(1, Math.min(99, cart[index].quantity + change));
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        renderCartPage();
    }
}

function removeCartItem(index) {
    if (confirm('Remove this item from cart?')) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        renderCartPage();
    }
}

// Page-specific initialization
if (document.querySelector('.product-details')) {
    initProductPage();
}

// Page-specific initialization
if (document.querySelector('.product-details')) {
    initProductPage();
}

if (document.getElementById('cartItemsContainer')) {
    initCartPage();
}

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simple form validation
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if (name && email && message) {
            alert('Thank you! Your message has been sent. We\'ll get back to you soon.');
            contactForm.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
}

// Modal handling
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// Page load animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// 🆕 NAVBAR SEARCH - Works on ALL pages
function initNavbarSearch() {
    const searchInput = document.getElementById('navbarSearch');
    const clearBtn = document.getElementById('clearNavbarSearch');
    
    if (!searchInput) return;
    
    const products = [
        { id: 'sunscreen', name: 'Sunscreen', keywords: 'sunscreen sun spf uv protection', url: 'product.html#sunscreen' },
        { id: 'moisturizer', name: 'Moisturizer', keywords: 'moisturizer hydrate cream ceramides', url: 'product.html#moisturizer' },
        { id: 'cleanser', name: 'Cleanser', keywords: 'cleanser wash clean face gentle', url: 'product.html#cleanser' },
        { id: 'serum', name: 'Serum', keywords: 'serum vitamin c radiance brightening', url: 'product.html#serum' },
        { id: 'mask', name: 'Face Mask', keywords: 'mask clay detox purify face', url: 'product.html#mask' }
    ];
    
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        const query = this.value.toLowerCase().trim();
        searchTimeout = setTimeout(() => handleNavbarSearch(query, products), 150);
    });
    
    clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        hideSearchDropdown();
    });
    
    function handleNavbarSearch(query, products) {
        if (query.length < 2) {
            hideSearchDropdown();
            return;
        }
        
        const results = products.filter(product => 
            product.name.toLowerCase().includes(query) ||
            product.keywords.includes(query)
        );
        
        showSearchDropdown(results, query);
    }
    
    function showSearchDropdown(results, query) {
        const dropdown = document.querySelector('.search-dropdown') || createDropdown();
        dropdown.innerHTML = '';
        
        if (results.length === 0) {
            dropdown.innerHTML = `<div class="no-results">No products found for "${query}"</div>`;
        } else {
            results.slice(0, 5).forEach(product => {
                const result = document.createElement('div');
                result.className = 'search-result';
                result.innerHTML = `
                    <div><strong>${product.name}</strong></div>
                    <div style="font-size: 0.85rem; color: #666;">${product.keywords.split(' ').slice(0,3).join(', ')}...</div>
                `;
                result.addEventListener('click', () => {
                    window.location.href = product.url;
                });
                dropdown.appendChild(result);
            });
        }
        
        dropdown.classList.add('show');
    }
    
    function hideSearchDropdown() {
        document.querySelector('.search-dropdown')?.classList.remove('show');
    }
    
    function createDropdown() {
        const dropdown = document.createElement('div');
        dropdown.className = 'search-dropdown';
        document.querySelector('.navbar-search').appendChild(dropdown);
        return dropdown;
    }
    
    // Hide dropdown on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.navbar-search')) {
            hideSearchDropdown();
        }
    });
}

// Initialize on all pages
initNavbarSearch();