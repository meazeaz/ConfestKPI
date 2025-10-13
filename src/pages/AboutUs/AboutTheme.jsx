import React from "react";
// Hanya logonfest.png yang diimpor
import logonfest from "../../assets/aboutus/logonfest.png";

export default function AboutTheme() {
  return (
    <section
      className="min-h-screen w-full flex flex-col justify-center items-center py-20 px-4 sm:px-8 text-white"
      style={{
        background: "linear-gradient(135deg, #002159, #070229, #0057ff)",
      }}>
      {/* Bagian Judul Utama "ABOUT US" */}
      <div className="w-full max-w-4xl flex flex-col items-center text-center">
        <h1
          className="font-extrabold text-5xl md:text-6xl tracking-wide"
          style={{ fontFamily: "Bungee, sans-serif" }}>
          ABOUT US
        </h1>
        <div className="w-48 h-1 bg-white my-8"></div>
        {/* Logo yang tadinya di sini sudah dihapus */}
      </div>

      {/* --- KONTENER DUA KOLOM --- */}
      <div className="w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 md:gap-16 mt-8">
        {/* --- KOLOM KIRI: Teks --- */}
        <div className="w-full md:w-1/2 text-left">
          <h2
            className="font-extrabold text-4xl md:text-5xl tracking-wide mb-8"
            style={{ fontFamily: "Bungee, sans-serif" }}>
            ABOUT THEME
          </h2>
          <div className="font-poppins text-base md:text-lg space-y-6 text-justify">
            <p>
              Generasi muda adalah motor penggerak perubahan yang mampu membawa
              semangat baru dalam dunia komunikasi, seni, dan dakwah. Dalam
              menghadapi tantangan zaman, dibutuhkan ruang kreatif yang tidak
              hanya menjadi ajang kompetisi, tetapi juga sarana kolaborasi dan
              inspirasi.
            </p>
            <p>
              Melalui CONFEST 2025 dengan tema “Menumbuhkan Langkah Generasi
              Muda melalui Kreativitas, Ekspresi, dan Prestasi”, HIMA KPI
              Universitas Ibn Khaldun Bogor menghadirkan wadah untuk melahirkan
              karya, memperkuat jejaring, serta menumbuhkan nilai sportivitas.
              CONFEST menjadi bukti bahwa mahasiswa mampu berkontribusi dalam
              membangun generasi yang berdaya saing, berintegritas, dan
              berprestasi.
            </p>
          </div>
        </div>

        {/* --- KOLOM KANAN: Gambar logonfest --- */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-center">
          <img
            src={logonfest} // <-- Aset diubah menjadi logonfest
            alt="Logo Confest"
            className="w-64 md:w-80 lg:w-96 object-contain" // <-- Ukuran disesuaikan agar lebih besar
          />
        </div>
      </div>
    </section>
  );
}
