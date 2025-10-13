import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import bg2 from "../../assets/background/bg2.png"; // pastikan path sesuai

const Countdown = () => {
  const calculateTimeLeft = () => {
    // 🎯 Target: 29 Nov 2025, jam 08:00
    // Waktu saat ini (4 Oktober 2025, ~20:13)
    const targetDate = new Date("2025-11-29T08:00:00");
    const now = new Date();
    const difference = targetDate - now;

    let timeLeft = {};
    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Helper untuk format angka agar selalu 2 digit (misal: 09, 08)
  const formatTime = (time) => {
    return time < 10 ? `0${time}` : time;
  };

  return (
    <section
      className="h-screen w-full bg-cover bg-center relative flex flex-col items-center justify-center text-center py-20 px-4"
      style={{ backgroundImage: `url(${bg2})` }}>
      {/* Teks atas */}
      <motion.h2
        className="text-white text-3xl sm:text-4xl md:text-5xl font-bold mb-12"
        style={{
          textShadow: "0 0 10px #26dbfd, 0 0 20px #26dbfd, 0 0 40px #26dbfd",
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}>
        Are you ready for Confest?? Let’s gooo!
      </motion.h2>

      {/* Kotak countdown */}
      <motion.div
        // PERUBAHAN: Ukuran kotak dibuat responsif
        className="w-full lg:w-[1100px] h-auto lg:h-[250px] rounded-2xl flex items-center justify-center p-6 sm:p-8 lg:p-0"
        style={{
          border: "6px solid transparent",
          background:
            "linear-gradient(135deg, #002159, #070029, #0057ff) padding-box, linear-gradient(90deg, #1100d6 0%, #e000f4 50%, #00edf4 100%) border-box",
        }}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
        viewport={{ once: true }}>
        {/* PERUBAHAN: Jarak (space-x) dibuat responsif */}
        <div className="flex justify-center items-center space-x-2 sm:space-x-4 lg:space-x-8 text-white">
          {/* Days */}
          <div className="flex flex-col items-center">
            {/* PERUBAHAN: Ukuran font angka dibuat responsif */}
            <span className="text-5xl sm:text-7xl lg:text-9xl font-normal">
              {timeLeft.days || "00"}
            </span>
            {/* PERUBAHAN: Ukuran font label dibuat responsif */}
            <span className="text-sm sm:text-xl lg:text-4xl mt-1 sm:mt-3 tracking-widest">
              DAYS
            </span>
          </div>

          <span className="text-4xl sm:text-6xl lg:text-8xl font-medium pb-8 sm:pb-12">
            :
          </span>

          {/* Hours */}
          <div className="flex flex-col items-center">
            <span className="text-5xl sm:text-7xl lg:text-9xl font-normal">
              {formatTime(timeLeft.hours) || "00"}
            </span>
            <span className="text-sm sm:text-xl lg:text-4xl mt-1 sm:mt-3 tracking-widest">
              HOURS
            </span>
          </div>

          <span className="text-4xl sm:text-6xl lg:text-8xl font-medium pb-8 sm:pb-12">
            :
          </span>

          {/* Minutes */}
          <div className="flex flex-col items-center">
            <span className="text-5xl sm:text-7xl lg:text-9xl font-normal">
              {formatTime(timeLeft.minutes) || "00"}
            </span>
            <span className="text-sm sm:text-xl lg:text-4xl mt-1 sm:mt-3 tracking-widest">
              MINUTES
            </span>
          </div>

          <span className="text-4xl sm:text-6xl lg:text-8xl font-medium pb-8 sm:pb-12">
            :
          </span>

          {/* Seconds */}
          <div className="flex flex-col items-center">
            <span className="text-5xl sm:text-7xl lg:text-9xl font-normal">
              {formatTime(timeLeft.seconds) || "00"}
            </span>
            <span className="text-sm sm:text-xl lg:text-4xl mt-1 sm:mt-3 tracking-widest">
              SECONDS
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Countdown;
