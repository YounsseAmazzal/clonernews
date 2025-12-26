// ui.js
import { fetchItem } from './api.js';

// Helper: Format Time (ex: "5 mins ago")
function timeAgo(time) {
    const seconds = Math.floor((new Date() - time * 1000) / 1000);
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
}

// 1. Create HTML Post Card
export function createPostElement(item) {
    const div = document.createElement('div');
    div.className = 'post-card';

    // Badge Logic
    let type = item.type; 
    // Hacker News polls often appear as 'story' but have 'poll' parts. Simple check:
    if (item.type === 'poll') type = 'poll';

    // HTML Content
    div.innerHTML = `
        <div class="post-header">
            <span class="badge ${type}">${type.toUpperCase()}</span>
            <span class="meta">by ${item.by} • ${timeAgo(item.time)}</span>
        </div>
        
        <h3 class="post-title">
            <a href="${item.url || `https://news.ycombinator.com/item?id=${item.id}`}" target="_blank">
                ${item.title}
            </a>
        </h3>

        ${item.text ? `<p class="post-text">${item.text.substring(0, 150)}...</p>` : ''}
        
        <div class="post-footer">
            <span class="score">Points: ${item.score || 0}</span>
            ${item.descendants !== undefined ? 
                `<button class="toggle-comments-btn" data-id="${item.id}">
                    💬 ${item.descendants} Comments
                </button>` : ''
            }
        </div>

        <div class="comments-container" id="comments-${item.id}" style="display:none;">
            <div class="loader">Loading comments...</div>
        </div>
    `;

    // 2. Event Listener l Comments
    const btn = div.querySelector('.toggle-comments-btn');
    if (btn) {
        btn.addEventListener('click', () => toggleComments(item.id, item.kids, btn));
    }

    return div;
}

/// 3. Logic dyal Comments
async function toggleComments(id, kidsIds, btn) {
    const container = document.getElementById(`comments-${id}`);
    
    // Toggle Show/Hide
    if (container.style.display === 'block') {
        container.style.display = 'none';
        btn.classList.remove('active');
        return;
    }

    container.style.display = 'block';
    btn.classList.add('active');

    if (container.getAttribute('data-loaded') === 'true') return;

    if (!kidsIds || kidsIds.length === 0) {
        container.innerHTML = '<p class="no-comments">No comments yet.</p>';
        return;
    }

    
    try {
        const comments = await Promise.all(kidsIds.map(id => fetchItem(id)));

        container.innerHTML = '';
        // 2. N'affichiw les commentaires li wslou
        comments.forEach(comment => {
            if (comment && !comment.deleted && comment.text) {
                const commentDiv = document.createElement('div');
                commentDiv.className = 'comment';
                commentDiv.innerHTML = `
                    <div class="comment-meta"><strong>${comment.by}</strong> ${timeAgo(comment.time)}</div>
                    <div class="comment-text">${comment.text}</div>
                `;
                container.appendChild(commentDiv);
            }
        });
        
        container.setAttribute('data-loaded', 'true');

    } catch (error) {
        console.error("Failed to load comments", error);
        container.innerHTML = '<p>Error loading comments</p>';
    }
}