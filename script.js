// Tombol untuk mode error
const btn = document.getElementById("errorModeBtn");

// Fungsi toggle antara mode normal dan mode game error
btn.addEventListener("click", () => {
  document.body.classList.toggle("mode-error");

  if (document.body.classList.contains("mode-error")) {
    btn.textContent = "MODE RAPI";
  } else {
    btn.textContent = "MODE ERROR";
  }
});

// ====== FITUR INTERAKTIF UNTUK SUBJUDUL (h3) ======

// Ambil semua elemen <h3> di halaman
const subJudul = document.querySelectorAll("h3");

// Loop setiap subjudul agar bisa diklik
subJudul.forEach((judul) => {
  judul.addEventListener("click", () => {
    // Tampilkan popup confirm saat diklik
    const konfirmasi = confirm(
      "Apakah ingin menyembunyikan konten di bawahnya?"
    );

    // Jika pengguna memilih "Ya", sembunyikan teks berikutnya
    if (konfirmasi) {
      const kontenBerikutnya = judul.nextElementSibling;
      if (kontenBerikutnya) {
        // Toggle visibilitas konten
        if (kontenBerikutnya.style.display === "none") {
          kontenBerikutnya.style.display = "block";
        } else {
          kontenBerikutnya.style.display = "none";
        }
      }
    }
  });
});
