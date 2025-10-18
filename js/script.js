AOS.init({
    duration: 800,
    easing: 'slide',
    once: true,
});
AOS.init({
    disable: 'mobile' // Disables AOS on mobile devices
});



// Sticky Menu

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('.navbar');
    const navbarToggler = document.querySelector('.navbar-toggler');
    const dropdownItems = document.querySelectorAll('.nav-item.dropdown');
    let lastOpenedDropdown = null; // Track the last opened dropdown

    // Sticky menu with glassmorphism
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }
    });

    // Toggle icon change for mobile menu
    navbarToggler.addEventListener('click', () => {
        const isExpanded = navbarToggler.getAttribute('aria-expanded') === 'true';
        navbarToggler.innerHTML = isExpanded ? '✕' : '☰';
        navbarToggler.style.transform = isExpanded ? 'rotate(90deg)' : 'rotate(0deg)';
    });

    // Mobile dropdown click toggle
    dropdownItems.forEach(item => {
        const toggle = item.querySelector('.dropdown-toggle');
        const menu = item.querySelector('.dropdown-menu');

        toggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 991.98) { // Bootstrap lg breakpoint
                e.preventDefault();

                // If this dropdown is already open, close it
                if (menu.classList.contains('show')) {
                    menu.classList.remove('show');
                    lastOpenedDropdown = null; // Reset last opened
                } else {
                    // Close the previously opened dropdown if it exists
                    if (lastOpenedDropdown && lastOpenedDropdown !== menu) {
                        lastOpenedDropdown.classList.remove('show');
                    }
                    // Open the current dropdown
                    menu.classList.add('show');
                    lastOpenedDropdown = menu; // Update last opened
                }
            }
        });
    });

    // Update behavior on resize
    window.addEventListener('resize', () => {
        dropdownItems.forEach(item => {
            const menu = item.querySelector('.dropdown-menu');
            if (window.innerWidth <= 991.98) {
                menu.classList.remove('show'); // Reset dropdown state on mobile
                lastOpenedDropdown = null; // Reset last opened on resize
            }
        });
    });
});