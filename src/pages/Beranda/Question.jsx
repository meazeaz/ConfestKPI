// Nama file: Question.jsx
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// --- Impor semua aset Anda ---
import bgTeksAsset from "../../assets/bgteks.png";
import iconSearchAsset from "../../assets/iconsearch.png";
import charAsset from "../../assets/character/char.png";
import char1Asset from "../../assets/character/char1.png";
import raisehand1Asset from "../../assets/character/raisehand1.png";
import char2Asset from "../../assets/character/char2.png";

const faqData = [
  { text: "Kapan dan dimana CONFEST 2025 akan berlangsung?" },
  { text: "Bagaimana mengikuti lomba di CONFEST 2025?" },
  { text: "Apakah ada sesi acara yang dapat ditonton untuk peserta umum?" },
  { text: "Siapa saja yang dapat mengikuti perlombaan CONFEST 2025?" },
  { text: "Apakah pendaftaran lomba memungut biaya?" },
  { text: "Kapan peserta dapat mendaftar untuk lomba?" },
];

function Question() {
  return (
    <section
      className="min-h-screen w-full flex justify-center items-center py-8 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6 md:px-8"
      style={{ background: "linear-gradient(180deg, #1A0B40 0%, #2D1B69 50%, #1A0B40 100%)" }}>
      <div className="relative w-full max-w-2xl sm:max-w-3xl lg:max-w-4xl">
        {/* --- Karakter Dekoratif --- */}
        <motion.img
          src={charAsset}
          alt="Character 1"
          className="hidden xl:block absolute top-[-1rem] left-[-8rem] w-48 xl:w-56 z-20 opacity-80"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 0.8, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
        />
        <motion.img
          src={char1Asset}
          alt="Character 2"
          className="hidden xl:block absolute top-[3rem] right-[-6rem] w-48 xl:w-56 z-20 opacity-80"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 0.8, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
        />
        <motion.img
          src={raisehand1Asset}
          alt="Character 3"
          className="hidden xl:block absolute bottom-[8rem] left-[-8rem] w-48 xl:w-56 z-20 opacity-80"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 0.8, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
        />
        <motion.img
          src={char2Asset}
          alt="Character 4"
          className="hidden xl:block absolute bottom-[-2rem] right-[-5rem] w-48 xl:w-56 z-20 opacity-80"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 0.8, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          viewport={{ once: true }}
        />

        {/* --- Kolom untuk 6 Pertanyaan FAQ (Responsif) --- */}
        <div className="relative flex flex-col gap-y-3 sm:gap-y-4 md:gap-y-5 lg:gap-y-6 z-10">
          {faqData.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="relative w-full">
              <Link to="/faq">
                <div className="relative w-full transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20">
                  <img
                    src={bgTeksAsset}
                    alt="FAQ background"
                    className="w-full h-auto object-contain"
                  />
                  <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-12 xl:px-20">
                    <p className="font-poppins font-extrabold text-white text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-left break-words flex-1 leading-tight sm:leading-normal">
                      {faq.text}
                    </p>
                    <img
                      src={iconSearchAsset}
                      alt="Search Icon"
                      className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 lg:w-16 lg:h-16 xl:w-20 xl:h-20 ml-2 sm:ml-3 md:ml-4 flex-shrink-0 transition-transform duration-300 hover:scale-110"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Question;
