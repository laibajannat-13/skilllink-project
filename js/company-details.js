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
// COMPANY DETAILS PAGE FUNCTIONS
// =============================
console.log('company-details.js LOADED');

// Company details data matching your HTML IDs - CORRECT ORDER
const companyDetailsData = {
    '1': {
        id: 1,
        name: 'Microsoft Pakistan',
        industry: 'Software & IT Services',
        logo: '🏢',
        locations: 'Karachi, Islamabad, Lahore',
        size: '10,000+ employees',
        founded: '1975',
        headquarters: 'Redmond, USA',
        description: 'Microsoft is a global technology company that develops, manufactures, licenses, supports, and sells computer software, consumer electronics, personal computers, and related services.',
        website: 'https://microsoft.com',
        openJobs: 15,
        rating: 4.8
    },
    '2': {
        id: 2,
        name: 'Systems Limited',
        industry: 'IT Services & Consulting',
        logo: '🏛️',
        locations: 'Lahore, Karachi, Islamabad',
        size: '1,500+ employees',
        founded: '1977',
        headquarters: 'Lahore, Pakistan',
        description: 'Pakistan\'s leading IT company providing enterprise software development, digital transformation, and IT consulting services globally. Systems Limited has been at the forefront of technology innovation in Pakistan for over 45 years.',
        website: 'https://systemsltd.com',
        openJobs: 20,
        rating: 4.3
    },
    '3': {
        id: 3,
        name: 'Arbisoft',
        industry: 'Software Development',
        logo: '💻',
        locations: 'Lahore',
        size: '300+ employees',
        founded: '2007',
        headquarters: 'Lahore, Pakistan',
        description: 'Arbisoft is a leading software development company specializing in EdTech, AI, and enterprise solutions. We build scalable applications for global clients.',
        website: 'https://arbisoft.com',
        openJobs: 8,
        rating: 4.6
    },
    '4': {
        id: 4,
        name: '10Pearls',
        industry: 'Digital Transformation',
        logo: '🔮',
        locations: 'Karachi, Lahore, Islamabad',
        size: '700+ employees',
        founded: '2004',
        headquarters: 'Karachi, Pakistan',
        description: '10Pearls is a digital transformation partner helping businesses innovate and grow through user-centered design, development, and cutting-edge technology solutions.',
        website: 'https://10pearls.com',
        openJobs: 12,
        rating: 4.7
    },
    '5': {
        id: 5,
        name: 'Techlogix',
        industry: 'IT Consulting',
        logo: '⚙️',
        locations: 'Karachi, Lahore',
        size: '400+ employees',
        founded: '1996',
        headquarters: 'Karachi, Pakistan',
        description: 'Techlogix is a global technology consulting firm providing strategy, design, and implementation services for enterprise digital transformation.',
        website: 'https://techlogix.com',
        openJobs: 10,
        rating: 4.5
    },
    '6': {
        id: 6,
        name: 'Confiz',
        industry: 'Software Solutions',
        logo: '🎯',
        locations: 'Lahore',
        size: '250+ employees',
        founded: '2005',
        headquarters: 'Lahore, Pakistan',
        description: 'Confiz provides end-to-end software development services, specializing in enterprise solutions, mobile apps, and cloud-based platforms.',
        website: 'https://confiz.com',
        openJobs: 6,
        rating: 4.4
    },
    '7': {
        id: 7,
        name: 'Tintash',
        industry: 'Gaming & Apps',
        logo: '🎮',
        locations: 'Lahore',
        size: '150+ employees',
        founded: '2008',
        headquarters: 'Lahore, Pakistan',
        description: 'Tintash specializes in mobile game development, educational apps, and interactive digital experiences for global audiences.',
        website: 'https://tintash.com',
        openJobs: 5,
        rating: 4.9
    },
    '8': {
        id: 8,
        name: 'Airlift',
        industry: 'Logistics & Transport',
        logo: '🚌',
        locations: 'Lahore, Karachi, Islamabad',
        size: '200+ employees',
        founded: '2017',
        headquarters: 'Lahore, Pakistan',
        description: 'Airlift is a revolutionary transport and logistics platform connecting riders and drivers through innovative technology solutions. The company has transformed public transportation in Pakistan.',
        website: 'https://airlift.com',
        openJobs: 9,
        rating: 4.2
    }
};

