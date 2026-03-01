 // =============================
// API CONFIGURATION
// =============================
const API_URL = 'http://localhost:5000/api';

// =============================
// AUTH HELPER FUNCTIONS
// =============================
function getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': token ? 'Bearer ${token}' : ''
    };
}

// Get current user
function getCurrentUser() {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
}

// =============================
// COMPANIES DATA AND FUNCTIONS
// =============================
console.log('companies.js LOADED');

// Sample companies data - KEEPING SAME ORDER
const companiesData = [
    {
        id: 1,
        name: 'Microsoft Pakistan',
        industry: 'Software & IT',
        description: 'Global technology company specializing in software, cloud computing, and AI solutions.',
        location: 'Karachi, Islamabad, Lahore',
        jobsAvailable: 12,
        logo: '🏢',
        website: 'https://microsoft.com'
    },
    {
        id: 2,
        name: 'Systems Limited',
        industry: 'IT Services',
        description: 'Pakistan\'s leading IT company providing software development and consulting services.',
        location: 'Lahore, Karachi',
        jobsAvailable: 8,
        logo: '💻',
        website: 'https://systemsltd.com'
    },
    {
        id: 3,
        name: 'Arbisoft',
        industry: 'Software',
        description: 'Software development company specializing in Python/Django and AI/ML solutions.',
        location: 'Lahore',
        jobsAvailable: 5,
        logo: '🤖',
        website: 'https://arbisoft.com'
    },
    {
        id: 4,
        name: '10Pearls',
        industry: 'Software & Digital',
        description: 'Digital transformation company focusing on mobile apps, web development, and UX design.',
        location: 'Karachi, Islamabad',
        jobsAvailable: 7,
        logo: '📱',
        website: 'https://10pearls.com'
    },
    {
        id: 5,
        name: 'Techlogix',
        industry: 'IT Consulting',
        description: 'IT consulting and software development firm with global clients.',
        location: 'Karachi, Lahore',
        jobsAvailable: 6,
        logo: '🔧',
        website: 'https://techlogix.com'
    },
    {
        id: 6,
        name: 'Confiz',
        industry: 'Software',
        description: 'Software product development company specializing in enterprise solutions.',
        location: 'Lahore',
        jobsAvailable: 4,
        logo: '🚀',
        website: 'https://confiz.com'
    },
    {
        id: 7,
        name: 'Tintash',
        industry: 'Gaming & Apps',
        description: 'Mobile game and app development studio creating interactive experiences.',
        location: 'Lahore',
        jobsAvailable: 3,
        logo: '🎮',
        website: 'https://tintash.com'
    },
    {
        id: 8,
        name: 'Airlift',
        industry: 'E-commerce',
        description: 'Ride-hailing and logistics platform transforming urban transportation.',
        location: 'Lahore, Karachi',
        jobsAvailable: 9,
        logo: '🚗',
        website: 'https://airlift.com'
    }
];

// =============================
// LOAD COMPANIES FROM API
// =============================
async function loadCompaniesFromAPI() {
    console.log('Loading companies from API...');
    
    try {
        const response = await fetch('${API_URL}/profile/companies', {
            method: 'GET',
            headers: getAuthHeaders()
        });
        
        const data = await response.json();
        
        if (data.success && data.companies) {
            return data.companies;
        } else {
            return null;
        }
    } catch (error) {
        console.error('Error loading companies from API:', error);
        return null;
    }
}

// =============================
// LOAD COMPANIES TO THE PAGE
// =============================
async function loadCompanies(filter = 'all') {
    console.log('Loading companies with filter:', filter);
    
    const companiesList = document.getElementById('companiesList');
    const loadingMessage = document.getElementById('loadingMessage');
    const noResults = document.getElementById('noResults');
    
    if (!companiesList) {
        console.error('companiesList element not found!');
        return;
    }
    
    // Clear existing content
    companiesList.innerHTML = '';
    
    if (loadingMessage) loadingMessage.style.display = 'block';
    if (noResults) noResults.style.display = 'none';
    
    // Try to load from API first
    let apiCompanies = await loadCompaniesFromAPI();
    
    // Use local data if API fails
    let filteredCompanies = companiesData;
    
    if (apiCompanies && apiCompanies.length > 0) {
        // Transform API data to match our format
        filteredCompanies = apiCompanies.map(company => ({
            id: company.id,
            name: company.company_name || company.name,
            industry: company.industry || 'Technology',
            description: company.description || 'No description available',
            location: company.location || 'Pakistan',
            jobsAvailable: company.jobs_count || 0,
            logo: getLogoForCompany(company.company_name || company.name),
            website: company.website || '#'
        }));
    }
    
    // Filter companies if needed
    if (filter !== 'all') {
        filteredCompanies = filteredCompanies.filter(company => 
            company.industry.toLowerCase().includes(filter.toLowerCase()) ||
            company.name.toLowerCase().includes(filter.toLowerCase())
        );
    }
    
    // Simulate loading delay (remove in production)
    setTimeout(() => {
        if (loadingMessage) loadingMessage.style.display = 'none';
        
        if (filteredCompanies.length === 0) {
            if (noResults) noResults.style.display = 'block';
            return;
        }
        
        // Create HTML for each company
        filteredCompanies.forEach(company => {
            const companyCard = createCompanyCard(company);
            companiesList.appendChild(companyCard);
        });
    }, 500);
}

