import React from 'react';

const Features = () => {
  const features = [
    {
      title: "ENVÍO GRATIS",
      text: "Consectetur adipi elit lorem ipsum dolor sit amet."
    },
    {
      title: "GARANTÍA DE CALIDAD",
      text: "Dolor sit amet orem ipsu inconsectetur adipi elit."
    },
    {
      title: "OFERTAS DIARIAS",
      text: "Amet consectetur adipi elit loreme ipsum dolor sit."
    },
    {
      title: "PAGO 100% SEGURO",
      text: "Rem Lopsum dolor sit amet, consectetur adipi elit."
    }
  ];

  return (
    <section className="contenedor">
      <div className="caracteristicas">
        {features.map((feature, index) => (
          <div key={index} className="caracteristica">
            <h3 className="caracteristica-titulo">{feature.title}</h3>
            <p className="caracteristica-texto">{feature.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;