// Company jobs data - CORRECT ORDER
const companyJobsData = {
    '1': [ // Microsoft Pakistan
        {
            id: 101,
            title: 'Software Engineer',
            type: 'Full-time',
            location: 'Karachi',
            experience: '2+ years',
            description: 'Develop and maintain software applications using .NET and React.',
            requirements: ['C#', '.NET Core', 'React', 'SQL Server'],
            salary: 'PKR 120,000 - 180,000',
            posted: '2 days ago'
        },
        {
            id: 102,
            title: 'DevOps Engineer',
            type: 'Full-time',
            location: 'Islamabad',
            experience: '3+ years',
            description: 'Manage cloud infrastructure and CI/CD pipelines.',
            requirements: ['Azure', 'Docker', 'Kubernetes', 'Terraform'],
            salary: 'PKR 150,000 - 220,000',
            posted: '1 week ago'
        }
    ],
    '2': [ // Systems Limited
        {
            id: 201,
            title: 'Java Developer',
            type: 'Full-time',
            location: 'Lahore',
            experience: '3+ years',
            description: 'Develop enterprise Java applications using Spring Boot and microservices architecture.',
            requirements: ['Java', 'Spring Boot', 'Hibernate', 'Microservices', 'SQL'],
            salary: 'PKR 80,000 - 140,000',
            posted: '3 days ago'
        },
        {
            id: 202,
            title: 'DevOps Engineer',
            type: 'Full-time',
            location: 'Karachi',
            experience: '2+ years',
            description: 'Manage CI/CD pipelines and cloud infrastructure on AWS.',
            requirements: ['AWS', 'Docker', 'Jenkins', 'Linux', 'Terraform'],
            salary: 'PKR 120,000 - 180,000',
            posted: '5 days ago'
        }
    ],
    '3': [ // Arbisoft
        {
            id: 301,
            title: 'Python Developer',
            type: 'Full-time',
            location: 'Lahore',
            experience: '1+ years',
            description: 'Develop backend services using Python and Django.',
            requirements: ['Python', 'Django', 'PostgreSQL', 'REST APIs'],
            salary: 'PKR 90,000 - 150,000',
            posted: '2 days ago'
        },
        {
            id: 302,
            title: 'Full Stack Developer',
            type: 'Full-time',
            location: 'Lahore',
            experience: '2+ years',
            description: 'Work on both frontend and backend using React and Django.',
            requirements: ['React', 'Django', 'JavaScript', 'PostgreSQL'],
            salary: 'PKR 100,000 - 160,000',
            posted: '1 week ago'
        }
    ],
    '4': [ // 10Pearls
        {
            id: 401,
            title: 'Mobile App Developer',
            type: 'Full-time',
            location: 'Karachi',
            experience: '2+ years',
            description: 'Develop cross-platform mobile apps using React Native.',
            requirements: ['React Native', 'JavaScript', 'iOS', 'Android', 'Firebase'],
            salary: 'PKR 120,000 - 180,000',
            posted: '3 days ago'
        },
        {
            id: 402,
            title: 'Full Stack Developer',
            type: 'Full-time',
            location: 'Karachi',
            experience: '3+ years',
            description: 'Build web applications using modern JavaScript frameworks.',
            requirements: ['Node.js', 'React', 'MongoDB', 'AWS'],
            salary: 'PKR 130,000 - 190,000',
            posted: '4 days ago'
        }
    ],
    '5': [ // Techlogix
        {
            id: 501,
            title: 'Business Analyst',
            type: 'Full-time',
            location: 'Karachi',
            experience: '3+ years',
            description: 'Analyze business requirements and create technical specifications.',
            requirements: ['Business Analysis', 'UML', 'Agile', 'Documentation'],
            salary: 'PKR 80,000 - 130,000',
            posted: '1 week ago'
        },
        {
            id: 502,
            title: 'Cloud Architect',
            type: 'Full-time',
            location: 'Islamabad',
            experience: '4+ years',
            description: 'Design and implement cloud solutions for enterprise clients.',
            requirements: ['AWS', 'Azure', 'Cloud Architecture', 'Security'],
            salary: 'PKR 200,000 - 280,000',
            posted: '2 days ago'
        }
    ],
    '6': [ // Confiz
        {
            id: 601,
            title: '.NET Developer',
            type: 'Full-time',
            location: 'Lahore',
            experience: '2+ years',
            description: 'Develop enterprise applications using .NET framework.',
            requirements: ['.NET', 'C#', 'SQL Server', 'Angular'],
            salary: 'PKR 90,000 - 150,000',
            posted: '3 days ago'
        },
        {
            id: 602,
            title: 'Project Manager',
            type: 'Full-time',
            location: 'Lahore',
            experience: '5+ years',
            description: 'Lead software development projects and manage client relationships.',
            requirements: ['PMP', 'Agile', 'Scrum', 'JIRA', 'Client Management'],
            salary: 'PKR 150,000 - 220,000',
            posted: '1 week ago'
        }
    ],
    '7': [ // Tintash
        {
            id: 701,
            title: 'Game Developer',
            type: 'Full-time',
            location: 'Lahore',
            experience: '2+ years',
            description: 'Develop mobile games using Unity engine.',
            requirements: ['Unity', 'C#', '3D Modeling', 'Game Physics'],
            salary: 'PKR 100,000 - 160,000',
            posted: '4 days ago'
        },
        {
            id: 702,
            title: 'QA Engineer',
            type: 'Full-time',
            location: 'Lahore',
            experience: '1+ years',
            description: 'Test mobile games and applications for quality assurance.',
            requirements: ['Manual Testing', 'Test Cases', 'Bug Tracking', 'JIRA'],
            salary: 'PKR 60,000 - 90,000',
            posted: '2 days ago'
        }
    ],
    '8': [ // Airlift
        {
            id: 801,
            title: 'Backend Engineer',
            type: 'Full-time',
            location: 'Lahore',
            experience: '3+ years',
            description: 'Build scalable backend systems for ride-hailing platform.',
            requirements: ['Node.js', 'Go', 'PostgreSQL', 'MongoDB', 'Redis'],
            salary: 'PKR 130,000 - 200,000',
            posted: '3 days ago'
        },
        {
            id: 802,
            title: 'Product Manager',
            type: 'Full-time',
            location: 'Karachi',
            experience: '3+ years',
            description: 'Define product strategy and roadmap for logistics solutions.',
            requirements: ['Product Management', 'Agile', 'Analytics', 'User Stories'],
            salary: 'PKR 180,000 - 250,000',
            posted: '1 week ago'
        }
    ]
};

