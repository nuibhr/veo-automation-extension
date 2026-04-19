// Background Service Worker

console.log('🔧 Background Service Worker Loaded');

// ตัวแปรเก็บสถานะ Batch
let batchState = {
    isRunning: false,
    isPaused: false,
    currentBatch: null
};

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('📨 Background received:', request.action);
    
    if (request.action === 'startBatch') {
        handleStartBatch(request.data, sender.tab.id);
        sendResponse({ success: true });
    }
    
    if (request.action === 'pauseBatch') {
        batchState.isPaused = true;
        console.log('⏸️ Batch Paused');
        sendResponse({ success: true });
    }
    
    if (request.action === 'stopBatch') {
        batchState.isRunning = false;
        batchState.isPaused = false;
        batchState.currentBatch = null;
        console.log('⏹️ Batch Stopped');
        sendResponse({ success: true });
    }
    
    if (request.action === 'updateProgress') {
        // Forward progress update to popup
        chrome.runtime.sendMessage({
            action: 'updateProgress',
            current: request.current,
            total: request.total,
            status: request.status
        }).catch(err => console.log('Popup not open'));
    }
    
    if (request.action === 'batchComplete') {
        batchState.isRunning = false;
        chrome.runtime.sendMessage({
            action: 'batchComplete',
            total: request.total
        }).catch(err => console.log('Popup not open'));
    }
    
    if (request.action === 'batchError') {
        batchState.isRunning = false;
        chrome.runtime.sendMessage({
            action: 'batchError',
            error: request.error
        }).catch(err => console.log('Popup not open'));
    }
});

// Handle Start Batch
function handleStartBatch(data, tabId) {
    console.log('🚀 Starting Batch Processing');
    
    batchState.isRunning = true;
    batchState.isPaused = false;
    batchState.currentBatch = {
        data: data,
        tabId: tabId,
        startTime: Date.now()
    };
    
    // Send batch data to content script
    chrome.tabs.sendMessage(tabId, {
        action: 'startBatch',
        data: data
    }, (response) => {
        if (chrome.runtime.lastError) {
            console.error('❌ Error sending message to content script:', chrome.runtime.lastError);
        }
    });
}

// Listen for tab updates
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete' && tab.url.includes('labs.google.com/fx/tools/flow')) {
        console.log('✅ Flow page loaded');
        
        // Inject content script if needed
        chrome.tabs.executeScript(tabId, {
            file: 'content.js'
        }).catch(err => console.log('Script already injected'));
    }
});

// Periodic status check
setInterval(() => {
    if (batchState.isRunning) {
        const elapsed = Math.floor((Date.now() - batchState.currentBatch.startTime) / 1000);
        console.log(`⏱️ Batch running for ${elapsed}s`);
    }
}, 5000);

console.log('✅ Background Service Worker Ready');
