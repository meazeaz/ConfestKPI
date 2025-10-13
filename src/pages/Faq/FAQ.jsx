// src/pages/FAQ.jsx

import React from "react";
import bgfaq from "../../assets/faq/bgfaq.png";

const faqData = [
  {
    question: "Kapan dan dimana CONFEST 2025 akan berlangsung?",
    answer:
      "CONFEST 2025 diselenggarakan mulai tanggal 29 November sampai 13 Desember 2025, setiap hari Sabtu dan Minggu. Tempat pelaksanaannya adalah di Universitas Ibn Khaldun Bogor.",
  },
  {
    question: "Bagaimana mengikuti lomba di CONFEST 2025?",
    answer: [
      "a. Isi formulir pendaftaran yang disediakan panitia",
      "b. Melampirkan identitas diri (Kartu Tanda Mahasiswa/ Kartu Pelajar atau keterangan aktif dari kampus/ sekolah)",
      "c. Melakukan biaya pendaftaran sesuai cabang lomba.",
      "Biaya pendaftaran dapat ditransfer melalui:",
      "• No. Rekening : 133003008272596\n  Bank Mandiri a.n Yushi Fhirlania Lubis",
      "• DANA : 0895-4123-2891-0\n  a.n Yushi Fhirlania Lubis",
      "Kemudian konfirmasi ke nomor panitia 0895-2891-0811 a.n Vira Meutia Bulan.",
      "d. Mengunggah formulir, bukti transfer, scan identitas, foto peserta, dan bukti pasang twibbon di link pendaftaran.",
      "e. Mengikuti technical meeting secara daring (online) pada zoom meeting yang akan dibagikan melalui grup peserta.",
    ],
  },
  {
    question: "Apakah ada sesi acara yang dapat ditonton untuk peserta umum?",
    answer:
      "Ya, CONFEST bukan hanya kompetisi tetapi juga festival puncak yang menampilkan pertunjukan, penerimaan, dan selebrasi karya mahasiswa. Jadi akan ada bagian festival/perayaan yang bisa dinikmati oleh peserta umum.",
  },
  {
    question: "Siapa saja yang dapat mengikuti perlombaan CONFEST 2025?",
    answer:
      "Peserta dibedakan menjadi dua kategori:\na. Internal: Mahasiswa Komunikasi dan Penyiaran Islam (KPI) Universitas Ibn Khaldun Bogor.\nb. Eksternal: Pelajar dan Pelajar SMA/SMK sederajat serta mahasiswa se-Bogor Raya (Kota dan Kabupaten Bogor).",
  },
  {
    question: "Kapan peserta dapat mendaftar untuk lomba?",
    answer:
      "Pendaftaran dibuka dari 29 September - 10 November, yang terdiri dari dua gelombang:\na. Gelombang 1 : 29 September - 22 Oktober 2025\nb. Gelombang 2 : 23 Oktober - 10 November 2025",
  },
  {
    question: "Apakah pendaftaran lomba memungut biaya?",
    answer:
      "Iya, ada biaya pendaftaran untuk tiap cabang lomba. Besarannya berbeda-beda tergantung jenis lomba dan gelombang pendaftarannya.",
  },
];

const FaqCard = ({ question, answer }) => {
  const isAnswerList = Array.isArray(answer);

  return (
    <div className="w-full h-full bg-gradient-to-r from-[#365e93]/70 to-[#af2ba5]/70 backdrop-blur-sm flex flex-col">
      <div className="p-4 border-b border-white/20">
        <h3 className="font-poppins font-bold text-lg text-white">
          {question}
        </h3>
      </div>
      <div className="p-4 font-poppins text-white/90 text-sm whitespace-pre-line flex-grow">
        {isAnswerList ? (
          <ul className="space-y-2">
            {answer.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>{answer}</p>
        )}
      </div>
    </div>
  );
};

export default function FAQ() {
  return (
    <section
      className="min-h-screen w-full bg-cover bg-center flex flex-col justify-center items-center px-8 py-24"
      style={{ backgroundImage: `url(${bgfaq})` }}>
      {/* Wadah utama untuk semua kartu, dengan jarak antar baris */}
      <div className="w-full max-w-6xl flex flex-col gap-8">
        {/* --- BARIS ATAS (Layout Asimetris) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Kolom kiri baris atas: berisi 2 kartu yang ditumpuk */}
          <div className="flex flex-col gap-8">
            <FaqCard
              question={faqData[0].question}
              answer={faqData[0].answer}
            />
            <FaqCard
              question={faqData[2].question}
              answer={faqData[2].answer}
            />
          </div>

          {/* Kolom kanan baris atas: berisi 1 kartu tinggi (FAQ terpanjang) */}
          <div>
            <FaqCard
              question={faqData[1].question}
              answer={faqData[1].answer}
            />
          </div>
        </div>

        {/* --- BARIS BAWAH (Layout Simetris 3 Kolom) --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          <FaqCard question={faqData[3].question} answer={faqData[3].answer} />
          <FaqCard question={faqData[4].question} answer={faqData[4].answer} />
          <FaqCard question={faqData[5].question} answer={faqData[5].answer} />
        </div>
      </div>
    </section>
  );
}
