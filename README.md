# TaskFlow — Task Tracker

เว็บแอปจัดการงานส่วนตัว สร้างด้วย React, Next.js, TypeScript และ Tailwind CSS พร้อมนำไป deploy บน Vercel

## ความสามารถ

- เพิ่ม แก้ไข และลบงาน
- เปลี่ยนสถานะงาน: ต้องทำ → กำลังทำ → เสร็จแล้ว
- ค้นหาและกรองงานตามสถานะ
- ระบุวันส่งและระดับความสำคัญ
- แสดงสรุปและเปอร์เซ็นต์ความคืบหน้า
- บันทึกข้อมูลอัตโนมัติด้วย Local Storage
- รองรับมือถือ แท็บเล็ต และเดสก์ท็อป

## เริ่มใช้งาน

ต้องมี Node.js 22.13 ขึ้นไป

```bash
npm install
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000)

## Build สำหรับ Production

```bash
npm run build
npm start
```

## Deploy บน Vercel

1. อัปโหลดโปรเจกต์นี้ขึ้น GitHub
2. เปิด [Vercel](https://vercel.com/new) แล้วเลือก Import repository
3. Vercel จะตรวจพบ Next.js อัตโนมัติ
4. กด Deploy โดยไม่ต้องกำหนด Environment Variables

หรือใช้ Vercel CLI:

```bash
npm install -g vercel
vercel
```

ข้อมูลของแต่ละผู้ใช้จะเก็บอยู่ใน Local Storage ของเบราว์เซอร์ จึงไม่ต้องใช้ฐานข้อมูลหรือเซิร์ฟเวอร์เพิ่มเติม
