 // Header Animation Script
    document.addEventListener('DOMContentLoaded', function() {
        const header = document.querySelector('header');
        const logo = document.querySelector('.logo');
        const searchBar = document.querySelector('.search-bar');
        const userAvatar = document.querySelector('.user-avatar');
        const mobileMenu = document.querySelector('.mobile-menu');
        
        let lastScrollY = window.scrollY;
        let ticking = false;

        function updateHeader() {
            const currentScrollY = window.scrollY;
            
            // Add shrink class when scrolled down
            if (currentScrollY > 100) {
                header.classList.add('shrink');
                
                // Add parallax effect to hero section
                if (document.querySelector('.hero')) {
                    const scrolled = window.pageYOffset;
                    const parallaxSpeed = 0.5;
                    document.querySelector('.hero').style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
                }
            } else {
                header.classList.remove('shrink');
                
                // Reset parallax effect
                if (document.querySelector('.hero')) {
                    document.querySelector('.hero').style.transform = 'translateY(0)';
                }
            }

            // Hide header on scroll down, show on scroll up (mobile only)
            if (window.innerWidth <= 768) {
                if (currentScrollY > lastScrollY && currentScrollY > 200) {
                    // Scrolling down
                    header.style.transform = 'translateY(-100%)';
                    header.style.transition = 'transform 0.3s ease';
                } else {
                    // Scrolling up
                    header.style.transform = 'translateY(0)';
                }
            } else {
                // Reset transform for desktop
                header.style.transform = 'translateY(0)';
            }

            lastScrollY = currentScrollY;
            ticking = false;
        }

        function requestTick() {
            if (!ticking) {
                requestAnimationFrame(updateHeader);
                ticking = true;
            }
        }

        // Throttled scroll event listener
        window.addEventListener('scroll', requestTick, { passive: true });

        // Handle resize events
        window.addEventListener('resize', function() {
            // Reset header position on resize
            header.style.transform = 'translateY(0)';
        });

        // Add subtle hover effects to header elements
        if (logo) {
            logo.addEventListener('mouseenter', function() {
                if (header.classList.contains('shrink')) {
                    this.style.transform = 'scale(1.05) rotate(-2deg)';
                }
            });

            logo.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1) rotate(0deg)';
            });
        }

        // Enhanced search bar animation
        if (searchBar) {
            const searchInput = searchBar.querySelector('input');
            const searchButton = searchBar.querySelector('button');

            searchInput.addEventListener('focus', function() {
                searchBar.style.transform = 'scale(1.05)';
                if (header.classList.contains('shrink')) {
                    searchBar.style.boxShadow = '0 0 0 2px var(--accent-color)';
                }
            });

            searchInput.addEventListener('blur', function() {
                searchBar.style.transform = 'scale(1)';
                searchBar.style.boxShadow = 'none';
            });
        }

        // User avatar animation
        if (userAvatar) {
            userAvatar.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.1) rotate(5deg)';
            });

            userAvatar.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1) rotate(0deg)';
            });
        }

        // Mobile menu icon animation
        if (mobileMenu) {
            mobileMenu.addEventListener('click', function() {
                this.style.transform = 'rotate(90deg)';
                setTimeout(() => {
                    this.style.transform = 'rotate(0deg)';
                }, 300);
            });
        }

        // Add intersection observer for section highlighting in navigation
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('nav a');

        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -70% 0px',
            threshold: 0
        };

        const sectionObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, observerOptions);

        sections.forEach(section => {
            sectionObserver.observe(section);
        });

        // Add active state styles for navigation links
        const style = document.createElement('style');
        style.textContent = `
            nav a.active {
                color: var(--accent-color) !important;
            }
            
            nav a.active::after {
                width: 100% !important;
            }
            
            nav a.active i {
                color: var(--accent-color) !important;
            }
        `;
        document.head.appendChild(style);
    });

    // Additional scroll effects for header background
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        const scrolled = window.pageYOffset;
        const maxScroll = 300;
        const opacity = Math.min(scrolled / maxScroll, 0.95);
        
        if (scrolled > 100) {
            header.style.backgroundColor = `rgba(18, 18, 18, ${opacity})`;
        } else {
            header.style.backgroundColor = 'var(--primary-black)';
        }
    });