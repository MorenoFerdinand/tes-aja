let isLoggedIn = false;

function openLogin() {
    document.getElementById('modalLogin').style.display = 'flex';
}

function closeLogin() {
    document.getElementById('modalLogin').style.display = 'none';
}

function protectedAccess(name, targetId) {
    if (!isLoggedIn) {
        alert("🔒 Akses Terbatas! Harap Login untuk melihat detail: " + name);
        openLogin();
    } else {
        const element = document.querySelector(targetId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }
}

document.getElementById('loginForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === "Moreno Ferdinand Farhantino" && pass === "2409116097") {
        isLoggedIn = true;
        closeLogin();
        document.body.classList.remove('locked');
        document.getElementById('main-content').classList.remove('hidden');
        document.getElementById('login-nav').classList.add('hidden');
        document.getElementById('logout-nav').classList.remove('hidden');
        document.getElementById('hero-login-btn').style.display = 'none';
        alert("✨ Login BERHASIL.");
    } else {
        alert("❌ Login GAGAL!");
    }
});

document.getElementById('togglePassword').addEventListener('click', function() {
    const passInput = document.getElementById('password');
    const type = passInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passInput.setAttribute('type', type);
    this.classList.toggle('fa-eye-slash');
});