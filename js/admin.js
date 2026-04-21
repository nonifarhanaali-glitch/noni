// admin.js - Script untuk halaman admin input data keluarga

// Cek autentikasi dan role admin
firebase.auth().onAuthStateChanged(async (user) => {
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    const role = await getUserRole(user.uid);
    if (role !== 'admin') {
        showMessage('Akses ditolak. Hanya admin yang dapat mengakses halaman ini.', 'error');
        window.location.href = 'dashboard.html';
        return;
    }

    // Load data untuk dropdown
    loadFamilyMembers();
});

// Fungsi untuk load anggota keluarga ke dropdown
async function loadFamilyMembers() {
    try {
        const snapshot = await firebase.firestore().collection('keluarga').get();
        const members = [];
        snapshot.forEach(doc => {
            members.push({ id: doc.id, ...doc.data() });
        });

        // Isi dropdown ayah, ibu, pasangan
        populateDropdown('ayah', members.filter(m => m.gender === 'M'));
        populateDropdown('ibu', members.filter(m => m.gender === 'F'));
        populateDropdown('pasangan', members);
    } catch (error) {
        console.error('Error loading family members:', error);
        showMessage('Error memuat data keluarga: ' + error.message, 'error');
    }
}

// Fungsi untuk mengisi dropdown
function populateDropdown(selectId, members) {
    const select = document.getElementById(selectId);
    members.forEach(member => {
        const option = document.createElement('option');
        option.value = member.keluarga_id;
        option.textContent = member.nama;
        select.appendChild(option);
    });
}

// Handle form submission
document.getElementById('family-member-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    // Validasi
    if (!data.nama || !data.gender || !data.status_keluarga || !data.status_keluarga_type) {
        showMessage('Harap isi semua field yang wajib.', 'error');
        return;
    }

    try {
        // Upload foto jika ada
        let fotoUrl = '';
        if (data.foto && data.foto.size > 0) {
            fotoUrl = await uploadPhoto(data.foto);
        }

        // Generate ID dan hitung generasi
        const keluargaId = 'kels_' + Date.now();
        const generasiLevel = await calculateGenerasiLevel(data.ayah, data.ibu);

        // Siapkan data untuk Firestore
        const memberData = {
            keluarga_id: keluargaId,
            nama: data.nama,
            gender: data.gender,
            tanggal_lahir: data.tanggal_lahir ? new Date(data.tanggal_lahir) : null,
            status_keluarga: data.status_keluarga,
            no_wa: data.no_wa || null,
            foto_url: fotoUrl || null,
            ayah_id: data.ayah || null,
            ibu_id: data.ibu || null,
            pasangan_id: data.pasangan || null,
            generasi_level: generasiLevel,
            status_keluarga_type: data.status_keluarga_type,
            createdAt: new Date(),
            updatedAt: new Date(),
            createdBy: firebase.auth().currentUser.uid,
            updatedBy: firebase.auth().currentUser.uid
        };

        // Simpan ke Firestore
        await firebase.firestore().collection('keluarga').doc(keluargaId).set(memberData);

        showMessage('Data anggota keluarga berhasil disimpan!', 'success');
        e.target.reset();
        loadFamilyMembers(); // Reload dropdown
    } catch (error) {
        console.error('Error saving data:', error);
        showMessage('Error menyimpan data: ' + error.message, 'error');
    }
});

// Fungsi upload foto ke Firebase Storage
async function uploadPhoto(file) {
    const storageRef = firebase.storage().ref();
    const photoRef = storageRef.child(`photos/${Date.now()}_${file.name}`);
    await photoRef.put(file);
    return await photoRef.getDownloadURL();
}

// Fungsi hitung generasi level berdasarkan ayah dan ibu
async function calculateGenerasiLevel(ayahId, ibuId) {
    let maxGen = 1; // Default untuk root (tidak ada ayah/ibu)

    if (ayahId) {
        try {
            const ayahDoc = await firebase.firestore().collection('keluarga').doc(ayahId).get();
            if (ayahDoc.exists) {
                const ayahGen = ayahDoc.data().generasi_level || 1;
                maxGen = Math.max(maxGen, ayahGen + 1);
            }
        } catch (error) {
            console.error('Error getting ayah data:', error);
        }
    }

    if (ibuId) {
        try {
            const ibuDoc = await firebase.firestore().collection('keluarga').doc(ibuId).get();
            if (ibuDoc.exists) {
                const ibuGen = ibuDoc.data().generasi_level || 1;
                maxGen = Math.max(maxGen, ibuGen + 1);
            }
        } catch (error) {
            console.error('Error getting ibu data:', error);
        }
    }

    return maxGen;
}

// Fungsi recursive untuk menghitung generasi dari root (opsional, untuk validasi)
async function calculateGenerasiFromRoot(memberId, visited = new Set()) {
    if (visited.has(memberId)) {
        // Cycle detected, return 1 to prevent infinite loop
        return 1;
    }
    visited.add(memberId);

    try {
        const doc = await firebase.firestore().collection('keluarga').doc(memberId).get();
        if (!doc.exists) return 1;

        const data = doc.data();
        const ayahId = data.ayah_id;
        const ibuId = data.ibu_id;

        if (!ayahId && !ibuId) {
            return 1; // Root
        }

        let maxParentGen = 0;
        if (ayahId) {
            maxParentGen = Math.max(maxParentGen, await calculateGenerasiFromRoot(ayahId, visited));
        }
        if (ibuId) {
            maxParentGen = Math.max(maxParentGen, await calculateGenerasiFromRoot(ibuId, visited));
        }

        return maxParentGen + 1;
    } catch (error) {
        console.error('Error calculating generation from root:', error);
        return 1;
    }
}

// Handle logout
document.getElementById('logout').addEventListener('click', () => {
    firebase.auth().signOut().then(() => {
        window.location.href = 'index.html';
    });
});