// =============================
// LOAD COMPANY DETAILS
// =============================
async function loadCompanyDetails() {
    console.log('Loading company details...');
    
    // Get ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const companyId = urlParams.get('id') || '1';
    
    console.log('Loading company ID:', companyId);
    
    try {
        // Try API first
        const token = localStorage.getItem('token');
        
        if (token) {
            const response = await fetch('${API_URL}/profile/company/${companyId}', {
                method: 'GET',
                headers: getAuthHeaders()
            });
            
            const data = await response.json();
            
            if (data.success && data.company) {
                displayCompanyDetailsFromAPI(data.company);
                loadCompanyJobsFromAPI(companyId);
                return;
            }
        }
        
        // Fallback to local data
        displayCompanyDetailsFromLocal(companyId);
        
    } catch (error) {
        console.error('Error loading company from API:', error);
        // Fallback to local data
        displayCompanyDetailsFromLocal(companyId);
    }
}

// =============================
// DISPLAY COMPANY DETAILS FROM LOCAL
// =============================
function displayCompanyDetailsFromLocal(companyId) {
    const company = companyDetailsData[companyId];
    
    if (!company) {
        console.error('Company not found for ID:', companyId);
        const nameEl = document.getElementById('companyName');
        if (nameEl) nameEl.textContent = 'Company not found';
        return;
    }
    
    console.log('Company found:', company.name);
    
    // Update all elements
    const elements = {
        'companyLogo': company.logo,
        'companyName': company.name,
        'companyNameShort': company.name,
        'companyIndustry': company.industry,
        'companyLocations': company.locations,
        'companySize': company.size,
        'companyFounded': company.founded,
        'companyHQ': company.headquarters,
        'companyDescription': company.description
    };
    
    // Update each element
    for (const [id, value] of Object.entries(elements)) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        } else {
            console.warn('Element not found: ' + id);
        }
    }
    
    // Update jobs count
    const jobsCountElement = document.getElementById('jobsCount');
    if (jobsCountElement) {
        jobsCountElement.textContent = company.openJobs + ' open jobs';
    }
    
    // Update website link
    const websiteLink = document.getElementById('companyWebsiteLink');
    if (websiteLink) {
        websiteLink.href = company.website;
        websiteLink.textContent = 'Visit ' + company.name + ' Website';
    }
    
    // Load jobs for this company
    loadCompanyJobsFromLocal(companyId, company.name);
    
    console.log('Company details loaded successfully!');
}

