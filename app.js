// Navigation Logic
function showSection(sectionId) {
    document.querySelectorAll('section').forEach(sec => sec.classList.remove('active-section'));
    document.getElementById(sectionId).classList.add('active-section');
    
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');
}

// Mock Data for Dashboard
const mockVictims = [
    { id: 1, name: "Desktop-Win10", ip: "192.168.1.45", status: "Online" },
    { id: 2, name: "Laptop-MacOS", ip: "10.0.0.12", status: "Offline" },
    { id: 3, name: "Mobile-Android", ip: "172.16.254.1", status: "Online" }
];

function refreshVictims() {
    const list = document.getElementById('victimList');
    const count = document.getElementById('victimCount');
    
    // Simulate loading
    list.innerHTML = '<div class="empty-state">Loading...</div>';
    
    setTimeout(() => {
        list.innerHTML = '';
        count.innerText = mockVictims.length;
        
        if(mockVictims.length === 0) {
             list.innerHTML = '<div class="empty-state">No victims connected yet.</div>';
             return;
        }

        mockVictims.forEach(v => {
            const card = document.createElement('div');
            card.className = 'victim-card';
            card.innerHTML = `
                <div class="victim-header">
                    <strong>${v.name}</strong>
                    <div class="status-dot" style="background-color: ${v.status === 'Online' ? '#22c55e' : '#94a3b8'}"></div>
                </div>
                <p>IP: ${v.ip}</p>
                <p>Status: ${v.status}</p>
            `;
            list.appendChild(card);
        });
    }, 500);
}

// Payload Generation Logic
async function generatePayload() {
    const fileInput = document.getElementById('fileInput');
    const progressBar = document.getElementById('progressBar');
    const loaderContainer = document.querySelector('.progress-container');
    const btn = document.getElementById('generateBtn');
    
    if (!fileInput.files[0]) {
        alert("Please select a file first.");
        return;
    }

    // UI Updates
    btn.disabled = true;
    loaderContainer.classList.remove('hidden');
    let progress = 0;

    // Simulate Progress
    const interval = setInterval(() => {
        progress += Math.random() * 10;
        if (progress > 95) progress = 95;
        progressBar.style.width = `${progress}%`;
    }, 200);

    try {
        // Simulate API Call delay
        await new Promise(resolve => setTimeout(resolve, 2500));
        
        clearInterval(interval);
        progressBar.style.width = '100%';
        
        // Show Modal with result
        const modal = document.getElementById('sendModal');
        const downloadLink = document.getElementById('downloadLink');
        
        // Create a fake blob URL for demonstration
        const blob = new Blob(["Fake Injected Content"], { type: 'application/octet-stream' });
        const url = URL.createObjectURL(blob);
        
        downloadLink.href = url;
        modal.classList.remove('hidden');
        
    } catch (error) {
        console.error(error);
        alert("Injection failed!");
    } finally {
        btn.disabled = false;
        loaderContainer.classList.add('hidden');
        progressBar.style.width = '0%';
    }
}

// Modal Logic
function closeModal() {
    document.getElementById('sendModal').classList.add('hidden');
}

function updateInputPlaceholder() {
    const method = document.getElementById('contactMethod').value;
    const input = document.getElementById('recipientAddress');
    
    switch(method) {
        case 'email':
            input.placeholder = "victim@example.com";
            break;
        case 'whatsapp':
            input.placeholder = "+1234567890";
            break;
        case 'telegram':
            input.placeholder = "@username";
            break;
        case 'sms':
            input.placeholder = "+1234567890";
            break;
    }
}

function sendPayloadDirectly() {
    const method = document.getElementById('contactMethod').value;
    const recipient = document.getElementById('recipientAddress').value;
    
    if(!recipient) {
        alert("Please enter a recipient address");
        return;
    }

    // Simulate sending
    const btn = document.querySelector('.btn-send');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;

    setTimeout(() => {
        alert(`Payload sent to ${recipient} via ${method.toUpperCase()}!`);
        closeModal();
        btn.innerHTML = originalText;
        btn.disabled = false;
    }, 1500);
                            }
