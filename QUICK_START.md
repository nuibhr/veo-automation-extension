# 🚀 Quick Start Guide - Flow Image Automation

**ใช้เวลา: 5 นาที**

## 📋 ก่อนเริ่ม

- ✅ Chrome Browser
- ✅ Google Flow Account (labs.google.com/fx/tools/flow)
- ✅ รูปภาพที่ต้องการ Upload

---

## ⚡ 5 ขั้นตอนเร็ว

### ขั้นตอนที่ 1: ติดตั้ง Extension (1 นาที)

1. **Clone Repository**
   ```bash
   git clone https://github.com/nuibhr/flow-image-automation-extension.git
   ```

2. **เปิด Chrome Extensions**
   - ไปที่ `chrome://extensions/`
   - เปิด **Developer Mode** (มุมขวาบน)

3. **Load Extension**
   - คลิก **Load unpacked**
   - เลือกโฟลเดอร์ `flow-image-automation-extension`
   - คลิก **Open**

✅ **เสร็จแล้ว!** Extension ปรากฏในรายการ

---

### ขั้นตอนที่ 2: เตรียม Prompts (1 นาที)

1. **คลิกไอคอน Extension** (มุมขวาบน)
2. **ไปที่แท็บ "Prompts"**
3. **ป้อนข้อมูล:**
   - **Prompt**: "A beautiful sunset over the ocean with birds flying"
   - **Voice**: Male / Female / Neutral
   - **Motion**: Normal
   - **Dialog**: Subtle

✅ **บันทึกอัตโนมัติ!**

---

### ขั้นตอนที่ 3: เลือกรูปภาพ (1 นาที)

1. **ไปที่แท็บ "Upload"**
2. **คลิก "📁 เลือกรูป"**
3. **เลือก 1-5 รูปจากโฟลเดอร์**
4. **ดูการ Preview**

✅ **รูปพร้อมแล้ว!**

---

### ขั้นตอนที่ 4: ตั้งค่า Batch (1 นาที)

1. **ไปที่แท็บ "Batch"**
2. **ปรับการตั้งค่า (Optional):**
   - **Delay**: 3 วินาที (default)
   - **Concurrent**: 1 (default)
   - **Auto Click**: ✅ (เปิด)
   - **Auto Submit**: ✅ (เปิด)

✅ **ตั้งค่าเสร็จ!**

---

### ขั้นตอนที่ 5: เริ่ม Processing (1 นาที)

1. **คลิก "▶️ เริ่ม Auto Fill"**
2. **ดูความคืบหน้า** ใน Side Panel (ด้านขวา)
3. **รอให้เสร็จ** ✅

---

## 📊 ดูความคืบหน้า

**Side Panel แสดง:**
- 📈 Progress Bar
- 🖼️ Current Image
- 📋 Live Logs
- 📊 Statistics

---

## ✅ เสร็จแล้ว!

ตอนนี้ Extension กำลังทำงาน:
1. ✅ Upload รูปภาพ
2. ✅ ป้อน Prompt
3. ✅ เลือก Voice/Motion/Dialog
4. ✅ Click ปุ่มตั้งค่า
5. ✅ Submit/Generate

**ทำซ้ำสำหรับรูปถัดไป**

---

## 🎯 ตัวอย่างการใช้งาน

### Scenario: สร้าง 3 วิดีโอจาก 3 รูป

**Input:**
- 3 รูปภาพ
- 1 Prompt
- Voice: Female
- Motion: Normal
- Dialog: Dramatic

**Process:**
```
🖼️ Image 1 → Upload → Fill → Click → Submit ✅
🖼️ Image 2 → Upload → Fill → Click → Submit ✅
🖼️ Image 3 → Upload → Fill → Click → Submit ✅
```

**Result:**
- 3 วิดีโอสร้างเสร็จ
- ใช้เวลา: ~15 วินาที (3 × 5 วินาที)

---

## ⚠️ สิ่งที่ต้องจำ

- ❌ **อย่าปิด** Google Flow Tab
- ❌ **อย่าปิด** Chrome Browser
- ✅ **ให้ Extension** ทำงานต่อ
- ✅ **ดู Side Panel** เพื่อตรวจสอบความคืบหน้า

---

## 🆘 ปัญหาทั่วไป

### ❌ Extension ไม่ปรากฏ
```
→ Refresh หน้า
→ Reload Extension ที่ chrome://extensions/
```

### ❌ Prompts ไม่ถูก Fill
```
→ ดู Console (F12)
→ ปรับ CSS Selectors ใน Settings
→ เพิ่ม Delay
```

### ❌ Auto Click ไม่ทำงาน
```
→ ตรวจสอบว่าปุ่มมีอยู่
→ ดู Debug Logs
→ ปรับ CSS Selector
```

---

## 📚 เอกสารเพิ่มเติม

- 📖 **README.md** - Full Documentation
- ⚙️ **Settings** - Advanced Configuration
- 🐛 **Debug Mode** - Troubleshooting

---

## 🎉 ยินดีด้วย!

ตอนนี้คุณพร้อมใช้ Flow Image Automation แล้ว! 🚀

**Next Steps:**
1. ลองกับ 1-2 รูปก่อน
2. ปรับการตั้งค่าตามต้องการ
3. ใช้กับ Batch ใหญ่

---

**Version:** 1.0  
**Last Updated:** April 2026  
**Support:** GitHub Issues
