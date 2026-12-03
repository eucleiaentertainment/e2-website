'use client'
import Image from "next/image";
import '@/app/globals.css'
import logo from '@/public/solarknights.webp'
import colonyLogo from '@/public/colony_2_logo1.png'
import styles from "./styles/game.module.css"
import { useEffect } from "react";
import steam from '@/public/steam.webp';
import { useState } from "react";
import VideoPlayer from "./VideoPlayer";

const gamesData = [
  {
    id: "colonytwo",
    title: "Colony II",
    description: " Giri's search for his lost cricket ball opened a world of horror. He escaped that day but part of him never left. Eight years later, investigate the British colonial era asylum that broke him. But why does he keep coming back? What's his connection? Discover what's never meant to be discovered.",
    logo: colonyLogo,
    steamUrl: "https://store.steampowered.com/app/4862000/COLONY_2/",
    images: [
      "https://res.cloudinary.com/dfakwtz4z/image/upload/v1788108138/ss_c39ce45872eb07dbdf9a0efb160962ea6c501c40.800x600_i6cy8s.jpg",
      "https://res.cloudinary.com/dfakwtz4z/image/upload/v1788108138/ss_b54feb1452edce5d463cfcce62995948837dbf25.800x600_lcj5gg.jpg",
      "https://res.cloudinary.com/dfakwtz4z/image/upload/v1788108137/ss_0a317494cdf3e4583fe129a43361083061e206fc.800x600_fg4mhz.jpg",
      "https://res.cloudinary.com/dfakwtz4z/image/upload/v1788108137/ss_573cf6378ff0462b9b723c4c8137468328cb3889.800x600_mevaev.jpg",
      "https://res.cloudinary.com/dfakwtz4z/image/upload/v1788108137/ss_345b56c32b43773486c46d926429bbc3c8b75fb0.800x600_sbd96w.jpg",
      "https://res.cloudinary.com/dfakwtz4z/image/upload/v1788108137/ss_dae3af78004d674ab14597995077f0b9617484ab.800x600_jjuwi1.jpg",
      "https://res.cloudinary.com/dfakwtz4z/image/upload/v1788108137/ss_2922b01d99f56c0aa3adb08f382b7454b630d149.800x600_y1uacb.jpg"
    ],

    isInverted: true,
    themeClass: styles.colonytwo,
    youtubeId: "5ZnMGqPSzbs"
  },
  {
    id: "solarknight",
    title: "Solar Knight",
    description: "Join forces with Sir Lionel Lancelot De L’Arc — a knight of the Bourbon Roundtable, falsely branded a murderer of the King and Queen. Despised and pursued by the land he once served, Lionel fights to uncover the truth, expose the real killers, and reclaim his shattered honor.",
    logo: logo,
    steamUrl: "https://store.steampowered.com/app/3893620/Solar_Knight_Demo/",
    images: [
      "https://res.cloudinary.com/du508zx9q/image/upload/v1753977604/Enemy1_bwepkz.png",
      "https://res.cloudinary.com/du508zx9q/image/upload/v1753977603/Enemy2_qb7r9g.png",
      "https://res.cloudinary.com/du508zx9q/image/upload/v1753977603/WallRun_trav8w.png",
      "https://res.cloudinary.com/du508zx9q/image/upload/v1753977602/Embark_dgnu6n.png",
      "https://res.cloudinary.com/du508zx9q/image/upload/v1753977601/WallClimb_pknlev.png",
      "https://res.cloudinary.com/du508zx9q/image/upload/v1753977600/Explore1_he0r7z.png",
      "https://res.cloudinary.com/du508zx9q/image/upload/v1753977601/Parkour1_ny7emy.png",
      "https://res.cloudinary.com/du508zx9q/image/upload/v1753977600/Explore2_ofeqzr.png"
    ],
    isInverted: false,
    themeClass: "",
    youtubeId: "bhPIlVa_S9w"
  },
];

function GameCard({ game }) {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % game.images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [game.images]);

  return (
    <div
      className={`${styles.game} ${game.isInverted ? styles.inverted : ""} ${game.themeClass || ""}`}
    >
      <div className={styles.gameBackgroundContainer}>
        {game.images.map((image, index) => {
          const bgUrl = image.src ? image.src : image;
          return (
            <div
              key={index}
              className={`${styles.gameBackgroundSlide} ${index === currentImage ? styles.activeBackgroundSlide : ""}`}
              style={{
                backgroundImage: `url(${bgUrl})`,
              }}
            />
          );
        })}
      </div>
      <div className={styles.gameOverlay} />

      <div className={styles.gamelogo}>
        <Image height={500} width={500} src={game.logo} alt={`${game.title} Logo`} unoptimized />
      </div>
      <div className={styles.gameinfo}>
        <div className={styles.gameTextDetails}>
          <h2>{game.title}</h2>
          <h5>{game.description}</h5>
          <div className={styles.gameButtonGroup}>
            <div className={styles.gamebutton} onClick={() => window.open(game.steamUrl, '_blank')}>
              <Image src={steam} unoptimized height={50} width={50} alt="SteamLogo" />
              Buy Now
            </div>
            {game.id === "colonytwo" && (
              <div
                className={`${styles.gamebutton} ${styles.playDemoButton}`}
                onClick={() => window.open(game.steamUrl, '_blank')}
              >
                <Image src={steam} unoptimized height={50} width={50} alt="SteamLogo" />
                Play
              </div>
            )}
          </div>
        </div>
        {/* {game.youtubeId && (
          <div className={styles.videoContainer}>
            <VideoPlayer youtubeId={game.youtubeId} title={game.title} />
          </div>
        )} */}
      </div>
    </div>
  );
}

export default function Game() {
  return (
    <div id="game">
      {gamesData.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}
