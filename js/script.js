// Script untuk website silsilah keluarga dengan Firebase Auth

// Fungsi login user
function loginUser(email, password) {
    const messageDiv = document.getElementById('message');
    
    auth.signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            showMessage('Login berhasil! Mengalihkan...', 'success');
            
            setTimeout(() => {
                // Dapatkan role user dari database
                getUserRole(userCredential.user.uid).then(role => {
                    if (role === 'admin') {
                        window.location.href = 'dashboard.html';
                    } else {
                        window.location.href = 'family.html';
                    }
                });
            }, 1500);
        })
        .catch((error) => {
            let errorMessage = 'Error: ';
            if (error.code === 'auth/user-not-found') {
                errorMessage = 'Email tidak ditemukan dalam sistem.';
            } else if (error.code === 'auth/wrong-password') {
                errorMessage = 'Password yang Anda masukkan salah.';
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'Format email tidak valid.';
            } else {
                errorMessage = error.message;
            }
            showMessage(errorMessage, 'error');
        });
}

// Fungsi register user
function registerUser(fullname, email, password, role) {
    const messageDiv = document.getElementById('message');
    
    // Validasi dasar
    if (!email || !password || !role || !fullname) {
        showMessage('Semua field harus diisi!', 'error');
        return;
    }
    
    if (password.length < 6) {
        showMessage('Password minimal 6 karakter!', 'error');
        return;
    }

    auth.createUserWithEmailAndPassword(email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            
            // Simpan informasi user ke Firestore
            return db.collection('users').doc(user.uid).set({
                fullname: fullname,
                email: email,
                role: role,
                createdAt: new Date(),
                isActive: true
            }).then(() => {
                // Update profile user
                return user.updateProfile({
                    displayName: fullname
                });
            });
        })
        .then(() => {
            showMessage('Registrasi berhasil! Mengarahkan ke halaman login...', 'success');
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        })
        .catch((error) => {
            let errorMessage = 'Error: ';
            if (error.code === 'auth/email-already-in-use') {
                errorMessage = 'Email ini sudah terdaftar dalam sistem.';
            } else if (error.code === 'auth/weak-password') {
                errorMessage = 'Password terlalu lemah. Gunakan kombinasi huruf, angka, dan simbol.';
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'Format email tidak valid.';
            } else {
                errorMessage = error.message;
            }
            showMessage(errorMessage, 'error');
        });
}

// Fungsi reset password
function resetPassword(email) {
    if (!email) {
        showMessage('Email harus diisi!', 'error');
        return;
    }

    auth.sendPasswordResetEmail(email)
        .then(() => {
            showMessage('Email reset password telah dikirim ke ' + email + '. Silakan cek inbox Anda.', 'success');
            
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 3000);
        })
        .catch((error) => {
            let errorMessage = 'Error: ';
            if (error.code === 'auth/user-not-found') {
                errorMessage = 'Email tidak ditemukan dalam sistem.';
            } else if (error.code === 'auth/invalid-email') {
                errorMessage = 'Format email tidak valid.';
            } else {
                errorMessage = error.message;
            }
            showMessage(errorMessage, 'error');
        });
}

// Fungsi untuk mendapatkan role user
function getUserRole(uid) {
    return db.collection('users').doc(uid).get().then(doc => {
        if (doc.exists) {
            return doc.data().role;
        } else {
            return 'user';
        }
    }).catch(error => {
        console.error('Error getting user role:', error);
        return 'user';
    });
}

// Fungsi untuk menampilkan pesan
function showMessage(message, type = 'info') {
    const messageDiv = document.getElementById('message');
    if (messageDiv) {
        messageDiv.textContent = message;
        messageDiv.className = 'message ' + type;
        messageDiv.style.display = 'block';
        
        // Hapus pesan otomatis setelah 5 detik untuk pesan info dan error
        if (type !== 'success') {
            setTimeout(() => {
                messageDiv.textContent = '';
                messageDiv.style.display = 'none';
            }, 5000);
        }
    } else {
        // Fallback jika element tidak ditemukan
        console.log(message);
    }
}

