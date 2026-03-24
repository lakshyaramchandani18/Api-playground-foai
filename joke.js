import { showLoading, hideLoading, renderError } from '../app.js';

export function setupJokeFeature() {
    const btnGetJoke = document.getElementById('btn-get-joke');
    const btnNextJoke = document.getElementById('btn-next-joke');

    btnGetJoke.addEventListener('click', fetchJoke);
    btnNextJoke.addEventListener('click', fetchJoke);

    // Initial fetch
    fetchJoke();
}

async function fetchJoke() {
    const prefix = 'joke';
    showLoading(prefix);

    try {
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        if (!response.ok) throw new Error('Failed to fetch joke');
        
        const data = await response.json();
        
        renderJokeContent(data.setup, data.punchline);
        
        // Hide "Get Joke", show "Next Joke"
        document.getElementById('btn-get-joke').classList.add('hidden');
        document.getElementById('btn-next-joke').classList.remove('hidden');

    } catch (error) {
        renderError(prefix, error.message);
    } finally {
        hideLoading(prefix);
    }
}

function renderJokeContent(setup, punchline) {
    const content = document.getElementById('joke-content');
    content.innerHTML = `
        <p class="joke-setup">${setup}</p>
        <p class="joke-punchline">${punchline}</p>
    `;
}
