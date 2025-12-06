// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const sidebarItems = document.querySelectorAll('.sidebar-item');
const languageSelect = document.getElementById('language-select');
const codeInput = document.getElementById('code-input');
const processBtn = document.getElementById('process-btn');
const clearBtn = document.getElementById('clear-btn');
const copyBtn = document.getElementById('copy-btn');
const output = document.getElementById('output');

// Current action
let currentAction = 'explain';

// Theme toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// Sidebar navigation
sidebarItems.forEach(item => {
    item.addEventListener('click', () => {
        sidebarItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        currentAction = item.dataset.action;
        
        if (currentAction === 'convert') {
            languageSelect.classList.remove('hidden');
        } else {
            languageSelect.classList.add('hidden');
        }
    });
});

// Process button
processBtn.addEventListener('click', async () => {
    const code = codeInput.value.trim();
    if (!code) {
        alert('Please enter some code to process.');
        return;
    }
    
    const language = languageSelect.value;
    
    // Show loading
    output.textContent = 'Processing...';
    
    try {
        const response = await fetch('/api/process', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                action: currentAction,
                code: code,
                language: language
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            output.textContent = data.result;
            // Apply syntax highlighting if it's code
            hljs.highlightElement(output);
        } else {
            output.textContent = 'Error: ' + data.error;
        }
    } catch (error) {
        output.textContent = 'Error: ' + error.message;
    }
});

// Clear button
clearBtn.addEventListener('click', () => {
    codeInput.value = '';
    output.textContent = '';
});

// Copy button
copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(output.textContent).then(() => {
        alert('Output copied to clipboard!');
    });
});

// Initialize syntax highlighting
document.addEventListener('DOMContentLoaded', () => {
    hljs.highlightAll();
});
