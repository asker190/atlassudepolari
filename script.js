document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    // 2. Scroll Reveal Animations
    let revealElements = [];
    const initRevealOnScroll = () => {
        revealElements = document.querySelectorAll('.reveal');
        revealOnScroll();
    };
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight * 0.85;
        revealElements.forEach(el => {
            if (!el) return;
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    window.initRevealOnScroll = initRevealOnScroll;
    initRevealOnScroll(); // Run once initially

    // 3. Mobile Navigation Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-links a');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.classList.toggle('no-scroll');
        });
    }

    // Close menu when a link is clicked
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            if (menuToggle && navLinks) {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.classList.remove('no-scroll');
            }
        });
    });

    // 4. Smooth Scroll Offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Contact Form Submission (Save to local DB)
    const contactForm = document.getElementById('contact-form-el');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // XSS Protection Sanitizer
            const sanitize = (str) => {
                return String(str)
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;')
                    .replace(/'/g, '&#39;');
            };

            let name = '';
            let email = '';
            let product = 'Genel İletişim';
            let messageParts = [];

            const inputs = contactForm.querySelectorAll('input, select, textarea');
            inputs.forEach(input => {
                if (input.type === 'submit' || input.tagName === 'BUTTON') return;
                
                const labelEl = contactForm.querySelector(`label[for="${input.id}"]`) || input.previousElementSibling;
                const label = labelEl ? labelEl.textContent.trim() : '';
                const val = sanitize(input.value);

                // Guess name
                if (input.id.includes('name') || label.toLowerCase().includes('ad') || label.toLowerCase().includes('isim') || label.toLowerCase().includes('firma')) {
                    if (!name) name = val;
                    else name += ' / ' + val;
                }
                // Guess email
                else if (input.type === 'email' || label.toLowerCase().includes('mail') || label.toLowerCase().includes('posta')) {
                    email = val;
                }
                // Guess product
                else if (input.tagName === 'SELECT' || label.toLowerCase().includes('ürün') || label.toLowerCase().includes('hizmet')) {
                    product = val;
                }
                // Anything else goes into the message parts
                else {
                    messageParts.push(`${label || input.placeholder || 'Değer'}: ${val}`);
                }
            });

            // Grab primary textarea value
            const textarea = contactForm.querySelector('textarea');
            let message = textarea ? sanitize(textarea.value) : '';
            if (messageParts.length > 0) {
                message += (message ? '\n\n' : '') + 'Ek Bilgiler:\n' + messageParts.join('\n');
            }

            const newMessageObj = {
                id: Date.now(),
                date: new Date().toLocaleString('tr-TR'),
                name: name || 'Belirtilmedi',
                email: email || 'Belirtilmedi',
                product: product || 'Genel İletişim',
                message: message || 'Boş Mesaj',
                status: 'unread'
            };

            // Read database, inject message at the top, and save
            const savedData = localStorage.getItem('AtlasDB');
            let db = savedData ? JSON.parse(savedData) : { content: {}, messages: [], services: [], sections: [] };
            
            if (!db.messages) db.messages = [];
            db.messages.unshift(newMessageObj);
            
            localStorage.setItem('AtlasDB', JSON.stringify(db));

            alert('Teklif talebiniz başarıyla gönderildi! Mühendislerimiz en kısa sürede sizinle iletişime geçecektir.');
            contactForm.reset();
        });
    }

    // 6. WhatsApp Popup Timer & Trigger
    const waPopup = document.getElementById('wa-popup');
    const closeWaBtn = document.getElementById('close-wa');

    if (waPopup) {
        // Show after 3.5 seconds
        setTimeout(() => {
            const adminLoggedIn = sessionStorage.getItem('AtlasAdminLoggedIn') === 'true';
            // Do not disturb editor view if admin is logged in
            if (!adminLoggedIn) {
                waPopup.style.display = 'flex';
            }
        }, 3500);

        if (closeWaBtn) {
            closeWaBtn.addEventListener('click', () => {
                waPopup.style.display = 'none';
            });
        }

        // Close on overlay click
        waPopup.addEventListener('click', (e) => {
            if (e.target === waPopup) {
                waPopup.style.display = 'none';
            }
        });
    }
});
