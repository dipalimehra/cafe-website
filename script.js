

const navLinks = document.querySelectorAll('.nav_links a');
const buyNowLinks = document.querySelectorAll('.buy-now');
const cartLink = document.querySelector('.cart');

function showToast(message) {
    let toast = document.querySelector('.js-toast');

    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'js-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        Object.assign(toast.style, {
            position: 'fixed',
            left: '50%',
            bottom: '30px',
            zIndex: '1000',
            transform: 'translateX(-50%)',
            padding: '12px 18px',
            borderRadius: '8px',
            background: '#17100b',
            color: 'white',
            boxShadow: '0 8px 25px rgba(0, 0, 0, 0.35)',
            fontFamily: 'Arial, Helvetica, sans-serif'
        });
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    window.clearTimeout(showToast.timeoutId);
    showToast.timeoutId = window.setTimeout(() => toast.remove(), 3000);
}

navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        const target = document.querySelector(link.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        } else if (!link.getAttribute('href').startsWith('#buy')) {
            showToast(`${link.textContent.trim()} section coming soon!`);
        }
    });
});

buyNowLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        showToast('Online ordering is coming soon!');
    });
});

cartLink?.addEventListener('click', (event) => {
    event.preventDefault();
    showToast('Your cart is empty');
});

const copyrightLink = document.querySelector('.copyright a');
if (copyrightLink) {
    copyrightLink.textContent = `${new Date().getFullYear()} Cafe Cozy Cup. All Rights Reserved`;
}
