# Ứng Dụng Đăng Nhập OneHousing - React Native

## 📋 Thông Tin Tác Giả

- **Họ và Tên:** Nguyễn Ngọc Vinh
- **Mã Sinh Viên:** 23810310427

---

## 📱 Giới Thiệu Dự Án

Đây là một ứng dụng di động được xây dựng bằng **React Native** và **Expo**, cung cấp giao diện đăng nhập với bàn phím số tùy chỉnh cho OneHousing Pro. Ứng dụng cho phép người dùng nhập số điện thoại để đăng nhập hoặc đăng ký tài khoản.

### 🎯 Tính Năng Chính

- ✅ Giao diện đăng nhập đẹp mắt và thân thiện với người dùng
- ✅ Bàn phím số tùy chỉnh hiển thị khi bấm vào ô nhập liệu
- ✅ Nhập số điện thoại với độ dài tối đa 10 ký tự
- ✅ Chức năng xóa số (nút ⌫)
- ✅ Nút xác nhận khi nhập đủ 10 chữ số

---

## 🛠️ Công Nghệ Sử Dụng

- **React Native** - Framework phát triển ứng dụng di động
- **Expo** - Công cụ phát triển React Native
- **React Navigation** - Quản lý điều hướng giữa các màn hình
- **React Native Safe Area Context** - Xử lý an toàn cho các thiết bị có notch

---

## 📦 Cài Đặt Và Chạy Ứng Dụng

### 1. Yêu Cầu Hệ Thống

- Node.js (phiên bản 14 hoặc cao hơn)
- npm hoặc yarn
- Expo CLI

### 2. Cài Đặt Expo CLI (Nếu chưa có)

```bash
npm install -g expo-cli
```

### 3. Clone hoặc Tải Dự Án

```bash
cd OneHousingLogin
```

### 4. Cài Đặt Các Thư Viện Phụ Thuộc

```bash
npm install
```

Hoặc:

```bash
yarn install
```

### 5. Chạy Ứng Dụng

```bash
expo start
```

Hoặc sử dụng npm:

```bash
npm start
```

### 6. Chạy Trên Thiết Bị/Emulator

Sau khi chạy lệnh `expo start`, bạn sẽ thấy một QR code và các tùy chọn:

- **Nhấn `w`** - Chạy trên trình duyệt (Web)
- **Nhấn `a`** - Chạy trên Android Emulator
- **Nhấn `i`** - Chạy trên iOS Simulator (chỉ macOS)
- **Scan QR code** - Chạy trên điện thoại thực (cần ứng dụng Expo Go)

---

## 📁 Cấu Trúc Thư Mục

```
OneHousingLogin/
├── src/
│   ├── screens/
│   │   └── loginScreen.js       # Màn hình đăng nhập chính
├── App.js                        # File chính của ứng dụng
├── app.json                      # Cấu hình Expo
├── package.json                  # Các thư viện phụ thuộc
├── babel.config.js              # Cấu hình Babel
└── README.md                     # File hướng dẫn này
```

---

## 🎨 Cấu Trúc Giao Diện

### Các Thành Phần Chính:

1. **Tiêu Đề** - "Đăng nhập"
2. **Label & Hint Text** - Hướng dẫn người dùng
3. **Ô Nhập Số Điện Thoại** - Hiển thị số được nhập
4. **Bàn Phím Số Tùy Chỉnh** - Hiển thị khi bấm vào ô nhập
   - Các nút số từ 0-9
   - Nút * và #
   - Nút xóa (⌫)
5. **Nút Xác Nhận** - Xác nhận khi đã nhập đủ 10 chữ số

---

## 💡 Hướng Dẫn Sử Dụng

1. **Mở ứng dụng** - Giao diện đăng nhập sẽ hiện lên
2. **Bấm vào ô nhập số** - Bàn phím số sẽ xuất hiện
3. **Nhập số điện thoại** - Sử dụng các nút trên bàn phím để nhập (tối đa 10 chữ số)
4. **Xóa số** - Bấm nút ⌫ để xóa ký tự cuối cùng
5. **Xác nhận** - Bấm nút ✓ (màu xanh) khi đã nhập đủ 10 chữ số
6. **Đóng bàn phím** - Bấm ngoài bàn phím để đóng nó

---

## 🔧 Khắc Phục Sự Cố

### Lỗi: "Unable to resolve module"

**Giải pháp:**
```bash
npm install
expo start -c
```

### Lỗi: Bàn phím không xuất hiện

**Giải pháp:**
- Đảm bảo `editable={true}` trong TextInput
- Clear cache: `expo start -c`

### Lỗi: Module không tìm thấy

**Giải pháp:**
- Kiểm tra đúng đường dẫn import
- Đảm bảo file tồn tại trong thư mục đúng

---

## 📝 Các Tệp Chính

### **loginScreen.js**

File này chứa logic chính của ứng dụng:

- Quản lý state: `phone` (số điện thoại được nhập) và `showKeypad` (hiển thị bàn phím)
- Xử lý sự kiện nhập số
- Xử lý sự kiện xóa số
- Xử lý sự kiện xác nhận

### **App.js**

File này là entry point của ứng dụng, chứa:

- Cấu hình Navigation Container
- Khai báo các màn hình (Screen)

---

## 🚀 Cải Thiện Trong Tương Lai

- 🔒 Thêm xác thực OTP (One-Time Password)
- 📧 Thêm đăng nhập bằng email
- 🌐 Kết nối API thực
- 🎨 Thêm animation khi nhập số
- 🌙 Chế độ tối (Dark Mode)
- 🔐 Bảo mật dữ liệu người dùng

---

## 📞 Liên Hệ & Hỗ Trợ

Nếu có bất kỳ câu hỏi hoặc vấn đề gì, vui lòng liên hệ:

- **Email:** vinh.nguyen23810310427@example.com
- **Mã Sinh Viên:** 23810310427

---

## 📄 Giấy Phép

Dự án này được phát triển cho mục đích học tập.

---

## 🙏 Cảm Ơn

Cảm ơn bạn đã sử dụng ứng dụng OneHousing Login. Chúc bạn có trải nghiệm tuyệt vời!

---

**Cập nhật lần cuối:** 15/01/2026