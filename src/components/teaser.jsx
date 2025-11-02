import "../styles/teaser.css";
import Tes from '../styles/teaser.jpg'
export default function Teaser() {
      const scrollToSection = (sectionId) =>{
        const e = document.getElementById(sectionId);
        if(e){
            e.scrollIntoView({behavior : "smooth"});
        }
      }
  return (
    <section className="teaser" id="teaser">
      <h1>Teaser</h1>
      <div className="video">
        <button className="pause">▶</button>
      </div>
      <button className="up" onClick={()=>scrollToSection('accueil')}>
          &#x2B9D;
        </button>
    </section>
  );
}
