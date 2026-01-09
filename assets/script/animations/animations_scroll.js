// Professional Electronics Store Animations - FIXED VERSION
document.addEventListener('DOMContentLoaded', function() {
    // Remove any existing opacity/transform that might hide elements
    document.querySelectorAll('.product-card, .category-card').forEach(card => {
        card.style.opacity = '1';
        card.style.transform = 'none';
        card.style.visibility = 'visible';
    });

    // Circuit Board Particle Background
    function createCircuitBackground() {
        // Remove existing canvas if present
        const existingCanvas = document.getElementById('circuit-canvas');
        if (existingCanvas) {
            existingCanvas.remove();
        }

        const canvas = document.createElement('canvas');
        canvas.id = 'circuit-canvas';
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '-1';
        canvas.style.opacity = '0.1';
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        
        resizeCanvas();

        const nodes = [];
        const connections = [];
        const nodeCount = 80;

        // Create nodes
        for (let i = 0; i < nodeCount; i++) {
            nodes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.3,
                radius: Math.random() * 2 + 1,
                pulse: Math.random() * Math.PI * 2
            });
        }

        // Create connections
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x;
                const dy = nodes[i].y - nodes[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 150) {
                    connections.push({
                        node1: i,
                        node2: j,
                        distance: distance,
                        active: false,
                        pulsePhase: Math.random() * Math.PI * 2
                    });
                }
            }
        }

        let animationId;
        function animateCircuit() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Update nodes
            nodes.forEach(node => {
                node.x += node.vx;
                node.y += node.vy;
                node.pulse += 0.05;
                
                // Bounce off walls
                if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
                if (node.y < 0 || node.y > canvas.height) node.vy *= -1;
                
                // Draw nodes
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 60, 0, ${0.5 + Math.sin(node.pulse) * 0.3})`;
                ctx.fill();
            });

            // Draw connections
            connections.forEach(conn => {
                const node1 = nodes[conn.node1];
                const node2 = nodes[conn.node2];
                
                const dx = node1.x - node2.x;
                const dy = node1.y - node2.y;
                const currentDistance = Math.sqrt(dx * dx + dy * dy);
                
                conn.pulsePhase += 0.02;
                const pulse = Math.sin(conn.pulsePhase) * 0.5 + 0.5;
                
                if (currentDistance < 180) {
                    ctx.beginPath();
                    ctx.moveTo(node1.x, node1.y);
                    ctx.lineTo(node2.x, node2.y);
                    ctx.strokeStyle = `rgba(255, 60, 0, ${0.1 + pulse * 0.2})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                    
                    // Draw data packets
                    if (Math.random() < 0.02) {
                        const progress = Math.sin(conn.pulsePhase * 2) * 0.5 + 0.5;
                        const packetX = node1.x + (node2.x - node1.x) * progress;
                        const packetY = node1.y + (node2.y - node1.y) * progress;
                        
                        ctx.beginPath();
                        ctx.arc(packetX, packetY, 2, 0, Math.PI * 2);
                        ctx.fillStyle = 'rgba(255, 60, 0, 0.8)';
                        ctx.fill();
                    }
                }
            });

            animationId = requestAnimationFrame(animateCircuit);
        }

        animateCircuit();

        // Resize handler
        window.addEventListener('resize', function() {
            resizeCanvas();
        });

        // Cleanup function
        return () => {
            cancelAnimationFrame(animationId);
            if (canvas.parentNode) {
                canvas.parentNode.removeChild(canvas);
            }
        };
    }

    // Initialize circuit background
    const cleanupCircuit = createCircuitBackground();

    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes holographicFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
        }
        
        @keyframes techParticleFloat {
            0% { 
                opacity: 0;
                transform: translate(0, 0) scale(0.5);
            }
            50% { 
                opacity: 0.8;
                transform: translate(var(--tx, 0), var(--ty, 0)) scale(1);
            }
            100% { 
                opacity: 0;
                transform: translate(var(--tx, 0), var(--ty, 0)) scale(0.5);
            }
        }
        
        @keyframes binaryFall {
            0% { 
                transform: translateY(-100px);
                opacity: 0;
            }
            10% { 
                opacity: 0.7;
            }
            90% { 
                opacity: 0.7;
            }
            100% { 
                transform: translateY(100vh);
                opacity: 0;
            }
        }
        
        @keyframes energyPulse {
            0% { 
                transform: scale(0.8);
                opacity: 0.8;
            }
            100% { 
                transform: scale(2.5);
                opacity: 0;
            }
        }
        
        .tech-char {
            display: inline-block;
            opacity: 0;
            animation: techCharReveal 0.5s ease-out forwards;
        }
        
        @keyframes techCharReveal {
            0% { 
                opacity: 0;
                transform: translateY(20px);
            }
            100% { 
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    // Holographic Product Display Effect
    function initHolographicEffects() {
        const productCards = document.querySelectorAll('.product-card');
        
        productCards.forEach(card => {
            const productImage = card.querySelector('.product-image');
            
            card.addEventListener('mouseenter', function() {
                // Create holographic glow
                this.style.boxShadow = `
                    0 0 30px rgba(255, 60, 0, 0.3),
                    0 0 60px rgba(255, 107, 0, 0.2),
                    0 0 90px rgba(255, 140, 0, 0.1)
                `;
                
                // Add floating animation
                this.style.animation = 'holographicFloat 3s ease-in-out infinite';
                
                // Create particle effect around product
                if (productImage) {
                    createProductParticles(productImage);
                }
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.boxShadow = '';
                this.style.animation = 'none';
            });
        });
    }

    // Product Particle Effect
    function createProductParticles(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 12; i++) {
            const particle = document.createElement('div');
            particle.className = 'tech-particle';
            
            const angle = Math.random() * Math.PI * 2;
            const distance = 60 + Math.random() * 40;
            const size = 2 + Math.random() * 4;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            particle.style.cssText = `
                position: fixed;
                width: ${size}px;
                height: ${size}px;
                background: linear-gradient(45deg, #ff3c00, #ff6b00);
                border-radius: 50%;
                pointer-events: none;
                z-index: 100;
                left: ${centerX}px;
                top: ${centerY}px;
                animation: techParticleFloat 2s ease-out forwards;
                opacity: 0;
                --tx: ${tx}px;
                --ty: ${ty}px;
            `;
            
            document.body.appendChild(particle);
            
            // Remove particle after animation
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 2000);
        }
    }

    // Initialize holographic effects
    initHolographicEffects();

    // Digital Counter Animation for Prices
    function initPriceCounters() {
        const priceElements = document.querySelectorAll('.product-price');
        
        priceElements.forEach(priceEl => {
            // Make sure prices are immediately visible
            priceEl.style.opacity = '1';
            animatePriceCounter(priceEl);
        });
    }

    function animatePriceCounter(element) {
        const originalText = element.textContent;
        const priceMatch = originalText.match(/([\d.,]+)/);
        
        if (!priceMatch) return;
        
        const price = parseFloat(priceMatch[1].replace(',', ''));
        const currency = originalText.replace(priceMatch[1], '').trim();
        const duration = 1500;
        const startTime = Date.now();
        
        function updateCounter() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            
            const currentValue = price * easeOutQuart;
            element.textContent = `${currency} ${currentValue.toFixed(2)}`;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = originalText;
            }
        }
        
        // Start with 0
        element.textContent = `${currency} 0.00`;
        setTimeout(updateCounter, 100);
    }

    // Initialize price counters
    initPriceCounters();

    // Tech Wave Animation for Section Headers
    function initTechWaveHeaders() {
        const sectionTitles = document.querySelectorAll('.section-title h2');
        
        sectionTitles.forEach(title => {
            // Check if already processed
            if (title.querySelector('.tech-char')) {
                return;
            }
            
            const text = title.textContent;
            title.innerHTML = '';
            
            for (let i = 0; i < text.length; i++) {
                const span = document.createElement('span');
                span.textContent = text[i];
                span.className = 'tech-char';
                span.style.animationDelay = `${i * 0.1}s`;
                title.appendChild(span);
            }
        });
    }

    // Initialize tech wave headers
    initTechWaveHeaders();

    // Binary Rain Effect for Hero Section
    function initBinaryRain() {
        const heroSection = document.querySelector('.hero');
        if (!heroSection) return;
        
        // Remove existing binary rain
        const existingBinary = heroSection.querySelector('.binary-rain');
        if (existingBinary) {
            existingBinary.remove();
        }
        
        const binaryContainer = document.createElement('div');
        binaryContainer.className = 'binary-rain';
        binaryContainer.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            overflow: hidden;
            pointer-events: none;
            z-index: 1;
        `;
        
        heroSection.style.position = 'relative';
        heroSection.appendChild(binaryContainer);
        
        // Create binary streams
        for (let i = 0; i < 20; i++) {
            createBinaryStream(binaryContainer, i * 5);
        }
    }

    function createBinaryStream(container, delay) {
        setTimeout(() => {
            const stream = document.createElement('div');
            stream.className = 'binary-stream';
            stream.style.cssText = `
                position: absolute;
                top: -100px;
                left: ${Math.random() * 100}%;
                color: rgba(255, 60, 0, 0.3);
                font-family: 'Courier New', monospace;
                font-size: ${12 + Math.random() * 8}px;
                white-space: nowrap;
                animation: binaryFall ${8 + Math.random() * 4}s linear infinite;
                animation-delay: ${Math.random() * 2}s;
            `;
            
            // Generate binary sequence
            let binaryText = '';
            for (let i = 0; i < 30; i++) {
                binaryText += Math.round(Math.random()) + ' ';
            }
            stream.textContent = binaryText;
            
            container.appendChild(stream);
        }, delay * 100);
    }

    // Initialize binary rain
    initBinaryRain();

    // Scanning Laser Effect for Category Cards
    function initLaserScan() {
        const categoryCards = document.querySelectorAll('.category-card');
        
        categoryCards.forEach(card => {
            // Check if laser already exists
            if (card.querySelector('.laser-scan')) {
                return;
            }
            
            const laser = document.createElement('div');
            laser.className = 'laser-scan';
            laser.style.cssText = `
                position: absolute;
                top: 0;
                left: -100%;
                width: 100%;
                height: 2px;
                background: linear-gradient(90deg, transparent, #ff3c00, transparent);
                box-shadow: 0 0 10px #ff3c00;
                opacity: 0;
                transition: all 0.5s ease;
            `;
            
            card.style.position = 'relative';
            card.style.overflow = 'hidden';
            card.appendChild(laser);
            
            card.addEventListener('mouseenter', function() {
                laser.style.left = '0%';
                laser.style.opacity = '1';
                
                setTimeout(() => {
                    laser.style.left = '100%';
                    setTimeout(() => {
                        laser.style.left = '-100%';
                        laser.style.opacity = '0';
                    }, 500);
                }, 300);
            });
        });
    }

    // Initialize laser scan
    initLaserScan();

    // Energy Pulse for Add to Cart Buttons
    function initEnergyPulse() {
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        
        addToCartButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Create energy pulse
                const pulse = document.createElement('div');
                pulse.className = 'energy-pulse';
                pulse.style.cssText = `
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    top: 0;
                    left: 0;
                    background: radial-gradient(circle, rgba(255,60,0,0.4) 0%, transparent 70%);
                    border-radius: inherit;
                    animation: energyPulse 0.6s ease-out;
                    pointer-events: none;
                `;
                
                this.style.position = 'relative';
                this.appendChild(pulse);
                
                // Remove pulse after animation
                setTimeout(() => {
                    if (pulse.parentNode) {
                        pulse.parentNode.removeChild(pulse);
                    }
                }, 600);
                
                // Create connection line to cart
                const cartIcon = document.getElementById('cart-icon');
                if (cartIcon) {
                    createEnergyConnection(this, cartIcon);
                }
            });
        });
    }

    function createEnergyConnection(startElement, endElement) {
        const startRect = startElement.getBoundingClientRect();
        const endRect = endElement.getBoundingClientRect();
        
        const connection = document.createElement('div');
        connection.className = 'energy-connection';
        connection.style.cssText = `
            position: fixed;
            pointer-events: none;
            z-index: 1000;
            background: linear-gradient(90deg, #ff3c00, #ff6b00);
            height: 2px;
            border-radius: 1px;
            box-shadow: 0 0 10px rgba(255, 60, 0, 0.8);
            transform-origin: left center;
        `;
        
        const startX = startRect.left + startRect.width / 2;
        const startY = startRect.top + startRect.height / 2;
        const endX = endRect.left + endRect.width / 2;
        const endY = endRect.top + endRect.height / 2;
        
        const length = Math.sqrt(Math.pow(endX - startX, 2) + Math.pow(endY - startY, 2));
        const angle = Math.atan2(endY - startY, endX - startX) * 180 / Math.PI;
        
        connection.style.width = '0px';
        connection.style.left = startX + 'px';
        connection.style.top = startY + 'px';
        connection.style.transform = `rotate(${angle}deg)`;
        
        document.body.appendChild(connection);
        
        // Animate connection
        setTimeout(() => {
            connection.style.width = length + 'px';
            connection.style.transition = 'width 0.5s cubic-bezier(0.23, 1, 0.32, 1)';
        }, 10);
        
        // Remove connection
        setTimeout(() => {
            connection.style.opacity = '0';
            connection.style.transition = 'opacity 0.3s ease';
            
            setTimeout(() => {
                if (connection.parentNode) {
                    connection.parentNode.removeChild(connection);
                }
            }, 300);
        }, 600);
    }

    // Initialize energy pulse
    initEnergyPulse();

    // Scroll to Top Functionality
    function initScrollToTop() {
        const scrollToTopBtn = document.getElementById('scrollToTop');
        if (!scrollToTopBtn) return;
        
        // Show/hide button based on scroll position
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.style.display = 'flex';
                // Add bounce animation when first shown
                if (!scrollToTopBtn.classList.contains('bounce')) {
                    scrollToTopBtn.classList.add('bounce');
                    setTimeout(() => {
                        scrollToTopBtn.classList.remove('bounce');
                    }, 2000);
                }
            } else {
                scrollToTopBtn.style.display = 'none';
            }
        });
        
        // Smooth scroll to top when clicked
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Add hover effect
        scrollToTopBtn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        scrollToTopBtn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    }

    // Initialize scroll to top
    initScrollToTop();

    // Ensure all products are immediately visible
    setTimeout(() => {
        document.querySelectorAll('.product-card, .category-card').forEach(card => {
            card.style.opacity = '1';
            card.style.visibility = 'visible';
            card.style.transform = 'none';
        });
    }, 100);

    // Reinitialize animations when navigating (for SPAs)
    window.reinitAnimations = function() {
        initHolographicEffects();
        initTechWaveHeaders();
        initLaserScan();
        initEnergyPulse();
        initScrollToTop();
    };

    // Cleanup function for page transitions
    window.cleanupAnimations = function() {
        if (cleanupCircuit) cleanupCircuit();
    };
});