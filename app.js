import { setupDogFeature } from './dog.js';
import { setupJokeFeature } from './joke.js';
import { setupUserFeature } from './user.js';
import { setupPostFeature } from './post.js';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all API features
    setupDogFeature();
    setupJokeFeature();
    setupUserFeature();
    setupPostFeature();
    
    // Smooth scroll for the hero button
    const getStartedBtn = document.getElementById('scroll-to-apis');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
             const target = document.getElementById('api-playground');
             if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Scroll Animation Observer Setup
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    // Observe all sections with fade-in-section class
    const fadeElements = document.querySelectorAll('.fade-in-section');
    fadeElements.forEach(el => observer.observe(el));

    // AR/VR 3D Tilt Effect on Cards
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate tilt rotation (max 12 deg for subtle smooth effect)
            const rotateX = ((y - centerY) / centerY) * -12;
            const rotateY = ((x - centerX) / centerX) * 12;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            card.style.transition = 'none'; // remove transition for smooth tracking
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
            card.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease'; // restore transition
        });
    });
});

/**
 * Utility functions for shared UI behaviors
 */

export function showLoading(prefix) {
    const loader = document.getElementById(`${prefix}-loading`);
    const errorEl = document.getElementById(`${prefix}-error`);
    if(loader) loader.classList.remove('hidden');
    if(errorEl) errorEl.classList.add('hidden');
}

export function hideLoading(prefix) {
    const loader = document.getElementById(`${prefix}-loading`);
    if(loader) loader.classList.add('hidden');
}

export function renderError(prefix, message) {
    const errorEl = document.getElementById(`${prefix}-error`);
    if(errorEl) {
        errorEl.textContent = `Error: ${message}`;
        errorEl.classList.remove('hidden');
    }
    const content = document.getElementById(`${prefix}-content`);
    if(content) content.innerHTML = '';
}

export function showToast(message) {
    const container = document.getElementById('toast-container');
    if(!container) return;
    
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
