import AboutUs from "@/components/AboutUs";
import ContactUs from "@/components/ContactUs";
import Game from "@/components/Game";
import EucleiaEntertainment from "@/components/Home";
import Navbar from "@/components/Navbar";
import Team from "@/components/Team";
import Image from "next/image";

export default function Home() {
  return (


    <>
      {/* Eucleia Entertainment */}
      <EucleiaEntertainment/>
      <AboutUs/>
      <Game/>
      <Team/>
      <ContactUs/>
    </>


  );
}
