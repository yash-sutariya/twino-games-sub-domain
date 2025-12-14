"use client";
import React from "react";
import "../css/bootstrap.css";
import "../css/style.css";
import Header from "./header/Header";
import Footer from "./footer/Footer";
import Link from "next/link";

export default function Home() {
  const highlights = [
    {
      title: "Brick Out",
      image: "/game-logo-webp/27.webp",
      link: "/game-page?gamename=brick-out",
    },
    {
      title: "Duck Hunter",
      image: "/game-logo-webp/28.webp",
      link: "/game-page?gamename=duck-hunter",
    },
    {
      title: "Animal Crush",
      image: "/game-logo-webp/29.webp",
      link: "/game-page?gamename=animal-crush",
    },
    {
      title: "Happy Chef Bubble Shooter",
      image: "/game-logo-webp/30.webp",
      link: "/game-page?gamename=happy-chef-bubble-shooter",
    },
    {
      title: "Great Air Battles",
      image: "/game-logo-webp/31.webp",
      link: "/game-page?gamename=great-air-battles",
    },
    {
      title: "Plumber",
      image: "/game-logo-webp/32.webp",
      link: "/game-page?gamename=plumber",
    },
    {
      title: "Professor Bubble",
      image: "/game-logo-webp/33.webp",
      link: "/game-page?gamename=professor-bubble",
    },
    {
      title: "Gold Miner Jack",
      image: "/game-logo-webp/34.webp",
      link: "/game-page?gamename=gold-miner-jack",
    },
  ];

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />

      <div className="background-wrapper">
        <img src="/images/background.png" alt="" className="background-image" />
      </div>

      <Header />

      <div className="mx-auto text-white" style={{ maxWidth: "428px" }}>
        <div className="p-3 background">
          {/* Header */}
          <div className="flex justify-between items-center mb-6 bg-black p-3 rounded">
            <h1 className="text-lg sm:text-xl font-bold">
              <span className="text-white mr-2 border-l-4 border-red-600 pl-2">
                Today Highlights
              </span>
              <span className="text-danger fw-bold fst-italic ms-2">Top</span>
            </h1>
          </div>

          {/* Highlights Grid */}
          <div className="row g-3">
            {highlights.map((item, index) => (
              <div key={item.title || index} className="col-6 mt-4">
                <div className="game-card position-relative overflow-hidden bg-dark p-1 rounded">
                  <Link href={item.link}>
                    <div className="custom-card-img-wrapper position-relative w-100">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="transition-transform object-fit-cover w-100 h-100 rounded"
                      />
                      <div className="game-title-overlay d-flex align-items-center justify-content-center text-white">
                        <h4 className="m-0 text-center">{item.title}</h4>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            ))}

            <div className="col-12">
              <a
                href="/all-games"
                type="submit"
                className="w-full py-3 mt-3 text-center rounded-lg bg-red-600 text-white font-semibold text-lg bg-gradient-to-r bg-red hover:opacity-90 transition"
              >
                Show More Games
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