// =============================
// DISPLAY COMPANY DETAILS FROM API
// =============================
function displayCompanyDetailsFromAPI(company) {
    // Update all elements
    const elements = {
        'companyLogo': '🏢', // Default logo
        'companyName': company.company_name || company.name,
        'companyNameShort': company.company_name || company.name,
        'companyIndustry': company.industry || 'Technology',
        'companyLocations': company.location || 'Multiple locations',
        'companySize': 'Not specified',
        'companyFounded': 'Not specified',
        'companyHQ': company.location || 'Pakistan',
        'companyDescription': company.description || 'No description available'
    };
    
    // Update each element
    for (const [id, value] of Object.entries(elements)) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    }
    
    // Update website link
    const websiteLink = document.getElementById('companyWebsiteLink');
    if (websiteLink && company.website) {
        websiteLink.href = company.website;
        websiteLink.textContent = 'Visit ' + (company.company_name || 'Company') + ' Website';
    }
}

// =============================
// LOAD COMPANY JOBS FROM LOCAL
// =============================
function loadCompanyJobsFromLocal(companyId, companyName) {
    const jobsList = document.getElementById('jobsList');
    if (!jobsList) return;
    
    const jobs = companyJobsData[companyId] || [];
    
    if (jobs.length === 0) {
        jobsList.innerHTML = '<div class="error" style="text-align: center; padding: 20px; color: #666;">No jobs currently available for this company.</div>';
        return;
    }
    
    let jobsHTML = '';
    
    jobs.forEach((job, index) => {
        // Create requirements list HTML
        let requirementsHTML = '';
        if (job.requirements && job.requirements.length > 0) {
            job.requirements.forEach(req => {
                requirementsHTML += '<li style="margin: 5px 0;">✅ ' + req + '</li>';
            });
        } else {
            requirementsHTML += '<li>No specific requirements listed</li>';
        }
        
        jobsHTML += `
            <div class="job-card" style="
                background: white;
                border-radius: 10px;
                padding: 20px;
                margin-bottom: 20px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            ">
                <h4 style="margin: 0 0 10px 0; color: #333; font-size: 18px;">${job.title}</h4>
                <div style="margin: 10px 0; display: flex; gap: 15px; flex-wrap: wrap;">
                    <span style="background: #e3f2fd; padding: 5px 10px; border-radius: 5px; color: #1565c0;">📝 ${job.type}</span>
                    <span style="background: #e3f2fd; padding: 5px 10px; border-radius: 5px; color: #1565c0;">📍 ${job.location}</span>
                    <span style="background: #e3f2fd; padding: 5px 10px; border-radius: 5px; color: #1565c0;">⏳ ${job.experience}</span>
                    <span style="background: #e3f2fd; padding: 5px 10px; border-radius: 5px; color: #1565c0;">💰 ${job.salary}</span>
                </div>
                <p style="margin: 10px 0; color: #666; line-height: 1.5;">${job.description}</p>
                <div style="margin: 15px 0;">
                    <div style="font-weight: bold; margin-bottom: 5px; color: #374151;">Requirements:</div>
                    <ul style="margin: 5px 0; padding-left: 20px; color: #555;">
                        ${requirementsHTML}
                    </ul>
                </div>
                <a href="apply-job.html?id=${job.id}" class="view-job-btn" style="
                    display: inline-block;
                    padding: 10px 20px;
                    background: #667eea;
                    color: white;
                    text-decoration: none;
                    border-radius: 5px;
                    font-weight: bold;
                    margin-top: 10px;
                ">Apply Now</a>
            </div>
        `;
    });
    
    jobsList.innerHTML = jobsHTML;
}

