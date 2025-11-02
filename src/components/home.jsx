import "../styles/home.css";
import Homepic from "../styles/home.jpg";
import Navbar from "../components/navbar";
import Mid from "../components/middle";

export default function Home() {
  return (
    <section id="accueil" className="homePage">
      <div className="blur">
        <Navbar/>
        <h1 className="mp-name">JOURNEE TRIPARTITE</h1>
        <Mid/>
        <div className="vid">
          <button className="pause">▶</button>
          <h3>Watch the teaser</h3>
        </div>
      </div>
    </section>
  );
}
