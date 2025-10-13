// Nama file: MediaPartner.jsx
"use client";

import React from "react";
import { motion } from "framer-motion";

// --- Impor semua aset yang dibutuhkan ---
import backgroundAsset from "../../assets/background/bg6.png";
import frameTitleAsset from "../../assets/medpart1.png";
import mediaPartnerAsset from "../../assets/medpart.png";

function MediaPartner() {
  return (
    <section
      className="min-h-screen w-full flex flex-col justify-center items-center gap-y-4 md:gap-y-2 px-4 py-8 bg-cover bg-center"
      style={{ backgroundImage: `url(${backgroundAsset})` }}>
      {/* --- Judul "MEDIA PARTNER" dan Bingkainya --- */}
      <motion.div
        className="relative w-full max-w-xs md:max-w-sm"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}>
        <img src={frameTitleAsset} alt="Bingkai Judul" className="w-full" />
        <motion.h2
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white font-extrabold text-xl sm:text-2xl md:text-3xl lg:text-4xl drop-shadow-[0_5px_5px_rgba(0,0,0,0.7)] tracking-widest text-center whitespace-nowrap"
          style={{ fontFamily: "Bungee" }}
          // ===== ANIMASI BARU: "Perjelas" (Wipe) ke Kanan =====
          initial={{ clipPath: "inset(0 100% 0 0)" }} // Awal: Teks terpotong/tertutup dari kanan 100%
          whileInView={{ clipPath: "inset(0 0 0 0)" }} // Akhir: Teks terlihat sepenuhnya
          transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}>
          MEDIA PARTNER
        </motion.h2>
      </motion.div>

      {/* --- Aset Media Partner (Bingkai + Logo) --- */}
      <motion.div
        className="w-full max-w-sm md:max-w-2xl lg:max-w-4xl"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}>
        <img
          src={mediaPartnerAsset}
          alt="Logo Media Partner"
          className="w-full h-auto"
        />
      </motion.div>
    </section>
  );
}

export default MediaPartner;
