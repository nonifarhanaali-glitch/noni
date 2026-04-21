// FIRESTORE DATABASE HELPER FUNCTIONS
// Fungsi-fungsi untuk CRUD operations di Firestore

// ============================================
// KELUARGA COLLECTION - CRUD OPERATIONS
// ============================================

/**
 * Tambah anggota keluarga baru
 * @param {Object} data - Data anggota keluarga
 * @returns {Promise<string>} - ID dokumen yang baru dibuat
 */
async function tambahAnggotaKeluarga(data) {
    try {
        const docRef = await db.collection('keluarga').add({
            ...data,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
            createdBy: auth.currentUser.uid,
            updatedBy: auth.currentUser.uid
        });
        console.log('Anggota keluarga ditambah dengan ID:', docRef.id);
        return docRef.id;
    } catch (error) {
        console.error('Error tambah anggota keluarga:', error);
        throw error;
    }
}

/**
 * Update data anggota keluarga
 * @param {string} keluargaId - ID anggota keluarga
 * @param {Object} data - Data yang di-update
 * @returns {Promise<void>}
 */
async function updateAnggotaKeluarga(keluargaId, data) {
    try {
        await db.collection('keluarga').doc(keluargaId).update({
            ...data,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedBy: auth.currentUser.uid
        });
        console.log('Anggota keluarga diupdate');
    } catch (error) {
        console.error('Error update anggota keluarga:', error);
        throw error;
    }
}

/**
 * Hapus anggota keluarga (hanya admin)
 * @param {string} keluargaId - ID anggota keluarga
 * @returns {Promise<void>}
 */
async function hapusAnggotaKeluarga(keluargaId) {
    try {
        const user = auth.currentUser;
        const userDoc = await db.collection('users').doc(user.uid).get();
        
        if (userDoc.data().role !== 'admin') {
            throw new Error('Hanya admin yang bisa menghapus data keluarga');
        }
        
        await db.collection('keluarga').doc(keluargaId).delete();
        console.log('Anggota keluarga dihapus');
    } catch (error) {
        console.error('Error hapus anggota keluarga:', error);
        throw error;
    }
}

/**
 * Ambil data anggota keluarga berdasarkan ID
 * @param {string} keluargaId - ID anggota keluarga
 * @returns {Promise<Object>} - Data anggota keluarga
 */
async function getAnggotaKeluarga(keluargaId) {
    try {
        const doc = await db.collection('keluarga').doc(keluargaId).get();
        if (doc.exists) {
            return { id: doc.id, ...doc.data() };
        } else {
            throw new Error('Anggota keluarga tidak ditemukan');
        }
    } catch (error) {
        console.error('Error ambil anggota keluarga:', error);
        throw error;
    }
}

/**
 * Ambil semua anak dari seorang ayah
 * @param {string} ayahId - ID ayah
 * @returns {Promise<Array>} - Array data anak
 */
async function getAnakDariAyah(ayahId) {
    try {
        const snapshot = await db.collection('keluarga')
            .where('ayah_id', '==', ayahId)
            .get();
        
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error ambil anak dari ayah:', error);
        throw error;
    }
}

/**
 * Ambil semua anak dari seorang ibu
 * @param {string} ibuId - ID ibu
 * @returns {Promise<Array>} - Array data anak
 */
async function getAnakDariIbu(ibuId) {
    try {
        const snapshot = await db.collection('keluarga')
            .where('ibu_id', '==', ibuId)
            .get();
        
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error ambil anak dari ibu:', error);
        throw error;
    }
}

/**
 * Ambil anggota keluarga berdasarkan generasi level
 * @param {number} generasiLevel - Level generasi
 * @returns {Promise<Array>} - Array data anggota keluarga
 */
async function getAnggotaByGenerasi(generasiLevel) {
    try {
        const snapshot = await db.collection('keluarga')
            .where('generasi_level', '==', generasiLevel)
            .get();
        
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error ambil anggota by generasi:', error);
        throw error;
    }
}

/**
 * Ambil semua anggota keluarga yang masih hidup
 * @returns {Promise<Array>} - Array data anggota keluarga
 */
async function getAnggotaHidup() {
    try {
        const snapshot = await db.collection('keluarga')
            .where('status_keluarga', '==', 'hidup')
            .get();
        
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error ambil anggota hidup:', error);
        throw error;
    }
}

/**
 * Ambil informasi pasangan
 * @param {string} keluargaId - ID anggota keluarga
 * @returns {Promise<Object|null>} - Data pasangan atau null
 */
async function getPasangan(keluargaId) {
    try {
        const anggota = await getAnggotaKeluarga(keluargaId);
        
        if (!anggota.pasangan_id) {
            return null;
        }
        
        return await getAnggotaKeluarga(anggota.pasangan_id);
    } catch (error) {
        console.error('Error ambil pasangan:', error);
        throw error;
    }
}

