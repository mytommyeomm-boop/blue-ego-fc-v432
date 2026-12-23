# BLUE EGO FC V4.3.2

เกมฟุตบอลพิกเซลแนวอนิเมะ แนวนอน (Phaser 3.80.1, TypeScript 5.6.3, Vite 5.4.10, Capacitor 6.2.0, tsx 4.19.2)
Application ID `com.blueego.fc`

## ที่มี
- ล็อบบี้, ตัวสร้างตัวละคร, สนามโชว์เคส (ยังไม่มีระบบแข่งฟุตบอล)
- ตัวละครวาดด้วยโค้ด เฟรม 96×128, 16 เฟรม, ทรงผม 12, รูปร่าง 6, ใบหน้า 6
- บันทึกตัวละครใน localStorage
- ยังไม่มีหน้าตั้งค่าเสียง (ยังไม่มีระบบเสียง)

## คำสั่ง
- `npm ci` ติดตั้ง (ต้องมี package-lock.json)
- `npm run dev` / `npm run build` / `npm run preview`
- `npm run validate` ตรวจตัวละคร (1240 checks)
- `npm run export` ส่งออก sprite sheet ไป /tmp/sheet.raw

## Android
GitHub Actions `Android APK` สร้าง APK และอัปโหลดเป็น artifact `blue-ego-fc-apk` (Actions → run → Artifacts)

## package-lock.json
workflow `Generate package-lock` (รันเอง) จะ commit ไฟล์ลง branch ที่เลือก ถ้า branch ถูกป้องกัน ให้ดาวน์โหลดจาก artifact แล้ว commit เอง `Android APK` ต้องมีไฟล์นี้ก่อน
