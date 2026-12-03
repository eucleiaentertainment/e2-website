'use client';
import Image from "next/image";
import '@/app/globals.css'
import styles from "./styles/team.module.css"
import instagram from '@/public/instagram.webp';
import discord from '@/public/discord.webp';
import linkedin from '@/public/linkedin.webp';
import github from '@/public/github.webp';
import twitter from '@/public/twitter.webp';

import youtube from '@/public/youtube.webp';
import teamMembers from "./teamMembers";
export default function Team() {
  const items = ['Top Left', 'Top Right', 'Bottom Centered'];
  const items_length = 3;
  let lastElem = -1
  if (items.length % 2 == 1) {
    lastElem = items_length - 1
  }
  console.log(teamMembers)
  return (
    <div className={styles.team} id="team">
      <h2>TEAM</h2>
      <div className={styles.teamGrid}>
        {teamMembers.map((item, index) => (
          <div
            key={index}
            className={`${styles.box} ${index == lastElem ? styles.center : ''}`}
          >
            <Image className={styles.teamPicture} src={item.image} alt="Picture" unoptimized />
            <div className={styles.cardContents}>
              <h3>{item.name}</h3>
              <h4>{item.role}</h4>
              {/* <h5>{item.info}</h5> */}
              <div className={styles.socialMedia}>
                {item.instagram && item.instagram.trim() !== '' && (
                  <Image
                    alt="Instagram"
                    id="socialMediaIcons"
                    className={styles.socialMediaIcons}
                    height={20}
                    width={20}
                    src={instagram}
                    unoptimized
                    // style={{ width: '1.5vw', height: '1.5vw', cursor: 'pointer' }}
                    onClick={() => window.open(item.instagram, '_blank')}
                  />
                )}
                {item.discord && item.discord.trim() !== '' && (
                  <Image
                    alt="Discord"
                    id="socialMediaIcons"
                    className={styles.socialMediaIcons}
                    height={20}
                    width={20}
                    src={discord}
                    unoptimized
                    // style={{ width: '1.5vw', height: '1.5vw', cursor: 'pointer' }}
                    onClick={() => window.open(item.discord, '_blank')}
                  />
                )}
                {item.youtube && item.youtube.trim() !== '' && (
                  <Image
                    alt="YouTube"
                    id="socialMediaIcons"
                    className={styles.socialMediaIcons}
                    height={20}
                    width={20}
                    src={youtube}
                    unoptimized
                    // style={{ width: '1.5vw', height: '1.5vw', cursor: 'pointer' }}
                    onClick={() => window.open(item.youtube, '_blank')}
                  />
                )}
                {item.linkedin && item.linkedin.trim() !== '' && (
                  <Image
                    alt="LinkedIn"
                    id="socialMediaIcons"
                    className={styles.socialMediaIcons}
                    height={20}
                    width={20}
                    src={linkedin}
                    unoptimized
                    // style={{ width: '1.5vw', height: '1.5vw', cursor: 'pointer' }}
                    onClick={() => window.open(item.linkedin, '_blank')}
                  />
                )}
                {item.github && item.github.trim() !== '' && (
                  <Image
                    alt="GitHub"
                    id="socialMediaIcons"
                    className={styles.socialMediaIcons}
                    height={20}
                    width={20}
                    src={github}
                    unoptimized
                    // style={{ width: '1.5vw', height: '1.5vw', cursor: 'pointer' }}
                    onClick={() => window.open(item.github, '_blank')}
                  />
                )}
                {item.twitter && item.twitter.trim() !== '' && (
                  <Image
                    alt="Twitter"
                    id="socialMediaIcons"
                    className={styles.socialMediaIcons}
                    height={20}
                    width={20}
                    src={twitter}
                    unoptimized
                    // style={{ width: '1.5vw', height: '1.5vw', cursor: 'pointer' }}
                    onClick={() => window.open(item.twitter, '_blank')}
                  />
                )}

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
