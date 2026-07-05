// UI Toggle Logic
function switchTab(tab) {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const slider = document.getElementById('toggle-slider');
    const loginBtn = document.getElementById('toggle-login');
    const registerBtn = document.getElementById('toggle-register');
    const alertBox = document.getElementById('alert-box');

    alertBox.className = 'alert hidden'; // hide alerts on switch

    if (tab === 'login') {
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
        slider.style.transform = 'translateX(0)';
        loginBtn.classList.add('active');
        registerBtn.classList.remove('active');
    } else {
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
        slider.style.transform = 'translateX(100%)';
        loginBtn.classList.remove('active');
        registerBtn.classList.add('active');
    }
}

function showAlert(message, type = 'error') {
    const alertBox = document.getElementById('alert-box');
    alertBox.textContent = message;
    alertBox.className = `alert ${type}`;
}

async function handleRequest(url, payload, buttonId) {
    const btn = document.getElementById(buttonId);
    const span = btn.querySelector('span');
    const spinner = btn.querySelector('.spinner');

    span.classList.add('hidden');
    spinner.classList.remove('hidden');
    btn.disabled = true;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }

        return data; // success
    } catch (error) {
        showAlert(error.message, 'error');
        return null;
    } finally {
        span.classList.remove('hidden');
        spinner.classList.add('hidden');
        btn.disabled = false;
    }
}

// Authentication Logic
document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('register-username').value;
    const password = document.getElementById('register-password').value;

    const data = await handleRequest('/api/register', { username, password }, 'register-btn');
    if (data) {
        showAlert('Registration successful! Please login.', 'success');
        switchTab('login');
        document.getElementById('register-form').reset();
    }
});

document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    const data = await handleRequest('/api/login', { username, password }, 'login-btn');
    if (data && data.token) {
        localStorage.setItem('jwt_token', data.token);
        window.location.href = '/secured.html';
    }
});

// Redirect to secured page if already logged in (optional check)
window.onload = () => {
    if (localStorage.getItem('jwt_token')) {
        window.location.href = '/secured.html';
    }
};
