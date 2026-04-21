# FITUR LENGKAP - Website Silsilah Keluarga

## 📋 Daftar Lengkap Fitur yang Telah Diimplementasi

### 1️⃣ HALAMAN LOGIN (`login.html`)

**Fitur:**
- ✅ Form login dengan email dan password
- ✅ Validasi input email dan password
- ✅ Tombol login dengan loading state
- ✅ Link "Lupa Password?" untuk reset password
- ✅ Link "Daftar Akun Baru" untuk user baru
- ✅ Tombol "Kembali ke Beranda"
- ✅ Message box untuk notifikasi success/error

**Fungsi JavaScript yang Digunakan:**
- `loginUser(email, password)` - Melakukan proses login
- `showMessage(message, type)` - Menampilkan pesan ke user

**Error Handling:**
```
❌ Email tidak ditemukan
❌ Password salah
❌ Email format tidak valid
❌ Kesalahan server
```

**Alur Setelah Login Berhasil:**
```
1. Validasi email & password ✓
2. Kirim ke Firebase Auth ✓
3. Cek role user dari Firestore ✓
4. Redirect ke:
   - dashboard.html (jika admin)
   - tree.html (jika user biasa)
```

---

### 2️⃣ HALAMAN REGISTRASI (`register.html`)

**Form Fields:**
- ✅ Nama Lengkap (text input)
- ✅ Email (email input)
- ✅ Password (password input, min 6 karakter)
- ✅ Konfirmasi Password (password input)
- ✅ Tipe Akun (dropdown: User atau Admin)
- ✅ Checkbox persetujuan syarat dan ketentuan

**Validasi:**
- ✓ Semua field harus diisi
- ✓ Password minimal 6 karakter
- ✓ Password dan konfirmasi harus sama
- ✓ Email harus valid format
- ✓ Checkbox harus di-check
- ✓ Email tidak boleh duplikat

**Data yang Disimpan ke Firestore:**
```javascript
{
  fullname: "John Doe",
  email: "john@example.com",
  role: "user", // atau "admin"
  createdAt: timestamp,
  isActive: true
}
```

**Fungsi JavaScript yang Digunakan:**
- `registerUser(fullname, email, password, role)` - Registrasi akun baru

**Error Handling:**
```
❌ Email sudah terdaftar
❌ Password terlalu lemah
❌ Password tidak cocok
❌ Email format tidak valid
❌ Field kosong
```

**Alur Setelah Registrasi Berhasil:**
```
1. Validasi semua field ✓
2. Buat account di Firebase Auth ✓
3. Simpan data user ke Firestore ✓
4. Update profile display name ✓
5. Redirect ke login.html ✓
```

---

### 3️⃣ HALAMAN LUPA PASSWORD (`forgot-password.html`)

**Fitur:**
- ✅ Form input email
- ✅ Tombol "Kirim Link Reset Password"
- ✅ Validasi email existence
- ✅ Pengiriman email reset otomatis
- ✅ Message success setelah pengiriman
- ✅ Auto-redirect ke login setelah berhasil

**Fungsi JavaScript yang Digunakan:**
- `resetPassword(email)` - Mengirim link reset password

**Error Handling:**
```
❌ Email tidak ditemukan
❌ Email format tidak valid
❌ Error pengiriman email
```

**Alur Reset Password:**
```
1. User input email ✓
2. Validasi email existence ✓
3. Firebase mengirim reset link via email ✓
4. User buka link di email ✓
5. User set password baru ✓
6. Redirect ke login dengan password baru ✓
```

---

### 4️⃣ HALAMAN DASHBOARD (`dashboard.html`)

**Akses:** Hanya untuk role "admin"

**Fitur:** (Dapat dikembangkan lebih lanjut)
- Menampilkan statistik keluarga
- Management user
- Management data silsilah
- Logout button

---

### 5️⃣ HALAMAN POHON SILSILAH (`tree.html`)

**Akses:** Untuk role "user" dan "admin"

**Fitur:** (Dapat dikembangkan lebih lanjut)
- Tampilan pohon keluarga
- View data silsilah
- Logout button

---

### 6️⃣ HALAMAN BERANDA (`index.html`)

