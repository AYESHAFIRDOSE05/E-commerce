
        // ========================================
        // STATE MANAGEMENT - GLOBAL STATE OBJECT
        // ========================================
        const AppState = {
            // DATA MODEL: Premium Tech Products Array
            products: [
                {
                    id: 1,
                    name: "MacBook Pro M3 Max",
                    price: 3499.99,
                    image: "./images/macbook.webp" // Local image for variety
                },
                {
                    id: 2,
                    name: "iPhone 17 Pro Max",
                    price: 1199.99,
                    image: "./images/i17.webp" // Local image for variety
                },
                {
                    id: 3,
                    name: "Sony WH-1000XM5",
                    price: 399.99,
                    image: "./images/sony.webp" // Local image for variety
                },
                {
                    id: 4,
                    name: "Apple Watch Ultra 2",
                    price: 799.99,
                    image: "./images/iwatchultra2.webp" // Local image for variety
                },
                {
                    id: 5,
                    name: "Dell XPS 15",
                    price: 2499.99,
                    image: "./images/dell.webp" // Local image for variety
                },
                {
                    id: 6,
                    name: "Samsung Galaxy S26",
                    price: 1199.99,
                    image: "./images/s26.webp" // Local image for variety
                },
                {
                    id: 7,
                    name: "Oneplus 13",
                    price: 329.99,
                    image: "./images/oneplus.webp" // Local image for variety
                },
                {
                    id: 8,
                    name: "Apple AirPods Pro 2",
                    price: 249.99,
                    image: "./images/ipods.webp" // Local image for variety
                },
                {
                    id: 9,
                    name: "Microsoft Surface Laptop 5",
                    price: 1299.99,
                    image: "./images/microsoftlaptop.webp" // Local image for variety
                }
            ],
            
            // SHOPPING CART: Global State Array
            cart: []
        };

        // DOM REFERENCES - Centralized DOM Query Cache
        const DOMElements = {
            productGrid: document.getElementById('productGrid'),
            cartBadge: document.getElementById('cartBadge'),
            cartItemsContainer: document.getElementById('cartItemsContainer'),
            grandTotal: document.getElementById('grandTotal'),
            checkoutBtn: document.getElementById('checkoutBtn')
        };

        // ========================================
        // 1. INITIALIZE APPLICATION
        // ========================================
        document.addEventListener('DOMContentLoaded', function() {
            renderProducts();
            updateCartUI(); // Initial UI sync
        });

        // ========================================
        // 2. DYNAMIC UI RENDERING - Products Grid
        // ========================================
        /**
         * Renders product grid using .map() and DOM injection
         * STATE MANAGEMENT: Reads from AppState.products
         */
        function renderProducts() {
            const productHTML = AppState.products.map(product => `
                <div class="col-lg-4 col-md-6 mb-4">
                    <div class="card product-card h-100">
                        <img src="${product.image}" class="card-img-top product-img" alt="${product.name}">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title fw-bold">${product.name}</h5>
                            <p class="card-text fw-bold fs-4 text-primary mb-3">$${product.price.toFixed(2)}</p>
                            <button class="btn btn-primary btn-add-cart mt-auto" 
                                    onclick="addToCart(${product.id})">
                                <i class="fas fa-cart-plus me-2"></i>Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            `).join(''); // .join('') converts array to string

            DOMElements.productGrid.innerHTML = productHTML;
        }

        // ========================================
        // 3. CART ENGINE - Add to Cart Logic
        // ========================================
        /**
         * Adds product to cart array and triggers UI updates
         * STATE MANAGEMENT: Mutates AppState.cart
         */
        function addToCart(productId) {
            // Find product in data model
            const product = AppState.products.find(p => p.id === productId);
            
            if (!product) return;

            // Check if item already exists in cart
            const existingItem = AppState.cart.find(item => item.id === productId);
            
            if (existingItem) {
                // Increment quantity if exists
                existingItem.quantity += 1;
            } else {
                // Add new item with quantity 1
                AppState.cart.push({ ...product, quantity: 1 });
            }

            // Update UI reactively
            updateCartUI();
            
            // Visual feedback
            showToast(`Added ${product.name} to cart!`);
        }

        // ========================================
        // 4. CART ENGINE - Remove from Cart Logic
        // ========================================
        /**
         * Removes item from cart by product ID
         */
        function removeFromCart(productId) {
            // Filter out the item with matching ID
            AppState.cart = AppState.cart.filter(item => item.id !== productId);
            
            // Update UI reactively
            updateCartUI();
        }

        // ========================================
        // 5. REACTIVE UI UPDATES - Single Source of Truth
        // ========================================
        /**
         * Updates ALL cart-related UI elements from AppState.cart
         * Uses .reduce() for grand total calculation
         * DOM MANIPULATION: Centralized update function
         */
        function updateCartUI() {
            const cartItemCount = AppState.cart.reduce((total, item) => total + item.quantity, 0);
            const grandTotal = AppState.cart.reduce((total, item) => total + (item.price * item.quantity), 0);

            // 1. Update Navbar Badge
            DOMElements.cartBadge.textContent = cartItemCount;
            DOMElements.cartBadge.style.display = cartItemCount > 0 ? 'flex' : 'none';

            // 2. Update Cart Drawer Items
            renderCartItems();

            // 3. Update Grand Total
            DOMElements.grandTotal.textContent = `$${grandTotal.toFixed(2)}`;

            // 4. Update Checkout Button State
            const isCartEmpty = cartItemCount === 0;
            DOMElements.checkoutBtn.disabled = isCartEmpty;
            DOMElements.checkoutBtn.classList.toggle('disabled', isCartEmpty);
        }

        /**
         * Renders cart items list using .map()
         */
        function renderCartItems() {
            if (AppState.cart.length === 0) {
                DOMElements.cartItemsContainer.innerHTML = '<p class="text-center text-muted py-4">Your cart is empty</p>';
                return;
            }

            const cartHTML = AppState.cart.map(item => `
                <div class="cart-item d-flex justify-content-between align-items-center">
                    <div class="flex-grow-1">
                        <h6 class="mb-1 fw-bold">${item.name}</h6>
                        <small class="text-muted">$${item.price.toFixed(2)} x ${item.quantity}</small>
                    </div>
                    <div class="text-end">
                        <span class="fw-bold fs-5 me-3">$${(item.price * item.quantity).toFixed(2)}</span>
                        <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `).join('');

            DOMElements.cartItemsContainer.innerHTML = cartHTML;
        }

        // ========================================
        // 6. CHECKOUT WORKFLOW
        // ========================================
        /**
         * Handles complete checkout workflow
         * POST-CHECKOUT: Clears cart, resets UI, shows success modal
         */
        DOMElements.checkoutBtn.addEventListener('click', function() {
            if (AppState.cart.length === 0) return;

            // 1. Show Success Modal
            const successModal = new bootstrap.Modal(document.getElementById('successModal'));
            successModal.show();

            // 2. Clear Cart State
            AppState.cart = [];

            // 3. Reset UI
            updateCartUI();

            // 4. Auto-close Cart Drawer (if open)
            const cartOffcanvas = bootstrap.Offcanvas.getInstance(document.getElementById('cartOffcanvas'));
            if (cartOffcanvas) {
                cartOffcanvas.hide();
            }

            // 5. Modal auto-close after 2 seconds
            setTimeout(() => {
                successModal.hide();
            }, 2000);
        });

        // ========================================
        // 7. UTILITY FUNCTIONS
        // ========================================
        /**
         * Toast notification for user feedback
         */
        function showToast(message) {
            // Simple toast using Bootstrap
            const toastHtml = `
                <div class="toast-container position-fixed bottom-0 end-0 p-3">
                    <div id="liveToast" class="toast align-items-center text-white bg-success border-0" role="alert">
                        <div class="d-flex">
                            <div class="toast-body">${message}</div>
                            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                        </div>
                    </div>
                </div>
            `;
            
            document.body.insertAdjacentHTML('beforeend', toastHtml);
            const toastEl = document.getElementById('liveToast');
            const toast = new bootstrap.Toast(toastEl);
            toast.show();
            
            toastEl.addEventListener('hidden.bs.toast', () => {
                toastEl.remove();
            });
        }
    