import React from "react";
import Header from "./components/Header";
import Hero from "./sections/Hero";
import Rooms from "./sections/Rooms";
import Gallery from "./sections/Gallery";
import Contacts from "./sections/Contacts";
import Footer from "./components/Footer";

export default function App() {
  return(
    <>
      <Header />
      <Hero />
      <Rooms />
      <Gallery />
      <Contacts />
      <Footer />
    </>
  );
}