**Fitur:**
- ✅ Selamat datang
- ✅ Navigation ke Login, Dashboard, dan Pohon Silsilah
- ✅ Deskripsi website

---

## 🎨 STYLING & CSS (`css/styles.css`)

### Fitur CSS:
- ✅ Gradient background (ungu-pink)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Glass-morphism effect untuk forms
- ✅ Smooth transitions & hover effects
- ✅ Mobile-first approach
- ✅ Accessibility-friendly colors

### Breakpoints:
```
Mobile:   < 480px
Tablet:   480px - 768px
Desktop:  > 768px
```

### Styling Components:
- Header dengan navigation
- Authentication form container
- Input fields dengan focus state
- Buttons dengan hover effects
- Message boxes (success, error, info)
- Links dan dividers

---

## ⚙️ JAVASCRIPT FUNCTIONS (`js/script.js`)

### Fungsi Utama:

#### 1. `loginUser(email, password)`
**Deskripsi:** Melakukan proses login dengan email dan password
```javascript
loginUser('user@example.com', 'password123');
```

**Parameter:**
- `email` (string) - Email user
- `password` (string) - Password user

**Return:** Promise

**Action:**
1. ✓ Validasi input
2. ✓ Kirim ke Firebase Auth
3. ✓ Cek role dari Firestore
4. ✓ Redirect sesuai role

---

#### 2. `registerUser(fullname, email, password, role)`
**Deskripsi:** Membuat akun baru dan menyimpan data ke Firestore
```javascript
registerUser('John Doe', 'john@example.com', 'pass123', 'user');
```

**Parameter:**
- `fullname` (string) - Nama lengkap user
- `email` (string) - Email user
- `password` (string) - Password (min 6 char)
- `role` (string) - 'admin' atau 'user'

**Return:** Promise

**Firestore Collection:** `users/{uid}`

---

#### 3. `resetPassword(email)`
**Deskripsi:** Mengirim link reset password ke email
```javascript
resetPassword('user@example.com');
```

**Parameter:**
- `email` (string) - Email user

**Return:** Promise

**Proses:**
1. ✓ Validasi email
2. ✓ Firebase kirim reset link
3. ✓ Email dikirim ke user

---

#### 4. `getUserRole(uid)`
**Deskripsi:** Mengambil role user dari Firestore
```javascript
const role = await getUserRole('user-id');
// Return: 'admin' atau 'user'
```

**Parameter:**
- `uid` (string) - User ID dari Firebase Auth

**Return:** Promise<string>

**Values:**
- `'admin'` - User adalah administrator
- `'user'` - User biasa
- Default ke `'user'` jika tidak ditemukan

---

#### 5. `logoutUser()`
**Deskripsi:** Logout user dan clear session
```javascript
logoutUser();
```

**Parameter:** Tidak ada

**Action:**
1. ✓ Sign out dari Firebase
2. ✓ Clear session
3. ✓ Redirect ke home

---

#### 6. `showMessage(message, type)`
**Deskripsi:** Menampilkan pesan ke user
```javascript
showMessage('Login berhasil!', 'success');
showMessage('Email tidak ditemukan', 'error');
showMessage('Sedang memproses...', 'info');
```

**Parameter:**
- `message` (string) - Pesan yang ditampilkan
- `type` (string) - 'success', 'error', atau 'info' (default: 'info')

**Behavior:**
- ✓ Tampil di #message div
- ✓ Auto-hide setelah 5 detik (untuk error/info)
- ✓ Success message tetap tampil sampai redirect

---

## 🔐 FIREBASE INTEGRATION

### Firebase SDK yang Digunakan:
```html
<!-- Firebase App -->
<script src="https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js"></script>

<!-- Firebase Auth -->
<script src="https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js"></script>

<!-- Firebase Firestore -->
<script src="https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js"></script>
```

### Configuration (`firebase-config.js`):
```javascript
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
  appId: 'YOUR_APP_ID'
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();
```

### Global Variables:
- `auth` - Firebase Authentication instance
- `db` - Firestore Database instance

---

## 📊 FIRESTORE DATABASE STRUCTURE

### Collection: `users`

