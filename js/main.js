// DOM Elements
const modalElement = document.getElementById('scenario-modal');
const closeButton = document.querySelector('.modal-close');
const searchInput = document.querySelector('.search-input');

// Utility: Copy to Clipboard
function copyToClipboard(text, button) {
    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.textContent;
        button.textContent = '✓ Copied!';
        button.classList.add('copied');
        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('copied');
        }, 2000);
    });
}

// Utility: Format code blocks
function setupCodeBlocks() {
    const codeBlocks = document.querySelectorAll('.code-block');
    codeBlocks.forEach(block => {
        // Check if copy button already exists
        if (block.querySelector('.copy-button')) return;
        
        const code = block.querySelector('code');
        const copyButton = document.createElement('button');
        copyButton.className = 'copy-button';
        copyButton.textContent = 'Copy';
        copyButton.onclick = (e) => {
            e.stopPropagation();
            copyToClipboard(code.textContent, copyButton);
        };
        block.appendChild(copyButton);
    });
}

// Modal Functions
function openModal(content) {
    if (modalElement) {
        const modalBody = document.querySelector('.modal-body') || 
                         document.querySelector('.modal-content > div:last-child');
        if (modalBody) {
            modalBody.innerHTML = content;
        }
        modalElement.classList.add('active');
        setupCodeBlocks();
        window.scrollTo(0, 0);
    }
}

function closeModal() {
    if (modalElement) {
        modalElement.classList.remove('active');
    }
}

// Event Listeners
if (closeButton) {
    closeButton.addEventListener('click', closeModal);
}

if (modalElement) {
    window.addEventListener('click', (e) => {
        if (e.target === modalElement) {
            closeModal();
        }
    });
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Setup on page load
document.addEventListener('DOMContentLoaded', () => {
    setupCodeBlocks();
    setupSearch();
    setupAccordions();
});

// Search functionality
function setupSearch() {
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.scenario-card');
            
            cards.forEach(card => {
                const title = card.querySelector('.scenario-title')?.textContent.toLowerCase() || '';
                const description = card.querySelector('.scenario-description')?.textContent.toLowerCase() || '';
                
                if (title.includes(query) || description.includes(query)) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

// Accordion functionality
function setupAccordions() {
    const weekHeaders = document.querySelectorAll('.week-header');
    weekHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const week = header.closest('.learning-week');
            const tasks = week.querySelector('.week-tasks');
            const toggle = header.querySelector('.week-toggle');
            
            tasks.classList.toggle('expanded');
            toggle.classList.toggle('expanded');
        });
    });
    
    // Setup task checkboxes
    const taskCheckboxes = document.querySelectorAll('.task-item input[type="checkbox"]');
    taskCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const taskItem = checkbox.closest('.task-item');
            if (checkbox.checked) {
                taskItem.style.opacity = '0.6';
            } else {
                taskItem.style.opacity = '1';
            }
        });
    });
}

// Navigation active state
function updateActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Initialize on load
document.addEventListener('DOMContentLoaded', updateActiveNav);

// Export for use in other pages
window.PMCopilot = {
    openModal,
    closeModal,
    copyToClipboard,
    setupCodeBlocks,
    setupSearch,
    setupAccordions,
    updateActiveNav
};

console.log('PM Copilot CLI Mastery - Interactive Guide loaded successfully');
