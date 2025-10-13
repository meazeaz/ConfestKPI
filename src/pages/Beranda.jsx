import React from "react";
import Welcome from "./Beranda/Welcome";
import Countdown from "./Beranda/Countdown";
import AboutConfest from "./Beranda/AboutConfest";
import Information from "./Beranda/Information";
import MediaSosial from "./Beranda/MediaSosial";
import MediaPartner from "./Beranda/MediaPartner";
import Question from "./Beranda/Question";

export default function Beranda() {
  return (
    <>
      <Welcome />
      <Countdown />
      <AboutConfest />
      <Information />
      <MediaSosial />
      <MediaPartner />
      <Question />
    </>
  );
}
