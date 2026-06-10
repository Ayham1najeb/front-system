document.addEventListener('DOMContentLoaded', () => {
    
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-bs-theme', savedTheme);
        updateThemeIcon(savedTheme);

        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-bs-theme') || 'light';
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            document.documentElement.setAttribute('data-bs-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    function updateThemeIcon(theme) {
        if (!themeToggle) return;
        if (theme === 'dark') {
            themeToggle.innerHTML = '<i class="fas fa-sun text-warning"></i>';
        } else {
            themeToggle.innerHTML = '<i class="fas fa-moon text-white"></i>';
        }
    }

    const readMoreBtns = document.querySelectorAll('.read-more-btn');
    if (readMoreBtns.length > 0) {
        readMoreBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                showPremiumAlert('قريباً جداً', 'عذراً، صفحة قراءة المقال غير متوفرة في هذه النسخة التجريبية. شكراً لاهتمامك!');
            });
        });
    }

    // Custom Toast Notification
    function showPremiumAlert(title, message) {
        const existingAlert = document.getElementById('premium-alert');
        if (existingAlert) existingAlert.remove();

        const alertBox = document.createElement('div');
        alertBox.id = 'premium-alert';
        alertBox.className = 'card animate__animated animate__fadeInUp shadow-lg';
        
        Object.assign(alertBox.style, {
            position: 'fixed',
            bottom: '30px',
            left: '30px',
            zIndex: '9999',
            maxWidth: '320px',
            borderRight: '4px solid var(--primary-color) !important'
        });

        alertBox.innerHTML = `
            <div class="card-body p-3">
                <div class="d-flex justify-content-between align-items-center mb-2">
                    <strong class="text-primary"><i class="fas fa-info-circle me-1"></i> ${title}</strong>
                    <button type="button" class="btn-close" style="font-size: 0.7rem;" aria-label="Close" onclick="this.closest('.card').remove()"></button>
                </div>
                <p class="card-text text-muted mb-0" style="font-size: 0.85rem;">${message}</p>
            </div>
        `;

        document.body.appendChild(alertBox);

        // Remove toast after delay
        setTimeout(() => {
            if (document.body.contains(alertBox)) {
                alertBox.classList.replace('animate__fadeInUp', 'animate__fadeOutDown');
                setTimeout(() => alertBox.remove(), 800);
            }
        }, 4000);
    }

    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const cartCounter = document.getElementById('cart-counter');
    
    // Initialize cart counter from local storage
    let count = parseInt(localStorage.getItem('cartCount')) || 0;
    if (cartCounter) {
        cartCounter.textContent = count;
    }

    if (addToCartBtns.length > 0 && cartCounter) {
        addToCartBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                count++;
                localStorage.setItem('cartCount', count);
                cartCounter.textContent = count;
                cartCounter.classList.remove('animate__animated', 'animate__rubberBand');
                // trigger reflow
                void cartCounter.offsetWidth;
                cartCounter.classList.add('animate__animated', 'animate__rubberBand');
            });
        });
    }

    const calcDisplay = document.getElementById('calc-display');
    const calcBtns = document.querySelectorAll('.calc-btn');
    if (calcDisplay && calcBtns.length > 0) {
        calcBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const action = this.dataset.action;
                const value = this.textContent;

                if (action === 'clear') {
                    calcDisplay.value = '';
                } else if (action === 'calculate') {
                    try {
                        if(calcDisplay.value) {
                             const result = new Function('return ' + calcDisplay.value)();
                             calcDisplay.value = result;
                        }
                    } catch (e) {
                        calcDisplay.value = 'خطأ';
                        setTimeout(() => calcDisplay.value = '', 1500);
                    }
                } else {
                    calcDisplay.value += value;
                }
            });
        });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            const formFeedback = document.getElementById('form-feedback');

            if (!name || !email || !message) {
                formFeedback.innerHTML = '<div class="alert alert-danger animate__animated animate__shakeX">الرجاء ملء جميع الحقول المطلوبة.</div>';
            } else {
                formFeedback.innerHTML = '<div class="alert alert-success animate__animated animate__fadeIn">تم إرسال رسالتك بنجاح! شكراً لتواصلك معنا.</div>';
                contactForm.reset();
            }
        });
    }
});
