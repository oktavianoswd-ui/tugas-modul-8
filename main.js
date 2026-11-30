// ---------- Menu mobile ----------
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {
    const terbuka = navMenu.classList.toggle("active");
    menuBtn.setAttribute("aria-expanded", terbuka);
    menuBtn.textContent = terbuka ? "✕" : "☰";
});

// Tutup menu setelah salah satu link diklik
navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
    });
});


// ---------- Tema terang / gelap ----------
const themeBtn = document.getElementById("themeBtn");
const root = document.documentElement;

try {
    const tersimpan = localStorage.getItem("tema");
    if (tersimpan) {
        root.setAttribute("data-theme", tersimpan);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        root.setAttribute("data-theme", "dark");
    }
} catch (e) {
    // localStorage tidak tersedia, abaikan saja
}

themeBtn.addEventListener("click", function () {
    const sekarang = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", sekarang);
    try {
        localStorage.setItem("tema", sekarang);
    } catch (e) {}
});


// ---------- Notifikasi kecil (pengganti alert) ----------
const toast = document.getElementById("toast");
let toastTimer;

function tampilkanToast(pesan) {
    toast.textContent = pesan;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
        toast.classList.remove("show");
    }, 2500);
}

document.getElementById("helloBtn").addEventListener("click", function () {
    tampilkanToast("Hai! Terima kasih sudah mampir 👋");
});


// ---------- Tandai menu sesuai section yang sedang dilihat ----------
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#navMenu a");

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            navLinks.forEach(function (link) {
                link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
            });
        }
    });
}, { rootMargin: "-40% 0px -55% 0px" });

sections.forEach(function (section) {
    observer.observe(section);
});


// ---------- Tahun otomatis di footer ----------
document.getElementById("year").textContent = new Date().getFullYear();

// ---------- Skill Dinamis Modul 7 ----------

const daftarSkill = [
    { nama: "HTML", kode: "<html>",
         deskripsi: "Membuat struktur website." },
    { nama: "CSS", kode: "{ css }",
         deskripsi: "Mengatur tampilan website." },
    { nama: "JavaScript", kode: "js()",
         deskripsi: "Membuat website interaktif." }
];

const skillContainer = document.getElementById("skillcontainer");

daftarSkill.forEach(function (skill) {
    const kartu = document.createElement("article");
    kartu.classList.add("skill-card");

    kartu.innerHTML = `
        <code>${skill.kode}</code>
        <h3>${skill.nama}</h3>
        <p>${skill.deskripsi}</p>
    `;

    skillContainer.appendChild(kartu);
});

// ---------- Penghitung karakter Contact ----------

const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");
const contactForm = document.getElementById("contactForm");

messageInput.addEventListener("input", function () {
    const jumlahKarakter = messageInput.value.length;

    charCount.textContent = `${jumlahKarakter}/200 karakter`;
});

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (messageInput.value.trim() === "") {
        tampilkanToast("Pesan tidak boleh kosong!");
        return;
    }

    tampilkanToast("Pesan berhasil ditulis! Silakan kirim lewat email.");
});