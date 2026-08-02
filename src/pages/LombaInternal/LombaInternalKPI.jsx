// src/pages/LombaInternalKPI.jsx

import React from "react";
import { motion } from "framer-motion";

// --- Impor semua 4 aset poster ---
import bglomba from "../../assets/poster/bglomba.png";
import posterfutsal from "../../assets/poster/posterfutsal.png";
import posterbadminton from "../../assets/poster/posterbadminton.png";
import posterbasket from "../../assets/poster/posterbasket.png";
import posterfashionshow from "../../assets/poster/posterfashionshow.png";

// --- PERUBAHAN 1: Menambahkan link unik untuk setiap lomba ---
const competitions = [
  {
    poster: posterfutsal,
    alt: "Poster Lomba Futsal",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSe_oq1Jd8zbNwgOb8RP7m0JcVsyylPio6ejoTInrKaTsRHjUA/viewform", // Ganti link ini
    guidebookLink:
      "https://drive.google.com/file/d/1y8qdPROZxSTnYrBkJ0_PB_iFYrC9oM1r/view?usp=drivesdk", // Ganti link ini
  },
  {
    poster: posterbadminton,
    alt: "Poster Lomba Badminton",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSeeeywOioReMSIOzV4PmmjmUpQClC7FEp1f1ub___LmV1CcjQ/viewform", // Ganti link ini
    guidebookLink:
      "https://drive.google.com/file/d/1Wc2_SW28wxOdiBo9D8Z7lns3jM1GxA3z/view?usp=drivesdk", // Ganti link ini
  },
  {
    poster: posterbasket,
    alt: "Poster Lomba Basket",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSf3UrkvSSPZzdAmLCvBRAypgEZ0EdJ94wVwzNGlON_vBA8TuA/viewform", // Ganti link ini
    guidebookLink:
      "https://drive.google.com/file/d/1ZWXN6bgnnZLyago-92bcYu1PXYswK8KJ/view?usp=drivesdk", // Ganti link ini
  },
  {
    poster: posterfashionshow,
    alt: "Poster Lomba Fashion Show",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLScWs0Ueu-k532W13GGZbkUvofm-a69N1eVPhMYAGjMTt8j57Q/viewform", // Ganti link ini
    guidebookLink:
      "https://drive.google.com/file/d/1njnZYQcFvRj3qTWpmF6XG1iAOWs0-n0g/view?usp=drivesdk", // Ganti link ini
  },
];

export default function LombaInternalKPI() {
  return (
    <section
      className="min-h-screen w-full bg-cover bg-center bg-fixed flex justify-center items-center px-8 py-20"
      style={{ backgroundImage: `url(${bglomba})` }}>
      <div className="flex flex-col items-center gap-y-12">
        {/* --- Baris Pertama (2 Kartu) --- */}
        <div className="flex flex-col md:flex-row justify-center items-start gap-x-8 gap-y-12">
          {competitions.slice(0, 2).map((comp, index) => (
            <CardLomba key={index} data={comp} />
          ))}
        </div>

        {/* --- Baris Kedua (2 Kartu) --- */}
        <div className="flex flex-col md:flex-row justify-center items-start gap-x-8 gap-y-12">
          {competitions.slice(2, 4).map((comp, index) => (
            <CardLomba key={index + 2} data={comp} />
          ))}
        </div>
      </div>
    </section>
  );
}

// --- PERUBAHAN 2: Komponen CardLomba diupdate untuk menerima 'data' ---
const CardLomba = ({ data }) => {
  return (
    <div className="w-[20rem] flex flex-col items-center gap-y-6">
      <img
        src={data.poster}
        alt={data.alt}
        className="w-full rounded-2xl shadow-lg"
      />

      {/* --- Tombol REGISTRATION --- */}
      <a
        href={data.registrationLink}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full">
        <div
          className="w-full rounded-full p-1 cursor-pointer"
          style={{
            background:
              "radial-gradient(circle at 0% 0%, #1100d6, #e000f4, #00edf4)",
          }}>
          <div
            className="rounded-full py-3 hover:opacity-90 transition-opacity"
            style={{
              background: "linear-gradient(135deg, #002159, #070029, #0057ff)",
            }}>
            <motion.p
              className="font-poppins uppercase font-extrabold text-white text-lg text-center tracking-widest"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{
                scale: { duration: 0.8, repeat: Infinity, ease: "easeInOut" },
              }}>
              REGISTRATION
            </motion.p>
          </div>
        </div>
      </a>

      {/* --- Tombol GUIDEBOOK --- */}
      <a
        href={data.guidebookLink}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full">
        <div
          className="w-full rounded-full p-1 cursor-pointer"
          style={{
            background:
              "radial-gradient(circle at 0% 0%, #1100d6, #e000f4, #00edf4)",
          }}>
          <div
            className="rounded-full py-3 hover:opacity-90 transition-opacity"
            style={{
              background: "linear-gradient(135deg, #002159, #070029, #0057ff)",
            }}>
            <p className="font-poppins uppercase font-extrabold text-white text-lg text-center tracking-widest">
              GUIDEBOOK
            </p>
          </div>
        </div>
      </a>
    </div>
  );
};
