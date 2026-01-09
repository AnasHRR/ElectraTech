       // Mobile Menu Toggle
        document.getElementById('mobile-menu').addEventListener('click', function() {
            const nav = document.getElementById('main-nav');
            nav.classList.toggle('active');

            // Close cart panel if open when opening mobile menu
            if (cartPanel.classList.contains('active')) {
                cartPanel.classList.remove('active');
            }
        });

        // Cart functionality
        const cartIcon = document.getElementById('cart-icon');
        const cartPanel = document.getElementById('cart-panel');
        const closeCart = document.getElementById('close-cart');
        const cartItems = document.getElementById('cart-items');
        const cartTotal = document.getElementById('cart-total');
        const cartCount = document.querySelector('.cart-count');

        let cart = [];
        let total = 0;

        // Open cart panel
        cartIcon.addEventListener('click', function() {
            cartPanel.classList.add('active');

            // Close mobile menu if open
            const nav = document.getElementById('main-nav');
            nav.classList.remove('active');
        });

        // Close cart panel
        closeCart.addEventListener('click', function() {
            cartPanel.classList.remove('active');
        });

        // Close cart panel when clicking outside
        document.addEventListener('click', function(e) {
            if (!cartPanel.contains(e.target) && 
                !cartIcon.contains(e.target) && 
                cartPanel.classList.contains('active')) {
                cartPanel.classList.remove('active');
            }
        });

        // Create Delete Confirmation Modal
        const deleteConfirmModal = document.createElement('div');
        deleteConfirmModal.id = 'delete-confirm-modal';
        deleteConfirmModal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.7);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 3000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;

        deleteConfirmModal.innerHTML = `
            <div class="delete-confirm-content" style="
                background: white;
                border-radius: 12px;
                max-width: 400px;
                width: 90%;
                padding: 2rem;
                text-align: center;
                transform: scale(0.9);
                transition: transform 0.3s ease;
            ">
                <div class="delete-icon" style="
                    font-size: 3rem;
                    color: #ff3c00;
                    margin-bottom: 1rem;
                ">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <h3 style="margin-bottom: 1rem; color: var(--primary-black);">Remove Item</h3>
                <p style="margin-bottom: 2rem; color: #666;">Are you sure you want to remove this item from your cart?</p>
                <div style="display: flex; gap: 1rem; justify-content: center;">
                    <button class="cancel-delete" style="
                        background: #f0f0f0;
                        color: var(--primary-black);
                        border: none;
                        padding: 0.8rem 2rem;
                        border-radius: 4px;
                        cursor: pointer;
                        font-weight: 600;
                        transition: background 0.3s;
                    ">Cancel</button>
                    <button class="confirm-delete" style="
                        background: #ff3c00;
                        color: white;
                        border: none;
                        padding: 0.8rem 2rem;
                        border-radius: 4px;
                        cursor: pointer;
                        font-weight: 600;
                        transition: background 0.3s;
                    ">Remove</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(deleteConfirmModal);

        let itemToDelete = null;

        // Create Explore Page Modal
        const exploreModal = document.createElement('div');
        exploreModal.id = 'explore-modal';
        exploreModal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: var(--primary-white);
            display: none;
            flex-direction: column;
            z-index: 4000;
            overflow-y: auto;
        `;
        
        exploreModal.innerHTML = `
            <div class="explore-header" style="
                background: var(--primary-black);
                color: white;
                padding: 1.5rem;
                display: flex;
                justify-content: space-between;
                align-items: center;
                position: sticky;
                top: 0;
                z-index: 10;
            ">
                <h2 class="explore-title" style="font-size: 1.8rem;">Category Products</h2>
                <button class="close-explore" style="
                    background: none;
                    border: none;
                    color: white;
                    font-size: 1.5rem;
                    cursor: pointer;
                "><i class="fas fa-times"></i></button>
            </div>
            <div class="explore-content" style="
                flex: 1;
                padding: 2rem;
            ">
                <div class="explore-products-grid" style="
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
                    gap: 2rem;
                    max-width: 1200px;
                    margin: 0 auto;
                "></div>
            </div>
        `;
        
        document.body.appendChild(exploreModal);

        // Create Quick View Modal
        const quickViewModal = document.createElement('div');
        quickViewModal.id = 'quick-view-modal';
        quickViewModal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.8);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 2000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        quickViewModal.innerHTML = `
            <div class="quick-view-content" style="
                background: white;
                border-radius: 12px;
                max-width: 900px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
                position: relative;
                transform: scale(0.9);
                transition: transform 0.3s ease;
            ">
                <button class="close-quick-view" style="
                    position: absolute;
                    top: 15px;
                    right: 15px;
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    cursor: pointer;
                    color: var(--primary-black);
                    z-index: 10;
                "><i class="fas fa-times"></i></button>

                <div class="quick-view-body" style="
                    display: flex;
                    flex-direction: column;
                    padding: 2rem;
                ">
                    <div class="product-details" id="quick-view-product-details" style="
                        display: flex;
                        gap: 2rem;
                        margin-bottom: 2rem;
                    ">
                        <!-- Content will be populated dynamically -->
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(quickViewModal);
        
        // Product data with descriptions and specs
        const productData = {
            '1': {
                name: 'Wireless Noise-Canceling Headphones',
                price: 49.90,
                description: 'Experience immersive sound with our premium wireless headphones featuring advanced noise-canceling technology, 10-hour battery life, and comfortable over-ear design.',
                specs: [
                    'Active Noise Cancellation',
                    '10-hour battery life',
                    'Bluetooth 5.2',
                    'Quick charge (15 min = 10 hours)',
                    'Built-in microphone',
                    'Foldable design'
                ],
                icon: 'headphones',
                category: 'Audio'
            },
            '2': {
                name: 'Smartphone Pro Max 256GB',
                price: 1199.99,
                description: 'The ultimate smartphone with professional-grade camera system, super retina display, and powerful A16 chip for unmatched performance.',
                specs: [
                    '6.7-inch Super Retina XDR display',
                    'A16 Bionic chip',
                    'Pro camera system',
                    '5G capable',
                    '256GB storage',
                    'Face ID'
                ],
                icon: 'mobile-alt',
                category: 'Smartphones'
            },
            '3': {
                name: 'Ultra-Thin Laptop 16"',
                price: 1499.99,
                description: 'Sleek and powerful laptop with stunning 27-inch display, latest processor, and all-day battery life for work and creativity.',
                specs: [
                    '16-inch Retina display',
                    'Intel Core i7 processor',
                    '16GB RAM, 512GB SSD',
                    'Up to 10 hours battery',
                    'Thunderbolt 4 ports',
                    'Backlit keyboard'
                ],
                icon: 'laptop',
                category: 'Laptops'
            },
            '4': {
                name: 'Smart Watch Series 5',
                price: 349.99,
                description: 'Stay connected and monitor your health with our advanced smartwatch featuring always-on display and comprehensive fitness tracking.',
                specs: [
                    'Always-on Retina display',
                    'GPS + Cellular',
                    'Heart rate monitoring',
                    'Water resistant 50m',
                    'Sleep tracking',
                    'Blood oxygen sensor'
                ],
                icon: 'clock',
                category: 'Wearables'
            },
            '5': {
                name: 'Wireless Earbuds Pro',
                price: 179.99,
                description: 'Premium wireless earbuds with active noise cancellation and spatial audio for immersive listening experience.',
                specs: [
                    'Active Noise Cancellation',
                    'Spatial Audio',
                    '6-hour battery life',
                    'Wireless charging case',
                    'Sweat resistant',
                    'Touch controls'
                ],
                icon: 'headphones',
                category: 'Audio'
            },
            '6': {
                name: 'Gaming Laptop RTX 4080',
                price: 2499.99,
                description: 'High-performance gaming laptop with RTX 4080 graphics, 240Hz display, and advanced cooling system.',
                specs: [
                    '16-inch QHD 240Hz display',
                    'RTX 4080 Graphics',
                    'Intel Core i9 processor',
                    '32GB RAM, 1TB SSD',
                    'RGB keyboard',
                    'Advanced cooling system'
                ],
                icon: 'laptop',
                category: 'Laptops'
            },
            '7': {
                name: 'Gaming Laptop RTX 5090',
                price: 2499.99,
                description: 'High-performance gaming laptop with RTX 4080 graphics, 240Hz display, and advanced cooling system.',
                specs: [
                    '23-inch QHD 480Hz display',
                    'RTX 5090 Graphics card',
                    'Intel Core i9-14700K processor',
                    '32GB RAM, 1TB SSD',
                    'RGB keyboard',
                    'Advanced cooling system'
                ],
                icon: 'laptop',
                category: 'Laptops'
            }
        };

        // Category data for Explore pages
        const categoryData = {
            'Smartphones': {
                title: 'Smartphones',
                description: 'Latest models with cutting-edge features',
                products: ['2']
            },
            'Laptops': {
                title: 'Laptops',
                description: 'Powerful machines for work and play',
                products: ['3', '6' , '7']
            },
            'TV & Home Theater': {
                title: 'TV & Home Theater',
                description: 'Immersive entertainment experiences',
                products: []
            },
            'Audio': {
                title: 'Audio',
                description: 'Premium sound for every occasion',
                products: ['1', '5']
            }
        };

        // Add click event to Explore buttons
        document.querySelectorAll('.category-link').forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const categoryName = this.closest('.category-card').querySelector('h3').textContent;
                openExplorePage(categoryName);
            });
        });

        // Open Explore Page
        function openExplorePage(categoryName) {
            const category = categoryData[categoryName];
            if (!category) return;

            // Update explore modal title
            exploreModal.querySelector('.explore-title').textContent = category.title;

            // Populate with category products
            const exploreGrid = exploreModal.querySelector('.explore-products-grid');
            exploreGrid.innerHTML = '';

            if (category.products.length === 0) {
                exploreGrid.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #666;">
                        <i class="fas fa-box-open" style="font-size: 4rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                        <h3>No products available</h3>
                        <p>Check back soon for new arrivals in this category!</p>
                    </div>
                `;
            } else {
                category.products.forEach(productId => {
                    const product = productData[productId];
                    if (product) {
                        const productCard = document.createElement('div');
                        productCard.className = 'product-card';
                        productCard.style.cssText = `
                            background: var(--secondary-white);
                            border-radius: 8px;
                            overflow: hidden;
                            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
                            transition: transform 0.3s, box-shadow 0.3s;
                            cursor: pointer;
                        `;

                        productCard.innerHTML = `
                            <div class="product-image" style="
                                height: 200px;
                                background: var(--accent-black);
                                display: flex;
                                justify-content: center;
                                align-items: center;
                                color: white;
                                font-size: 3rem;
                            ">
                                <i class="fas fa-${product.icon}"></i>
                            </div>
                            <div class="product-info" style="padding: 1.5rem;">
                                <h3 style="font-size: 1.2rem; margin-bottom: 0.5rem;">${product.name}</h3>
                                <p class="product-price" style="font-size: 1.3rem; font-weight: 700; color: var(--accent-color); margin-bottom: 1rem;">${product.price.toFixed(2)} DH</p>
                                <div class="product-actions" style="display: flex; justify-content: space-between;">
                                    <button class="add-to-cart" data-id="${productId}" data-name="${product.name}" data-price="${product.price} DH" style="
                                        background: var(--primary-black);
                                        color: white;
                                        border: none;
                                        padding: 0.6rem 1.2rem;
                                        border-radius: 4px;
                                        cursor: pointer;
                                        transition: background 0.3s;
                                        flex-grow: 1;
                                        margin-right: 10px;
                                    ">Add to Cart</button>
                                    <button class="wishlist" style="
                                        background: transparent;
                                        border: 1px solid var(--primary-black);
                                        color: var(--primary-black);
                                        width: 40px;
                                        height: 40px;
                                        border-radius: 4px;
                                        cursor: pointer;
                                        transition: all 0.3s;
                                    "><i class="far fa-heart"></i></button>
                                </div>
                            </div>
                        `;
                        
                        exploreGrid.appendChild(productCard);
                    }
                });
            }

            // Add event listeners to new product cards
            exploreGrid.querySelectorAll('.product-card').forEach(card => {
                card.addEventListener('click', function(e) {
                    if (e.target.closest('.add-to-cart') || e.target.closest('.wishlist')) {
                        return;
                    }
                    const productId = this.querySelector('.add-to-cart').getAttribute('data-id');
                    openQuickView(productId);
                });
            });

            // Add event listeners to Add to Cart buttons in explore
            exploreGrid.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const id = this.getAttribute('data-id');
                    const name = this.getAttribute('data-name');
                    const price = parseFloat(this.getAttribute('data-price'));

                    this.classList.add('add-to-cart-animation');
                    setTimeout(() => {
                        this.classList.remove('add-to-cart-animation');
                    }, 500);

                    showAddedToCartMessage(this, name);
                    addToCart(id, name, price);

                    cartCount.classList.add('pulse');
                    setTimeout(() => {
                        cartCount.classList.remove('pulse');
                    }, 500);
                });
            });

            // Add event listeners to Wishlist buttons in explore
            exploreGrid.querySelectorAll('.wishlist').forEach(button => {
                button.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const icon = this.querySelector('i');

                    if (icon.classList.contains('far')) {
                        icon.classList.remove('far');
                        icon.classList.add('fas');
                        icon.style.color = '#ff3c00';
                        this.style.animation = 'heartBeat 0.5s';
                        setTimeout(() => {
                            this.style.animation = '';
                        }, 500);
                    } else {
                        icon.classList.remove('fas');
                        icon.classList.add('far');
                        icon.style.color = '';
                    }
                });
            });

            // Show explore modal
            exploreModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }

        // Close Explore Page
        exploreModal.querySelector('.close-explore').addEventListener('click', function() {
            exploreModal.style.display = 'none';
            document.body.style.overflow = '';
        });

        // Delete Confirmation Functions
        function showDeleteConfirmation(itemId) {
            itemToDelete = itemId;
            deleteConfirmModal.style.display = 'flex';
            setTimeout(() => {
                deleteConfirmModal.style.opacity = '1';
                deleteConfirmModal.querySelector('.delete-confirm-content').style.transform = 'scale(1)';
            }, 10);
        }

        function closeDeleteConfirmation() {
            deleteConfirmModal.style.opacity = '0';
            deleteConfirmModal.querySelector('.delete-confirm-content').style.transform = 'scale(0.9)';
            setTimeout(() => {
                deleteConfirmModal.style.display = 'none';
                itemToDelete = null;
            }, 300);
        }

        // Delete confirmation event listeners
        deleteConfirmModal.querySelector('.cancel-delete').addEventListener('click', closeDeleteConfirmation);
        deleteConfirmModal.querySelector('.confirm-delete').addEventListener('click', function() {
            if (itemToDelete) {
                removeFromCart(itemToDelete);
                closeDeleteConfirmation();
            }
        });

        deleteConfirmModal.addEventListener('click', function(e) {
            if (e.target === deleteConfirmModal) {
                closeDeleteConfirmation();
            }
        });

        // Add click event to product cards for quick view
        document.querySelectorAll('.product-card').forEach(card => {
            card.style.cursor = 'pointer';

            card.addEventListener('click', function(e) {
                // Don't trigger if clicking on buttons inside the card
                if (e.target.closest('.add-to-cart') || e.target.closest('.wishlist')) {
                    return;
                }

                const productId = this.querySelector('.add-to-cart').getAttribute('data-id');
                openQuickView(productId);
            });
        });

        // Open Quick View Modal - FIXED: Mobile responsive layout
        function openQuickView(productId) {
            const product = productData[productId];
            if (!product) return;

            const productDetails = quickViewModal.querySelector('#quick-view-product-details');
            productDetails.innerHTML = `
                <div class="product-image-large" style="
                    flex: 1;
                    background: var(--secondary-white);
                    border-radius: 8px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    min-height: 300px;
                ">
                    <i class="fas fa-${product.icon}" style="font-size: 4rem; color: var(--accent-black);"></i>
                </div>

                <div class="product-info-large" style="flex: 1;">
                    <h2 class="product-title" style="
                        font-size: 1.8rem;
                        margin-bottom: 1rem;
                        color: var(--primary-black);
                    ">${product.name}</h2>

                    <p class="product-price-large" style="
                        font-size: 2rem;
                        font-weight: 700;
                        color: var(--accent-color);
                        margin-bottom: 1.5rem;
                    ">${product.price.toFixed(2)} DH</p>

                    <p class="product-description" style="
                        color: #666;
                        line-height: 1.6;
                        margin-bottom: 2rem;
                    ">${product.description}</p>

                    <div class="product-specs" style="margin-bottom: 2rem;">
                        <h3 style="margin-bottom: 1rem;">Specifications</h3>
                        <ul class="specs-list" style="
                            list-style: none;
                            columns: 2;
                            gap: 1rem;
                        ">${product.specs.map(spec => 
                            `<li><i class="fas fa-check" style="color: var(--accent-color); margin-right: 0.5rem;"></i> ${spec}</li>`
                        ).join('')}</ul>
                    </div>

                    <div class="quick-view-actions" style="
                        display: flex;
                        gap: 1rem;
                        align-items: center;
                        flex-wrap: wrap;
                    ">
                        <div class="quantity-selector" style="
                            display: flex;
                            align-items: center;
                            gap: 0.5rem;
                            margin-bottom: 1rem;
                        ">
                            <label for="quick-view-quantity">Qty:</label>
                            <input type="number" id="quick-view-quantity" value="1" min="1" style="
                                width: 60px;
                                padding: 0.5rem;
                                border: 1px solid #ddd;
                                border-radius: 4px;
                            ">
                        </div>

                        <button class="add-to-cart-quick-view" data-id="${productId}" data-name="${product.name}" data-price="${product.price}" style="
                            background: var(--accent-color);
                            color: white;
                            border: none;
                            padding: 1rem 2rem;
                            border-radius: 4px;
                            font-weight: 600;
                            cursor: pointer;
                            flex: 1;
                            transition: background 0.3s;
                            min-width: 200px;
                        ">Add to Cart</button>

                        <button class="wishlist-quick-view" style="
                            background: transparent;
                            border: 1px solid var(--primary-black);
                            color: var(--primary-black);
                            width: 50px;
                            height: 50px;
                            border-radius: 4px;
                            cursor: pointer;
                            transition: all 0.3s;
                        "><i class="far fa-heart"></i></button>
                    </div>
                </div>
            `;
            
            // Add event listeners to dynamically created buttons
            const addToCartBtn = productDetails.querySelector('.add-to-cart-quick-view');
            addToCartBtn.addEventListener('click', function() {
                const id = this.getAttribute('data-id');
                const name = this.getAttribute('data-name');
                const price = parseFloat(this.getAttribute('data-price'));
                const quantity = parseInt(quickViewModal.querySelector('#quick-view-quantity').value) || 1;

                this.classList.add('add-to-cart-animation');
                setTimeout(() => {
                    this.classList.remove('add-to-cart-animation');
                }, 500);

                for (let i = 0; i < quantity; i++) {
                    addToCart(id, name, price);
                }

                showAddedToCartMessage(this, `${quantity} x ${name} added to cart!`);

                cartCount.classList.add('pulse');
                setTimeout(() => {
                    cartCount.classList.remove('pulse');
                }, 500);
            });

            const wishlistBtn = productDetails.querySelector('.wishlist-quick-view');
            wishlistBtn.addEventListener('click', function() {
                const icon = this.querySelector('i');

                if (icon.classList.contains('far')) {
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                    icon.style.color = '#ff3c00';
                    this.style.animation = 'heartBeat 0.5s';
                    setTimeout(() => {
                        this.style.animation = '';
                    }, 500);
                } else {
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                    icon.style.color = '';
                }
            });

            // Show modal with animation
            quickViewModal.style.display = 'flex';
            setTimeout(() => {
                quickViewModal.style.opacity = '1';
                quickViewModal.querySelector('.quick-view-content').style.transform = 'scale(1)';
            }, 10);
        }

        // Close Quick View Modal
        quickViewModal.querySelector('.close-quick-view').addEventListener('click', closeQuickView);

        quickViewModal.addEventListener('click', function(e) {
            if (e.target === quickViewModal) {
                closeQuickView();
            }
        });

        function closeQuickView() {
            quickViewModal.style.opacity = '0';
            quickViewModal.querySelector('.quick-view-content').style.transform = 'scale(0.9)';
            setTimeout(() => {
                quickViewModal.style.display = 'none';
            }, 300);
        }

        // Add to Cart Functionality (original buttons)
        const addToCartButtons = document.querySelectorAll('.add-to-cart');

        addToCartButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.stopPropagation(); // Prevent triggering card click

                const id = this.getAttribute('data-id');
                const name = this.getAttribute('data-name');
                const price = parseFloat(this.getAttribute('data-price'));

                // Animation effect
                this.classList.add('add-to-cart-animation');
                setTimeout(() => {
                    this.classList.remove('add-to-cart-animation');
                }, 500);

                // Create and show "added to cart" message
                showAddedToCartMessage(this, name);

                // Add item to cart
                addToCart(id, name, price);

                // Update cart count with animation
                cartCount.classList.add('pulse');
                setTimeout(() => {
                    cartCount.classList.remove('pulse');
                }, 500);
            });
        });

        // Show "Added to Cart" message that moves to cart
        function showAddedToCartMessage(button, messageText) {
            // Create message element
            const message = document.createElement('div');
            message.className = 'added-to-cart-message';
            message.innerHTML = `
                <span>${messageText}</span>
                <i class="fas fa-check"></i>
            `;

            // Style the message
            message.style.cssText = `
                position: fixed;
                background: #4CAF50;
                color: white;
                padding: 12px 20px;
                border-radius: 4px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 10000;
                display: flex;
                align-items: center;
                gap: 10px;
                font-weight: 500;
                transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                pointer-events: none;
                white-space: nowrap;
            `;

            // Get button position
            const buttonRect = button.getBoundingClientRect();
            const startX = buttonRect.left + window.scrollX;
            const startY = buttonRect.top + window.scrollY;

            // Get cart icon position
            const cartRect = cartIcon.getBoundingClientRect();
            const endX = cartRect.left + window.scrollX + (cartRect.width / 2);
            const endY = cartRect.top + window.scrollY + (cartRect.height / 2);

            // Set initial position
            message.style.left = startX + 'px';
            message.style.top = startY + 'px';

            // Add to document
            document.body.appendChild(message);

            // Force reflow
            message.offsetHeight;

            // Animate to cart
            setTimeout(() => {
                message.style.left = endX + 'px';
                message.style.top = endY + 'px';
                message.style.transform = 'scale(0.5)';
                message.style.opacity = '0.7';
            }, 100);

            // Remove message after animation
            setTimeout(() => {
                if (message.parentNode) {
                    message.parentNode.removeChild(message);
                }
            }, 1000);
        }

        // Add item to cart
        function addToCart(id, name, price) {
            const existingItem = cart.find(item => item.id === id);
    
            if (existingItem) {
                existingItem.quantity += 1;
                total += price;
            } else {
                cart.push({
                id: id,
                name: name,
                price: price,
                quantity: 1
            });
            total += price;
        }
    
        updateCart();
    }

        // Remove item from cart
        function removeFromCart(id) {
            const itemToRemove = cart.find(item => item.id === id);
            if (itemToRemove) {
                total -= itemToRemove.price * itemToRemove.quantity;
            }
            cart = cart.filter(item => item.id !== id);
            updateCart();
        }

        // Update quantity in cart
        function updateQuantity(id, change) {
            const item = cart.find(item => item.id === id);

            if (item) {
                const oldQuantity = item.quantity;
                item.quantity += change;

                if (item.quantity <= 0) {
                    removeFromCart(id);
                } else {
                    const quantityDifference = item.quantity - oldQuantity;
                    total += item.price * quantityDifference;
                    updateCart();
                }
            }
        }

        // Update cart display
        function updateCart() {
            // Update cart count
            const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = itemCount;

            // Update cart items
            cartItems.innerHTML = '';

            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="empty-cart">
                        <i class="fas fa-shopping-cart"></i>
                        <p>Your cart is empty</p>
                    </div>
                `;
            } else {
                total = 0;

                cart.forEach(item => {
                    total += item.price * item.quantity;

                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item';
                    cartItem.innerHTML = `
                        <div class="cart-item-image">
                            <i class="fas fa-${getProductIcon(item.id)}"></i>
                        </div>
                        <div class="cart-item-details">
                            <h4>${item.name}</h4>
                            <div class="cart-item-price">${item.price.toFixed(2)} DH</div>
                            <div class="cart-item-quantity">
                                <button class="quantity-btn minus" data-id="${item.id}">-</button>
                                <span class="quantity-value">${item.quantity}</span>
                                <button class="quantity-btn plus" data-id="${item.id}">+</button>
                                <button class="remove-item" data-id="${item.id}">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    `;
                    
                    cartItems.appendChild(cartItem);
                });

                // Add event listeners to quantity buttons
                document.querySelectorAll('.quantity-btn.minus').forEach(button => {
                    button.addEventListener('click', function(e) {
                        e.stopPropagation();
                        const id = this.getAttribute('data-id');
                        updateQuantity(id, -1);
                    });
                });

                document.querySelectorAll('.quantity-btn.plus').forEach(button => {
                    button.addEventListener('click', function(e) {
                        e.stopPropagation();
                        const id = this.getAttribute('data-id');
                        updateQuantity(id, 1);
                    });
                });

                // Delete confirmation for remove buttons
                document.querySelectorAll('.remove-item').forEach(button => {
                    button.addEventListener('click', function(e) {
                        e.stopPropagation();
                        const id = this.getAttribute('data-id');
                        showDeleteConfirmation(id);
                    });
                });
            }

            // Update total
            cartTotal.textContent = `${total.toFixed(2)} DH`;
        }

        // Get product icon based on ID
        function getProductIcon(id) {
            switch(id) {
                case '1': return 'headphones';
                case '2': return 'mobile-alt';
                case '3': return 'laptop';
                case '4': return 'clock';
                case '5': return 'headphones';
                case '6': return 'laptop';
                default: return 'box';
            }
        }

        // Wishlist Toggle (original buttons)
        const wishlistButtons = document.querySelectorAll('.wishlist');

        wishlistButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.stopPropagation(); // Prevent triggering card click

                const icon = this.querySelector('i');

                if (icon.classList.contains('far')) {
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                    icon.style.color = '#ff3c00';

                    // Add animation
                    this.style.animation = 'heartBeat 0.5s';
                    setTimeout(() => {
                        this.style.animation = '';
                    }, 500);
                } else {
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                    icon.style.color = '';
                }
            });
        });

        // Newsletter Form Submission
        const newsletterForm = document.querySelector('.newsletter-form');

        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');

            if (emailInput.value) {
                // Show success message
                const originalButtonText = this.querySelector('button').textContent;
                this.querySelector('button').textContent = 'Subscribed!';
                this.querySelector('button').style.backgroundColor = '#4CAF50';

                setTimeout(() => {
                    this.querySelector('button').textContent = originalButtonText;
                    this.querySelector('button').style.backgroundColor = '';
                    emailInput.value = '';
                }, 2000);
            }
        });

        // Scroll animations
        function checkScroll() {
            const elements = document.querySelectorAll('.product-card, .category-card');

            elements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                const windowHeight = window.innerHeight;

                if (elementTop < windowHeight - 100) {
                    element.style.animationPlayState = 'running';
                }
            });
        }

        // Add CSS for responsive design and animations
        const style = document.createElement('style');
        style.textContent = `
            @keyframes heartBeat {
                0% { transform: scale(1); }
                25% { transform: scale(1.3); }
                50% { transform: scale(1); }
                75% { transform: scale(1.3); }
                100% { transform: scale(1); }
            }

            .add-to-cart-animation {
                animation: addToCartAnimation 0.5s ease;
            }

            @keyframes addToCartAnimation {
                0% { transform: scale(1); }
                50% { transform: scale(1.1); }
                100% { transform: scale(1); }
            }

            /* Mobile Responsive Styles for Quick View */
            @media (max-width: 768px) {
                #quick-view-product-details {
                    flex-direction: column !important;
                }

                .product-image-large {
                    min-height: 250px !important;
                    margin-bottom: 1.5rem;
                }

                .specs-list {
                    columns: 1 !important;
                }

                .quick-view-actions {
                    flex-direction: column !important;
                    align-items: stretch !important;
                }

                .quantity-selector {
                    justify-content: center !important;
                    margin-bottom: 1rem !important;
                }

                .add-to-cart-quick-view {
                    min-width: 100% !important;
                    margin-bottom: 1rem;
                }

                .wishlist-quick-view {
                    align-self: center;
                }
            }

            @media (max-width: 576px) {
                .explore-products-grid {
                    grid-template-columns: 1fr !important;
                }

                .quick-view-content {
                    width: 95% !important;
                    margin: 1rem;
                }

                .product-title {
                    font-size: 1.5rem !important;
                }

                .product-price-large {
                    font-size: 1.5rem !important;
                }
            }

            /* Hide background elements when modals are open */
            body.modal-open {
                overflow: hidden;
            }

            body.modal-open header,
            body.modal-open section,
            body.modal-open footer {
                filter: blur(3px);
                pointer-events: none;
            }
        `;
        document.head.appendChild(style);
        
        // Add modal open class to body when modals are open
        function handleModalOpen() {
            if (quickViewModal.style.display === 'flex' || 
                exploreModal.style.display === 'flex' || 
                deleteConfirmModal.style.display === 'flex') {
                document.body.classList.add('modal-open');
            } else {
                document.body.classList.remove('modal-open');
            }
        }

        // Observe modal state changes
        const modalObserver = new MutationObserver(handleModalOpen);
        [quickViewModal, exploreModal, deleteConfirmModal].forEach(modal => {
            modalObserver.observe(modal, { attributes: true, attributeFilter: ['style'] });
        });

        window.addEventListener('scroll', checkScroll);
        window.addEventListener('load', checkScroll);
        
    // -------------------------------------------------------------------Part of confirmation order---------------------------------------------------------------------
    
    // Checkout Process - Optimized Version
    const checkoutBtn = document.querySelector('.checkout-btn');
    
    // Create optimized checkout modal with smooth animations
    const checkoutModal = createCheckoutModal();
    document.body.appendChild(checkoutModal);

    // State management
    const checkoutState = {
        currentStep: 1,
        personalInfo: {},
        paymentMethod: 'cash',
        creditCardInfo: {},
        orderNumber: null,
        orderItems: [], // Store cart items for confirmation
        orderTotal: 0   // Store total for confirmation
    };

    // Initialize checkout functionality
    initCheckout();

    function createCheckoutModal() {
        const modal = document.createElement('div');
        modal.id = 'checkout-modal';
        modal.className = 'checkout-modal';
        modal.innerHTML = `
            <div class="checkout-overlay"></div>
            <div class="checkout-container">
                ${createCheckoutHeader()}
                ${createProgressSteps()}
                ${createCheckoutContent()}
            </div>
        `;
        return modal;
    }

    function createCheckoutHeader() {
        return `
            <div class="checkout-header">
                <h2>Checkout</h2>
                <button class="close-checkout">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
    }

    function createProgressSteps() {
        return `
            <div class="checkout-progress">
                <div class="progress-steps">
                    ${[1, 2, 3, 4].map(step => `
                        <div class="progress-step" data-step="${step}">
                            <div class="step-circle">${step}</div>
                            <span class="step-label">${['Information', 'Payment', 'Review', 'Confirmation'][step-1]}</span>
                        </div>
                    `).join('')}
                    <div class="progress-line"></div>
                    <div class="progress-line-active"></div>
                </div>
            </div>
        `;
    }

    function createCheckoutContent() {
        return `
            <div class="checkout-content">
                ${createStep1()}
                ${createStep2()}
                ${createStep3()}
                ${createStep4()}
            </div>
        `;
    }

    function createStep1() {
        return `
            <div class="checkout-step active" id="step-1">
                <div class="step-header">
                    <i class="fas fa-user-circle"></i>
                    <h3>Personal Information</h3>
                </div>
                <form class="personal-info-form fade-in">
                    <div class="form-grid">
                        <div class="form-group">
                            <label>First Name *</label>
                            <input type="text" id="first-name" required>
                        </div>
                        <div class="form-group">
                            <label>Last Name *</label>
                            <input type="text" id="last-name" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Email *</label>
                        <input type="email" id="email" required>
                    </div>
                    <div class="form-group">
                        <label>Phone *</label>
                        <input type="tel" id="phone" required>
                    </div>
                    <div class="form-group">
                        <label>Address *</label>
                        <textarea id="address" required rows="3"></textarea>
                    </div>
                    <div class="form-grid triple">
                        <div class="form-group">
                            <label>City *</label>
                            <input type="text" id="city" required>
                        </div>
                        <div class="form-group">
                            <label>State *</label>
                            <input type="text" id="state" required>
                        </div>
                        <div class="form-group">
                            <label>ZIP Code *</label>
                            <input type="text" id="zip-code" required>
                        </div>
                    </div>
                    <div class="step-actions">
                        <button type="button" class="btn-secondary cancel-checkout">Cancel</button>
                        <button type="button" class="btn-primary next-step" data-next="2">
                            Continue to Payment
                            <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                </form>
            </div>
        `;
    }

    function createStep2() {
        return `
            <div class="checkout-step" id="step-2">
                <div class="step-header">
                    <i class="fas fa-credit-card"></i>
                    <h3>Payment Method</h3>
                </div>
                <div class="payment-methods slide-in">
                    <div class="payment-option selected" data-value="cash">
                        <input type="radio" id="cash-delivery" name="payment" value="cash" checked>
                        <label for="cash-delivery">
                            <i class="fas fa-money-bill-wave"></i>
                            <div>
                                <div class="payment-title">Cash on Delivery</div>
                                <div class="payment-desc">Pay when you receive your order</div>
                            </div>
                        </label>
                    </div>
                    <div class="payment-option" data-value="credit">
                        <input type="radio" id="credit-card" name="payment" value="credit">
                        <label for="credit-card">
                            <i class="fas fa-credit-card"></i>
                            <div>
                                <div class="payment-title">Credit Card</div>
                                <div class="payment-desc">Secure online payment</div>
                            </div>
                        </label>
                    </div>
                </div>
                
                <div class="credit-card-form">
                    <h4>Credit Card Information</h4>
                    <div class="form-group">
                        <label>Card Number *</label>
                        <input type="text" id="card-number" placeholder="1234 5678 9012 3456">
                    </div>
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Expiry Date *</label>
                            <input type="text" id="expiry-date" placeholder="MM/YY">
                        </div>
                        <div class="form-group">
                            <label>CVV *</label>
                            <input type="text" id="cvv" placeholder="123">
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Cardholder Name *</label>
                        <input type="text" id="cardholder-name" placeholder="John Doe">
                    </div>
                </div>
                
                <div class="step-actions">
                    <button type="button" class="btn-secondary prev-step" data-prev="1">
                        <i class="fas fa-arrow-left"></i>
                        Back
                    </button>
                    <button type="button" class="btn-primary next-step" data-next="3">
                        Continue to Review
                        <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;
    }

    function createStep3() {
        return `
            <div class="checkout-step" id="step-3">
                <div class="step-header">
                    <i class="fas fa-clipboard-check"></i>
                    <h3>Review Your Order</h3>
                </div>
                
                <div class="review-section slide-in">
                    <h4>Personal Information</h4>
                    <div id="review-personal" class="review-content"></div>
                </div>
                
                <div class="review-section slide-in" style="animation-delay: 0.1s">
                    <h4>Payment Method</h4>
                    <div id="review-payment" class="review-content"></div>
                </div>
                
                <div class="review-section slide-in" style="animation-delay: 0.2s">
                    <h4>Order Summary</h4>
                    <div id="review-items" class="review-items"></div>
                    <div class="review-total">
                        Total: <span id="review-total">DH0.00</span>
                    </div>
                </div>
                
                <div class="step-actions">
                    <button type="button" class="btn-secondary prev-step" data-prev="2">
                        <i class="fas fa-arrow-left"></i>
                        Back
                    </button>
                    <button type="button" class="btn-success next-step" data-next="4">
                        <i class="fas fa-check"></i>
                        Confirm Order
                    </button>
                </div>
            </div>
        `;
    }

    function createStep4() {
        return `
            <div class="checkout-step" id="step-4">
                <div class="confirmation-content">
                    <div class="confirmation-icon">
                        <i class="fas fa-check-circle"></i>
                    </div>
                    <h3 id="confirmation-title">Order Confirmed!</h3>
                    <p class="confirmation-message">
                        Thank you for your purchase. Your order has been successfully placed and will be delivered soon.
                    </p>
                    
                    <div class="order-details">
                        <h4>Order Details</h4>
                        
                        <div class="detail-section">
                            <h5>Customer Information</h5>
                            <div id="confirmation-personal" class="detail-content"></div>
                        </div>
                        
                        <div class="detail-section">
                            <h5>Payment Method</h5>
                            <div id="confirmation-payment" class="detail-content"></div>
                        </div>
                        
                        <div class="detail-section">
                            <h5>Order Items</h5>
                            <div id="confirmation-items" class="order-items"></div>
                            <div class="order-total">
                                Total: <span id="confirmation-total">DH0.00</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="delivery-info">
                        <i class="fas fa-shipping-fast"></i>
                        <strong>Estimated Delivery:</strong> 3-5 business days
                    </div>
                    
                    <div class="confirmation-actions">
                        <button type="button" class="btn-primary close-checkout-confirm">
                            Continue Shopping
                        </button>
                        <button type="button" class="btn-secondary print-receipt">
                            <i class="fas fa-print"></i>
                            Print Receipt
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    function initCheckout() {
        // Event listeners
        checkoutBtn.addEventListener('click', openCheckout);
        
        // Close modal
        checkoutModal.querySelector('.close-checkout').addEventListener('click', closeCheckout);
        checkoutModal.querySelector('.checkout-overlay').addEventListener('click', closeCheckout);
        
        // Navigation
        checkoutModal.querySelectorAll('.next-step').forEach(btn => {
            btn.addEventListener('click', handleNextStep);
        });
        
        checkoutModal.querySelectorAll('.prev-step').forEach(btn => {
            btn.addEventListener('click', handlePrevStep);
        });
        
        // Cancel
        checkoutModal.querySelector('.cancel-checkout').addEventListener('click', closeCheckout);
        
        // Payment method toggle
        checkoutModal.querySelectorAll('.payment-option').forEach(option => {
            option.addEventListener('click', handlePaymentOptionClick);
        });
        
        // Print receipt
        checkoutModal.querySelector('.print-receipt').addEventListener('click', printReceipt);
        
        // Continue shopping from confirmation - FIXED: Added separate handler
        checkoutModal.querySelector('.close-checkout-confirm').addEventListener('click', closeCheckoutAndReset);
        
        // Add CSS styles
        addCheckoutStyles();
    }

    function openCheckout() {
        if (cart.length === 0) {
            showNotification('Your cart is empty!', 'error');
            return;
        }
        
        checkoutModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Animate in
        setTimeout(() => {
            checkoutModal.classList.add('active');
        }, 50);
        
        resetCheckout();
    }

    function closeCheckout() {
        checkoutModal.classList.remove('active');
        setTimeout(() => {
            checkoutModal.style.display = 'none';
            document.body.style.overflow = '';
            resetCheckout();
        }, 300);
    }

    // FIXED: New function to close checkout and return to main page
    function closeCheckoutAndReset() {
        checkoutModal.classList.remove('active');
        setTimeout(() => {
            checkoutModal.style.display = 'none';
            document.body.style.overflow = '';
            
            // Scroll to top of main page
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            // Reset checkout state
            resetCheckout();
        }, 300);
    }

    function resetCheckout() {
        checkoutState.currentStep = 1;
        checkoutState.personalInfo = {};
        checkoutState.paymentMethod = 'cash';
        checkoutState.creditCardInfo = {};
        checkoutState.orderNumber = null;
        checkoutState.orderItems = [];
        checkoutState.orderTotal = 0;
        
        updateProgress();
        showStep(1);
        
        // Reset form
        checkoutModal.querySelector('.personal-info-form').reset();
        checkoutModal.querySelector('#cash-delivery').checked = true;
        checkoutModal.querySelector('.credit-card-form').style.display = 'none';
        
        // Reset payment option selection
        checkoutModal.querySelectorAll('.payment-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        checkoutModal.querySelector('.payment-option[data-value="cash"]').classList.add('selected');
    }

    function handleNextStep(e) {
        e.preventDefault();
        const nextStep = parseInt(e.target.closest('.next-step').dataset.next);
        
        if (!validateCurrentStep()) {
            return;
        }
        
        // Save data before moving to next step
        if (checkoutState.currentStep === 1) {
            savePersonalInfo();
        } else if (checkoutState.currentStep === 2) {
            savePaymentInfo();
        } else if (checkoutState.currentStep === 3) {
            // FIXED: Save order items and total before completing order
            saveOrderData();
            completeOrder();
        }
        
        showStep(nextStep);
    }

    function handlePrevStep(e) {
        e.preventDefault();
        const prevStep = parseInt(e.target.closest('.prev-step').dataset.prev);
        showStep(prevStep);
    }

    function handlePaymentOptionClick(e) {
        const option = e.currentTarget;
        const value = option.dataset.value;
        
        checkoutState.paymentMethod = value;
        checkoutModal.querySelector('.credit-card-form').style.display = 
            value === 'credit' ? 'block' : 'none';
        
        // Update visual selection
        checkoutModal.querySelectorAll('.payment-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        option.classList.add('selected');
    }

    function validateCurrentStep() {
        switch (checkoutState.currentStep) {
            case 1:
                return validatePersonalInfo();
            case 2:
                return validatePaymentInfo();
            default:
                return true;
        }
    }

    function validatePersonalInfo() {
        const fields = [
            { id: 'first-name', name: 'First Name' },
            { id: 'last-name', name: 'Last Name' },
            { id: 'email', name: 'Email' },
            { id: 'phone', name: 'Phone' },
            { id: 'address', name: 'Address' },
            { id: 'city', name: 'City' },
            { id: 'state', name: 'State' },
            { id: 'zip-code', name: 'ZIP Code' }
        ];

        let isValid = true;

        fields.forEach(field => {
            const input = checkoutModal.querySelector(`#${field.id}`);
            const value = input.value.trim();
            
            if (!value) {
                markFieldInvalid(input, `${field.name} is required`);
                isValid = false;
            } else {
                markFieldValid(input);
            }
        });

        if (!isValid) {
            showNotification('Please fill all required fields', 'error');
        }

        return isValid;
    }

    function savePersonalInfo() {
        const fields = [
            'first-name', 'last-name', 'email', 'phone', 
            'address', 'city', 'state', 'zip-code'
        ];

        fields.forEach(fieldId => {
            const input = checkoutModal.querySelector(`#${fieldId}`);
            const key = fieldId.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
            checkoutState.personalInfo[key] = input.value.trim();
        });
        
        console.log('Personal info saved:', checkoutState.personalInfo);
    }

    function validatePaymentInfo() {
        if (checkoutState.paymentMethod === 'cash') {
            return true;
        }

        const fields = [
            { id: 'card-number', name: 'Card Number' },
            { id: 'expiry-date', name: 'Expiry Date' },
            { id: 'cvv', name: 'CVV' },
            { id: 'cardholder-name', name: 'Cardholder Name' }
        ];

        let isValid = true;

        fields.forEach(field => {
            const input = checkoutModal.querySelector(`#${field.id}`);
            const value = input.value.trim();
            
            if (!value) {
                markFieldInvalid(input, `${field.name} is required`);
                isValid = false;
            } else {
                markFieldValid(input);
            }
        });

        if (!isValid) {
            showNotification('Please complete payment information', 'error');
        }

        return isValid;
    }

    function savePaymentInfo() {
        if (checkoutState.paymentMethod === 'credit') {
            const fields = [
                'card-number', 'expiry-date', 'cvv', 'cardholder-name'
            ];

            fields.forEach(fieldId => {
                const input = checkoutModal.querySelector(`#${fieldId}`);
                const key = fieldId.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
                checkoutState.creditCardInfo[key] = input.value.trim();
            });
        }
        
        console.log('Payment info saved:', {
            method: checkoutState.paymentMethod,
            creditCard: checkoutState.creditCardInfo
        });
    }

    // FIXED: Save order items and total before completing order
    function saveOrderData() {
        // Save current cart items and total to state
        checkoutState.orderItems = [...cart];
        checkoutState.orderTotal = total;
        
        console.log('Order data saved:', {
            items: checkoutState.orderItems,
            total: checkoutState.orderTotal
        });
    }

    function markFieldInvalid(input, message) {
        input.style.borderColor = '#ff3c00';
        input.style.background = '#fff5f5';
        
        // Remove existing error
        let errorElement = input.parentNode.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            input.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }

    function markFieldValid(input) {
        input.style.borderColor = '#4CAF50';
        input.style.background = '#f8fff8';
        
        // Remove error message
        const errorElement = input.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }

    function showStep(stepNumber) {
        // Hide all steps
        checkoutModal.querySelectorAll('.checkout-step').forEach(step => {
            step.classList.remove('active');
        });
        
        // Show current step with animation
        const currentStep = checkoutModal.querySelector(`#step-${stepNumber}`);
        currentStep.classList.add('active');
        
        checkoutState.currentStep = stepNumber;
        updateProgress();
        
        // Update step-specific content
        if (stepNumber === 3) {
            updateReviewStep();
        } else if (stepNumber === 4) {
            updateConfirmationStep();
        }
    }

    function updateProgress() {
        const steps = checkoutModal.querySelectorAll('.progress-step');
        const progressLine = checkoutModal.querySelector('.progress-line-active');
        
        steps.forEach((step, index) => {
            const stepCircle = step.querySelector('.step-circle');
            if (index + 1 <= checkoutState.currentStep) {
                stepCircle.classList.add('active');
            } else {
                stepCircle.classList.remove('active');
            }
        });
        
        // Animate progress line
        const progressPercentage = ((checkoutState.currentStep - 1) / 3) * 100;
        progressLine.style.width = `${progressPercentage}%`;
    }

    function updateReviewStep() {
        console.log('Updating review step with:', checkoutState);
        
        // Personal info
        const personalReview = checkoutModal.querySelector('#review-personal');
        if (checkoutState.personalInfo.firstName) {
            personalReview.innerHTML = `
                <div><strong>Name:</strong> ${checkoutState.personalInfo.firstName} ${checkoutState.personalInfo.lastName}</div>
                <div><strong>Email:</strong> ${checkoutState.personalInfo.email}</div>
                <div><strong>Phone:</strong> ${checkoutState.personalInfo.phone}</div>
                <div><strong>Address:</strong> ${checkoutState.personalInfo.address}, ${checkoutState.personalInfo.city}, ${checkoutState.personalInfo.state} ${checkoutState.personalInfo.zipCode}</div>
            `;
        } else {
            personalReview.innerHTML = '<div style="color: #ff3c00;">No personal information provided</div>';
        }
        
        // Payment info
        const paymentReview = checkoutModal.querySelector('#review-payment');
        if (checkoutState.paymentMethod === 'cash') {
            paymentReview.innerHTML = `
                <div><strong>Method:</strong> Cash on Delivery</div>
                <div><strong>Payment:</strong> Pay upon delivery</div>
            `;
        } else {
            paymentReview.innerHTML = `
                <div><strong>Method:</strong> Credit Card</div>
                <div><strong>Card:</strong> **** ${checkoutState.creditCardInfo.cardNumber?.slice(-4) || '****'}</div>
                <div><strong>Expires:</strong> ${checkoutState.creditCardInfo.expiryDate || '**/**'}</div>
            `;
        }
        
        // Order items - FIXED: Use current cart data
        updateOrderItems('#review-items', '#review-total', cart, total);
    }

    function updateConfirmationStep() {
        console.log('Updating confirmation step with saved order data:', checkoutState);
        
        // Generate order number
        if (!checkoutState.orderNumber) {
            checkoutState.orderNumber = 'ORD-' + Date.now().toString().slice(-8);
        }
        
        // Update title with order number
        const title = checkoutModal.querySelector('#confirmation-title');
        title.innerHTML = `Order Confirmed! <br><small>Order #${checkoutState.orderNumber}</small>`;
        
        // Personal info
        const personalConfirmation = checkoutModal.querySelector('#confirmation-personal');
        if (checkoutState.personalInfo.firstName) {
            personalConfirmation.innerHTML = `
                <div><strong>Name:</strong> ${checkoutState.personalInfo.firstName} ${checkoutState.personalInfo.lastName}</div>
                <div><strong>Email:</strong> ${checkoutState.personalInfo.email}</div>
                <div><strong>Phone:</strong> ${checkoutState.personalInfo.phone}</div>
                <div><strong>Delivery Address:</strong> ${checkoutState.personalInfo.address}, ${checkoutState.personalInfo.city}, ${checkoutState.personalInfo.state} ${checkoutState.personalInfo.zipCode}</div>
            `;
        } else {
            personalConfirmation.innerHTML = '<div style="color: #ff3c00;">No personal information provided</div>';
        }
        
        // Payment info
        const paymentConfirmation = checkoutModal.querySelector('#confirmation-payment');
        if (checkoutState.paymentMethod === 'cash') {
            paymentConfirmation.innerHTML = `
                <div><strong>Method:</strong> Cash on Delivery</div>
                <div><strong>Status:</strong> Pending</div>
            `;
        } else {
            paymentConfirmation.innerHTML = `
                <div><strong>Method:</strong> Credit Card</div>
                <div><strong>Card:</strong> **** ${checkoutState.creditCardInfo.cardNumber?.slice(-4) || '****'}</div>
                <div><strong>Expires:</strong> ${checkoutState.creditCardInfo.expiryDate || '**/**'}</div>
                <div><strong>Status:</strong> Payment Processed</div>
            `;
        }
        
        // Order items - FIXED: Use saved order data instead of current cart (which is now empty)
        updateOrderItems('#confirmation-items', '#confirmation-total', checkoutState.orderItems, checkoutState.orderTotal);
    }

    // FIXED: Updated function to accept items and total as parameters
    function updateOrderItems(containerSelector, totalSelector, items, orderTotal) {
        const container = checkoutModal.querySelector(containerSelector);
        const totalElement = checkoutModal.querySelector(totalSelector);
        
        container.innerHTML = '';
        
        if (items && items.length > 0) {
            items.forEach(item => {
                const itemElement = document.createElement('div');
                itemElement.className = 'order-item';
                itemElement.innerHTML = `
                    <div class="item-info">
                        <div class="item-name">${item.name}</div>
                        <div class="item-quantity">Quantity: ${item.quantity} × DH${item.price.toFixed(2)}</div>
                    </div>
                    <div class="item-total">DH${(item.price * item.quantity).toFixed(2)}</div>
                `;
                container.appendChild(itemElement);
            });
        } else {
            container.innerHTML = '<div style="color: #ff3c00; text-align: center; padding: 1rem;">No items in order</div>';
        }
        
        totalElement.textContent = `DH${orderTotal.toFixed(2)}`;
    }

    function completeOrder() {
        console.log('Completing order with final state:', checkoutState);
        
        // Clear cart after saving order data
        cart = [];
        total = 0;
        updateCart();
        
        // Close cart panel
        cartPanel.classList.remove('active');
        
        showNotification('Order placed successfully!', 'success');
        
        // Log order details for debugging
        console.log('Order completed:', {
            orderNumber: checkoutState.orderNumber,
            personalInfo: checkoutState.personalInfo,
            paymentMethod: checkoutState.paymentMethod,
            items: checkoutState.orderItems,
            total: checkoutState.orderTotal
        });
    }

    function printReceipt() {
        window.print();
    }

    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check' : 'exclamation'}-circle"></i>
            <span>${message}</span>
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => notification.classList.add('show'), 10);
        
        // Remove after delay
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    function addCheckoutStyles() {
        const styles = `
            <style>
                /* Checkout Modal Styles */
                .checkout-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0,0,0,0.8);
                    display: none;
                    z-index: 5000;
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }
                
                .checkout-modal.active {
                    opacity: 1;
                }
                
                .checkout-overlay {
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                }
                
                .checkout-container {
                    position: relative;
                    background: white;
                    width: 100%;
                    height: 100%;
                    max-width: 900px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    transform: translateY(20px);
                    transition: transform 0.3s ease;
                }
                
                .checkout-modal.active .checkout-container {
                    transform: translateY(0);
                }
                
                /* Header */
                .checkout-header {
                    background: var(--primary-black);
                    color: white;
                    padding: 1.5rem 2rem;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    position: sticky;
                    top: 0;
                    z-index: 10;
                }
                
                .checkout-header h2 {
                    font-size: 1.8rem;
                    margin: 0;
                }
                
                .close-checkout {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 1.5rem;
                    cursor: pointer;
                    padding: 0.5rem;
                    border-radius: 4px;
                    transition: background 0.3s;
                }
                
                .close-checkout:hover {
                    background: rgba(255,255,255,0.1);
                }
                
                /* Progress Steps */
                .checkout-progress {
                    background: var(--secondary-white);
                    padding: 1.5rem 2rem;
                    border-bottom: 1px solid #eee;
                }
                
                .progress-steps {
                    display: flex;
                    justify-content: space-between;
                    max-width: 600px;
                    margin: 0 auto;
                    position: relative;
                }
                
                .progress-step {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    z-index: 2;
                }
                
                .step-circle {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: #ddd;
                    color: #666;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-weight: 600;
                    margin-bottom: 0.5rem;
                    transition: all 0.3s ease;
                }
                
                .step-circle.active {
                    background: var(--accent-color);
                    color: white;
                    transform: scale(1.1);
                }
                
                .step-label {
                    font-size: 0.9rem;
                    font-weight: 500;
                }
                
                .progress-line {
                    position: absolute;
                    top: 20px;
                    left: 20px;
                    right: 20px;
                    height: 3px;
                    background: #ddd;
                    z-index: 1;
                }
                
                .progress-line-active {
                    position: absolute;
                    top: 20px;
                    left: 20px;
                    width: 0%;
                    height: 3px;
                    background: var(--accent-color);
                    z-index: 1;
                    transition: width 0.5s ease;
                }
                
                /* Content */
                .checkout-content {
                    flex: 1;
                    padding: 2rem;
                    overflow-y: auto;
                }
                
                .checkout-step {
                    display: none;
                    max-width: 600px;
                    margin: 0 auto;
                }
                
                .checkout-step.active {
                    display: block;
                    animation: fadeInUp 0.5s ease;
                }
                
                .step-header {
                    display: flex;
                    align-items: center;
                    margin-bottom: 2rem;
                    gap: 1rem;
                }
                
                .step-header i {
                    font-size: 2rem;
                    color: var(--accent-color);
                }
                
                .step-header h3 {
                    font-size: 1.5rem;
                    margin: 0;
                }
                
                /* Forms */
                .form-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 1rem;
                    margin-bottom: 1rem;
                }
                
                .form-grid.triple {
                    grid-template-columns: 1fr 1fr 1fr;
                }
                
                .form-group {
                    margin-bottom: 1rem;
                }
                
                .form-group label {
                    display: block;
                    margin-bottom: 0.5rem;
                    font-weight: 500;
                }
                
                .form-group input,
                .form-group textarea {
                    width: 100%;
                    padding: 0.8rem;
                    border: 1px solid #ddd;
                    border-radius: 8px;
                    transition: all 0.3s ease;
                    font-size: 1rem;
                }
                
                .form-group input:focus,
                .form-group textarea:focus {
                    outline: none;
                    border-color: var(--accent-color);
                    box-shadow: 0 0 0 3px rgba(255, 60, 0, 0.1);
                }
                
                .error-message {
                    color: #ff3c00;
                    font-size: 0.8rem;
                    margin-top: 0.25rem;
                    display: none;
                }
                
                /* Payment Options */
                .payment-methods {
                    margin-bottom: 2rem;
                }
                
                .payment-option {
                    margin-bottom: 1rem;
                    padding: 1.5rem;
                    border: 2px solid #ddd;
                    border-radius: 12px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }
                
                .payment-option:hover {
                    border-color: var(--accent-color);
                }
                
                .payment-option.selected {
                    border-color: var(--accent-color);
                    background: rgba(255, 60, 0, 0.05);
                }
                
                .payment-option input {
                    display: none;
                }
                
                .payment-option label {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    cursor: pointer;
                    margin: 0;
                }
                
                .payment-option i {
                    font-size: 1.5rem;
                    color: var(--accent-color);
                }
                
                .payment-title {
                    font-weight: 600;
                    margin-bottom: 0.25rem;
                }
                
                .payment-desc {
                    font-size: 0.9rem;
                    color: #666;
                }
                
                .credit-card-form {
                    display: none;
                    background: #f9f9f9;
                    padding: 1.5rem;
                    border-radius: 12px;
                    margin-bottom: 2rem;
                    animation: slideDown 0.3s ease;
                }
                
                /* Review Sections */
                .review-section {
                    background: #f9f9f9;
                    padding: 1.5rem;
                    border-radius: 12px;
                    margin-bottom: 2rem;
                }
                
                .review-section h4 {
                    margin-bottom: 1rem;
                    color: var(--primary-black);
                }
                
                .review-content {
                    line-height: 1.6;
                }
                
                .review-items {
                    margin-bottom: 1rem;
                }
                
                .order-item {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 0.5rem;
                    padding: 0.5rem 0;
                    border-bottom: 1px solid #eee;
                }
                
                .item-name {
                    font-weight: 500;
                }
                
                .item-quantity {
                    font-size: 0.9rem;
                    color: #666;
                }
                
                .item-total {
                    font-weight: 600;
                }
                
                .review-total,
                .order-total {
                    border-top: 1px solid #ddd;
                    padding-top: 1rem;
                    font-size: 1.2rem;
                    font-weight: 600;
                }
                
                /* Confirmation */
                .confirmation-content {
                    text-align: center;
                    padding: 2rem 1rem;
                }
                
                .confirmation-icon {
                    font-size: 4rem;
                    color: #4CAF50;
                    margin-bottom: 1rem;
                }
                
                .confirmation-message {
                    margin-bottom: 2rem;
                    color: #666;
                    font-size: 1.1rem;
                }
                
                .order-details {
                    background: #f9f9f9;
                    padding: 1.5rem;
                    border-radius: 12px;
                    margin-bottom: 2rem;
                    text-align: left;
                }
                
                .order-details h4 {
                    text-align: center;
                    margin-bottom: 1.5rem;
                }
                
                .detail-section {
                    margin-bottom: 1.5rem;
                }
                
                .detail-section h5 {
                    color: var(--accent-color);
                    margin-bottom: 0.5rem;
                }
                
                .delivery-info {
                    background: #e8f5e8;
                    padding: 1rem;
                    border-radius: 8px;
                    margin-bottom: 2rem;
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                
                /* Buttons */
                .step-actions,
                .confirmation-actions {
                    display: flex;
                    justify-content: space-between;
                    gap: 1rem;
                }
                
                .btn-primary,
                .btn-secondary,
                .btn-success {
                    padding: 1rem 2rem;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-weight: 600;
                    font-size: 1rem;
                    transition: all 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                }
                
                .btn-primary {
                    background: var(--accent-color);
                    color: white;
                }
                
                .btn-primary:hover {
                    background: #e03500;
                    transform: translateY(-2px);
                }
                
                .btn-secondary {
                    background: #f0f0f0;
                    color: var(--primary-black);
                }
                
                .btn-secondary:hover {
                    background: #e0e0e0;
                }
                
                .btn-success {
                    background: #4CAF50;
                    color: white;
                }
                
                .btn-success:hover {
                    background: #45a049;
                    transform: translateY(-2px);
                }
                
                /* Animations */
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                @keyframes slideDown {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                
                .fade-in {
                    animation: fadeInUp 0.5s ease;
                }
                
                .slide-in {
                    animation: slideDown 0.5s ease;
                }
                
                /* Notifications */
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: white;
                    padding: 1rem 1.5rem;
                    border-radius: 8px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    z-index: 6000;
                    transform: translateX(100%);
                    transition: transform 0.3s ease;
                }
                
                .notification.show {
                    transform: translateX(0);
                }
                
                .notification.success {
                    border-left: 4px solid #4CAF50;
                }
                
                .notification.error {
                    border-left: 4px solid #ff3c00;
                }
                
                /* Responsive */
                @media (max-width: 768px) {
                    .checkout-container {
                        height: 100vh;
                    }
                    
                    .form-grid {
                        grid-template-columns: 1fr;
                    }
                    
                    .form-grid.triple {
                        grid-template-columns: 1fr;
                    }
                    
                    .step-actions,
                    .confirmation-actions {
                        flex-direction: column;
                    }
                    
                    .progress-steps {
                        gap: 0.5rem;
                        padding: 0 1rem;
                    }
                    
                    .step-label {
                        font-size: 0.75rem;
                    }
                }
                
                @media (max-width: 480px) {
                    .checkout-header {
                        padding: 1rem;
                    }
                    
                    .checkout-content {
                        padding: 1rem;
                    }
                    
                    .payment-option {
                        padding: 1rem;
                    }
                }
            </style>
        `;
        
        document.head.insertAdjacentHTML('beforeend', styles);
    }


    // User Authentication Functionality - For Non-Logged-in Users
    const userIcon = document.getElementById('user-icon');
    const userDropdownGuest = document.getElementById('user-dropdown');
    
    if (userIcon && userDropdownGuest) {
        // Toggle user dropdown for guest users
        userIcon.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdownGuest.classList.toggle('active');
            
            // Close cart panel if open
            if (cartPanel.classList.contains('active')) {
                cartPanel.classList.remove('active');
            }
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!userIcon.contains(e.target) && !userDropdownGuest.contains(e.target)) {
                userDropdownGuest.classList.remove('active');
            }
        });
    }
    
    // Login button click
    loginBtn.addEventListener('click', function() {
        window.location.href = './Authentification/views/login.php';
    });
    
    // Signup button click
    signupBtn.addEventListener('click', function() {
        window.location.href = './Authentification/views/signup.php';
    });
    
    // Mobile login button click
    loginBtnMobile.addEventListener('click', function() {
        window.location.href = './Authentification/views/login.php';
    });
    
    // Mobile signup button click
    signupBtnMobile.addEventListener('click', function() {
        window.location.href = './Authentification/views/signup.php';
    });
    
    
    // Show login/signup in mobile menu when nav is active
    document.getElementById('mobile-menu').addEventListener('click', function() {
        const nav = document.getElementById('main-nav');
        if (nav.classList.contains('active')) {
            mobileUserMenu.classList.add('active');
        } else {
            mobileUserMenu.classList.remove('active');
        }
    });

    

