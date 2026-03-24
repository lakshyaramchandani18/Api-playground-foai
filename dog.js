import { showLoading, hideLoading, renderError, showToast } from '../app.js';

let currentDogUrl = '';

export function setupDogFeature() {
    const btnGetDog = document.getElementById('btn-get-dog');
    const btnCopyDog = document.getElementById('btn-copy-dog');

    btnGetDog.addEventListener('click', fetchDog);
    btnCopyDog.addEventListener('click', copyDogUrl);

    // Initial fetch
    fetchDog();
}

async function fetchDog() {
    const prefix = 'dog';
    showLoading(prefix);

    try {
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        if (!response.ok) throw new Error('Failed to fetch dog image');
        
        const data = await response.json();
        if (data.status !== 'success') throw new Error('API returned an error');

        currentDogUrl = data.message;
        
        // Parse breed from URL: https://images.dog.ceo/breeds/hound-afghan/n02085465_1082.jpg
        let breedName = 'Unknown Breed';
        try {
            const parts = currentDogUrl.split('breeds/')[1];
            if (parts) {
                const rawBreed = parts.split('/')[0];
                // Format: convert "hound-afghan" to "Afghan Hound"
                breedName = rawBreed.split('-').reverse().join(' ').replace(/\b\w/g, c => c.toUpperCase());
            }
        } catch (e) {
            console.warn("Could not parse breed name from URL", e);
        }

        renderDogContent(currentDogUrl, breedName);
        document.getElementById('btn-copy-dog').classList.remove('hidden');

    } catch (error) {
        renderError(prefix, error.message);
    } finally {
        hideLoading(prefix);
    }
}

function renderDogContent(imageUrl, breedName) {
    const content = document.getElementById('dog-content');
    content.innerHTML = `
        <img src="${imageUrl}" alt="A random ${breedName}" class="dog-image" />
        <h3 class="dog-breed">${breedName}</h3>
    `;
}

async function copyDogUrl() {
    if (!currentDogUrl) return;
    try {
        await navigator.clipboard.writeText(currentDogUrl);
        showToast('🐶 Dog image URL copied to clipboard!');
    } catch (err) {
        showToast('Failed to copy URL.');
        console.error('Failed to copy text: ', err);
    }
}
