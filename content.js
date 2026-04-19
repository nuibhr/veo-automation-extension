// Content Script - ทำงานบน Google Flow Page

console.log('🔧 Flow Image Automation Content Script Loaded');

// ตัวแปรเก็บสถานะ
let isProcessing = false;
let currentImageIndex = 0;
let totalImages = 0;
let batchData = null;

// ฟังก์ชันหลักสำหรับ Auto Fill
async function autoFillPrompt(prompt, voice, motion, dialog) {
    try {
        console.log('📝 Auto Filling Prompt...');
        
        // หา Prompt Input Field
        const promptField = document.querySelector('textarea, input[placeholder*="prompt" i], [data-placeholder*="prompt" i]');
        
        if (!promptField) {
            console.error('❌ ไม่พบ Prompt Input Field');
            return false;
        }
        
        // ป้อน Prompt
        promptField.focus();
        promptField.value = prompt;
        promptField.dispatchEvent(new Event('input', { bubbles: true }));
        promptField.dispatchEvent(new Event('change', { bubbles: true }));
        
        console.log('✅ Prompt filled:', prompt);
        
        // รอเล็กน้อย
        await delay(500);
        
        // Auto Click Voice Setting
        if (voice) {
            await autoSelectDropdown('voice', voice);
            await delay(300);
        }
        
        // Auto Click Motion Setting
        if (motion) {
            await autoSelectDropdown('motion', motion);
            await delay(300);
        }
        
        // Auto Click Dialog Setting
        if (dialog) {
            await autoSelectDropdown('dialog', dialog);
            await delay(300);
        }
        
        return true;
    } catch (error) {
        console.error('❌ Error in autoFillPrompt:', error);
        return false;
    }
}

// ฟังก์ชันสำหรับ Auto Select Dropdown
async function autoSelectDropdown(type, value) {
    try {
        // ค้นหา Dropdown ตามประเภท
        let dropdown = null;
        
        if (type === 'voice') {
            dropdown = document.querySelector('[aria-label*="voice" i], select[name*="voice" i]');
        } else if (type === 'motion') {
            dropdown = document.querySelector('[aria-label*="motion" i], select[name*="motion" i]');
        } else if (type === 'dialog') {
            dropdown = document.querySelector('[aria-label*="dialog" i], select[name*="dialog" i]');
        }
        
        if (!dropdown) {
            console.warn(`⚠️ ไม่พบ ${type} dropdown`);
            return false;
        }
        
        // Click dropdown
        dropdown.click();
        await delay(300);
        
        // หา option ที่ตรงกับ value
        const options = document.querySelectorAll('[role="option"], li[role="option"]');
        let found = false;
        
        for (const option of options) {
            if (option.textContent.toLowerCase().includes(value.toLowerCase())) {
                option.click();
                found = true;
                console.log(`✅ Selected ${type}: ${value}`);
                break;
            }
        }
        
        if (!found) {
            console.warn(`⚠️ ไม่พบ option: ${value}`);
        }
        
        return found;
    } catch (error) {
        console.error(`❌ Error in autoSelectDropdown (${type}):`, error);
        return false;
    }
}

// ฟังก์ชันสำหรับ Auto Click ปุ่มตั้งค่า
async function autoClickSettingsButton() {
    try {
        console.log('🔘 Looking for Settings Button...');
        
        // ค้นหาปุ่มตั้งค่า
        const buttons = document.querySelectorAll('button');
        let settingsBtn = null;
        
        for (const btn of buttons) {
            const text = btn.textContent.toLowerCase();
            if (text.includes('setting') || text.includes('configure') || btn.getAttribute('aria-label')?.toLowerCase().includes('setting')) {
                settingsBtn = btn;
                break;
            }
        }
        
        if (!settingsBtn) {
            console.warn('⚠️ ไม่พบปุ่มตั้งค่า');
            return false;
        }
        
        console.log('🔘 Clicking Settings Button...');
        settingsBtn.click();
        await delay(500);
        
        return true;
    } catch (error) {
        console.error('❌ Error in autoClickSettingsButton:', error);
        return false;
    }
}

