# SETUP GUIDE - Website Silsilah Keluarga

## 📋 Ringkasan Fitur yang Telah Dibuat

Website ini sekarang memiliki sistem autentikasi dan manajemen user yang lengkap dengan Firebase:

### ✅ Halaman yang Tersedia:
1. **login.html** - Halaman login dengan email & password
2. **register.html** - Halaman registrasi dengan role selection
3. **forgot-password.html** - Halaman untuk reset password
4. **index.html** - Halaman beranda (sudah ada)
5. **dashboard.html** - Dashboard untuk admin (sudah ada)
6. **tree.html** - Pohon silsilah untuk user (sudah ada)

### 🔐 Fitur Keamanan:
- Firebase Authentication (Email/Password)
- Role-based access control (Admin & User)
- Password validation & confirmation
- Email verification untuk reset password
- Firestore database untuk menyimpan data user
- Session management & auto-redirect

---

## 🚀 LANGKAH SETUP FIREBASE (PENTING!)

### Konfigurasi Firebase diperlukan agar aplikasi berfungsi!

### STEP 1: Buat Firebase Project
1. Buka https://console.firebase.google.com/
2. Klik "**Create Project**"
3. Masukkan nama: `silsilah-keluarga`
4. Ikuti wizard setup hingga selesai

### STEP 2: Setup Authentication
1. Di Firebase Console, buka **Authentication** (sidebar kiri)
2. Klik tab **Sign-in method**
3. Klik **Email/Password**
4. Toggle **Enable** untuk Email/Password provider
5. Klik **Save**

### STEP 3: Setup Firestore Database
1. Di Firebase Console, buka **Cloud Firestore** (sidebar kiri)
2. Klik **Create Database**
3. Pilih mode: **Start in test mode** (untuk development)
4. Klik **Next**
5. Pilih lokasi: **asia-southeast2** (Indonesia)
6. Klik **Enable**

### STEP 4: Ambil Firebase Config
1. Buka **Project Settings** (⚙️ icon di atas sidebar)
2. Klik tab **Your apps**
3. Cari web app (icon **</>**)
4. Copy konfigurasi (jika belum ada, klik "Add app" terlebih dahulu)

Konfigurasi akan terlihat seperti ini:
```javascript
{
  apiKey: "AIza...",
  authDomain: "silsilah-keluarga-xxxxx.firebaseapp.com",
  projectId: "silsilah-keluarga-xxxxx",
  storageBucket: "silsilah-keluarga-xxxxx.appspot.com",
  messagingSenderId: "123456789xxx",
  appId: "1:123456789xxx:web:xxxxx"
}
```

### STEP 5: Update File Konfigurasi (SANGAT PENTING!)
1. Buka file: `js/firebase-config.js`
2. Ganti bagian berikut dengan config Anda:

```javascript
// Konfigurasi Firebase
// Ganti dengan konfigurasi Firebase Anda dari Firebase Console
const firebaseConfig = {
  apiKey: 'YOUR_API_KEY',  // ← Ganti dengan API Key Anda
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',  // ← Ganti
  projectId: 'YOUR_PROJECT_ID',  // ← Ganti
  storageBucket: 'YOUR_PROJECT_ID.appspot.com',  // ← Ganti
  messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',  // ← Ganti
  appId: 'YOUR_APP_ID'  // ← Ganti
};
```

Contoh yang sudah diupdate:
```javascript
const firebaseConfig = {
  apiKey: 'AIzaSyD4h5zK2j3k...',
  authDomain: 'silsilah-keluarga-12345.firebaseapp.com',
  projectId: 'silsilah-keluarga-12345',
  storageBucket: 'silsilah-keluarga-12345.appspot.com',
  messagingSenderId: '123456789012',
  appId: '1:123456789012:web:abc123def456'
};
```

---

## 📁 Struktur File

```
Keluargaku/
├── index.html                      # Halaman beranda
├── login.html                      # Halaman login
├── register.html                   # Halaman registrasi
├── forgot-password.html            # Halaman lupa password
├── dashboard.html                  # Dashboard admin
├── tree.html                       # Pohon silsilah
├── SETUP_GUIDE.md                 # File ini
├── css/
│   └── styles.css                  # CSS untuk semua halaman
├── js/
│   ├── firebase-config.js          # ⭐ CONFIG FILE (PERLU DI-UPDATE!)
│   └── script.js                   # JavaScript untuk authentication
└── Ikin/                           # Folder lain
```

---

## 🎯 Fungsi-Fungsi JavaScript yang Tersedia

### 1. loginUser(email, password)
```javascript
// Digunakan untuk login
loginUser('user@example.com', 'password123');
```
**Fitur:**
- Validasi email & password
- Error messages yang user-friendly
- Auto-redirect ke Dashboard (admin) atau Tree (user)
- Cek role dari Firestore

### 2. registerUser(fullname, email, password, role)
```javascript
// Digunakan untuk registrasi akun baru
registerUser('John Doe', 'john@example.com', 'password123', 'user');
```
**Fitur:**
- Membuat akun di Firebase Auth
- Menyimpan data ke Firestore
- Validasi password
- Support role: 'admin' atau 'user'

### 3. resetPassword(email)
```javascript
// Mengirim email reset password
resetPassword('user@example.com');
```
**Fitur:**
- Mengirim link reset password via email
- Validasi email existence
- User bisa set password baru

