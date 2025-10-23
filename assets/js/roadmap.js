// Roadmap Analysis form handling
function initRoadmapForm() {
    const form = document.getElementById('roadmap-form');
    if (!form) return;

    // Add event listeners for real-time updates
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            updateRoadmapDisplay();
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        updateRoadmapDisplay();
        saveToLocalStorage();
    });
}

function getRoadmapData() {
    return {
        clarity: document.getElementById('roadmap-clarity').value,
        timeline: document.getElementById('timeline').value,
        progress: document.getElementById('progress').value,
        vision: document.getElementById('vision').value,
        notes: document.getElementById('roadmap-notes').value
    };
}

function updateRoadmapDisplay() {
    const data = getRoadmapData();
    // Update the display cards with the entered data
    Object.keys(data).forEach(key => {
        const displayElement = document.getElementById(`${key}-display`);
        if (displayElement) {
            displayElement.textContent = data[key];
        }
    });
}

function calculateRoadmapScore() {
    const data = getRoadmapData();
    let score = 0;
    // Add scoring logic here based on the data
    return score;
}