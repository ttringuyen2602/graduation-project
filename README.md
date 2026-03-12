# HƯỚNG DẪN CHẠY:
- Cài IntelliJ IDEA.
- Cài NodeJS LTS version.

## Với 2 packages ui (-ui suffix)
- Đứng từ thư mục package thư mục đó chạy lệnh
```bash
npm i
npm start
```
- Ở phía dưới có log ra chương trình ở URL nào. Chỉ cần vào đúng URL đó sẽ thấy giao diện hiện lên.

## Với package soju-service
 - Vào IntelliJ: File > Project Structure
 - Tải (nếu chưa có) và chọn SDK Java 21
 - Chạy hàm main

 ## Với package soju-admin-service
 - Vào IntelliJ: File > Project Structure
 - Tải (nếu chưa có) và chọn SDK Java 25
 - Chạy hàm main

## Về database
- Connection của 2 packages Spring Boot được config để connect vào host của máy chủ lưu trữ dữ liệu (self host).