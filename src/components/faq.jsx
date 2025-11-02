import "../styles/faq.css";
import { useState } from "react";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null);

  const items = [
    {
      title: "Qu’est-ce que la Journée Tripartite ?",
      description:
        "Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem..",
    },
    {
      title: "Qui peut participer au débat ?",
      description:
        "Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem..",
    },
    {
      title: "Comment devenir visiteur ?",
      description:
        "Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem..",
    },
    {
      title: "Où se déroule l’événement ?",
      description:
        "Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem tortor.Lorem ipsum dolor sit amet consectetur. Eu ut morbi bibendum nullam risus sem..",
    },
  ];
  const scrollToSection = (sectionId) => {
        const e = document.getElementById(sectionId);
        if (e) {
            e.scrollIntoView({ behavior: 'smooth' });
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
                        <button onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                            {openIndex === index ? "<" : ">"}
                        </button>
                    </div>
                    <div className="description">
                        {openIndex === index && <p>{item.description}</p>}
                    </div>
                </div>
            ))}
        </div>
        <div className="upp">
            
        </div>
        <button className="up" onClick={()=>scrollToSection('accueil')}>
          &#x2B9D;
        </button>
    </section>
);
}
