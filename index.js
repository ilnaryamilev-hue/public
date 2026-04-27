// ========== 1. ПРЕЛОАДЕР ==========
window.onload = function() {
    let preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.classList.add('hide-preloader');
    }
    console.log('Страница Ильнара загружена, аллабирса!');
};

// ========== 2. ПЛАВНАЯ ПРОКРУТКА ==========
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ========== 3. МОДАЛЬНАЯ ФОРМА ==========
    const modal = document.getElementById('modalForm');
    const openBtn = document.getElementById('openFormBtn');
    const closeBtn = document.getElementById('closeFormBtn');
    const feedbackForm = document.getElementById('feedbackForm');

    if (openBtn) {
        openBtn.addEventListener('click', function() {
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // ========== 4. ОТПРАВКА ФОРМЫ ==========
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name')?.value || '';
            const phone = document.getElementById('phone')?.value || '';
            const email = document.getElementById('email')?.value || '';
            const service = document.getElementById('service')?.value || '';
            const budget = document.getElementById('budget')?.value || '';
            const message = document.getElementById('message')?.value || '';
            const source = document.getElementById('source')?.value || '';

            if (!name || !phone || !email || !service || !message) {
                alert('❌ Башкирча заполни все поля, отмеченные звёздочкой!');
                return;
            }

            alert(`✅ Рәхмәт, ${name}! Ваша заявка принята!\n\n🍯 Данные:\nТелефон: ${phone}\nEmail: ${email}\nИнтересует: ${service}\nЧак-чака нужно: ${budget || 'не указано'}\nСообщение: ${message}\nОткуда узнали: ${source || 'не указано'}\n\nЯ свяжусь с вами, аллабирса! 🤲`);

            feedbackForm.reset();
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
});