import { setupDogFeature } from './api/dog.js';
import { setupJokeFeature } from './api/joke.js';
import { setupUserFeature } from './api/user.js';
import { setupPostFeature } from './api/post.js';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all API features
    setupDogFeature();
    setupJokeFeature();
    setupUserFeature();
    setupPostFeature();
});

/**
 * Utility functions for shared UI behaviors
 */

export function showLoading(prefix) {
    document.getElementById(`${prefix}-loading`).classList.remove('hidden');
    document.getElementById(`${prefix}-error`).classList.add('hidden');
    // We intentionally do not hide the current content while loading new data 
    // to prevent jarring layout jumps, but we could if desired.
}

export function hideLoading(prefix) {
    document.getElementById(`${prefix}-loading`).classList.add('hidden');
}

export function renderError(prefix, message) {
    const errorEl = document.getElementById(`${prefix}-error`);
    errorEl.textContent = `Error: ${message}`;
    errorEl.classList.remove('hidden');
    document.getElementById(`${prefix}-content`).innerHTML = '';
}

export function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    container.appendChild(toast);
    
    // Remove toast after animation (3s total)
    setTimeout(() => {
        if(container.contains(toast)) {
            container.removeChild(toast);
        }
    }, 3000);
}
