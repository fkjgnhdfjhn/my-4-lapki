document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            menuToggle.classList.toggle('open');
            nav.classList.toggle('open');
            
            const spans = menuToggle.querySelectorAll('span');
            if (menuToggle.classList.contains('open')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    menuToggle.classList.remove('open');
                    nav.classList.remove('open');
                    const spans = menuToggle.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            });
        });
        
        document.addEventListener('click', function(event) {
            if (window.innerWidth <= 768) {
                const isClickInsideMenu = nav.contains(event.target);
                const isClickOnToggle = menuToggle.contains(event.target);
                
                if (!isClickInsideMenu && !isClickOnToggle && nav.classList.contains('open')) {
                    nav.classList.remove('open');
                    menuToggle.classList.remove('open');
                    const spans = menuToggle.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            }
        });
    }
    
    const contactBtn = document.querySelector('.contact-btn');
    if (contactBtn) {
        contactBtn.addEventListener('click', function(e) {
            e.preventDefault();
        });
    }
    
    const addressRow = document.querySelector('.info-row:first-child');
    const requestRow = document.querySelector('.info-row:nth-child(2)');
    const rulesRow = document.querySelector('.info-row:last-child');
    
    if (addressRow) {
        addressRow.addEventListener('click', function() {
            alert('📍 Наш адрес: г. Санкт-Петербург, ул. Кошачья, д. 4');
        });
    }
    
    if (requestRow) {
        requestRow.addEventListener('click', function() {
            window.location.href = 'sup.html';
        });
    }
    
    if (rulesRow) {
        rulesRow.addEventListener('click', function() {
            window.location.href = 'pr.html';
        });
    }
    
    const searchInput = document.getElementById('breedSearchInput');
    const searchBtn = document.querySelector('.search-breed-btn');
    const catsGrid = document.getElementById('catsGrid');
    
    function filterCatsByBreed() {
        if (!catsGrid) return;
        
        const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
        const cards = catsGrid.querySelectorAll('.cat-card');
        let hasVisible = false;
        
        cards.forEach(card => {
            const breed = card.getAttribute('data-breed') || '';
            if (query === '' || breed.toLowerCase().includes(query)) {
                card.style.display = 'flex';
                hasVisible = true;
            } else {
                card.style.display = 'none';
            }
        });
        
        const existingMsg = document.querySelector('.no-results-msg');
        if (existingMsg) existingMsg.remove();
        
        if (!hasVisible && query !== '') {
            const msg = document.createElement('div');
            msg.className = 'no-results-msg';
            msg.textContent = `Котов с породой "${query}" не найдено`;
            msg.style.cssText = 'text-align: center; padding: 40px; font-size: 18px; color: #5a4a32; grid-column: 1 / -1;';
            catsGrid.appendChild(msg);
        }
    }
    
    if (searchBtn && catsGrid) {
        searchBtn.addEventListener('click', filterCatsByBreed);
    }
    
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                filterCatsByBreed();
            }
        });
        
        searchInput.addEventListener('input', function() {
            if (searchInput.value.trim() === '') {
                const cards = catsGrid.querySelectorAll('.cat-card');
                cards.forEach(card => card.style.display = 'flex');
                const existingMsg = document.querySelector('.no-results-msg');
                if (existingMsg) existingMsg.remove();
            }
        });
    }
    
    const infoBtn = document.querySelector('.info-btn');
    if (infoBtn) {
        infoBtn.addEventListener('click', function() {
            alert('Все наши коты здоровы, привиты и ждут вашего визита! Приходите познакомиться лично ☺️');
        });
    }
    
    const ruleItems = document.querySelectorAll('.rule-item');
    
    ruleItems.forEach(item => {
        const header = item.querySelector('.rule-header');
        if (header) {
            header.addEventListener('click', function() {
                item.classList.toggle('open');
            });
        }
    });
});
document.addEventListener('dragstart', function(e) {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});

window.addEventListener('resize', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    
    if (window.innerWidth > 768 && nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (menuToggle) {
            menuToggle.classList.remove('open');
            const spans = menuToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }
});
document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('tableBookingForm');
    const timeInput = document.getElementById('bookingTime');
    const phoneInput = document.getElementById('bookingPhone');
    const timeError = document.getElementById('timeError');
    const phoneError = document.getElementById('phoneError');
    
    function validateTime(timeStr) {
        if (!timeStr) return false;
        const timeRegex = /^([0-1][0-9]|2[0-3]):([0-5][0-9])$/;
        return timeRegex.test(timeStr);
    }
    
    function validatePhone(phoneStr) {
        if (!phoneStr) return false;
        const digits = phoneStr.replace(/\D/g, '');
        return digits.length >= 10 && digits.length <= 15;
    }
    
    function showError(input, errorElement, isValid) {
        if (!isValid) {
            input.classList.add('error-input');
            input.classList.remove('valid-input');
            if (errorElement) errorElement.style.display = 'block';
        } else {
            input.classList.remove('error-input');
            input.classList.add('valid-input');
            if (errorElement) errorElement.style.display = 'none';
        }
    }
    
    if (timeInput && timeError) {
        timeInput.addEventListener('input', function() {
            const isValid = validateTime(this.value);
            showError(timeInput, timeError, isValid);
        });
        
        timeInput.addEventListener('blur', function() {
            const isValid = validateTime(this.value);
            showError(timeInput, timeError, isValid);
        });
    }
    
    if (phoneInput && phoneError) {
        phoneInput.addEventListener('input', function() {
            const isValid = validatePhone(this.value);
            showError(phoneInput, phoneError, isValid);
        });
        
        phoneInput.addEventListener('blur', function() {
            const isValid = validatePhone(this.value);
            showError(phoneInput, phoneError, isValid);
        });
    }
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            const isTimeValid = validateTime(timeInput ? timeInput.value : '');
            const isPhoneValid = validatePhone(phoneInput ? phoneInput.value : '');
            
            if (timeInput && timeError) showError(timeInput, timeError, isTimeValid);
            if (phoneInput && phoneError) showError(phoneInput, phoneError, isPhoneValid);
            
            if (!isTimeValid || !isPhoneValid) {
                e.preventDefault();
                let errorMsg = 'Пожалуйста, исправьте ошибки в форме:\n';
                if (!isTimeValid) errorMsg += '- Время должно быть в формате ЧЧ:ММ (00:00-23:59)\n';
                if (!isPhoneValid) errorMsg += '- Номер телефона должен содержать 10-15 цифр';
                alert(errorMsg);
                return false;
            }
        });
    }
});