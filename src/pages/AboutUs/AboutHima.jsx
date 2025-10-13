// Ganti nama file ini jika perlu, misal: AboutHima.jsx
import React from "react";
import logohima from "../../assets/aboutus/logohima2.png";

export default function AboutHima() {
  return (
    <section
      className="min-h-screen w-full flex flex-col justify-center items-center py-20 px-4 sm:px-8 text-white"
      style={{
        background: "linear-gradient(90deg, #000000, #004fea)",
      }}>
      {/* --- KONTENER DUA KOLOM --- */}
      <div className="w-full max-w-6xl flex flex-col md:flex-row items-center gap-8 md:gap-16">
        {/* --- KOLOM KIRI: Logo --- */}
        <div className="w-full md:w-1/2 flex justify-start"> {/* PERUBAHAN: justify-center → justify-start */}
          <img
            src={logohima}
            alt="Logo Hima"
            className="w-96 md:w-112 lg:w-128 object-contain"
          />
        </div>

        {/* --- KOLOM KANAN: Teks --- */}
        <div className="w-full md:w-1/2 text-left">
          <h2
            className="font-extrabold text-4xl md:text-5xl tracking-wide mb-8"
            style={{ fontFamily: "Bungee, sans-serif" }}>
            ABOUT HIMA KPI UIKA
          </h2>

          <div className="font-poppins text-base md:text-lg space-y-6 text-justify">
            <p>
              Himpunan Mahasiswa Komunikasi dan Penyiaran Islam (HIMA KPI)
              Universitas Ibn Khaldun Bogor merupakan wadah pengembangan diri
              mahasiswa dalam bidang akademik, organisasi, dan kreativitas.
            </p>
            <p>
              Melalui HIMA KPI, mahasiswa dilatih untuk menyalurkan minat dan
              bakat, memperkuat solidaritas, serta mengasah keterampilan
              komunikasi dan kepemimpinan. dengan berlandaskan nilai-nilai
              Islami, HIMA KPI berkomitmen menghadirkan kegiatan yang
              bermanfaat, inspiratif, dan mampu memberikan kontribusi nyata bagi
              masyarakat.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}