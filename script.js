const form = document.getElementById("registrasiForm");
const nama = document.getElementById("nama");
const email = document.getElementById("email");
const password = document.getElementById("password");
const konfirmasi = document.getElementById("konfirmasi");
const tanggalLahir = document.getElementById("tanggalLahir");
const daftarButton = document.getElementById("daftarButton");

const today = new Date();
tanggalLahir.max = today.toISOString().split("T")[0];
function setError(id, pesan) {
    document.getElementById(id).textContent = pesan;
}
function cekNama() {
    if (nama.value.trim() === "") {
        setError("namaError", "Nama wajib diisi.");
        return false;
    }
    setError("namaError", "");
    return true;
}
function cekEmail() {
    const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!polaEmail.test(email.value.trim())) {
        setError("emailError", "Masukkan alamat email yang valid.");
        return false;
    }
    setError("emailError", "");
    return true;
}
function cekPassword() {
    const nilai = password.value;
    const valid = nilai.length >= 8 && /[A-Za-z]/.test(nilai) && /[0-9]/.test(nilai);

    if (!valid) {
        setError("passwordError", "Minimal 8 karakter dan harus mengandung huruf serta angka.");
    } else {
        setError("passwordError", "");
    }
    const strengthBar = document.getElementById("strengthBar");
    const strengthText = document.getElementById("strengthText");
    let skor = 0;

    if (nilai.length >= 8) skor++;
    if (/[A-Z]/.test(nilai) && /[a-z]/.test(nilai)) skor++;
    if (/[0-9]/.test(nilai)) skor++;
    if (/[^A-Za-z0-9]/.test(nilai)) skor++;

    const lebar = [0, 25, 50, 75, 100];
    const label = ["-", "Lemah", "Sedang", "Cukup kuat", "Kuat"];

    strengthBar.style.width = lebar[skor] + "%";
    strengthText.textContent = "Kekuatan kata sandi: " + label[skor];

    return valid;
}
function cekKonfirmasi() {
    if (konfirmasi.value === "" || konfirmasi.value !== password.value) {
        setError("konfirmasiError", "Konfirmasi kata sandi tidak sama.");
        return false;
    }
    setError("konfirmasiError", "");
    return true;
}
function cekTanggalLahir() {
    if (tanggalLahir.value === "") {
        setError("tanggalLahirError", "Tanggal lahir wajib diisi.");
        return false;
    }

    const lahir = new Date(tanggalLahir.value + "T00:00:00");
    const sekarang = new Date();
    let umur = sekarang.getFullYear() - lahir.getFullYear();

    const belumUlangTahun =
        sekarang.getMonth() < lahir.getMonth() ||
        (sekarang.getMonth() === lahir.getMonth() &&
         sekarang.getDate() < lahir.getDate());

    if (belumUlangTahun) umur--;

    if (umur < 17) {
        setError("tanggalLahirError", "Umur minimal harus 17 tahun.");
        return false;
    }

    setError("tanggalLahirError", "");
    return true;
}
function cekSemua() {
    const namaValid = cekNama();
    const emailValid = cekEmail();
    const passwordValid = cekPassword();
    const konfirmasiValid = cekKonfirmasi();
    const tanggalValid = cekTanggalLahir();

    const semuaValid = namaValid && emailValid && passwordValid &&
        konfirmasiValid && tanggalValid;
    daftarButton.disabled = !semuaValid;
}
nama.addEventListener("input", cekSemua);
email.addEventListener("input", cekSemua);
password.addEventListener("input", cekSemua);
konfirmasi.addEventListener("input", cekSemua);
tanggalLahir.addEventListener("change", cekSemua);
form.addEventListener("submit", function(event) {
    event.preventDefault();
    cekSemua();

    if (!daftarButton.disabled) {
        document.getElementById("pesanSukses").textContent =
            "Registrasi berhasil! Semua data sudah valid.";
        form.reset();
        document.getElementById("strengthBar").style.width = "0";
        document.getElementById("strengthText").textContent = "Kekuatan kata sandi: -";
        daftarButton.disabled = true;
    }
});
const reservasiForm = document.getElementById("reservasiForm");
reservasiForm.addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("pesanReservasi").textContent =
        "Permintaan reservasi berhasil dikirim.";
    reservasiForm.reset();
});
