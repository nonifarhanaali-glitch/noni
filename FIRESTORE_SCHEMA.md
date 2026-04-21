# FIRESTORE DATABASE SCHEMA - Website Silsilah Keluarga

## 📊 Ikhtisar Struktur Database

Website Silsilah Keluarga menggunakan Firestore dengan 3 collection utama:
1. **users** - Data pengguna aplikasi
2. **keluarga** - Data anggota keluarga
3. **pernikahan** - Data hubungan pernikahan

---

## 1️⃣ COLLECTION: users

**Deskripsi:** Menyimpan data pengguna aplikasi yang sudah registrasi

**Path:** `users/{uid}`

### Field-Field:

| Field | Type | Description | Required | Example |
|-------|------|-------------|----------|---------|
| `uid` | String | User ID dari Firebase Auth | ✅ | "jR3kL9mPq2vX" |
| `email` | String | Email address | ✅ | "john@example.com" |
| `fullname` | String | Nama lengkap user | ✅ | "John Doe" |
| `role` | String | Role user (admin/user) | ✅ | "admin" |
| `no_wa` | String | Nomor WhatsApp | ❌ | "+6281234567890" |
| `foto_url` | String | URL foto profil | ❌ | "https://storage.../foto.jpg" |
| `keluarga_utama_id` | String | ID keluarga utama user | ❌ | "fam_001" |
| `createdAt` | Timestamp | Waktu akun dibuat | ✅ | 2024-04-21T10:30:00Z |
| `updatedAt` | Timestamp | Waktu akun terakhir diupdate | ✅ | 2024-04-21T10:30:00Z |
| `isActive` | Boolean | Status aktif user | ✅ | true |
| `lastLogin` | Timestamp | Waktu login terakhir | ❌ | 2024-04-21T15:45:30Z |

### Contoh Document:

```json
{
  "uid": "user123abc",
  "email": "john.doe@example.com",
  "fullname": "John Doe",
  "role": "admin",
  "no_wa": "+6281234567890",
  "foto_url": "https://firebaseapp.com/photos/user123abc.jpg",
  "keluarga_utama_id": "fam_001",
  "createdAt": Timestamp(2024, 4, 21, 10, 30, 0),
  "updatedAt": Timestamp(2024, 4, 21, 10, 30, 0),
  "isActive": true,
  "lastLogin": Timestamp(2024, 4, 21, 15, 45, 30)
}
```

---

## 2️⃣ COLLECTION: keluarga

**Deskripsi:** Menyimpan data anggota keluarga

**Path:** `keluarga/{keluarga_id}`

### Field-Field:

| Field | Type | Description | Required | Example |
|-------|------|-------------|----------|---------|
| `keluarga_id` | String | ID unik keluarga | ✅ | "kels_001" |
| `nama` | String | Nama anggota keluarga | ✅ | "Ahmad Wijaya" |
| `gelar` | String | Gelar/panggilan | ❌ | "Dr." |
| `nama_panggilan` | String | Nama panggilan | ❌ | "Ahmad" |
| `gender` | String | Jenis kelamin (M/F) | ✅ | "M" |
| `tanggal_lahir` | Date | Tanggal lahir | ❌ | 1965-05-15 |
| `tempat_lahir` | String | Tempat lahir | ❌ | "Jakarta" |
| `agama` | String | Agama | ❌ | "Islam" |
| `pekerjaan` | String | Pekerjaan | ❌ | "Pengusaha" |
| `no_wa` | String | Nomor WhatsApp | ❌ | "+6281234567890" |
| `email` | String | Email address | ❌ | "ahmad@example.com" |
| `alamat` | String | Alamat lengkap | ❌ | "Jl. Merdeka No. 123, Jakarta" |
| `kota` | String | Kota | ❌ | "Jakarta" |
| `provinsi` | String | Provinsi | ❌ | "DKI Jakarta" |
| `negara` | String | Negara | ❌ | "Indonesia" |
| `foto_url` | String | URL foto | ❌ | "https://storage.../photo.jpg" |
| `status_perkawinan` | String | Status: belum/menikah/cerai/janda/duda | ✅ | "menikah" |
| `ayah_id` | String | ID ayah kandung | ❌ | "kels_005" |
| `ibu_id` | String | ID ibu kandung | ❌ | "kels_006" |
| `pasangan_id` | String | ID pasangan (suami/istri) | ❌ | "kels_007" |
| `generasi_level` | Number | Level generasi (1=root, 2=anak, 3=cucu, dst) | ✅ | 2 |
| `status_keluarga` | String | Status: hidup/meninggal/tidak jelas | ✅ | "hidup" |
| `tanggal_meninggal` | Date | Tanggal meninggal | ❌ | 2020-03-15 |
| `tempat_meninggal` | String | Tempat meninggal | ❌ | "Jakarta" |
| `catatan` | String | Catatan tambahan | ❌ | "Pendiri keluarga besar" |
| `createdAt` | Timestamp | Waktu data dibuat | ✅ | 2024-04-21T10:30:00Z |
| `updatedAt` | Timestamp | Waktu data diupdate | ✅ | 2024-04-21T10:30:00Z |
| `createdBy` | String | UID user yang membuat | ✅ | "user123abc" |
| `updatedBy` | String | UID user yang update | ✅ | "user123abc" |

