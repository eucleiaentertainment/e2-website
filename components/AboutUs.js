import Image from "next/image";
import '@/app/globals.css'
import styles from "./styles/aboutus.module.css"
import logo from '@/public/e22.webp'
export default function AboutUs() {
  return (


    <div id="aboutus" className={styles.aboutus}>
      <div className={styles.e2logo}>
        <Image unoptimized height={500} width={500} src={logo} alt="EucleiaEntertainment"/>
      </div>
      <div className={styles.e2info}>
        <h2>Eucleia Entertainment</h2>
        <h5>Eucleia Entertainment is a passionate indie game studio dedicated to crafting unique and immersive gaming experiences. With a focus on creativity, storytelling, and player engagement, we strive to push the boundaries of what games can achieve.</h5>
        {/* <div className={styles.e2button}>
          Learn More
        </div> */}
      </div>
    </div>


  );
}
