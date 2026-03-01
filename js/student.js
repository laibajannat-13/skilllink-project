 // =============================
// API CONFIGURATION
// =============================
const API_URL = 'http://localhost:5000/api';

// =============================
// AUTH HELPER FUNCTIONS
// =============================

// Get auth headers for API calls
function getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': token ? 'Bearer ${token}' : ''
    };
}

// Check if student is logged in
window.onload = function() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        alert('Please login first!');
        window.location.href = 'login.html';
        return;
    }
    
    document.getElementById('welcomeMessage').innerHTML = 
        'Welcome back, <strong>' + currentUser.name + '</strong>! Ready to find your dream job?';
    
    document.getElementById('studentName').textContent = currentUser.name;
    
    loadDashboardData();
};
    // If not logged in or not student, redirect to login
    if (!token || !currentUser || currentUser.type !== 'student') {
        alert('Please login as student first!');
        window.location.href = 'login.html';
        return;
    }
    
    // Update welcome message with student name
    document.getElementById('welcomeMessage').innerHTML = 
        'Welcome back, <strong>' + currentUser.name + '</strong>! Ready to find your dream job?';
    
    // Show student name in navbar
    document.getElementById('studentName').textContent = currentUser.name;
    
    // Load dashboard data
    loadDashboardData();



// =============================
// DASHBOARD DATA LOADING
// =============================

// Load dashboard statistics
async function loadDashboardData() {
    try {
        // Get applications count
        const applicationsRes = await fetch('${API_URL}/applications/my-applications', {
            method: 'GET',
            headers: getAuthHeaders()
        });
        const applicationsData = await applicationsRes.json();
        
        let appliedCount = 0;
        let pendingCount = 0;
        
        if (applicationsData.success) {
            appliedCount = applicationsData.applications.length;
            pendingCount = applicationsData.applications.filter(app => app.status === 'pending').length;
        }
        
        // Get jobs count
        const jobsRes = await fetch('${API_URL}/jobs', {
            method: 'GET',
            headers: getAuthHeaders()
        });
        const jobsData = await jobsRes.json();
        
        let jobsCount = 0;
        if (jobsData.success) {
            jobsCount = jobsData.jobs.length;
        }
        
        // Get companies count (from jobs data - unique companies)
        let companiesCount = 0;
        if (jobsData.success && jobsData.jobs.length > 0) {
            const uniqueCompanies = new Set(jobsData.jobs.map(job => job.company_id));
            companiesCount = uniqueCompanies.size;
        }
        
        // Update stats
        document.getElementById('appliedCount').textContent = appliedCount;
        document.getElementById('pendingCount').textContent = pendingCount;
        document.getElementById('companiesCount').textContent = companiesCount;
        document.getElementById('jobsCount').textContent = jobsCount;
        
        // Load recent activity
        loadRecentActivity(applicationsData.success ? applicationsData.applications : []);
        
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        showMessage('dashboardMessage', 'Error loading dashboard data', 'error');
    }
}

// Load recent activity from applications
function loadRecentActivity(applications) {
    const activities = [];
    
    // Add application activities
    if (applications && applications.length > 0) {
        // Get last 5 applications
        const recentApps = applications.slice(0, 5);
        recentApps.forEach(app => {
            const appliedDate = new Date(app.applied_date).toLocaleDateString();
            activities.push({
                action: 'Applied',
                company: app.company_name,
                job: app.title,
                time: appliedDate
            });
        });
    } else {
        // Add some mock activities if no real data
        activities.push(
            { action: 'Applied', company: 'Microsoft', job: 'Frontend Developer', time: '2 hours ago' },
            { action: 'Viewed', company: 'Google', job: 'Software Engineer', time: '1 day ago' },
            { action: 'Profile', detail: 'Updated skills', time: '2 days ago' }
        );
    }
    
    let activityHTML = '';
    
    for (let i = 0; i < Math.min(activities.length, 5); i++) {
        const act = activities[i];
        
        activityHTML += '<div style="padding: 10px; border-bottom: 1px solid #eee;">';
        activityHTML += '<strong>' + act.action + '</strong> ';
        
        if (act.company) {
            activityHTML += 'at ' + act.company;
        }
        
        if (act.job) {
            activityHTML += ' for ' + act.job;
        }
        
        if (act.detail) {
            activityHTML += ': ' + act.detail;
        }
        
        activityHTML += '<span style="float: right; color: #666;">' + act.time + '</span>';
        activityHTML += '</div>';
    }
    
    document.getElementById('recentActivity').innerHTML = activityHTML;
}