### Contoh Document:

```json
{
  "keluarga_id": "kels_001",
  "nama": "Ahmad Wijaya",
  "gelar": "Dr.",
  "nama_panggilan": "Ahmad",
  "gender": "M",
  "tanggal_lahir": Date(1965, 5, 15),
  "tempat_lahir": "Jakarta",
  "agama": "Islam",
  "pekerjaan": "Pengusaha",
  "no_wa": "+6281234567890",
  "email": "ahmad@example.com",
  "alamat": "Jl. Merdeka No. 123, Jakarta Pusat",
  "kota": "Jakarta",
  "provinsi": "DKI Jakarta",
  "negara": "Indonesia",
  "foto_url": "https://firebaseapp.com/photos/kels_001.jpg",
  "status_perkawinan": "menikah",
  "ayah_id": null,
  "ibu_id": null,
  "pasangan_id": "kels_002",
  "generasi_level": 1,
  "status_keluarga": "hidup",
  "tanggal_meninggal": null,
  "tempat_meninggal": null,
  "catatan": "Pendiri keluarga besar Wijaya",
  "createdAt": Timestamp(2024, 4, 21, 10, 30, 0),
  "updatedAt": Timestamp(2024, 4, 21, 10, 30, 0),
  "createdBy": "user123abc",
  "updatedBy": "user123abc"
}
```

### Index yang Direkomendasikan:
- `generasi_level` (untuk query anggota per generasi)
- `status_keluarga` (untuk filter hidup/meninggal)
- `ayah_id` (untuk mencari anak dari ayah tertentu)
- `ibu_id` (untuk mencari anak dari ibu tertentu)

---

## 3️⃣ COLLECTION: pernikahan

**Deskripsi:** Menyimpan data hubungan pernikahan/pasangan

**Path:** `pernikahan/{pernikahan_id}`

### Field-Field:

| Field | Type | Description | Required | Example |
|-------|------|-------------|----------|---------|
| `pernikahan_id` | String | ID unik pernikahan | ✅ | "per_001" |
| `suami_id` | String | ID keluarga suami | ✅ | "kels_001" |
| `istri_id` | String | ID keluarga istri | ✅ | "kels_002" |
| `suami_nama` | String | Nama suami (denormalized) | ✅ | "Ahmad Wijaya" |
| `istri_nama` | String | Nama istri (denormalized) | ✅ | "Siti Nurhaliza" |
| `tanggal_pernikahan` | Date | Tanggal pernikahan | ❌ | 1990-06-15 |
| `tempat_pernikahan` | String | Tempat pernikahan | ❌ | "Jakarta" |
| `jenis_pernikahan` | String | Jenis: Nikah/Kawin/Lainnya | ❌ | "Nikah" |
| `status_pernikahan` | String | Status: aktif/cerai/widowed | ✅ | "aktif" |
| `tanggal_perceraian` | Date | Tanggal perceraian | ❌ | null |
| `alasan_perceraian` | String | Alasan perceraian | ❌ | null |
| `catatan` | String | Catatan pernikahan | ❌ | "Pernikahan adat jawa" |
| `foto_url` | String | URL foto pernikahan | ❌ | "https://storage.../wedding.jpg" |
| `createdAt` | Timestamp | Waktu data dibuat | ✅ | 2024-04-21T10:30:00Z |
| `updatedAt` | Timestamp | Waktu data diupdate | ✅ | 2024-04-21T10:30:00Z |
| `createdBy` | String | UID user yang membuat | ✅ | "user123abc" |
| `updatedBy` | String | UID user yang update | ✅ | "user123abc" |

