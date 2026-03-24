import { showLoading, hideLoading, renderError } from '../app.js';

export function setupPostFeature() {
    const btnGetPost = document.getElementById('btn-get-post');
    btnGetPost.addEventListener('click', fetchRandomPost);

    // Initial fetch
    fetchRandomPost();
}

async function fetchRandomPost() {
    const prefix = 'post';
    showLoading(prefix);

    try {
        // Fetch all 100 posts
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) throw new Error('Failed to fetch posts');
        
        const posts = await response.json();
        
        // Pick a random post
        const randomIndex = Math.floor(Math.random() * posts.length);
        const randomPost = posts[randomIndex];
        
        renderPostContent(randomPost.title, randomPost.body);

    } catch (error) {
        renderError(prefix, error.message);
    } finally {
        hideLoading(prefix);
    }
}

function renderPostContent(title, body) {
    const content = document.getElementById('post-content');
    
    // Capitalize first letter of title for aesthetics
    const formattedTitle = title.charAt(0).toUpperCase() + title.slice(1);
    
    content.innerHTML = `
        <h3 class="post-title">${formattedTitle}</h3>
        <p class="post-body">${body}</p>
    `;
}
