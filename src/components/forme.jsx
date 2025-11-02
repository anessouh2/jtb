import "../styles/forme.css";
export default function Forme() {
  const infos = [
    {
        bigTitle : "Nom :" ,
        placeholder : "Enter votre Nom" ,
    },
     {
        bigTitle : "Prenom:" ,
        placeholder : "Entrez Votre Prenom" ,
    },
     {
        bigTitle : "Email :" ,
        placeholder :  "Entrez Votre mail",
    },
    
     {
        bigTitle : "Telephone :" ,
        placeholder : "(+213)xx-xxxx-xxxx" ,
    },
     {
        bigTitle : "Entreprise :" ,
        placeholder : "Entrez Votre Entreprise" ,
    },
     {
        bigTitle : "Role :" ,
        placeholder : "Visiteur/Participant" ,
    },
     
   
  ];

  
  return (
    <section className="forme">
      <h1 className="tit">1.Information de base :</h1>
      <div className="grid">
        {infos.map((info , index) =>
         <div className="in-grid" key={index}>
          <h1 className="padd">
            *<span>{info.bigTitle}</span>
          </h1>
          <input placeholder={info.placeholder} type="text" />
          <div className="tri"></div>
        </div>
        )}
       
      </div>
      <button>
        Envoyer Ma Candidature
      </button>
    </section>
  );
}
