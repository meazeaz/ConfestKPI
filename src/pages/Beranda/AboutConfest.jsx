import React from "react";
import { motion } from "framer-motion";
import aboutAsset from "../../assets/about.png"; // ganti sesuai path
import bg3 from "../../assets/background/bg3.png"; // background

const AnimatedText = ({ text }) => {
  return (
    <h2
      className="text-white font-extrabold text-3xl sm:text-4xl md:text-6xl lg:text-8xl leading-none drop-shadow-lg text-center"
      style={{ fontFamily: "Bungee, sans-serif" }}>
      {text.split(" ").map((word, wordIndex) => (
        <motion.div
          key={wordIndex}
          className="inline-flex flex-wrap justify-center mr-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}>
          {word.split("").map((char, index) => (
            <motion.span
              key={index}
              initial={{ y: -50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 500,
                damping: 15,
                delay: index * 0.05 + wordIndex * 0.2,
              }}>
              {char}
            </motion.span>
          ))}
        </motion.div>
      ))}
    </h2>
  );
};

const AboutConfest = () => {
  return (
    <section
      className="w-full min-h-screen relative flex flex-col md:flex-row items-center justify-center gap-8 px-4 md:px-16 py-20 bg-cover bg-center"
      style={{ backgroundImage: `url(${bg3})` }}>
      {/* Kiri: Teks */}
      {/* PERUBAHAN: Kelas 'order-2 md:order-1' dihapus */}
      <div className="flex-1 flex flex-col justify-center text-center drop-shadow-[0_5px_5px_rgba(0,0,0,0.7)]">
        <AnimatedText text="ABOUT CONFEST" />
      </div>

      {/* Kanan: Asset / Gambar */}
      {/* PERUBAHAN: Kelas 'order-1 md:order-2' dihapus */}
      <div className="flex-1 flex justify-center items-center">
        <img
          src={aboutAsset}
          alt="About Confest Asset"
          className="w-full max-w-sm md:max-w-lg object-contain"
        />
      </div>
    </section>
  );
};

export default AboutConfest;
