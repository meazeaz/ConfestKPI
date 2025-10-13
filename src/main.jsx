import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

// Impor halaman-halaman Anda
import Beranda from "./pages/Beranda.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import Perlombaan from "./pages/Perlombaan.jsx";
import LombaSMASMK from "./pages/LombaSMASMK.jsx";
import LombaS1 from "./pages/LombaS1.jsx";
import LombaInternalKPIUIKA from "./pages/LombaInternalKPIUIKA.jsx";
import Timeline from "./pages/Timeline.jsx";
import FAQ from "./pages/FAQ.jsx";
// Buat daftar rute
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true, // Ini menandakan halaman default untuk '/'
        element: <Beranda />,
      },
      {
        path: "about-us",
        element: <AboutUs />,
      },
      {
        path: "perlombaan",
        element: <Perlombaan />,
      },
      {
        path: "lomba-sma",
        element: <LombaSMASMK />,
      },
      {
        path: "lomba-s1",
        element: <LombaS1 />,
      },
      {
        path: "lomba-internal",
        element: <LombaInternalKPIUIKA />,
      },
      {
        path: "timeline",
        element: <Timeline />,
      },
      {
        path: "faq",
        element: <FAQ />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
