import React from "react";
import { motion } from "framer-motion";

// Aset
import decorativeTextAsset from "../../assets/medsos/satusuara.png";
import sparkleAsset from "../../assets/medsos/orbit.png";
import star from "../../assets/medsos/bintang.png";
import buttonGlowAsset from "../../assets/medsos/bingkai.png";
import instagramIcon from "../../assets/medsos/instagram.png";
import tiktokIcon from "../../assets/medsos/tiktok.png";
import youtubeIcon from "../../assets/medsos/yt.png";

// Data sosmed
const socialLinks = [
  {
    icon: instagramIcon,
    handle: "@confestkpi",
    href: "https://www.instagram.com/confestkpi/",
  },
  {
    icon: instagramIcon,
    handle: "@himakpi_uika",
    href: "https://www.instagram.com/himakpi_uika/",
  },
  {
    icon: tiktokIcon,
    handle: "@kpiuika",
    href: "https://www.tiktok.com/@kpiuika",
  },
  {
    icon: youtubeIcon,
    handle: "@himakpiuika8827",
    href: "https://www.youtube.com/@himakpiuika8827",
  },
];

function MediaSosial() {
  return (
    <section
      className="relative min-h-screen w-full overflow-hidden flex flex-col items-center py-8 md:py-16 px-4"
      style={{
        background: "linear-gradient(180deg, #000000 50%, #0e2351 100%)",
      }}>
      {/* ===== Orbit di paling belakang tengah ===== */}
      <motion.img
        src={sparkleAsset}
        alt="Orbit"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[1200px] z-0"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.8, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      />

      {/* Asset bintang di atas huruf M */}
      <motion.img
        src={star}
        alt="Star"
        className="hidden md:block absolute top-1/4 left-1/5 -translate-x-1/2 -translate-y-1/2 w-[100px] z-0"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 0.8, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      />

      {/* ===== Dekorasi Satu Suara di Atas ===== */}
      <motion.img
        src={decorativeTextAsset}
        alt="Satu Suara, Seribu Karya"
        className="w-full max-w-[300px] md:max-w-[750px] z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      />

      {/* ===== Judul "MEDIA SOSIAL" di Tengah ===== */}
      <div className="flex-1 flex items-center justify-center relative z-10 my-8">
        <div className="relative inline-block overflow-hidden">
          <motion.h2
            className="font-bungee text-2xl sm:text-4xl md:text-6xl lg:text-[96px] font-extrabold text-white tracking-wider text-center"
            style={{ fontFamily: "Bungee, sans-serif" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.1 }}>
            MEDIA SOSIAL
          </motion.h2>

          <motion.div
            className="absolute top-0 left-0 h-full w-full bg-white z-20"
            initial={{ x: "-101%" }}
            animate={{ x: "101%" }}
            transition={{ delay: 0.8, duration: 0.7, ease: "easeInOut" }}
          />
        </div>
      </div>

      {/* ===== Grid Tombol Sosmed di Bawah ===== */}
      <div className="w-full max-w-5xl z-10 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-x-20 md:gap-y-16 justify-items-center">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative w-full max-w-[300px] sm:max-w-[440px] h-[80px] sm:h-[130px] flex items-center justify-center">
              {/* Bingkai */}
              <img
                src={buttonGlowAsset}
                alt="Button glow"
                className="absolute inset-0 w-full h-full"
              />

              {/* Icon sosmed diperbesar & lebih dekat */}
              <motion.img
                src={link.icon}
                alt="Social Icon"
                className="absolute left-[-40px] sm:left-[-80px] w-12 h-12 sm:w-24 sm:h-24"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{
                  delay: 1.3 + index * 0.2,
                  duration: 0.5,
                  ease: "easeOut",
                }}
              />

              {/* Teks handle */}
              <motion.p
                className="text-white tracking-tight drop-shadow-[0_5px_5px_rgba(0,0,0,0.7)] font-bold text-lg sm:text-2xl md:text-3xl lg:text-4xl text-center"
                style={{ fontFamily: "Poppins, sans-serif" }}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: [0.5, 1.2, 1], opacity: 1 }}
                transition={{
                  delay: 1.5 + index * 0.2,
                  duration: 0.6,
                  ease: "easeOut",
                }}>
                {link.handle}
              </motion.p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MediaSosial;
