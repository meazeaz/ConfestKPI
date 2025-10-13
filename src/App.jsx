// src/App.jsx

import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";

function App() {
  return (
    <main className="bg-white">
      <Navbar />
      <div className="pt-12">
        {" "}
        {/* Padding agar konten tidak tertutup Navbar fixed */}
        <Outlet />
      </div>
      {/* Anda bisa menambahkan <Footer /> di sini nanti */}
    </main>
  );
}

export default App;
