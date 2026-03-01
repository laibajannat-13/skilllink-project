 // =============================
// API CONFIGURATION
// =============================
const API_URL = 'http://localhost:5000/api';

// =============================
// HELPER FUNCTIONS
// =============================
function showMessage(elementId, text, type) {
    const msg = document.getElementById(elementId);
    if (!msg) return;
    msg.textContent = text;
    msg.className = 'message ' + type;
    msg.style.display = 'block';
    setTimeout(() => {
        msg.style.display = 'none';
    }, 3000);
}

// Get auth headers for API calls
function getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
        'Content-Type': 'application/json',
        'Authorization': token ? 'Bearer ${token}' : ''
    };
}

// =============================
// STUDENT LOGIN
// =============================
window.studentLogin = async function() {
    const email = document.getElementById('studentEmail')?.value.trim();
    const pass = document.getElementById('studentPassword')?.value.trim();

    if (!email || !pass) {
        showMessage('loginMessage', 'Please enter email and password', 'error');
        return false;
    }

    try {
        const res = await fetch(API_URL + '/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, password: pass })
        });

        const data = await res.json();

        if (data.success) {
            showMessage('loginMessage', 'Login successful! Redirecting...', 'success');
            
            // Save token
            localStorage.setItem('token', data.token);
            
            // Save current user (for auth.js and other files)
            const currentUser = {
                id: data.user?.id || Date.now(),
                name: data.user?.full_name || email.split('@')[0],
                email: email,
                type: data.user?.user_type || 'student'
            };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            // Save old keys for student.js compatibility
            localStorage.setItem('studentName', currentUser.name);
            localStorage.setItem('studentEmail', currentUser.email);
            localStorage.setItem('studentId', currentUser.id);
            localStorage.setItem('userType', currentUser.type);
            
            setTimeout(() => {
                if (currentUser.type === 'student') {
                    window.location.href = 'student-dashboard.html';
                } else {
                    window.location.href = 'company-dashboard.html';
                }
            }, 1500);
        } else {
            showMessage('loginMessage', data.message || 'Login failed', 'error');
        }
    } catch (err) {
        console.error(err);
        showMessage('loginMessage', 'Network error. Check if backend is running.', 'error');
    }
    return false;
};

// =============================
// STUDENT SIGNUP
// =============================
window.studentSignup = async function() {
    const name = document.getElementById('signupName')?.value.trim();
    const email = document.getElementById('signupEmail')?.value.trim();
    const pass = document.getElementById('signupPassword')?.value;
    const confirm = document.getElementById('signupConfirmPassword')?.value;

    if (!name || !email || !pass || !confirm) {
        showMessage('signupMessage', 'Please fill all fields', 'error');
        return false;
    }

    if (pass !== confirm) {
        showMessage('signupMessage', 'Passwords do not match', 'error');
        return false;
    }

    try {
        const res = await fetch(API_URL + '/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: email,
                password: pass,
                user_type: 'student',
                full_name: name,
                phone: document.getElementById('signupPhone')?.value.trim() || ''
            })
        });

        const data = await res.json();

        if (data.success) {
            showMessage('signupMessage', 'Account created! Logging you in...', 'success');
            
            // Auto login after signup
            const loginRes = await fetch(API_URL + '/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email, password: pass })
            });
            
            const loginData = await loginRes.json();
            
            if (loginData.success) {
                localStorage.setItem('token', loginData.token);
                
                const currentUser = {
                    id: loginData.user?.id || Date.now(),
                    name: loginData.user?.full_name || name,
                    email: email,
                    type: 'student'
                };
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                
                // Old keys for student.js
                localStorage.setItem('studentName', currentUser.name);
                localStorage.setItem('studentEmail', currentUser.email);
                localStorage.setItem('studentId', currentUser.id);
                localStorage.setItem('userType', 'student');
                
                setTimeout(() => {
                    window.location.href = 'student-dashboard.html';
                }, 2000);
            }
        } else {
            showMessage('signupMessage', data.message || 'Signup failed', 'error');
        }
    } catch (err) {
        console.error(err);
        showMessage('signupMessage', 'Network error', 'error');
    }
    return false;
};