### Contoh Document:

```json
{
  "pernikahan_id": "per_001",
  "suami_id": "kels_001",
  "istri_id": "kels_002",
  "suami_nama": "Ahmad Wijaya",
  "istri_nama": "Siti Nurhaliza",
  "tanggal_pernikahan": Date(1990, 6, 15),
  "tempat_pernikahan": "Jakarta",
  "jenis_pernikahan": "Nikah",
  "status_pernikahan": "aktif",
  "tanggal_perceraian": null,
  "alasan_perceraian": null,
  "catatan": "Pernikahan adat jawa yang meriah",
  "foto_url": "https://firebaseapp.com/photos/per_001.jpg",
  "createdAt": Timestamp(2024, 4, 21, 10, 30, 0),
  "updatedAt": Timestamp(2024, 4, 21, 10, 30, 0),
  "createdBy": "user123abc",
  "updatedBy": "user123abc"
}
```

### Index yang Direkomendasikan:
- `suami_id` (untuk mencari pernikahan suami)
- `istri_id` (untuk mencari pernikahan istri)
- `status_pernikahan` (untuk filter aktif/cerai)

---

## 📋 RELASI ANTAR COLLECTION

### 1. users ↔ keluarga
- User dapat mengakses data keluarga berdasarkan `keluarga_utama_id`
- Satu user bisa mengelola multiple keluarga
- User harus memiliki permission untuk akses keluarga

### 2. keluarga ↔ keluarga (Self-Join)
```
keluarga
├── ayah_id → keluarga (parent)
├── ibu_id → keluarga (parent)
└── pasangan_id → keluarga (spouse)
```

### 3. keluarga ↔ pernikahan
```
pernikahan
├── suami_id → keluarga
└── istri_id → keluarga
```

### Diagram Relasi:
```
users
  ├── uid
  └── keluarga_utama_id ──→ keluarga
                             ├── ayah_id ──→ keluarga
                             ├── ibu_id ──→ keluarga
                             ├── pasangan_id ──→ keluarga
                             └── keluarga_id ──→ pernikahan (suami/istri)

pernikahan
├── suami_id ──→ keluarga
└── istri_id ──→ keluarga
```

---

