'use client';

import { useEffect, useState } from "react";
import styles from "./styles/navbar.module.css";

const sectionIds = ["home", "aboutus", "game","team", "contactus"];

export default function Navbar() {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        root: null,
        threshold: 0.2,
      }
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => {
      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <div className={styles.foldedbutton}>
      <ul className={styles.navbarUl}>
        {sectionIds.map((id) => (
          <a href={`#${id}`} key={id}>
            <li className={activeId === id ? styles.active : ""}>
              {id === "home"
                ? "HOME"
                : id === "aboutus"
                ? "ABOUT US"
                : id === "game"
                ? "GAMES"
                : id === "team"
                ? "TEAM"
                : id === "contactus"
                ? "CONTACT US"
                : id}
            </li>
          </a>
        ))}
      </ul>
    </div>
  );
}
