// Scoring System
function initScoringSystem() {
    const scoreInputs = document.querySelectorAll('.score-input');
    scoreInputs.forEach(input => {
        input.addEventListener('change', updateFinalScore);
    });
}

function getScoringData() {
    return {
        tokenomicsScore: parseInt(document.getElementById('tokenomics-score').value || 0),
        teamScore: parseInt(document.getElementById('team-score').value || 0),
        roadmapScore: parseInt(document.getElementById('roadmap-score').value || 0)
    };
}

function updateFinalScore() {
    const scores = getScoringData();
    const totalScore = calculateTotalScore(scores);
    const verdict = getVerdict(totalScore);
    
    document.getElementById('total-score-display').textContent = totalScore;
    document.getElementById('verdict-display').textContent = verdict;
}

function calculateTotalScore(scores) {
    return (scores.tokenomicsScore + scores.teamScore + scores.roadmapScore) / 3;
}

function getVerdict(score) {
    if (score >= 4) return 'Strong fundamentals';
    if (score >= 2.5) return 'Moderate risk';
    return 'High risk';
}

// PDF Export functionality using jsPDF
function exportToPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    let yPosition = 20;
    const lineHeight = 10;
    const margin = 20;
    const pageWidth = doc.internal.pageSize.width;

    // Title
    doc.setFontSize(20);
    doc.setFont(undefined, 'bold');
    doc.text('Crypto Project Analysis Report', margin, yPosition);
    yPosition += lineHeight * 2;

    // Project name from search
    const projectName = document.getElementById('project-search').value || 'Unnamed Project';
    doc.setFontSize(16);
    doc.text(`Project: ${projectName}`, margin, yPosition);
    yPosition += lineHeight * 2;

    // Helper function to add a section
    function addSection(title, data, startY) {
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text(title, margin, startY);
        doc.setFontSize(12);
        doc.setFont(undefined, 'normal');
        let y = startY + lineHeight;

        Object.entries(data).forEach(([key, value]) => {
            // Check if we need a new page
            if (y > doc.internal.pageSize.height - margin) {
                doc.addPage();
                y = margin + lineHeight;
            }

            // Format the key for better readability
            const formattedKey = key.split(/(?=[A-Z])/).join(' ').charAt(0).toUpperCase() + 
                               key.split(/(?=[A-Z])/).join(' ').slice(1);

            // Handle long text with wrapping
            if (value && value.length > 60) {
                const splitText = doc.splitTextToSize(value, pageWidth - (margin * 2));
                doc.setFont(undefined, 'bold');
                doc.text(`${formattedKey}:`, margin, y);
                doc.setFont(undefined, 'normal');
                doc.text(splitText, margin, y + lineHeight);
                y += (splitText.length + 1) * lineHeight;
            } else {
                doc.setFont(undefined, 'bold');
                doc.text(`${formattedKey}:`, margin, y);
                doc.setFont(undefined, 'normal');
                doc.text(`${value || 'N/A'}`, margin + 60, y);
                y += lineHeight;
            }
        });
        return y + lineHeight;
    }

    // Add Tokenomics Section
    const tokenomicsData = getTokenomicsData();
    yPosition = addSection('Tokenomics Analysis', tokenomicsData, yPosition);

    // Add Team Analysis Section
    const teamData = getTeamData();
    yPosition = addSection('Team Analysis', teamData, yPosition);

    // Add Roadmap Section
    const roadmapData = getRoadmapData();
    yPosition = addSection('Roadmap Evaluation', roadmapData, yPosition);

    // Add Scoring Section
    const scores = getScoringData();
    yPosition = addSection('Project Scores', scores, yPosition);

    // Add Final Verdict
    if (yPosition > doc.internal.pageSize.height - (margin * 3)) {
        doc.addPage();
        yPosition = margin + lineHeight;
    }

    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('Final Verdict', margin, yPosition);
    yPosition += lineHeight;

    doc.setFontSize(12);
    doc.setFont(undefined, 'normal');
    const totalScore = document.getElementById('total-score-display').textContent;
    const verdict = document.getElementById('verdict-display').textContent;
    doc.text(`Total Score: ${totalScore}/5.0`, margin, yPosition);
    yPosition += lineHeight;
    doc.text(`Verdict: ${verdict}`, margin, yPosition);

    // Add generation date
    doc.setFontSize(10);
    doc.setTextColor(128, 128, 128);
    const date = new Date().toLocaleDateString();
    doc.text(`Generated on: ${date}`, margin, doc.internal.pageSize.height - margin);

    // Save the PDF
    doc.save('crypto-analysis-report.pdf');
}