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
}

// Get current user
function getCurrentUser() {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
}

// =============================
// APPLICATIONS.JS - REAL API VERSION
// =============================
console.log('=== APPLICATIONS.JS LOADED ===');

// Get URL parameters
const urlParams = new URLSearchParams(window.location.search);
const jobId = urlParams.get('id') || urlParams.get('jobId');
const companyId = urlParams.get('company');
const jobIndex = urlParams.get('job');

console.log('URL parameters - Job ID:', jobId, 'Company ID:', companyId, 'Job Index:', jobIndex);

// =============================
// PAGE INITIALIZATION
// =============================
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded');
    
    // Check if user is logged in
    const currentUser = getCurrentUser();
    const token = localStorage.getItem('token');
    
    if (!token || !currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    // Fill student info
    const nameField = document.getElementById('applicant-name');
    const emailField = document.getElementById('applicant-email');
    
    if (nameField) nameField.value = currentUser.name || '';
    if (emailField) emailField.value = currentUser.email || '';
    
    // Setup form
    const form = document.getElementById('applicationForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            submitApplication();
        });
    }
    
    // Load job details
    if (jobId) {
        loadJobDetailsFromAPI(jobId);
    } else if (companyId && jobIndex) {
        loadJobDetailsFromLocal(companyId, jobIndex);
    } else {
        showErrorOnPage('No job selected. Please go back and select a job.');
    }
});

// =============================
// LOAD JOB DETAILS FROM API
// =============================
async function loadJobDetailsFromAPI(jobId) {
    console.log('Loading job details from API for ID:', jobId);
    
    try {
        const response = await fetch('${API_URL}/jobs/${jobId}', {
            method: 'GET',
            headers: getAuthHeaders()
        });
        
        const data = await response.json();
        console.log('API Response:', data);
        
        if (data.success && data.job) {
            displayJobDetails(data.job);
        } else {
            // Fallback to local data
            console.log('API failed, trying local data...');
            loadJobDetailsFromLocalFallback(jobId);
        }
    } catch (error) {
        console.error('Error loading job from API:', error);
        // Fallback to local data
        loadJobDetailsFromLocalFallback(jobId);
    }
}

// =============================
// LOAD JOB DETAILS FROM LOCAL STORAGE (FALLBACK)
// =============================
function loadJobDetailsFromLocalFallback(jobId) {
    console.log('Loading job details from local storage for ID:', jobId);
    
    // Get companies from localStorage
    let companies = JSON.parse(localStorage.getItem('companies')) || [];
    
    // Create demo companies if none
    if (companies.length === 0) {
        companies = createDemoCompanies();
        localStorage.setItem('companies', JSON.stringify(companies));
    }
    
    // Find job by ID
    let foundJob = null;
    let foundCompany = null;
    
    for (const company of companies) {
        if (company.jobs && company.jobs.length > 0) {
            const job = company.jobs.find(j => String(j.id) === String(jobId));
            if (job) {
                foundJob = job;
                foundCompany = company;
                break;
            }
        }
    }
    
    if (foundJob && foundCompany) {
        displayJobDetails({
            ...foundJob,
            company_name: foundCompany.name,
            company_id: foundCompany.id
        });
    } else {
        showErrorOnPage('Job not found. Please go back and select a job.');
    }
}

// =============================
// LOAD JOB DETAILS FROM LOCAL STORAGE (LEGACY)
// =============================
function loadJobDetailsFromLocal(companyId, jobIndex) {
    console.log('Loading job details from local storage for company:', companyId, 'index:', jobIndex);
    
    // Get companies from localStorage
    let companies = JSON.parse(localStorage.getItem('companies')) || [];
    
    // Create demo companies if none
    if (companies.length === 0) {
        companies = createDemoCompanies();
        localStorage.setItem('companies', JSON.stringify(companies));
    }
    
    // Find company
    const company = companies.find(c => String(c.id) === String(companyId));
    
    if (!company) {
        showErrorOnPage('Company not found!');
        return;
    }
    
    const jobIdx = parseInt(jobIndex);
    
    if (!company.jobs || company.jobs.length === 0 || jobIdx >= company.jobs.length) {
        showErrorOnPage('Job not found!');
        return;
    }
    
    const job = company.jobs[jobIdx];
    
    displayJobDetails({
        ...job,
        company_name: company.name,
        company_id: company.id
    });
}

