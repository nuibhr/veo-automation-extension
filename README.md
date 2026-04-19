# 🖼️ Flow Image Automation

Chrome Extension ที่ช่วยให้คุณสามารถ **Upload รูปภาพ** และ **ป้อน Prompt/Voice/Motion/Dialog โดยอัตโนมัติ** บน Google Flow

## ✨ Features

✅ **📤 Upload รูปภาพจากโฟลเดอร์**
- เลือกรูปหลายรูปพร้อมกัน
- Preview รูปภาพ
- ลบรูปที่ไม่ต้องการ

✅ **📝 Auto Fill Prompts**
- Copy-Paste Prompt ลงใน Extension
- Auto fill Voice, Motion, Dialog settings
- Batch processing (ทำหลายรูปพร้อมกัน)

✅ **🤖 Auto Click Settings**
- Auto click ปุ่มตั้งค่า
- Auto click ปุ่ม Submit/Generate
- Configurable delay ระหว่าง uploads

✅ **📊 Real-time Monitoring**
- Side Panel แสดง Progress
- Live Logs
- Statistics (Completed, Processing, Failed)

✅ **⚙️ Advanced Settings**
- Custom CSS Selectors
- Debug Mode
- Notifications

## 📦 Installation

### วิธีที่ 1: Load Unpacked (Development)

1. **Clone Repository**
   ```bash
   git clone https://github.com/nuibhr/flow-image-automation-extension.git
   cd flow-image-automation-extension
   ```

2. **เปิด Chrome Extensions Page**
   - ไปที่ `chrome://extensions/`
   - เปิด **Developer Mode** (มุมขวาบน)

3. **Load Extension**
   - คลิก **Load unpacked**
   - เลือกโฟลเดอร์ `flow-image-automation-extension`
   - คลิก **Open**

4. **Pin Extension**
   - คลิกไอคอน Puzzle ที่มุมขวาบน
   - คลิก 📌 ถัดจาก Flow Image Automation

### วิธีที่ 2: ZIP File

1. ดาวน์โหลด ZIP file
2. แตกไฟล์
3. ทำตามขั้นตอน 2-4 ด้านบน

## 🚀 Quick Start

### 1️⃣ เตรียม Prompts

1. เปิด Extension (คลิกไอคอน)
2. ไปที่แท็บ **Prompts**
3. ป้อน:
   - **Prompt**: คำอธิบายที่ต้องการ
   - **Voice**: เลือก Male/Female/Neutral
   - **Motion**: เลือก Static/Slow/Normal/Fast
   - **Dialog**: เลือก None/Subtle/Normal/Dramatic

### 2️⃣ Upload รูปภาพ

1. ไปที่แท็บ **Upload**
2. คลิก **📁 เลือกรูป**
3. เลือกรูปจากโฟลเดอร์ (หลายรูปได้)
4. ดูการ Preview ของรูป

### 3️⃣ ตั้งค่า Batch

1. ไปที่แท็บ **Batch**
2. ปรับ:
   - **Delay**: เวลาหน่วงระหว่าง uploads (วินาที)
   - **Concurrent**: จำนวน concurrent processing
   - **Auto Click**: เปิด/ปิด auto click ปุ่มตั้งค่า
   - **Auto Submit**: เปิด/ปิด auto submit

### 4️⃣ เริ่ม Processing

1. คลิก **▶️ เริ่ม Auto Fill**
2. ดูความคืบหน้าใน **Side Panel** (ด้านขวา)
3. รอให้เสร็จ

## 📊 Side Panel Monitoring

Side Panel แสดง:
- ✅ **Status**: สถานะปัจจุบัน
- 📈 **Progress**: ความคืบหน้า (%)
- 🖼️ **Current Image**: รูปที่กำลังประมวลผล
- 📋 **Logs**: บันทึกเหตุการณ์ทั้งหมด
- 📊 **Statistics**: Completed/Processing/Failed

## ⚙️ Advanced Settings

### Custom Selectors

ถ้า Extension ไม่พบ Input Fields ให้ปรับ:

1. ไปที่แท็บ **Settings**
2. ปรับ CSS Selectors:
   - **Prompt Selector**: เช่น `textarea`, `#prompt-input`
   - **Upload Button**: เช่น `button[aria-label='Upload']`
   - **Submit Button**: เช่น `button[type='submit']`

### Debug Mode

1. ไปที่แท็บ **Settings**
2. เปิด **🐛 Debug Mode**
3. ดู Console Logs (F12)

## 🔧 Troubleshooting

### ❌ Extension ไม่ปรากฏ
- Refresh หน้า Google Flow
- Reload Extension ที่ `chrome://extensions/`

### ❌ Prompts ไม่ถูก Fill
- ตรวจสอบ CSS Selectors ใน Settings
- ดู Console Logs (F12) เพื่อดูข้อผิดพลาด
- ลองปรับ Delay ให้นาน

### ❌ Auto Click ไม่ทำงาน
- ตรวจสอบว่าปุ่มมีอยู่บนหน้า
- ปรับ CSS Selector ใน Settings
- ดู Debug Logs

## 📝 File Structure

```
flow-image-automation-extension/
├── manifest.json          # Configuration
├── popup.html            # Main UI
├── popup.js              # UI Logic
├── styles.css            # UI Styling
├── content.js            # Auto Fill & Click Logic
├── background.js         # Service Worker
├── side-panel.html       # Monitoring UI
├── side-panel.js         # Monitoring Logic
├── side-panel.css        # Monitoring Styling
├── images/               # Icons
│   ├── icon-16.png
│   ├── icon-48.png
│   └── icon-128.png
└── README.md             # This file
```

## 🎯 How It Works

1. **Upload Phase**
   - User selects images
   - Extension reads image data

2. **Fill Phase**
   - Auto fill Prompt field
   - Auto select Voice dropdown
   - Auto select Motion dropdown
   - Auto select Dialog dropdown

3. **Click Phase**
   - Auto click Settings button
   - Auto click Submit/Generate button

4. **Repeat**
   - Wait for configured delay
   - Move to next image
   - Repeat steps 2-3

## 💡 Tips

- ✅ เริ่มด้วย 1-2 รูปเพื่อทดสอบ
- ✅ ใช้ Delay 3-5 วินาที สำหรับความเสถียร
- ✅ เปิด Debug Mode เพื่อดูข้อผิดพลาด
- ✅ ไม่ต้องปิด Google Flow Tab ขณะ Processing

## 🐛 Known Issues

- ⚠️ ต้องเปิด Google Flow Tab ตลอดเวลา
- ⚠️ ไม่สามารถ Upload รูปขนาดใหญ่เกิน 10MB
- ⚠️ ต้องอนุญาต Extension ให้เข้าถึง Storage

## 📞 Support

หากมีปัญหา:
1. ตรวจสอบ Console Logs (F12)
2. ดู Debug Logs ใน Side Panel
3. ลองปรับ CSS Selectors ใน Settings
4. Report Issue บน GitHub

## 📄 License

MIT License - สามารถใช้งานได้อย่างอิสระ

## 👨‍💻 Author

Created by: **VEO Automation Team**  
Version: **1.0**  
Last Updated: **April 2026**

---

**Enjoy! 🚀**
