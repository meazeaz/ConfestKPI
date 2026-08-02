// src/pages/LombaS1Sederajat.jsx

import React from "react";
import { motion } from "framer-motion";

// --- Impor semua 5 aset poster ---
import bglomba from "../../assets/poster/bglomba.png";
import posterphotography from "../../assets/poster/posterphotography.png";
import postershortmovie from "../../assets/poster/postershortmovie.png";
import posterdesign from "../../assets/poster/posterdesign.png";
import posterdebat from "../../assets/poster/posterdebat.png";
import posternewsanchor from "../../assets/poster/posternewsanchor.png";

// --- PERUBAHAN 1: Menambahkan link unik untuk setiap lomba ---
const competitions = [
  {
    poster: posterphotography,
    alt: "Poster Lomba Fotografi",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSe6tMU_1FMsRCHbrjVxI21S4hBXJU91ch4PWrPjkG7WETB0Wg/viewform", // Ganti link ini
    guidebookLink:
      "https://drive.google.com/file/d/1_mkjhEfNVsWJCYbwSfssRNAxl7CkKCQS/view?usp=drivesdk", // Ganti link ini
  },
  {
    poster: postershortmovie,
    alt: "Poster Lomba Film Pendek",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSdqoOr3c6kK9YxeVW3-hRRvzMlqJzMj4Yq7CdD2rkGte0S_FQ/viewform", // Ganti link ini
    guidebookLink:
      "https://drive.google.com/file/d/1T2PwJeCwiErN_M_jJ4T6tB2TiS1uonq5/view?usp=drivesdk ", // Ganti link ini
  },
  {
    poster: posterdesign,
    alt: "Poster Lomba Desain Poster",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSeROv-lL1m5b836M1SkW-DOb0ZsBbXvIFkeWp4DcIDLTMZA0w/viewform", // Ganti link ini
    guidebookLink:
      "https://drive.google.com/file/d/1bc-xfa-e_fHkMovYa9ofsgpG_hI4wTKY/view?usp=drivesdk", // Ganti link ini
  },
  {
    poster: posterdebat,
    alt: "Poster Lomba Debat",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLScGTEIHQj4R-hCa5Y99rK9hMSvye4PnZiQfPZVFyPxk9RiizQ/viewform", // Ganti link ini
    guidebookLink:
      "https://drive.google.com/file/d/1TnEoWQZWAi4IXxKsRem7BuWmSKF-6wFz/view?usp=drivesdk", // Ganti link ini
  },
  {
    poster: posternewsanchor,
    alt: "Poster Lomba News Anchor",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSdGrIljFhk7WOjO28uy3DyNuyyN86csd4l_hlRzLhgE80XFJQ/viewform", // Ganti link ini
    guidebookLink:
      "https://drive.google.com/file/d/158qqgVZuFoc4twoLt8eKk0O6vrQd-Fst/view?usp=drivesdk", // Ganti link ini
  },
];

export default function LombaS1Sederajat() {
  return (
    <section
      className="min-h-screen w-full bg-cover bg-center bg-fixed flex justify-center items-center px-8 py-20"
      style={{ backgroundImage: `url(${bglomba})` }}>
      <div className="flex flex-col items-center gap-y-12">
        {/* --- Baris Pertama (3 Kartu) --- */}
        <div className="flex flex-col md:flex-row justify-center items-start gap-x-8 gap-y-12">
          {competitions.slice(0, 3).map((comp, index) => (
            // Mengirimkan semua data 'comp' ke komponen CardLomba
            <CardLomba key={index} data={comp} />
          ))}
        </div>

        {/* --- Baris Kedua (2 Kartu) --- */}
        <div className="flex flex-col md:flex-row justify-center items-start gap-x-8 gap-y-12">
          {competitions.slice(3, 5).map((comp, index) => (
            // Mengirimkan semua data 'comp' ke komponen CardLomba
            <CardLomba key={index + 3} data={comp} />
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