/**
 * Ambil orang tua (ayah dan ibu)
 * @param {string} keluargaId - ID anggota keluarga
 * @returns {Promise<Object>} - Data ayah dan ibu
 */
async function getOrangTua(keluargaId) {
    try {
        const anggota = await getAnggotaKeluarga(keluargaId);
        
        const orangTua = {
            ayah: null,
            ibu: null
        };
        
        if (anggota.ayah_id) {
            orangTua.ayah = await getAnggotaKeluarga(anggota.ayah_id);
        }
        
        if (anggota.ibu_id) {
            orangTua.ibu = await getAnggotaKeluarga(anggota.ibu_id);
        }
        
        return orangTua;
    } catch (error) {
        console.error('Error ambil orang tua:', error);
        throw error;
    }
}

/**
 * Cari anggota keluarga berdasarkan nama
 * @param {string} nama - Nama yang dicari
 * @returns {Promise<Array>} - Array hasil pencarian
 */
async function cariAnggotaByNama(nama) {
    try {
        const snapshot = await db.collection('keluarga')
            .where('nama', '>=', nama)
            .where('nama', '<=', nama + '\uf8ff')
            .get();
        
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error cari anggota by nama:', error);
        throw error;
    }
}

// ============================================
// PERNIKAHAN COLLECTION - CRUD OPERATIONS
// ============================================

/**
 * Tambah data pernikahan baru
 * @param {Object} data - Data pernikahan
 * @returns {Promise<string>} - ID dokumen pernikahan
 */
async function tambahPernikahan(data) {
    try {
        // Ambil nama suami dan istri
        const suami = await getAnggotaKeluarga(data.suami_id);
        const istri = await getAnggotaKeluarga(data.istri_id);
        
        const docRef = await db.collection('pernikahan').add({
            ...data,
            suami_nama: suami.nama,
            istri_nama: istri.nama,
            createdAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
            createdBy: auth.currentUser.uid,
            updatedBy: auth.currentUser.uid
        });
        
        console.log('Pernikahan ditambah dengan ID:', docRef.id);
        return docRef.id;
    } catch (error) {
        console.error('Error tambah pernikahan:', error);
        throw error;
    }
}

/**
 * Update data pernikahan
 * @param {string} pernikahanId - ID pernikahan
 * @param {Object} data - Data yang di-update
 * @returns {Promise<void>}
 */
async function updatePernikahan(pernikahanId, data) {
    try {
        await db.collection('pernikahan').doc(pernikahanId).update({
            ...data,
            updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
            updatedBy: auth.currentUser.uid
        });
        console.log('Pernikahan diupdate');
    } catch (error) {
        console.error('Error update pernikahan:', error);
        throw error;
    }
}

/**
 * Hapus data pernikahan
 * @param {string} pernikahanId - ID pernikahan
 * @returns {Promise<void>}
 */
async function hapusPernikahan(pernikahanId) {
    try {
        const user = auth.currentUser;
        const userDoc = await db.collection('users').doc(user.uid).get();
        
        if (userDoc.data().role !== 'admin') {
            throw new Error('Hanya admin yang bisa menghapus data pernikahan');
        }
        
        await db.collection('pernikahan').doc(pernikahanId).delete();
        console.log('Pernikahan dihapus');
    } catch (error) {
        console.error('Error hapus pernikahan:', error);
        throw error;
    }
}

/**
 * Ambil data pernikahan berdasarkan ID
 * @param {string} pernikahanId - ID pernikahan
 * @returns {Promise<Object>} - Data pernikahan
 */
async function getPernikahan(pernikahanId) {
    try {
        const doc = await db.collection('pernikahan').doc(pernikahanId).get();
        if (doc.exists) {
            return { id: doc.id, ...doc.data() };
        } else {
            throw new Error('Data pernikahan tidak ditemukan');
        }
    } catch (error) {
        console.error('Error ambil pernikahan:', error);
        throw error;
    }
}

/**
 * Ambil pernikahan berdasarkan suami ID
 * @param {string} suamiId - ID suami
 * @returns {Promise<Array>} - Array data pernikahan
 */
async function getPernikahanBySuami(suamiId) {
    try {
        const snapshot = await db.collection('pernikahan')
            .where('suami_id', '==', suamiId)
            .get();
        
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error ambil pernikahan by suami:', error);
        throw error;
    }
}

/**
 * Ambil pernikahan berdasarkan istri ID
 * @param {string} istriId - ID istri
 * @returns {Promise<Array>} - Array data pernikahan
 */
