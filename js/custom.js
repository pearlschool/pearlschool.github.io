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


// TOPBAR SCROLL
const topbar = document.querySelector('.topbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) { topbar.classList.add('scrolled'); }
    else { topbar.classList.remove('scrolled'); }
});

// PAGE LOAD ANIMATIONS
window.addEventListener('load', () => {
    const badge = document.getElementById('schoolBadge');
    const title = document.querySelector('.hero-title');
    const slogan = document.querySelector('.hero-slogan');
    const rightSection = document.querySelector('#heroRight');
    const btn = document.getElementById('enrollBtn');

    gsap.to(badge, { x: 0, opacity: 1, duration: 1.2, ease: "power2.out", delay: 0.2 });
    gsap.from(title, { x: -200, opacity: 0, duration: 1.5, ease: "power2.out", delay: 0.4 });
    gsap.from(slogan, { y: -50, opacity: 0, duration: 1.5, ease: "power2.out", delay: 0.7 });
    gsap.from(rightSection, { scale: 1.3, opacity: 0, duration: 1.8, ease: "power2.out", delay: 1 });
    gsap.to(rightSection, { y: -25, duration: 2.5, ease: "power1.inOut", repeat: -1, yoyo: true, delay: 2.8 });

    setTimeout(() => { btn.style.transform = 'translate(10px, 0)'; btn.style.opacity = '1'; }, 1500);
});

// FLOATING ICONS PARALLAX
const wrap = document.getElementById('imageWrap');
const kidImage = document.getElementById('kidImage');
const floating = document.querySelectorAll('.floating-icon');
wrap.addEventListener('mousemove', (e) => {
    const rect = wrap.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    floating.forEach((el, i) => {
        const depth = ((i % 3) + 1) * 8;
        gsap.to(el, { x: -relX * depth, y: -relY * depth, duration: 0.9, ease: "power3.out" });
    });
    gsap.to(kidImage, { rotationY: -relX * 6, rotationX: relY * 6, duration: 0.9, ease: "power3.out" });
});
wrap.addEventListener('mouseleave', () => {
    floating.forEach(el => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: "power3.out" }));
    gsap.to(kidImage, { rotationY: 0, rotationX: 0, duration: 0.8, ease: "power3.out" });
});

// ALPHABET SPHERE ROTATION
const sphereDiv = document.getElementById('alphabetSphere');
const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'Play', 'Learn', 'Grow', 'Fun', 'School', 'Kids', 'Joy'];
const radius = 220; const spans = [];
letters.forEach((letter, i) => {
    const span = document.createElement('span'); span.textContent = letter; sphereDiv.appendChild(span);
    const phi = Math.acos(-1 + (2 * i) / letters.length);
    const theta = Math.sqrt(letters.length * Math.PI) * phi;
    const x = radius * Math.cos(theta) * Math.sin(phi);
    const y = radius * Math.sin(theta) * Math.sin(phi);
    const z = radius * Math.cos(phi);
    span.dataset.x = x; span.dataset.y = y; span.dataset.z = z; spans.push(span);
});
let angleX = 0, angleY = 0;
gsap.ticker.add(() => {
    angleX += 0.002; angleY += 0.003;
    spans.forEach(span => {
        const x0 = parseFloat(span.dataset.x); const y0 = parseFloat(span.dataset.y); const z0 = parseFloat(span.dataset.z);
        let x1 = x0 * Math.cos(angleY) - z0 * Math.sin(angleY);
        let z1 = x0 * Math.sin(angleY) + z0 * Math.cos(angleY);
        let y1 = y0 * Math.cos(angleX) - z1 * Math.sin(angleX);
        z1 = y0 * Math.sin(angleX) + z1 * Math.cos(angleX);
        const scale = 0.5 + (z1 + radius) / (2 * radius);
        const left = x1 * scale + wrap.offsetWidth / 2 - span.offsetWidth / 2;
        const top = y1 * scale + wrap.offsetHeight / 2 - span.offsetHeight / 2;
        span.style.left = left + 'px'; span.style.top = top + 'px';
        span.style.transform = `scale(${scale})`; span.style.zIndex = Math.floor(z1 + radius);
    });
});

// LEFT SQUARES
const leftSquaresContainer = document.getElementById('leftSquares');
const leftColors = ['#FFD6A5', '#A0E7E5', '#FFAEBC', '#B4F8C8', '#FBE7C6', '#C8FACC', '#FFE7A5'];
for (let i = 0; i < 15; i++) {
    const div = document.createElement('div'); div.classList.add('bordered-square', 'left-square');
    const size = 30 + Math.random() * 80; div.style.width = size + 'px'; div.style.height = size + 'px';
    div.style.left = Math.random() * 45 + '%'; div.style.top = Math.random() * 100 + '%';
    div.style.borderColor = leftColors[Math.floor(Math.random() * leftColors.length)];
    leftSquaresContainer.appendChild(div);
    gsap.to(div, { rotation: 360, repeat: -1, duration: 30 + Math.random() * 20, ease: 'linear' });
}

// RIGHT SQUARES
const rightSquaresContainer = document.getElementById('rightSquares');
for (let i = 0; i < 10; i++) {
    const div = document.createElement('div'); div.classList.add('bordered-square');
    const size = 20 + Math.random() * 50; div.style.width = size + 'px'; div.style.height = size + 'px';
    div.style.left = Math.random() * 90 + '%'; div.style.top = Math.random() * 90 + '%';
    div.style.opacity = 0.7;
    rightSquaresContainer.appendChild(div);
    gsap.to(div, { rotation: 360, repeat: -1, duration: 20 + Math.random() * 20, ease: 'linear' });
}