// =============================
// COMPANY LOGIN
// =============================
window.companyLogin = async function() {
    const email = document.getElementById('companyEmail')?.value.trim();
    const pass = document.getElementById('companyPassword')?.value.trim();

    if (!email || !pass) {
        showMessage('companyLoginMessage', 'Please enter email and password', 'error');
        return false;
    }

    try {
        const res = await fetch(API_URL + '/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, password: pass })
        });

        const data = await res.json();

        if (data.success && data.user?.user_type === 'company') {
            showMessage('companyLoginMessage', 'Login successful! Redirecting...', 'success');
            
            localStorage.setItem('token', data.token);
            
            const currentUser = {
                id: data.user?.id || Date.now(),
                name: data.user?.full_name || email.split('@')[0],
                email: email,
                type: 'company'
            };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            setTimeout(() => {
                window.location.href = 'company-dashboard.html';
            }, 1500);
        } else {
            showMessage('companyLoginMessage', 'Invalid company credentials', 'error');
        }
    } catch (err) {
        console.error(err);
        showMessage('companyLoginMessage', 'Network error', 'error');
    }
    return false;
};

// =============================
// COMPANY SIGNUP
// =============================
window.companySignup = async function() {
    const name = document.getElementById('companySignupName')?.value.trim();
    const email = document.getElementById('companySignupEmail')?.value.trim();
    const phone = document.getElementById('companySignupPhone')?.value.trim();
    const pass = document.getElementById('companySignupPassword')?.value;
    const confirm = document.getElementById('companySignupConfirmPassword')?.value;

    if (!name || !email || !pass || !confirm) {
        showMessage('companySignupMessage', 'Please fill all fields', 'error');
        return false;
    }

    if (pass !== confirm) {
        showMessage('companySignupMessage', 'Passwords do not match', 'error');
        return false;
    }

    try {
        const res = await fetch(API_URL + '/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: email,
                password: pass,
                user_type: 'company',
                full_name: name,
                phone: phone
            })
        });

        const data = await res.json();

        if (data.success) {
            showMessage('companySignupMessage', 'Account created! Logging you in...', 'success');
            
            const loginRes = await fetch(API_URL + '/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: email, password: pass })
            });
            
            const loginData = await loginRes.json();
            
            if (loginData.success) {
                localStorage.setItem('token', loginData.token);
                
                const currentUser = {
                    id: loginData.user?.id || Date.now(),
                    name: loginData.user?.full_name || name,
                    email: email,
                    type: 'company'
                };
                localStorage.setItem('currentUser', JSON.stringify(currentUser));
                
                setTimeout(() => {
                    window.location.href = 'company-dashboard.html';
                }, 2000);
            }
        } else {
            showMessage('companySignupMessage', data.message || 'Signup failed', 'error');
        }
    } catch (err) {
        console.error(err);
        showMessage('companySignupMessage', 'Network error', 'error');
    }
    return false;
};

// =============================
// UI FUNCTIONS
// =============================
window.showSignup = function() {
    const loginBox = document.querySelector('.login-box');
    const signupBox = document.getElementById('signupBox');
    if (loginBox) loginBox.style.display = 'none';
    if (signupBox) signupBox.style.display = 'block';
};

window.showLogin = function() {
    const loginBox = document.querySelector('.login-box');
    const signupBox = document.getElementById('signupBox');
    if (loginBox) loginBox.style.display = 'block';
    if (signupBox) signupBox.style.display = 'none';
};

// =============================
// LOGOUT
// =============================
window.logout = function() {
    localStorage.clear();
    window.location.href = 'login.html';
};

// =============================
// EXPORT FUNCTIONS
// =============================
window.getAuthHeaders = getAuthHeaders;