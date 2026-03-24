import { showLoading, hideLoading, renderError } from '../app.js';

export function setupUserFeature() {
    const btnGetUser = document.getElementById('btn-get-user');
    btnGetUser.addEventListener('click', fetchUser);

    // Initial fetch
    fetchUser();
}

async function fetchUser() {
    const prefix = 'user';
    showLoading(prefix);

    try {
        const response = await fetch('https://randomuser.me/api/');
        if (!response.ok) throw new Error('Failed to fetch user');
        
        const data = await response.json();
        const user = data.results[0];
        
        const fullName = `${user.name.first} ${user.name.last}`;
        const avatarUrl = user.picture.large;
        const email = user.email;
        const country = user.location.country;
        const age = user.dob.age;

        renderUserContent(avatarUrl, fullName, email, country, age);

    } catch (error) {
        renderError(prefix, error.message);
    } finally {
        hideLoading(prefix);
    }
}

function renderUserContent(avatarUrl, fullName, email, country, age) {
    const content = document.getElementById('user-content');
    content.innerHTML = `
        <div class="user-profile">
            <img src="${avatarUrl}" alt="${fullName}" class="user-avatar" />
            <div class="user-info">
                <h3 class="user-name">${fullName}</h3>
                <div class="user-details">
                    <span>${email}</span>
                    <span>${country} • ${age} years old</span>
                </div>
            </div>
        </div>
    `;
}
