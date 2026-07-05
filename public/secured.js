document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('jwt_token');

    if (!token) {
        window.location.href = '/index.html';
        return;
    }

    try {
        const response = await fetch('/api/protected-data', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.status === 401 || response.status === 403) {
            // Token invalid or expired
            localStorage.removeItem('jwt_token');
            window.location.href = '/index.html';
            return;
        }

        const data = await response.json();
        
        if (response.ok) {
            showDashboard(data);
        } else {
            throw new Error(data.message || 'Failed to load protected data');
        }

    } catch (error) {
        document.getElementById('loading').classList.add('hidden');
        const alertBox = document.getElementById('alert-box');
        alertBox.textContent = error.message;
        alertBox.className = 'alert error';
    }
});

function showDashboard(data) {
    document.getElementById('loading').classList.add('hidden');
    document.getElementById('dashboard-content').classList.remove('hidden');

    document.getElementById('welcome-message').textContent = data.message;

    const container = document.getElementById('data-container');
    data.secretData.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'data-card';
        card.innerHTML = `<strong>Fact #${index + 1}:</strong> ${item}`;
        container.appendChild(card);
    });
}

function logout() {
    localStorage.removeItem('jwt_token');
    window.location.href = '/index.html';
}
