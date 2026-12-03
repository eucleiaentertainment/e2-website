'use client';
import Image from "next/image";
import '@/app/globals.css'
import styles from "./styles/contactus.module.css"
import socialMediaPlatforms from './socialMedia.js';
import { redirect } from "next/navigation";
import phone from '@/public/phone.webp';
import e2 from '@/public/e2s.webp';
import mail from '@/public/mail.webp';
import location from '@/public/location.webp';
import { useState } from "react";
import Swal from "sweetalert2";
export default function ContactUs() {
  const [email, setEmail] = useState("");
  const [query, setQuery] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    if (!email || !query) {
      Swal.fire({
        icon: 'error',
        title: 'Empty Fields',
        text: 'Both fields are required.',
        confirmButtonColor: '#FFD600',
        background: '#000',
        color: '#FFD600',
        iconColor: '#FFD600',
        customClass: {
          confirmButton: styles.confirmButtonBlackText
        }
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Swal.fire({
        icon: 'error',
        title: 'Invalid Email',
        text: 'Please enter a valid email address.',
        confirmButtonColor: '#FFD600',
        background: '#000',
        color: '#FFD600',
        iconColor: '#FFD600',
        customClass: {
          confirmButton: styles.confirmButtonBlackText
        }
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, query }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Message Sent!',
          text: data.message || 'Thank you! Your message has been sent to our team.',
          confirmButtonColor: '#FFD600',
          background: '#000',
          color: '#FFD600',
          iconColor: '#FFD600',
          customClass: {
            confirmButton: styles.confirmButtonBlackText
          }
        });
        setEmail('');
        setQuery('');
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Submission Failed',
          text: data.message || 'Something went wrong. Please try again.',
          confirmButtonColor: '#FFD600',
          background: '#000',
          color: '#FFD600',
          iconColor: '#FFD600',
          customClass: {
            confirmButton: styles.confirmButtonBlackText
          }
        });
      }
    } catch (err) {
      console.error('Contact form submission error:', err);
      Swal.fire({
        icon: 'error',
        title: 'Network Error',
        text: 'Unable to send your message. Please check your connection and try again.',
        confirmButtonColor: '#FFD600',
        background: '#000',
        color: '#FFD600',
        iconColor: '#FFD600',
        customClass: {
          confirmButton: styles.confirmButtonBlackText
        }
      });
    } finally {
      setIsSubmitting(false);
    }
  }
  return (


    <div id="contactus" className={styles.contactus}>
      <h2>CONTACT US</h2>
      <div className={styles.contact}>
        <div className={styles.map2}>
          <h3>Email :</h3>
          <h3>contact@eucleiaentertainment.com</h3>
          <br />
          <h3>Phone Number</h3>
          <h3>+91 9344272929</h3>
          <br />
          <div className={styles.contactSocial}>
            Social Platforms
          </div>
        </div>
        <div className={styles.map}>
          {/* <div className={styles.contactCred}>
            <h3>contact@eucleiaentertainment.com</h3>
            <h3>+91 9344272929</h3>
          </div> */}
          <div className={styles.contactMap}><div className={styles.teamGrid}>
            {/* Address */}
            <div className={`${styles.box}`}>
              {/* <Image unoptimized src={phone} alt="Picture"/>
            <div className={styles.cardContents}>
              <h3>+91 74487 74675</h3>
            </div> */}

            </div>
            <div className={`${styles.boxx}`}
            >
              <a href="#" download className={styles.box}>
                <Image unoptimized src={phone} alt="Picture" />
                <div className={styles.cardContents}>
                  <h3>+91 80154 80130</h3>
                </div>
                {/* </div> */}
              </a>
              <a href="https://maps.app.goo.gl/osuEL7oiL1qKHtL68?g_st=aw" target="_blank" download className={styles.box}>
                <Image unoptimized src={location} alt="Picture" />
                <div className={styles.cardContents}>
                  <h3 style={{ textAlign: 'left' }}>Chennai, Tamil Nadu 600056</h3>
                </div>
                {/* </div> */}
              </a>
              {socialMediaPlatforms.map((item, index) => (
                <div onClick={() => window.open(item.link, '_blank')} key={index} className={`${styles.box}`}>
                  <Image unoptimized src={item.logo} alt="Picture" />
                  <div className={styles.cardContents}>
                    <h3>{item.name}</h3>
                  </div>
                </div>
              ))}
              {/* <div className={`${styles.box}`}> */}
              <a target="_blank" href="https://drive.google.com/file/d/1hEhEjDXHKZ-q_h7ECmA7N3mmDBL7s6b4/view?usp=sharing" download className={styles.box}>
                <Image unoptimized src={e2} alt="Picture" />
                <div className={styles.cardContents}>
                  <h3>Download Press Kit</h3>
                </div>
                {/* </div> */}
              </a>
            </div>
          </div></div>
          {/* <div className={styles.contactSocial}>
            Social Platforms
          </div> */}
        </div>

        <div className={styles.form}>
          <label>Email</label>
          <input className={styles.e2txtBox} placeholder="Enter your Email" type="text" value={email} onChange={(e) => { setEmail(e.target.value) }} />
          <label>Queries</label>
          <textarea className={styles.e2txtArea} placeholder="Enter your Queries" value={query} onChange={(e) => { setQuery(e.target.value) }}></textarea>
          <button className={styles.e2button} onClick={handleSubmit} disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Submit'}
          </button>
        </div>
      </div>
    </div>


  );
}
