// src/pages/Perlombaan/Guidebook.jsx
import { motion } from "framer-motion";
import React from "react";
import floor from "../../assets/competition/floor1.png"; // Sesuaikan path


export default function Guidebook() {
  const guidebookDriveLink =
    "https://drive.google.com/file/d/1OnqRjvetvlJUkQpSgjhs4YLcT4sDv4nR/view?usp=drivesdk";

  return (
    <section
      className="w-full bg-cover bg-top relative flex flex-col justify-center items-center text-white py-40"
      style={{ backgroundImage: `url(${floor})` }}>
      {/* Jarak antar elemen diperbesar */}
      <div className="flex flex-col items-center gap-y-8">
        {/* Tombol Guidebook */}
        <a
          href="https://drive.google.com/file/d/1OnqRjvetvlJUkQpSgjhs4YLcT4sDv4nR/view?usp=drivesdk"
          target="_blank"
          rel="noopener noreferrer">
          {/* Lebar dan padding vertikal tombol diperbesar */}
          <div className="w-85 py-4 rounded-full border-2 border-[#ae8cf2] bg-gradient-to-r from-[#151074] to-[#8b31a9] cursor-pointer hover:scale-105 transition-transform">
        <div className="text-center font-bold text-3xl -tracking-normal underline"
            style={{ fontFamily: "Bungee, sans-serif" }}>
          GUIDEBOOK
        </div>
      </div>
        </a>

        {/* Teks kecil di bawahnya */}
        {/* Ukuran teks kecil diperbesar agar proporsional */}
        <p className="font-tt-commons text-xl text-center">
          untuk informasi lebih lanjut mengenai perlombaan
        </p>
      </div>
    </section>
  );
}