async function getPernikahanByIstri(istriId) {
    try {
        const snapshot = await db.collection('pernikahan')
            .where('istri_id', '==', istriId)
            .get();
        
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error ambil pernikahan by istri:', error);
        throw error;
    }
}

/**
 * Ambil semua pernikahan yang aktif
 * @returns {Promise<Array>} - Array data pernikahan aktif
 */
async function getPernikahanAktif() {
    try {
        const snapshot = await db.collection('pernikahan')
            .where('status_pernikahan', '==', 'aktif')
            .get();
        
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error ambil pernikahan aktif:', error);
        throw error;
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Ambil pohon keluarga lengkap (anggota + relasi)
 * @param {string} rootId - ID anggota root/founder
 * @returns {Promise<Object>} - Struktur pohon keluarga
 */
async function getPohonKeluarga(rootId) {
    try {
        const tree = {
            anggota: {},
            relasi: []
        };
        
        // DFS untuk ambil semua anggota
        const visited = new Set();
        
        async function traverse(anggotaId) {
            if (visited.has(anggotaId)) return;
            visited.add(anggotaId);
            
            const anggota = await getAnggotaKeluarga(anggotaId);
            tree.anggota[anggotaId] = anggota;
            
            // Traverse ke anak-anak
            const anak = await getAnakDariAyah(anggotaId);
            for (const a of anak) {
                await traverse(a.id);
            }
        }
        
        await traverse(rootId);
        return tree;
    } catch (error) {
        console.error('Error ambil pohon keluarga:', error);
        throw error;
    }
}

/**
 * Validasi relasi anggota keluarga
 * @param {string} keluargaId - ID anggota keluarga
 * @returns {Promise<Object>} - Hasil validasi
 */
async function validateRelasi(keluargaId) {
    try {
        const anggota = await getAnggotaKeluarga(keluargaId);
        const errors = [];
        
        // Cek ayah
        if (anggota.ayah_id) {
            try {
                await getAnggotaKeluarga(anggota.ayah_id);
            } catch (e) {
                errors.push(`Ayah dengan ID ${anggota.ayah_id} tidak ditemukan`);
            }
        }
        
        // Cek ibu
        if (anggota.ibu_id) {
            try {
                await getAnggotaKeluarga(anggota.ibu_id);
            } catch (e) {
                errors.push(`Ibu dengan ID ${anggota.ibu_id} tidak ditemukan`);
            }
        }
        
        // Cek pasangan
        if (anggota.pasangan_id) {
            try {
                const pasangan = await getAnggotaKeluarga(anggota.pasangan_id);
                // Validasi pasangan balik
                if (pasangan.pasangan_id !== keluargaId) {
                    errors.push('Relasi pasangan tidak simetris');
                }
            } catch (e) {
                errors.push(`Pasangan dengan ID ${anggota.pasangan_id} tidak ditemukan`);
            }
        }
        
        return {
            valid: errors.length === 0,
            errors: errors
        };
    } catch (error) {
        console.error('Error validate relasi:', error);
        throw error;
    }
}

/**
 * Hitung jumlah anggota keluarga
 * @returns {Promise<number>} - Jumlah anggota
 */
async function hitungAnggotaKeluarga() {
    try {
        const snapshot = await db.collection('keluarga').get();
        return snapshot.size;
    } catch (error) {
        console.error('Error hitung anggota keluarga:', error);
        throw error;
    }
}

/**
 * Export data keluarga ke JSON
 * @returns {Promise<Object>} - Data keluarga dalam format JSON
 */
async function exportDataKeluarga() {
    try {
        const keluargaSnapshot = await db.collection('keluarga').get();
        const pernikahanSnapshot = await db.collection('pernikahan').get();
        
        const data = {
            keluarga: keluargaSnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })),
            pernikahan: pernikahanSnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })),
            exportedAt: new Date().toISOString()
        };
        
        return data;
    } catch (error) {
        console.error('Error export data keluarga:', error);
        throw error;
    }
}

/**
 * Batch import data keluarga
 * @param {Array} keluargaList - Array data keluarga
 * @returns {Promise<Array>} - Array ID dokumen yang dibuat
 */
async function importDataKeluarga(keluargaList) {
    try {
        const batch = db.batch();
        const newIds = [];
        
        for (const keluarga of keluargaList) {
            const docRef = db.collection('keluarga').doc();
            newIds.push(docRef.id);
            
            batch.set(docRef, {
                ...keluarga,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                updatedAt: firebase.firestore.FieldValue.serverTimestamp(),
                createdBy: auth.currentUser.uid,
                updatedBy: auth.currentUser.uid
            });
        }
        
        await batch.commit();
        console.log(`${keluargaList.length} data keluarga berhasil diimport`);
        return newIds;
    } catch (error) {
        console.error('Error import data keluarga:', error);
        throw error;
    }
}
