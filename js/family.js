// family.js - Script untuk halaman daftar anggota keluarga (read-only)

let allMembers = []; // Store all members data

// Cek autentikasi
firebase.auth().onAuthStateChanged(async (user) => {
    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    // Show admin link jika admin
    const role = await getUserRole(user.uid);
    if (role === 'admin') {
        const adminLink = document.getElementById('adminLink');
        if (adminLink) adminLink.style.display = 'inline';
    }

    // Load data keluarga
    loadFamilyMembers();
});

// Fungsi untuk load data keluarga
async function loadFamilyMembers() {
    try {
        showMessage('Memuat data keluarga...', 'info');
        const snapshot = await firebase.firestore().collection('keluarga').orderBy('nama').get();
        allMembers = [];
        snapshot.forEach(doc => {
            allMembers.push({ id: doc.id, ...doc.data() });
        });

        renderMembers(allMembers);
        showMessage('', 'info');
    } catch (error) {
        console.error('Error loading family members:', error);
        showMessage('Error memuat data keluarga: ' + error.message, 'error');
    }
}

// Fungsi untuk render cards
function renderMembers(members) {
    const grid = document.getElementById('memberGrid');
    grid.innerHTML = '';

    if (members.length === 0) {
        grid.innerHTML = '<p>Tidak ada anggota keluarga yang ditemukan.</p>';
        return;
    }

    members.forEach(member => {
        const card = createMemberCard(member);
        grid.appendChild(card);
    });
}

// Fungsi untuk membuat card anggota
function createMemberCard(member) {
    const card = document.createElement('div');
    card.className = 'member-card';
    card.onclick = () => showMemberDetail(member);

    const photoUrl = member.foto_url || 'https://via.placeholder.com/80x80?text=No+Photo';
    const statusColor = member.status_keluarga === 'hidup' ? '#4CAF50' : '#F44336';
    const genderIcon = member.gender === 'M' ? '♂️' : '♀️';

    card.innerHTML = `
        <img src="${photoUrl}" alt="${member.nama}" class="member-photo" onerror="this.src='https://via.placeholder.com/80x80?text=No+Photo'">
        <div class="member-name">${genderIcon} ${member.nama}</div>
        <div class="member-info">
            <div>Generasi: ${member.generasi_level || 'N/A'}</div>
            <div style="color: ${statusColor}">Status: ${member.status_keluarga || 'N/A'}</div>
            ${member.no_wa ? `<div>📱 ${member.no_wa}</div>` : ''}
        </div>
    `;

    return card;
}

// Fungsi untuk menampilkan detail modal
function showMemberDetail(member) {
    const modal = document.getElementById('detailModal');
    const modalName = document.getElementById('modalName');
    const modalStatus = document.getElementById('modalStatus');
    const modalPhoto = document.getElementById('modalPhoto');
    const whatsappBtn = document.getElementById('whatsappBtn');
    const modalDetails = document.getElementById('modalDetails');

    // Set nama
    modalName.textContent = member.nama;

    // Set foto
    const photoUrl = member.foto_url || 'https://via.placeholder.com/120x120?text=No+Photo';
    modalPhoto.src = photoUrl;
    modalPhoto.onerror = () => modalPhoto.src = 'https://via.placeholder.com/120x120?text=No+Photo';

    // Set status badge
    modalStatus.textContent = `Status: ${member.status_keluarga || 'N/A'}`;
    modalStatus.className = `status-badge ${member.status_keluarga || ''}`;

    // Set tombol WhatsApp
    if (member.no_wa) {
        whatsappBtn.style.display = 'inline-block';
        whatsappBtn.onclick = () => openWhatsApp(member.no_wa, member.nama);
    } else {
        whatsappBtn.style.display = 'none';
    }

    // Set detail grid
    const details = [
        { label: 'ID Keluarga', value: member.keluarga_id },
        { label: 'Jenis Kelamin', value: member.gender === 'M' ? 'Laki-laki' : 'Perempuan' },
        { label: 'Tanggal Lahir', value: member.tanggal_lahir ? new Date(member.tanggal_lahir.seconds * 1000).toLocaleDateString('id-ID') : 'N/A' },
        { label: 'Tempat Lahir', value: member.tempat_lahir || 'N/A' },
        { label: 'Agama', value: member.agama || 'N/A' },
        { label: 'Pekerjaan', value: member.pekerjaan || 'N/A' },
        { label: 'Email', value: member.email || 'N/A' },
        { label: 'Alamat', value: member.alamat || 'N/A' },
        { label: 'Generasi', value: member.generasi_level || 'N/A' },
        { label: 'Catatan', value: member.catatan || 'N/A' }
    ];

    modalDetails.innerHTML = details.map(detail => `
        <div class="detail-item">
            <div class="detail-label">${detail.label}:</div>
            <div class="detail-value">${detail.value}</div>
        </div>
    `).join('');

    modal.style.display = 'block';
}

// Event listeners untuk search dan filter
document.getElementById('searchInput').addEventListener('input', filterMembers);
document.getElementById('generationFilter').addEventListener('change', filterMembers);
document.getElementById('statusFilter').addEventListener('change', filterMembers);

// Fungsi untuk filter members
function filterMembers() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const generationFilter = document.getElementById('generationFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;

    let filtered = allMembers.filter(member => {
        const matchesSearch = member.nama.toLowerCase().includes(searchTerm);
        const matchesGeneration = !generationFilter ||
            (generationFilter === '5' && member.generasi_level >= 5) ||
            member.generasi_level == generationFilter;
        const matchesStatus = !statusFilter || member.status_keluarga === statusFilter;

        return matchesSearch && matchesGeneration && matchesStatus;
    });

    renderMembers(filtered);
}

// Fungsi untuk membuka WhatsApp
function openWhatsApp(phoneNumber, name) {
    // Bersihkan nomor telepon (hapus spasi, +, dll)
    const cleanNumber = phoneNumber.replace(/\D/g, '');
    // Jika tidak dimulai dengan 62, tambahkan
    const whatsappNumber = cleanNumber.startsWith('62') ? cleanNumber : '62' + cleanNumber;

    // Pesan default
    const message = encodeURIComponent(`Halo ${name}, saya menghubungi Anda dari aplikasi Silsilah Keluarga.`);

    // Buka WhatsApp
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
}