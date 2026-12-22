// Backend URL: localhost while developing, same server when deployed (e.g. Render)
const API = (location.protocol === 'file:' || location.hostname === 'localhost') ? 'http://localhost:3000' : '';

// Global State
let currentUser = null; // { id, role, name }

// View Management & Theme
function toggleTheme() {
    const isLight = document.body.classList.toggle('light-theme');
    const icon = document.getElementById('theme-icon');
    if (isLight) {
        icon.classList.remove('ri-moon-line');
        icon.classList.add('ri-sun-line');
    } else {
        icon.classList.remove('ri-sun-line');
        icon.classList.add('ri-moon-line');
    }
}

function showView(viewId) {
    document.querySelectorAll('.view').forEach(el => el.classList.add('hidden', 'active'));
    document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
    
    const target = document.getElementById(`view-${viewId}`);
    if(target) {
        target.classList.remove('hidden');
        // minor delay to allow display to block before setting opacity
        setTimeout(() => target.classList.add('active'), 10);
    }
    
    // Update Navbar Links
    if (viewId === 'landing' || viewId === 'login') {
        document.getElementById('nav-login').classList.remove('hidden');
        document.getElementById('nav-logout').classList.add('hidden');
        document.getElementById('nav-home').classList.remove('hidden');
    } else {
        document.getElementById('nav-login').classList.add('hidden');
        document.getElementById('nav-logout').classList.remove('hidden');
        document.getElementById('nav-home').classList.add('hidden');
    }
}

// Auth UI Logic
function switchAuthMode(mode) {
    if (mode === 'login') {
        document.getElementById('tab-login').classList.add('active');
        document.getElementById('tab-register').classList.remove('active');
        document.getElementById('form-login').classList.remove('hidden');
        document.getElementById('form-register').classList.add('hidden');
    } else {
        document.getElementById('tab-register').classList.add('active');
        document.getElementById('tab-login').classList.remove('active');
        document.getElementById('form-register').classList.remove('hidden');
        document.getElementById('form-login').classList.add('hidden');
    }
}

function toggleRegFields() {
    const role = document.getElementById('reg-role').value;
    if (role === 'citizen') {
        document.getElementById('reg-citizen-fields').classList.remove('hidden');
        document.getElementById('reg-lawyer-fields').classList.add('hidden');
    } else {
        document.getElementById('reg-citizen-fields').classList.add('hidden');
        document.getElementById('reg-lawyer-fields').classList.remove('hidden');
    }
}

// Auth Handlers (with Backend Integration)
async function handleRegister(e) {
    e.preventDefault();
    const role = document.getElementById('reg-role').value;
    const name = document.getElementById('reg-name').value;
    
    try {
        const username = document.getElementById('reg-username').value;
        const email = document.getElementById('reg-email').value;
        const phone = document.getElementById('reg-phone').value;
        const password = document.getElementById('reg-pass').value;
        const specialization = role === 'lawyer' ? document.getElementById('reg-spec').value : null;
        const experience = role === 'lawyer' ? document.getElementById('reg-exp').value : null;

        const response = await fetch(API+'/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ role, name, username, email, phone, password, specialization, experience })
        });
        const data = await response.json();
        
        if (response.ok) {
            document.getElementById('gen-user-id').innerText = data.user_id;
            document.getElementById('reg-success-modal').classList.remove('hidden');
            document.getElementById('form-register').reset();
        } else {
            showToast(data.error || 'Registration failed', 'error');
        }
    } catch (err) {
        console.warn("Backend not detected. Falling back to mock registration.");
        const prefix = role === 'citizen' ? 'NS' : 'LW';
        const randId = Math.floor(1000 + Math.random() * 9000);
        document.getElementById('gen-user-id').innerText = `${prefix}-${randId}`;
        document.getElementById('reg-success-modal').classList.remove('hidden');
        document.getElementById('form-register').reset();
    }
}

