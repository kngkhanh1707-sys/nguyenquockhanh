
const KH_USER = "nguyenquockhanh";
const KH_PASS = "1234512345";

function xuLyDangNhap(event) {
    event.preventDefault();
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();
    const thongBao = document.getElementById("login-msg");

    if (user === KH_USER && pass === KH_PASS) {
        localStorage.setItem("khanh_logged_in", "true");
        window.location.href = "index.html";
    } else {
        thongBao.textContent = "Sai tai khoan hoac mat khau! Vui long thu lai.";
        thongBao.style.display = "block";
    }
}

function kiemTraDangNhap() {
    if (localStorage.getItem("khanh_logged_in") !== "true") {
        window.location.href = "login.html";
    }
}

function dangXuat() {
    localStorage.removeItem("khanh_logged_in");
    window.location.href = "login.html";
}
