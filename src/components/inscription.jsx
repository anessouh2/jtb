import "../styles/inscription.css";
import Forme from "./forme";

export default function Inscription() {
  const scrollToSection = (sectionId) => {
    const e = document.getElementById(sectionId);
    if (e) {
      e.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section className="inscription" id="inscription">
      <h1 className="ins">Inscription</h1>
      <Forme />
      
        <button className="upp" onClick={() => scrollToSection("accueil")}>
          &#x2B9D;
        </button>
    
    </section>
  );
}
