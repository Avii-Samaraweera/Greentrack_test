        // --- Mobile Menu Toggle ---
        const menuBtn = document.getElementById('menu-btn');
        const navLinks = document.getElementById('nav-links');
        menuBtn.addEventListener('click', () => navLinks.classList.toggle('show'));

        // --- Application State / Mock Database ---
        let usersDB = [
            {
                nic: "123456789V",
                password: "password",
                name: "Kamal Perera",
                address: "No. 45, Temple Road",
                state: "Modaravana",
                adults: 2,
                children: 2,
                phone1: "0771234567",
                phone2: "0719876543",
                email: "kamal.p@example.com",
                tracker: {
                    organic: 12.5,
                    nonOrganic: 8.2,
                    collections: 5,
                    totalExpected: 8
                }
            }
        ];

        let currentUser = null;

        // --- DOM Elements ---
        const authContainer = document.getElementById('auth-container');
        const profileSection = document.getElementById('profile-section');
        const headerSubtext = document.getElementById('header-subtext');
        
        const tabLogin = document.getElementById('tab-login');
        const tabRegister = document.getElementById('tab-register');
        const formLogin = document.getElementById('form-login');
        const formRegister = document.getElementById('form-register');
        
        const loginError = document.getElementById('login-error');
        const registerError = document.getElementById('register-error');
        const registerSuccess = document.getElementById('register-success');

        // --- Tab Switching Logic ---
        function switchTab(tab) {
            loginError.style.display = 'none';
            registerError.style.display = 'none';
            registerSuccess.style.display = 'none';

            if (tab === 'login') {
                tabLogin.classList.add('active');
                tabRegister.classList.remove('active');
                formLogin.classList.add('active');
                formRegister.classList.remove('active');
            } else {
                tabRegister.classList.add('active');
                tabLogin.classList.remove('active');
                formRegister.classList.add('active');
                formLogin.classList.remove('active');
            }
        }

        // --- View Switching Logic ---
        function renderProfile() {
            if (!currentUser) return;

            document.getElementById('disp-name').textContent = currentUser.name;
            document.getElementById('disp-state').textContent = currentUser.state;
            document.getElementById('disp-nic').textContent = currentUser.nic;
            document.getElementById('disp-email').textContent = currentUser.email;
            document.getElementById('disp-phone1').textContent = currentUser.phone1;
            document.getElementById('disp-phone2').textContent = currentUser.phone2 || "N/A";
            document.getElementById('disp-address').textContent = currentUser.address;
            
            let familyStr = `${currentUser.adults} Adult(s)`;
            if (currentUser.children > 0) {
                familyStr += `, ${currentUser.children} Child(ren)`;
            }
            document.getElementById('disp-family').textContent = familyStr;

            // Render Tracker Data (Defaulting to 0 for new users)
            const tracker = currentUser.tracker || { organic: 0, nonOrganic: 0, collections: 0, totalExpected: 8 };
            document.getElementById('track-organic').textContent = tracker.organic + " kg";
            document.getElementById('track-nonorganic').textContent = tracker.nonOrganic + " kg";
            document.getElementById('track-collections').textContent = tracker.collections + " / " + tracker.totalExpected;

            authContainer.style.display = 'none';
            profileSection.style.display = 'block';
            headerSubtext.textContent = "Manage your household and contact details here.";
        }

        function renderAuth() {
            currentUser = null;
            authContainer.style.display = 'block';
            profileSection.style.display = 'none';
            headerSubtext.textContent = "Login or register to manage your household details.";
            
            formLogin.reset();
            formRegister.reset();
            loginError.style.display = 'none';
            registerError.style.display = 'none';
            switchTab('login');
        }

        // --- Utility function for showing registration errors ---
        function showRegError(message) {
            registerError.textContent = message;
            registerError.style.display = 'block';
            registerSuccess.style.display = 'none';
        }

        // --- Form Submissions with JS Regex Validation ---
        
        // 1. Handle Login
        formLogin.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nicInput = document.getElementById('login-nic').value.trim();
            const passInput = document.getElementById('login-password').value;

            loginError.style.display = 'none';

            // JS Regex validations for Login
            if (!/^([0-9]{9}[xXvV]|[0-9]{12})$/i.test(nicInput)) {
                loginError.textContent = "Invalid NIC format. Must be 9 digits + V/X or 12 digits.";
                loginError.style.display = 'block';
                return;
            }
            
            if (passInput.length < 8) {
                loginError.textContent = "Password must be at least 8 characters.";
                loginError.style.display = 'block';
                return;
            }

            // Search mock database
            const foundUser = usersDB.find(u => u.nic.toLowerCase() === nicInput.toLowerCase() && u.password === passInput);

            if (foundUser) {
                currentUser = foundUser;
                renderProfile();
            } else {
                loginError.textContent = "Incorrect NIC or Password.";
                loginError.style.display = 'block';
            }
        });

        // 2. Handle Registration
        formRegister.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Gather data
            const name = document.getElementById('reg-name').value.trim();
            const address = document.getElementById('reg-address').value.trim();
            const state = document.getElementById('reg-state').value;
            const adults = document.getElementById('reg-adults').value;
            const children = document.getElementById('reg-children').value;
            const phone1 = document.getElementById('reg-phone1').value.trim();
            const phone2 = document.getElementById('reg-phone2').value.trim();
            const email = document.getElementById('reg-email').value.trim();
            const nic = document.getElementById('reg-nic').value.trim();
            const password = document.getElementById('reg-password').value;

            // JS Regex Validations for Registration
            
            if (!name || !/^[a-zA-Z\s]{3,50}$/.test(name)) {
                showRegError("Name must be 3-50 characters long and contain only letters and spaces.");
                return;
            }
            
            if (address.length < 5) {
                showRegError("Address must be at least 5 characters long.");
                return;
            }
            
            if (!state) {
                showRegError("Please select a state/region from the dropdown.");
                return;
            }

            if (!adults || parseInt(adults) < 1) {
                showRegError("There must be at least 1 adult in the household.");
                return;
            }

            if (!phone1 || !/^0\d{9}$/.test(phone1)) {
                showRegError("Primary phone number must start with 0 and be exactly 10 digits (e.g. 0712345678).");
                return;
            }

            if (phone2 && !/^0\d{9}$/.test(phone2)) {
                showRegError("Secondary phone number must start with 0 and be exactly 10 digits.");
                return;
            }

            if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showRegError("Please enter a valid email address.");
                return;
            }

            if (!nic || !/^([0-9]{9}[xXvV]|[0-9]{12})$/i.test(nic)) {
                showRegError("Enter a valid Sri Lankan NIC (9 digits + V/X or 12 digits).");
                return;
            }

            if (!password || password.length < 8) {
                showRegError("Password must be at least 8 characters long.");
                return;
            }

            // Check if NIC already exists in mock DB
            if (usersDB.some(u => u.nic.toLowerCase() === nic.toLowerCase())) {
                showRegError("This NIC is already registered!");
                return;
            }

            // Create new user object
            const newUser = {
                name: name,
                address: address,
                state: state,
                adults: parseInt(adults),
                children: parseInt(children) || 0,
                phone1: phone1,
                phone2: phone2,
                email: email,
                nic: nic,
                password: password,
                // Fresh user has empty tracker data
                tracker: { organic: 0, nonOrganic: 0, collections: 0, totalExpected: 8 }
            };

            // Save to mock database
            usersDB.push(newUser);
            
            // Reset form and switch to login with success message
            formRegister.reset();
            switchTab('login');
            registerError.style.display = 'none';
            registerSuccess.style.display = 'block';
            
            // Pre-fill the login NIC field to be helpful
            document.getElementById('login-nic').value = newUser.nic;
        });

        // 3. Handle Logout
        document.getElementById('btn-logout').addEventListener('click', () => {
            renderAuth();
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