// =============================
// JOB FUNCTIONS
// =============================

// Load all jobs for student
async function loadJobs() {
    try {
        const response = await fetch('${API_URL}/jobs', {
            method: 'GET',
            headers: getAuthHeaders()
        });

        const data = await response.json();
        
        if (data.success) {
            displayJobs(data.jobs);
        } else {
            console.error('Failed to load jobs');
        }
    } catch (error) {
        console.error('Error loading jobs:', error);
    }
}

// Display jobs in grid
function displayJobs(jobs) {
    const container = document.getElementById('jobsContainer');
    if (!container) return;

    if (!jobs || jobs.length === 0) {
        container.innerHTML = '<p class="no-jobs">No jobs available</p>';
        return;
    }

    let html = '';
    jobs.forEach(job => {
        html += `
            <div class="job-card" onclick="viewJobDetails(${job.id})">
                <h3>${job.title}</h3>
                <p class="company">${job.company_name}</p>
                <p class="location">📍 ${job.location}</p>
                <p class="type">${job.job_type}</p>
                <p class="salary">💰 ${job.salary_range}</p>
                <button class="view-btn">View Details</button>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// View job details
function viewJobDetails(jobId) {
    window.location.href = 'job-details.html?id=${jobId}';
}

// =============================
// SEARCH FUNCTIONS
// =============================

// Search jobs with filters
async function searchJobs() {
    const title = document.getElementById('searchTitle')?.value || '';
    const location = document.getElementById('searchLocation')?.value || '';
    const jobType = document.getElementById('searchJobType')?.value || '';

    let url = '${API_URL}/jobs/search?';
    if (title) url += title='${encodeURIComponent(title)}&';
    if (location) url += location='${encodeURIComponent(location)}&';
    if (jobType) url += job_type='${encodeURIComponent(jobType)}';

    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: getAuthHeaders()
        });

        const data = await response.json();
        
        if (data.success) {
            displayJobs(data.jobs);
            updateResultsCount(data.count);
        }
    } catch (error) {
        console.error('Search error:', error);
    }
}

// Update results count
function updateResultsCount(count) {
    const countEl = document.getElementById('resultsCount');
    if (countEl) {
        countEl.textContent = '${count} jobs found';
    }
}

// =============================
// PROFILE FUNCTIONS
// =============================

// Load student profile
async function loadStudentProfile() {
    try {
        const response = await fetch('${API_URL}/profile/student', {
            method: 'GET',
            headers: getAuthHeaders()
        });

        const data = await response.json();

        if (data.success) {
            displayProfile(data.profile);
        }
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

// Display profile in form
function displayProfile(profile) {
    if (document.getElementById('fullName')) {
        document.getElementById('fullName').value = profile.full_name || '';
    }
    if (document.getElementById('email')) {
        document.getElementById('email').value = profile.email || '';
    }
    if (document.getElementById('phone')) {
        document.getElementById('phone').value = profile.phone || '';
    }
    if (document.getElementById('skills')) {
        document.getElementById('skills').value = profile.skills || '';
    }
    if (document.getElementById('education')) {
        document.getElementById('education').value = profile.education || '';
    }
    if (document.getElementById('experience')) {
        document.getElementById('experience').value = profile.experience || '';
    }
}

// Update profile
async function updateProfile() {
    const profileData = {
        skills: document.getElementById('skills')?.value || '',
        education: document.getElementById('education')?.value || '',
        experience: document.getElementById('experience')?.value || '',
        resume_url: document.getElementById('resumeUrl')?.value || ''
    };

    try {
        const response = await fetch('${API_URL}/profile/student', {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify(profileData)
        });

        const data = await response.json();

        if (data.success) {
            alert('Profile updated successfully!');
        } else {
            alert(data.message || 'Update failed');
        }
    } catch (error) {
        console.error('Error updating profile:', error);
        alert('Network error');
    }
}

// =============================
// RESUME UPLOAD
// =============================

// Upload Resume
function uploadResume() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx';
    
    input.onchange = function(event) {
        const file = event.target.files[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) { // 5MB limit
                alert('File too large! Maximum size is 5MB.');
                return;
            }
            
            // Create form data for file upload
            const formData = new FormData();
            formData.append('resume', file);
            
            // Upload to server
            fetch('${API_URL}/profile/student/resume', {
                method: 'POST',
                headers: {
                    'Authorization': getAuthHeaders().Authorization
                },
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert('Resume uploaded successfully!');
                    
                    // Update profile with resume URL
                    document.getElementById('resumeUrl').value = data.resumeUrl;
                    
                    // Reload dashboard
                    loadDashboardData();
                } else {
                    alert('Upload failed: ' + (data.message || 'Unknown error'));
                }
            })
            .catch(error => {
                console.error('Upload error:', error);
                alert('Network error during upload');
            });
        }
    };
    
    input.click();
}

// =============================
// NOTIFICATIONS
// =============================

// Show Notifications
async function showNotifications() {
    try {
        const applicationsRes = await fetch('${API_URL}/applications/my-applications', {
            method: 'GET',
            headers: getAuthHeaders()
        });
        const applicationsData = await applicationsRes.json();
        
        let notifications = [];
        
        if (applicationsData.success) {
            // Check for status updates
            applicationsData.applications.forEach(app => {
                if (app.status === 'accepted') {
                    notifications.push('✅ Your application for ${app.title} at ${app.company_name} was ACCEPTED!');
                } else if (app.status === 'rejected') {
                    notifications.push('❌ Your application for ${app.title} at ${app.company_name} was not selected.');
                } else if (app.status === 'reviewed') {
                    notifications.push('📝 Your application for ${app.title} at ${app.company_name} is being reviewed.');
                }
            });
        }
        
        // Add general notifications
        if (notifications.length === 0) {
            notifications = [
                '📝 Complete your profile to increase visibility',
                '🏆 You have new skill badge: "HTML Expert"'
            ];
        }
        
        alert('NOTIFICATIONS:\n\n' + notifications.join('\n\n'));
        
    } catch (error) {
        console.error('Error loading notifications:', error);
        alert('Error loading notifications');
    }
}

// =============================
// UTILITY FUNCTIONS
// =============================

// Show message function (if needed)
function showMessage(elementId, text, type) {
    const messageDiv = document.getElementById(elementId);
    if (!messageDiv) return;
    
    messageDiv.textContent = text;
    messageDiv.className = 'message ' + type;
    messageDiv.style.display = 'block';
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

// Logout function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        // Clear all user data
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userType');
        localStorage.removeItem('currentUser');
        
        // Redirect to login page
        window.location.href = 'login.html';
    }
}

// Edit Profile (redirect to profile page)
function editProfile() {
    window.location.href = 'student-profile.html';
}

// Quick Apply
function quickApply(companyId, jobId) {
    window.location.href = 'apply-job.html?jobId=${jobId}';
}

// =============================
// PAGE LOAD HANDLERS
// =============================

// Load jobs if on jobs page
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'student-dashboard.html') {
        // Dashboard already loads in window.onload
    } else if (currentPage === 'jobs.html' || currentPage === 'company-browse.html') {
        loadJobs();
    } else if (currentPage === 'student-profile.html') {
        loadStudentProfile();
    }
});

// =============================
// EXPORT FUNCTIONS (make global)
// =============================
window.loadJobs = loadJobs;
window.searchJobs = searchJobs;
window.viewJobDetails = viewJobDetails;
window.logout = logout;
window.editProfile = editProfile;
window.uploadResume = uploadResume;
window.showNotifications = showNotifications;
window.quickApply = quickApply;
window.updateProfile = updateProfile;
window.loadStudentProfile = loadStudentProfile;
window.getAuthHeaders = getAuthHeaders;