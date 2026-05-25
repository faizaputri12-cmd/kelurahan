/**
 * Fungsi Accordion (Buka-Tutup Informasi)
 * Digunakan pada profil.html dan potensi.html
 */
function toggleAccordion(button) {
    button.classList.toggle('active');
    const panel = button.nextElementSibling;
    
    if (panel.style.maxHeight) {
        panel.style.maxHeight = null;
    } else {
        panel.style.maxHeight = panel.scrollHeight + "px";
    }
}

/**
 * Fungsi Notifikasi Unduhan (Hanya untuk Flyer)
 * Terpanggil secara khusus pada tombol flyer di unduh.html
 */
function downloadflyerevent() {
    alert("Flyer event berhasil diunduh! Silakan cek folder Download di File Explorer.");
}
function downloadflyerpotensi() {
    alert("Flyer potensi berhasil diunduh! Silakan cek folder Download di File Explorer.");
}
function downloadsurat() {
    alert("surat pengumuman berhasil diunduh! Silakan cek folder Download di File Explorer.");
}

/**
 * ========================================================================
 * KETERANGAN TAMBAHAN JAVASCRIPT NAVBAR MOBILE:
 * Mengaktifkan aksi klik tombol hamburger untuk membuka menu drop-down di HP.
 * ========================================================================
 */
document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            // Menambah atau menghapus class 'active' saat tombol di-klik
            menuToggle.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }
});