// =============================
// DISPLAY JOB DETAILS
// =============================
function displayJobDetails(job) {
    console.log('Displaying job details:', job);
    
    // Update page title
    document.title = '${job.title} - ${job.company_name} | SkillLink';
    
    // Update UI elements
    const jobTitleEl = document.getElementById('job-title');
    const jobCompanyEl = document.getElementById('job-company');
    const jobLocationEl = document.getElementById('job-location');
    const jobSalaryEl = document.getElementById('job-salary');
    const jobTypeEl = document.getElementById('job-type');
    const jobDescEl = document.getElementById('job-description');
    const reqListEl = document.getElementById('job-requirements');
    const skillsDivEl = document.getElementById('job-skills');
    
    if (jobTitleEl) jobTitleEl.textContent = job.title || 'No Title';
    
    if (jobCompanyEl) {
        jobCompanyEl.textContent = '🏢 ' + (job.company_name || 'Unknown Company');
    }
    
    if (jobLocationEl) {
        jobLocationEl.textContent = '📍 ' + (job.location || 'Location not specified');
    }
    
    if (jobSalaryEl) {
        const salary = job.salary || job.salary_range || 'Not specified';
        jobSalaryEl.textContent = '💰 ' + salary;
    }
    
    if (jobTypeEl) {
        jobTypeEl.textContent = '⏰ ' + (job.type || job.job_type || 'Full-time');
    }
    
    if (jobDescEl) {
        jobDescEl.textContent = job.description || 'No description available';
    }
    
    // Requirements
    if (reqListEl) {
        reqListEl.innerHTML = '';
        
        const requirements = job.requirements || job.requirement || [];
        
        if (requirements.length > 0) {
            requirements.forEach(function(req) {
                const li = document.createElement('li');
                li.textContent = '✅ ' + req;
                reqListEl.appendChild(li);
            });
        } else {
            const li = document.createElement('li');
            li.textContent = 'No specific requirements listed';
            reqListEl.appendChild(li);
        }
    }
    
    // Skills
    if (skillsDivEl) {
        skillsDivEl.innerHTML = '';
        
        const skills = job.skills || [];
        
        if (skills.length > 0) {
            skills.forEach(function(skill) {
                const span = document.createElement('span');
                span.textContent = skill;
                span.style.cssText = 'background: #e3f2fd; color: #1565c0; padding: 8px 15px; border-radius: 20px; margin: 5px; display: inline-block; font-size: 14px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);';
                skillsDivEl.appendChild(span);
            });
        } else {
            const span = document.createElement('span');
            span.textContent = 'Skills not specified';
            span.style.cssText = 'color: #666; font-style: italic;';
            skillsDivEl.appendChild(span);
        }
    }
    
    console.log('✅ Job details displayed successfully!');
}

