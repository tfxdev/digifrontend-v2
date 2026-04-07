    document.addEventListener("DOMContentLoaded", () => {
        // Set up the Intersection Observer
        const observerOptions = {
            root: null, // use the viewport
            rootMargin: '0px',
            threshold: 0.2 // Trigger when 20% of the wrapper is visible
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Find the line inside the wrapper
                    const line = entry.target.querySelector('.animated-line-left, .animated-line-right');
                    if (line) {
                        // Add the animate class to trigger the CSS animation
                        line.classList.add('animate');
                    }
                    // Stop observing this element so it only animates once
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Select all divider wrappers and observe them
        const dividers = document.querySelectorAll('.divider-wrapper');
        dividers.forEach(divider => {
            observer.observe(divider);
        });
    });


    // Header script

       // Smart Hide on Scroll
        const header = document.getElementById('mainHeader');
        const headerLogo = document.getElementById('headerLogo'); // Reference to main header logo
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            if (!sideMenu.classList.contains('open')) {
                if (window.scrollY > lastScrollY && window.scrollY > 100) {
                    header.classList.add('hidden');
                } else {
                    header.classList.remove('hidden');
                }
            }
            lastScrollY = window.scrollY;
        });

        // Dropdown Toggle
        const dropdown = document.getElementById('loginDropdown');
        const toggleBtn = document.getElementById('loginToggleBtn');
        const menuOverlay = document.getElementById('menuOverlay'); // Moved overlay reference up

        toggleBtn.addEventListener('click', (e) => { 
            e.preventDefault(); 
            dropdown.classList.toggle('active');
            
            // Also toggle the overlay when the dropdown opens to blur the background
            if (dropdown.classList.contains('active')) {
                 menuOverlay.classList.add('active');
                 // Ensure side menu is closed if opening dropdown
                 if (sideMenu.classList.contains('open')) {
                     hamburgerBtn.classList.remove('active');
                     sideMenu.classList.remove('open');
                     headerLogo.classList.remove('fade-out'); // Restore main logo
                 }
            } else {
                 menuOverlay.classList.remove('active');
            }
        });

        // Mobile Menu Toggle
        const hamburgerBtn = document.getElementById('hamburgerBtn');
        const sideMenu = document.getElementById('sideMenu');

        function toggleMenu() {
            hamburgerBtn.classList.toggle('active'); 
            sideMenu.classList.toggle('open'); 
            headerLogo.classList.toggle('fade-out'); // Toggles vanishing effect on main logo
            
            // Manage overlay state
            if (sideMenu.classList.contains('open')) {
                 menuOverlay.classList.add('active');
                 // Ensure dropdown is closed if opening side menu
                 if(dropdown.classList.contains('active')) {
                     dropdown.classList.remove('active');
                 }
            } else {
                 menuOverlay.classList.remove('active');
            }
            
            if (sideMenu.classList.contains('open')) header.classList.remove('hidden');
        }

        hamburgerBtn.addEventListener('click', toggleMenu);
        
        // Handle overlay clicks (closes both side menu and dropdown)
        menuOverlay.addEventListener('click', () => {
             if (sideMenu.classList.contains('open')) {
                 toggleMenu(); // Will naturally untoggle classes including fade-out
             }
             if (dropdown.classList.contains('active')) {
                 dropdown.classList.remove('active');
                 menuOverlay.classList.remove('active');
             }
        });

        // Click outside to close dropdown (fallback)
        document.addEventListener('click', (e) => {
            if (!dropdown.contains(e.target) && !toggleBtn.contains(e.target)) {
                if(dropdown.classList.contains('active')) {
                    dropdown.classList.remove('active');
                    // Only remove overlay if side menu is also closed
                    if(!sideMenu.classList.contains('open')){
                         menuOverlay.classList.remove('active');
                    }
                }
            }
        });