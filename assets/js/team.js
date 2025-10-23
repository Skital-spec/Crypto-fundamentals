// Team Analysis form handling
function initTeamAnalysisForm() {
    const form = document.getElementById('team-analysis-form');
    if (!form) return;

    // Add event listeners for real-time updates
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            updateTeamDisplay();
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        updateTeamDisplay();
        saveToLocalStorage();
    });
}

function getTeamData() {
    return {
        founders: document.getElementById('founders').value,
        advisors: document.getElementById('advisors').value,
        transparency: document.getElementById('transparency').value,
        experience: document.getElementById('experience').value,
        notes: document.getElementById('team-notes').value
    };
}

function updateTeamDisplay() {
    const data = getTeamData();
    // Update the display cards with the entered data
    Object.keys(data).forEach(key => {
        const displayElement = document.getElementById(`${key}-display`);
        if (displayElement) {
            displayElement.textContent = data[key];
        }
    });
}

function calculateTeamScore() {
    const data = getTeamData();
    let score = 0;
    // Add scoring logic here based on the data
    return score;
}