import "../styles/middle.css";
export default function Mid() {
     const  scrollToSection =(sectionId) =>{
        const e = document.getElementById(sectionId) ;
        if (e){
            e.scrollIntoView({behavior : 'smooth'})
        }

     }
  return (
    <div className="middle">
      <h3>
        La Journée Tripartite est un événement
emblématique d’ETIC qui a été réalisé pour
la dernière fois en 2021.
      </h3>
      <h3>Mardi 04 Novembre 2025</h3>
      <div className="btns">
        <button onClick={()=> scrollToSection("inscription")}>S’inscrire en tant que participant</button>
        <button onClick={()=> scrollToSection("inscription")}>S’inscrire en tant que Visiteur</button>
      </div>
    </div>
  );
}
