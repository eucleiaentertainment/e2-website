'use client'
import { useState, useEffect } from "react";
import styles from "./styles/videoplayer.module.css";

export default function VideoPlayer({ youtubeId, title }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [imgSrc, setImgSrc] = useState(
    youtubeId ? `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg` : null
  );

  // Reset play state and set appropriate thumbnail URL when youtubeId changes
  useEffect(() => {
    setIsPlaying(false);
    if (youtubeId) {
      setImgSrc(`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`);
    } else {
      setImgSrc(null);
    }
  }, [youtubeId]);

  if (!youtubeId) return null;

  const handleFallback = () => {
    // If maxresdefault.jpg fails to load, fallback to hqdefault.jpg
    if (imgSrc && imgSrc.includes("maxresdefault")) {
      setImgSrc(`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`);
    }
  };

  return (
    <div className={styles.videoWrapper}>
      {!isPlaying ? (
        <div 
          className={styles.thumbnailContainer} 
          onClick={() => setIsPlaying(true)}
        >
          {imgSrc && (
            <img 
              className={styles.thumbnailImage} 
              src={imgSrc} 
              alt={`${title} Trailer Cover`}
              onError={handleFallback}
            />
          )}
          <div className={styles.playButtonOverlay}>
            <div className={styles.playIcon} />
          </div>
        </div>
      ) : (
        <iframe
          className={styles.videoFrame}
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&modestbranding=1&rel=0`}
          title={`${title} Trailer`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        ></iframe>
      )}
    </div>
  );
}
