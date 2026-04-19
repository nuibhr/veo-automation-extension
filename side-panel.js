// Side Panel Script

console.log('📊 Side Panel Loaded');

// DOM Elements
const statusValue = document.getElementById('statusValue');
const progressValue = document.getElementById('progressValue');
const timeValue = document.getElementById('timeValue');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const currentImageName = document.getElementById('currentImageName');
const currentImagePreview = document.getElementById('currentImagePreview');
const logsContainer = document.getElementById('logsContainer');
const completedCount = document.getElementById('completedCount');
const processingCount = document.getElementById('processingCount');
const failedCount = document.getElementById('failedCount');
const pauseMonitorBtn = document.getElementById('pauseMonitorBtn');
const stopMonitorBtn = document.getElementById('stopMonitorBtn');
const clearLogsBtn = document.getElementById('clearLogsBtn');
const closeBtn = document.getElementById('closeBtn');

// State
let startTime = null;
let stats = {
    completed: 0,
    processing: 0,
    failed: 0
};

// Add Log
function addLog(message, type = 'info') {
    const logItem = document.createElement('p');
    logItem.className = `log-item log-${type}`;
    logItem.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
    logsContainer.appendChild(logItem);
    logsContainer.scrollTop = logsContainer.scrollHeight;
    
    // Keep only last 50 logs
    const logs = logsContainer.querySelectorAll('.log-item');
    if (logs.length > 50) {
        logs[0].remove();
    }
}

// Update Progress
function updateProgress(current, total) {
    progressValue.textContent = `${current}/${total}`;
    const percentage = total > 0 ? (current / total) * 100 : 0;
    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${Math.round(percentage)}%`;
    
    if (startTime) {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        const minutes = Math.floor(elapsed / 60);
        const seconds = elapsed % 60;
        timeValue.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
}

// Update Status
function updateStatus(status) {
    statusValue.textContent = status;
    addLog(status, 'info');
}

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('📨 Side Panel received:', request.action);
    
    if (request.action === 'updateProgress') {
        updateProgress(request.current, request.total);
        updateStatus(request.status);
        
        if (!startTime) {
            startTime = Date.now();
        }
        
        stats.processing = 1;
        processingCount.textContent = stats.processing;
    }
    
    if (request.action === 'batchComplete') {
        updateStatus(`✅ เสร็จแล้ว! ประมวลผล ${request.total} รูป`);
        stats.completed = request.total;
        stats.processing = 0;
        completedCount.textContent = stats.completed;
        processingCount.textContent = stats.processing;
        pauseMonitorBtn.disabled = true;
        stopMonitorBtn.disabled = true;
        startTime = null;
        addLog(`✅ Batch completed: ${request.total} images`, 'success');
    }
    
    if (request.action === 'batchError') {
        updateStatus(`❌ เกิดข้อผิดพลาด: ${request.error}`);
        stats.failed++;
        stats.processing = 0;
        failedCount.textContent = stats.failed;
        processingCount.textContent = stats.processing;
        pauseMonitorBtn.disabled = true;
        stopMonitorBtn.disabled = true;
        addLog(`❌ Error: ${request.error}`, 'error');
    }
    
    if (request.action === 'log') {
        addLog(request.message, request.type || 'info');
    }
});

// Button Handlers
pauseMonitorBtn.addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'pauseBatch' });
    updateStatus('⏸️ หยุดชั่วคราว');
    pauseMonitorBtn.disabled = true;
    addLog('⏸️ Batch paused', 'warning');
});

stopMonitorBtn.addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'stopBatch' });
    updateStatus('⏹️ หยุด');
    pauseMonitorBtn.disabled = true;
    stopMonitorBtn.disabled = true;
    startTime = null;
    addLog('⏹️ Batch stopped', 'error');
});

clearLogsBtn.addEventListener('click', () => {
    logsContainer.innerHTML = '';
    addLog('✅ Logs cleared', 'info');
});

closeBtn.addEventListener('click', () => {
    window.close();
});

// Initialize
addLog('✅ Monitor Ready', 'success');
updateProgress(0, 0);

console.log('✅ Side Panel Ready');
