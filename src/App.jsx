import React, { Suspense } from "react";
import Header from "./Header";
import Footer from "./Footer";
import UserGallery from "./UserGallery";

export default function App() {
  return (
    <>
      <Header />

      <Suspense fallback={<h2 style={{textAlign:"center"}}>Loading Users...</h2>}>
        <UserGallery />
      </Suspense>

      <Footer />
    </>
  );
}