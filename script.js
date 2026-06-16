// ==================== THEME TOGGLE ==================== 
const themeToggle = document.querySelector('.theme-toggle');

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    document.body.classList.add('dark-mode');
    updateThemeIcon();
}

// Theme toggle click handler
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Save preference
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    
    updateThemeIcon();
});

function updateThemeIcon() {
    const isDarkMode = document.body.classList.contains('dark-mode');
    themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
}

// Initial icon setup
updateThemeIcon();

// ==================== MODAL MANAGEMENT ====================
const modals = {
    career: document.getElementById('career-modal'),
    skills: document.getElementById('skills-modal'),
    plan: document.getElementById('plan-modal'),
    evidence: document.getElementById('evidence-modal'),
    reflection: document.getElementById('reflection-modal')
};

const openModal = (modalName, defaultTab = null) => {
    const modal = modals[modalName];

    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';

        if (defaultTab) {

            modal.querySelectorAll('.modal-tab-btn').forEach(btn => {
                btn.classList.remove('active');
            });

            modal.querySelectorAll('.modal-tab-content').forEach(content => {
                content.classList.remove('active');
            });

            const tabBtn = modal.querySelector(`[data-tab="${defaultTab}"]`);
            const tabContent = modal.querySelector(`#${defaultTab}`);

            if (tabBtn) tabBtn.classList.add('active');
            if (tabContent) tabContent.classList.add('active');
        }
    }
};

const closeModal = () => {

    Object.values(modals).forEach(modal => {

        if(modal.classList.contains('active')){

            modal.classList.add('closing');

            setTimeout(() => {
                modal.classList.remove('active');
                modal.classList.remove('closing');
            }, 180);

        }

    });

    document.body.style.overflow = 'auto';
};

// ==================== EVENT LISTENERS FOR MODAL TRIGGERS ====================
document.querySelectorAll('[data-modal]').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
        e.preventDefault();

        const modalName = trigger.getAttribute('data-modal');
        const defaultTab = trigger.getAttribute('data-tab-open');

        openModal(modalName, defaultTab);
    });
});

// ==================== CLOSE MODAL BUTTONS ====================
document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', closeModal);
});

// ==================== CLOSE MODAL ON OVERLAY CLICK ====================
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', closeModal);
});

// ==================== CLOSE MODAL ON ESC KEY ====================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ==================== MODAL TAB SWITCHING ====================
document.querySelectorAll('.modal-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-tab');
        const modal = btn.closest('.modal-content');
        
        // Get all tab buttons and contents within this modal
        const tabButtons = modal.querySelectorAll('.modal-tab-btn');
        const tabContents = modal.querySelectorAll('.modal-tab-content');
        
        // Remove active class from all
        tabButtons.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        btn.classList.add('active');
        const content = modal.querySelector(`#${tabName}`);
        if (content) {
            content.classList.add('active');
        }
    });
});

// ==================== COUNTER ANIMATION ====================
const animateCounter = (element, target, duration = 1000) => {
    let current = 0;
    const increment = target / (duration / 50);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 50);
};

// Animate card numbers on page load
window.addEventListener('load', () => {
    document.querySelectorAll('.card-number').forEach(card => {
        const targetValue = parseInt(card.textContent);
        animateCounter(card, targetValue);
    });
});

// ==================== PROGRESS BAR ANIMATION ====================
const animateProgressBars = () => {
    document.querySelectorAll('.progress-fill').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
};

// Animate progress bars when opening modal
Object.values(modals).forEach(modal => {
    if (modal) {
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (modal.classList.contains('active')) {
                    animateProgressBars();
                }
            });
        });
        
        observer.observe(modal, { attributes: true });
    }
});

// ==================== SMOOTH SCROLL ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        const href = anchor.getAttribute('href');
        if (href !== '#' && !anchor.hasAttribute('data-modal')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// ==================== SCROLL TO TOP BUTTON ====================
const createScrollToTopButton = () => {
    const button = document.createElement('button');
    button.innerHTML = '↑ Top';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 30px;
        background: linear-gradient(135deg, #d4af37 0%, #c5a028 100%);
        color: #1a1a2e;
        border: none;
        padding: 0.8rem 1rem;
        border-radius: 50px;
        cursor: pointer;
        font-size: 0.9rem;
        font-weight: 700;
        display: none;
        z-index: 998;
        box-shadow: 0 6px 20px rgba(212, 175, 55, 0.3);
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        letter-spacing: 0.5px;
    `;
    
    document.body.appendChild(button);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.display = 'block';
        } else {
            button.style.display = 'none';
        }
    });
    
    button.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    button.addEventListener('mouseover', () => {
        button.style.background = 'linear-gradient(135deg, #e8c547 0%, #d4af37 100%)';
    });
    
    button.addEventListener('mouseout', () => {
        button.style.background = 'linear-gradient(135deg, #d4af37 0%, #c5a028 100%)';
    });
};

createScrollToTopButton();