// ฟังก์ชันสำหรับ Auto Upload รูป
async function uploadImage(imageData) {
    try {
        console.log('📤 Uploading Image...');
        
        // ค้นหา File Input
        const fileInput = document.querySelector('input[type="file"]');
        
        if (!fileInput) {
            console.error('❌ ไม่พบ File Input');
            return false;
        }
        
        // Convert base64 to Blob
        const blob = dataURLtoBlob(imageData);
        const file = new File([blob], 'image.jpg', { type: 'image/jpeg' });
        
        // สร้าง DataTransfer
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        fileInput.files = dataTransfer.files;
        
        // Trigger change event
        fileInput.dispatchEvent(new Event('change', { bubbles: true }));
        
        console.log('✅ Image uploaded');
        await delay(1000);
        
        return true;
    } catch (error) {
        console.error('❌ Error in uploadImage:', error);
        return false;
    }
}

// ฟังก์ชันแปลง Base64 เป็น Blob
function dataURLtoBlob(dataURL) {
    const arr = dataURL.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new Blob([u8arr], { type: mime });
}

// ฟังก์ชันสำหรับ Auto Click Submit
async function autoClickSubmit() {
    try {
        console.log('🚀 Looking for Submit Button...');
        
        // ค้นหาปุ่ม Submit/Generate
        const buttons = document.querySelectorAll('button');
        let submitBtn = null;
        
        for (const btn of buttons) {
            const text = btn.textContent.toLowerCase();
            if (text.includes('submit') || text.includes('generate') || text.includes('create') || text.includes('start')) {
                submitBtn = btn;
                break;
            }
        }
        
        if (!submitBtn) {
            console.warn('⚠️ ไม่พบปุ่ม Submit');
            return false;
        }
        
        console.log('🚀 Clicking Submit Button...');
        submitBtn.click();
        
        return true;
    } catch (error) {
        console.error('❌ Error in autoClickSubmit:', error);
        return false;
    }
}

// ฟังก์ชัน Delay
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ฟังก์ชันประมวลผล Batch
async function processBatch(data) {
    try {
        console.log('🔄 Processing Batch...');
        isProcessing = true;
        totalImages = data.images.length;
        
        for (let i = 0; i < data.images.length; i++) {
            if (!isProcessing) break;
            
            currentImageIndex = i + 1;
            const image = data.images[i];
            
            console.log(`\n📸 Processing Image ${currentImageIndex}/${totalImages}: ${image.name}`);
            
            // Update progress
            chrome.runtime.sendMessage({
                action: 'updateProgress',
                current: currentImageIndex,
                total: totalImages,
                status: `⏳ กำลังประมวลผล ${currentImageIndex}/${totalImages}`
            });
            
            // Upload image
            await uploadImage(image.data);
            
            // Auto fill prompts
            await autoFillPrompt(data.prompt, data.voice, data.motion, data.dialog);
            
            // Auto click settings button
            if (data.autoClick) {
                await autoClickSettingsButton();
            }
            
            // Auto submit
            if (data.autoSubmit) {
                await autoClickSubmit();
            }
            
            // Delay before next image
            await delay(data.delay * 1000);
        }
        
        console.log('✅ Batch Processing Complete!');
        
        chrome.runtime.sendMessage({
            action: 'batchComplete',
            total: totalImages
        });
        
        isProcessing = false;
    } catch (error) {
        console.error('❌ Error in processBatch:', error);
        chrome.runtime.sendMessage({
            action: 'batchError',
            error: error.message
        });
    }
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('📨 Message received:', request.action);
    
    if (request.action === 'startBatch') {
        batchData = request.data;
        processBatch(batchData);
        sendResponse({ success: true });
    }
    
    if (request.action === 'pauseBatch') {
        isProcessing = false;
        console.log('⏸️ Batch Paused');
        sendResponse({ success: true });
    }
    
    if (request.action === 'stopBatch') {
        isProcessing = false;
        currentImageIndex = 0;
        console.log('⏹️ Batch Stopped');
        sendResponse({ success: true });
    }
});

console.log('✅ Content Script Ready');
