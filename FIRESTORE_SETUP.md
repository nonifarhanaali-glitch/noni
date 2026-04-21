# PANDUAN SETUP FIRESTORE DATABASE

## 📋 Daftar Isi
1. [Setup Awal Firestore](#setup-awal-firestore)
2. [Setup Security Rules](#setup-security-rules)
3. [Membuat Collections](#membuat-collections)
4. [Setup Indexes](#setup-indexes)
5. [Testing Database](#testing-database)
6. [Implementasi di Aplikasi](#implementasi-di-aplikasi)

---

## 🚀 SETUP AWAL FIRESTORE

### Step 1: Buat Firestore Database
1. Buka [Firebase Console](https://console.firebase.google.com/)
2. Pilih project Anda (silsilah-keluarga)
3. Klik **Cloud Firestore** di sidebar kiri
4. Klik **Create Database**
5. Pilih mode: **Start in test mode** (untuk development)
6. Klik **Next**
7. Pilih lokasi: **asia-southeast2** (untuk Indonesia)
8. Klik **Enable**

Database siap digunakan! 🎉

---

## 🔐 SETUP SECURITY RULES

### Step 1: Update Security Rules
1. Di Firebase Console, buka **Cloud Firestore**
2. Klik tab **Rules** (bukan Indexes)
3. Hapus isi yang sudah ada
4. Copy-paste semua konten dari file `FIRESTORE_RULES.txt`
5. Klik **Publish**

### Rules Explanation:

**users Collection:**
```
READ:   User bisa baca data sendiri, atau admin bisa baca semua
CREATE: User bisa create account mereka sendiri
UPDATE: User bisa update data sendiri, admin bisa update siapa saja
DELETE: Dilarang (data user tidak boleh dihapus)
```

**keluarga Collection:**
```
READ:   Semua user terautentikasi bisa baca
CREATE: User terautentikasi bisa create
UPDATE: Creator atau admin bisa update
DELETE: Hanya admin yang bisa delete
```

**pernikahan Collection:**
```
READ:   Semua user terautentikasi bisa baca
CREATE: User terautentikasi bisa create
UPDATE: Creator atau admin bisa update
DELETE: Hanya admin yang bisa delete
```

---

## 📁 MEMBUAT COLLECTIONS

Firestore akan otomatis membuat collection saat Anda insert data pertama kali. Namun, Anda bisa membuat structure manual:

### Option 1: Via Firebase Console

1. Di Firestore, klik **Start Collection**
2. Masukkan nama collection: `users`
3. Klik **Next**
4. Tambah field manual atau skip

### Option 2: Via Code

Saat Anda menjalankan code:
```javascript
db.collection('keluarga').add({...})
```

Firestore otomatis membuat collection jika belum ada.

---

## 🔍 SETUP INDEXES

Firestore akan otomatis membuat single-field indexes. Untuk query complex, Anda perlu setup composite indexes.

### Setup Composite Index:

1. Di Firebase Console > Firestore > Indexes tab
2. Klik **Create Index**
3. Untuk query: Cari anak dari ayah tertentu
   - Collection: `keluarga`
   - Fields: 
     - `ayah_id` (Ascending)
     - `createdAt` (Descending)
4. Klik **Create Index**

Tunggu sampai index selesai (biasanya 5-10 menit).

### Index yang Direkomendasikan:

1. **Keluarga by Ayah:**
   - Fields: `ayah_id` (Asc), `nama` (Asc)

2. **Keluarga by Ibu:**
   - Fields: `ibu_id` (Asc), `nama` (Asc)

3. **Keluarga by Generasi:**
   - Fields: `generasi_level` (Asc), `nama` (Asc)

4. **Keluarga by Status:**
   - Fields: `status_keluarga` (Asc), `nama` (Asc)

5. **Pernikahan by Suami:**
   - Fields: `suami_id` (Asc), `tanggal_pernikahan` (Desc)

6. **Pernikahan by Istri:**
   - Fields: `istri_id` (Asc), `tanggal_pernikahan` (Desc)

---

## 🧪 TESTING DATABASE

### Test 1: Tambah Anggota Keluarga

Buka Console di browser (F12 > Console tab), masukkan:

```javascript
// Setup Firebase (pastikan sudah init)
// Tambah anggota keluarga pertama (root/founder)
const result = await db.collection('keluarga').add({
  nama: 'Bapak Wijaya',
  gelar: 'H.',
  gender: 'M',
  tanggal_lahir: new Date(1940, 0, 15),
  tempat_lahir: 'Yogyakarta',
  agama: 'Islam',
  pekerjaan: 'Pengusaha',
  no_wa: '+6281234567890',
  email: 'bapak@example.com',
  alamat: 'Jl. Merapi No. 10, Yogyakarta',
  kota: 'Yogyakarta',
  provinsi: 'DI Yogyakarta',
  negara: 'Indonesia',
  foto_url: null,
  status_perkawinan: 'menikah',
  ayah_id: null,
  ibu_id: null,
  pasangan_id: null,
  generasi_level: 1,
  status_keluarga: 'meninggal',
  tanggal_meninggal: new Date(2015, 5, 20),
  tempat_meninggal: 'Jakarta',
  catatan: 'Founder keluarga besar Wijaya',
  createdAt: firebase.firestore.FieldValue.serverTimestamp(),
  updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
  createdBy: auth.currentUser.uid,
  updatedBy: auth.currentUser.uid
});

console.log('ID dokumen:', result.id);
```

### Test 2: Query Anggota Keluarga

```javascript
// Query semua anggota yang hidup
const snapshot = await db.collection('keluarga')
  .where('status_keluarga', '==', 'hidup')
  .get();

console.log(`Total anggota hidup: ${snapshot.size}`);
snapshot.forEach(doc => {
  console.log(`${doc.data().nama} - Gen ${doc.data().generasi_level}`);
});
```

### Test 3: Test Helper Functions

Pastikan Anda sudah include `firestore-helper.js` di HTML:

```html
<script src="js/firestore-helper.js"></script>
```

Kemudian di Console:

```javascript
// Test tambah anggota
const id = await tambahAnggotaKeluarga({
  nama: 'Ahmad Wijaya',
  gender: 'M',
  generasi_level: 2,
  status_keluarga: 'hidup',
  ayah_id: 'kels_001',
  // field lainnya...
});

console.log('ID baru:', id);

// Test ambil anggota
const anggota = await getAnggotaKeluarga(id);
console.log('Data:', anggota);

// Test ambil anak dari ayah
const anak = await getAnakDariAyah('kels_001');
console.log('Jumlah anak:', anak.length);
```

---

## 🛠️ IMPLEMENTASI DI APLIKASI

### Step 1: Include Firebase SDK & Helper

Di file HTML (login.html, register.html, dll):

```html
<!-- Firebase SDK -->
<script src="https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js"></script>
<script src="https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js"></script>

<!-- Config & Helper -->
<script src="js/firebase-config.js"></script>
<script src="js/script.js"></script>
<script src="js/firestore-helper.js"></script>
```

### Step 2: Gunakan Helper Functions

Contoh untuk membuat halaman tambah anggota keluarga:

```html
<!DOCTYPE html>
<html>
<head>
    <title>Tambah Anggota Keluarga</title>
</head>
<body>
    <form id="formTambahKeluarga">
        <input type="text" id="nama" placeholder="Nama" required>
        <select id="gender">
            <option value="M">Laki-laki</option>
            <option value="F">Perempuan</option>
        </select>
        <input type="number" id="generasiLevel" placeholder="Generasi Level" required>
        <button type="submit">Tambah</button>
    </form>

    <script src="https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js"></script>
    <script src="https://www.gstatic.com/firebasejs/10.0.0/firebase-firestore.js"></script>
    <script src="js/firebase-config.js"></script>
    <script src="js/firestore-helper.js"></script>

    <script>
        document.getElementById('formTambahKeluarga').addEventListener('submit', async (e) => {
            e.preventDefault();
            
            try {
                const id = await tambahAnggotaKeluarga({
                    nama: document.getElementById('nama').value,
                    gender: document.getElementById('gender').value,
                    generasi_level: parseInt(document.getElementById('generasiLevel').value),
                    status_keluarga: 'hidup',
                    status_perkawinan: 'belum'
                });
                
                alert('Anggota keluarga berhasil ditambah! ID: ' + id);
            } catch (error) {
                alert('Error: ' + error.message);
            }
        });
    </script>
</body>
</html>
```

### Step 3: Validasi Sebelum Submit

Buat helper untuk validasi:

```javascript
function validateKeluargaData(data) {
    const errors = [];
    
    if (!data.nama || data.nama.trim() === '') {
        errors.push('Nama harus diisi');
    }
    
    if (!data.gender || !['M', 'F'].includes(data.gender)) {
        errors.push('Gender harus M atau F');
    }
    
    if (!data.generasi_level || data.generasi_level < 1) {
        errors.push('Generasi level harus > 0');
    }
    
    if (!['belum', 'menikah', 'cerai', 'janda', 'duda'].includes(data.status_perkawinan)) {
        errors.push('Status perkawinan tidak valid');
    }
    
    if (!['hidup', 'meninggal', 'tidak jelas'].includes(data.status_keluarga)) {
        errors.push('Status keluarga tidak valid');
    }
    
    // Validasi relasi
    if (data.ayah_id && data.ibu_id === data.ayah_id) {
        errors.push('Ayah dan ibu tidak boleh sama');
    }
    
    return {
        valid: errors.length === 0,
        errors: errors
    };
}
```

---

## 📊 EXAMPLE DATA STRUCTURE

### Hierarchy Contoh:

```
Bapak Wijaya (kels_001) - Gen 1
├── Ahmad Wijaya (kels_002) - Gen 2
│   ├── Ismail Wijaya (kels_003) - Gen 3
│   │   └── Muhammad Wijaya (kels_004) - Gen 4
│   └── Sarah Wijaya (kels_005) - Gen 3
├── Fatima Wijaya (kels_006) - Gen 2
└── Hasan Wijaya (kels_007) - Gen 2
```

---

## 🔄 BATCH OPERATIONS

### Import Multiple Data

```javascript
const keluargaList = [
  {
    nama: 'Ahmad',
    gender: 'M',
    generasi_level: 2,
    status_keluarga: 'hidup',
    status_perkawinan: 'menikah'
  },
  {
    nama: 'Fatima',
    gender: 'F',
    generasi_level: 2,
    status_keluarga: 'hidup',
    status_perkawinan: 'menikah'
  }
];

const ids = await importDataKeluarga(keluargaList);
console.log('IDs:', ids);
```

### Export Data

```javascript
const data = await exportDataKeluarga();
console.log(JSON.stringify(data, null, 2));

// Download as JSON file
const element = document.createElement('a');
element.setAttribute('href', 'data:text/plain;charset=utf-8,' + 
  encodeURIComponent(JSON.stringify(data, null, 2)));
element.setAttribute('download', 'keluarga-export.json');
element.style.display = 'none';
document.body.appendChild(element);
element.click();
document.body.removeChild(element);
```

---

## ⚠️ COMMON ISSUES & SOLUTIONS

### Issue 1: "Permission denied" saat query
**Solusi:** Update security rules dan pastikan user terautentikasi

### Issue 2: "Field ayah_id is not indexed"
**Solusi:** Setup composite index untuk ayah_id

### Issue 3: Document tidak ditemukan
**Solusi:** Pastikan ID benar dan document benar-benar ada

### Issue 4: Data tidak ter-update
**Solusi:** Gunakan `updateAnggotaKeluarga()` bukan `.set()`

### Issue 5: createdBy undefined
**Solusi:** Pastikan `auth.currentUser` tidak null sebelum call function

---

## 📈 PERFORMANCE TIPS

1. **Pagination**
   ```javascript
   const snapshot = await db.collection('keluarga')
     .limit(20)
     .get();
   ```

2. **Selective Fields**
   ```javascript
   const snapshot = await db.collection('keluarga')
     .select('nama', 'gender', 'generasi_level')
     .get();
   ```

3. **Cache Data Locally**
   ```javascript
   // Enable offline persistence
   firebase.firestore().enablePersistence()
     .catch((err) => console.error(err));
   ```

4. **Use Transactions untuk update multiple docs**
   ```javascript
   const transaction = db.transaction();
   // Update beberapa document dengan atomic operation
   ```

---

## 🔄 VERSIONING & MIGRATION

Jika struktur database berubah:

1. Buat collection baru dengan suffix `_v2`
2. Migrate data dari collection lama
3. Update code untuk gunakan collection baru
4. Delete collection lama setelah verifikasi

---

## 📚 REFERENCE FILES

- `FIRESTORE_SCHEMA.md` - Dokumentasi lengkap schema
- `FIRESTORE_RULES.txt` - Security rules (copy to Firebase Console)
- `js/firestore-helper.js` - Helper functions untuk CRUD
- `FIRESTORE_SETUP.md` - File ini

---

## ✅ CHECKLIST SETUP

- [ ] Buat Firestore Database
- [ ] Update Security Rules
- [ ] Setup Composite Indexes
- [ ] Test query di Console
- [ ] Include firestore-helper.js di HTML
- [ ] Test CRUD operations
- [ ] Implement di aplikasi
- [ ] Test dengan data real
- [ ] Setup backup

---

**Last Updated:** April 21, 2026  
**Version:** 1.0  
**Status:** Production Ready
