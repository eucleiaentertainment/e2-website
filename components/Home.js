'use client'
import { useState, useEffect } from "react";
import Image from "next/image";
import '@/app/globals.css';
import logo from '@/public/e22.webp';
import styles from "./styles/home.module.css";
import Navbar from "./Navbar";
import steam from '@/public/steam.webp';
import solarknightsLogo from '@/public/solarknights.webp';
import colonyLogo from '@/public/colony_2_logo1.png';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import VideoPlayer from "./VideoPlayer";

const slidesData = [
  {
    id: "colonytwo",
    // title: "Colony II",
    // description: "Embark on an epic journey across floating islands in a shattered world. Harness the power of Aether to glide through sky rifts, engage in tactical aerial combat, and uncover ancient secrets of the sky realms.",
    logo: colonyLogo,
    bgImage: "https://res.cloudinary.com/dfakwtz4z/image/upload/v1789233093/C2_Steam_MainCapsule_7.jpg_euftol.jpg",
    // bgImage: "https://res.cloudinary.com/dfakwtz4z/image/upload/v1788108137/ss_573cf6378ff0462b9b723c4c8137468328cb3889.800x600_mevaev.jpg",
    steamUrl: "https://store.steampowered.com/app/4862000/COLONY_2/",
    youtubeId: "5ZnMGqPSzbs"
  },
  {
    id: "solarknight",
    // title: "Solar Knight",
    // title: "Solar Knight",
    // description: "Join forces with Sir Lionel Lancelot De L’Arc — a knight of the Bourbon Roundtable, falsely branded a murderer of the King and Queen. Despised and pursued by the land he once served, Lionel fights to uncover the truth, expose the real killers, and reclaim his shattered honor.",
    logo: solarknightsLogo,
    bgImage: "https://res.cloudinary.com/du508zx9q/image/upload/v1753977602/Embark_dgnu6n.png",
    steamUrl: "https://store.steampowered.com/app/3893620/Solar_Knight_Demo/",
    youtubeId: "bhPIlVa_S9w"
  },
];

export default function EucleiaEntertainment() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slidesData.length) % slidesData.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slidesData.length);
  };

  return (
    <div
      id="home"
      className={styles.home}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Carousel Background Slides */}
      <div className={styles.carouselBackground}>
        {slidesData.map((slide, index) => {
          const bgUrl = typeof slide.bgImage === 'string' ? slide.bgImage : slide.bgImage.src;
          return (
            <div
              key={slide.id}
              className={`${styles.carouselSlide} ${index === currentSlide ? styles.activeSlide : ""}`}
              style={{ backgroundImage: `url(${bgUrl})` }}
            />
          );
        })}
        <div className={styles.carouselOverlay} />
      </div>

      {/* Header and Branding Overlay (top-left) */}
      <div className={styles.header}>
        <Image unoptimized height={300} width={300} src={logo} alt="EucleiaEntertainmentLogo" />
        <h1>Eucleia Entertainment</h1>
      </div>

      {/* Navigation Menu (top-right) */}
      <div className={styles.navbar}>
        <Navbar />
      </div>

      {/* Active Slide Info / Content Card */}
      <div className={styles.carouselContentContainer}>
        {slidesData.map((slide, index) => (
          <div
            key={slide.id}
            className={`${styles.slideContent} ${index === currentSlide ? styles.activeContent : ""} ${slide.id === "colonytwo" ? styles.colonytwoSlide : ""}`}
          >
            <div className={styles.gameLogoWrapper}>
              <Image
                src={slide.logo}
                alt={`${slide.title} Logo`}
                width={350}
                height={150}
                className={styles.gameLogo}
                unoptimized
              />
            </div>
            <div className={styles.gameDetails}>
              <h2>{slide.title}</h2>
              <p>{slide.description}</p>
              <div className={styles.buttonGroup}>
                <div
                  className={styles.wishlistButton}
                  onClick={() => window.open(slide.steamUrl, '_blank')}
                >
                  <Image src={steam} unoptimized height={24} width={24} alt="Steam Logo" />
                  <span>Buy Now on Steam</span>
                </div>
                {slide.id === "colonytwo" && (
                  <div
                    className={`${styles.wishlistButton} ${styles.playDemoButton}`}
                    onClick={() => window.open(slide.steamUrl, '_blank')}
                  >
                    <Image src={steam} unoptimized height={24} width={24} alt="Steam Logo" />
                    <span>Play</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dynamic YouTube Trailer Player on the right */}
      {slidesData[currentSlide].youtubeId && (
        <div className={styles.videoPlayerWrapper}>
          <VideoPlayer
            youtubeId={slidesData[currentSlide].youtubeId}
            title={slidesData[currentSlide].title}
          />
        </div>
      )}

      {/* Navigation Arrows */}
      <button className={`${styles.navButton} ${styles.prevButton}`} onClick={handlePrev} aria-label="Previous slide">
        <ChevronLeft size={36} />
      </button>
      <button className={`${styles.navButton} ${styles.nextButton}`} onClick={handleNext} aria-label="Next slide">
        <ChevronRight size={36} />
      </button>

      {/* Indicator Dots */}
      <div className={styles.indicators}>
        {slidesData.map((_, index) => (
          <button
            key={index}
            className={`${styles.indicatorDot} ${index === currentSlide ? styles.activeDot : ""}`}
            onClick={() => setCurrentSlide(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