### 4. getUserRole(uid)
```javascript
// Mengambil role user dari database
const role = await getUserRole('user-id-xxxxx');
```
**Return:** 'admin' atau 'user'

### 5. logoutUser()
```javascript
// Logout user
logoutUser();
```
**Fitur:**
- Sign out dari Firebase
- Clear session
- Redirect ke home

---

## 🔍 Testing Aplikasi

### Test Registrasi:
1. Buka `register.html`
2. Masukkan:
   - Nama: John Doe
   - Email: john@example.com
   - Password: Test123456
   - Konfirmasi: Test123456
   - Role: User
   - Check "Saya setuju..."
3. Klik "Daftar"
4. Tunggu redirect ke login

### Test Login:
1. Buka `login.html`
2. Masukkan email & password yang baru didaftar
3. Klik "Login"
4. Tunggu redirect (ke tree.html untuk user, dashboard.html untuk admin)

### Test Lupa Password:
1. Buka `forgot-password.html`
2. Masukkan email yang sudah terdaftar
3. Klik "Kirim Link Reset Password"
4. Cek email untuk link reset

---

## 📝 Firestore Database Structure

Setelah user registrasi, data akan disimpan di:

```
users/
  ├── {userId}/
  │   ├── fullname: "John Doe"
  │   ├── email: "john@example.com"
  │   ├── role: "user" | "admin"
  │   ├── createdAt: timestamp
  │   └── isActive: true
```

---

## 🛡️ Security Rules (untuk production)

**Update Firestore Rules:**
1. Buka Firebase Console > Firestore > Rules
2. Ganti dengan rules ini:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{uid} {
      allow read: if request.auth.uid == uid;
      allow create: if request.auth != null;
      allow update: if request.auth.uid == uid;
      allow delete: if false;
    }
  }
}
```

---

## 🚨 Error Messages & Penanganan

Aplikasi menangani error berikut dengan pesan yang user-friendly:

| Error Code | Pesan |
|-----------|-------|
| `auth/user-not-found` | Email tidak ditemukan dalam sistem |
| `auth/wrong-password` | Password yang Anda masukkan salah |
| `auth/email-already-in-use` | Email ini sudah terdaftar |
| `auth/weak-password` | Password terlalu lemah |
| `auth/invalid-email` | Format email tidak valid |

---

## 💾 CSS Styling

File `css/styles.css` menyediakan styling untuk:
- Form authentication (login, register, forgot password)
- Responsive design (mobile, tablet, desktop)
- Message boxes (success, error, info)
- Buttons dan inputs dengan hover effects
- Gradient background

---

## 🔄 Auto-Redirect Logic

Aplikasi memiliki logika auto-redirect:

```
User sudah login?
  ├── YA → Cek role
  │         ├── admin → ke dashboard.html
  │         └── user → ke tree.html
  └── TIDAK → Jika di login/register page → stay
              Jika di halaman lain → biarkan (opsional)
```

---

## 📱 Browser Support

Aplikasi mendukung:
- ✅ Chrome (versi terbaru)
- ✅ Firefox (versi terbaru)
- ✅ Safari (versi terbaru)
- ✅ Edge (versi terbaru)
- ✅ Mobile browsers

---

## ⚠️ Important Notes

1. **Firebase Config**: Jangan lupa update `firebase-config.js` dengan config Anda!
2. **Test Mode**: Firestore sudah di test mode, ubah ke production sebelum deploy
3. **Security Rules**: Update security rules sebelum production
4. **Email Verification**: Optional, bisa diaktifkan di Firebase Console
5. **API Restrictions**: Restrict API key di Firebase Console untuk keamanan

---

## 🐛 Troubleshooting

### Problem: "Firebase is not defined"
**Solusi:** Pastikan Firebase SDK ter-load di HTML (check console F12)

### Problem: "auth is not defined"
**Solusi:** Periksa firebase-config.js sudah di-include di HTML

### Problem: Form tidak submit
**Solusi:** 
- Cek console untuk errors (F12)
- Pastikan Firebase config sudah benar
- Cek network tab apakah API call berhasil

### Problem: Tidak ada redirect setelah login
**Solusi:**
- Cek Firestore apakah collection `users` sudah ada
- Pastikan user data tersimpan dengan role
- Cek browser console untuk errors

### Problem: Email reset password tidak diterima
**Solusi:**
- Cek spam folder
- Cek email config di Firebase
- Gunakan email yang valid saat registrasi

---

## 📚 Resource Links

- [Firebase Console](https://console.firebase.google.com/)
- [Firebase Auth Docs](https://firebase.google.com/docs/auth)
- [Firestore Docs](https://firebase.google.com/docs/firestore)
- [Firebase Web Setup](https://firebase.google.com/docs/web/setup)

---

## ✅ Checklist Setup

- [ ] Buat Firebase Project
- [ ] Aktifkan Firebase Authentication
- [ ] Buat Firestore Database
- [ ] Copy Firebase Config
- [ ] Update `firebase-config.js` dengan config Anda
- [ ] Test registrasi
- [ ] Test login
- [ ] Test logout
- [ ] Test lupa password
- [ ] Test role-based redirect

---

**Created:** April 21, 2026  
**Version:** 1.0  
**Status:** Production Ready (setelah Firebase setup)
