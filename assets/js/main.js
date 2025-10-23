// Main JavaScript file
document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initSmoothScroll();
    initFormHandlers();
    loadFromLocalStorage();
});

// Theme Toggle
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    
    // Set initial theme based on system preference or stored preference
    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) {
        document.documentElement.setAttribute('data-theme', storedTheme);
    } else {
        document.documentElement.setAttribute('data-theme', prefersDarkScheme.matches ? 'dark' : 'light');
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });
}

// Smooth Scroll
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });
}

// Toast notification
function showToast(message, duration = 3000) {
    // Create toast if it doesn't exist
    let toast = document.querySelector('.toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }

    // Show message
    toast.textContent = message;
    toast.classList.add('show', 'success');

    // Hide after duration
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// Form Handlers
function initFormHandlers() {
    // Initialize all forms
    initTokenomicsForm();
    initTeamAnalysisForm();
    initRoadmapForm();
    initScoringSystem();
}

// LocalStorage
function loadFromLocalStorage() {
    const savedData = localStorage.getItem('cryptoAnalysis');
    if (savedData) {
        const data = JSON.parse(savedData);
        populateFormsWithData(data);
    }
}

function populateFormsWithData(data) {
    if (data.tokenomics) {
        Object.entries(data.tokenomics).forEach(([key, value]) => {
            const element = document.getElementById(key);
            if (element) {
                if (element.type === 'range') {
                    element.value = value;
                    // Trigger change event for ranges to update display
                    element.dispatchEvent(new Event('change'));
                } else {
                    element.value = value;
                }
            }
        });
    }

    if (data.team) {
        Object.entries(data.team).forEach(([key, value]) => {
            const element = document.getElementById(key);
            if (element) {
                if (element.type === 'range') {
                    element.value = value;
                    element.dispatchEvent(new Event('change'));
                } else {
                    element.value = value;
                }
            }
        });
    }

    if (data.roadmap) {
        Object.entries(data.roadmap).forEach(([key, value]) => {
            const element = document.getElementById(key);
            if (element) {
                if (element.type === 'range') {
                    element.value = value;
                    element.dispatchEvent(new Event('change'));
                } else {
                    element.value = value;
                }
            }
        });
    }

    if (data.scoring) {
        Object.entries(data.scoring).forEach(([key, value]) => {
            const element = document.getElementById(key);
            if (element) {
                element.value = value;
                element.dispatchEvent(new Event('change'));
            }
        });
        updateFinalScore(); // Update the final score display
    }
}

function saveToLocalStorage() {
    const data = {
        tokenomics: getTokenomicsData(),
        team: getTeamData(),
        roadmap: getRoadmapData(),
        scoring: getScoringData()
    };
    localStorage.setItem('cryptoAnalysis', JSON.stringify(data));
    showToast('Data saved successfully!');
}