const API_URL = 'https://jsonplaceholder.typicode.com/users';

// State management
let usersData = [];
let isAscending = true;

// DOM Elements
const userGrid = document.getElementById('userGrid');
const searchInput = document.getElementById('searchInput');
const sortBtn = document.getElementById('sortBtn');
const themeToggle = document.getElementById('themeToggle');
const loadingState = document.getElementById('loading');
const errorState = document.getElementById('error');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    fetchUsers();
});

// --- Theme Management (Bonus) ---
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme); // Save preference
});

// --- API Integration ---
async function fetchUsers() {
    try {
        toggleLoading(true);
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        usersData = await response.json();
        
        // Initial sort (A-Z)
        usersData.sort((a, b) => a.name.localeCompare(b.name));
        renderUsers(usersData);
        
    } catch (error) {
        showError('Failed to load user data. Please try again later.');
        console.error('Fetch error:', error);
    } finally {
        toggleLoading(false);
    }
}

// --- UI Rendering ---
function renderUsers(users) {
    userGrid.innerHTML = '';
    
    if (users.length === 0) {
        userGrid.innerHTML = '<p class="status-message">No users found matching your search.</p>';
        return;
    }

    const fragment = document.createDocumentFragment();

    users.forEach(user => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Username:</strong> @${user.username}</p>
            <p><strong>Email:</strong> <a href="mailto:${user.email}">${user.email}</a></p>
            <p><strong>Phone:</strong> ${user.phone.split(' ')[0]}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
            <p><strong>Website:</strong> <a href="http://${user.website}" target="_blank" rel="noopener noreferrer">${user.website}</a></p>
        `;
        fragment.appendChild(card);
    });

    userGrid.appendChild(fragment);
}

// --- Event Listeners ---

// Search Functionality
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase().trim();
    
    const filteredUsers = usersData.filter(user => 
        user.name.toLowerCase().includes(searchTerm) ||
        user.username.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm)
    );
    
    renderUsers(filteredUsers);
});

// Sort Functionality (Bonus)
sortBtn.addEventListener('click', () => {
    isAscending = !isAscending;
    
    usersData.sort((a, b) => {
        return isAscending 
            ? a.name.localeCompare(b.name) 
            : b.name.localeCompare(a.name);
    });
    
    sortBtn.textContent = isAscending ? 'Sort: A-Z' : 'Sort: Z-A';
    
    // Re-apply current search filter before rendering
    const currentSearch = searchInput.value.toLowerCase().trim();
    const filteredUsers = usersData.filter(user => 
        user.name.toLowerCase().includes(currentSearch) ||
        user.username.toLowerCase().includes(currentSearch) ||
        user.email.toLowerCase().includes(currentSearch)
    );
    
    renderUsers(filteredUsers);
});

// --- Utility Functions ---
function toggleLoading(isLoading) {
    if (isLoading) {
        loadingState.classList.remove('hidden');
        userGrid.classList.add('hidden');
    } else {
        loadingState.classList.add('hidden');
        userGrid.classList.remove('hidden');
    }
}

function showError(message) {
    errorState.textContent = message;
    errorState.classList.remove('hidden');
}