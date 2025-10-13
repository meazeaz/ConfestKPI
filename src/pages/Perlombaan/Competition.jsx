import React from "react";
import background1 from "../../assets/competition/background1.png"; // Sesuaikan path
import { Link } from "react-router-dom";

export default function Competition() {
  return (
    <section
      // PERUBAHAN: Menambahkan padding py-20 dan px-4
      className="min-h-screen w-full bg-cover bg-bottom relative flex flex-col justify-center items-center text-white py-20 px-4"
      style={{ backgroundImage: `url(${background1})` }}>
      <div className="flex flex-col items-center gap-y-12 md:gap-y-20">
        {/* --- Judul --- */}
        <div className="text-center">
          <h1
            // PERUBAHAN: Ukuran font dibuat responsif
            className="font-extrabold text-4xl md:text-5xl"
            style={{ fontFamily: "Bungee, sans-serif" }}>
            KATEGORI LOMBA
          </h1>
          <p
            className="text-xl mt-2"
            style={{ fontFamily: "TT Commons Pro, sans-serif" }}>
            Choose Your Category
          </p>
        </div>

        {/* --- Tombol Kategori --- */}
        <div className="flex flex-col items-center gap-y-6 w-full">
          {/* Tombol SMA / SMK */}
          <Link to="/lomba-sma" className="w-full max-w-sm">
            <div className="py-4 rounded-full border-2 border-[#ae8cf2] bg-gradient-to-r from-[#151074] to-[#8b31a9] cursor-pointer hover:scale-105 transition-transform">
              <p className="text-center font-bold text-xl md:text-2xl tracking-widest">
                SMA / SMK / SEDERAJAT
              </p>
            </div>
          </Link>

          {/* Tombol S1 */}
          <Link to="/lomba-s1" className="w-full max-w-sm">
            <div className="py-4 rounded-full border-2 border-[#ae8cf2] bg-gradient-to-r from-[#151074] to-[#8b31a9] cursor-pointer hover:scale-105 transition-transform">
              <p className="text-center font-bold text-xl md:text-2xl tracking-widest">
                S1 / SEDERAJAT
              </p>
            </div>
          </Link>

          {/* Tombol Internal */}
          <Link to="/lomba-internal" className="w-full max-w-sm">
            <div className="py-4 rounded-full border-2 border-[#ae8cf2] bg-gradient-to-r from-[#151074] to-[#8b31a9] cursor-pointer hover:scale-105 transition-transform">
              <p className="text-center font-bold text-xl md:text-2xl tracking-widest">
                INTERNAL KPI UIKA
              </p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