// =============================
// CREATE COMPANY CARD
// =============================
function createCompanyCard(company) {
    const companyCard = document.createElement('div');
    companyCard.className = 'company-card';
    companyCard.style.cssText = `
        background: white;
        border-radius: 10px;
        padding: 20px;
        margin-bottom: 20px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        display: flex;
        gap: 20px;
        transition: transform 0.3s ease;
    `;
    
    companyCard.innerHTML = `
        <div class="company-logo" style="
            width: 80px;
            height: 80px;
            background: #667eea;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 40px;
            color: white;
        ">
            ${company.logo}
        </div>
        <div class="company-info" style="flex: 1;">
            <h3 class="company-name" style="margin: 0 0 5px 0; color: #333;">${company.name}</h3>
            <p class="company-industry" style="margin: 5px 0; color: #667eea;">🏷️ ${company.industry}</p>
            <p class="company-desc" style="margin: 10px 0; color: #666; line-height: 1.5;">${company.description}</p>
            
            <div class="company-stats" style="display: flex; gap: 30px; margin: 15px 0;">
                <div class="stat" style="text-align: center;">
                    <div class="stat-value" style="font-size: 24px; font-weight: bold; color: #667eea;">${company.jobsAvailable}</div>
                    <div style="color: #666;">Jobs Open</div>
                </div>
                <div class="stat" style="text-align: center;">
                    <div class="stat-value" style="font-size: 24px; font-weight: bold; color: #667eea;">📍</div>
                    <div style="color: #666;">${company.location.split(',')[0]}</div>
                </div>
            </div>
            
            <a href="company-details.html?id=${company.id}" class="view-btn" style="
                display: inline-block;
                padding: 10px 20px;
                background: #667eea;
                color: white;
                text-decoration: none;
                border-radius: 5px;
                font-weight: bold;
                transition: background 0.3s ease;
            " onmouseover="this.style.background='#5a67d8'" onmouseout="this.style.background='#667eea'">
                View Details & Jobs →
            </a>
        </div>
    `;
    
    return companyCard;
}

// =============================
// GET LOGO FOR COMPANY
// =============================
function getLogoForCompany(companyName) {
    const logos = {
        'Microsoft': '🏢',
        'Systems Limited': '💻',
        'Arbisoft': '🤖',
        '10Pearls': '📱',
        'Techlogix': '🔧',
        'Confiz': '🚀',
        'Tintash': '🎮',
        'Airlift': '🚗'
    };
    
    for (const [key, value] of Object.entries(logos)) {
        if (companyName.includes(key)) {
            return value;
        }
    }
    
    return '🏢'; // Default logo
}

// =============================
// SEARCH COMPANIES
// =============================
function searchCompanies() {
    const searchInput = document.getElementById('searchInput');
    
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    const companiesList = document.getElementById('companiesList');
    const noResults = document.getElementById('noResults');
    
    if (!companiesList) return;
    
    companiesList.innerHTML = '';
    
    if (!searchTerm.trim()) {
        loadCompanies();
        return;
    }
    
    const filteredCompanies = companiesData.filter(company => 
        company.name.toLowerCase().includes(searchTerm) ||
        company.industry.toLowerCase().includes(searchTerm) ||
        company.location.toLowerCase().includes(searchTerm) ||
        company.description.toLowerCase().includes(searchTerm)
    );
    
    if (filteredCompanies.length === 0) {
        if (noResults) noResults.style.display = 'block';
    } else {
        if (noResults) noResults.style.display = 'none';
        
        filteredCompanies.forEach(company => {
            const companyCard = createCompanyCard(company);
            companiesList.appendChild(companyCard);
        });
    }
}

// =============================
// FILTER COMPANIES BY CATEGORY
// =============================
function filterCompanies(category, event) {
    console.log('Filtering companies by category:', category);
    
    // Update active button
    if (event && event.target) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        event.target.classList.add('active');
    }
    
    loadCompanies(category);
}

// =============================
// LOAD COMPANY DETAILS (FOR REDIRECT)
// =============================
function viewCompanyDetails(companyId) {
    window.location.href = 'company-details.html?id=${companyId}';
}

// =============================
// INITIALIZATION
// =============================
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded in companies.js');
    
    // Check if we're on the companies browse page
    if (document.getElementById('companiesList')) {
        loadCompanies();
    }
    
    // Setup search input listener
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            searchCompanies();
        });
    }
    
    // Setup filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const category = this.getAttribute('data-category') || 'all';
            filterCompanies(category, e);
        });
    });
});

// Make functions global
window.loadCompanies = loadCompanies;
window.searchCompanies = searchCompanies;
window.filterCompanies = filterCompanies;
window.viewCompanyDetails = viewCompanyDetails;