// =============================
// SUBMIT APPLICATION (REAL API)
// =============================
async function submitApplication() {
    console.log('Submitting application...');
    
    // Get current user
    const currentUser = getCurrentUser();
    const token = localStorage.getItem('token');
    
    if (!token || !currentUser) {
        showErrorOnPage('You must be logged in to apply!');
        window.location.href = 'login.html';
        return;
    }
    
    // Get form values
    const coverLetter = document.getElementById('cover-letter')?.value || '';
    const resumeLink = document.getElementById('resume-link')?.value || '';
    const portfolioLink = document.getElementById('portfolio-link')?.value || '';
    const additionalInfo = document.getElementById('additional-info')?.value || '';
    
    // Validation
    if (!coverLetter || coverLetter.trim().length < 10) {
        showErrorOnPage('Please write a proper cover letter (minimum 10 characters)');
        return;
    }
    
    if (!resumeLink || resumeLink.trim() === '') {
        showErrorOnPage('Please provide your resume link');
        return;
    }
    
    // Get job ID from URL
    const jobId = urlParams.get('id') || urlParams.get('jobId');
    
    if (!jobId) {
        showErrorOnPage('Job ID not found');
        return;
    }
    
    // Show loading
    const submitBtn = document.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : 'Submit Application';
    if (submitBtn) {
        submitBtn.textContent = 'Submitting...';
        submitBtn.disabled = true;
    }
    
    try {
        // REAL API CALL
        const response = await fetch('${API_URL}/applications/apply', {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({
                jobId: parseInt(jobId),
                coverLetter: coverLetter.trim()
            })
        });
        
        const data = await response.json();
        console.log('Application response:', data);
        
        if (data.success) {
            // Save to localStorage as backup
            saveApplicationToLocal({
                jobId: parseInt(jobId),
                coverLetter: coverLetter.trim(),
                resumeLink,
                portfolioLink,
                additionalInfo
            });
            
            // Show success message
            showSuccessMessage('Application submitted successfully! Redirecting...');
            
            // Redirect after 2 seconds
            setTimeout(function() {
                window.location.href = 'my-applications.html';
            }, 2000);
        } else {
            showErrorOnPage(data.message || 'Application failed');
            if (submitBtn) {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        }
    } catch (error) {
        console.error('Error submitting application:', error);
        
        // Fallback to localStorage
        console.log('API failed, saving to localStorage only');
        
        saveApplicationToLocal({
            jobId: parseInt(jobId),
            coverLetter: coverLetter.trim(),
            resumeLink,
            portfolioLink,
            additionalInfo
        });
        
        showSuccessMessage('Application saved locally! Redirecting...');
        
        setTimeout(function() {
            window.location.href = 'my-applications.html';
        }, 2000);
    }
}

// =============================
// SAVE APPLICATION TO LOCAL STORAGE (BACKUP)
// =============================
function saveApplicationToLocal(appData) {
    try {
        const currentUser = getCurrentUser();
        
        // Get job details
        const jobId = appData.jobId;
        
        // Create application object
        const application = {
            id: Date.now(),
            jobId: jobId,
            studentId: currentUser?.id || 'unknown',
            studentName: currentUser?.name || 'Unknown',
            studentEmail: currentUser?.email || 'unknown@email.com',
            coverLetter: appData.coverLetter,
            resumeLink: appData.resumeLink,
            portfolioLink: appData.portfolioLink,
            additionalInfo: appData.additionalInfo,
            status: 'pending',
            appliedDate: new Date().toISOString(),
            lastUpdated: new Date().toISOString()
        };
        
        // Save to localStorage
        let applications = JSON.parse(localStorage.getItem('applications')) || [];
        applications.push(application);
        localStorage.setItem('applications', JSON.stringify(applications));
        
        console.log('Application saved to localStorage:', application);
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

// =============================
// LOAD MY APPLICATIONS
// =============================
async function loadMyApplications() {
    console.log('Loading my applications...');
    
    const token = localStorage.getItem('token');
    const currentUser = getCurrentUser();
    
    if (!token || !currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    try {
        // Try API first
        const response = await fetch('${API_URL}/applications/my-applications', {
            method: 'GET',
            headers: getAuthHeaders()
        });
        
        const data = await response.json();
        
        if (data.success) {
            displayApplications(data.applications);
        } else {
            // Fallback to localStorage
            loadMyApplicationsFromLocal();
        }
    } catch (error) {
        console.error('Error loading applications from API:', error);
        // Fallback to localStorage
        loadMyApplicationsFromLocal();
    }
}

// =============================
// LOAD MY APPLICATIONS FROM LOCAL STORAGE
// =============================
function loadMyApplicationsFromLocal() {
    console.log('Loading applications from localStorage');
    
    const currentUser = getCurrentUser();
    const applications = JSON.parse(localStorage.getItem('applications')) || [];
    
    // Filter applications for current user
    const userApplications = applications.filter(app => 
        String(app.studentId) === String(currentUser?.id) || 
        app.studentEmail === currentUser?.email
    );
    
    displayApplications(userApplications);
}

// =============================
// DISPLAY APPLICATIONS
// =============================
function displayApplications(applications) {
    const container = document.getElementById('applications-container');
    
    if (!container) return;
    
    if (!applications || applications.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 40px;">
                <p style="color: #666; font-size: 18px;">No applications yet</p>
                <a href="company-browse.html" style="
                    display: inline-block;
                    margin-top: 20px;
                    padding: 10px 20px;
                    background: #667eea;
                    color: white;
                    text-decoration: none;
                    border-radius: 5px;
                ">Browse Jobs</a>
            </div>
        `;
        return;
    }
    
    let html = '';
    
    applications.forEach(function(app) {
        const statusClass = 
            app.status === 'accepted' ? 'status-accepted' : 
            app.status === 'rejected' ? 'status-rejected' : 
            'status-pending';
        
        const statusText = app.status.charAt(0).toUpperCase() + app.status.slice(1);
        
        html += `
            <div class="application-card" style="
                background: white;
                border-radius: 10px;
                padding: 20px;
                margin-bottom: 20px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            ">
                <h3 style="margin: 0 0 10px 0; color: #333;">${app.jobTitle || 'Job Application'}</h3>
                <p style="margin: 5px 0; color: #666;">🏢 ${app.companyName || 'Unknown Company'}</p>
                <p style="margin: 5px 0; color: #666;">📅 Applied: ${new Date(app.appliedDate || app.applied_date).toLocaleDateString()}</p>
                <p style="margin: 5px 0;">
                    <span class="${statusClass}" style="
                        display: inline-block;
                        padding: 5px 10px;
                        border-radius: 5px;
                        font-weight: bold;
                        ${app.status === 'accepted' ? 'background: #d4edda; color: #155724;' : ''}
                        ${app.status === 'rejected' ? 'background: #f8d7da; color: #721c24;' : ''}
                        ${app.status === 'pending' ? 'background: #fff3cd; color: #856404;' : ''}
                    ">${statusText}</span>
                </p>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// =============================
// CREATE DEMO COMPANIES (FALLBACK)
// =============================
function createDemoCompanies() {
    console.log('Creating demo companies...');
    
    return [
        {
            id: 1,
            name: 'Microsoft Pakistan',
            industry: 'Software & IT',
            jobs: [
                {
                    id: 101,
                    title: 'Frontend Developer',
                    description: 'Develop responsive user interfaces using React.js',
                    location: 'Karachi',
                    salary: 'PKR 120,000 - 180,000',
                    type: 'Full-time',
                    requirements: ['2+ years React experience', 'JavaScript', 'HTML/CSS'],
                    skills: ['React', 'JavaScript', 'HTML', 'CSS']
                },
                {
                    id: 102,
                    title: 'Backend Engineer',
                    description: 'Build scalable APIs using Node.js',
                    location: 'Islamabad',
                    salary: 'PKR 150,000 - 220,000',
                    type: 'Full-time',
                    requirements: ['3+ years Node.js', 'Database experience'],
                    skills: ['Node.js', 'Express', 'MongoDB']
                }
            ]
        },
        {
            id: 2,
            name: 'Systems Limited',
            industry: 'IT Services',
            jobs: [
                {
                    id: 201,
                    title: 'Java Developer',
                    description: 'Develop enterprise applications',
                    location: 'Lahore',
                    salary: 'PKR 80,000 - 140,000',
                    type: 'Full-time',
                    requirements: ['Java', 'Spring Boot'],
                    skills: ['Java', 'Spring', 'SQL']
                }
            ]
        },
        {
            id: 3,
            name: 'Arbisoft',
            industry: 'Software Development',
            jobs: [
                {
                    id: 301,
                    title: 'Python Developer',
                    description: 'Develop backend services with Python',
                    location: 'Lahore',
                    salary: 'PKR 90,000 - 150,000',
                    type: 'Full-time',
                    requirements: ['Python', 'Django'],
                    skills: ['Python', 'Django', 'PostgreSQL']
                }
            ]
        }
    ];
}

// =============================
// UTILITY FUNCTIONS
// =============================
function showErrorOnPage(message) {
    console.error('Error:', message);
    
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
        background: #ffebee;
        color: #c62828;
        padding: 15px;
        margin: 20px;
        border-radius: 5px;
        border: 1px solid #ef9a9a;
        text-align: center;
        font-weight: bold;
    `;
    errorDiv.textContent = '⚠️ ' + message;
    
    const pageContent = document.querySelector('.page-content') || document.body;
    pageContent.insertBefore(errorDiv, pageContent.firstChild);
}

function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
        background: #e8f5e9;
        color: #2e7d32;
        padding: 15px;
        margin: 20px;
        border-radius: 5px;
        border: 1px solid #a5d6a7;
        text-align: center;
        font-weight: bold;
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    `;
    successDiv.textContent = '✅ ' + message;
    
    document.body.appendChild(successDiv);
    
    setTimeout(function() {
        successDiv.remove();
    }, 3000);
}

// Make functions global
window.loadMyApplications = loadMyApplications;
window.submitApplication = submitApplication;
}