async function handleLogin(e) {
    e.preventDefault();
    const id = document.getElementById('login-id').value.toUpperCase();
    const role = document.getElementById('login-role').value;
    const password = document.getElementById('login-pass').value;
    
    try {
        const response = await fetch(API+'/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_id: id, password, role })
        });
        const data = await response.json();
        
        if (response.ok) {
            currentUser = data.user;
            if (role === 'citizen') {
                setupCitizenDashboard();
                showView('citizen-dashboard');
            } else {
                setupLawyerDashboard();
                showView('lawyer-dashboard');
            }
            showToast('Login successful!', 'success');
        } else {
            showToast(data.error || 'Invalid credentials', 'error');
        }
    } catch (err) {
        console.warn("Backend not detected. Falling back to mock logic.");
        if (role === 'citizen' && id.startsWith('NS-')) {
            currentUser = { id: id, role: 'citizen', name: 'Citizen User' };
            setupCitizenDashboard();
            showView('citizen-dashboard');
            showToast('Login successful!', 'success');
        } else if (role === 'lawyer' && id.startsWith('LW-')) {
            currentUser = { id: id, role: 'lawyer', name: 'Adv. Test Lawyer' };
            setupLawyerDashboard();
            showView('lawyer-dashboard');
            showToast('Login successful as Lawyer!', 'success');
        } else {
            showToast('Invalid User ID for the selected role.', 'error');
        }
    }
}

function logout() {
    currentUser = null;
    showView('login');
    document.getElementById('form-login').reset();
    showToast('Logged out successfully.', 'info');
}

// Dashboards Setup
function setupCitizenDashboard() {
    document.getElementById('cit-name-display').innerText = currentUser.name;
    document.getElementById('cit-id-display').innerText = `ID: ${currentUser.id}`;
    document.getElementById('ai-issue-desc').value = '';
    document.getElementById('ai-results').classList.add('hidden');
    document.getElementById('lawyer-recs').classList.add('hidden');
    switchCitTab('overview');
}

function switchCitTab(tabId) {
    // Hide all tabs
    document.getElementById('cit-tab-overview').classList.add('hidden');
    document.getElementById('cit-tab-cases').classList.add('hidden');
    document.getElementById('cit-tab-info').classList.add('hidden');
    
    // Show selected
    document.getElementById(`cit-tab-${tabId}`).classList.remove('hidden');
    
    // Update active state on nav links
    document.getElementById('nav-cit-overview').classList.remove('active');
    document.getElementById('nav-cit-cases').classList.remove('active');
    document.getElementById('nav-cit-info').classList.remove('active');
    
    document.getElementById(`nav-cit-${tabId}`).classList.add('active');
}

function setupLawyerDashboard() {
    document.getElementById('law-name-display').innerText = currentUser.name;
    
    const reqList = document.getElementById('requests-list');
    reqList.innerHTML = '';
    
    mockCaseRequests.forEach(req => {
        const item = document.createElement('div');
        item.className = 'request-item';
        item.innerHTML = `
            <div class="req-header">
                <strong>${req.citizenName}</strong>
                <span class="req-id">${req.reqId} &bull; ${req.date}</span>
            </div>
            <div class="req-desc">"${req.desc}"</div>
            <div class="req-actions">
                <button class="btn btn-primary btn-small" onclick="showToast('Case Request Accepted!', 'success')">Accept Case</button>
                <button class="btn btn-outline btn-small" onclick="showToast('Message sent to client', 'info')">Message Client</button>
            </div>
        `;
        reqList.appendChild(item);
    });
    
    document.getElementById('case-badge').innerText = mockCaseRequests.length;
}

