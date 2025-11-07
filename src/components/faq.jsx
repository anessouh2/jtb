import "../styles/faq.css";
import { useState } from "react";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const items = [
    {
      title: "Qu’est-ce que la Journée Tripartite ?",
      description:
        "La Journée Tripartite est un événement emblématique d’ETIC, organisé pour la dernière fois en 2021.Elle réunit trois acteurs principaux : les étudiants, les enseignants et les entreprises.L’événement tourne autour d’un débat sur un sujet d’actualité lié à l’entrepreneuriat ou au monde de la tech.Son objectif est de croiser les points de vue, favoriser l’échange d’idées et rapprocher des univers souvent déconnectés.",
    },
    {
      title: "Qui peut participer au débat ?",
     description:
        "Le débat réunit les trois parties clés de l’événement : les étudiants, les enseignants, et les entreprises. Ce sont donc eux qui peuvent participer activement au débat et échanger leurs idées.",
    },
    {
      title: "Comment devenir visiteur ?",
      description:
        "Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem..",
    },
    {
      title: "Où se déroule l’événement ?",
      description: "à l’ESI (École Supérieure d’Informatique),",
    },
  ];
  const scrollToSection = (sectionId) => {
    const e = document.getElementById(sectionId);
    if (e) {
      e.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section id="faq" className="faq">
      <h1 className="title">FAQ</h1>
      <div className="container">
        {items.map((item, index) => (
          <div
            key={index}
            className="question"
            style={{
              height: openIndex === index ? "50%" : undefined,
              transition: "height 250ms ease",
            }}
          >
            <div className="inside">
              <h1>{item.title}</h1>
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                {openIndex === index ? "<" : ">"}
              </button>
            </div>
            <div className="description">
              {openIndex === index && <p>{item.description}</p>}
            </div>
          </div>
        ))}
      </div>

      <button className="up" onClick={() => scrollToSection("accueil")}>
        &#x2B9D;
      </button>
    </section>
  );
}
