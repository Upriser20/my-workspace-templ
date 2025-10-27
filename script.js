// Navigation functionality
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('section');
        
        // Set active section
        function setActiveSection(sectionId) {
            sections.forEach(section => {
                section.classList.remove('active');
            });
            document.getElementById(sectionId).classList.add('active');
            
            // Update URL hash
            window.location.hash = sectionId;
        }
        
        // Handle nav link clicks
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const sectionId = this.getAttribute('data-section');
                setActiveSection(sectionId);
                
                // Close mobile menu if open
                if (navMenu.classList.contains('show')) {
                    navMenu.classList.remove('show');
                    const icon = mobileMenuBtn.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            });
        });
        
        // Check URL hash on load
        window.addEventListener('load', function() {
            if (window.location.hash) {
                const sectionId = window.location.hash.substring(1);
                if (document.getElementById(sectionId)) {
                    setActiveSection(sectionId);
                }
            }
        });
        
        // Mobile menu toggle functionality
        const mobileMenuBtn = document.getElementById('mobile-menu-toggle');
        const navMenu = document.getElementById('nav-menu');
        
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('show');
            
            // Change icon based on menu state
            const icon = mobileMenuBtn.querySelector('i');
            if (navMenu.classList.contains('show')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Add scroll effect to header
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 50) {
                header.style.padding = '10px 0';
                header.style.background = 'rgba(10, 10, 10, 0.98)';
            } else {
                header.style.padding = '15px 0';
                header.style.background = 'rgba(10, 10, 10, 0.95)';
            }
        });
        
        // 3D Carousel functionality
        const carousel = document.getElementById('carousel');
        const items = carousel.querySelectorAll('.carousel-item');
        const dots = document.querySelectorAll('.carousel-dot');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        
        let currentIndex = 0;
        const totalItems = items.length;
        const angle = 360 / totalItems;
        
        // Initialize carousel
        function initCarousel() {
            // Set initial transform for each item
            items.forEach((item, index) => {
                const rotation = index * angle;
                item.style.transform = `rotateY(${rotation}deg) translateZ(300px)`;
            });
            
            // Set initial active dot
            updateDots();
        }
        
        // Rotate carousel
        function rotateCarousel() {
            carousel.style.transform = `rotateY(${currentIndex * angle}deg)`;
            updateDots();
        }
        
        // Update active dot
        function updateDots() {
            dots.forEach((dot, index) => {
                if (index === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
        
        // Next slide
        function nextSlide() {
            currentIndex = (currentIndex + 1) % totalItems;
            rotateCarousel();
        }
        
        // Previous slide
        function prevSlide() {
            currentIndex = (currentIndex - 1 + totalItems) % totalItems;
            rotateCarousel();
        }
        
        // Go to specific slide
        function goToSlide(index) {
            currentIndex = index;
            rotateCarousel();
        }
        
        // Event listeners
        prevBtn.addEventListener('click', prevSlide);
        nextBtn.addEventListener('click', nextSlide);
        
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                const index = parseInt(dot.getAttribute('data-index'));
                goToSlide(index);
            });
        });
        
        // Auto-rotate carousel
        let autoRotate = setInterval(nextSlide, 4000);
        
        // Pause auto-rotation on hover
        carousel.addEventListener('mouseenter', () => {
            clearInterval(autoRotate);
        });
        
        carousel.addEventListener('mouseleave', () => {
            autoRotate = setInterval(nextSlide, 4000);
        });
        
        // Initialize carousel on load
        window.addEventListener('load', initCarousel);
        
        // FAQ accordion functionality
        const faqItems = document.querySelectorAll('.faq-item');
        
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            
            question.addEventListener('click', () => {
                // Close all other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                item.classList.toggle('active');
            });
        });
        
        // FAQ search functionality
        const searchInput = document.querySelector('.search-box input');
        
        searchInput.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            
            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question span').textContent.toLowerCase();
                const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
                
                if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
        
        // Video play functionality
        const playButtons = document.querySelectorAll('.play-btn');
        
        playButtons.forEach(button => {
            button.addEventListener('click', function() {
                const video = this.parentElement.querySelector('video');
                const icon = this.querySelector('i');
                
                if (video.paused) {
                    video.play();
                    icon.classList.remove('fa-play');
                    icon.classList.add('fa-pause');
                } else {
                    video.pause();
                    icon.classList.remove('fa-pause');
                    icon.classList.add('fa-play');
                }
            });
        });
