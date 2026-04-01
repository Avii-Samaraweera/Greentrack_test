
// --- Navbar Menu Logic ---
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// --- Calculator Logic ---
const inputs = ['plastic', 'paper', 'glass', 'metal', 'organic'];

// Impact Multipliers (approximate impact savings per 1 kg of material)
const factors = {
    plastic: { co2: 1.5, water: 0, energy: 5.7, trees: 0 },
    paper: { co2: 1.0, water: 26, energy: 4.0, trees: 0.017 },
    glass: { co2: 0.3, water: 0, energy: 0.4, trees: 0 },
    metal: { co2: 2.5, water: 0, energy: 14.0, trees: 0 },
    organic: { co2: 0.5, water: 0, energy: 0, trees: 0 } // Prevents landfill methane
};

// DOM Elements
const elCo2 = document.getElementById('res-co2');
const elWater = document.getElementById('res-water');
const elEnergy = document.getElementById('res-energy');
const elTrees = document.getElementById('res-trees');
const feedbackMain = document.getElementById('feedback-main');
const suggestionList = document.getElementById('suggestion-list');

function calculateImpact() {
    let totalCo2 = 0, totalWater = 0, totalEnergy = 0, totalTrees = 0;
    let vals = {};

    // Calculate totals and gather values
    inputs.forEach(id => {
        let val = parseFloat(document.getElementById(id).value) || 0;
        vals[id] = val;

        totalCo2 += val * factors[id].co2;
        totalWater += val * factors[id].water;
        totalEnergy += val * factors[id].energy;
        totalTrees += val * factors[id].trees;
    });

    // Update UI with formatting
    elCo2.innerText = totalCo2.toFixed(1);
    elWater.innerText = Math.round(totalWater);
    elEnergy.innerText = totalEnergy.toFixed(1);
    elTrees.innerText = totalTrees.toFixed(2);

    updateFeedback(vals, totalCo2);
}

function updateFeedback(vals, totalCo2) {
    suggestionList.innerHTML = ''; // Clear old suggestions

    if (totalCo2 === 0) {
        feedbackMain.innerText = "Enter your recycled amounts to get personalized feedback and tips!";
        document.querySelectorAll('.stat-value').forEach(el => el.style.color = 'var(--accent)');
        return;
    }

    // Change color to green once they start recycling
    document.querySelectorAll('.stat-value').forEach(el => el.style.color = 'var(--success)');

    let totalWeight = Object.values(vals).reduce((a, b) => a + b, 0);
    feedbackMain.innerText = `Great job! You've recycled a total of ${totalWeight.toFixed(1)} kg of waste.`;

    let tips = [];

    // Plastic Feedback
    if (vals.plastic > 5) {
        tips.push(`You recycled a lot of plastic! While recycling is great, reducing single-use plastics is even better. Consider switching to reusable containers.`);
    } else if (vals.plastic > 0) {
        tips.push(`Recycling plastic saves massive amounts of energy. Ensure your plastics are clean and dry before binning them!`);
    }

    // Paper Feedback
    if (vals.paper > 0) {
        tips.push(`Recycling paper directly saves trees and massive amounts of water. Try to keep paper dry; wet paper cannot be recycled easily.`);
    }

    // Metal Feedback
    if (vals.metal > 0) {
        tips.push(`Metal can be recycled infinitely without losing quality. Your ${vals.metal}kg of metal saved an incredible amount of mining energy!`);
    }

    // Organic Feedback
    if (vals.organic === 0 && totalWeight > 2) {
        tips.push(`We notice no organic waste was logged. Starting a home compost bin is a fantastic way to prevent landfill methane and create free fertilizer!`);
    } else if (vals.organic > 0) {
        tips.push(`Composting organic waste is excellent! You are directly preventing harmful methane gas from being produced in landfills.`);
    }

    // Generate list items
    tips.forEach(tip => {
        let li = document.createElement('li');
        li.innerHTML = `<img src="https://img.icons8.com/color/48/checked--v1.png" class="custom-icon icon-sm" alt="Check"> <span>${tip}</span>`;
        suggestionList.appendChild(li);
    });
}

// Attach event listeners to inputs for real-time calculation
inputs.forEach(id => {
    document.getElementById(id).addEventListener('input', calculateImpact);
});

// Reset Button
document.getElementById('reset-btn').addEventListener('click', () => {
    inputs.forEach(id => document.getElementById(id).value = '0');
    calculateImpact();
});

const reportBtn = document.getElementById('report-btn');
const fabActions = document.getElementById('fab-actions');
const messageBtn = document.getElementById('message-btn');
const reportModal = document.getElementById('report-modal');
const closeModal = document.getElementById('close-modal');
const reportForm = document.getElementById('report-form');
const formContainer = document.getElementById('form-container');

// Toggle FAB secondary buttons
reportBtn.addEventListener('click', () => {
    fabActions.classList.toggle('show');
});

// Open Report Modal
messageBtn.addEventListener('click', () => {
    reportModal.classList.add('show');
    fabActions.classList.remove('show');
});

// Close Modal via 'X' button
closeModal.addEventListener('click', () => {
    reportModal.classList.remove('show');
});

// Close Modal if clicking outside content
window.addEventListener('click', (e) => {
    if (e.target === reportModal) {
        reportModal.classList.remove('show');
    }
});

// Handle Report Form Submission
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
