function showView(viewName) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(viewName + '-view').classList.add('active');
}

async function generatePayload() {
    const fileInput = document.getElementById('file-input');
    const file = fileInput.files[0];
    
    if (!file) return alert('Please select a file');

    const formData = new FormData();
    formData.append('file', file);

    // Update progress bar
    const fill = document.getElementById('progress-fill');
    fill.style.width = '50%';

    try {
        const response = await fetch('/upload', {
            method: 'POST',
            body: formData
        });
        
        const data = await response.json();
        fill.style.width = '100%';
        alert('Payload generated!');
        console.log(data.downloadUrl);
    } catch (error) {
        console.error(error);
        alert('Error generating payload');
    }
}

// Fetch victims for dashboard
async function loadVictims() {
    const res = await fetch('/victims');
    const victims = await res.json();
    const list = document.getElementById('victims-list');
    list.innerHTML = '';
    
    victims.forEach(v => {
        const card = document.createElement('div');
        card.className = 'victim-card';
        card.innerHTML = `
            <h3>${v.name}</h3>
            <p>Status: <span class="${v.status === 'Active' ? 'status-active' : 'status-inactive'}">${v.status}</span></p>
            <p>Last Seen: ${new Date(v.lastSeen).toLocaleTimeString()}</p>
        `;
        list.appendChild(card);
    });
}

// Load victims on dashboard view
document.querySelector('button[onclick="showView(\'dashboard\')"]').addEventListener('click', loadVictims);
