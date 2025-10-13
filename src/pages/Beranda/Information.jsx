import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import raisehand1 from "../../assets/character/raisehand1.png";
import raisehand2 from "../../assets/character/raisehand2.png";

function Information() {
  const containerStyle = {
    background: "linear-gradient(90deg, #1100d6 0%, #e000f4 50%, #00edf4 100%)",
  };
  const twibbonDriveLink =
    "https://drive.google.com/file/d/10zEI3af2Os6DfoJHo-OqLDFmxKFPcmLF/view?usp=drivesdk";

  return (
    <section
      className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden py-8 sm:py-12 md:py-16 px-4"
      style={{
        background:
          "linear-gradient(180deg, #1f04ac 20%, #15d5fe 50%, #000000 100%)",
      }}>
      {/* Container untuk semua card */}
      <div className="w-full max-w-sm sm:max-w-md h-full grid grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:absolute lg:inset-0 lg:max-w-none lg:grid-cols-none">
        {/* REGISTER NOW */}
        <Link
          to="/perlombaan"
          // PERUBAHAN 1: Atur z-index ke 30 (di antara dua gambar)
          className="lg:absolute lg:top-24 lg:left-1/2 lg:transform lg:-translate-x-1/2 z-30">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            animate={{ scale: [1, 1.03, 1] }}
            transition={{
              duration: 0.6,
              ease: "easeOut",
              scale: { duration: 0.8, repeat: Infinity, ease: "easeInOut" },
            }}
            className="h-full min-h-[90px] sm:min-h-[110px] md:min-h-[130px] flex items-center justify-center rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 font-bold text-white underline text-center text-sm sm:text-lg md:text-xl lg:text-5xl lg:w-auto lg:px-32 lg:py-8 bg-blue-600/80 backdrop-blur-sm border-2 border-white/20 hover:bg-blue-700/80 transition-colors"
            style={containerStyle}>
            REGISTER NOW
          </motion.div>
        </Link>

        {/* DISCOVER MORE HERE */}
        <Link
          to="/about-us"
          // PERUBAHAN 2: Atur z-index ke 10 (paling belakang)
          className="lg:absolute lg:left-[8%] lg:top-[45%] lg:transform lg:-translate-y-1/2 z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            className="h-full min-h-[90px] sm:min-h-[110px] md:min-h-[130px] flex items-center justify-center rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 font-bold text-white underline text-center text-sm sm:text-lg md:text-xl lg:text-5xl lg:w-auto lg:px-20 lg:py-8 bg-purple-600/80 backdrop-blur-sm border-2 border-white/20 hover:bg-purple-700/80 transition-colors"
            style={containerStyle}>
            DISCOVER MORE HERE
          </motion.div>
        </Link>

        {/* SEE OUR TIMELINE */}
        <Link
          to="/timeline"
          // PERUBAHAN 3: Atur z-index ke 50 (paling depan)
          className="lg:absolute lg:right-[8%] lg:top-[45%] lg:transform lg:-translate-y-1/2 z-50">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
            className="h-full min-h-[90px] sm:min-h-[110px] md:min-h-[130px] flex items-center justify-center rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 font-bold text-white underline text-center text-sm sm:text-lg md:text-xl lg:text-5xl lg:w-auto lg:px-20 lg:py-8 bg-green-600/80 backdrop-blur-sm border-2 border-white/20 hover:bg-green-700/80 transition-colors"
            style={containerStyle}>
            SEE OUR TIMELINE
          </motion.div>
        </Link>

        {/* USE THE TWIBBON */}
        <a
          href={twibbonDriveLink}
          target="_blank"
          rel="noopener noreferrer"
          // Atur juga z-index ini agar konsisten, misal z-50
          className="lg:absolute lg:bottom-32 lg:left-1/2 lg:transform lg:-translate-x-1/2 z-50">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.7 }}
            className="h-full min-h-[90px] sm:min-h-[110px] md:min-h-[130px] flex items-center justify-center rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 font-bold text-white underline text-center text-sm sm:text-lg md:text-xl lg:text-5xl lg:w-auto lg:px-28 lg:py-8 bg-pink-600/80 backdrop-blur-sm border-2 border-white/20 hover:bg-pink-700/80 transition-colors"
            style={containerStyle}>
            USE THE TWIBBON
          </motion.div>
        </a>
      </div>

      {/* --- ASET GAMBAR dengan z-index yang disesuaikan --- */}
      <img
        src={raisehand1}
        alt="Raise Hand Left"
        // PERUBAHAN 4: Naikkan z-index ke 20 (di depan 'Discover More')
        className="hidden lg:block absolute -bottom-0 left-10 w-[235px] z-20"
      />

      <img
        src={raisehand2}
        alt="Raise Hand Right"
        // PERUBAHAN 5: Naikkan z-index ke 40 (di depan 'Register Now', tapi di belakang 'Timeline')
        className="hidden lg:block absolute bottom-16 right-45 w-[340px] z-40"
      />
    </section>
  );
}

export default Information;