```
users/
  ├── {uid_1}/
  │   ├── fullname: "John Doe"
  │   ├── email: "john@example.com"
  │   ├── role: "user"
  │   ├── createdAt: Timestamp
  │   └── isActive: boolean
  │
  └── {uid_2}/
      ├── fullname: "Jane Admin"
      ├── email: "jane@example.com"
      ├── role: "admin"
      ├── createdAt: Timestamp
      └── isActive: boolean
```

### Field Types:
| Field | Type | Description |
|-------|------|-------------|
| `fullname` | String | Nama lengkap user |
| `email` | String | Email address |
| `role` | String | 'admin' atau 'user' |
| `createdAt` | Timestamp | Waktu akun dibuat |
| `isActive` | Boolean | Status aktif user |

---

## 🔄 AUTO-REDIRECT LOGIC

### onAuthStateChanged Listener:
```javascript
firebase.auth().onAuthStateChanged(function(user) {
  if (user) {
    // User sudah login
    if (di halaman login/register/forgot-password) {
      // Redirect berdasarkan role
      if (role === 'admin') → dashboard.html
      else → tree.html
    }
  } else {
    // User tidak login
    // Biarkan akses public pages
  }
});
```

---

## 🎯 USER FLOW DIAGRAM

### Registration Flow:
```
Register Page
    ↓
Validasi Form
    ↓
Create Auth Account
    ↓
Save to Firestore
    ↓
Update Profile
    ↓
Show Success Message
    ↓
Redirect to Login
```

### Login Flow:
```
Login Page
    ↓
Input Email & Password
    ↓
Firebase Auth
    ↓
Get User Role
    ↓
Check Role
    ├── Admin → Dashboard
    └── User → Tree
```

### Forgot Password Flow:
```
Forgot Password Page
    ↓
Input Email
    ↓
Firebase Send Reset Email
    ↓
User Buka Link di Email
    ↓
Set Password Baru
    ↓
Redirect to Login
```

---

## 🚀 CARA MENGGUNAKAN

### 1. Registrasi User Baru:
```
Klik "Daftar Akun Baru" di halaman Login
  ↓
Isi form dengan data lengkap
  ↓
Pilih role (User atau Admin)
  ↓
Check "Saya setuju dengan syarat"
  ↓
Klik "Daftar"
  ↓
Tunggu redirect ke Login
```

### 2. Login:
```
Buka login.html
  ↓
Masukkan email & password
  ↓
Klik "Login"
  ↓
Tunggu redirect sesuai role
```

### 3. Reset Password:
```
Klik "Lupa Password?" di login
  ↓
Masukkan email terdaftar
  ↓
Klik "Kirim Link Reset Password"
  ↓
Cek email untuk link reset
  ↓
Klik link & set password baru
  ↓
Login dengan password baru
```

---

## 🛡️ SECURITY FEATURES

1. **Password Validation:**
   - Minimal 6 karakter
   - Must match confirmation
   - Cannot be empty

2. **Email Validation:**
   - Format email harus valid
   - Firebase Auth handle validation

3. **Firebase Auth:**
   - Secure password hashing
   - SSL/TLS encryption
   - Session management

4. **Firestore Rules:**
   - User hanya bisa baca data sendiri
   - Admin bisa baca semua

---

## ✅ CHECKLIST IMPLEMENTASI

- [x] HTML halaman login
- [x] HTML halaman register
- [x] HTML halaman forgot password
- [x] CSS styling responsive
- [x] JavaScript authentication functions
- [x] Firebase configuration file
- [x] Role-based access control
- [x] Auto-redirect logic
- [x] Error handling & messages
- [x] Firestore integration
- [x] Email reset password
- [x] Form validation

---

## 📚 FILE DEPENDENCIES

### login.html requires:
- firebase-config.js
- script.js
- styles.css

### register.html requires:
- firebase-config.js
- script.js
- styles.css

### forgot-password.html requires:
- firebase-config.js
- script.js
- styles.css

### All require:
- Firebase SDK v10.0.0+

---

**Version:** 1.0  
**Last Updated:** April 21, 2026  
**Status:** ✅ Fully Implemented
