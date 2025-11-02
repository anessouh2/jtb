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
        <FontAwesomeIcon icon={faLinkedin} className="icon" size="20x" />
        <FontAwesomeIcon icon={faInstagram} className="icon" />
        <FontAwesomeIcon icon={faTiktok} className="icon" />
      </div>
    </section>
  );
}
