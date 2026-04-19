// ตัวแปรเก็บรูปภาพ
let selectedImages = [];

// DOM Elements
const imageInput = document.getElementById('imageInput');
const imagePreview = document.getElementById('imagePreview');
const promptInput = document.getElementById('promptInput');
const voiceSelect = document.getElementById('voiceSelect');
const motionSelect = document.getElementById('motionSelect');
const dialogSelect = document.getElementById('dialogSelect');
const delayInput = document.getElementById('delayInput');
const concurrentInput = document.getElementById('concurrentInput');
const autoClickCheckbox = document.getElementById('autoClickCheckbox');
const autoSubmitCheckbox = document.getElementById('autoSubmitCheckbox');
const selectedCountEl = document.getElementById('selectedCount');
const statusTextEl = document.getElementById('statusText');
const progressTextEl = document.getElementById('progressText');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const stopBtn = document.getElementById('stopBtn');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Tab Navigation
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.dataset.tab;
        
        // Remove active class from all tabs and contents
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked tab and corresponding content
        btn.classList.add('active');
        document.getElementById(tabName).classList.add('active');
    });
});

// Image Input Handler
imageInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    
    files.forEach(file => {
        const reader = new FileReader();
        
        reader.onload = (event) => {
            selectedImages.push({
                name: file.name,
                data: event.target.result,
                file: file
            });
            
            updateImagePreview();
            updateStatus();
        };
        
        reader.readAsDataURL(file);
    });
});

// Update Image Preview
function updateImagePreview() {
    imagePreview.innerHTML = '';
    
    selectedImages.forEach((img, index) => {
        const previewItem = document.createElement('div');
        previewItem.className = 'preview-item';
        previewItem.innerHTML = `
            <img src="${img.data}" alt="${img.name}" title="${img.name}">
            <button class="remove-btn" onclick="removeImage(${index})">✕</button>
        `;
        imagePreview.appendChild(previewItem);
    });
}

// Remove Image
window.removeImage = function(index) {
    selectedImages.splice(index, 1);
    updateImagePreview();
    updateStatus();
};

// Update Status
function updateStatus() {
    selectedCountEl.textContent = selectedImages.length;
    progressTextEl.textContent = `0/${selectedImages.length}`;
}

// Load Settings from Storage
function loadSettings() {
    chrome.storage.local.get(['flowSettings'], (result) => {
        if (result.flowSettings) {
            const settings = result.flowSettings;
            promptInput.value = settings.prompt || '';
            voiceSelect.value = settings.voice || '';
            motionSelect.value = settings.motion || '';
            dialogSelect.value = settings.dialog || '';
            delayInput.value = settings.delay || 3;
            concurrentInput.value = settings.concurrent || 1;
            autoClickCheckbox.checked = settings.autoClick !== false;
            autoSubmitCheckbox.checked = settings.autoSubmit !== false;
        }
    });
}

// Save Settings
function saveSettings() {
    const settings = {
        prompt: promptInput.value,
        voice: voiceSelect.value,
        motion: motionSelect.value,
        dialog: dialogSelect.value,
        delay: parseInt(delayInput.value),
        concurrent: parseInt(concurrentInput.value),
        autoClick: autoClickCheckbox.checked,
        autoSubmit: autoSubmitCheckbox.checked
    };
    
    chrome.storage.local.set({ flowSettings: settings }, () => {
        console.log('Settings saved');
    });
}

// Auto-save on input change
[promptInput, voiceSelect, motionSelect, dialogSelect, delayInput, concurrentInput, autoClickCheckbox, autoSubmitCheckbox].forEach(el => {
    el.addEventListener('change', saveSettings);
});

// Start Button
startBtn.addEventListener('click', async () => {
    if (selectedImages.length === 0) {
        alert('❌ กรุณาเลือกรูปภาพก่อน');
        return;
    }
    
    if (!promptInput.value.trim()) {
        alert('❌ กรุณากรอก Prompt');
        return;
    }
    
    // Save current settings
    saveSettings();
    
    // Prepare batch data
    const batchData = {
        images: selectedImages,
        prompt: promptInput.value,
        voice: voiceSelect.value,
        motion: motionSelect.value,
        dialog: dialogSelect.value,
        delay: parseInt(delayInput.value),
        concurrent: parseInt(concurrentInput.value),
        autoClick: autoClickCheckbox.checked,
        autoSubmit: autoSubmitCheckbox.checked
    };
    
    // Send to background script
    chrome.runtime.sendMessage({
        action: 'startBatch',
        data: batchData
    }, (response) => {
        if (response && response.success) {
            statusTextEl.textContent = '⏳ กำลังประมวลผล...';
            startBtn.disabled = true;
            pauseBtn.disabled = false;
            stopBtn.disabled = false;
        }
    });
});

// Pause Button
pauseBtn.addEventListener('click', () => {
    chrome.runtime.sendMessage({
        action: 'pauseBatch'
    });
    statusTextEl.textContent = '⏸️ หยุดชั่วคราว';
    pauseBtn.disabled = true;
    startBtn.disabled = false;
});

// Stop Button
stopBtn.addEventListener('click', () => {
    chrome.runtime.sendMessage({
        action: 'stopBatch'
    });
    statusTextEl.textContent = '⏹️ หยุด';
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    stopBtn.disabled = true;
});

// Listen for messages from background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'updateProgress') {
        progressTextEl.textContent = `${request.current}/${request.total}`;
        statusTextEl.textContent = request.status;
    }
    
    if (request.action === 'batchComplete') {
        statusTextEl.textContent = '✅ เสร็จแล้ว';
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        stopBtn.disabled = true;
        alert(`✅ เสร็จแล้ว! ประมวลผล ${request.total} รูป`);
    }
    
    if (request.action === 'batchError') {
        statusTextEl.textContent = '❌ เกิดข้อผิดพลาด';
        alert(`❌ เกิดข้อผิดพลาด: ${request.error}`);
    }
});

// Settings Tab
document.getElementById('saveSettingsBtn')?.addEventListener('click', () => {
    saveSettings();
    alert('✅ บันทึกการตั้งค่าเสร็จแล้ว');
});

document.getElementById('resetSettingsBtn')?.addEventListener('click', () => {
    if (confirm('คุณแน่ใจไหมว่าต้องการรีเซ็ตการตั้งค่า?')) {
        chrome.storage.local.remove(['flowSettings']);
        location.reload();
    }
});

// Initialize
loadSettings();
updateStatus();
