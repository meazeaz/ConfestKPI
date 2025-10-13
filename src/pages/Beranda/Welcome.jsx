import React from "react";
import { motion } from "framer-motion";

// import assets (ganti sesuai nama file kamu di folder assets)
import leftchar from "../../assets/welcome/leftchar.png";
import rightchar from "../../assets/welcome/rightchar.png";
import leftBox from "../../assets/welcome/leftbox.png";
import rightBox from "../../assets/welcome/rightbox.png";
import tittleBox from "../../assets/welcome/tittlebox.png";
import nfest from "../../assets/welcome/nfest.png";
import bg1 from "../../assets/background/bg1.png";

const Welcome = () => {
  return (
    <section
      className="min-h-screen w-full bg-cover bg-center relative overflow-hidden flex items-center justify-center px-4"
      style={{ backgroundImage: `url(${bg1})` }}>

      <div className="absolute top-4 left-4 sm:top-8 sm:left-8 md:top-12 md:left-40 z-30">
        <img src={nfest} alt="Logo" className="w-16 sm:w-24 md:w-40 h-auto" />
      </div>

      {/* Kotak belakang tulisan */}
      <motion.img
        src={tittleBox}
        alt="Title Box"
        className="absolute top-3/5 transform -translate-y-1/2 -translate-x-1/2 left-1/2 w-full max-w-[250px] sm:max-w-[350px] md:max-w-[800px] lg:max-w-[1100px] z-10"
        initial={{ x: -500, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
      />
      {/* Kotak belakang kiri */}
      <motion.img
        src={leftBox}
        alt="Box Left"
        className="absolute top-3/5 transform -translate-y-1/2 left-2 sm:left-8 md:left-16 lg:left-60 w-[120px] sm:w-[160px] md:w-[320px] lg:w-[400px] max-w-[30%] sm:max-w-[32%] md:max-w-[40%] lg:max-w-[45%] opacity-70 sm:opacity-80 md:opacity-95 lg:opacity-100 z-0"
        initial={{ x: 500, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
      {/* Karakter kiri */}
      <motion.img
        src={leftchar}
        alt="Character Left"
        className="absolute top-3/5 transform -translate-y-1/2 left-0 sm:left-2 md:left-8 lg:left-30 w-[140px] sm:w-[180px] md:w-[380px] lg:w-[500px] max-w-[35%] sm:max-w-[38%] md:max-w-[42%] lg:max-w-[45%] opacity-80 sm:opacity-85 md:opacity-100 lg:opacity-100 z-5"
        initial={{ x: -500, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      />

      {/* Kotak belakang kanan */}
      <motion.img
        src={rightBox}
        alt="Box Right"
        className="absolute top-3/5 transform -translate-y-1/2 right-2 sm:right-8 md:right-16 lg:right-60 w-[120px] sm:w-[160px] md:w-[320px] lg:w-[400px] max-w-[30%] sm:max-w-[32%] md:max-w-[40%] lg:max-w-[45%] opacity-70 sm:opacity-80 md:opacity-95 lg:opacity-100 z-0"
        initial={{ x: 500, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
      />

      {/* Karakter kanan */}
      <motion.img
        src={rightchar}
        alt="Character Right"
        className="absolute top-3/5 transform -translate-y-1/2 right-0 sm:right-2 md:right-8 lg:right-25 w-[140px] sm:w-[180px] md:w-[380px] lg:w-[500px] max-w-[35%] sm:max-w-[38%] md:max-w-[42%] lg:max-w-[45%] opacity-80 sm:opacity-85 md:opacity-100 lg:opacity-100 z-5"
        initial={{ y: 500, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
      />

      {/* Konten tengah */}
      <div className="absolute top-3/5 transform -translate-y-1/2 -translate-x-1/2 left-1/2 items-center justify-center text-center z-20">
        {/* Container untuk layout responsif */}
        <div className="flex flex-col md:flex-col items-center justify-center">
          {/* Teks statis dengan animasi */}
          <motion.h2
            className="text-white tracking-tight drop-shadow-[0_5px_5px_rgba(0,0,0,0.7)] font-extrabold text-sm sm:text-base md:text-xl lg:text-xl xl:text-3xl mb-1 sm:mb-2 md:mb-4"
            style={{ fontFamily: "Poppins, sans-serif" }}
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}>
            Communication Festival
          </motion.h2>
          
          {/* Teks animasi */}
          <motion.h1
            className="text-white text-xl sm:text-2xl md:text-5xl lg:text-7xl xl:text-8xl drop-shadow-[0_5px_5px_rgba(0,0,0,0.7)] tracking-tight font-extrabold"
            style={{ fontFamily: "Bungee, sans-serif" }}
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}>
            <span className="block sm:inline">CONFEST</span>
            <span className="block sm:inline sm:ml-2 md:block md:ml-0">2025</span>
          </motion.h1>
        </div>
      </div>

    </section>
  );
};

export default Welcome;
