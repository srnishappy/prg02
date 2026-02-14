วิธีรัน
1 รัน Backend
เข้าไปที่โฟลเดอร์ backend แล้วรันคำสั่ง
npx json-server --watch db.json --port 3000

เมื่อรันสำเร็จ จะได้ API ที่:
http://localhost:3000/orders

2 รัน Frontend

เปิดไฟล์:
frontend/index.html
ผ่าน Live Server หรือเปิดผ่านเบราว์เซอร์ http://127.0.0.1:5500/frontend/index.html

การทำงานของระบบ
1.กรอกข้อมูลลูกค้า
2.เพิ่มรายการสินค้า
3.ระบบคำนวณราคารวมอัตโนมัติ
3.กดปุ่ม Order ระบบจะส่งข้อมูลไปยัง Backend
4.Backend บันทึกข้อมูลลงไฟล์ db.json

🌐 ตัวอย่าง API
GET ข้อมูลทั้งหมด
GET /orders

POST เพิ่มคำสั่งซื้อ
POST /orders

PUT แก้ไขข้อมูล
PUT /orders/{id}

DELETE ลบข้อมูล
DELETE /orders/{id}

✨ คุณสมบัติของระบบ

เพิ่มสินค้า
ลบสินค้า
คำนวณราคาอัตโนมัติ
บันทึกข้อมูลผ่าน REST API
จัดเก็บข้อมูลในไฟล์ JSON
"# prg02" 