## 🔐 SECURITY RULES FIRESTORE

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // USERS COLLECTION
    match /users/{userId} {
      allow read: if request.auth.uid == userId || 
                     resource.data.role == 'admin';
      allow create: if request.auth.uid == userId;
      allow update: if request.auth.uid == userId;
      allow delete: if false;
    }
    
    // KELUARGA COLLECTION
    match /keluarga/{keluargaId} {
      // Admin dan owner keluarga bisa read
      allow read: if request.auth != null;
      
      // Create: user terautentikasi
      allow create: if request.auth != null &&
                       request.resource.data.createdBy == request.auth.uid;
      
      // Update: creator atau admin
      allow update: if request.auth != null && (
                       resource.data.createdBy == request.auth.uid ||
                       get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin'
                     );
      
      // Delete: admin only
      allow delete: if request.auth != null &&
                       get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
    
    // PERNIKAHAN COLLECTION
    match /pernikahan/{pernikahanId} {
      // Admin dan user terautentikasi bisa read
      allow read: if request.auth != null;
      
      // Create: user terautentikasi
      allow create: if request.auth != null &&
                       request.resource.data.createdBy == request.auth.uid;
      
      // Update: creator atau admin
      allow update: if request.auth != null && (
                       resource.data.createdBy == request.auth.uid ||
                       get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin'
                     );
      
      // Delete: admin only
      allow delete: if request.auth != null &&
                       get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

---

## 🗂️ PENJELASAN STRUKTUR

### users Collection
- Menyimpan informasi user aplikasi
- Satu user = satu document dengan ID = Firebase Auth UID
- Field `keluarga_utama_id` menghubungkan ke keluarga yang "dimiliki" user

### keluarga Collection
- Menyimpan setiap anggota keluarga
- Setiap anggota keluarga = satu document
- `ayah_id` dan `ibu_id` membuat parent-child relationship
- `pasangan_id` menghubungkan ke spouse
- `generasi_level` menunjukkan tingkat generasi dalam pohon

### pernikahan Collection
- Menyimpan hubungan pernikahan
- Denormalisasi nama untuk performa query
- `status_pernikahan` untuk track hubungan aktif/cerai
- Dapat linked dengan document keluarga melalui `suami_id` dan `istri_id`

---

## 📈 CONTOH QUERY

### 1. Dapatkan semua anak dari suatu ayah
```javascript
db.collection('keluarga')
  .where('ayah_id', '==', 'kels_001')
  .get();
```

### 2. Dapatkan semua anggota generasi tertentu
```javascript
db.collection('keluarga')
  .where('generasi_level', '==', 2)
  .get();
```

### 3. Dapatkan pernikahan aktif
```javascript
db.collection('pernikahan')
  .where('status_pernikahan', '==', 'aktif')
  .get();
```

### 4. Dapatkan informasi lengkap anggota (dengan ayah & ibu)
```javascript
const keluargaDoc = await db.collection('keluarga').doc('kels_001').get();
const ayah = await db.collection('keluarga').doc(keluargaDoc.data().ayah_id).get();
const ibu = await db.collection('keluarga').doc(keluargaDoc.data().ibu_id).get();
```

### 5. Dapatkan informasi pasangan
```javascript
const keluargaDoc = await db.collection('keluarga').doc('kels_001').get();
const pasangan = await db.collection('keluarga').doc(keluargaDoc.data().pasangan_id).get();
```

---

## 💾 DATA TYPES & FORMATS

### Dates
- Gunakan `Firestore Timestamp` untuk tanggal & waktu
- Untuk tanggal saja (tanpa jam), gunakan `Firestore Date`
- Format JavaScript: `new Date()` atau `firebase.firestore.Timestamp`

### Gender
- "M" untuk Laki-laki
- "F" untuk Perempuan

### Status Perkawinan
- "belum" - Belum menikah
- "menikah" - Sudah menikah
- "cerai" - Sudah cerai
- "janda" - Janda (istri meninggal)
- "duda" - Duda (istri meninggal)

### Status Keluarga
- "hidup" - Masih hidup
- "meninggal" - Sudah meninggal
- "tidak jelas" - Status tidak jelas

### Status Pernikahan (pernikahan collection)
- "aktif" - Pernikahan masih berlaku
- "cerai" - Sudah bercerai
- "widowed" - Salah satu pasangan meninggal

### Generasi Level
- 1 = Nenek/Kakek (root)
- 2 = Orang tua
- 3 = Anak
- 4 = Cucu
- 5 = Cicit
- dst.

---

## 📝 MIGRATION TIPS

### Jika mengupdate struktur:
1. Buat koleksi baru dengan prefix (misal: `keluarga_v2`)
2. Migrate data lama ke struktur baru
3. Update aplikasi untuk gunakan koleksi baru
4. Delete koleksi lama setelah verifikasi

### Backup data:
- Export data secara berkala ke JSON
- Gunakan Cloud Firestore Import/Export di Firebase Console
- Simpan backup di Cloud Storage

---

## 🎯 BEST PRACTICES

1. **Denormalisasi dengan hati-hati**
   - Simpan nama di pernikahan untuk query cepat
   - Update field denormalized saat source berubah

2. **Indexing**
   - Firestore otomatis index single field
   - Set composite indexes untuk query complex

3. **Pagination**
   - Gunakan `limit()` untuk hasil besar
   - Implement cursor-based pagination

4. **Timestamp**
   - Selalu gunakan `serverTimestamp()` di server
   - Di client bisa gunakan `Timestamp.now()`

5. **Data Consistency**
   - Gunakan transactions untuk update related docs
   - Validate data di server-side

---

## 📊 ESTIMATED STORAGE

Per anggota keluarga (~1 KB):
- 1,000 anggota = ~1 MB
- 10,000 anggota = ~10 MB
- 100,000 anggota = ~100 MB

Firestore free tier: 1 GB penyimpanan
Cukup untuk keluarga besar sampai ~1 juta anggota!

---

**Version:** 1.0  
**Last Updated:** April 21, 2026  
**Status:** Production Ready
