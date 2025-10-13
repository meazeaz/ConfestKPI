// src/pages/Timeline.jsx

import React from "react";
import { motion } from "framer-motion";

// --- Impor Aset ---
import bgtimeline from "../../assets/timeline/bgtimeline.png";
import calendarAsset from "../../assets/timeline/kalender.png";

const timelineData = [
  {
    event: "Open Registration",
    date: "29/09/26",
    year: "CONFEST 2025",
  },
  {
    event: "Close Registration",
    date: "10/11/26",
    year: "CONFEST 2025",
  },
  {
    event: "Technical Meeting",
    date: "16/11/26",
    year: "CONFEST 2025",
  },
  {
    event: "Opening Ceremony",
    date: "29/11/26",
    year: "CONFEST 2025",
  },
  {
    event: "Communication Championship",
    date: "29/11/26 - 07/12/26",
    year: "CONFEST 2025",
  },
  {
    event: "Pengumpulan Karya Lomba Online",
    date: "17/11/26 - 06/12/26",
    year: "CONFEST 2025",
  },
  {
    event: "Communication Festival & Awarding",
    date: "13/12/26",
    year: "CONFEST 2025",
  },
  {
    event: "Grand Closing",
    date: "13/12/26",
    year: "CONFEST 2025",
  },
];

const TimelineCard = ({ data, alignment }) => (
  <motion.div
    className="bg-white/90 rounded-lg p-4 w-full shadow-lg"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}>
    <p className={`text-xs font-semibold text-gray-500 ${alignment}`}>
      {data.year}
    </p>
    <h3 className={`text-lg font-bold text-gray-800 my-1 ${alignment}`}>
      {data.event}
    </h3>
    <p className={`text-sm font-medium text-gray-600 ${alignment}`}>
      {data.date}
    </p>
  </motion.div>
);

export default function Timeline() {
  return (
    <section
      className="min-h-screen w-full bg-cover bg-center flex flex-col items-center py-20 px-4"
      style={{ backgroundImage: `url(${bgtimeline})` }}>
      <motion.h1
        className="text-5xl text-white mb-4 tracking-wider"
        style={{ fontFamily: "Bungee, sans-serif" }}
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}>
        TIMELINE
      </motion.h1>
      <div className="w-70 h-1 bg-white mb-12"></div>

      {/* --- PERUBAHAN 2: Layout Timeline Baru --- */}
      <div className="relative w-full max-w-sm lg:max-w-4xl px-4">
        {/* Garis Vertikal di Tengah */}
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-0.5 bg-white/30 z-0"></div>

        {/* Konten Timeline */}
        <div className="relative flex flex-col gap-y-12">
          {timelineData.map((item, index) => (
            <div key={index} className="w-full flex items-center relative">
              {/* --- LOGIKA ALTERNATING --- */}
              {/* Di mobile (default), semua kartu di kanan */}
              {/* Di desktop (lg:), kartu berselang-seling */}

              {/* Bagian Kiri (kosong di mobile, terisi di desktop jika index ganjil) */}
              <div className="hidden lg:block lg:w-1/2 lg:pr-16">
                {index % 2 !== 0 && (
                  <TimelineCard data={item} alignment="text-right" />
                )}
              </div>

              {/* Ikon Kalender di Tengah */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 left-0 lg:left-1/2 lg:-translate-x-1/2 z-10 bg-[#151074] p-2 rounded-full border-2 border-white/50"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                viewport={{ once: true }}>
                <img
                  src={calendarAsset}
                  alt="icon"
                  className="w-6 h-6 lg:w-8 lg:h-8"
                />
              </motion.div>

              {/* Bagian Kanan (selalu terisi di mobile, terisi di desktop jika index genap) */}
              <div className="w-full pl-12 lg:w-1/2 lg:pl-16">
                {index % 2 === 0 && (
                  <TimelineCard data={item} alignment="text-left" />
                )}
                {/* Trik untuk mobile: Tampilkan juga item ganjil di sisi kanan */}
                <div className="lg:hidden">
                  {index % 2 !== 0 && (
                    <TimelineCard data={item} alignment="text-left" />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