// =============================
// LOAD COMPANY JOBS FROM API
// =============================
async function loadCompanyJobsFromAPI(companyId) {
    const jobsList = document.getElementById('jobsList');
    if (!jobsList) return;
    
    try {
        const response = await fetch('${API_URL}/jobs/company/${companyId}', {
            method: 'GET',
            headers: getAuthHeaders()
        });
        
        const data = await response.json();
        
        if (data.success && data.jobs && data.jobs.length > 0) {
            displayJobsFromAPI(data.jobs);
        } else {
            // Fallback to local
            loadCompanyJobsFromLocal(companyId);
        }
    } catch (error) {
        console.error('Error loading jobs from API:', error);
        // Fallback to local
        loadCompanyJobsFromLocal(companyId);
    }
}

// =============================
// DISPLAY JOBS FROM API
// =============================
function displayJobsFromAPI(jobs) {
    const jobsList = document.getElementById('jobsList');
    if (!jobsList) return;
    
    let jobsHTML = '';
    
    jobs.forEach(job => {
        // Parse requirements
        let requirements = [];
        try {
            requirements = typeof job.requirements === 'string' 
                ? JSON.parse(job.requirements) 
                : (job.requirements || []);
        } catch (e) {
            requirements = [job.requirements || 'Experience required'];
        }
        
        let requirementsHTML = '';
        requirements.forEach(req => {
            requirementsHTML += '<li style="margin: 5px 0;">✅ ' + req + '</li>';
        });
        
        jobsHTML += `
            <div class="job-card" style="
                background: white;
                border-radius: 10px;
                padding: 20px;
                margin-bottom: 20px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            ">
                <h4 style="margin: 0 0 10px 0; color: #333; font-size: 18px;">${job.title}</h4>
                <div style="margin: 10px 0; display: flex; gap: 15px; flex-wrap: wrap;">
                    <span style="background: #e3f2fd; padding: 5px 10px; border-radius: 5px; color: #1565c0;">📝 ${job.job_type || 'Full-time'}</span>
                    <span style="background: #e3f2fd; padding: 5px 10px; border-radius: 5px; color: #1565c0;">📍 ${job.location}</span>
                    <span style="background: #e3f2fd; padding: 5px 10px; border-radius: 5px; color: #1565c0;">💰 ${job.salary_range || 'Not specified'}</span>
                </div>
                <p style="margin: 10px 0; color: #666; line-height: 1.5;">${job.description || 'No description available'}</p>
                <div style="margin: 15px 0;">
                    <div style="font-weight: bold; margin-bottom: 5px; color: #374151;">Requirements:</div>
                    <ul style="margin: 5px 0; padding-left: 20px; color: #555;">
                        ${requirementsHTML}
                    </ul>
                </div>
                <a href="apply-job.html?id=${job.id}" class="view-job-btn" style="
                    display: inline-block;
                    padding: 10px 20px;
                    background: #667eea;
                    color: white;
                    text-decoration: none;
                    border-radius: 5px;
                    font-weight: bold;
                    margin-top: 10px;
                ">Apply Now</a>
            </div>
        `;
    });
    
    jobsList.innerHTML = jobsHTML;
}

// =============================
// APPLY TO JOB
// =============================
function applyToJob(companyId, jobIndex) {
    const token = localStorage.getItem('token');
    const currentUser = getCurrentUser();
    
    if (!token || !currentUser) {
        alert('Please login first!');
        window.location.href = 'login.html';
        return;
    }
    
    const company = companyDetailsData[companyId];
    const jobs = companyJobsData[companyId];
    
    if (!jobs || !jobs[jobIndex]) {
        alert('Job not found!');
        return;
    }
    
    const job = jobs[jobIndex];
    
    // Redirect to apply page
    window.location.href = 'apply-job.html?id=${job.id}';
}

// =============================
// INITIALIZATION
// =============================
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded in company-details.js');
    loadCompanyDetails();
});

// Global logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.clear();
        window.location.href = 'index.html';
    }
}

// Make functions global
window.applyToJob = applyToJob;
window.logout = logout;