// Fungsi logout
function logout() {
    auth.signOut()
        .then(() => {
            showMessage('Logout berhasil!', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        })
        .catch((error) => {
            showMessage('Error logout: ' + error.message, 'error');
        });
}

// Cek status user saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    // Jika user sudah login, arahkan ke halaman sesuai role
    firebase.auth().onAuthStateChanged(function(user) {
        if (user) {
            // User sudah login
            if (window.location.pathname.includes('login.html') || 
                window.location.pathname.includes('register.html') ||
                window.location.pathname.includes('forgot-password.html')) {
                // Jika di halaman login/register, arahkan sesuai role
                getUserRole(user.uid).then(role => {
                    if (role === 'admin') {
                        window.location.href = 'dashboard.html';
                    } else {
                        window.location.href = 'tree.html';
                    }
                });
            }
        } else {
            // User tidak login
            if (!window.location.pathname.includes('index.html') &&
                !window.location.pathname.includes('login.html') &&
                !window.location.pathname.includes('register.html') &&
                !window.location.pathname.includes('forgot-password.html')) {
                // Arahkan ke login jika mencoba akses halaman yang memerlukan login
                // window.location.href = 'login.html';
            }
        }
    });
});
// Script untuk website silsilah keluarga dengan Firebase Auth

document.addEventListener('DOMContentLoaded', function() {
    console.log('Website Silsilah Keluarga dimuat.');

    // Fungsi untuk form login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            loginUser(email, password);
        });
    }

    // Fungsi untuk form register
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const role = document.getElementById('role').value;
            if (password !== confirmPassword) {
                showMessage('Password tidak cocok.');
                return;
            }
            registerUser(email, password, role);
        });
    }

    // Fungsi untuk lupa password
    const forgotPasswordLink = document.getElementById('forgotPassword');
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(event) {
            event.preventDefault();
            const email = prompt('Masukkan email Anda:');
            if (email) {
                resetPassword(email);
            }
        });
    }

    // Cek jika user sudah login
    firebase.auth().onAuthStateChanged(function(user) {
        if (user) {
            getUserRole(user.uid).then(role => {
                if (role === 'admin') {
                    window.location.href = 'dashboard.html';
                } else {
                    window.location.href = 'tree.html';
                }
            });
        }
    });
});

// Fungsi login
function loginUser(email, password) {
    auth.signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            showMessage('Login berhasil!');
        })
        .catch((error) => {
            showMessage('Error: ' + error.message);
        });
}

// Fungsi register
function registerUser(email, password, role) {
    auth.createUserWithEmailAndPassword(email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            return db.collection('users').doc(user.uid).set({
                email: email,
                role: role
            });
        })
        .then(() => {
            showMessage('Registrasi berhasil!');
            window.location.href = 'login.html';
        })
        .catch((error) => {
            showMessage('Error: ' + error.message);
        });
}

// Fungsi reset password
function resetPassword(email) {
    auth.sendPasswordResetEmail(email)
        .then(() => {
            showMessage('Email reset password telah dikirim.');
        })
        .catch((error) => {
            showMessage('Error: ' + error.message);
        });
}

// Fungsi untuk mendapatkan role user
function getUserRole(uid) {
    return db.collection('users').doc(uid).get().then(doc => {
        if (doc.exists) {
            return doc.data().role;
        } else {
            return 'user';
        }
    });
}

// Fungsi untuk menampilkan pesan
function showMessage(message, type = 'info') {
    const messageDiv = document.getElementById('message');
    if (messageDiv) {
        messageDiv.textContent = message;
        messageDiv.className = `message message-${type}`;
        messageDiv.style.display = 'block';
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    } else {
        alert(message);
    }
}

// Handle admin link visibility
firebase.auth().onAuthStateChanged(async (user) => {
    if (user && window.location.pathname.includes('dashboard.html')) {
        const role = await getUserRole(user.uid);
        if (role === 'admin') {
            const adminLink = document.getElementById('adminLink');
            if (adminLink) adminLink.style.display = 'inline';
        }
    }
});
