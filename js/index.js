const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('show');
    });
});

const reportBtn = document.getElementById('report-btn');
const fabActions = document.getElementById('fab-actions');
const messageBtn = document.getElementById('message-btn');
const reportModal = document.getElementById('report-modal');
const closeModal = document.getElementById('close-modal');
const reportForm = document.getElementById('report-form');
const formContainer = document.getElementById('form-container');

reportBtn.addEventListener('click', () => {
    fabActions.classList.toggle('show');
});

messageBtn.addEventListener('click', () => {
    reportModal.classList.add('show');
    fabActions.classList.remove('show');
});

closeModal.addEventListener('click', () => {
    reportModal.classList.remove('show');
});

window.addEventListener('click', (e) => {
    if (e.target === reportModal) {
        reportModal.classList.remove('show');
    }
});

reportForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const type = document.getElementById('report-type').value;
    const address = document.getElementById('address').value;
    
    if (type && address) {
        const originalContent = formContainer.innerHTML;
        
        formContainer.innerHTML = `
            <div style="text-align: center; padding: 2rem 0;">
                <img src="https://img.icons8.com/color/48/ok--v1.png" alt="Success" class="custom-icon icon-lg" style="margin-bottom: 1rem;">
                <h3 style="color: var(--nav-hover); font-size: 1.5rem;">Request Sent!</h3>
                <p style="color: var(--nav-text); margin-top: 0.5rem; font-weight: 500;">The Council has received your message and will coordinate the collection shortly.</p>
            </div>
        `;

        setTimeout(() => {
            reportModal.classList.remove('show');
            setTimeout(() => {
                formContainer.innerHTML = originalContent;
                document.getElementById('report-form').addEventListener('submit', arguments.callee);
            }, 300);
        }, 3500);
    }
});