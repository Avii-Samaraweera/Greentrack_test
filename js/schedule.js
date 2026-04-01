// --- Mobile Menu Toggle ---
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('show'));

// --- Schedule Data Array ---
// EXACT keys matching the IDs embedded in the SVG <g class="map-group"> elements
const scheduleData = {
    "modaravana": {
        name: "Modaravana",
        organic: "Monday & Thursday | 7:00 AM - 9:00 AM",
        nonOrganic: "Wednesday | 8:00 AM - 10:00 AM",
        notes: "Ensure bins are placed outside by 6:30 AM."
    },
    "higure_ara": {
        name: "Higure Ara",
        organic: "Tuesday & Friday | 6:30 AM - 8:30 AM",
        nonOrganic: "Thursday | 7:30 AM - 9:30 AM",
        notes: "Please double-bag non-organic waste."
    },
    "yodagama": {
        name: "Yodagama",
        organic: "Monday & Thursday | 8:00 AM - 10:00 AM",
        nonOrganic: "Friday | 9:00 AM - 11:00 AM",
        notes: "Glass items should be placed in a separate rigid box."
    },
    "embilipitiy_new_town": {
        name: "Embilipitiya Newtown",
        organic: "Daily | 6:00 AM - 8:00 AM",
        nonOrganic: "Tuesday & Saturday | 7:00 AM - 9:00 AM",
        notes: "Commercial waste must be sorted according to new regulations."
    },
    "embilipitiya_pallegama": {
        name: "Embilipitiya Pallegama",
        organic: "Wednesday & Saturday | 7:00 AM - 9:00 AM",
        nonOrganic: "Monday | 8:00 AM - 10:00 AM",
        notes: "No collection on public holidays unless stated otherwise."
    },
    "kalagedi_ara": {
        name: "Kalagedi Ara",
        organic: "Tuesday & Friday | 7:30 AM - 9:30 AM",
        nonOrganic: "Thursday | 8:30 AM - 10:30 AM",
        notes: "Keep organic waste sealed tightly to prevent pests."
    },
    "halmillaketiya": {
        name: "Halmillaketiya",
        organic: "Monday & Thursday | 6:00 AM - 8:00 AM",
        nonOrganic: "Wednesday | 7:00 AM - 9:00 AM",
        notes: "Large electronic items require prior booking via the portal."
    },
    "moraketiya": {
        name: "Moraketiya",
        organic: "Wednesday & Saturday | 6:30 AM - 8:30 AM",
        nonOrganic: "Tuesday | 7:30 AM - 9:30 AM",
        notes: "Hazardous or medical waste is strictly not collected here."
    }
};

// --- DOM Elements ---
const searchInput = document.getElementById('region-search');
const suggestionsBox = document.getElementById('suggestions');
const stateTitle = document.getElementById('state-title');
const placeholderText = document.getElementById('placeholder-text');
const scheduleContent = document.getElementById('schedule-content');

const organicTime = document.getElementById('organic-time');
const nonOrganicTime = document.getElementById('non-organic-time');
const stateNotes = document.getElementById('state-notes');

// --- UI Update Logic ---
function selectState(stateId) {
    // 1. Reset map highlights
    document.querySelectorAll('.map-group').forEach(group => {
        group.classList.remove('active');
    });

    // 2. Highlight selected map region
    const targetGroup = document.getElementById(stateId);
    if (targetGroup) {
        targetGroup.classList.add('active');
    }

    // 3. Update right panel UI with data
    const data = scheduleData[stateId];
    if (data) {
        stateTitle.textContent = data.name;
        organicTime.innerHTML = `<strong>Time:</strong> ${data.organic}`;
        nonOrganicTime.innerHTML = `<strong>Time:</strong> ${data.nonOrganic}`;
        stateNotes.innerHTML = `<strong>Note:</strong> ${data.notes}`;

        placeholderText.style.display = 'none';
        scheduleContent.style.display = 'flex';

        // Cleanup search box
        searchInput.value = data.name;
        suggestionsBox.style.display = 'none';
    }
}

// --- Map Click Logic ---
document.querySelectorAll('.map-group').forEach(group => {
    group.addEventListener('click', () => {
        selectState(group.id);
    });
});

// --- Search Bar Logic ---
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    suggestionsBox.innerHTML = ''; // Clear previous

    if (!query) {
        suggestionsBox.style.display = 'none';
        return;
    }

    // Filter states matching the query
    const matches = Object.keys(scheduleData).filter(key =>
        scheduleData[key].name.toLowerCase().includes(query)
    );

    if (matches.length > 0) {
        suggestionsBox.style.display = 'block';
        matches.forEach(key => {
            const div = document.createElement('div');
            div.className = 'suggestion-item';
            div.textContent = scheduleData[key].name;
            div.onclick = () => selectState(key);
            suggestionsBox.appendChild(div);
        });
    } else {
        suggestionsBox.style.display = 'none';
    }
});

// Close search suggestions if clicking outside
document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
        suggestionsBox.style.display = 'none';
    }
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