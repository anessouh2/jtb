import "../styles/contact.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLinkedin,
  faInstagram,
  faTiktok,
} from "@fortawesome/free-brands-svg-icons";
export default function Contact() {
  return (
    <section className="contact-us" id='contacts'>
      <h1>Contactez Nous</h1>
      <div className="reseaux">
        <a href="https://www.linkedin.com/company/etic-club/posts/?feedView=all" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FontAwesomeIcon icon={faLinkedin} className="icon" size="20x" />
        </a>
        <a href="https://www.instagram.com/etic_club/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <FontAwesomeIcon icon={faInstagram} className="icon" />
        </a>
        <a href="https://www.tiktok.com/@etic.club?lang=fr" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
          <FontAwesomeIcon icon={faTiktok} className="icon" />
        </a>
      </div>
    </section>
  );
}
