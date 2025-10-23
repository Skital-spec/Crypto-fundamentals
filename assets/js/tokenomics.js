// Tokenomics form handling
function initTokenomicsForm() {
    const form = document.getElementById('tokenomics-form');
    if (!form) return;

    // Add event listeners for real-time updates
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            updateTokenomicsDisplay();
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        updateTokenomicsDisplay();
        saveToLocalStorage();
    });
}

function getTokenomicsData() {
    return {
        totalSupply: document.getElementById('total-supply').value,
        circulatingSupply: document.getElementById('circulating-supply').value,
        distribution: document.getElementById('distribution').value,
        utility: document.getElementById('utility').value,
        burningMechanism: document.getElementById('burning-mechanism').value,
        stakingRewards: document.getElementById('staking-rewards').value
    };
}

function updateTokenomicsDisplay() {
    const data = getTokenomicsData();
    // Update the display cards with the entered data
    Object.keys(data).forEach(key => {
        const displayElement = document.getElementById(`${key}-display`);
        if (displayElement) {
            displayElement.textContent = data[key];
        }
    });
}

function calculateTokenomicsScore() {
    const data = getTokenomicsData();
    let score = 0;
    // Add scoring logic here based on the data
    return score;
}