// AI Feature
function analyzeIssue(e) {
    e.preventDefault();
    const desc = document.getElementById('ai-issue-desc').value.toLowerCase();
    
    if(!desc.trim()) return;

    document.getElementById('ai-results').classList.remove('hidden');
    document.getElementById('ai-loader').classList.remove('hidden');
    document.getElementById('ai-report').classList.add('hidden');
    document.getElementById('lawyer-recs').classList.add('hidden');

    // Simulate Network Delay
    setTimeout(() => {
        document.getElementById('ai-loader').classList.add('hidden');
        
        // Find best match or default
        let result = aiMockRules.find(rule => rule.keywords.some(kw => desc.includes(kw)));
        
        if (!result) {
            result = {
                ipc: "General Legal Counsel needed",
                type: "Undetermined / Mixed",
                punish: "Depends on specific facts.",
                cost: "Consultation Required (approx: ₹1,000 - ₹5,000)"
            };
        }

        document.getElementById('rep-ipc').innerText = result.ipc;
        document.getElementById('rep-type').innerText = result.type;
        document.getElementById('rep-punish').innerText = result.punish;
        document.getElementById('rep-cost').innerText = result.cost;
        
        document.getElementById('ai-report').classList.remove('hidden');
        
    }, 1500);
}

// Lawyer Recommendation Feature
function showLawyerRecommendations() {
    const grid = document.getElementById('lawyer-grid');
    grid.innerHTML = ''; // Start empty
    
    // Reset selection to default disabled option
    document.getElementById('lawyer-type-filter').value = "";
    
    document.getElementById('lawyer-recs').classList.remove('hidden');
    // Scroll to recommendations
    document.getElementById('lawyer-recs').scrollIntoView({ behavior: 'smooth' });
}

function filterLawyers() {
    const grid = document.getElementById('lawyer-grid');
    grid.innerHTML = '';
    
    const selectedType = document.getElementById('lawyer-type-filter').value;
    if (!selectedType) return;
    
    let filtered = mockLawyers;
    if (selectedType !== "All") {
        filtered = mockLawyers.filter(lw => lw.spec === selectedType);
    }
    
    if (filtered.length === 0) {
        grid.innerHTML = '<p class="text-muted" style="grid-column: 1/-1; text-align: center;">No verified lawyers found for this category at the moment.</p>';
        return;
    }
    
    filtered.forEach(lw => {
        const div = document.createElement('div');
        div.className = 'lawyer-card';
        div.innerHTML = `
            <div class="lawyer-header">
                <div class="avatar bg-gold text-dark"><i class="ri-scales-line"></i></div>
                <div class="lawyer-info">
                    <h4>${lw.name} <i class="ri-verified-badge-fill text-green" title="Verified"></i></h4>
                    <p>${lw.spec} &bull; ${lw.location}</p>
                </div>
            </div>
            <div class="lawyer-stats">
                <span title="Experience"><i class="ri-briefcase-4-line text-blue"></i> ${lw.exp} Yrs</span>
                <span title="Success Rate"><i class="ri-award-line text-gold"></i> ${lw.success}% Success</span>
            </div>
            <p class="text-muted mb-4"><i class="ri-cash-line"></i> ${lw.budget}</p>
            <button class="btn btn-outline w-100" onclick="openBookingModal('${lw.name}', '${lw.spec}')">Book Consultation</button>
        `;
        grid.appendChild(div);
    });
}

function closeLawyerRecs() {
    document.getElementById('lawyer-recs').classList.add('hidden');
}

// Modals
function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
}

function openBookingModal(name, spec) {
    document.getElementById('modal-lawyer-name').innerText = `Consult with ${name}`;
    document.getElementById('modal-lawyer-details').innerText = `Specialization: ${spec}`;
    document.getElementById('booking-modal').classList.remove('hidden');
}

function submitBooking(e) {
    e.preventDefault();
    closeModal('booking-modal');
    showToast('Consultation request sent successfully! The lawyer will review it.', 'success');
}

// UI Utilities - Toast notification
function showToast(msg, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="${type === 'success' ? 'ri-check-line' : type === 'error' ? 'ri-error-warning-line' : 'ri-information-line'}"></i> ${msg}`;
    
    container.appendChild(toast);
    
    // Trigger animation
    setTimeout(() => toast.classList.add('show'), 10);
    
    // Remove after 3s
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Initialize Landing Page animations
document.addEventListener('DOMContentLoaded', () => {
    // any initialization logic
});
