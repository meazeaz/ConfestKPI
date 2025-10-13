import React from "react";
import background from "../../assets/aboutus/background.png";

export default function Youtube() {
  return (
    <section
      className="h-screen w-full bg-cover bg-center relative overflow-hidden flex items-center justify-center p-4"
      style={{ backgroundImage: `url(${background})` }}>
      {/* 1. Wadah untuk mengontrol lebar maksimum video di layar besar */}
      <div className="w-full max-w-4xl">
        {/* 2. Wadah untuk menjaga rasio video 16:9 (aspek video) */}
        <div className="aspect-video">
          <iframe
            className="w-full h-full rounded-lg shadow-2xl"
            src="https://www.youtube.com/embed/8vaX2f5uAGU?si=Y09UufirkT_8CIYv"
            title="YouTube video player"
            frameBorder="0" // diubah ke camelCase
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin" // diubah ke camelCase
            allowFullScreen // diubah ke camelCase
          ></iframe>
        </div>
      </div>
    </section>
  );
}
